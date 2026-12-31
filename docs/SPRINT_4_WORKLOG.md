# Registro de trabajo del Sprint 4 — S.A.P.O.

**Periodo del Sprint:** 20/12/2026–02/01/2027.  
**Estado de planificación:** propuesta pendiente de aprobación docente.  
**Norma de registro:** cada jornada se anotará por separado con fecha, trabajo realizado, evidencias y dedicación efectiva. Las previsiones futuras no se contabilizan como horas realizadas.

## Resumen de dedicación

| Fecha | Dedicación efectiva / prevista | Estado | Evidencia |
|---|---:|---|---|
| Domingo 20/12/2026 | **6 h** | Realizada; dedicación comunicada por el responsable | Captura local de `npm.cmd test`: 16 pruebas aprobadas, 0 fallidas. Cambios y documentación versionados en `main`. |
| 21/12/2026 | 1 h 30 min (previsión original) | Día transcurrido; dedicación efectiva no comunicada | Pendiente de confirmar |
| 22/12/2026 | 1 h 30 min (previsión original) | Día transcurrido; dedicación efectiva no comunicada | Pendiente de confirmar |
| 23/12/2026 | 1 h 30 min (previsión original) | Día transcurrido; dedicación efectiva no comunicada | Pendiente de confirmar |
| 24/12/2026 | 1 h (previsión original) | Día transcurrido; dedicación efectiva no comunicada | Pendiente de confirmar |
| 28/12/2026 | 1 h (previsión original) | Día transcurrido; dedicación efectiva no comunicada | Pendiente de confirmar |
| 29/12/2026 | 1 h 15 min (previsión original) | Día transcurrido; dedicación efectiva no comunicada | Pendiente de confirmar |
| 30/12/2026 | 1 h 15 min (previsión original) | Día transcurrido; dedicación efectiva no comunicada | Pendiente de confirmar |
| 31/12/2026 | 1 h (previsión para hoy) | Sesión prevista; dedicación efectiva pendiente de cierre | — |
| **Total de planificación original** | **6 h confirmadas + 9 h de previsión en días ya transcurridos + 1 h prevista para hoy** | No sumar las previsiones pasadas como tiempo efectivo | |

Las seis horas del 20/12 son la dedicación efectiva total declarada por el responsable. No se dispone de un cronometraje desglosado por historia o tarea; por integridad, no se distribuyen artificialmente entre SAPO-004, SAPO-005, SAPO-006, SAPO-007 y las tareas técnicas. Cuando exista una medición fiable por actividad, se añadirá sin alterar retrospectivamente esta cifra agregada.

La distribución de las diez horas restantes es orientativa y sirve para evitar jornadas intensivas. Se podrá mover trabajo entre días si una dependencia lo exige; no se debe prolongar una sesión para forzar el cumplimiento de la previsión. Si la capacidad real no permite completar todos los criterios, se revisará el alcance y se documentará, sin omitir pruebas ni declarar historias Done prematuramente.

## Jornada 20/12/2026 — 6 horas efectivas

### Trabajo realizado

1. **Adopción de la base JSONB como entorno de desarrollo**
   - Se preservó la base anterior como `sapo_db_pre_jsonb_20261220` y la base histórica como `sapo_db_original_20261128`.
   - Se promovió la copia restaurada y migrada a JSONB para que el nombre de trabajo fuera `sapo_db`.
   - Se verificó el estado de conexiones: la nueva base permite conexiones y las bases de referencia permanecen bloqueadas.
   - El diagnóstico y la conexión real del backend confirmaron PostgreSQL 18.7, 25 tablas/191 columnas, esquema `public`, base `sapo_db` y rol de aplicación `sapo_app`.

2. **Autenticación y cuentas ficticias**
   - Se prepararon y verificaron las cuentas ficticias `admin.demo` y `agente.demo`, con sus perfiles vigentes y la adscripción organizativa exigida para AGENTE.
   - Se verificaron login correcto e incorrecto, bloqueo tras cinco fallos, rechazo durante el bloqueo y recuperación.
   - Se probaron tokens válidos, ausentes, manipulados, caducados y revocados mediante incremento de `auth_version`.
   - Se confirmó que un nuevo login funciona tras la revocación. Contraseñas, hashes y tokens no se incorporaron a GitHub ni a este registro.

