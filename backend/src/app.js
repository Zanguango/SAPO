const express = require("express");
const path = require("node:path");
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

// Interfaz académica de mismo origen; el token permanece en memoria del navegador.
app.use(express.static(path.resolve(__dirname, "../../frontend"), {
    setHeaders: res => res.setHeader("Content-Security-Policy", "default-src 'self'; script-src 'self'; style-src 'self'; frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'")
}));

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

    if (error?.type === "entity.too.large") {
        return res.status(413).json({
            status: "error",
            message: "El cuerpo JSON supera el límite de 10 KB"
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
