const { Pool } = require("pg");
const config = require("./env");

const pool = new Pool({
    host: config.database.host,
    port: config.database.port,
    database: config.database.name,
    user: config.database.user,
    password: config.database.password,
    max: 5,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 5000
});

// Gestiona errores de conexiones inactivas del pool.
// No se registran contraseñas ni detalles internos.
pool.on("error", (error) => {
    const errorCode = error.code || "SIN_CODIGO";

    console.error(
        `Error en una conexión PostgreSQL inactiva. Código: ${errorCode}`
    );
});

module.exports = pool;
