const config = require("./config/env");
const app = require("./app");

const server = app.listen(config.port, () => {
    console.log(`S.A.P.O. API escuchando en el puerto ${config.port}`);
});

function shutdown(signal) {
    console.log(`${signal} recibido. Cerrando servidor...`);

    server.close(() => {
        console.log("Servidor HTTP detenido.");
    });
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
