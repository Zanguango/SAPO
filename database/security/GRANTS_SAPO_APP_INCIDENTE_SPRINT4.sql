-- S.A.P.O. — SAPO-012, concesión controlada para alta de INCIDENTE
-- Ejecutar solo tras revisión como postgres en sapo_db. No modifica filas.
-- La guarda también permite ensayar en un clúster nuevo y aislado llamado sapo_db.
-- Requiere una instalación nueva de este rol dedicado; no reutiliza roles existentes.
BEGIN;

DO $preflight$
BEGIN
    IF current_database() <> 'sapo_db' OR current_user <> 'postgres' THEN
        RAISE EXCEPTION 'Ejecución cancelada: se requiere sapo_db y postgres.';
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'sapo_app')
       OR EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'sapo_incident_validator') THEN
        RAISE EXCEPTION 'Roles inesperados; revisar la instalación antes de continuar.';
    END IF;
    IF has_schema_privilege('sapo_app', 'public', 'CREATE') THEN
        RAISE EXCEPTION 'sapo_app no debe tener CREATE sobre public.';
    END IF;
    IF NOT EXISTS (
        SELECT 1 FROM pg_trigger
        WHERE tgrelid = 'public.incidente'::regclass
          AND tgname = 'trg_validar_alta_incidente'
          AND tgfoid = 'public.fn_validar_alta_incidente()'::regprocedure
          AND tgenabled IN ('O', 'A')
          AND NOT tgisinternal
    ) THEN
        RAISE EXCEPTION 'No se encontró el trigger canónico de alta habilitado.';
    END IF;
END;
$preflight$;

CREATE ROLE sapo_incident_validator NOLOGIN NOINHERIT NOSUPERUSER
    NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS;
GRANT USAGE ON SCHEMA public TO sapo_incident_validator;
-- UPDATE(activo) únicamente permite adquirir los bloqueos en la función
-- fija; el rol no tiene login ni se concede a sapo_app. La función no
-- ejecuta UPDATE y no tiene SQL dinámico.
GRANT SELECT (id_organizacion, activo), UPDATE (activo)
    ON public.organizacion TO sapo_incident_validator;
GRANT SELECT (id_tipo_incidente, activo), UPDATE (activo)
    ON public.tipo_incidente TO sapo_incident_validator;
GRANT SELECT (id_ubicacion, activo), UPDATE (activo)
    ON public.ubicacion TO sapo_incident_validator;
GRANT SELECT (id_estado_incidente, codigo, activo)
    ON public.estado_incidente TO sapo_incident_validator;

-- Se preservan las comprobaciones y la semántica del trigger canónico.
-- Nombres cualificados y search_path fijo impiden resolución por el cliente.
CREATE OR REPLACE FUNCTION public.fn_validar_alta_incidente()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = pg_catalog, pg_temp
AS $func$
DECLARE
    v_estado_registrado BIGINT;
    v_organizacion_activa BOOLEAN;
    v_tipo_activo BOOLEAN;
    v_ubicacion_activa BOOLEAN;
BEGIN
    SELECT id_estado_incidente INTO v_estado_registrado
    FROM public.estado_incidente
    WHERE codigo = 'REGISTRADO' AND activo = TRUE;
    IF v_estado_registrado IS NULL THEN
        RAISE EXCEPTION 'No existe un estado REGISTRADO activo.';
    END IF;

    NEW.id_estado_incidente := v_estado_registrado;

    SELECT activo INTO v_organizacion_activa
    FROM public.organizacion
    WHERE id_organizacion = NEW.id_organizacion
    FOR SHARE;
    IF COALESCE(v_organizacion_activa, FALSE) = FALSE THEN
        RAISE EXCEPTION 'La organización del incidente debe estar activa.';
    END IF;

    SELECT activo INTO v_tipo_activo
    FROM public.tipo_incidente
    WHERE id_tipo_incidente = NEW.id_tipo_incidente
    FOR SHARE;
    IF COALESCE(v_tipo_activo, FALSE) = FALSE THEN
        RAISE EXCEPTION 'El tipo de incidente debe estar activo.';
    END IF;

    IF NEW.id_ubicacion IS NOT NULL THEN
        SELECT activo INTO v_ubicacion_activa
        FROM public.ubicacion
        WHERE id_ubicacion = NEW.id_ubicacion
        FOR SHARE;
        IF COALESCE(v_ubicacion_activa, FALSE) = FALSE THEN
            RAISE EXCEPTION 'La ubicación debe estar activa.';
        END IF;
    END IF;
    RETURN NEW;
