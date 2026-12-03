const express = require("express");
const healthRoutes = require("./routes/health.routes");

const app = express();

app.disable("x-powered-by");
app.use(express.json({ limit: "10kb" }));

app.use("/api/health", healthRoutes);

app.use((req, res) => {
    res.status(404).json({
        status: "error",
        message: "Ruta no encontrada"
    });
});

module.exports = app;
