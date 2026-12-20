-- S.A.P.O. — Provisión controlada de cuentas ficticias para Sprint 4
-- Fecha de preparación: 20/12/2026
--
-- USO:
--   1. Generar dos hashes scrypt con backend/src/services/password.service.js
--      usando contraseñas ficticias distintas introducidas localmente.
--   2. Sustituir SOLO los dos marcadores __HASH_...__ por sus hashes.
--   3. Ejecutar este archivo desde pgAdmin conectado a sapo_db como postgres.
--
-- SEGURIDAD:
--   * Este archivo NO contiene contraseñas ni hashes reales.
--   * No copiar hashes ni contraseñas a GitHub, al chat o a capturas.
--   * La guarda impide ejecutarlo fuera de sapo_db y sin el rol postgres.
--   * Exige que no haya ningún usuario ni historial previo para evitar
--     duplicar o alterar cuentas existentes.
--   * La operación completa es transaccional: cualquier error la revierte.
--   * No usar datos de personas reales; las cuentas son exclusivamente demo.
--
-- Cuentas ficticias creadas:
--   admin.demo  / admin.demo@example.invalid / perfil ADMINISTRADOR
--   agente.demo / agente.demo@example.invalid / perfil AGENTE
--
-- El agente se adscribe a la organización demo y a la unidad activa
-- SEGURIDAD CIUDADANA. Se respeta el orden requerido por los triggers:
-- usuario -> pertenencia organizativa -> adscripción a unidad -> perfil.

BEGIN;

DO $provision$
DECLARE
    v_hash_admin TEXT := '__HASH_ADMINISTRADOR__';
    v_hash_agent TEXT := '__HASH_AGENTE__';

    v_admin_id BIGINT;
    v_agent_id BIGINT;

    v_admin_profile_id BIGINT;
    v_agent_profile_id BIGINT;

    v_org_id BIGINT;
    v_unit_id BIGINT;

    v_affiliation_id BIGINT;
    v_count BIGINT;
