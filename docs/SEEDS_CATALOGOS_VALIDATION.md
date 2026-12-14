# Validación de la carga inicial de ORGANIZACION y TIPO_INCIDENTE

**Proyecto:** S.A.P.O. — 47GIIN  
**Tarea técnica:** [#51 — Recuperar y documentar la carga inicial de catálogos](https://github.com/Zanguango/SAPO/issues/51)  
**Fecha de validación:** 14/12/2026  
**Entorno:** PostgreSQL 18.7, pgAdmin 4  
**Resultado:** satisfactorio

## 1. Objetivo

Disponer de un mecanismo versionado y reproducible para cargar los registros ficticios de `ORGANIZACION` y `TIPO_INCIDENTE`, sin introducir IDs de identidad manualmente y sin duplicar ni sobrescribir registros cuando la carga se repite.

## 2. Procedencia de los valores

Los valores se exportaron de la base activa `sapo_db` el 13/12/2026. Las fechas de creación registradas en PostgreSQL sitúan la organización y los siete tipos de incidente el 17/11/2026.

Se revisaron el Query History disponible en pgAdmin y los scripts del repositorio. No se recuperó la sentencia ni el procedimiento histórico que originó esos registros. En consecuencia, el script incorporado constituye una reproducción equivalente basada en los valores observados; no se presenta como el mecanismo original de inserción.

## 3. Reglas de negocio y estrategia

| Tabla | Clave de negocio | Regla de unicidad |
|---|---|---|
| `ORGANIZACION` | `nombre` | Restricción `uq_organizacion_nombre`. |
| `TIPO_INCIDENTE` | `LOWER(BTRIM(nombre))` | Índice único funcional `uq_tipo_incidente_nombre`. |

El script `database/seeds/01_catalogos_base.sql`:
- inserta una organización y siete tipos ficticios;
- omite los identificadores, que se generan mediante `IDENTITY`;
- utiliza `ON CONFLICT DO NOTHING`;
- no ejecuta `UPDATE` ni `DELETE`;
- comprueba los valores completos y los recuentos esperados;
- valida las claves foráneas que referencian ambos catálogos;
- ejecuta la carga en una transacción y revierte si las validaciones no se cumplen;
- restringe su ejecución a `sapo_db_seeds_prueba` y `sapo_db_seeds_vacia`.

## 4. Prueba sobre una copia restaurada con datos

**Base:** `sapo_db_seeds_prueba`  
**Origen:** restauración completa de `sapo_db_post_migracion_20261128.backup`.

La copia restaurada contenía inicialmente una organización y siete tipos de incidente. El script de carga se ejecutó dos veces consecutivas. Ambas ejecuciones finalizaron con `COMMIT`, conservando los recuentos y los valores de referencia. El diagnóstico de solo lectura devolvió diez comprobaciones correctas de diez.

Resultado de integridad: cero duplicados de organización, cero duplicados normalizados de tipos de incidente y cinco de cinco claves foráneas validadas.

## 5. Prueba de carga inicial desde una base sin datos

**Base:** `sapo_db_seeds_vacia`.

Se restauraron las secciones Pre-data y Post-data del backup, manteniendo desactivada la sección Data. La consulta de comprobación previa confirmó cero filas en `ORGANIZACION` y cero filas en `TIPO_INCIDENTE`.

El seed se ejecutó dos veces consecutivas. Ambas ejecuciones finalizaron con `COMMIT`. Tras la primera ejecución quedaron una organización y siete tipos de incidente, con los identificadores generados por PostgreSQL. La segunda ejecución no produjo duplicados ni alteró los valores.

El diagnóstico de solo lectura devolvió diez comprobaciones correctas de diez. Se comprobaron cero duplicados en ambos catálogos, la presencia de la restricción única de organización, el índice único funcional de tipos de incidente y cinco de cinco claves foráneas validadas.

## 6. Resultado

La prueba acredita que la carga:
1. puede ejecutarse sobre una copia restaurada con los registros de referencia;
2. puede preparar ambos catálogos desde una copia que conserva el esquema pero no contiene sus filas;
3. puede repetirse sin duplicar los registros;
4. no requiere IDs de identidad escritos manualmente;
5. verifica los valores y las restricciones incluidos en el alcance de esta tarea.

Las bases activas `sapo_db` y `sapo_db_original_20261128` no se utilizaron como destino de la carga ni del diagnóstico.

La procedencia técnica histórica permanece no recuperada. La limitación se conserva explícitamente en la documentación y en los comentarios del script.

## 7. Archivos versionados

- `database/seeds/01_catalogos_base.sql`
- `database/diagnostics/VERIFICAR_SEEDS_CATALOGOS.sql`
- `database/seeds/README.md`

El diagnóstico es de solo lectura. La validación no implica que estén implementados los CRUD ni otras funcionalidades de negocio.
