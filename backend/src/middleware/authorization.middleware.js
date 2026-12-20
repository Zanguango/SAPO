const { hasPermission, PERMISSION_ROLES } = require("../security/permissions");

function requirePermission(permission) {
    if (!Object.prototype.hasOwnProperty.call(PERMISSION_ROLES, permission)) {
        throw new Error(`Permiso no definido: ${permission}`);
    }

    return function authorize(req, res, next) {
        if (!req.auth) {
            return res.status(401).json({
                status: "error",
                message: "Autenticación requerida"
            });
        }

        if (!hasPermission(req.auth.roles, permission)) {
            return res.status(403).json({
                status: "error",
                message: "Acceso denegado"
            });
        }

        return next();
    };
}

module.exports = { requirePermission };
