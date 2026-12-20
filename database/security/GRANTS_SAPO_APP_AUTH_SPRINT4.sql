-- S.A.P.O. — Permisos mínimos de autenticación para Sprint 4
-- Fecha: 20/12/2026
--
-- EJECUCION:
--   Conectar pgAdmin como postgres a la copia JSONB:
--   sapo_db_jsonb_prueba_20261218
--
-- SEGURIDAD:
--   * Guarda de base de datos: aborta si no se ejecuta en la copia indicada.
--   * No crea usuarios, no modifica contraseñas y no cambia datos.
--   * No concede INSERT sobre USUARIO ni HISTORIAL_PERFIL_USUARIO.
--   * No concede privilegios de administración ni permisos globales.
--   * El backend solo puede leer las columnas necesarias y actualizar
--     los contadores/fechas de control de autenticación.
--   * Las cuentas ficticias se provisionarán por separado mediante un
--     procedimiento administrativo controlado, nunca desde este script.
--
-- Alcance de esta primera concesión:
--   SAPO-004 (login) y SAPO-005 (lectura de perfiles vigentes).
--   Los permisos para personas/incidentes/vinculaciones se añadirán
--   en una ampliación específica cuando se implemente cada historia.

BEGIN;

DO $preflight$
BEGIN
    IF current_database() <> 'sapo_db_jsonb_prueba_20261218' THEN
        RAISE EXCEPTION
            'Ejecución cancelada: conecta a sapo_db_jsonb_prueba_20261218. Base actual: %',
            current_database();
    END IF;

    IF NOT EXISTS (
        SELECT 1 FROM pg_roles WHERE rolname = 'sapo_app'
    ) THEN
        RAISE EXCEPTION
            'Ejecución cancelada: no existe el rol sapo_app.';
    END IF;

    IF to_regclass('public.usuario') IS NULL
       OR to_regclass('public.perfil') IS NULL
       OR to_regclass('public.historial_perfil_usuario') IS NULL THEN
        RAISE EXCEPTION
            'Ejecución cancelada: faltan tablas necesarias para autenticación.';
    END IF;

    IF NOT has_database_privilege(
        'sapo_app',
        current_database(),
        'CONNECT'
    ) THEN
        RAISE EXCEPTION
            'Ejecución cancelada: sapo_app no tiene CONNECT en esta base.';
    END IF;
END;
$preflight$;

GRANT USAGE ON SCHEMA public TO sapo_app;

-- Login mediante username o email: se leen explícitamente ambas columnas,
-- el hash y el estado de autenticación. No se concede SELECT global de tabla.
GRANT SELECT (
    id_usuario,
    username,
    email,
    password_hash,
    intentos_fallidos,
    bloqueado_hasta,
    auth_version,
    activo
)
ON TABLE public.usuario TO sapo_app;

-- El backend solo actualiza los campos de control del proceso de login.
GRANT UPDATE (
    intentos_fallidos,
    bloqueado_hasta,
    fecha_modificacion
)
ON TABLE public.usuario TO sapo_app;

-- Lectura del perfil y de la asignación vigente para autorización.
GRANT SELECT (
    id_perfil,
    codigo,
    activo
)
ON TABLE public.perfil TO sapo_app;

GRANT SELECT (
    id_usuario,
    id_perfil,
    fecha_inicio,
    fecha_fin
)
ON TABLE public.historial_perfil_usuario TO sapo_app;

DO $verify$
BEGIN
    IF NOT has_column_privilege(
        'sapo_app', 'public.usuario', 'username', 'SELECT'
    )
    OR NOT has_column_privilege(
        'sapo_app', 'public.usuario', 'email', 'SELECT'
    )
    OR NOT has_column_privilege(
        'sapo_app', 'public.usuario', 'password_hash', 'SELECT'
    )
    OR NOT has_column_privilege(
        'sapo_app', 'public.usuario', 'activo', 'SELECT'
    )
    OR NOT has_column_privilege(
        'sapo_app', 'public.usuario', 'intentos_fallidos', 'UPDATE'
    )
    OR NOT has_column_privilege(
        'sapo_app', 'public.usuario', 'bloqueado_hasta', 'UPDATE'
    )
    OR NOT has_column_privilege(
        'sapo_app', 'public.perfil', 'codigo', 'SELECT'
    )
    OR NOT has_column_privilege(
        'sapo_app', 'public.historial_perfil_usuario', 'id_usuario', 'SELECT'
    ) THEN
        RAISE EXCEPTION
            'Verificación fallida: no se han aplicado todos los permisos requeridos para autenticación.';
    END IF;

    RAISE NOTICE
        'Permisos mínimos de autenticación concedidos y verificados para sapo_app en %.',
        current_database();
END;
$verify$;

COMMIT;
