const { getDatabaseInfo } = require("../services/database.service");

function getHealth(req, res) {
    return res.status(200).json({
        status: "ok",
        service: "sapo-api",
        timestamp: new Date().toISOString()
    });
}

async function getDatabaseHealth(req, res) {
    try {
        await getDatabaseInfo();

        return res.status(200).json({
            status: "ok",
            service: "sapo-api",
            database: {
                status: "connected"
            }
        });
    } catch (error) {
        const errorCode = error.code || "SIN_CODIGO";

        console.error(
            `Comprobacion PostgreSQL fallida. Codigo: ${errorCode}`
        );

        return res.status(503).json({
            status: "error",
            service: "sapo-api",
            message: "Base de datos no disponible"
        });
    }
}

module.exports = {
    getHealth,
    getDatabaseHealth
};
