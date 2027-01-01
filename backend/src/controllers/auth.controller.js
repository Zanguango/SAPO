const config = require("../config/env");
const { authenticate } = require("../services/auth.service");
const { signAccessToken } = require("../services/token.service");

async function login(req, res, next) {
    res.set("Cache-Control", "no-store");

    const identifier = req.body?.identifier;
    const password = req.body?.password;

    if (
        typeof identifier !== "string"
        || identifier.trim().length < 1
        || identifier.trim().length > 254
        || identifier.includes("\0")
        || typeof password !== "string"
        || password.length < 1
        || Buffer.byteLength(password, "utf8") > 1024
    ) {
        return res.status(400).json({
            status: "error",
            message: "Se requiere identifier y password con un formato válido"
        });
    }

    try {
        const principal = await authenticate(identifier.trim(), password);

        if (!principal) {
            return res.status(401).json({
                status: "error",
                message: "Credenciales no válidas"
            });
        }

        const accessToken = signAccessToken(principal);

        return res.status(200).json({
            status: "ok",
            tokenType: "Bearer",
            accessToken,
            expiresIn: config.auth.tokenTtlSeconds,
            user: {
                id: principal.id_usuario,
                username: principal.username,
                roles: principal.roles
            }
        });
    } catch (error) {
        return next(error);
    }
}

function me(req, res) {
    res.set("Cache-Control", "no-store");

    return res.status(200).json({
        status: "ok",
        user: {
            id: req.auth.id,
            username: req.auth.username,
            roles: req.auth.roles
        }
    });
}

module.exports = {
    login,
    me
};
