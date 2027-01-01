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


async function listIncidents(executor,id=null) {
    const {rows}=await executor.query(`
        SELECT i.id_incidente::text AS id_incidente,i.titulo,i.fecha_incidente,
               t.nombre AS tipo,e.codigo AS estado
        FROM public.incidente i
        JOIN public.tipo_incidente t ON t.id_tipo_incidente=i.id_tipo_incidente
        JOIN public.estado_incidente e ON e.id_estado_incidente=i.id_estado_incidente
        WHERE i.activo=TRUE AND ($1::bigint IS NULL OR i.id_incidente=$1)
        ORDER BY i.id_incidente DESC LIMIT 100
    `,[id]);
    return rows;
}

async function getIncident(executor,id) {
    const {rows}=await executor.query(`
        SELECT i.id_incidente::text AS id_incidente,i.titulo,i.descripcion,i.fecha_incidente,
            i.id_organizacion::text AS id_organizacion,o.nombre AS organizacion,
            i.id_tipo_incidente::text AS id_tipo_incidente,t.nombre AS tipo,
            i.id_ubicacion::text AS id_ubicacion,u.nombre AS ubicacion,
            i.id_estado_incidente::text AS id_estado_incidente,e.codigo AS estado,e.es_terminal,
            COALESCE((
                SELECT jsonb_agg(jsonb_build_object(
                    'id_vinculacion',v.id_vinculacion::text,'id_persona',p.id_persona::text,
                    'dni',p.dni,'nombre',p.nombre,'apellidos',p.apellidos,
                    'tipo_vinculacion',v.tipo_vinculacion,'descripcion',v.descripcion
                ) ORDER BY v.id_vinculacion)
                FROM public.vinculacion_persona_incidente v
                JOIN public.persona p ON p.id_persona=v.id_persona
                WHERE v.id_incidente=i.id_incidente AND v.activo=TRUE AND p.activo=TRUE
            ),'[]'::jsonb) AS personas
        FROM public.incidente i
        JOIN public.organizacion o ON o.id_organizacion=i.id_organizacion
        JOIN public.tipo_incidente t ON t.id_tipo_incidente=i.id_tipo_incidente
        JOIN public.estado_incidente e ON e.id_estado_incidente=i.id_estado_incidente
        LEFT JOIN public.ubicacion u ON u.id_ubicacion=i.id_ubicacion
        WHERE i.id_incidente=$1 AND i.activo=TRUE
    `,[id]);
    return rows[0]??null;
}

async function linkPerson(executor,id,data) {
    const {rows}=await executor.query(`
        INSERT INTO public.vinculacion_persona_incidente(id_incidente,id_persona,tipo_vinculacion,descripcion)
        VALUES($1,$2,$3,$4)
        RETURNING id_vinculacion::text AS id_vinculacion,id_incidente::text AS id_incidente,
            id_persona::text AS id_persona,tipo_vinculacion,descripcion,activo
    `,[id,data.id_persona,data.tipo_vinculacion,data.descripcion]);
    return rows[0];
}

async function archiveLink(executor,id,linkId) {
    const {rows}=await executor.query(
        "SELECT id_vinculacion::text AS id_vinculacion,activo FROM public.fn_archivar_vinculacion($1,$2)",
        [id,linkId]
    );
    return rows[0]??null;
}
module.exports={listActiveCatalogs,createIncident,listIncidents,getIncident,linkPerson,archiveLink};
