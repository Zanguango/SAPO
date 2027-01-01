# Informe del ensayo local de normalización JSONB sobre una copia restaurada

**Fecha de ejecución:** 18/12/2026  
**Proyecto:** S.A.P.O. — 47GIIN  
**Base de origen:** `sapo_db`  
**Copia de ensayo:** `sapo_db_jsonb_prueba_20261218`  
**Motor:** PostgreSQL 18.7  
**Migración aplicada:** `database/migrations/20261218_normalizar_jsonb_auditoria.sql`

## 1. Objetivo y alcance

Se realizó un ensayo local de la migración de normalización JSONB sobre una copia restaurada de la base de desarrollo. El objetivo fue comprobar la compatibilidad de los datos existentes, aplicar el cambio de esquema, verificar la integridad estructural y funcional y comparar los recuentos y catálogos con el origen.

El ensayo se limitó a la copia temporal. **No se migró, renombró ni sustituyó la base de desarrollo `sapo_db`**, ni se modificó la base histórica `sapo_db_original_20261128`.

## 2. Entorno y preparación

- Se generó desde pgAdmin 4 una copia de seguridad completa en formato **Custom**: `sapo_db_pre_jsonb_20261218.backup`.
- El Explorador de Windows confirmó que el archivo se había creado en la carpeta local `SAPO_BACKUPS` y mostraba un tamaño de **168 KB**.
- Se creó la base independiente `sapo_db_jsonb_prueba_20261218` y se restauró en ella el backup. pgAdmin informó de que la restauración había finalizado correctamente.
- La consulta de identificación confirmó que el Query Tool estaba conectado a `sapo_db_jsonb_prueba_20261218`, con el usuario `postgres`, el esquema `public` y PostgreSQL **18.7**.
- Antes de la migración, la copia restaurada presentaba el esquema previo: **24 tablas y 187 columnas**.

## 3. Diagnóstico previo de compatibilidad

Se ejecutó `database/diagnostics/VERIFICAR_COMPATIBILIDAD_DATOS_PRE_MIGRACION_SOLO_LECTURA.sql` sobre la copia restaurada.

**Resultado:** las 12 reglas evaluadas devolvieron `violation_count = 0` y resultado `OK`. No se encontraron filas incompatibles con las reglas comprobadas por este diagnóstico.

Este resultado se complementó con las guardas internas de la propia migración, que también se ejecutaron durante el ensayo.

## 4. Aplicación de la migración

Se ejecutó íntegramente `database/migrations/20261218_normalizar_jsonb_auditoria.sql` sobre `sapo_db_jsonb_prueba_20261218`.

La ejecución terminó con `COMMIT` y sin errores. La consulta posterior de comprobación devolvió:

| Comprobación | Resultado |
|---|---:|
| Base de datos | `sapo_db_jsonb_prueba_20261218` |
| Tablas | 25 |
| Columnas | 191 |
| `AUDITORIA_CAMPO` creada | `true` |
| Columnas `valores_anteriores` y `valores_nuevos` retiradas de `AUDITORIA` | `true` |
| Columna `resultado` retirada de `EJECUCION_PROCESO` | `true` |

La estructura resultante coincide con el esquema canónico actualizado.

## 5. Verificación estructural y funcional

### 5.1. Auditoría de metadatos

Se ejecutó `database/diagnostics/AUDITAR_ESQUEMA_LOCAL_SOLO_LECTURA.sql`. La exportación generó **621 filas** de metadatos. Los valores principales fueron:

| Elemento | Resultado |
|---|---:|
| Tablas | 25 |
| Columnas | 191 |
| Claves foráneas | 32 |
| Restricciones CHECK | 53 |
| Índices visibles en `pg_indexes` | 73 |
| Índices explícitos definidos por el modelo | 38 |
| Triggers no internos | 49 |
| Definiciones de funciones propias | 37 |
| Nombres distintos de funciones propias | 37 |
| Extensión `btree_gist` | 1.8 |

El total de 73 índices incluye también los asociados a claves primarias y restricciones. La batería de integridad verificó por separado la presencia de los 38 índices explícitos esperados.

### 5.2. Batería de integridad

Se ejecutó `database/tests/TEST_REGLAS_INTEGRIDAD.sql`. pgAdmin mostró el aviso:

```text
OK: todas las pruebas estructurales y funcionales han terminado correctamente.
ROLLBACK
Query returned successfully
```

La batería verificó los casos estructurales y funcionales incluidos en el script. Las operaciones de prueba terminaron con `ROLLBACK`; por tanto, los registros ficticios insertados por esa batería no quedaron almacenados. Los valores de las secuencias de identidad pueden avanzar aunque la transacción se revierta.

## 6. Comparación de datos con el origen

Se ejecutó `database/diagnostics/VERIFICAR_COPIA_RESTAURADA_SAPO_SOLO_LECTURA.sql` sobre la copia migrada y una consulta equivalente, adaptada al esquema anterior, sobre `sapo_db`.

