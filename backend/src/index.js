const app = require("./app");

const PORT = Number(process.env.PORT) || 3000;

const server = app.listen(PORT, () => {
    console.log(`S.A.P.O. API escuchando en el puerto ${PORT}`);
});

function shutdown(signal) {
    console.log(`${signal} recibido. Cerrando servidor...`);

    server.close(() => {
        console.log("Servidor HTTP detenido.");
    });
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
