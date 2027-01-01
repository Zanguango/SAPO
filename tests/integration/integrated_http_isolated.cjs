// S.A.P.O. — pruebas HTTP reales de SAPO-013/014/016 e interfaz con PostgreSQL 18.7 aislado.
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
 await connection.query(read('database/security/GRANTS_SAPO_APP_VINCULACION_SPRINT4.sql'));
 mark('Concesión vinculación y consulta verificada');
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


 const admin=(await request('POST','/api/auth/login',200,null,{identifier:'admin.demo',password:adminPass})).accessToken;
 const agent=(await request('POST','/api/auth/login',200,null,{identifier:'agente.demo',password:agentPass})).accessToken;
 mark('Ambos perfiles autenticados');
 const person=(await request('POST','/api/personas',201,admin,{dni:'DEMO-SAPO-INT-01',nombre:'PERSONA',apellidos:'FICTICIA'})).item;
 const person2=(await request('POST','/api/personas',201,agent,{dni:'DEMO-SAPO-INT-02',nombre:'SEGUNDA',apellidos:'FICTICIA'})).item;
 const inactivePerson=(await connection.query("INSERT INTO persona(dni,nombre,apellidos,activo) VALUES('DEMO-INACTIVA','PERSONA','INACTIVA',false) RETURNING id_persona::text AS id")).rows[0].id;
 mark('Regresión PERSONA: altas válidas de ambos perfiles');
 const payload={titulo:'Incidencia ficticia integrada',descripcion:'Prueba sintética',fecha_incidente:'2027-01-01T10:00:00+01:00',id_organizacion:org,id_tipo_incidente:type};
 const incident=(await request('POST','/api/incidencias',201,admin,payload)).item;
 const another=(await request('POST','/api/incidencias',201,agent,{...payload,titulo:'Incidencia ficticia secundaria',id_ubicacion:loc})).item;
 assert.equal(incident.estado,'REGISTRADO');assert.equal(another.estado,'REGISTRADO');mark('Regresión altas de ambas cuentas y estado inicial');
 const iid=incident.id_incidente, other=another.id_incidente;
 const route='/api/incidencias/'+iid;
 const link={id_persona:person.id_persona,tipo_vinculacion:'TESTIGO',descripcion:'Prueba ficticia'};
 await request('GET','/api/incidencias',401);mark('Listado sin token 401');
 await request('GET',route,401);mark('Detalle sin token 401');
 await request('POST',route+'/personas',401,null,link);mark('Vínculo sin token 401');
 const list=(await request('GET','/api/incidencias',200,agent)).items;
 assert.equal(list.length,2);assert.deepEqual(Object.keys(list[0]).sort(),['estado','fecha_incidente','id_incidente','tipo','titulo']);mark('Listado de incidencias con campos de resumen');
 const one=(await request('GET','/api/incidencias?id='+iid,200,admin)).items;assert.equal(one.length,1);assert.equal(one[0].id_incidente,iid);mark('Búsqueda exacta');
 assert.equal((await request('GET','/api/incidencias?id=999999',200,agent)).count,0);mark('Búsqueda sin coincidencia');
 await request('GET','/api/incidencias?id=abc',400,agent);mark('Filtro inválido 400');
 await request('GET','/api/incidencias/999999',404,admin);mark('Detalle inexistente 404');
 await request('GET','/api/incidencias/abc',400,agent);mark('ID de detalle inválido 400');
 const empty=(await request('GET',route,200,agent)).item;assert.deepEqual(empty.personas,[]);assert.equal(empty.estado,'REGISTRADO');assert.equal(empty.organizacion,'ORGANIZACION DEMO SAPO');mark('Ficha integrada vacía con nombres de catálogo');
 const a=(await request('POST',route+'/personas',201,agent,link)).item;
 assert.equal(a.id_incidente,iid);assert.equal(a.id_persona,person.id_persona);assert.equal(a.activo,true);mark('Vínculo válido AGENTE 201');
 await request('POST',route+'/personas',409,admin,link);mark('Duplicado activo 409');
 const b=(await request('POST',route+'/personas',201,admin,{id_persona:person.id_persona,tipo_vinculacion:'OTRO'})).item;
 assert.notEqual(a.id_vinculacion,b.id_vinculacion);mark('Misma persona, otro tipo permitido');
 await request('POST',route+'/personas',201,admin,{id_persona:person2.id_persona,tipo_vinculacion:'TESTIGO'});mark('Segunda persona vinculada');
 for(const [label,payload] of [['tipo inválido',{...link,tipo_vinculacion:'DESCONOCIDO'}],['identidad impuesta',{...link,id_incidente:iid}],['persona inexistente',{...link,id_persona:'999999'}],['persona inactiva',{...link,id_persona:inactivePerson}]]){await request('POST',route+'/personas',400,admin,payload);mark(label+' 400');}
 await request('POST','/api/incidencias/999999/personas',400,admin,link);mark('Incidencia inexistente rechazada');
 const terminal=(await request('POST','/api/incidencias',201,admin,{...payload,titulo:'Fixture terminal'})).item.id_incidente;
 await connection.query("UPDATE incidente SET id_estado_incidente=(SELECT id_estado_incidente FROM estado_incidente WHERE codigo='EN_GESTION') WHERE id_incidente=$1",[terminal]);
 await connection.query("UPDATE incidente SET id_estado_incidente=(SELECT id_estado_incidente FROM estado_incidente WHERE codigo='RESUELTO') WHERE id_incidente=$1",[terminal]);
 await request('POST','/api/incidencias/'+terminal+'/personas',400,agent,link);mark('Incidencia terminal rechazada');
 const archivedIncident=(await request('POST','/api/incidencias',201,admin,{...payload,titulo:'Fixture archivada'})).item.id_incidente;
 await connection.query('UPDATE incidente SET activo=FALSE WHERE id_incidente=$1',[archivedIncident]);
 await request('POST','/api/incidencias/'+archivedIncident+'/personas',400,agent,link);mark('Incidencia archivada rechazada');
 await request('GET','/api/incidencias/'+archivedIncident,404,agent);mark('Incidencia archivada no visible');
 let detail=(await request('GET',route,200,admin)).item;
 assert.equal(detail.personas.length,3);assert.equal(detail.personas[0].dni,'DEMO-SAPO-INT-01');assert.equal(detail.personas[0].tipo_vinculacion,'TESTIGO');assert.deepEqual(Object.keys(detail.personas[0]).sort(),['apellidos','descripcion','dni','id_persona','id_vinculacion','nombre','tipo_vinculacion']);mark('Ficha recupera tres vínculos y campos limitados');
 await request('PATCH','/api/incidencias/'+other+'/personas/'+a.id_vinculacion+'/archivar',404,admin);mark('Archivo sobre otra incidencia rechazado');
 await request('PATCH',route+'/personas/'+a.id_vinculacion+'/archivar',400,admin,{activo:true});mark('Archivo con campo ajeno rechazado');
 const historyBefore=(await connection.query('SELECT id_persona::text,id_incidente::text,tipo_vinculacion,fecha_creacion FROM vinculacion_persona_incidente WHERE id_vinculacion=$1',[a.id_vinculacion])).rows[0];
 const archive=(await request('PATCH',route+'/personas/'+a.id_vinculacion+'/archivar',200,agent)).item;assert.equal(archive.activo,false);mark('Archivo lógico 200');
 await request('PATCH',route+'/personas/'+a.id_vinculacion+'/archivar',404,agent);mark('Vínculo ya archivado 404');
 detail=(await request('GET',route,200,agent)).item;assert.equal(detail.personas.length,2);assert.equal(detail.personas.some(x=>x.id_vinculacion===a.id_vinculacion),false);mark('Ficha refleja el archivo');
 const check=(await connection.query('SELECT id_persona::text,id_incidente::text,tipo_vinculacion,fecha_creacion,activo,fecha_modificacion FROM vinculacion_persona_incidente WHERE id_vinculacion=$1',[a.id_vinculacion])).rows[0];
 const {activo,fecha_modificacion,...identity}=check;assert.equal(activo,false);assert.deepEqual(identity,historyBefore);assert.ok(fecha_modificacion>=check.fecha_creacion);mark('Registro histórico persiste sin cambio de identidad');
 const replacement=(await request('POST',route+'/personas',201,admin,link)).item;
 assert.notEqual(replacement.id_vinculacion,a.id_vinculacion);mark('Nueva vinculación tras archivo sin borrar histórico');
 const appClient=client(dbname,'sapo_app',appPass);await appClient.connect();
 try {
  for(const name of ['persona','incidente','vinculacion_persona_incidente']){
   const {rows:[pr]}=await connection.query("SELECT has_any_column_privilege('sapo_app',$1,'UPDATE') AS u,has_table_privilege('sapo_app',$1,'DELETE') AS d",[name]);assert.equal(pr.u,false);assert.equal(pr.d,false);
  }
  mark('Sin UPDATE/DELETE directos');
  await assert.rejects(appClient.query('UPDATE vinculacion_persona_incidente SET activo=TRUE WHERE id_vinculacion=$1',[a.id_vinculacion]),e=>e.code==='42501');mark('Reactivación SQL directa denegada');
  await assert.rejects(appClient.query('DELETE FROM vinculacion_persona_incidente WHERE id_vinculacion=$1',[a.id_vinculacion]),e=>e.code==='42501');mark('Borrado físico directo denegado');
  await assert.rejects(appClient.query('SELECT public.fn_validar_vinculacion_persona_incidente()'),e=>e.code==='42501');mark('Trigger directo denegado');
  assert.equal((await connection.query("SELECT pg_has_role('sapo_app','sapo_link_validator','MEMBER') AS m")).rows[0].m,false);mark('No membresía del rol restringido');
  await appClient.query('BEGIN');
  try{
   await appClient.query("INSERT INTO vinculacion_persona_incidente(id_incidente,id_persona,tipo_vinculacion) VALUES($1,$2,'AFECTADO')",[iid,person.id_persona]);
   await assert.rejects(connection.query('SELECT id_persona FROM persona WHERE id_persona=$1 FOR UPDATE NOWAIT',[person.id_persona]),e=>e.code==='55P03');mark('Bloqueo de PERSONA conservado');
   await assert.rejects(connection.query('SELECT id_incidente FROM incidente WHERE id_incidente=$1 FOR UPDATE NOWAIT',[iid]),e=>e.code==='55P03');mark('Bloqueo de INCIDENTE conservado');
  }finally{await appClient.query('ROLLBACK');}
 }finally{await appClient.end();}
 const html=await fetch(base+'/');assert.equal(html.status,200);assert.match(await html.text(),/Formulario|Nueva incidencia/);assert.ok(html.headers.get('content-security-policy'));mark('Interfaz HTML servida por mismo origen con CSP');
 const js=await fetch(base+'/js/app.js');assert.equal(js.status,200);mark('JavaScript estático disponible');
 // Prueba real de navegador en entorno aislado cuando se facilita el módulo de pruebas.
 if(process.env.SAPO_TEST_BROWSER_MODULE && process.env.SAPO_TEST_CHROMIUM){
  const {chromium}=require(require.resolve('playwright-core',{paths:[process.env.SAPO_TEST_BROWSER_MODULE]}));
  const browser=await chromium.launch({executablePath:process.env.SAPO_TEST_CHROMIUM,headless:true,args:['--no-sandbox']});
  try {
   const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.goto(base+'/');
   await page.locator('#identifier').fill('admin.demo');await page.locator('#password').fill(adminPass);
   await page.locator('#loginForm button').click();await page.locator('#homePeople').waitFor({state:'visible'});mark('Navegador: login y panel');
   await page.locator('#navPeople').click();await page.locator('#newPerson').waitFor({state:'visible'});
   await page.locator('#newPerson').click();await page.locator('#personForm input[name=dni]').fill('DEMO-UI-01');await page.locator('#personForm input[name=nombre]').fill('PERSONA UI');await page.locator('#personForm input[name=apellidos]').fill('FICTICIA');await page.locator('#personForm button').first().click();
   await page.locator('#personDetail').waitFor({state:'visible'});assert.match(await page.locator('#personFields').innerText(),/DEMO-UI-01/);mark('Navegador: alta y ficha de PERSONA');
   await page.locator('#navIncidents').click();await page.locator('#newIncident').waitFor({state:'visible'});
   await page.locator('#newIncident').click();await page.locator('#incidentFormView').waitFor({state:'visible'});
   await page.locator('#incidentForm input[name=titulo]').fill('Incidencia UI ficticia');await page.locator('#incidentForm textarea[name=descripcion]').fill('Prueba UI');await page.locator('#incidentForm input[type=datetime-local]').fill('2027-01-01T12:00');
   await page.locator('#incidentForm select[name=id_organizacion]').selectOption(org);await page.locator('#incidentForm select[name=id_tipo_incidente]').selectOption(type);
   await page.locator('#incidentForm button').first().click();await page.locator('#incidentDetail').waitFor({state:'visible'});assert.match(await page.locator('#incidentFields').innerText(),/REGISTRADO/);assert.match(await page.locator('#linksEmpty').innerText(),/No hay/);mark('Navegador: alta de incidencia y ficha vacía');
   await page.locator('#linkDni').fill('DEMO-UI-01');await page.locator('#findLinkPerson button').click();await page.locator('#linkForm').waitFor({state:'visible'});
   await page.locator('#linkForm select[name=id_persona]').selectOption({label:'DEMO-UI-01 · PERSONA UI FICTICIA'});await page.locator('#linkForm select[name=tipo_vinculacion]').selectOption('TESTIGO');await page.locator('#linkForm button').click();
   await page.locator('#linkRows').getByText('DEMO-UI-01',{exact:true}).waitFor();mark('Navegador: asociación recuperada en ficha');
   if(process.env.SAPO_TEST_SCREENSHOT)await page.screenshot({path:process.env.SAPO_TEST_SCREENSHOT,fullPage:true});
   page.once('dialog',dialog=>dialog.accept());await page.locator('#linkRows').getByRole('button',{name:'Archivar vínculo'}).click();await page.getByText('No hay personas vinculadas.',{exact:true}).waitFor();mark('Navegador: archivo refleja ausencia');
   await page.locator('#logout').click();await page.locator('#loginForm').waitFor({state:'visible'});assert.equal(errors.length,0);mark('Navegador: cierre de sesión y sin errores JS');
  }finally{await browser.close();}
 }else{console.log('NAVEGADOR OMITIDO: módulos de ensayo no configurados');}
 console.log('TOTAL',stages,'comprobaciones superadas');
 console.log('LIMITES: circuito en aislamiento; despliegue Windows, denegación diferenciada SAPO-005 y otros módulos pendientes.');
 passed=true;
}
run().catch(e=>{console.error(e?.message||'Prueba no completada');process.exitCode=1;}).finally(async()=>{
 if(server) await new Promise(resolve=>server.close(resolve));
 if(pool) await pool.end();
 if(connection) try{await connection.end();}catch{}
 if(clusterStarted) try{await cluster.stop();}catch(e){console.error('stop:',e.message);process.exitCode=1;}
});
