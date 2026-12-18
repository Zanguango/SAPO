-- Fixture legado mínimo para probar la migración JSONB en CI.
-- No representa datos reales ni debe ejecutarse fuera de una BD temporal.

BEGIN;

CREATE TABLE AUDITORIA (
    id_auditoria BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    id_usuario BIGINT,
    id_organizacion_contexto BIGINT,
    origen VARCHAR(20) NOT NULL,
    entidad VARCHAR(80),
    id_registro BIGINT,
    accion VARCHAR(40) NOT NULL,
    valores_anteriores JSONB,
    valores_nuevos JSONB,
    detalle TEXT,
    fecha_evento TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT ck_auditoria_snapshots_objeto
        CHECK (
            (valores_anteriores IS NULL OR jsonb_typeof(valores_anteriores) = 'object')
            AND
            (valores_nuevos IS NULL OR jsonb_typeof(valores_nuevos) = 'object')
        )
);

CREATE TABLE EJECUCION_PROCESO (
    id_ejecucion BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    codigo_proceso VARCHAR(100) NOT NULL,
    identificador_ejecucion VARCHAR(150),
    estado VARCHAR(20) NOT NULL,
    numero_intento INTEGER NOT NULL DEFAULT 1,
    fecha_inicio TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    fecha_fin TIMESTAMPTZ,
    resultado JSONB,
    detalle_error TEXT
);

CREATE OR REPLACE FUNCTION fn_proteger_registro_inmutable()
RETURNS TRIGGER AS $$
BEGIN
    RAISE EXCEPTION
        'Este registro es inmutable y no puede modificarse ni eliminarse.';
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_proteger_auditoria
BEFORE UPDATE OR DELETE ON AUDITORIA
FOR EACH ROW
EXECUTE FUNCTION fn_proteger_registro_inmutable();

INSERT INTO AUDITORIA (
    origen, entidad, id_registro, accion,
    valores_anteriores, valores_nuevos
)
VALUES (
    'SISTEMA',
    'INCIDENTE',
    500,
    'STATE_CHANGE',
    '{"estado":"REGISTRADO","titulo":"Caso A","importe":12.5,"activo":true,"campo_nulo":null}'::JSONB,
    '{"estado":"EN_GESTION","titulo":"Caso B","importe":15,"activo":false,"nuevo":"x"}'::JSONB
);

INSERT INTO AUDITORIA (
    origen, entidad, id_registro, accion,
    valores_anteriores, valores_nuevos
)
VALUES (
    'SISTEMA',
    'INCIDENTE',
    501,
    'UPDATE',
    '{}'::JSONB,
    NULL
);

INSERT INTO EJECUCION_PROCESO (
    codigo_proceso, identificador_ejecucion, estado, resultado
)
VALUES (
    'PROCESO_FIXTURE',
    'RUN_FIXTURE',
    'EN_EJECUCION',
    NULL
);

COMMIT;
