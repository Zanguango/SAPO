async function findUserForLogin(client, identifier) {
    const query = `
        SELECT
            id_usuario::TEXT AS id_usuario,
            username,
            password_hash,
            intentos_fallidos,
            bloqueado_hasta,
            auth_version,
            activo
        FROM public.usuario
        WHERE LOWER(BTRIM(username)) = LOWER(BTRIM($1))
           OR LOWER(BTRIM(email)) = LOWER(BTRIM($1))
        ORDER BY id_usuario
        LIMIT 1
        FOR UPDATE
    `;

    const { rows } = await client.query(query, [identifier]);
    return rows[0] ?? null;
}

async function incrementFailedAttempts(client, userId, maxAttempts, lockMinutes) {
    const query = `
        UPDATE public.usuario
        SET
            intentos_fallidos = intentos_fallidos + 1,
            bloqueado_hasta = CASE
                WHEN intentos_fallidos + 1 >= $2
                THEN CURRENT_TIMESTAMP + ($3 * INTERVAL '1 minute')
                ELSE bloqueado_hasta
            END,
            fecha_modificacion = CURRENT_TIMESTAMP
        WHERE id_usuario = $1
    `;

    await client.query(query, [userId, maxAttempts, lockMinutes]);
}

async function resetFailedAttempts(client, userId) {
    const query = `
        UPDATE public.usuario
        SET
            intentos_fallidos = 0,
            bloqueado_hasta = NULL,
            fecha_modificacion = CURRENT_TIMESTAMP
        WHERE id_usuario = $1
    `;

    await client.query(query, [userId]);
}

async function getUserPrincipal(executor, userId) {
    const query = `
        SELECT
            u.id_usuario::TEXT AS id_usuario,
            u.username,
            u.activo,
            u.auth_version,
            COALESCE(
                ARRAY_AGG(DISTINCT p.codigo ORDER BY p.codigo)
                    FILTER (WHERE p.id_perfil IS NOT NULL),
                ARRAY[]::VARCHAR[]
            ) AS roles
        FROM public.usuario AS u
        LEFT JOIN public.historial_perfil_usuario AS h
            ON h.id_usuario = u.id_usuario
           AND h.fecha_inicio <= CURRENT_TIMESTAMP
           AND (
                h.fecha_fin IS NULL
                OR h.fecha_fin > CURRENT_TIMESTAMP
           )
        LEFT JOIN public.perfil AS p
            ON p.id_perfil = h.id_perfil
           AND p.activo = TRUE
        WHERE u.id_usuario = $1
        GROUP BY
            u.id_usuario,
            u.username,
            u.activo,
            u.auth_version
    `;

    const { rows } = await executor.query(query, [userId]);
    return rows[0] ?? null;
}

module.exports = {
    findUserForLogin,
    incrementFailedAttempts,
    resetFailedAttempts,
    getUserPrincipal
};
