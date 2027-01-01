-- S.A.P.O. -- SAPO-013/014/016: vinculación y consulta.
-- Concesión controlada, una sola instalación, solo sapo_db/postgres.
-- No modifica filas. Ensayar en clúster aislado antes de aplicar localmente.
BEGIN;
DO $pre$
BEGIN
 IF current_database() <> 'sapo_db' OR current_user <> 'postgres' THEN
  RAISE EXCEPTION 'Se requiere sapo_db/postgres.';
 END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname='sapo_app')
 OR NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname='sapo_incident_validator')
 OR EXISTS (SELECT 1 FROM pg_roles WHERE rolname='sapo_link_validator')
 OR to_regprocedure('public.fn_archivar_vinculacion(bigint,bigint)') IS NOT NULL THEN
  RAISE EXCEPTION 'Roles o función inesperados; revisar la instalación.';
 END IF;
 IF has_schema_privilege('sapo_app','public','CREATE') OR NOT EXISTS (
   SELECT 1 FROM pg_trigger WHERE tgrelid='public.vinculacion_persona_incidente'::regclass
   AND tgname='trg_validar_vinculacion_persona_incidente'
   AND tgfoid='public.fn_validar_vinculacion_persona_incidente()'::regprocedure
   AND tgenabled IN ('O','A') AND NOT tgisinternal
 ) THEN
  RAISE EXCEPTION 'No se cumplen precondiciones de seguridad.';
 END IF;
END;
$pre$;
CREATE ROLE sapo_link_validator NOLOGIN NOINHERIT NOSUPERUSER
 NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS;
GRANT USAGE ON SCHEMA public TO sapo_link_validator;
-- Las funciones fijas conservan bloqueos, no conceden UPDATE directo a sapo_app.
GRANT SELECT(id_persona,activo), UPDATE(activo) ON public.persona TO sapo_link_validator;
GRANT SELECT(id_incidente,id_estado_incidente,activo), UPDATE(activo) ON public.incidente TO sapo_link_validator;
GRANT SELECT(id_estado_incidente,es_terminal) ON public.estado_incidente TO sapo_link_validator;
GRANT SELECT(id_vinculacion,id_incidente,activo), UPDATE(activo,fecha_modificacion)
 ON public.vinculacion_persona_incidente TO sapo_link_validator;

CREATE OR REPLACE FUNCTION public.fn_validar_vinculacion_persona_incidente()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER
SET search_path = pg_catalog, pg_temp AS $$
DECLARE
    v_activo BOOLEAN;
    v_terminal BOOLEAN;
BEGIN
    IF TG_OP = 'DELETE' THEN
        RAISE EXCEPTION 'Las vinculaciones se archivan; no se eliminan físicamente.';
    END IF;

    IF TG_OP = 'UPDATE' THEN
        IF NEW.id_persona IS DISTINCT FROM OLD.id_persona
           OR NEW.id_incidente IS DISTINCT FROM OLD.id_incidente
           OR NEW.tipo_vinculacion IS DISTINCT FROM OLD.tipo_vinculacion
           OR NEW.fecha_creacion IS DISTINCT FROM OLD.fecha_creacion THEN
            RAISE EXCEPTION 'La identidad de una vinculación es inmutable.';
        END IF;
    END IF;

    IF TG_OP = 'INSERT' THEN
        PERFORM 1
        FROM public.persona
        WHERE id_persona = NEW.id_persona AND activo = TRUE
        FOR UPDATE;
        IF NOT FOUND THEN
            RAISE EXCEPTION 'La persona debe estar activa para crear la vinculación.';
        END IF;

        SELECT i.activo, e.es_terminal
        INTO v_activo, v_terminal
        FROM public.incidente i
        JOIN public.estado_incidente e ON e.id_estado_incidente = i.id_estado_incidente
        WHERE i.id_incidente = NEW.id_incidente
        FOR UPDATE OF i;
        IF NOT FOUND OR NOT v_activo OR v_terminal THEN
            RAISE EXCEPTION 'El incidente debe estar activo y no terminal.';
        END IF;
    ELSIF TG_OP = 'UPDATE' AND OLD.activo = FALSE AND NEW.activo = TRUE THEN
        PERFORM 1
        FROM public.persona
        WHERE id_persona = NEW.id_persona AND activo = TRUE
        FOR UPDATE;
        IF NOT FOUND THEN
            RAISE EXCEPTION 'La persona debe estar activa para reactivar la vinculación.';
        END IF;

        SELECT i.activo, e.es_terminal
        INTO v_activo, v_terminal
        FROM public.incidente i
        JOIN public.estado_incidente e ON e.id_estado_incidente = i.id_estado_incidente
        WHERE i.id_incidente = NEW.id_incidente
        FOR UPDATE OF i;
        IF NOT FOUND OR NOT v_activo OR v_terminal THEN
            RAISE EXCEPTION 'El incidente debe estar activo y no terminal.';
        END IF;
    END IF;

    RETURN NEW;