3. **Autorización por perfil**
   - Se incorporó una matriz explícita de permisos y el middleware `requirePermission`.
   - Se conectó la autenticación y autorización a las rutas iniciales de personas.
   - La política unitaria diferencia los permisos ADMINISTRADOR/AGENTE en operaciones de organización, reportes y estadística. No se considera SAPO-005 terminada: falta una prueba HTTP real que demuestre una operación de negocio permitida y otra denegada entre perfiles.

4. **Primera implementación de personas**
   - Se añadieron validador, repositorio, controlador y rutas para listado, búsqueda exacta por DNI normalizado, detalle y alta.
   - Se añadieron cinco pruebas unitarias de validación.
   - Se preparó el script de privilegios mínimos para `sapo_app` en la tabla PERSONA. El script está versionado, pero **todavía no se ha ejecutado** en pgAdmin.
   - No se ha confirmado aún una operación HTTP de alta/consulta contra PostgreSQL ni se ha insertado una persona de prueba.

5. **Actualización y pruebas locales**
   - Se ejecutó `git pull origin main` correctamente.
   - Desde `backend`, se ejecutó `npm.cmd test`.
   - Resultado: 16 pruebas, 16 aprobadas, 0 fallidas, 0 omitidas y 0 canceladas.

### Evidencia y límites de la jornada

- La captura de PowerShell del 20/12/2026 muestra el resultado final de `npm.cmd test`: `tests 16`, `pass 16`, `fail 0`, `skipped 0`.
- El conjunto incluye seis pruebas de autenticación/seguridad, cinco de autorización y cinco de validación de personas.
- El resultado es una batería **unitaria**. No prueba por sí solo el acceso HTTP a `/api/personas`, los permisos efectivos del rol `sapo_app` en PERSONA ni la persistencia de registros.
- El script `database/security/GRANTS_SAPO_APP_PERSONA_SPRINT4.sql` queda pendiente de revisión final y ejecución manual como `postgres`, conectado expresamente a `sapo_db`. No ejecutarlo en las bases histórica, pre-JSONB o de pruebas.

## Próxima sesión prevista

Comenzar con una comprobación de estado y revisión del script de privilegios de PERSONA. Después de aplicarlo y verificarlo, realizar pruebas HTTP controladas de listado, búsqueda, detalle y alta con datos exclusivamente ficticios, incluida la respuesta por DNI duplicado y la petición sin token. Continuar con el circuito de incidencias solo cuando el bloque de personas tenga resultados reproducibles.

## Regla de continuidad diaria

Al terminar cada jornada:
- registrar la fecha y las horas efectivas comunicadas;
- resumir solo tareas realmente ejecutadas;
- enlazar capturas, tests, commits o consultas que acrediten los resultados;
- separar pruebas unitarias de pruebas HTTP/integración;
- actualizar el total acumulado y las previsiones restantes;
- no subir guiones de vídeo, contraseñas, tokens, hashes reales ni documentos privados de trabajo al repositorio.
## Corte de continuidad — jueves 31/12/2026

El último día con dedicación efectiva confirmada en esta conversación es el 20/12/2026 (6 h). No se dispone todavía de información aportada por el responsable sobre las jornadas del 21 al 30/12. Esas filas se marcan como **pendientes de confirmar**, no como cero horas ni como trabajo realizado. El 31/12 figuraba en la planificación original con una previsión de 1 hora; registrar la cifra efectiva al terminar la sesión.

El repositorio `main` no muestra commits de implementación posteriores al bloque de cambios del 20/12; esta observación solo describe el historial remoto consultado y no demuestra que no haya existido trabajo local no publicado. Antes de cerrar retrospectivamente los días 21–30, reconciliar con el usuario las horas y las actividades realmente realizadas.

### Próxima tarea técnica conocida

El script `database/security/GRANTS_SAPO_APP_PERSONA_SPRINT4.sql` sigue sin evidencia de ejecución. Se ha reforzado su comprobación de privilegios para detectar también permisos UPDATE/DELETE concedidos a nivel de columna. El siguiente paso es confirmar si el script ya se ejecutó en pgAdmin sobre `sapo_db`; si no, revisarlo y ejecutarlo conectado como `postgres`, y después probar por HTTP los endpoints de personas.
