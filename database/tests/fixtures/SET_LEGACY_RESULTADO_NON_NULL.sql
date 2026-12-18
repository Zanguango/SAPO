-- Inserta intencionadamente un resultado para comprobar que la
-- migración no elimina datos no nulos de EJECUCION_PROCESO.
UPDATE EJECUCION_PROCESO
SET resultado = '{"total":1}'::JSONB
WHERE codigo_proceso = 'PROCESO_FIXTURE';
