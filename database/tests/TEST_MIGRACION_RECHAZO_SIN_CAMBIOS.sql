-- Comprueba que una migración rechazada no ha alterado el esquema legado.
DO $tests$
BEGIN
    IF to_regclass('AUDITORIA_CAMPO') IS NOT NULL
       OR NOT EXISTS (
            SELECT 1 FROM information_schema.columns
            WHERE table_schema = current_schema()
              AND table_name = 'auditoria'
              AND column_name = 'valores_anteriores'
       )
       OR NOT EXISTS (
            SELECT 1 FROM information_schema.columns
            WHERE table_schema = current_schema()
              AND table_name = 'ejecucion_proceso'
              AND column_name = 'resultado'
       ) THEN
        RAISE EXCEPTION 'TEST FALLIDO: una migración abortada modificó el esquema.';
    END IF;
    RAISE NOTICE 'OK: la migración abortó sin modificar el esquema legado.';
END;
$tests$;