END;
$func$;

ALTER FUNCTION public.fn_validar_alta_incidente() OWNER TO sapo_incident_validator;
REVOKE ALL ON FUNCTION public.fn_validar_alta_incidente() FROM PUBLIC;
REVOKE ALL ON FUNCTION public.fn_validar_alta_incidente() FROM sapo_app;

GRANT USAGE ON SCHEMA public TO sapo_app;
GRANT SELECT (id_organizacion, nombre, activo) ON public.organizacion TO sapo_app;
GRANT SELECT (id_tipo_incidente, nombre, activo) ON public.tipo_incidente TO sapo_app;
GRANT SELECT (id_ubicacion, nombre, activo) ON public.ubicacion TO sapo_app;
GRANT SELECT (id_estado_incidente, codigo) ON public.estado_incidente TO sapo_app;
GRANT SELECT (id_incidente, id_organizacion, id_tipo_incidente, id_estado_incidente,
              id_ubicacion, titulo, descripcion, fecha_incidente)
    ON public.incidente TO sapo_app;
GRANT INSERT (id_organizacion, id_tipo_incidente, id_ubicacion,
              titulo, descripcion, fecha_incidente)
    ON public.incidente TO sapo_app;

DO $verify$
DECLARE
    v_table TEXT;
    v_sequence TEXT;
BEGIN
    v_sequence := pg_get_serial_sequence('public.incidente', 'id_incidente');
    IF v_sequence IS NULL THEN
        RAISE EXCEPTION 'No se encontró la secuencia identity de INCIDENTE.';
    END IF;
    EXECUTE format('GRANT USAGE ON SEQUENCE %s TO sapo_app', v_sequence);
    FOREACH v_table IN ARRAY ARRAY[
        'public.organizacion', 'public.tipo_incidente', 'public.ubicacion',
        'public.estado_incidente', 'public.persona', 'public.incidente'
    ] LOOP
        IF has_any_column_privilege('sapo_app', v_table, 'UPDATE')
           OR has_table_privilege('sapo_app', v_table, 'DELETE') THEN
            RAISE EXCEPTION 'Permiso no previsto de sapo_app sobre %.', v_table;
        END IF;
    END LOOP;
    IF has_column_privilege('sapo_app', 'public.incidente', 'id_estado_incidente', 'INSERT')
       OR has_column_privilege('sapo_app', 'public.incidente', 'activo', 'INSERT')
       OR has_column_privilege('sapo_app', 'public.incidente', 'id_incidente', 'INSERT')
       OR has_function_privilege('sapo_app', 'public.fn_validar_alta_incidente()', 'EXECUTE')
       OR pg_has_role('sapo_app', 'sapo_incident_validator', 'MEMBER')
       OR NOT has_column_privilege('sapo_app', 'public.incidente', 'titulo', 'INSERT')
       OR NOT has_sequence_privilege('sapo_app', v_sequence, 'USAGE') THEN
        RAISE EXCEPTION 'Concesión de INCIDENTE incompleta o excesiva.';
    END IF;
    RAISE NOTICE 'Permisos mínimos de alta de INCIDENTE comprobados; rol de validación sin login.';
END;
$verify$;

COMMIT;
