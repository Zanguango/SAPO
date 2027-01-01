const pool = require("../config/database");
const incidentRepository = require("../repositories/incident.repository");
const {validateIncidentInput} = require("../validators/incident.validator");

async function catalogs(req, res, next) {
    try {
        const items = await incidentRepository.listActiveCatalogs(pool);
        return res.status(200).json({status: "ok", items});
    } catch (error) {
        return next(error);
    }
}

const INVALID_REFERENCES = new Set([
    "La organización del incidente debe estar activa.",
    "El tipo de incidente debe estar activo.",
    "La ubicación debe estar activa."
]);

async function create(req, res, next) {
    const validation = validateIncidentInput(req.body);
    if (!validation.valid) {
        return res.status(400).json({
            status: "error", message: "Los datos de la incidencia no son válidos.",
            errors: validation.errors
        });
    }
    try {
        const item = await incidentRepository.createIncident(pool, validation.data);
        if (!item) throw new Error("No se obtuvo la incidencia creada.");
        return res.status(201).json({status: "ok", item});
    } catch (error) {
        if (error.code === "23503" || error.code === "23514" || error.code === "23502"
            || (error.code === "P0001" && INVALID_REFERENCES.has(error.message))) {
            return res.status(400).json({
                status: "error",
                message: "La incidencia incumple una regla de validación o una referencia activa."
            });
        }
        return next(error);
    }
}


const {validId,validateLink}=require("../validators/link.validator");
function badId(res) { return res.status(400).json({status:"error",message:"Identificador inválido."}); }
function notFound(res) { return res.status(404).json({status:"error",message:"Registro no encontrado."}); }
async function list(req,res,next) {
    if(req.query.id!==undefined && !validId(req.query.id)) return badId(res);
    try {
        const items=await incidentRepository.listIncidents(pool,req.query.id??null);
        return res.status(200).json({status:"ok",count:items.length,items});
    } catch(error){return next(error);}
}
async function detail(req,res,next) {
    if(!validId(req.params.id)) return badId(res);
    try {
        const item=await incidentRepository.getIncident(pool,req.params.id);
        if(!item) return notFound(res);
        return res.status(200).json({status:"ok",item});
    } catch(error){return next(error);}
}
async function link(req,res,next) {
    if(!validId(req.params.id)) return badId(res);
    const validation=validateLink(req.body);
    if(!validation.valid) return res.status(400).json({status:"error",message:"Vinculación no válida.",errors:validation.errors});
    try {
        const item=await incidentRepository.linkPerson(pool,req.params.id,validation.data);
        return res.status(201).json({status:"ok",item});
    } catch(error) {
        if(error.code==="23505" && error.constraint==="uq_vinculacion_activa") return res.status(409).json({status:"error",message:"Ya existe esta vinculación activa."});
        if(["23503","23514","23502"].includes(error.code) || (error.code==="P0001" && ["La persona debe estar activa para crear la vinculación.","El incidente debe estar activo y no terminal."].includes(error.message))) {
            return res.status(400).json({status:"error",message:"La persona o incidencia no cumple las condiciones de vinculación."});
        }
        return next(error);
    }
}
async function archive(req,res,next) {
    if(!validId(req.params.id)||!validId(req.params.linkId)) return badId(res);
    if(req.body!==undefined && (!req.body || Array.isArray(req.body)||typeof req.body!=="object"||Object.keys(req.body).length>0)) return res.status(400).json({status:"error",message:"El archivo no admite campos."});
    try {
        const item=await incidentRepository.archiveLink(pool,req.params.id,req.params.linkId);
        if(!item) return notFound(res);
        return res.status(200).json({status:"ok",item});
    } catch(error){return next(error);}
}
module.exports={catalogs,create,list,detail,link,archive};
