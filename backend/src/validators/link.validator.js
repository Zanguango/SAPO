const TYPES = Object.freeze([
    "VICTIMA","AFECTADO","PERJUDICADO","DENUNCIANTE","TESTIGO","INVESTIGADO",
    "DETENIDO","PRESUNTO_AUTOR","REPRESENTANTE","SOLICITANTE","AGENTE_ACTUANTE","OTRO"
]);
function validId(value) {
    if(typeof value==="number" && Number.isSafeInteger(value)) value=String(value);
    return typeof value==="string" && /^[1-9]\d{0,18}$/.test(value) && BigInt(value)<=9223372036854775807n;
}
function validateLink(input) {
    const errors=[];
    if(!input || typeof input!=="object" || Array.isArray(input)) return {valid:false,errors:["El cuerpo debe ser un objeto JSON."]};
    for(const key of Object.keys(input)) if(!["id_persona","tipo_vinculacion","descripcion"].includes(key)) errors.push("Campo no permitido: "+key);
    if(!validId(input.id_persona)) errors.push("Identificador de persona inválido.");
    if(!TYPES.includes(input.tipo_vinculacion)) errors.push("Tipo de vinculación no permitido.");
    const description=input.descripcion;
    if(description!==undefined && description!==null && (typeof description!=="string" || description.includes("\0"))) errors.push("Descripción inválida.");
    return {valid:errors.length===0,errors,data:{id_persona:String(input.id_persona),tipo_vinculacion:input.tipo_vinculacion,descripcion:typeof description==="string"?description.trim()||null:null}};
}
module.exports={TYPES,validId,validateLink};
