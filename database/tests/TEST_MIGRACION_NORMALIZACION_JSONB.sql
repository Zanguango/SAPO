-- Prueba posterior a 20261218_normalizar_jsonb_auditoria.sql.
-- Ejecutar exclusivamente en la base temporal sapo_migration_ci.

BEGIN;

DO $tests$
DECLARE
    v_auditoria BIGINT;
    v_campo BIGINT;
    v_rejected BOOLEAN;
BEGIN
    IF to_regclass('AUDITORIA_CAMPO') IS NULL THEN
        RAISE EXCEPTION 'TEST FALLIDO: no existe AUDITORIA_CAMPO.';
    END IF;

    IF EXISTS (
        SELECT 1
        FROM information_schema.columns
        WHERE table_schema = current_schema()
          AND (
              (table_name = 'auditoria' AND column_name IN ('valores_anteriores', 'valores_nuevos'))
              OR
              (table_name = 'ejecucion_proceso' AND column_name = 'resultado')
          )
    ) THEN
        RAISE EXCEPTION 'TEST FALLIDO: permanecen columnas JSONB retiradas por la migración.';
    END IF;

    SELECT id_auditoria
    INTO v_auditoria
    FROM AUDITORIA
    WHERE id_registro = 500
      AND accion = 'STATE_CHANGE';

    IF v_auditoria IS NULL THEN
        RAISE EXCEPTION 'TEST FALLIDO: no se conservó el evento de auditoría de prueba.';
    END IF;

    IF (
        SELECT COUNT(*)
        FROM AUDITORIA_CAMPO
        WHERE id_auditoria = v_auditoria
    ) <> 6 THEN
        RAISE EXCEPTION 'TEST FALLIDO: no se generaron las seis líneas esperadas del snapshot.';
    END IF;

    IF NOT EXISTS (
        SELECT 1
        FROM AUDITORIA_CAMPO
        WHERE id_auditoria = v_auditoria
          AND nombre_campo = 'estado'
          AND anterior_presente = TRUE
          AND valor_anterior = to_jsonb('REGISTRADO'::TEXT)
          AND nuevo_presente = TRUE
          AND valor_nuevo = to_jsonb('EN_GESTION'::TEXT)
    ) THEN
        RAISE EXCEPTION 'TEST FALLIDO: los estados anterior/nuevo no se conservaron.';
    END IF;

    IF NOT EXISTS (
        SELECT 1
        FROM AUDITORIA_CAMPO
        WHERE id_auditoria = v_auditoria
          AND nombre_campo = 'campo_nulo'
          AND anterior_presente = TRUE
          AND jsonb_typeof(valor_anterior) = 'null'
          AND nuevo_presente = FALSE
          AND valor_nuevo IS NULL
    ) THEN
        RAISE EXCEPTION 'TEST FALLIDO: no se preservó JSON null frente a un campo ausente.';
    END IF;

    IF NOT EXISTS (
        SELECT 1
        FROM AUDITORIA_CAMPO
        WHERE id_auditoria = v_auditoria
          AND nombre_campo = 'nuevo'
          AND anterior_presente = FALSE
          AND valor_anterior IS NULL
          AND nuevo_presente = TRUE
          AND valor_nuevo = to_jsonb('x'::TEXT)
    ) THEN
        RAISE EXCEPTION 'TEST FALLIDO: no se preservó un campo que solo existía en el snapshot nuevo.';
    END IF;

    IF EXISTS (
        SELECT 1
        FROM AUDITORIA_CAMPO c
        JOIN AUDITORIA a ON a.id_auditoria = c.id_auditoria
        WHERE a.id_registro = 501
    ) THEN
        RAISE EXCEPTION 'TEST FALLIDO: se crearon líneas para snapshots vacíos.';
    END IF;

    IF NOT EXISTS (
        SELECT 1
        FROM EJECUCION_PROCESO
        WHERE codigo_proceso = 'PROCESO_FIXTURE'
          AND identificador_ejecucion = 'RUN_FIXTURE'
    ) THEN
        RAISE EXCEPTION 'TEST FALLIDO: no se conservó la ejecución sin resultado.';
    END IF;

    INSERT INTO AUDITORIA (
        origen, entidad, id_registro, accion
    )
    VALUES ('SISTEMA', 'INCIDENTE', 502, 'STATE_CHANGE')
    RETURNING id_auditoria INTO v_auditoria;

    INSERT INTO AUDITORIA_CAMPO (
        id_auditoria, nombre_campo,
        anterior_presente, valor_anterior,
        nuevo_presente, valor_nuevo
    )
    VALUES (
        v_auditoria, 'estado',
        TRUE, to_jsonb('REGISTRADO'::TEXT),
        TRUE, to_jsonb('PENDIENTE'::TEXT)
    )
    RETURNING id_auditoria_campo INTO v_campo;

    v_rejected := FALSE;
    BEGIN
        INSERT INTO AUDITORIA_CAMPO (
            id_auditoria, nombre_campo,
            anterior_presente, valor_anterior,
            nuevo_presente, valor_nuevo
        )
        VALUES (
            v_auditoria, 'json_anidado',
            FALSE, NULL,
            TRUE, '{"detalle":"no escalar"}'::JSONB
        );
    EXCEPTION WHEN check_violation THEN
        v_rejected := TRUE;
    END;

    IF NOT v_rejected THEN
        RAISE EXCEPTION 'TEST FALLIDO: se permitió almacenar un objeto JSON anidado.';
    END IF;

    v_rejected := FALSE;
    BEGIN
        UPDATE AUDITORIA_CAMPO
        SET valor_nuevo = to_jsonb('RESUELTO'::TEXT)
        WHERE id_auditoria_campo = v_campo;
    EXCEPTION WHEN raise_exception THEN
        v_rejected := TRUE;
    END;

    IF NOT v_rejected THEN
        RAISE EXCEPTION 'TEST FALLIDO: se permitió modificar una línea de auditoría.';
    END IF;

    v_rejected := FALSE;
    BEGIN
        DELETE FROM AUDITORIA_CAMPO
        WHERE id_auditoria_campo = v_campo;
    EXCEPTION WHEN raise_exception THEN
        v_rejected := TRUE;
    END;

    IF NOT v_rejected THEN
        RAISE EXCEPTION 'TEST FALLIDO: se permitió borrar una línea de auditoría.';
    END IF;

    RAISE NOTICE 'OK: migración JSONB, preservación de valores y protecciones verificadas.';
END;
$tests$;

ROLLBACK;
