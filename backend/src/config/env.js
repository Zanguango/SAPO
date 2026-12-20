const path = require("node:path");
const dotenv = require("dotenv");

const envPath = path.resolve(__dirname, "../../.env");

const result = dotenv.config({ path: envPath });

if (result.error && result.error.code !== "ENOENT") {
    throw result.error;
}

function readPositiveInteger(name, defaultValue) {
    const rawValue = process.env[name];

    if (rawValue === undefined || rawValue.trim() === "") {
        return defaultValue;
    }

    const value = Number(rawValue);

    if (!Number.isInteger(value) || value < 1 || value > 65535) {
        throw new Error(`La variable ${name} debe ser un entero entre 1 y 65535.`);
    }

    return value;
}

function readRequired(name, defaultValue) {
    const value = process.env[name]?.trim() || defaultValue;

    if (!value) {
        throw new Error(`La variable ${name} es obligatoria.`);
    }

    return value;
}

const tokenTtlSeconds = readPositiveInteger("AUTH_TOKEN_TTL_SECONDS", 900);

if (tokenTtlSeconds > 3600) {
    throw new Error("AUTH_TOKEN_TTL_SECONDS no puede superar 3600 segundos.");
}

const config = Object.freeze({
    port: readPositiveInteger("PORT", 3000),

    database: Object.freeze({
        host: readRequired("DB_HOST", "localhost"),
        port: readPositiveInteger("DB_PORT", 5432),
        name: readRequired("DB_NAME", "sapo_db"),
        user: readRequired("DB_USER", "sapo_app"),
        password: process.env.DB_PASSWORD ?? ""
    }),

    auth: Object.freeze({
        tokenSecret: process.env.AUTH_TOKEN_SECRET?.trim() ?? "",
        tokenTtlSeconds,
        maxFailedAttempts: readPositiveInteger("AUTH_MAX_FAILED_ATTEMPTS", 5),
        lockDurationMinutes: readPositiveInteger("AUTH_LOCK_DURATION_MINUTES", 15)
    })
});

module.exports = config;
