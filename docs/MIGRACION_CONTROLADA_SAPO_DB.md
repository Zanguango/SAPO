# Informe técnico del ensayo de migración incremental de `sapo_db`

**Proyecto:** S.A.P.O. — Proyecto de Ingeniería de Software (47GIIN)  
**Fecha de ejecución:** 28/11/2026  
**Motor de base de datos:** PostgreSQL 18.7  
**Base de datos de origen:** `sapo_db`  
**Base de datos de ensayo:** `sapo_db_migracion_prueba`  
**Esquema de referencia:** [`database/schema/SAPO_SCHEMA.sql`](../database/schema/SAPO_SCHEMA.sql)

## 1. Objeto y alcance

Este informe recoge el análisis de compatibilidad entre la instancia local histórica `sapo_db` y el esquema canónico de S.A.P.O., así como la ejecución y validación de una migración incremental sobre una restauración aislada.

El trabajo tuvo como finalidad comprobar la viabilidad técnica del ajuste sin modificar la base de datos original. Por tanto, todas las operaciones de definición de datos y las pruebas funcionales descritas en este documento se realizaron exclusivamente sobre `sapo_db_migracion_prueba`. La instancia `sapo_db` se mantuvo intacta.

El ensayo se efectuó con datos ficticios del prototipo académico. No se utilizaron sistemas externos ni datos operativos reales.

## 2. Diagnóstico de compatibilidad inicial

El diagnóstico ampliado de metadatos de `sapo_db`, realizado el 27/11/2026, confirmó PostgreSQL 18.7 y las extensiones `btree_gist` 1.8 y `plpgsql` 1.0. La comparación con el esquema canónico identificó coincidencia en la estructura relacional principal y diferencias concentradas en restricciones y comportamiento de funciones y triggers.

| Elemento | Instancia local | Esquema canónico | Resultado |
|---|---:|---:|---|
| Tablas | 24 | 24 | Coinciden |
| Columnas | 187 | 187 | Coinciden |
| Tipos, longitudes y precisión | 187 | 187 | Coinciden |
| Nulabilidad, identidad y valores por defecto | 187 | 187 | Coinciden |
| Claves foráneas | 31 | 31 | Coinciden |
| Índices de catálogo | 71 | 71 | Coinciden |
| Restricciones CHECK | 40 | 50 | Faltaban 10; otras 2 eran menos restrictivas |
| Triggers | 42 | 48 | Faltaban 6; 2 tenían eventos distintos |
| Funciones propias `fn_*` | 36 | 37 | Faltaba 1 |

Las diez restricciones CHECK ausentes eran: `ck_aviso_fecha_gestion`, `ck_auditoria_snapshots_objeto`, `ck_ejecucion_codigo`, `ck_ejecucion_identificador`, `ck_ejecucion_error_fallida`, `ck_alerta_texto`, `ck_alerta_ocurrencia_cronologia`, `ck_alerta_estado_fechas`, `ck_alerta_observacion_final` y `ck_actuacion_descripcion`.

Las dos restricciones existentes que requerían refuerzo eran `ck_alerta_fechas`, que no imponía la cronología entre resolución y cierre, y `ck_aviso_origen_deduplicacion`, que admitía claves de deduplicación automática compuestas por espacios.

Los seis triggers ausentes protegían frente al borrado físico las entidades ORGANIZACION, USUARIO, PERSONA, INCIDENTE, ANTECEDENTE y UBICACION. Además, `trg_proteger_archivado_persona` tenía limitado su evento a `UPDATE OF activo`, mientras que el esquema canónico contempla cualquier `UPDATE`; `trg_validar_aviso_seguimiento` no incluía el evento `DELETE`.

El diagnóstico de compatibilidad de datos realizado sobre `sapo_db` el 27/11/2026 comprobó doce reglas relacionadas con las nuevas restricciones CHECK y devolvió **12 reglas correctas y 0 filas incompatibles**. Este resultado se limita a las condiciones consultadas y no sustituye las comprobaciones estructurales y funcionales posteriores.

## 3. Restauración y línea base de comparación

Se generó una copia de seguridad completa de `sapo_db` en formato Custom, incluyendo esquema y datos, y se restauró en una base independiente denominada `sapo_db_migracion_prueba`. Antes de aplicar cambios estructurales se creó un segundo backup de esta copia restaurada.

La verificación previa a la migración se realizó mediante `database/diagnostics/VERIFICAR_COPIA_RESTAURADA_SAPO_SOLO_LECTURA.sql`. La comparación de los resultados de origen y copia confirmó los recuentos de las 24 tablas y la conservación de los catálogos consultados: una organización, siete tipos de incidente, tres perfiles base, cuatro estados y cinco transiciones. Los identificadores y valores de esos catálogos coincidieron entre origen y copia.

