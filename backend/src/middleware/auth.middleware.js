const pool = require("../config/database");
const authRepository = require("../repositories/auth.repository");
const { verifyAccessToken } = require("../services/token.service");

async function requireAuthentication(req, res, next) {
    const authorization = req.get("authorization") || "";
    const match = authorization.match(/^Bearer\s+([^\s]+)$/i);

    if (!match) {
        return res.status(401).json({
            status: "error",
            message: "Autenticación requerida"
        });
    }

    try {
        const tokenPayload = verifyAccessToken(match[1]);
        const principal = await authRepository.getUserPrincipal(
            pool,
            tokenPayload.sub
        );

        if (
            !principal
            || !principal.activo
            || Number(principal.auth_version) !== tokenPayload.ver
        ) {
            return res.status(401).json({
                status: "error",
                message: "Token no válido o sesión revocada"
            });
        }

        req.auth = {
            id: principal.id_usuario,
            username: principal.username,
            roles: principal.roles
        };

        return next();
    } catch (error) {
        if (error.message && (
            error.message.startsWith("Token no válido")
            || error.message.startsWith("Token caducado")
        )) {
            return res.status(401).json({
                status: "error",
                message: "Token no válido o caducado"
            });
        }

        return next(error);
    }
}

module.exports = { requireAuthentication };
