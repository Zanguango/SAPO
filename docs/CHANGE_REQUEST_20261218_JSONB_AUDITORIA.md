# Solicitud de cambio — Normalización de auditoría y ejecución de procesos

**Fecha:** 18/12/2026  
**Proyecto:** S.A.P.O. — 47GIIN  
**Módulo afectado:** Persistencia, auditoría y ejecución de procesos  
**Historias relacionadas:** SAPO-018 (#18), SAPO-019 (#19), SAPO-031 (#52)  
**Esquema de referencia:** `database/schema/SAPO_SCHEMA.sql`

## 1. Motivo del cambio

La revisión de normalización de SAPO-031 detectó que `AUDITORIA.valores_anteriores` y `AUDITORIA.valores_nuevos` almacenaban objetos JSONB con varios campos dentro de una misma columna. El sistema necesita consultar de forma independiente el campo `estado` para calcular cuánto tiempo lleva una incidencia en estado `PENDIENTE`. Además, `EJECUCION_PROCESO.resultado` era JSONB sin contrato de estructura ni criterio de aceptación que exigiera conservarlo.

La decisión busca justificar 1FN con un modelo relacional explícito, evitando mantener documentos compuestos sin necesidad funcional.

## 2. Estado previo

- `AUDITORIA` contenía las columnas JSONB `valores_anteriores` y `valores_nuevos`, limitadas a objetos en el nivel superior.
- `EJECUCION_PROCESO` contenía `resultado JSONB`, sin esquema interno definido.
- SAPO-018 consultaba la propiedad `estado` dentro de `valores_nuevos`.
- El backend aún no tiene implementados los módulos funcionales de auditoría ni de ejecución de procesos; solo están operativos los endpoints técnicos de salud y conexión con PostgreSQL.

## 3. Estado posterior propuesto e incorporado al SQL canónico

### 3.1. Nueva relación AUDITORIA_CAMPO

Se incorpora una relación hija con una fila por campo modificado:

- `id_auditoria_campo`: PK.
- `id_auditoria`: FK a AUDITORIA.
- `nombre_campo`: nombre del campo afectado.
- `anterior_presente` y `nuevo_presente`: indicadores para distinguir un lado ausente de un valor JSON null.
- `valor_anterior` y `valor_nuevo`: JSONB limitado mediante CHECK a escalares JSON (cadena, número, booleano o JSON null). Se rechazan objetos y arrays.
- `UNIQUE (id_auditoria, nombre_campo)`: impide repetir el mismo campo dentro de un evento.
- El trigger de inmutabilidad impide modificar o borrar físicamente las líneas de auditoría.

La cabecera y sus líneas se insertarán en la misma transacción que la operación auditada. Se excluyen contraseñas, tokens, secretos y datos sensibles innecesarios.

### 3.2. Cambio en EJECUCION_PROCESO

Se elimina `resultado JSONB`. SAPO-019 requiere persistir código de proceso, identificador idempotente, estado, número de intento, fechas y detalle de error; no requiere guardar un documento dinámico de resultados. Si una evolución posterior necesita métricas, se definirán atributos escalares o una relación específica según el requisito.

### 3.3. Contrato de SAPO-018

Cada cambio de estado insertará una cabecera en AUDITORIA y una línea en AUDITORIA_CAMPO con `nombre_campo='estado'`, indicadores de presencia a TRUE y los valores anterior/nuevo. La consulta del proceso unirá ambas tablas y filtrará por `nuevo_presente=TRUE` y `valor_nuevo=to_jsonb('PENDIENTE'::TEXT)`, además de identificar la incidencia y el tipo de evento.

## 4. Artefactos y migración

- Esquema actualizado: `database/schema/SAPO_SCHEMA.sql`.
- Migración versionada: `database/migrations/20261218_normalizar_jsonb_auditoria.sql`.
- Batería de integridad: `database/tests/TEST_REGLAS_INTEGRIDAD.sql`.
- Fixture legado: `database/tests/fixtures/LEGACY_JSONB_MIGRATION_FIXTURE.sql`.
- Prueba de migración correcta: `database/tests/TEST_MIGRACION_NORMALIZACION_JSONB.sql`.
- Pruebas de rechazo: fixtures para snapshots anidados y resultados no nulos, junto con `TEST_MIGRACION_RECHAZO_SIN_CAMBIOS.sql`.
- Flujo automatizado: `.github/workflows/database-validation.yml`.

La migración es transaccional y aplica guardas antes de modificar columnas. Aborta si detecta claves vacías, objetos/arrays anidados en snapshots o resultados no nulos en EJECUCION_PROCESO. En esos casos no descarta datos: revierte la transacción y exige exportar/revisar los registros antes de reintentar.

## 5. Impacto estructural

| Elemento | Esquema anterior | Esquema actualizado |
|---|---:|---:|
| Tablas | 24 | 25 |
| Columnas | 187 | 191 |
| Claves foráneas | 31 | 32 |
| Índices explícitos | 38 | 38 |
| Restricciones CHECK | 50 (línea base previa) | 53 |
| Triggers | 48 | 49 |
| Sentencias CREATE OR REPLACE FUNCTION | 41 | 41 |
| Nombres de función distintos | 37 | 37 |

La función común de inmutabilidad se reutiliza; no se añade una función PL/pgSQL nueva.

## 6. Validación y límites de aplicación

Procedimiento para el ensayo local: [Runbook de ensayo en copia restaurada](MIGRACION_NORMALIZACION_JSONB_COPIA.md).


La validación prevista cubre:
- creación limpia del esquema actualizado en PostgreSQL 18.7;
- pruebas estructurales y de integridad;
- migración de snapshots escalares, incluyendo JSON null y campos presentes solo en uno de los lados;
- rechazo de objetos/arrays anidados;
- rechazo de resultados de ejecución no nulos;
- comprobación de que una migración rechazada no deja cambios parciales.

**La migración no se ha ejecutado sobre `sapo_db` ni sobre `sapo_db_original_20261128`.** Solo se aplicará después de que CI finalice correctamente y se haya ensayado en una copia restaurada, con backup, diagnóstico de compatibilidad y comparación posterior de recuentos/catálogos.

## 7. Aprobación y estado

- **Responsable del proyecto:** cambio aprobado para preparación técnica el 18/12/2026.
- **Profesor:** no consta todavía una aprobación docente específica de este cambio.
- **SQL canónico y migración:** preparados y versionados.
- **CI:** validación satisfactoria en [GitHub Actions #34](https://github.com/Zanguango/SAPO/actions/runs/50313970404); todos los pasos del job PostgreSQL 18.7 finalizaron correctamente, incluida la comprobación exacta de los valores migrados.
- **Base activa:** sin modificar.
- **SAPO-031:** permanece abierta hasta probar la migración sobre una copia restaurada real de sapo_db y completar la revisión final de dependencias. La CI valida la fixture, no los datos locales.
