-- ============================================================
-- S.A.P.O. — Migración controlada de normalización JSONB
-- Fecha: 18/12/2026
-- Origen: esquema previo con snapshots JSONB en AUDITORIA y
--         resultado JSONB en EJECUCION_PROCESO.
-- Destino: AUDITORIA_CAMPO con valores JSONB escalares.
--
-- Ejecutar únicamente sobre una copia restaurada/aislada.
-- No ejecutar sobre sapo_db ni sobre la instancia histórica.
-- La migración aborta sin modificar el esquema si encuentra:
--   * objetos/arrays anidados en los snapshots de auditoría;
--   * claves de snapshot vacías;
--   * resultados de ejecución no nulos.
-- ============================================================

BEGIN;

LOCK TABLE AUDITORIA, EJECUCION_PROCESO IN ACCESS EXCLUSIVE MODE;

DO $preflight$
DECLARE
    v_bad_auditoria BIGINT;
    v_bad_campo TEXT;
    v_resultados_no_nulos BIGINT;
    v_columnas_snapshot INTEGER;
BEGIN
    IF to_regclass('AUDITORIA_CAMPO') IS NOT NULL THEN
        RAISE EXCEPTION
            'Migración abortada: AUDITORIA_CAMPO ya existe. Comprueba si la migración ya se aplicó.';
    END IF;

    SELECT COUNT(*)
    INTO v_columnas_snapshot
    FROM information_schema.columns
    WHERE table_schema = current_schema()
      AND table_name = 'auditoria'
      AND column_name IN ('valores_anteriores', 'valores_nuevos');

    IF v_columnas_snapshot <> 2 THEN
        RAISE EXCEPTION
            'Migración abortada: AUDITORIA no tiene las dos columnas JSONB esperadas.';
    END IF;

    IF NOT EXISTS (
        SELECT 1
        FROM pg_constraint
        WHERE conrelid = 'AUDITORIA'::regclass
          AND conname = 'ck_auditoria_snapshots_objeto'
    ) THEN
        RAISE EXCEPTION
            'Migración abortada: no se encuentra ck_auditoria_snapshots_objeto; revisa la versión de origen.';
    END IF;

    IF NOT EXISTS (
        SELECT 1
        FROM information_schema.columns
        WHERE table_schema = current_schema()
          AND table_name = 'ejecucion_proceso'
          AND column_name = 'resultado'
    ) THEN
        RAISE EXCEPTION
            'Migración abortada: EJECUCION_PROCESO.resultado no existe; revisa la versión de origen.';
    END IF;

    IF to_regprocedure('fn_proteger_registro_inmutable()') IS NULL THEN
        RAISE EXCEPTION
            'Migración abortada: falta fn_proteger_registro_inmutable().';
    END IF;

    -- Un campo del snapshot debe corresponder a un valor escalar.
    -- Los objetos/arrays anidados no se aplanan ni se descartan.
    SELECT a.id_auditoria, campos.nombre_campo
    INTO v_bad_auditoria, v_bad_campo
    FROM AUDITORIA AS a
    CROSS JOIN LATERAL (
        SELECT old_field.key AS nombre_campo,
               old_field.value AS valor
        FROM jsonb_each(
            COALESCE(a.valores_anteriores, '{}'::JSONB)
        ) AS old_field

        UNION ALL

        SELECT new_field.key AS nombre_campo,
               new_field.value AS valor
        FROM jsonb_each(
            COALESCE(a.valores_nuevos, '{}'::JSONB)
        ) AS new_field
    ) AS campos
    WHERE jsonb_typeof(campos.valor) IN ('object', 'array')
       OR BTRIM(campos.nombre_campo) = ''
    LIMIT 1;

    IF FOUND THEN
        RAISE EXCEPTION
            'Migración abortada: AUDITORIA id %, campo "%" contiene una clave vacía o un valor compuesto. Revisa y transforma ese dato antes de reintentar.',
            v_bad_auditoria, v_bad_campo;
    END IF;

    -- No se elimina ningún resultado de ejecución existente.
    SELECT COUNT(*)
    INTO v_resultados_no_nulos
    FROM EJECUCION_PROCESO
    WHERE resultado IS NOT NULL;

    IF v_resultados_no_nulos > 0 THEN
        RAISE EXCEPTION
            'Migración abortada: hay % resultados no nulos en EJECUCION_PROCESO. Exporta/justifica esos datos antes de retirar la columna.',
            v_resultados_no_nulos;
    END IF;
END;
$preflight$;

CREATE TABLE AUDITORIA_CAMPO (
    id_auditoria_campo BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    id_auditoria BIGINT NOT NULL,
    nombre_campo TEXT NOT NULL,

    anterior_presente BOOLEAN NOT NULL DEFAULT FALSE,
    valor_anterior JSONB,

    nuevo_presente BOOLEAN NOT NULL DEFAULT FALSE,
    valor_nuevo JSONB,

    CONSTRAINT fk_auditoria_campo_evento
        FOREIGN KEY (id_auditoria)
        REFERENCES AUDITORIA(id_auditoria),

    CONSTRAINT uq_auditoria_campo_evento_nombre
        UNIQUE (id_auditoria, nombre_campo),

    CONSTRAINT ck_auditoria_campo_nombre
        CHECK (BTRIM(nombre_campo) <> ''),

    CONSTRAINT ck_auditoria_campo_lado_presente
        CHECK (anterior_presente = TRUE OR nuevo_presente = TRUE),

    CONSTRAINT ck_auditoria_campo_valor_anterior
        CHECK (
            (anterior_presente = TRUE
                AND valor_anterior IS NOT NULL
                AND jsonb_typeof(valor_anterior) NOT IN ('object', 'array'))
            OR
            (anterior_presente = FALSE AND valor_anterior IS NULL)
        ),

    CONSTRAINT ck_auditoria_campo_valor_nuevo
        CHECK (
            (nuevo_presente = TRUE
                AND valor_nuevo IS NOT NULL
                AND jsonb_typeof(valor_nuevo) NOT IN ('object', 'array'))
            OR
            (nuevo_presente = FALSE AND valor_nuevo IS NULL)
        )
);

