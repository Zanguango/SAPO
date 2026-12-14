# Datos iniciales ficticios de S.A.P.O.

## 1. Objetivo

Este directorio contiene la carga inicial reproducible de los catálogos `ORGANIZACION` y `TIPO_INCIDENTE`. El esquema SQL y los datos iniciales se mantienen separados. El diseño global se describe en [docs/DATABASE_DESIGN.md](../../docs/DATABASE_DESIGN.md), único documento de referencia del modelo.

## 2. Reglas de preparación

- Utilizar exclusivamente registros ficticios.
- Respetar las claves foráneas y el orden de dependencias.
- No escribir manualmente IDs de identidad; PostgreSQL genera los valores.
- Utilizar claves de negocio estables: `ORGANIZACION.nombre` y `LOWER(BTRIM(TIPO_INCIDENTE.nombre))`.
- Permitir ejecuciones repetidas sin duplicar registros.
- No actualizar ni eliminar registros existentes; los conflictos se omiten y una validación estricta comprueba los valores esperados.
- Mantener separados los datos de catálogo y los registros creados mediante operaciones de la aplicación.
- Validar cualquier carga en una base aislada antes de utilizarla en la base local de desarrollo.

## 3. Scripts versionados

| Archivo | Función |
|---|---|
| [`01_catalogos_base.sql`](01_catalogos_base.sql) | Carga transaccional e idempotente de una organización ficticia y siete tipos de incidente. |
| [`VERIFICAR_SEEDS_CATALOGOS.sql`](../diagnostics/VERIFICAR_SEEDS_CATALOGOS.sql) | Diagnóstico de solo lectura con diez comprobaciones, detalle de claves foráneas y valores resultantes. |

La carga comprueba previamente el nombre de la base, la presencia de las tablas y las reglas de unicidad necesarias. Solo admite las bases aisladas `sapo_db_seeds_prueba` y `sapo_db_seeds_vacia`. Cualquier diferencia respecto del conjunto esperado provoca una excepción y revierte la transacción. No debe ejecutarse sobre `sapo_db` ni sobre `sapo_db_original_20261128`.

## 4. Orden y dependencias de los datos iniciales

| Orden | Tabla o conjunto | Tratamiento |
|---:|---|---|
| 1 | `PERFIL` | Registros iniciales incluidos en el esquema canónico. |
| 2 | `ESTADO_INCIDENTE` | Registros iniciales incluidos en el esquema canónico. |
| 3 | `TRANSICION_ESTADO_INCIDENTE` | Registros iniciales incluidos en el esquema canónico; requiere estados de origen y destino. |
| 4 | `ORGANIZACION` | Carga específica de este directorio. |
| 5 | `TIPO_INCIDENTE` | Carga específica de este directorio. |
| 6 | `UBICACION` y entidades de negocio | Se preparan cuando sean necesarias para las pruebas funcionales y respetando sus dependencias. |

Este orden describe dependencias; no autoriza a volver a insertar registros presentes en una base existente.

## 5. Valores de referencia recuperados

Los valores siguientes se exportaron de la base activa `sapo_db` el 13/12/2026. Las fechas `fecha_creacion` son las conservadas en los propios registros.

### ORGANIZACION

| Campo | Valor |
|---|---|
| Nombre | `ORGANIZACION DEMO SAPO` |
| Descripción | `Organización ficticia para pruebas académicas del sistema S.A.P.O.` |
| Activo | `true` |
| Fecha de creación | `2026-11-17 18:47:21.668975+01` |

### TIPO_INCIDENTE

| Nombre | Descripción | Activo | Fecha de creación |
|---|---|---:|---|
| ROBO | Categoría ficticia de robo. | true | 2026-11-17 18:48:43.446205+01 |
| HURTO | Categoría ficticia de hurto. | true | 2026-11-17 18:48:43.446205+01 |
| DANOS | Categoría ficticia de daños. | true | 2026-11-17 18:48:43.446205+01 |
| AMENAZAS | Categoría ficticia de amenazas. | true | 2026-11-17 18:48:43.446205+01 |
| AGRESION | Categoría ficticia de agresión. | true | 2026-11-17 18:48:43.446205+01 |
| DESAPARICION | Categoría ficticia de desaparición. | true | 2026-11-17 18:48:43.446205+01 |
| OTROS | Otras categorías de incidentes. | true | 2026-11-17 18:48:43.446205+01 |

Los identificadores observados en la base de origen no se fijan en el seed. La carga obtiene los nuevos IDs mediante las columnas de identidad definidas por el esquema.

## 6. Procedencia y limitaciones

Las fechas de creación de los siete tipos corresponden al 17/11/2026. Se revisó el Query History disponible en pgAdmin y los scripts presentes en el repositorio, pero no se recuperó la sentencia ni el procedimiento histórico que originó la inserción de la organización y los tipos de incidente.

Por tanto, el archivo `01_catalogos_base.sql` es una reproducción equivalente y versionada basada en los valores exportados de la base activa. No se atribuye a este archivo la autoría de las inserciones históricas ni se afirma que reproduzca el procedimiento original.

## 7. Validación realizada — 14/12/2026

Las pruebas se realizaron en copias aisladas de PostgreSQL 18.7. No se ejecutaron scripts de carga ni de diagnóstico sobre `sapo_db` o `sapo_db_original_20261128`.

### Copia restaurada con datos: `sapo_db_seeds_prueba`

- Restauración completa de `sapo_db_post_migracion_20261128.backup`.
- Recuentos iniciales: una organización y siete tipos de incidente.
- Dos ejecuciones consecutivas del seed: ambas finalizaron con `COMMIT`.
- Diagnóstico: diez de diez comprobaciones correctas.
- Sin duplicados y con cinco de cinco claves foráneas validadas.

### Copia restaurada solo con estructura: `sapo_db_seeds_vacia`

- Restauración de las secciones Pre-data y Post-data del backup, con Data desactivado.
- Recuentos iniciales comprobados antes del seed: cero organizaciones y cero tipos de incidente.
- Dos ejecuciones consecutivas del seed: ambas finalizaron con `COMMIT`.
- Resultado tras la carga: una organización y siete tipos de incidente, con IDs generados por PostgreSQL.
- Diagnóstico: diez de diez comprobaciones correctas.
- Sin duplicados y con cinco de cinco claves foráneas validadas.

### Alcance de la comprobación

Las pruebas acreditan la carga de estos dos catálogos, la repetición sin duplicados y las restricciones comprobadas en las bases de ensayo. No constituyen una validación integral de todos los datos de negocio, CRUD o módulos de la aplicación.

## 8. Referencias

- [Diseño de la base de datos](../../docs/DATABASE_DESIGN.md).
- [Informe de validación de los catálogos](../../docs/SEEDS_CATALOGOS_VALIDATION.md).
- [Tarea técnica #51](https://github.com/Zanguango/SAPO/issues/51).
