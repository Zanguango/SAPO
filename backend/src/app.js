const express = require("express");
const healthRoutes = require("./routes/health.routes");
const authRoutes = require("./routes/auth.routes");
const personRoutes = require("./routes/person.routes");
const incidentRoutes = require("./routes/incident.routes");

const app = express();

app.disable("x-powered-by");
app.use(express.json({ limit: "10kb" }));

app.use("/api/health", healthRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/personas", personRoutes);
app.use("/api/incidencias", incidentRoutes);

app.use((req, res) => {
    res.status(404).json({
        status: "error",
        message: "Ruta no encontrada"
    });
});

app.use((error, req, res, next) => {
    if (res.headersSent) {
        return next(error);
    }

    if (error?.type === "entity.parse.failed") {
        return res.status(400).json({
            status: "error",
            message: "El cuerpo JSON no tiene un formato válido"
        });
    }

    const errorCode = error?.code || "SIN_CODIGO";
    console.error(`Error interno de la API. Código: ${errorCode}`);

    return res.status(500).json({
        status: "error",
        message: "Error interno del servidor"
    });
});

module.exports = app;
