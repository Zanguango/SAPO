const pool = require("../config/database");
const personRepository = require("../repositories/person.repository");
const { validatePersonInput } = require("../validators/person.validator");

function isValidPersonId(value) {
    if (typeof value !== "string" || !/^[1-9]\d{0,18}$/.test(value)) {
        return false;
    }

    try {
        return BigInt(value) <= 9223372036854775807n;
    } catch {
        return false;
    }
}

async function list(req, res, next) {
    const dni = req.query.dni;

    if (dni !== undefined && (
        typeof dni !== "string"
        || dni.trim().length < 1
        || dni.trim().length > 20
        || dni.includes("\0")
    )) {
        return res.status(400).json({
            status: "error",
            message: "El parámetro dni debe contener entre 1 y 20 caracteres y no admitir caracteres nulos."
        });
    }

    try {
        const items = await personRepository.listPeople(
            pool,
            dni === undefined ? null : dni.trim()
        );

        return res.status(200).json({
            status: "ok",
            count: items.length,
            items
        });
    } catch (error) {
        return next(error);
    }
}

async function getById(req, res, next) {
    if (!isValidPersonId(req.params.id)) {
        return res.status(400).json({
            status: "error",
            message: "El identificador de persona no es válido."
        });
    }

    try {
        const person = await personRepository.findPersonById(
            pool,
            req.params.id
        );

        if (!person) {
            return res.status(404).json({
                status: "error",
                message: "Persona no encontrada."
            });
        }

        return res.status(200).json({
            status: "ok",
            item: person
        });
    } catch (error) {
        return next(error);
    }
}

async function create(req, res, next) {
    const validation = validatePersonInput(req.body);

    if (!validation.valid) {
        return res.status(400).json({
            status: "error",
            message: "Los datos de la persona no son válidos.",
            errors: validation.errors
        });
    }

    try {
        const person = await personRepository.createPerson(
            pool,
            validation.data
        );

        return res.status(201).json({
            status: "ok",
            item: person
        });
    } catch (error) {
        if (error.code === "23505" && (
            error.constraint === "uq_persona_dni_normalizado"
            || error.constraint === "PERSONA_pkey"
        )) {
            return res.status(409).json({
                status: "error",
                message: "Ya existe una persona con ese DNI."
            });
        }

        if (error.code === "23514" || error.code === "23502") {
            return res.status(400).json({
                status: "error",
                message: "Los datos de la persona incumplen una regla de validación."
            });
        }

        return next(error);
    }
}

module.exports = {
    list,
    getById,
    create
};
