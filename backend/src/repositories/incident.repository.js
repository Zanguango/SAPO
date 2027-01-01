async function listActiveCatalogs(executor) {
    const [organizations, types, locations] = await Promise.all([
        executor.query(
            "SELECT id_organizacion::text AS id, nombre FROM public.organizacion WHERE activo = TRUE ORDER BY nombre, id_organizacion"
        ),
        executor.query(
            "SELECT id_tipo_incidente::text AS id, nombre FROM public.tipo_incidente WHERE activo = TRUE ORDER BY nombre, id_tipo_incidente"
        ),
        executor.query(
            "SELECT id_ubicacion::text AS id, nombre FROM public.ubicacion WHERE activo = TRUE ORDER BY nombre, id_ubicacion"
        )
    ]);
    return {
        organizaciones: organizations.rows,
        tipos_incidente: types.rows,
        ubicaciones: locations.rows
    };
}

async function createIncident(executor, incident) {
    const {rows} = await executor.query(`
        WITH created AS (
            INSERT INTO public.incidente
                (titulo, descripcion, fecha_incidente, id_organizacion,
                 id_tipo_incidente, id_ubicacion)
            VALUES ($1, $2, $3, $4, $5, $6)
            RETURNING id_incidente, titulo, descripcion, fecha_incidente,
                id_organizacion, id_tipo_incidente, id_ubicacion, id_estado_incidente
        )
        SELECT c.id_incidente::text AS id_incidente, c.titulo, c.descripcion,
            c.fecha_incidente, c.id_organizacion::text AS id_organizacion,
            c.id_tipo_incidente::text AS id_tipo_incidente, c.id_ubicacion::text AS id_ubicacion,
            c.id_estado_incidente::text AS id_estado_incidente, e.codigo AS estado
        FROM created c
        JOIN public.estado_incidente e ON e.id_estado_incidente = c.id_estado_incidente
    `, [
        incident.titulo, incident.descripcion, incident.fecha_incidente,
        incident.id_organizacion, incident.id_tipo_incidente, incident.id_ubicacion
    ]);
    return rows[0];
}

module.exports = {listActiveCatalogs, createIncident};
