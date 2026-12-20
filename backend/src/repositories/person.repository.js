const SUMMARY_COLUMNS = `
    id_persona::TEXT AS id_persona,
    dni,
    nombre,
    apellidos,
    activo
`;

const DETAIL_COLUMNS = `
    id_persona::TEXT AS id_persona,
    dni,
    nombre,
    apellidos,
    fecha_nacimiento,
    telefono,
    email,
    domicilio,
    observaciones,
    activo,
    fecha_creacion,
    fecha_modificacion
`;

async function listPeople(executor, dni = null) {
    if (dni) {
        const query = `
            SELECT ${SUMMARY_COLUMNS}
            FROM public.persona
            WHERE activo = TRUE
              AND UPPER(BTRIM(dni)) = UPPER(BTRIM($1))
            ORDER BY id_persona
            LIMIT 100
        `;
        const { rows } = await executor.query(query, [dni]);
        return rows;
    }

    const query = `
        SELECT ${SUMMARY_COLUMNS}
        FROM public.persona
        WHERE activo = TRUE
        ORDER BY id_persona DESC
        LIMIT 100
    `;
    const { rows } = await executor.query(query);
    return rows;
}

async function findPersonById(executor, id) {
    const query = `
        SELECT ${DETAIL_COLUMNS}
        FROM public.persona
        WHERE id_persona = $1
          AND activo = TRUE
    `;
    const { rows } = await executor.query(query, [id]);
    return rows[0] ?? null;
}

async function createPerson(executor, person) {
    const query = `
        INSERT INTO public.persona (
            dni,
            nombre,
            apellidos,
            fecha_nacimiento,
            telefono,
            email,
            domicilio,
            observaciones
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
        RETURNING ${DETAIL_COLUMNS}
    `;

    const values = [
        person.dni,
        person.nombre,
        person.apellidos,
        person.fecha_nacimiento,
        person.telefono,
        person.email,
        person.domicilio,
        person.observaciones
    ];

    const { rows } = await executor.query(query, values);
    return rows[0];
}

module.exports = {
    listPeople,
    findPersonById,
    createPerson
};