La exportación de verificación de la copia contenía 45 filas. Al comparar origen y copia se contrastaron 44 filas de recuentos y catálogos; la fila restante correspondía a la identificación de la base de datos y, por su naturaleza, difería en el nombre. Esta verificación aportó una línea base de recuentos y catálogos, pero no constituyó una comparación fila a fila de todas las tablas de negocio.

Los archivos de backup se conservaron fuera del repositorio. No se incorporaron volcados ni datos de la base de datos a Git.

## 4. Diseño y ejecución de la migración incremental

La migración se versionó en [`database/migrations/20261127_migracion_incremental_sapo_db.sql`](../database/migrations/20261127_migracion_incremental_sapo_db.sql).

El script incorpora una guarda que limita su ejecución a `sapo_db_migracion_prueba` y verifica la versión de PostgreSQL, el inventario estructural esperado y las condiciones de compatibilidad de datos antes de aplicar DDL. También comprueba la presencia de los objetos locales que deben sustituirse y la ausencia de los objetos que se incorporan.

Los cambios aplicados fueron los siguientes:

- Incorporación de las diez restricciones CHECK ausentes y sustitución de las dos definiciones menos restrictivas por sus expresiones canónicas. Las restricciones se añadieron como `NOT VALID` y posteriormente se validaron contra los datos existentes.
- Sustitución de nueve funciones por sus definiciones del esquema canónico: `fn_bloquear_eliminacion_fisica`, `fn_proteger_archivado_persona`, `fn_proteger_incidente_archivado`, `fn_proteger_documento_asociado`, `fn_validar_aviso_seguimiento`, `fn_validar_alerta_tecnica`, `fn_validar_actuacion_alerta`, `fn_validar_alta_incidente` y `fn_validar_transicion_incidente`.
- Ajuste de los eventos de `trg_proteger_archivado_persona` y `trg_validar_aviso_seguimiento`.
- Incorporación de seis triggers de bloqueo de borrado físico para ORGANIZACION, USUARIO, PERSONA, INCIDENTE, ANTECEDENTE y UBICACION.

No se recrearon tablas, columnas, claves foráneas ni índices, dado que estos elementos ya coincidían con el esquema canónico.

La ejecución se realizó el 28/11/2026 desde pgAdmin 4, con la conexión confirmada a PostgreSQL 18.7 y a la base `sapo_db_migracion_prueba`. El resultado mostró los mensajes **«Preflight correcto»** y **«POSTFLIGHT CORRECTO: 50 CHECK validadas, 48 triggers y 37 funciones propias»**, seguidos de `COMMIT` y `Query returned successfully`. La transacción terminó sin errores.

## 5. Verificación estructural posterior

Una vez aplicada la migración se ejecutó `database/diagnostics/AUDITAR_ESQUEMA_LOCAL_SOLO_LECTURA.sql`. El CSV obtenido confirmó los siguientes valores:

| Elemento | Resultado posterior |
|---|---:|
| Tablas | 24 |
| Columnas | 187 |
| Claves foráneas | 31 |
| Índices de catálogo | 71 |
| Restricciones CHECK | 50 |
| Triggers no internos | 48 |
| Funciones propias `fn_*` | 37 |

El resultado incluyó los seis triggers nuevos de protección frente al borrado físico y los dos triggers con eventos ajustados. También se verificó la presencia de los 37 nombres de funciones propias del esquema canónico. La estructura posterior quedó alineada con los recuentos del esquema de referencia.

## 6. Comprobación de conservación de datos

Tras la migración se volvió a ejecutar `database/diagnostics/VERIFICAR_COPIA_RESTAURADA_SAPO_SOLO_LECTURA.sql`. La exportación posterior, de 45 filas, coincidió exactamente con la exportación de la copia anterior a la migración.

A continuación se ejecutó la batería funcional y se repitió la consulta de verificación. La exportación final volvió a contener 45 filas y coincidió con la obtenida antes de las pruebas. En el ámbito cubierto por esta consulta no se observaron variaciones en los recuentos de las 24 tablas ni en los identificadores y valores de los catálogos verificados.

La comparación acredita la conservación de los recuentos y catálogos consultados. No implica que se haya realizado una comparación individual de cada fila de todas las tablas.

## 7. Pruebas estructurales y funcionales

La batería `database/tests/TEST_REGLAS_INTEGRIDAD.sql` se ejecutó el 28/11/2026 exclusivamente sobre `sapo_db_migracion_prueba`.

El conjunto de pruebas comprueba el inventario básico del esquema y aplica casos positivos y negativos sobre los ciclos de vida de personas archivadas, alertas técnicas y sus actuaciones, avisos de seguimiento, auditoría y ejecuciones de procesos. Entre otros comportamientos, verifica restricciones cronológicas, transiciones de estado, inmutabilidad, campos obligatorios y rechazo de operaciones no permitidas.

