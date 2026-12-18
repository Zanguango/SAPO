-- Corrompe intencionadamente un snapshot en la base de CI para
-- comprobar que la migración se niega a aplanar un objeto anidado.
BEGIN;
ALTER TABLE AUDITORIA DISABLE TRIGGER trg_proteger_auditoria;
UPDATE AUDITORIA
SET valores_nuevos = jsonb_set(
    valores_nuevos,
    '{estado}',
    '{"estado":"ANIDADO"}'::JSONB
)
WHERE id_registro = 500;
ALTER TABLE AUDITORIA ENABLE TRIGGER trg_proteger_auditoria;
COMMIT;
