const { randomBytes } = require("node:crypto");
const pool = require("../config/database");
const config = require("../config/env");
const authRepository = require("../repositories/auth.repository");
const {
    hashPassword,
    verifyPassword
} = require("./password.service");

const dummyHashPromise = hashPassword(randomBytes(32).toString("base64url"));

async function authenticate(identifier, password) {
    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        const user = await authRepository.findUserForLogin(client, identifier);

        if (!user) {
            await client.query("COMMIT");
            await verifyPassword(password, await dummyHashPromise);
            return null;
        }

        // La verificación se realiza incluso para usuarios inactivos/bloqueados,
        // evitando diferencias de tiempo fáciles de explotar para enumerar cuentas.
        const passwordMatches = await verifyPassword(password, user.password_hash);
        const lockedUntil = user.bloqueado_hasta
            ? new Date(user.bloqueado_hasta).getTime()
            : 0;
        const isLocked = Number.isFinite(lockedUntil) && lockedUntil > Date.now();

        if (!user.activo || isLocked || !passwordMatches) {
            if (user.activo && !isLocked && !passwordMatches) {
                await authRepository.incrementFailedAttempts(
                    client,
                    user.id_usuario,
                    config.auth.maxFailedAttempts,
                    config.auth.lockDurationMinutes
                );
            }

            await client.query("COMMIT");
            return null;
        }

        await authRepository.resetFailedAttempts(client, user.id_usuario);

        const principal = await authRepository.getUserPrincipal(
            client,
            user.id_usuario
        );

        await client.query("COMMIT");

        if (!principal || !principal.activo) {
            return null;
        }

        return principal;
    } catch (error) {
        try {
            await client.query("ROLLBACK");
        } catch {
            // Se conserva el error original; el pool descartará la conexión si procede.
        }
        throw error;
    } finally {
        client.release();
    }
}

module.exports = { authenticate };
