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

module.exports = {catalogs, create};
