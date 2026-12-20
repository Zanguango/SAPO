const PERMISSION_ROLES = Object.freeze({
    "persona:read": Object.freeze(["ADMINISTRADOR", "AGENTE"]),
    "persona:write": Object.freeze(["ADMINISTRADOR", "AGENTE"]),
    "incident:read": Object.freeze(["ADMINISTRADOR", "AGENTE"]),
    "incident:create": Object.freeze(["ADMINISTRADOR", "AGENTE"]),
    "incident:associate": Object.freeze(["ADMINISTRADOR", "AGENTE"]),
    "incident:transition": Object.freeze(["ADMINISTRADOR", "AGENTE"]),
    "alerts:read": Object.freeze(["ADMINISTRADOR", "AGENTE"]),
    "organization:read": Object.freeze(["ADMINISTRADOR", "AGENTE"]),
    "organization:write": Object.freeze(["ADMINISTRADOR"]),
    "reports:read": Object.freeze(["ADMINISTRADOR"]),
    "statistics:read": Object.freeze(["ADMINISTRADOR"])
});

function hasPermission(roles, permission) {
    const allowedRoles = PERMISSION_ROLES[permission];

    if (!allowedRoles || !Array.isArray(roles)) {
        return false;
    }

    return roles.some(role => allowedRoles.includes(role));
}

module.exports = {
    PERMISSION_ROLES,
    hasPermission
};
