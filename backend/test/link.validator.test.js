const {test}=require("node:test");
const assert=require("node:assert/strict");
const {TYPES,validId,validateLink}=require("../src/validators/link.validator");
test("vínculo normaliza campos permitidos y admite los 12 tipos",()=>{
 assert.equal(TYPES.length,12);
 for(const tipo_vinculacion of TYPES) assert.equal(validateLink({id_persona:"5",tipo_vinculacion}).valid,true);
 assert.deepEqual(validateLink({id_persona:5,tipo_vinculacion:"TESTIGO",descripcion:"  Ficticia "}).data,{id_persona:"5",tipo_vinculacion:"TESTIGO",descripcion:"Ficticia"});
});
test("rechaza IDs inválidos o no representables",()=>{
 for(const id of [null,undefined,0,-1,"1.2","01","9223372036854775808",Number.MAX_SAFE_INTEGER+1,{}]) assert.equal(validId(id),false);
 assert.equal(validId("9223372036854775807"),true);
});
test("rechaza tipo desconocido, identidad impuesta y campos ajenos",()=>{
 for(const obj of [null,{},[],{id_persona:1,tipo_vinculacion:"INVENTADO"},{id_persona:1,tipo_vinculacion:"OTRO",activo:true},{id_persona:1,tipo_vinculacion:"OTRO",id_incidente:1},{id_persona:1,tipo_vinculacion:"OTRO",descripcion:5}])assert.equal(validateLink(obj).valid,false);
});
