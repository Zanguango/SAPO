-- S.A.P.O. - Carga inicial reproducible de ORGANIZACION y TIPO_INCIDENTE
-- Tarea técnica: GitHub #51
-- Revisión 5: mantiene la carga validada para ambas bases aisladas.
--
-- Procedencia: valores exportados de la base activa sapo_db el 13/12/2026.
-- No se ha recuperado el script ni el procedimiento histórico de alta.
-- Esta carga es una reproducción equivalente basada en los valores observados.
--
-- SEGURIDAD Y ALCANCE:
--   * SOLO permite ejecutarse en sapo_db_seeds_prueba o sapo_db_seeds_vacia.
--   * No ejecutar en sapo_db ni en sapo_db_original_20261128.
--   * No introduce identificadores de identidad manualmente.
--   * No actualiza ni elimina registros existentes.
--   * Los conflictos se ignoran durante INSERT, pero una validación posterior
--     aborta toda la transacción si cualquier valor no coincide exactamente.
--   * El conjunto de prueba previsto contiene exactamente 1 organización y
--     7 tipos de incidente.
--
-- Claves de negocio:
--   ORGANIZACION: nombre (uq_organizacion_nombre).
--   TIPO_INCIDENTE: LOWER(BTRIM(nombre)) (uq_tipo_incidente_nombre).

BEGIN;

DO $preflight$
BEGIN
    IF current_database() NOT IN ('sapo_db_seeds_prueba', 'sapo_db_seeds_vacia') THEN
        RAISE EXCEPTION
            'Ejecución cancelada: esta carga solo puede ejecutarse en sapo_db_seeds_prueba o sapo_db_seeds_vacia. Base actual: %',
            current_database();
    END IF;

    IF to_regclass('public.organizacion') IS NULL
       OR to_regclass('public.tipo_incidente') IS NULL THEN
        RAISE EXCEPTION
            'Ejecución cancelada: no se encuentran las tablas public.organizacion y/o public.tipo_incidente.';
    END IF;

    IF NOT EXISTS (
        SELECT 1
        FROM pg_constraint
        WHERE conrelid = 'public.organizacion'::REGCLASS
          AND conname = 'uq_organizacion_nombre'
          AND contype = 'u'
    ) THEN
        RAISE EXCEPTION
            'Ejecución cancelada: falta la restricción uq_organizacion_nombre.';
    END IF;

    IF NOT EXISTS (
        SELECT 1
        FROM pg_indexes
        WHERE schemaname = 'public'
          AND tablename = 'tipo_incidente'
          AND indexname = 'uq_tipo_incidente_nombre'
    ) THEN
        RAISE EXCEPTION
            'Ejecución cancelada: falta el índice uq_tipo_incidente_nombre.';
    END IF;
END;
$preflight$;

-- ORGANIZACION: el ID se genera mediante IDENTITY. La fecha se conserva como
-- valor de referencia exportado de la base activa.
INSERT INTO public.organizacion (
    nombre,
    descripcion,
    activo,
    fecha_creacion
)
VALUES (
    'ORGANIZACION DEMO SAPO',
    'Organización ficticia para pruebas académicas del sistema S.A.P.O.',
    TRUE,
    TIMESTAMPTZ '2026-11-17 18:47:21.668975+01'
)
ON CONFLICT (nombre) DO NOTHING;

-- TIPO_INCIDENTE: ON CONFLICT DO NOTHING respeta el índice único funcional
-- uq_tipo_incidente_nombre sobre LOWER(BTRIM(nombre)). Los IDs no se fijan.
INSERT INTO public.tipo_incidente (
    nombre,
    descripcion,
    activo,
    fecha_creacion
)
VALUES
    ('ROBO', 'Categoría ficticia de robo.', TRUE, TIMESTAMPTZ '2026-11-17 18:48:43.446205+01'),
    ('HURTO', 'Categoría ficticia de hurto.', TRUE, TIMESTAMPTZ '2026-11-17 18:48:43.446205+01'),
    ('DANOS', 'Categoría ficticia de daños.', TRUE, TIMESTAMPTZ '2026-11-17 18:48:43.446205+01'),
    ('AMENAZAS', 'Categoría ficticia de amenazas.', TRUE, TIMESTAMPTZ '2026-11-17 18:48:43.446205+01'),
    ('AGRESION', 'Categoría ficticia de agresión.', TRUE, TIMESTAMPTZ '2026-11-17 18:48:43.446205+01'),
    ('DESAPARICION', 'Categoría ficticia de desaparición.', TRUE, TIMESTAMPTZ '2026-11-17 18:48:43.446205+01'),
    ('OTROS', 'Otras categorías de incidentes.', TRUE, TIMESTAMPTZ '2026-11-17 18:48:43.446205+01')
