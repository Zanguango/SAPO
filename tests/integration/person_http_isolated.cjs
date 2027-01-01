// S.A.P.O. — pruebas HTTP reales con PostgreSQL 18.7 aislado.
// No usa la base de desarrollo, datos reales ni credenciales persistidas.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {randomBytes} = require('node:crypto');
const {once} = require('node:events');
const {tmpdir} = require('node:os');
const {pathToFileURL} = require('node:url');
const net = require('node:net');
const repo=path.resolve(__dirname,'../..');
const {Client}=require(path.join(repo,'backend/node_modules/pg'));
const {hashPassword}=require(path.join(repo,'backend/src/services/password.service.js'));
const read=f=>fs.readFileSync(path.join(repo,f),'utf8');
const secret=()=>randomBytes(32).toString('hex');
const pass=secret(), appPass=secret(), adminPass=secret(), agentPass=secret();
let dbPort;
const dbname='sapo_db';
const pre='sapo_db_jsonb_prueba_20261218';
let cluster, connection, server, pool, clusterStarted=false, passed=false;
process.on('beforeExit',()=>{if(!passed) process.exitCode=1;});
let stages=0;
function mark(name){console.log('PASS | '+name); stages++;}
function client(db,user='postgres',password=pass){return new Client({host:'127.0.0.1',port:dbPort,database:db,user,password});}
async function run(){
 // The test-only package is installed outside the application. No existing
 // database is used: a new cluster, port, and credentials are generated.
 const modulePath = require.resolve('embedded-postgres',{paths:[process.env.SAPO_TEST_PG_MODULE || __dirname]});
 const {default:EmbeddedPostgres}=await import(pathToFileURL(modulePath).href);
 const probe=net.createServer();
 probe.listen(0,'127.0.0.1'); await once(probe,'listening');
 dbPort=probe.address().port;
 await new Promise(resolve=>probe.close(resolve));
 const dataDir=path.join(tmpdir(),'sapo-integration-'+randomBytes(12).toString('hex'));
 cluster=new EmbeddedPostgres({databaseDir:dataDir,user:'postgres',password:pass,port:dbPort,persistent:false,autoRehydrateSymlinks:true,postgresFlags:['-h','127.0.0.1','-k',''],onLog:()=>{},onError:()=>{}});
 await cluster.initialise();
 await cluster.start();
 clusterStarted=true;
 connection=client('postgres'); await connection.connect();
 let version=(await connection.query('SHOW server_version')).rows[0].server_version;
 console.log('PostgreSQL',version);
 assert.match(version,/^18\.7/);
 await connection.query('CREATE ROLE sapo_app LOGIN PASSWORD '+ "'"+ appPass+"'");
 await connection.query('CREATE DATABASE '+pre);
 await connection.end();
 connection=client(pre); await connection.connect();
 await connection.query(read('database/schema/SAPO_SCHEMA.sql'));
 mark('Esquema canónico en PostgreSQL nuevo');
 await connection.query(read('database/security/GRANTS_SAPO_APP_AUTH_SPRINT4.sql'));
 mark('GRANT AUTH sin modificar guarda');
 await connection.end();
 connection=client('postgres'); await connection.connect();
 await connection.query('ALTER DATABASE '+pre+' RENAME TO '+dbname);
 await connection.end();
 connection=client(dbname); await connection.connect();
 await connection.query("INSERT INTO organizacion (nombre, descripcion) VALUES ('ORGANIZACION DEMO SAPO', 'Fixture ficticia de integración')");
 await connection.query("INSERT INTO unidad_organizativa (id_organizacion,nombre) SELECT id_organizacion,'SEGURIDAD CIUDADANA' FROM organizacion WHERE nombre='ORGANIZACION DEMO SAPO'");
 const provision=read('database/security/PROVISIONAR_CUENTAS_DEMO_SPRINT4.sql').replace('__HASH_ADMINISTRADOR__',await hashPassword(adminPass)).replace('__HASH_AGENTE__',await hashPassword(agentPass));
 await connection.query(provision);
 mark('Provisión oficial de cuentas demo con secretos efímeros');
 await connection.query(read('database/security/GRANTS_SAPO_APP_PERSONA_SPRINT4.sql'));
 mark('GRANT PERSONA sin modificar guarda');
 Object.assign(process.env,{PORT:'3000',DB_HOST:'127.0.0.1',DB_PORT:String(dbPort),DB_NAME:dbname,DB_USER:'sapo_app',DB_PASSWORD:appPass,AUTH_TOKEN_SECRET:secret()});
 const app=require(path.join(repo,'backend/src/app.js'));
 pool=require(path.join(repo,'backend/src/config/database.js'));
 server=app.listen(0,'127.0.0.1'); await once(server,'listening');
 const base='http://127.0.0.1:'+server.address().port;
 const request=async(method,url,expected,token,body)=>{
  const response=await fetch(base+url,{method,headers:{...(token?{Authorization:'Bearer '+token}:{}),...(body?{'Content-Type':'application/json'}:{})},...(body?{body:JSON.stringify(body)}:{})});
  const data=await response.json();
  assert.equal(response.status,expected,method+' '+url+' -> '+response.status+' '+(response.status!==expected?JSON.stringify(data):''));
  return data;
 };
 const health=await request('GET','/api/health/database',200); assert.equal(health.database.status,'connected'); mark('GET health/database 200 y conexión');
 const admin=await request('POST','/api/auth/login',200,null,{identifier:'admin.demo',password:adminPass}); assert.deepEqual(admin.user.roles,['ADMINISTRADOR']); mark('Login ADMINISTRADOR 200');
 const agent=await request('POST','/api/auth/login',200,null,{identifier:'agente.demo',password:agentPass}); assert.deepEqual(agent.user.roles,['AGENTE']); mark('Login AGENTE 200');
 await request('POST','/api/auth/login',401,null,{identifier:'agente.demo',password:'incorrecta-ficticia'}); mark('Login incorrecto 401');
 await request('GET','/api/personas',401); mark('GET personas sin token 401');
 const dni='DEMO-SAPO-TEST-01';
 const initial=await request('GET','/api/personas?dni='+dni,200,admin.accessToken); assert.equal(initial.count,0); mark('Búsqueda DNI inexistente 200 y cero registros');
 const payload={dni,nombre:'PERSONA',apellidos:'FICTICIA INTEGRACION',email:'prueba@example.invalid'};
 const created=await request('POST','/api/personas',201,admin.accessToken,payload); const id=created.item.id_persona; assert.equal(created.item.dni,dni); assert.ok(id); mark('Alta ficticia ADMINISTRADOR 201 e ID generado');
 const dbRow=await connection.query('SELECT id_persona::text,dni,nombre,apellidos FROM persona WHERE dni=$1',[dni]); assert.equal(dbRow.rowCount,1); assert.equal(dbRow.rows[0].id_persona,id); mark('Persistencia verificada con consulta SQL independiente');
 const detail=await request('GET','/api/personas/'+id,200,agent.accessToken); assert.equal(detail.item.dni,dni); mark('Consulta por ID como AGENTE 200');
 const lower=await request('GET','/api/personas?dni='+dni.toLowerCase(),200,agent.accessToken); assert.equal(lower.count,1); assert.equal(lower.items[0].id_persona,id); mark('Búsqueda por DNI normalizada como AGENTE 200');
 const list=await request('GET','/api/personas',200,admin.accessToken); assert.equal(list.count,1); assert.equal(list.items[0].id_persona,id); assert.deepEqual(Object.keys(list.items[0]).sort(),['activo','apellidos','dni','id_persona','nombre']); mark('Listado ADMINISTRADOR 200 y solo campos de resumen permitidos');
 await request('POST','/api/personas',409,agent.accessToken,{...payload,dni:' '+dni.toLowerCase()+' '}); mark('Duplicado normalizado 409 como AGENTE');
 assert.equal((await connection.query('SELECT count(*)::int AS n FROM persona')).rows[0].n,1); mark('Sin fila adicional tras duplicado');
 await request('POST','/api/personas',400,agent.accessToken,{}); mark('Alta inválida 400');
 await request('POST','/api/personas',400,admin.accessToken,{...payload,activo:false}); mark('Asignación de campo prohibido 400');
 await request('GET','/api/personas/abc',400,agent.accessToken); mark('ID inválido 400');
 await request('GET','/api/personas/999999',404,agent.accessToken); mark('ID inexistente 404');
 await request('GET','/api/personas?dni=',400,agent.accessToken); mark('DNI vacío 400');
 await request('GET','/api/personas?dni=DEMO%00',400,agent.accessToken); mark('DNI con carácter nulo 400');
 await request('POST','/api/personas',400,admin.accessToken,{...payload,nombre:'DEMO\0'}); mark('Texto con carácter nulo 400');
 assert.equal((await connection.query('SELECT count(*)::int AS n FROM persona')).rows[0].n,1); mark('Las altas inválidas no persistieron registros');
 const appClient=client(dbname,'sapo_app',appPass); await appClient.connect();
 try{
  await assert.rejects(appClient.query('UPDATE persona SET nombre=$1 WHERE id_persona=$2',['NO',id]),e=>e.code==='42501'); mark('Sapo_app sin permiso UPDATE PostgreSQL 42501');
  await assert.rejects(appClient.query('DELETE FROM persona WHERE id_persona=$1',[id]),e=>e.code==='42501'); mark('Sapo_app sin permiso DELETE PostgreSQL 42501');
 }finally{await appClient.end();}
 console.log('TOTAL',stages,'comprobaciones superadas');
 passed=true;
 console.log('LIMITACION SAPO-005: mismas operaciones PERSONA para ambos perfiles; ningún endpoint real ADMINISTRADOR-only implementado. No se simula cierre.');
}
run().catch(e=>{console.error(e?.message || 'No se pudo completar la prueba en el entorno aislado.');process.exitCode=1;}).finally(async()=>{
 if(server) await new Promise(resolve=>server.close(resolve));
 if(pool) await pool.end();
 if(connection) try{await connection.end();}catch{}
 if(clusterStarted) try{await cluster.stop();}catch(e){console.error('stop:',e.message);}
});