Los CSV obtenidos se compararon por tabla, identificador y detalle de catálogo:

- Los recuentos de las **24 tablas compartidas** coinciden entre origen y copia migrada.
- Los **20 registros de catálogo** seleccionados coinciden, incluidos sus identificadores, códigos/nombres y valores descriptivos.
- En el origen, `AUDITORIA` y `EJECUCION_PROCESO` no contienen registros.
- En la copia migrada, `AUDITORIA_CAMPO` existe y está vacía, coherentemente con que no había registros de auditoría de origen que convertir.

Por tanto, el ensayo local no detectó pérdida de registros en las tablas compartidas ni diferencias en los catálogos comparados.

## 7. Comprobación de que la base de desarrollo permanece intacta

Se ejecutó una consulta de solo lectura directamente sobre `sapo_db`. El resultado confirmó:

| Comprobación | Resultado |
|---|---:|
| Base seleccionada | `sapo_db` |
| Tablas | 24 |
| Columnas | 187 |
| `AUDITORIA.valores_anteriores` conservada | `true` |
| `AUDITORIA.valores_nuevos` conservada | `true` |
| `EJECUCION_PROCESO.resultado` conservada | `true` |
| `AUDITORIA_CAMPO` no creada | `true` |

La consulta confirma que `sapo_db` conserva el esquema anterior y no recibió la migración JSONB. La base histórica `sapo_db_original_20261128` tampoco se utilizó durante el ensayo.

## 8. Resultado, limitaciones y decisión operativa

**Resultado del ensayo local: satisfactorio.** La migración se aplicó correctamente en la copia restaurada; la estructura, la batería de integridad y la comparación de recuentos/catálogos finalizaron sin discrepancias.

Existe una limitación que debe quedar explícita: como la tabla de origen `AUDITORIA` estaba vacía, el ensayo local no convirtió snapshots reales de la base de desarrollo. La preservación exacta de valores durante la conversión sí se validó mediante los datos ficticios de la fixture y las pruebas automatizadas de GitHub Actions [#36](https://github.com/Zanguango/SAPO/actions/runs/50314667182), que también comprobaron los escenarios de rechazo previstos.

Las bases mantienen, por tanto, funciones distintas:

- **`sapo_db`:** continúa siendo la base de desarrollo y trabajo conectada a la configuración actual de la aplicación. Conserva el esquema de 24 tablas y 187 columnas. No se ha modificado.
- **`sapo_db_jsonb_prueba_20261218`:** copia temporal restaurada y migrada, utilizada exclusivamente para este ensayo. Conserva el esquema actualizado de 25 tablas y 191 columnas. No se ha promovido a base activa.
- **`sapo_db_original_20261128`:** base histórica conservada, no utilizada ni modificada en este ensayo.

No se deben renombrar estas bases ni cambiar la conexión de la aplicación como consecuencia automática de este ensayo. Una eventual sustitución de la base de trabajo deberá tratarse como un cambio independiente, con planificación, backup, comprobación de permisos y conexiones, pruebas de funcionamiento y procedimiento de reversión.

## 9. Evidencias y artefactos relacionados

- Backup local: `SAPO_BACKUPS/sapo_db_pre_jsonb_20261218.backup` (168 KB; no incorporado al repositorio).
- [Migración versionada](../database/migrations/20261218_normalizar_jsonb_auditoria.sql).
- [Diagnóstico previo de compatibilidad](../database/diagnostics/VERIFICAR_COMPATIBILIDAD_DATOS_PRE_MIGRACION_SOLO_LECTURA.sql).
- [Auditoría estructural posterior](../database/diagnostics/AUDITAR_ESQUEMA_LOCAL_SOLO_LECTURA.sql).
- [Batería de integridad](../database/tests/TEST_REGLAS_INTEGRIDAD.sql).
- [Verificación de recuentos y catálogos](../database/diagnostics/VERIFICAR_COPIA_RESTAURADA_SAPO_SOLO_LECTURA.sql).
- [Validación automatizada CI #36](https://github.com/Zanguango/SAPO/actions/runs/50314667182).
- [Solicitud de cambio JSONB](CHANGE_REQUEST_20261218_JSONB_AUDITORIA.md).
- [Registro de trabajo del Sprint 3](SPRINT_3_WORKLOG.md).

Los backups y CSV que contienen datos o metadatos locales se conservan fuera del repositorio. El repositorio documenta los resultados agregados y no incorpora copias de seguridad ni exportaciones de datos de negocio.


### Continuidad del modelo — 20/12/2026

El ensayo descrito corresponde al 18/12/2026. La copia normalizada se adoptó como base activa `sapo_db` el 20/12, una vez comprobada su estructura y preservadas las bases anteriores. Este cambio de nombre no modifica los resultados del ensayo ni implica una aprobación docente adicional. El registro de adopción se recoge en [SPRINT_4_PLAN.md](SPRINT_4_PLAN.md) y [SPRINT_4_TECHNICAL_LOG.md](SPRINT_4_TECHNICAL_LOG.md).