ON CONFLICT DO NOTHING;

-- Validación estricta: la carga no sobrescribe divergencias ni acepta filas
-- ajenas al conjunto de referencia. Cualquier fallo revierte toda la carga.
DO $validation$
DECLARE
    v_organizacion_total BIGINT;
    v_organizacion_ok BIGINT;
    v_tipos_total BIGINT;
    v_tipos_ok BIGINT;
    v_fk_total BIGINT;
    v_fk_no_validadas BIGINT;
BEGIN
    SELECT COUNT(*) INTO v_organizacion_total
    FROM public.organizacion;

    SELECT COUNT(*) INTO v_organizacion_ok
    FROM public.organizacion
    WHERE nombre = 'ORGANIZACION DEMO SAPO'
      AND descripcion IS NOT DISTINCT FROM
          'Organización ficticia para pruebas académicas del sistema S.A.P.O.'
      AND activo IS TRUE
      AND fecha_creacion = TIMESTAMPTZ '2026-11-17 18:47:21.668975+01';

    IF v_organizacion_total <> 1 OR v_organizacion_ok <> 1 THEN
        RAISE EXCEPTION
            'Validación fallida en ORGANIZACION: filas totales %, coincidencias exactas %; se esperaba 1 y 1.',
            v_organizacion_total, v_organizacion_ok;
    END IF;

    SELECT COUNT(*) INTO v_tipos_total
    FROM public.tipo_incidente;

    SELECT COUNT(*)
    INTO v_tipos_ok
    FROM (
        VALUES
            ('ROBO', 'Categoría ficticia de robo.', TRUE, TIMESTAMPTZ '2026-11-17 18:48:43.446205+01'),
            ('HURTO', 'Categoría ficticia de hurto.', TRUE, TIMESTAMPTZ '2026-11-17 18:48:43.446205+01'),
            ('DANOS', 'Categoría ficticia de daños.', TRUE, TIMESTAMPTZ '2026-11-17 18:48:43.446205+01'),
            ('AMENAZAS', 'Categoría ficticia de amenazas.', TRUE, TIMESTAMPTZ '2026-11-17 18:48:43.446205+01'),
            ('AGRESION', 'Categoría ficticia de agresión.', TRUE, TIMESTAMPTZ '2026-11-17 18:48:43.446205+01'),
            ('DESAPARICION', 'Categoría ficticia de desaparición.', TRUE, TIMESTAMPTZ '2026-11-17 18:48:43.446205+01'),
            ('OTROS', 'Otras categorías de incidentes.', TRUE, TIMESTAMPTZ '2026-11-17 18:48:43.446205+01')
    ) AS esperado(nombre, descripcion, activo, fecha_creacion)
    JOIN public.tipo_incidente AS existente
      ON LOWER(BTRIM(existente.nombre)) = LOWER(BTRIM(esperado.nombre))
    WHERE existente.nombre = esperado.nombre
      AND existente.descripcion IS NOT DISTINCT FROM esperado.descripcion
      AND existente.activo = esperado.activo
      AND existente.fecha_creacion = esperado.fecha_creacion;

    IF v_tipos_total <> 7 OR v_tipos_ok <> 7 THEN
        RAISE EXCEPTION
            'Validación fallida en TIPO_INCIDENTE: filas totales %, coincidencias exactas %; se esperaba 7 y 7.',
            v_tipos_total, v_tipos_ok;
    END IF;

    SELECT COUNT(*), COUNT(*) FILTER (WHERE NOT convalidated)
    INTO v_fk_total, v_fk_no_validadas
    FROM pg_constraint
    WHERE contype = 'f'
      AND confrelid IN (
          'public.organizacion'::REGCLASS,
          'public.tipo_incidente'::REGCLASS
      );

    IF v_fk_total = 0 OR v_fk_no_validadas > 0 THEN
        RAISE EXCEPTION
            'Validación fallida en claves foráneas: restricciones encontradas %, no validadas %.',
            v_fk_total, v_fk_no_validadas;
    END IF;

    RAISE NOTICE
        'Carga validada: 1 ORGANIZACION, 7 TIPO_INCIDENTE y % claves foráneas validadas. No se han especificado IDs de identidad.',
        v_fk_total;
END;
$validation$;

COMMIT;