END;
$$;

ALTER FUNCTION public.fn_validar_vinculacion_persona_incidente() OWNER TO sapo_link_validator;
REVOKE ALL ON FUNCTION public.fn_validar_vinculacion_persona_incidente() FROM PUBLIC, sapo_app;

-- Archivo exclusivamente lógico, identidad preservada, no reactivación.
CREATE FUNCTION public.fn_archivar_vinculacion(p_incidente bigint, p_vinculo bigint)
RETURNS TABLE(id_vinculacion bigint, activo boolean)
LANGUAGE sql SECURITY DEFINER
SET search_path = pg_catalog, pg_temp
AS $archive$
 UPDATE public.vinculacion_persona_incidente v
 SET activo=FALSE, fecha_modificacion=CURRENT_TIMESTAMP
 WHERE v.id_incidente=p_incidente AND v.id_vinculacion=p_vinculo AND v.activo=TRUE
 RETURNING v.id_vinculacion, v.activo;
$archive$;
ALTER FUNCTION public.fn_archivar_vinculacion(bigint,bigint) OWNER TO sapo_link_validator;
REVOKE ALL ON FUNCTION public.fn_archivar_vinculacion(bigint,bigint) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.fn_archivar_vinculacion(bigint,bigint) TO sapo_app;

GRANT SELECT(activo) ON public.incidente TO sapo_app;
GRANT SELECT(es_terminal) ON public.estado_incidente TO sapo_app;
GRANT SELECT(id_vinculacion,id_persona,id_incidente,tipo_vinculacion,descripcion,activo,fecha_creacion,fecha_modificacion)
 ON public.vinculacion_persona_incidente TO sapo_app;
GRANT INSERT(id_persona,id_incidente,tipo_vinculacion,descripcion)
 ON public.vinculacion_persona_incidente TO sapo_app;
DO $verify$
DECLARE
 v_table text;
 v_sequence text;
BEGIN
 v_sequence:=pg_get_serial_sequence('public.vinculacion_persona_incidente','id_vinculacion');
 IF v_sequence IS NULL THEN RAISE EXCEPTION 'Secuencia de vinculación inexistente.'; END IF;
 EXECUTE format('GRANT USAGE ON SEQUENCE %s TO sapo_app',v_sequence);
 FOREACH v_table IN ARRAY ARRAY['public.persona','public.incidente','public.organizacion',
   'public.tipo_incidente','public.ubicacion','public.estado_incidente','public.vinculacion_persona_incidente'] LOOP
  IF has_any_column_privilege('sapo_app',v_table,'UPDATE') OR has_table_privilege('sapo_app',v_table,'DELETE') THEN
   RAISE EXCEPTION 'Privilegio excesivo de sapo_app sobre %.',v_table;
  END IF;
 END LOOP;
 IF pg_has_role('sapo_app','sapo_link_validator','MEMBER')
 OR has_function_privilege('sapo_app','public.fn_validar_vinculacion_persona_incidente()','EXECUTE')
 OR NOT has_function_privilege('sapo_app','public.fn_archivar_vinculacion(bigint,bigint)','EXECUTE')
 OR has_column_privilege('sapo_app','public.vinculacion_persona_incidente','activo','INSERT')
 OR NOT has_column_privilege('sapo_app','public.vinculacion_persona_incidente','tipo_vinculacion','INSERT')
 OR NOT has_sequence_privilege('sapo_app',v_sequence,'USAGE') THEN
  RAISE EXCEPTION 'Concesión de vinculación incompleta o excesiva.';
 END IF;
 RAISE NOTICE 'Vinculación y consulta: privilegios específicos comprobados.';
END;
$verify$;
COMMIT;
