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

Resultados del ensayo local: [Informe del ensayo en copia restaurada](MIGRACION_NORMALIZACION_JSONB_COPIA.md).


La validación se ha realizado en dos niveles:

**CI [#36](https://github.com/Zanguango/SAPO/actions/runs/50314667182):** creación limpia del esquema actualizado en PostgreSQL 18.7, batería de integridad, migración positiva de snapshots escalares (incluidos JSON null y lados ausentes), rechazo de objetos/arrays anidados y de resultados de ejecución no nulos, y comprobación de que las migraciones rechazadas no dejan cambios parciales.

**Ensayo local del 18/12/2026:** backup Custom de `sapo_db` (168 KB), restauración en `sapo_db_jsonb_prueba_20261218`, diagnóstico previo con 12/12 reglas sin violaciones, migración con `COMMIT`, auditoría estructural, batería funcional con `ROLLBACK` y comparación de los recuentos de las 24 tablas compartidas y los 20 registros de catálogo. Los resultados detallados constan en [el informe del ensayo local](MIGRACION_NORMALIZACION_JSONB_COPIA.md).

**Límite del ensayo local:** `AUDITORIA` estaba vacía en `sapo_db`, por lo que no había snapshots locales reales que convertir; la preservación exacta de los valores se comprobó mediante las fixtures de CI. La base de desarrollo `sapo_db` permanece en 24 tablas/187 columnas y no recibió la migración. La copia temporal migrada no se ha promovido ni renombrado como base activa.

## 7. Aprobación y estado

- **Responsable del proyecto:** cambio aprobado para preparación técnica el 18/12/2026.
- **Profesor:** no consta todavía una aprobación docente específica de este cambio.
- **SQL canónico y migración:** preparados y versionados.
- **CI:** validación satisfactoria en [GitHub Actions #36](https://github.com/Zanguango/SAPO/actions/runs/50314667182); todos los pasos del job PostgreSQL 18.7 finalizaron correctamente, incluida la comprobación exacta de los valores migrados.
- **Base de desarrollo `sapo_db`:** sin modificar; mantiene 24 tablas y 187 columnas.
- **Copia de ensayo `sapo_db_jsonb_prueba_20261218`:** migración local completada y verificada; conserva 25 tablas y 191 columnas. No se ha promovido a base activa.
- **Base histórica `sapo_db_original_20261128`:** no utilizada ni modificada.
- **SAPO-031:** revisión final de las 25 relaciones y 191 columnas, justificaciones 1FN–3FN, CI #36 y ensayo local en copia restaurada completados el 18/12/2026. La issue #52 se cierra internamente con sus criterios de aceptación satisfechos; no consta todavía una aprobación docente específica.


### Continuidad del modelo — 20/12/2026

El ensayo descrito corresponde al 18/12/2026. La copia normalizada se adoptó como base activa `sapo_db` el 20/12, una vez comprobada su estructura y preservadas las bases anteriores. Este cambio de nombre no modifica los resultados del ensayo ni implica una aprobación docente adicional. El registro de adopción se recoge en [SPRINT_4_PLAN.md](SPRINT_4_PLAN.md) y [SPRINT_4_TECHNICAL_LOG.md](SPRINT_4_TECHNICAL_LOG.md).
