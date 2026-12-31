-- S.A.P.O. — Permisos mínimos de aplicación para PERSONA (Sprint 4)
-- Fecha de elaboración: 20/12/2026
-- Última revisión de seguridad: 31/12/2026 (corrección de comprobación DELETE)
--
-- EJECUCION:
--   Conectar en pgAdmin como postgres a la base activa sapo_db.
--   Ejecutar este script una sola vez. No ejecutarlo sobre las bases
--   históricas o de prueba.
--
-- SEGURIDAD:
--   * Guarda de base de datos: aborta fuera de sapo_db.
--   * No crea, modifica ni elimina filas.
--   * No concede UPDATE, DELETE ni privilegios globales.
--   * Solo habilita lectura de campos de PERSONA y alta de personas.
--   * El ID y el estado activo los determina PostgreSQL.
--   * No afecta a USUARIO, PERFIL ni historiales de asignación.

BEGIN;

DO $preflight$
BEGIN
    IF current_database() <> 'sapo_db' THEN
        RAISE EXCEPTION
            'Ejecución cancelada: conecta a sapo_db. Base actual: %',
            current_database();
    END IF;

    IF NOT EXISTS (
        SELECT 1 FROM pg_roles WHERE rolname = 'sapo_app'
    ) THEN
        RAISE EXCEPTION
            'Ejecución cancelada: no existe el rol sapo_app.';
    END IF;

    IF to_regclass('public.persona') IS NULL THEN
        RAISE EXCEPTION
            'Ejecución cancelada: no existe public.persona.';
    END IF;
END;
$preflight$;

GRANT USAGE ON SCHEMA public TO sapo_app;

GRANT SELECT (
    id_persona,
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
)
ON TABLE public.persona TO sapo_app;

-- La API no proporciona identificadores. Se concede USAGE solo sobre la
-- secuencia identity de PERSONA para permitir el valor generado por PostgreSQL.
DO $grant_identity$
DECLARE
    v_sequence TEXT := pg_get_serial_sequence('public.persona', 'id_persona');
BEGIN
    IF v_sequence IS NULL THEN
        RAISE EXCEPTION
            'No se encontró la secuencia identity de public.persona.id_persona.';
    END IF;

    EXECUTE format('GRANT USAGE ON SEQUENCE %s TO sapo_app', v_sequence);
END;
$grant_identity$;

GRANT INSERT (
    dni,
    nombre,
    apellidos,
    fecha_nacimiento,
    telefono,
    email,
    domicilio,
    observaciones
)
ON TABLE public.persona TO sapo_app;

DO $verify$
BEGIN
    IF NOT has_column_privilege(
        'sapo_app', 'public.persona', 'id_persona', 'SELECT'
    )
    OR NOT has_column_privilege(
        'sapo_app', 'public.persona', 'dni', 'SELECT'
    )
    OR NOT has_column_privilege(
        'sapo_app', 'public.persona', 'observaciones', 'SELECT'
    )
    OR NOT has_column_privilege(
        'sapo_app', 'public.persona', 'dni', 'INSERT'
    )
    OR NOT has_column_privilege(
        'sapo_app', 'public.persona', 'apellidos', 'INSERT'
    )
    OR NOT has_sequence_privilege(
        'sapo_app', pg_get_serial_sequence('public.persona', 'id_persona'), 'USAGE'
    )
    OR has_table_privilege(
        'sapo_app', 'public.persona', 'UPDATE'
    )
    OR has_any_column_privilege(
        'sapo_app', 'public.persona', 'UPDATE'
    )
    -- DELETE es un privilegio de tabla; PostgreSQL no admite DELETE
    -- como privilegio de columna (has_any_column_privilege).
    OR has_table_privilege(
        'sapo_app', 'public.persona', 'DELETE'
    )
    THEN
        RAISE EXCEPTION
            'Verificación fallida: privilegios PERSONA incompletos o excesivos.';
    END IF;

    RAISE NOTICE
        'Permisos mínimos de PERSONA concedidos y verificados para sapo_app en sapo_db.';
END;
$verify$;

COMMIT;