pgAdmin devolvió el aviso **«OK: todas las pruebas estructurales y funcionales han terminado correctamente»**, seguido de `ROLLBACK` y `Query returned successfully`. La transacción revirtió las filas creadas durante las pruebas. Como es habitual en PostgreSQL, los valores de las secuencias de identidad pueden avanzar aunque las inserciones se reviertan; por tanto, no se afirma que sus contadores hayan recuperado los valores previos.

La verificación de recuentos y catálogos posterior a la batería coincidió con la línea base anterior a las pruebas, lo que confirma que no quedaron filas de prueba en las tablas cubiertas por el diagnóstico.

## 8. Resultado y limitaciones

El ensayo de migración incremental se considera **satisfactorio en la copia aislada `sapo_db_migracion_prueba`**. La ejecución completó la transacción, alcanzó los recuentos canónicos de restricciones, triggers y funciones, superó la auditoría estructural, conservó los recuentos y catálogos contrastados y finalizó la batería de integridad sin errores.

El alcance de esta conclusión queda delimitado por las verificaciones realizadas:

- La compatibilidad previa cubrió doce reglas concretas de datos.
- La comparación de conservación se basó en recuentos y catálogos seleccionados, no en una comparación íntegra de todas las filas de negocio.
- Las pruebas funcionales cubren los casos incluidos en `TEST_REGLAS_INTEGRIDAD.sql`; no constituyen una prueba de carga, rendimiento, despliegue o integración con sistemas externos.
- La migración se aplicó únicamente a la copia restaurada. La base original `sapo_db` no fue modificada y el ensayo no autoriza su actualización.

En consecuencia, el resultado demuestra la viabilidad del script incremental en el entorno de ensayo descrito. La activación posterior de la copia migrada como base `sapo_db` se documenta en el apartado siguiente; la instancia histórica original se conserva con el nombre `sapo_db_original_20261128`.

## 9. Activación de la copia migrada como base de desarrollo

Una vez completadas las pruebas sobre `sapo_db_migracion_prueba`, se realizó una copia de seguridad posterior a la migración y a la batería funcional. pgAdmin 4 informó de la finalización correcta del proceso. La inspección posterior en el Explorador de Windows confirmó la existencia de `sapo_db_post_migracion_20261128.backup`, con un tamaño de 168 KB y fecha de modificación 28/11/2026 a las 18:58. La carpeta visible es `…\\VIU\\2026-2027\\47GIIN\\SAPO_BACKUPS`; la captura no permite determinar los directorios anteriores a `VIU`. El archivo se generó antes del cambio de nombre de la base.

Para efectuar el cambio de nombre se conectó pgAdmin a la base de mantenimiento `postgres`. Se verificó que no quedaban sesiones activas en ninguna de las dos bases y se deshabilitaron temporalmente las conexiones. La instancia histórica `sapo_db` se renombró como `sapo_db_original_20261128`; la copia restaurada `sapo_db_migracion_prueba` se renombró como `sapo_db`. Finalmente, se habilitaron las conexiones únicamente para la nueva base activa. La consulta de catálogo confirmó `datallowconn=true` para `sapo_db` y `datallowconn=false` para `sapo_db_original_20261128`.

La verificación posterior, realizada desde un Query Tool conectado a la nueva `sapo_db`, confirmó 24 tablas, 187 columnas, 31 claves foráneas, 71 índices de catálogo, 50 restricciones CHECK, 48 triggers no internos y 37 funciones propias `fn_*`. Una segunda consulta confirmó los catálogos: una organización, siete tipos de incidente, tres perfiles, cuatro estados y cinco transiciones permitidas. Los valores coinciden con los resultados obtenidos en la copia migrada antes del renombrado.

La activación acredita la continuidad de la estructura y de los recuentos de catálogo consultados. No constituye una comparación individual de todas las filas de negocio ni una prueba integral de la aplicación. La instancia histórica se conserva sin cambios de datos y con las conexiones deshabilitadas; no se eliminó ninguna de las dos bases.

## 10. Evidencias y artefactos relacionados

- [Esquema canónico](../database/schema/SAPO_SCHEMA.sql).
- [Script de migración incremental](../database/migrations/20261127_migracion_incremental_sapo_db.sql).
- [Diagnóstico estructural de solo lectura](../database/diagnostics/AUDITAR_ESQUEMA_LOCAL_SOLO_LECTURA.sql).
- [Verificación de recuentos y catálogos](../database/diagnostics/VERIFICAR_COPIA_RESTAURADA_SAPO_SOLO_LECTURA.sql).
- [Diagnóstico de compatibilidad de datos previo](../database/diagnostics/VERIFICAR_COMPATIBILIDAD_DATOS_PRE_MIGRACION_SOLO_LECTURA.sql).
- [Batería de pruebas de integridad](../database/tests/TEST_REGLAS_INTEGRIDAD.sql).
- [Tarea técnica #56](https://github.com/Zanguango/SAPO/issues/56).