BEGIN
    -- Preflight de entorno.
    IF current_database() <> 'sapo_db' THEN
        RAISE EXCEPTION
            'Ejecución cancelada: conecta a sapo_db. Base actual: %',
            current_database();
    END IF;

    IF current_user <> 'postgres' THEN
        RAISE EXCEPTION
            'Ejecución cancelada: ejecuta como postgres. Usuario actual: %',
            current_user;
    END IF;

    -- Rechazar marcadores sin sustituir o hashes incompatibles con el
    -- formato generado por password.service.js.
    IF v_hash_admin !~ '^scrypt\$32768\$8\$1\$[A-Za-z0-9_-]{22}\$[A-Za-z0-9_-]{86}$'
       OR v_hash_agent !~ '^scrypt\$32768\$8\$1\$[A-Za-z0-9_-]{22}\$[A-Za-z0-9_-]{86}$' THEN
        RAISE EXCEPTION
            'Ejecución cancelada: sustituye ambos marcadores por hashes scrypt válidos generados localmente.';
    END IF;

    -- Esta provisión inicial solo se admite sobre una base sin cuentas.
    SELECT COUNT(*) INTO v_count FROM public.usuario;
    IF v_count <> 0 THEN
        RAISE EXCEPTION
            'Ejecución cancelada: USUARIO ya contiene % filas; no se modificará ninguna cuenta.',
            v_count;
    END IF;

    SELECT COUNT(*) INTO v_count FROM public.historial_perfil_usuario;
    IF v_count <> 0 THEN
        RAISE EXCEPTION
            'Ejecución cancelada: HISTORIAL_PERFIL_USUARIO no está vacío.';
    END IF;

    SELECT COUNT(*) INTO v_count FROM public.historial_pertenencia_organizativa;
    IF v_count <> 0 THEN
        RAISE EXCEPTION
            'Ejecución cancelada: HISTORIAL_PERTENENCIA_ORGANIZATIVA no está vacío.';
    END IF;

    SELECT COUNT(*) INTO v_count FROM public.historial_unidad_usuario;
    IF v_count <> 0 THEN
        RAISE EXCEPTION
            'Ejecución cancelada: HISTORIAL_UNIDAD_USUARIO no está vacío.';
    END IF;

    -- Resolver perfiles y estructura organizativa por sus códigos/nombres.
    SELECT id_perfil INTO STRICT v_admin_profile_id
    FROM public.perfil
    WHERE codigo = 'ADMINISTRADOR' AND activo = TRUE;

    SELECT id_perfil INTO STRICT v_agent_profile_id
    FROM public.perfil
    WHERE codigo = 'AGENTE' AND activo = TRUE;

    SELECT id_organizacion INTO STRICT v_org_id
    FROM public.organizacion
    WHERE nombre = 'ORGANIZACION DEMO SAPO' AND activo = TRUE;

    SELECT id_unidad INTO STRICT v_unit_id
    FROM public.unidad_organizativa
    WHERE id_organizacion = v_org_id
      AND nombre = 'SEGURIDAD CIUDADANA'
      AND activo = TRUE;

    -- Crear las dos cuentas ficticias con sus hashes individuales.
    INSERT INTO public.usuario (username, email, password_hash)
    VALUES (
        'admin.demo',
        'admin.demo@example.invalid',
        v_hash_admin
    )
    RETURNING id_usuario INTO v_admin_id;

    INSERT INTO public.usuario (username, email, password_hash)
    VALUES (
        'agente.demo',
        'agente.demo@example.invalid',
        v_hash_agent
    )
    RETURNING id_usuario INTO v_agent_id;

    -- ADMINISTRADOR: perfil global, sin adscripción organizativa requerida.
    INSERT INTO public.historial_perfil_usuario (
        id_usuario,
        id_perfil
    )
    VALUES (
        v_admin_id,
        v_admin_profile_id
    );

    -- AGENTE: primero pertenencia a organización.
    INSERT INTO public.historial_pertenencia_organizativa (
        id_usuario,
        id_organizacion
    )
    VALUES (
        v_agent_id,
        v_org_id
    )
    RETURNING id_historial INTO v_affiliation_id;

    -- Después adscripción a unidad de la misma organización.
    INSERT INTO public.historial_unidad_usuario (
        id_historial,
        id_unidad
    )
    VALUES (
        v_affiliation_id,
        v_unit_id
    );

    -- Solo entonces se asigna el perfil AGENTE.
    INSERT INTO public.historial_perfil_usuario (
        id_usuario,
        id_perfil
    )
    VALUES (
        v_agent_id,
        v_agent_profile_id
    );

    -- Aserciones finales: la transacción falla íntegramente si algo no cuadra.
    SELECT COUNT(*) INTO v_count FROM public.usuario WHERE activo = TRUE;
    IF v_count <> 2 THEN
        RAISE EXCEPTION
            'Verificación final fallida: se esperaban 2 usuarios activos y hay %.',
            v_count;
    END IF;

    SELECT COUNT(*) INTO v_count
    FROM public.historial_perfil_usuario h
    JOIN public.perfil p ON p.id_perfil = h.id_perfil
    WHERE h.fecha_fin IS NULL
      AND (
          (h.id_usuario = v_admin_id AND p.codigo = 'ADMINISTRADOR')
          OR
          (h.id_usuario = v_agent_id AND p.codigo = 'AGENTE')
      );

    IF v_count <> 2 THEN
        RAISE EXCEPTION
            'Verificación final fallida: las dos asignaciones de perfil no están vigentes.';
    END IF;

    SELECT COUNT(*) INTO v_count
    FROM public.historial_unidad_usuario hu
    JOIN public.historial_pertenencia_organizativa hp
      ON hp.id_historial = hu.id_historial
    WHERE hp.id_usuario = v_agent_id
      AND hp.id_organizacion = v_org_id
      AND hu.id_unidad = v_unit_id
      AND hp.fecha_fin IS NULL
      AND hu.fecha_fin IS NULL;

    IF v_count <> 1 THEN
        RAISE EXCEPTION
            'Verificación final fallida: la adscripción organizativa/unidad del agente no está vigente.';
    END IF;

    RAISE NOTICE
        'Provisión demo completada: 2 usuarios ficticios, 2 perfiles vigentes y 1 adscripción organizativa/unidad para AGENTE.';
END;
$provision$;

COMMIT;
