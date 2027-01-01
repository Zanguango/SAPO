const MAX_BIGINT = 9223372036854775807n;
const ALLOWED_FIELDS = new Set([
    "titulo", "descripcion", "fecha_incidente",
    "id_organizacion", "id_tipo_incidente", "id_ubicacion"
]);

function normalizeId(value, field, errors, optional = false) {
    if (optional && (value === undefined || value === null)) {
        return null;
    }
    const candidate = typeof value === "number" && Number.isSafeInteger(value)
        ? String(value)
        : value;
    if (typeof candidate !== "string" || !/^[1-9]\d{0,18}$/.test(candidate)
        || BigInt(candidate) > MAX_BIGINT) {
        errors.push(`${field} debe ser un identificador entero positivo válido.`);
        return null;
    }
    return candidate;
}

function isValidTimestamp(value) {
    if (typeof value !== "string") return false;
    const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.\d{1,3})?(Z|[+-]\d{2}:\d{2})$/.exec(value);
    if (!match) return false;
    const [, y, m, d, h, min, sec, zone] = match;
    const year = Number(y), month = Number(m), day = Number(d);
    if (year < 1 || Number(h) > 23 || Number(min) > 59 || Number(sec) > 59) return false;
    if (zone !== "Z" && (Number(zone.slice(1, 3)) > 14
        || Number(zone.slice(4)) > 59
        || (Number(zone.slice(1, 3)) === 14 && Number(zone.slice(4)) !== 0))) return false;
    const calendar = new Date(0);
    calendar.setUTCHours(0, 0, 0, 0);
    calendar.setUTCFullYear(year, month - 1, day);
    return calendar.getUTCFullYear() === year
        && calendar.getUTCMonth() === month - 1
        && calendar.getUTCDate() === day
        && Number.isFinite(Date.parse(value));
}

function requiredText(value, field, errors, max = null) {
    if (typeof value !== "string" || !value.trim() || value.includes("\0")) {
        errors.push(`${field} debe ser texto no vacío.`);
        return null;
    }
    const text = value.trim();
    if (max !== null && [...text].length > max) {
        errors.push(`${field} no puede superar ${max} caracteres.`);
    }
    return text;
}

function validateIncidentInput(input) {
    const errors = [];
    if (!input || typeof input !== "object" || Array.isArray(input)) {
        return {valid: false, errors: ["El cuerpo debe ser un objeto JSON."]};
    }
    for (const field of Object.keys(input)) {
        if (!ALLOWED_FIELDS.has(field)) errors.push(`El campo ${field} no está permitido.`);
    }
    const data = {
        titulo: requiredText(input.titulo, "titulo", errors, 200),
        descripcion: requiredText(input.descripcion, "descripcion", errors),
        fecha_incidente: input.fecha_incidente,
        id_organizacion: normalizeId(input.id_organizacion, "id_organizacion", errors),
        id_tipo_incidente: normalizeId(input.id_tipo_incidente, "id_tipo_incidente", errors),
        id_ubicacion: normalizeId(input.id_ubicacion, "id_ubicacion", errors, true)
    };
    if (!isValidTimestamp(data.fecha_incidente)) {
        errors.push("fecha_incidente debe ser una fecha/hora válida ISO 8601 con zona horaria.");
    }
    return {valid: errors.length === 0, errors, data};
}

module.exports = {validateIncidentInput};
