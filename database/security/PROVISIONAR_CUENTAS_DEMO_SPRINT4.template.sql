-- S.A.P.O. — Provisión controlada de usuarios ficticios (Sprint 4)
-- Plantilla versionada SIN contraseñas ni hashes reales.
--
-- Antes de ejecutar:
--   1) Conectar pgAdmin a sapo_db como postgres.
--   2) Sustituir los dos textos REEMPLAZAR_CON_HASH_SCRYPT_* por hashes
--      generados localmente con backend/src/services/password.service.js.
--   3) No guardar ni subir la copia local que contenga los hashes.
--
-- Cuentas ficticias creadas:
--   admin.demo  / admin.demo@sapo.test  / ADMINISTRADOR
--   agente.demo / agente.demo@sapo.test / AGENTE
--
-- AGENTE requiere pertenencia y adscripción a unidad vigentes.
-- Se utiliza ORGANIZACION DEMO SAPO y la unidad SEGURIDAD CIUDADANA,
-- verificadas en la inspección de la base el 20/12/2026.
--
-- La plantilla aborta si la base/rol son incorrectos, ya hay usuarios,
-- faltan catálogos o los hashes no tienen el formato scrypt esperado.
-- No otorga permisos a sapo_app y no crea perfiles, organizaciones ni unidades.

BEGIN;

DO $provision$
DECLARE
    v_hash_admin TEXT := 'REEMPLAZAR_CON_HASH_SCRYPT_ADMIN';
    v_hash_agent TEXT := 'REEMPLAZAR_CON_HASH_SCRYPT_AGENT';

    v_profile_admin BIGINT;
    v_profile_agent BIGINT;
    v_org BIGINT;
    v_unit BIGINT;

    v_admin_user BIGINT;
    v_agent_user BIGINT;
    v_agent_membership BIGINT;
BEGIN
    IF current_database() <> 'sapo_db' THEN
        RAISE EXCEPTION
            'Base incorrecta. Se esperaba sapo_db y se encontró %.',
            current_database();
    END IF;

    IF current_user <> 'postgres' THEN
        RAISE EXCEPTION
            'Ejecute esta provisión como postgres, no como %.',
            current_user;
    END IF;

    IF v_hash_admin !~ '^scrypt\$32768\$8\$1\$[A-Za-z0-9_-]{22}\$[A-Za-z0-9_-]{86}$'
       OR v_hash_agent !~ '^scrypt\$32768\$8\$1\$[A-Za-z0-9_-]{22}\$[A-Za-z0-9_-]{86}$' THEN
        RAISE EXCEPTION
            'Sustituya ambos marcadores por hashes scrypt válidos generados localmente.';
    END IF;

    IF EXISTS (SELECT 1 FROM public.usuario) THEN
        RAISE EXCEPTION
            'La provisión se cancela: ya existen usuarios. Revise el estado antes de continuar.';
    END IF;

    SELECT id_perfil
    INTO v_profile_admin
    FROM public.perfil
    WHERE codigo = 'ADMINISTRADOR'
      AND activo = TRUE;

    SELECT id_perfil
    INTO v_profile_agent
    FROM public.perfil
    WHERE codigo = 'AGENTE'
      AND activo = TRUE;

    SELECT id_organizacion
    INTO v_org
    FROM public.organizacion
    WHERE nombre = 'ORGANIZACION DEMO SAPO'
      AND activo = TRUE;

    SELECT id_unidad
    INTO v_unit
    FROM public.unidad_organizativa
    WHERE nombre = 'SEGURIDAD CIUDADANA'
      AND id_organizacion = v_org
      AND activo = TRUE;

    IF v_profile_admin IS NULL
       OR v_profile_agent IS NULL
       OR v_org IS NULL
       OR v_unit IS NULL THEN
        RAISE EXCEPTION
            'Faltan perfiles, organización o unidad activa requeridos. No se ha creado ningún usuario.';
    END IF;

    INSERT INTO public.usuario (
        username,
        email,
        password_hash
    )
    VALUES (
        'admin.demo',
        'admin.demo@sapo.test',
        v_hash_admin
    )
    RETURNING id_usuario INTO v_admin_user;

    INSERT INTO public.historial_perfil_usuario (
        id_usuario,
        id_perfil
    )
    VALUES (
        v_admin_user,
        v_profile_admin
    );

    INSERT INTO public.usuario (
        username,
        email,
        password_hash
    )
    VALUES (
        'agente.demo',
        'agente.demo@sapo.test',
        v_hash_agent
    )
    RETURNING id_usuario INTO v_agent_user;

    INSERT INTO public.historial_pertenencia_organizativa (
        id_usuario,
        id_organizacion
    )
    VALUES (
        v_agent_user,
        v_org
    )
    RETURNING id_historial INTO v_agent_membership;

    INSERT INTO public.historial_unidad_usuario (
        id_historial,
        id_unidad
    )
    VALUES (
        v_agent_membership,
        v_unit
    );

    INSERT INTO public.historial_perfil_usuario (
        id_usuario,
        id_perfil
    )
    VALUES (
        v_agent_user,
        v_profile_agent
    );

    RAISE NOTICE
        'Provisión completada: admin.demo (ADMINISTRADOR) y agente.demo (AGENTE). IDs: %, %.',
        v_admin_user,
        v_agent_user;
END;
$provision$;

COMMIT;
