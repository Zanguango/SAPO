const config = require("./config/env");
const app = require("./app");
const pool = require("./config/database");

const server = app.listen(config.port, () => {
    console.log(`S.A.P.O. API escuchando en el puerto ${config.port}`);
});

let shutdownStarted = false;

function shutdown(signal) {
    if (shutdownStarted) {
        return;
    }

    shutdownStarted = true;
    console.log(`${signal} recibido. Cerrando servidor...`);

    server.close(async () => {
        try {
            await pool.end();
            console.log("Servidor HTTP y pool PostgreSQL cerrados correctamente.");
        } catch (error) {
            const errorCode = error.code || "SIN_CODIGO";
            console.error(`Error al cerrar el pool PostgreSQL. Código: ${errorCode}`);
            process.exitCode = 1;
        }
    });
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
