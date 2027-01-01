// S.A.P.O. — pruebas HTTP reales de SAPO-012 con PostgreSQL 18.7 aislado.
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
 await assert.rejects(connection.query(read('database/security/GRANTS_SAPO_APP_INCIDENTE_SPRINT4.sql')),e=>e.code==='P0001');
 await connection.query('ROLLBACK');
 assert.equal((await connection.query("SELECT count(*)::int AS n FROM pg_roles WHERE rolname='sapo_incident_validator'")).rows[0].n,0);
 mark('Guarda INCIDENTE aborta fuera de sapo_db sin crear rol');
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
 const org=(await connection.query("SELECT id_organizacion::text AS id FROM organizacion WHERE nombre='ORGANIZACION DEMO SAPO'")).rows[0].id;
 const type=(await connection.query("INSERT INTO tipo_incidente(nombre) VALUES('OTROS') RETURNING id_tipo_incidente::text AS id")).rows[0].id;
 const loc=(await connection.query("INSERT INTO ubicacion(nombre) VALUES('UBICACION FICTICIA') RETURNING id_ubicacion::text AS id")).rows[0].id;
 const inactiveOrg=(await connection.query("INSERT INTO organizacion(nombre,activo) VALUES('ORGANIZACION INACTIVA FICTICIA',FALSE) RETURNING id_organizacion::text AS id")).rows[0].id;
 const inactiveType=(await connection.query("INSERT INTO tipo_incidente(nombre,activo) VALUES('TIPO INACTIVO FICTICIO',FALSE) RETURNING id_tipo_incidente::text AS id")).rows[0].id;
 const inactiveLoc=(await connection.query("INSERT INTO ubicacion(nombre,activo) VALUES('UBICACION INACTIVA FICTICIA',FALSE) RETURNING id_ubicacion::text AS id")).rows[0].id;
 await connection.query(read('database/security/GRANTS_SAPO_APP_INCIDENTE_SPRINT4.sql'));
 mark('Concesión INCIDENTE instalada con verificación de mínimos');
 await assert.rejects(connection.query(read('database/security/GRANTS_SAPO_APP_INCIDENTE_SPRINT4.sql')),e=>e.code==='P0001');
 await connection.query('ROLLBACK');
 mark('Reaplicación no autorizada aborta sin modificar la instalación');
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

 const health=await request('GET','/api/health/database',200); assert.equal(health.database.status,'connected'); mark('Health conectado');
 const admin=await request('POST','/api/auth/login',200,null,{identifier:'admin.demo',password:adminPass}); assert.deepEqual(admin.user.roles,['ADMINISTRADOR']); mark('Login ADMINISTRADOR');
 const agent=await request('POST','/api/auth/login',200,null,{identifier:'agente.demo',password:agentPass}); assert.deepEqual(agent.user.roles,['AGENTE']); mark('Login AGENTE');
 const person=(await request('POST','/api/personas',201,admin.accessToken,{dni:'DEMO-SAPO-INC-01',nombre:'PERSONA',apellidos:'FICTICIA'})).item;
 assert.ok(person.id_persona);mark('Regresión PERSONA: alta 201 tras concesión INCIDENTE');
 const personRead=(await request('GET','/api/personas?dni=DEMO-SAPO-INC-01',200,agent.accessToken));
 assert.equal(personRead.count,1);assert.equal(personRead.items[0].id_persona,person.id_persona);mark('Regresión PERSONA: lectura 200');
 await request('POST','/api/personas',409,agent.accessToken,{dni:'demo-sapo-inc-01',nombre:'PERSONA',apellidos:'FICTICIA'});mark('Regresión PERSONA: duplicado 409');
 const payload={titulo:'Incidencia ficticia demo',descripcion:'Prueba sintética',fecha_incidente:'2027-01-01T10:00:00+01:00',id_organizacion:org,id_tipo_incidente:type};
 await request('GET','/api/incidencias/catalogos',401); mark('Catálogos sin token 401');
 await request('POST','/api/incidencias',401,null,payload); mark('Alta sin token 401');
 for (const token of [admin.accessToken,agent.accessToken]){
  const cats=(await request('GET','/api/incidencias/catalogos',200,token)).items;
  assert.deepEqual(cats.organizaciones,[{id:org,nombre:'ORGANIZACION DEMO SAPO'}]);
  assert.deepEqual(cats.tipos_incidente,[{id:type,nombre:'OTROS'}]);
  assert.deepEqual(cats.ubicaciones,[{id:loc,nombre:'UBICACION FICTICIA'}]);
  mark('Catálogos activos exclusivamente, campos id/nombre');
 }
 const first=(await request('POST','/api/incidencias',201,admin.accessToken,payload)).item;
 assert.match(first.id_incidente,/^[1-9]\d*$/);assert.equal(first.estado,'REGISTRADO');assert.equal(first.id_ubicacion,null); mark('Alta ADMINISTRADOR sin ubicación 201, REGISTRADO');
 const second=(await request('POST','/api/incidencias',201,agent.accessToken,{...payload,titulo:'Incidencia ficticia con ubicación',id_ubicacion:loc})).item;
 assert.notEqual(first.id_incidente,second.id_incidente); assert.equal(second.estado,'REGISTRADO');assert.equal(second.id_ubicacion,loc);mark('Alta AGENTE con ubicación 201, REGISTRADO');
 const db=await connection.query('SELECT i.id_incidente::text AS id, i.titulo, i.id_ubicacion::text AS ubicacion, e.codigo FROM incidente i JOIN estado_incidente e ON e.id_estado_incidente=i.id_estado_incidente ORDER BY i.id_incidente');
 assert.deepEqual(db.rows,[{id:first.id_incidente,titulo:payload.titulo,ubicacion:null,codigo:'REGISTRADO'},{id:second.id_incidente,titulo:'Incidencia ficticia con ubicación',ubicacion:loc,codigo:'REGISTRADO'}]);mark('Persistencia independiente y estado inicial');
 const invalid=[
  ['estado impuesto',{...payload,id_estado_incidente:1}],
  ['campo interno',{...payload,activo:false}],
  ['campos ausentes',{}],
  ['fecha inexistente',{...payload,fecha_incidente:'2027-02-29T10:00:00Z'}],
  ['fecha sin zona',{...payload,fecha_incidente:'2027-01-01T10:00:00'}],
  ['ID desbordado',{...payload,id_organizacion:'9223372036854775808'}],
  ['organización inexistente',{...payload,id_organizacion:'999999'}],
  ['tipo inexistente',{...payload,id_tipo_incidente:'999999'}],
  ['ubicación inexistente',{...payload,id_ubicacion:'999999'}],
  ['organización inactiva',{...payload,id_organizacion:inactiveOrg}],
  ['tipo inactivo',{...payload,id_tipo_incidente:inactiveType}],
  ['ubicación inactiva',{...payload,id_ubicacion:inactiveLoc}]
 ];
 for(const [label,body] of invalid){await request('POST','/api/incidencias',400,agent.accessToken,body);mark(label+' 400');}
 assert.equal((await connection.query('SELECT count(*)::int AS n FROM incidente')).rows[0].n,2);mark('Rechazos no persistieron registros');
 const appClient=client(dbname,'sapo_app',appPass);await appClient.connect();
 try{
  for(const table of ['organizacion','tipo_incidente','ubicacion','estado_incidente','persona','incidente']){
   const {rows:[priv]}=await connection.query("SELECT has_any_column_privilege('sapo_app',$1,'UPDATE') AS u,has_table_privilege('sapo_app',$1,'DELETE') AS d",[table]);
   assert.equal(priv.u,false);assert.equal(priv.d,false);
  }
  mark('Sin UPDATE/DELETE de sapo_app en seis tablas');
  assert.equal((await connection.query("SELECT pg_has_role('sapo_app','sapo_incident_validator','MEMBER') AS m")).rows[0].m,false);mark('Sin membresía del rol validador');
  await assert.rejects(appClient.query('SELECT public.fn_validar_alta_incidente()'),e=>e.code==='42501');mark('Llamada directa al trigger denegada');
  await assert.rejects(appClient.query("INSERT INTO incidente(id_organizacion,id_tipo_incidente,titulo,descripcion,fecha_incidente,id_estado_incidente) VALUES($1,$2,'Prohibido','Ficticia',now(),1)",[org,type]),e=>e.code==='42501');mark('Estado impuesto directamente por SQL denegado');
  await assert.rejects(appClient.query('UPDATE organizacion SET activo=false WHERE id_organizacion=$1',[org]),e=>e.code==='42501');mark('UPDATE directo de catálogo denegado');
  await appClient.query('BEGIN');
  try{
   await appClient.query("INSERT INTO incidente(id_organizacion,id_tipo_incidente,titulo,descripcion,fecha_incidente) VALUES($1,$2,'Prueba bloqueo','Ficticia',now())",[org,type]);
   await assert.rejects(connection.query('SELECT id_organizacion FROM organizacion WHERE id_organizacion=$1 FOR UPDATE NOWAIT',[org]),e=>e.code==='55P03');mark('Bloqueo de fila de organización preservado');
  }finally{await appClient.query('ROLLBACK');}
  assert.equal((await connection.query('SELECT count(*)::int AS n FROM incidente')).rows[0].n,2);mark('Prueba de bloqueo revertida');
 }finally{await appClient.end();}
 console.log('TOTAL',stages,'comprobaciones superadas');
 console.log('LIMITES: SAPO-012 backend aislado; instalación local, UI, otras historias y autorización diferenciada pendientes.');
 passed=true;
}
run().catch(e=>{console.error(e?.message || 'No se pudo completar la prueba en el entorno aislado.');process.exitCode=1;}).finally(async()=>{
 if(server) await new Promise(resolve=>server.close(resolve));
 if(pool) await pool.end();
 if(connection) try{await connection.end();}catch{}
 if(clusterStarted) try{await cluster.stop();}catch(e){console.error('stop:',e.message);process.exitCode=1;}
});
