const ALLOWED_FIELDS = new Set([
    "dni",
    "nombre",
    "apellidos",
    "fecha_nacimiento",
    "telefono",
    "email",
    "domicilio",
    "observaciones"
]);

function optionalText(value, field, errors, maxLength = null) {
    if (value === undefined || value === null || value === "") {
        return null;
    }

    if (typeof value !== "string") {
        errors.push(`${field} debe ser texto.`);
        return null;
    }

    if (value.includes("\0")) {
        errors.push(`${field} no admite caracteres nulos.`);
        return null;
    }

    const normalized = value.trim();

    if (maxLength !== null && normalized.length > maxLength) {
        errors.push(`${field} no puede superar ${maxLength} caracteres.`);
        return null;
    }

    return normalized || null;
}

function isValidDateOnly(value) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);

    if (!match) {
        return false;
    }

    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    if (year < 1) {
        return false;
    }

    const date = new Date(0);
    date.setUTCHours(0, 0, 0, 0);
    date.setUTCFullYear(year, month - 1, day);

    return date.getUTCFullYear() === year
        && date.getUTCMonth() === month - 1
        && date.getUTCDate() === day;
}

function validatePersonInput(input) {
    const errors = [];

    if (
        input === null
        || typeof input !== "object"
        || Array.isArray(input)
    ) {
        return {
            valid: false,
            errors: ["El cuerpo debe ser un objeto JSON."]
        };
    }

    for (const field of Object.keys(input)) {
        if (!ALLOWED_FIELDS.has(field)) {
            errors.push(`El campo ${field} no está permitido.`);
        }
    }

    const dni = optionalText(input.dni, "dni", errors, 20);
    const nombre = optionalText(input.nombre, "nombre", errors, 100);
    const apellidos = optionalText(input.apellidos, "apellidos", errors, 150);
    const fechaNacimiento = optionalText(
        input.fecha_nacimiento,
        "fecha_nacimiento",
        errors,
        10
    );
    const telefono = optionalText(input.telefono, "telefono", errors, 30);
    const email = optionalText(input.email, "email", errors, 254);
    const domicilio = optionalText(input.domicilio, "domicilio", errors);
    const observaciones = optionalText(
        input.observaciones,
        "observaciones",
        errors
    );

    if (!dni) {
        errors.push("dni es obligatorio.");
    }

    if (!nombre) {
        errors.push("nombre es obligatorio.");
    }

    if (!apellidos) {
        errors.push("apellidos es obligatorio.");
    }

    if (fechaNacimiento && !isValidDateOnly(fechaNacimiento)) {
        errors.push("fecha_nacimiento debe ser una fecha válida con formato YYYY-MM-DD.");
    }

    if (
        email
        && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
        errors.push("email no tiene un formato válido.");
    }

    return {
        valid: errors.length === 0,
        errors,
        data: {
            dni,
            nombre,
            apellidos,
            fecha_nacimiento: fechaNacimiento,
            telefono,
            email,
            domicilio,
            observaciones
        }
    };
}

module.exports = {
    validatePersonInput
};
