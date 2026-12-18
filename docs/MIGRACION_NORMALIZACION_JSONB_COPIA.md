# Ensayo local de normalización JSONB sobre una copia restaurada

**Fecha:** 18/12/2026  
**Esquema de destino:** 25 tablas / 191 columnas  
**Base de origen prevista:** `sapo_db` (esquema previo de 24 tablas / 187 columnas)  
**Base de prueba:** `sapo_db_jsonb_prueba_20261218`  
**Migración:** `database/migrations/20261218_normalizar_jsonb_auditoria.sql`

> **Aviso:** este procedimiento es para una copia restaurada. No ejecutar el SQL de migración sobre `sapo_db` ni sobre `sapo_db_original_20261128`. No renombrar la copia como base activa al terminar. La finalidad es comprobar la compatibilidad de los datos locales y conservar evidencia antes de tomar una decisión posterior.

## 1. Preparación y backup

1. Comprueba que la API está detenida para evitar escrituras concurrentes mientras haces el backup.
2. En pgAdmin 4, localiza la base `sapo_db`, botón derecho → **Backup…**.
3. Selecciona formato **Custom** y guarda el archivo fuera del repositorio, por ejemplo en una carpeta de backups local. No incluyas el backup en Git.
4. Espera a que pgAdmin informe de que el backup ha terminado correctamente y comprueba que el fichero existe y tiene un tamaño razonable.
5. Crea una base de datos nueva llamada `sapo_db_jsonb_prueba_20261218`. No reutilices ni sobrescribas otra base sin comprobar primero su contenido.

## 2. Restaurar la copia

1. Selecciona la base nueva `sapo_db_jsonb_prueba_20261218`, botón derecho → **Restore…**.
2. Selecciona el backup Custom creado desde `sapo_db`.
3. Espera a que pgAdmin termine correctamente.
4. Abre un Query Tool conectado expresamente a la base de prueba y ejecuta:

```sql
SELECT current_database() AS base_seleccionada,
       current_user AS usuario_conectado,
       current_setting('server_version') AS version_postgresql;
```

El resultado debe mostrar `sapo_db_jsonb_prueba_20261218` y PostgreSQL 18.7. Si el nombre no coincide exactamente, detente y no ejecutes la migración.

## 3. Diagnóstico de compatibilidad previo

Sobre esa misma copia restaurada, ejecuta el script de solo lectura:

`database/diagnostics/VERIFICAR_COMPATIBILIDAD_DATOS_PRE_MIGRACION_SOLO_LECTURA.sql`

Revisa todas las filas. Los registros con `violation_count > 0` deben analizarse antes de continuar. Este diagnóstico comprueba las doce reglas de datos previas para las restricciones añadidas en la reconciliación anterior; **no sustituye** las guardas específicas de la migración JSONB.

La propia migración abortará si detecta:
- un nombre de campo vacío en un snapshot;
- un objeto o array JSON anidado como valor de un campo;
- cualquier `EJECUCION_PROCESO.resultado` no nulo.

No desactives triggers ni modifiques manualmente los datos para conseguir que la migración pase. Si la guarda aborta, conserva el mensaje, identifica los registros indicados y revisa cómo preservar esa información antes de plantear un nuevo script.

## 4. Aplicar la migración en la copia

1. Mantén seleccionada `sapo_db_jsonb_prueba_20261218`.
2. Abre `database/migrations/20261218_normalizar_jsonb_auditoria.sql` en el Query Tool de pgAdmin.
3. Comprueba de nuevo que la conexión del Query Tool corresponde a la base de prueba, no a `sapo_db`.
4. Ejecuta el script completo.
5. La salida debe terminar con `COMMIT` y sin errores.

La migración es transaccional. Si alguna guarda, inserción o verificación falla, PostgreSQL revierte los cambios. No intentes continuar ejecutando el final del archivo manualmente ni elimines restricciones para forzar el resultado.

## 5. Verificación posterior

Ejecuta, siempre sobre la copia ya migrada:

1. `database/diagnostics/AUDITAR_ESQUEMA_LOCAL_SOLO_LECTURA.sql` para comprobar los metadatos estructurales.
2. `database/tests/TEST_REGLAS_INTEGRIDAD.sql` para verificar la batería estructural y funcional. El script termina con `ROLLBACK`; los valores de secuencia de identidad pueden avanzar aunque los registros de prueba se reviertan.
3. `database/diagnostics/VERIFICAR_COPIA_RESTAURADA_SAPO_SOLO_LECTURA.sql` para comparar recuentos de las 25 tablas e identificadores/nombres de los catálogos principales.

En el esquema de destino se esperan 25 tablas, 191 columnas, 32 claves foráneas, 38 índices explícitos, 53 restricciones CHECK, 49 triggers y 37 nombres de funciones propias. Los recuentos y catálogos de negocio que ya existían en `sapo_db` deben conservarse. La nueva tabla `AUDITORIA_CAMPO` debe contener las líneas derivadas de los snapshots antiguos; la migración ya compara cada línea, sus indicadores de presencia y los valores JSONB con el origen antes de retirar las columnas antiguas.

La ejecución de CI [#33](https://github.com/Zanguango/SAPO/actions/runs/50313002695) ya validó el esquema desde cero, la batería principal y la migración con una fixture ficticia. El ensayo local de este documento añade la comprobación con el contenido real de la copia restaurada.

## 6. Evidencias que deben conservarse

Guarda fuera del repositorio el backup y dentro de la carpeta local del proyecto, si así se desea, capturas/exportaciones de:
- resultado del backup y de la restauración;
- consulta `current_database()` antes de migrar;
- diagnóstico de compatibilidad previo;
- salida de ejecución de la migración con `COMMIT`;
- diagnóstico estructural posterior;
- batería de integridad terminada correctamente;
- verificación posterior de recuentos y catálogos.

No publiques backups ni exportaciones que contengan filas de negocio. Para el repositorio basta con documentar resultados agregados y el nombre de la base temporal, sin incorporar datos personales u operativos.

## 7. Condición para cerrar SAPO-031

No se cierra SAPO-031 ni se sustituye la base activa por esta copia hasta revisar las evidencias del ensayo. La base `sapo_db` original de desarrollo y `sapo_db_original_20261128` deben permanecer intactas durante este procedimiento. Una eventual activación requerirá una decisión y un procedimiento separado de backup, ventana de cambio, comprobación y reversión.
