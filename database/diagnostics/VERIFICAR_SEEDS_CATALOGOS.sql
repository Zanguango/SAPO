-- S.A.P.O. - Verificación de la carga inicial ORGANIZACION / TIPO_INCIDENTE
-- Tarea técnica: GitHub #51
--
-- Revisión 5: la primera comprobación acepta ambas bases aisladas.
-- SCRIPT SOLO LECTURA. Ejecutar exclusivamente en sapo_db_seeds_prueba o sapo_db_seeds_vacia.
-- Devuelve una fila por comprobación; no modifica tablas ni configuración.

DO $preflight$
BEGIN
    IF current_database() NOT IN ('sapo_db_seeds_prueba', 'sapo_db_seeds_vacia') THEN
        RAISE EXCEPTION
            'Verificación cancelada: ejecutar solo en sapo_db_seeds_prueba o sapo_db_seeds_vacia. Base actual: %',
            current_database();
    END IF;
END;
$preflight$;

WITH comprobaciones AS (
    SELECT
        '01_BASE_AISLADA'::TEXT AS comprobacion,
        current_database()::TEXT AS resultado,
        current_database() IN ('sapo_db_seeds_prueba', 'sapo_db_seeds_vacia') AS correcto

    UNION ALL
    SELECT '02_RECUENTO_ORGANIZACION', COUNT(*)::TEXT, COUNT(*) = 1
    FROM public.organizacion

    UNION ALL
    SELECT
        '03_VALORES_ORGANIZACION',
        COUNT(*)::TEXT,
        COUNT(*) = 1
    FROM public.organizacion
    WHERE nombre = 'ORGANIZACION DEMO SAPO'
      AND descripcion IS NOT DISTINCT FROM
          'Organización ficticia para pruebas académicas del sistema S.A.P.O.'
      AND activo IS TRUE
      AND fecha_creacion = TIMESTAMPTZ '2026-11-17 18:47:21.668975+01'

    UNION ALL
    SELECT '04_RECUENTO_TIPO_INCIDENTE', COUNT(*)::TEXT, COUNT(*) = 7
    FROM public.tipo_incidente

    UNION ALL
    SELECT
        '05_VALORES_TIPO_INCIDENTE',
        COUNT(*)::TEXT,
        COUNT(*) = 7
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
      AND existente.fecha_creacion = esperado.fecha_creacion

    UNION ALL
    SELECT
        '06_DUPLICADOS_ORGANIZACION',
        COUNT(*)::TEXT,
        COUNT(*) = 0
    FROM (
        SELECT nombre FROM public.organizacion
        GROUP BY nombre HAVING COUNT(*) > 1
    ) AS duplicados

    UNION ALL
    SELECT
        '07_DUPLICADOS_TIPO_INCIDENTE_NORMALIZADO',
        COUNT(*)::TEXT,
        COUNT(*) = 0
    FROM (
        SELECT LOWER(BTRIM(nombre)) AS clave_negocio
        FROM public.tipo_incidente
        GROUP BY LOWER(BTRIM(nombre))
        HAVING COUNT(*) > 1
    ) AS duplicados

    UNION ALL
    SELECT
        '08_RESTRICCION_UNICA_ORGANIZACION',
        COUNT(*)::TEXT,
        COUNT(*) = 1
    FROM pg_constraint
    WHERE conrelid = 'public.organizacion'::REGCLASS
      AND conname = 'uq_organizacion_nombre'
      AND contype = 'u'

    UNION ALL
    SELECT
        '09_INDICE_UNICO_TIPO_INCIDENTE',
        COUNT(*)::TEXT,
        COUNT(*) = 1
    FROM pg_indexes
    WHERE schemaname = 'public'
      AND tablename = 'tipo_incidente'
      AND indexname = 'uq_tipo_incidente_nombre'

    UNION ALL
    SELECT
        '10_CLAVES_FORANEAS_VALIDAS',
        COUNT(*) FILTER (WHERE convalidated)::TEXT || '/' || COUNT(*)::TEXT,
        COUNT(*) > 0 AND BOOL_AND(convalidated)
    FROM pg_constraint
    WHERE contype = 'f'
      AND confrelid IN (
          'public.organizacion'::REGCLASS,
          'public.tipo_incidente'::REGCLASS
      )
)
SELECT comprobacion, resultado, correcto
FROM comprobaciones
ORDER BY comprobacion;

-- Detalle de las claves foráneas que referencian los dos catálogos.
SELECT
    conrelid::REGCLASS AS tabla_referenciante,
    conname AS restriccion,
    pg_get_constraintdef(oid) AS definicion,
    convalidated AS validada
FROM pg_constraint
WHERE contype = 'f'
  AND confrelid IN (
      'public.organizacion'::REGCLASS,
      'public.tipo_incidente'::REGCLASS
  )
ORDER BY conrelid::REGCLASS::TEXT, conname;

-- Valores comprobados, incluidos los IDs que generó PostgreSQL en esta copia.
-- Estos IDs se muestran como evidencia; no se fijan en el script de carga.
SELECT
    'ORGANIZACION'::TEXT AS tabla,
    id_organizacion::TEXT AS id_generado,
    nombre,
    descripcion,
    activo,
    fecha_creacion
FROM public.organizacion

UNION ALL

SELECT
    'TIPO_INCIDENTE',
    id_tipo_incidente::TEXT,
    nombre,
    descripcion,
    activo,
    fecha_creacion
FROM public.tipo_incidente
ORDER BY tabla, id_generado;