-- Cada clave de ambos snapshots se convierte en una fila.
-- JSON null se conserva como valor JSONB null; los indicadores
-- de presencia distinguen ese caso del lado que no existía.
INSERT INTO AUDITORIA_CAMPO (
    id_auditoria,
    nombre_campo,
    anterior_presente,
    valor_anterior,
    nuevo_presente,
    valor_nuevo
)
SELECT
    a.id_auditoria,
    field_names.nombre_campo,
    (a.valores_anteriores ? field_names.nombre_campo),
    CASE
        WHEN a.valores_anteriores ? field_names.nombre_campo
        THEN a.valores_anteriores -> field_names.nombre_campo
        ELSE NULL
    END,
    (a.valores_nuevos ? field_names.nombre_campo),
    CASE
        WHEN a.valores_nuevos ? field_names.nombre_campo
        THEN a.valores_nuevos -> field_names.nombre_campo
        ELSE NULL
    END
FROM AUDITORIA AS a
CROSS JOIN LATERAL (
    SELECT old_keys.nombre_campo
    FROM jsonb_object_keys(
        COALESCE(a.valores_anteriores, '{}'::JSONB)
    ) AS old_keys(nombre_campo)

    UNION

    SELECT new_keys.nombre_campo
    FROM jsonb_object_keys(
        COALESCE(a.valores_nuevos, '{}'::JSONB)
    ) AS new_keys(nombre_campo)
) AS field_names;

DO $verify$
DECLARE
    v_expected BIGINT;
    v_actual BIGINT;
BEGIN
    SELECT COUNT(*)
    INTO v_expected
    FROM AUDITORIA AS a
    CROSS JOIN LATERAL (
        SELECT old_keys.nombre_campo
        FROM jsonb_object_keys(
            COALESCE(a.valores_anteriores, '{}'::JSONB)
        ) AS old_keys(nombre_campo)

        UNION

        SELECT new_keys.nombre_campo
        FROM jsonb_object_keys(
            COALESCE(a.valores_nuevos, '{}'::JSONB)
        ) AS new_keys(nombre_campo)
    ) AS field_names;

    SELECT COUNT(*)
    INTO v_actual
    FROM AUDITORIA_CAMPO;

    IF v_actual <> v_expected THEN
        RAISE EXCEPTION
            'Migración abortada: se esperaban % líneas de auditoría y se han creado %.',
            v_expected, v_actual;
    END IF;

    IF EXISTS (
        SELECT 1
        FROM AUDITORIA AS a
        CROSS JOIN LATERAL (
            SELECT old_keys.nombre_campo
            FROM jsonb_object_keys(
                COALESCE(a.valores_anteriores, '{}'::JSONB)
            ) AS old_keys(nombre_campo)

            UNION

            SELECT new_keys.nombre_campo
            FROM jsonb_object_keys(
                COALESCE(a.valores_nuevos, '{}'::JSONB)
            ) AS new_keys(nombre_campo)
        ) AS field_names
        LEFT JOIN AUDITORIA_CAMPO AS ac
          ON ac.id_auditoria = a.id_auditoria
         AND ac.nombre_campo = field_names.nombre_campo
        WHERE ac.id_auditoria_campo IS NULL
           OR ac.anterior_presente IS DISTINCT FROM
                (a.valores_anteriores ? field_names.nombre_campo)
           OR ac.valor_anterior IS DISTINCT FROM
                CASE
                    WHEN a.valores_anteriores ? field_names.nombre_campo
                    THEN a.valores_anteriores -> field_names.nombre_campo
                    ELSE NULL::JSONB
                END
           OR ac.nuevo_presente IS DISTINCT FROM
                (a.valores_nuevos ? field_names.nombre_campo)
           OR ac.valor_nuevo IS DISTINCT FROM
                CASE
                    WHEN a.valores_nuevos ? field_names.nombre_campo
                    THEN a.valores_nuevos -> field_names.nombre_campo
                    ELSE NULL::JSONB
                END
    ) THEN
        RAISE EXCEPTION
            'Migración abortada: uno o más valores de AUDITORIA_CAMPO no coinciden exactamente con sus snapshots de origen.';
    END IF;
END;
$verify$;

ALTER TABLE AUDITORIA
    DROP CONSTRAINT ck_auditoria_snapshots_objeto,
    DROP COLUMN valores_anteriores,
    DROP COLUMN valores_nuevos;

ALTER TABLE EJECUCION_PROCESO
    DROP COLUMN resultado;

CREATE TRIGGER trg_proteger_auditoria_campo
BEFORE UPDATE OR DELETE ON AUDITORIA_CAMPO
FOR EACH ROW
EXECUTE FUNCTION fn_proteger_registro_inmutable();

COMMENT ON TABLE AUDITORIA_CAMPO IS
    'Detalle normalizado: una fila por campo escalar modificado en un evento de auditoría.';

COMMENT ON COLUMN AUDITORIA_CAMPO.valor_anterior IS
    'Valor JSONB escalar anterior; JSON null representa un valor SQL NULL presente.';

COMMENT ON COLUMN AUDITORIA_CAMPO.valor_nuevo IS
    'Valor JSONB escalar nuevo; JSON null representa un valor SQL NULL presente.';

COMMIT;
