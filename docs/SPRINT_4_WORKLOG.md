# Registro de trabajo del Sprint 4 — S.A.P.O.

**Periodo del Sprint:** 20/12/2026–02/01/2027.  
**Estado de planificación:** propuesta pendiente de aprobación docente.  
**Norma de registro:** cada jornada se anotará por separado con fecha, trabajo realizado, evidencias y dedicación efectiva. Las previsiones futuras no se contabilizan como horas realizadas.

## Resumen de dedicación

| Fecha | Dedicación efectiva / prevista | Estado | Evidencia |
|---|---:|---|---|
| Domingo 20/12/2026 | **6 h** | Realizada; dedicación comunicada por el responsable | Captura local de `npm.cmd test`: 16 pruebas aprobadas, 0 fallidas. Cambios y documentación versionados en `main`. |
| 21/12/2026 | **0 h efectivas** | Sin actividad por falta de disponibilidad | Registro confirmado el 31/12/2026 |
| 22/12/2026 | **0 h efectivas** | Sin actividad por falta de disponibilidad | Registro confirmado el 31/12/2026 |
| 23/12/2026 | **0 h efectivas** | Sin actividad por falta de disponibilidad | Registro confirmado el 31/12/2026 |
| 24/12/2026 | **0 h efectivas** | Sin actividad por falta de disponibilidad | Registro confirmado el 31/12/2026 |
| 28/12/2026 | **0 h efectivas** | Sin actividad por falta de disponibilidad | Registro confirmado el 31/12/2026 |
| 29/12/2026 | **0 h efectivas** | Sin actividad por falta de disponibilidad | Registro confirmado el 31/12/2026 |
| 30/12/2026 | **0 h efectivas** | Sin actividad por falta de disponibilidad | Registro confirmado el 31/12/2026 |
| 31/12/2026 | **3 h efectivas** | Jornada realizada y cerrada | GRANTS mínimos de PERSONA aplicados y verificados; health check, login y consultas HTTP con ambos perfiles; 7/7 pruebas HTTP negativas y de validación superadas. |
| **Total efectivo acumulado al cierre del 31/12** | **9 h efectivas** | 6 h el 20/12 + 3 h el 31/12; 0 h del 21 al 30/12 | |
| 01/01/2027 | **9 h declaradas** | 4 h comunicadas a las 17:52 y 5 h retrospectivas adicionales a las 19:05 | Pruebas y revisión de PERSONA, INCIDENCIA y circuito integrado; registro técnico 32–36. |
| **Total efectivo declarado a 01/01/2027** | **18 h** | 6 h + 3 h + 9 h; desviación de +2 h respecto a la estimación original. | |

La dedicación declarada el 20/12 fue de 6 h. El 31/12 se confirmó la ausencia de actividad del 21 al 30/12 (0 h). El 31/12 se registraron 3 h de trabajo (2 h iniciales y 1 h adicional), para un acumulado de 9 h. Con las 9 h declaradas retrospectivamente el 01/01, el total del sprint asciende a 18 h. No se dispone de medición por historia o tarea.

Las previsiones originales de los días 21–30 no se realizaron y no se trasladan como deuda de horas. La estimación inicial de 16 horas era capacidad prevista, no una obligación de completar horas. La jornada del 31/12 está cerrada con 3 horas efectivas; cualquier trabajo pendiente se abordará en una sesión posterior y el alcance se reducirá si es necesario, sin alargar jornadas artificialmente ni declarar historias Done sin evidencia.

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

## Próxima sesión prevista (fotografía al cierre del 20/12/2026)

Esta era la secuencia prevista antes de reanudar el trabajo el 31/12/2026; no describe el estado posterior. El 31/12 se ejecutaron y verificaron los GRANTS mínimos y las pruebas HTTP negativas, tal como se registra en la jornada correspondiente. Aún quedan pendientes el alta ficticia válida, la persistencia, la recuperación/búsqueda del registro y el rechazo de duplicados, además de la prueba HTTP de autorización diferenciada.

## Regla de continuidad diaria

Al terminar cada jornada:
- registrar la fecha y las horas efectivas comunicadas;
- resumir solo tareas realmente ejecutadas;
- enlazar capturas, tests, commits o consultas que acrediten los resultados;
- separar pruebas unitarias de pruebas HTTP/integración;
- actualizar el total acumulado y las previsiones restantes;
- no subir guiones de vídeo, contraseñas, tokens, hashes reales ni documentos privados de trabajo al repositorio.
## Corte de continuidad — jueves 31/12/2026

El 31/12/2026 se confirmó que no hubo actividad entre el 21 y el 30/12 por falta de disponibilidad. Esos diez días naturales se registran con **0 horas efectivas** y sin tareas realizadas. El total confirmado al comenzar la sesión del 31/12 era de 6 horas. La jornada se cierra con 3 horas efectivas, por lo que el acumulado asciende a 9 horas.

En el corte inicial de esta anotación, `main` no mostraba commits de implementación posteriores al bloque del 20/12. Esta observación es una fotografía temporal del momento de consulta, no una afirmación sobre todo el trabajo local. La comprobación posterior del registro confirmó que no hubo actividad ni horas efectivas del 21 al 30/12; la jornada del 31/12 y sus resultados se documentan a continuación.

### Próxima tarea técnica conocida (estado anterior a la ejecución del 31/12)

Esta anotación refleja el estado anterior al primer intento y queda superada por el resultado posterior documentado más abajo.

## Jornada 31/12/2026 — sesión reanudada

**Estado al inicio:** trabajo reanudado tras diez días sin actividad (21–30/12: 0 h efectivas, confirmado por el responsable).

**Objetivo de la sesión:** ejecutar de forma segura la concesión mínima de permisos de PERSONA en `sapo_db` y verificar por HTTP la conectividad, autenticación y validación de la API. La jornada quedó cerrada con las 3 horas efectivas declaradas en este registro.

**Dedicación efectiva:** 3 horas en total, declaradas por el responsable (2 h registradas durante la sesión y 1 h adicional al cierre).

**Trabajo realizado y evidencias:**
1. Se ejecutó correctamente `database/security/GRANTS_SAPO_APP_PERSONA_SPRINT4.sql` en pgAdmin, conectado a `sapo_db` como `postgres`. La salida mostró el NOTICE de permisos mínimos concedidos y verificados, `COMMIT` y ejecución correcta (42 ms).
2. Se comprobó `GET http://localhost:3000/api/health/database`: respuesta HTTP satisfactoria, `status: ok` y `database.status: connected`.
3. Se probó el login de `admin.demo` y su consulta de personas: resultado correcto, perfil ADMINISTRADOR y cero personas devueltas.
4. Se probó el login de `agente.demo` y su consulta de personas: resultado correcto, perfil AGENTE y cero personas devueltas.
5. Se confirmó que el resultado vacío (`count: 0`, `items: []`) es una respuesta correcta; no se insertaron personas ni se alteraron datos de negocio.

**Límites:** estas comprobaciones acreditan conexión, autenticación y consulta HTTP de personas con ambos perfiles. No demuestran todavía una operación denegada por perfil ni la diferencia efectiva de permisos entre ADMINISTRADOR y AGENTE; SAPO-005 continúa abierta. Tampoco se ha probado el alta/persistencia de PERSONA.

### Incidencia de la sesión 31/12/2026 — primer intento de GRANTS PERSONA

- `git pull origin main` terminó correctamente y descargó la documentación/SQL revisados.
- Al ejecutar `GRANTS_SAPO_APP_PERSONA_SPRINT4.sql` en pgAdmin conectado a `sapo_db/postgres`, apareció SQLSTATE `25P02`.
- Se localizó y corrigió un defecto del script: `has_any_column_privilege` no acepta `DELETE` como privilegio de columna. La versión corregida conserva la comprobación de DELETE a nivel de tabla y de UPDATE a nivel de tabla/columna.
- Commit de corrección: `3e910e822c682570e57de774141fee0f1feaf1da`.
- **Resultado de ejecución:** no satisfactorio en el primer intento; los permisos no se consideran aplicados. Pendiente limpiar la transacción con `ROLLBACK`, descargar la versión corregida y reejecutarla. Las horas efectivas de la sesión de hoy se anotarán al cierre.

### Resultado de GRANTS PERSONA — 31/12/2026

- Tras corregir el defecto del primer intento, se ejecutó la versión corregida de `database/security/GRANTS_SAPO_APP_PERSONA_SPRINT4.sql` en pgAdmin, conectado a `sapo_db` como `postgres`.
- La pestaña Messages muestra: `NOTICE: Permisos mínimos de PERSONA concedidos y verificados para sapo_app en sapo_db.`, seguido de `COMMIT` y `Query returned successfully in 42 msec.`
- **Resultado:** ejecución satisfactoria y transacción confirmada. La propia verificación `DO $verify$` del script comprobó los privilegios de lectura/alta requeridos, el uso de la secuencia identity y la ausencia de `UPDATE` (tabla/columna) y `DELETE` (tabla).
- No se ha insertado todavía ninguna persona de prueba ni se han ejecutado aún pruebas HTTP de los endpoints. El siguiente paso es verificar las rutas con las cuentas ficticias y datos no reales.
- La captura de la ejecución en pgAdmin se conserva como evidencia privada del panel Messages.


### Continuación y cierre de la jornada 31/12/2026 — pruebas HTTP de personas

**Dedicación adicional al último corte:** 1 hora efectiva declarada por el responsable. La jornada completa del 31/12 queda en **3 horas efectivas** y el acumulado del Sprint 4 en **9 horas efectivas** (6 h del 20/12 + 3 h del 31/12).

**Pruebas realizadas desde PowerShell contra `http://localhost:3000/api/personas`:**

| Prueba | HTTP observado | Esperado | Resultado |
|---|---:|---:|---|
| Listado sin autenticación | 401 | 401 | Correcto |
| Consulta por ID sin autenticación | 401 | 401 | Correcto |
| ID con formato inválido, autenticado | 400 | 400 | Correcto |
| ID inexistente, autenticado | 404 | 404 | Correcto |
| Parámetro DNI vacío, autenticado | 400 | 400 | Correcto |
| Alta sin campos obligatorios | 400 | 400 | Correcto |
| Alta con campo no permitido | 400 | 400 | Correcto |

**Resultado:** 7/7 comprobaciones HTTP superadas. Las pruebas de alta fueron rechazadas por validación; no se insertaron personas ni se modificaron datos de negocio durante esta tanda. La autenticación se realizó con la cuenta ficticia `admin.demo`; no se registran contraseñas, tokens ni secretos.

**Límites y siguiente paso:** queda pendiente la primera alta válida con datos íntegramente ficticios, previa comprobación de que el identificador de prueba no exista, seguida de consulta/persistencia y prueba de duplicado. SAPO-005 continúa abierta: estas pruebas verifican autenticación y validación, pero no una denegación HTTP diferenciada entre ADMINISTRADOR y AGENTE. La captura de PowerShell se conserva como evidencia visual privada de los resultados; los secretos no se versionan.


## Corte de continuidad — 01/01/2027, ejecución técnica asistida en entorno aislado

- Se reprodujo el estado de `main` en el commit `cd5d96e282f625ff993bc99dd58a54d76ef74588`, sin intervenir en el equipo ni las bases del responsable.
- Batería unitaria: **16/16**. Prueba de integración independiente con PostgreSQL 18.7 y el backend real: **25/25 comprobaciones** (4 preparación, 16 HTTP, 5 SQL). Alta ficticia 201, persistencia, listado y consulta por ID/DNI, ausencia de coincidencias, rechazo de duplicado 409 y validaciones correctas; UPDATE y DELETE denegados a `sapo_app`.
- SAPO-006/007: criterios de aceptación acreditados técnicamente en el ensayo aislado, pendientes de revisión formal. SAPO-005: abierta; falta la denegación HTTP entre perfiles sobre una operación real. SAPO-004: conserva evidencias, pendiente cierre formal. No se modificaron historias ni tablero.
- Evidencia reproducible: [prueba de integración](../tests/integration/person_http_isolated.cjs), commit `fe970871bb9f459e09cd1417ba44c98e6f7da947`; consulta de resultados y límites en [registro técnico, apartado 32](SPRINT_4_TECHNICAL_LOG.md#32-pruebas-independientes-de-integración-persona-01012027).

**Dedicación del responsable:** no declarada para esta fecha. La actividad asistida por IA no constituye horas efectivas atribuibles al responsable y no altera el acumulado confirmado de **9 h al 31/12/2026**. No se ha cerrado una nueva jornada del responsable.

### Verificación de continuidad en el ordenador Windows — 01/01/2027

Tras la autorización de acceso al entorno local, se verificó un árbol de trabajo limpio y la rama `main`. Se sincronizó mediante `git pull --ff-only origin main` desde `cd5d96e` hasta `b5e7259`, sin conflictos ni cambios locales pendientes. Se ejecutó `npm.cmd test` en el backend instalado (Node.js v26.14.0): **16/16 aprobadas, 0 fallos, 0 omitidas**. Esta comprobación local es unitaria, no acredita alta ni persistencia contra `sapo_db` de desarrollo. No se ejecutó SQL, no se modificaron datos ni se alteraron GitHub Projects o los estados de historias. Dedicación del responsable no declarada; se mantienen las 9 h confirmadas al 31/12.


### Validación HTTP local — 01/01/2027

Se completó, con el responsable presente para introducir localmente las credenciales demo, la prueba HTTP del backend en `sapo_db` de su equipo Windows. **16/16 comprobaciones correctas**: conectividad, ambos logins, ausencia de autenticación, alta de un único registro ficticio `DEMO-SAPO-LOCAL-01`, consulta por ID/DNI normalizado, listado con campos permitidos, rechazo de duplicado e entradas inválidas y recuperación final de un único registro. Se conserva el registro ficticio para la demostración. Véase [registro técnico, apartado 33](SPRINT_4_TECHNICAL_LOG.md#33-validación-http-en-la-instalación-windows-del-responsable-01012027).

SAPO-006/007: evidencia técnica local suficiente para proponer cierre formal. SAPO-004: evidencias previas y login local correcto. SAPO-005: permanece abierta hasta la comprobación HTTP de una operación autorizada a un perfil y denegada a otro. Sin cambios en tablero ni historias. Dedicación efectiva del responsable pendiente de declarar; no se añade tiempo al acumulado confirmado de 9 h.


### Continuación técnica asistida — SAPO-012 (01/01/2027)

Se diseñó el contrato de alta/catálogos de INCIDENTE y una concesión de privilegios específica tras reproducir 42501 en el ensayo aislado de los bloqueos. Se implementó el backend y verificó en PostgreSQL 18.7 independiente: **22/22 unitarias**, **25/25** de regresión PERSONA y **40/40** comprobaciones de integración de alta de INCIDENCIA, guardas, permisos y regresión. [Registro técnico, apartado 34](SPRINT_4_TECHNICAL_LOG.md#34-sapo-012--diseño-alta-de-incidencias-y-permisos-01012027). No se tocó el PC ni la base activa, no se implantó la interfaz, no se cerraron issues ni se modificó el tablero. La dedicación del responsable sigue pendiente de declarar; no se añaden horas a las 9 h confirmadas al 31/12.


### Validación local SAPO-012 — 01/01/2027

Se sincronizó el commit 62f2fff en Windows, con 22/22 pruebas unitarias. Tras autorización del responsable, pgAdmin completó la copia local Custom `sapo_db_pre_incidente_20270101_1741_pgadmin.backup`; se comprobó su índice (326 entradas) sin restaurarla. El responsable ejecutó la concesión controlada de INCIDENTE; la comprobación independiente confirmó propietario/rol de validación restringido, configuración segura y los privilegios de aplicación previstos sobre PostgreSQL 18.7. Se superaron **17/17 comprobaciones HTTP/SQL locales**, incluida alta ficticia 201 (ID 6, REGISTRADO), persistencia y regresión PERSONA. Véase [registro técnico, apartado 35](SPRINT_4_TECHNICAL_LOG.md#35-sapo-012--concesión-y-alta-validada-en-windows-01012027). Se conserva la única incidencia ficticia para demostración; interfaz y otras historias pendientes. No se modificaron tablero ni issues. Dedicación efectiva del responsable pendiente de declarar.


### Registro de dedicación — 01/01/2027

A las 17:52 CET se registraron **4 horas efectivas declaradas desde la mañana**. El acumulado confirmado del Sprint 4 pasa a **13 horas** (6 h del 20/12, 3 h del 31/12 y 4 h del 01/01). No se distribuye esa dedicación entre historias sin medición fiable. El trabajo técnico asistido en segundo plano posterior no se suma automáticamente a las horas del responsable. La previsión inicial de 16 h sigue siendo estimación, no obligación temporal.


### Continuación técnica asistida — circuito integrado (01/01/2027)

Tras la confirmación de 4 h de dedicación del responsable (13 h acumuladas), se diseñó e implementó SAPO-013/014/016 y la interfaz del circuito mínimo. Se aplicó la concesión de vinculación exclusivamente en clúster aislado; se verificaron los bloqueos, mínimo privilegio y archivo lógico. **25/25 unitarias, 25/25 regresión PERSONA, 40/40 regresión alta INCIDENCIA y 56/56 comprobaciones integradas**, de las que seis corresponden al recorrido real en navegador. [Registro técnico, apartado 36](SPRINT_4_TECHNICAL_LOG.md#36-circuito-integrado-de-incidencias-01012027). Pendiente concesión y ejecución Windows y revisión formal. SAPO-005 no cerrada; no se modificaron historias ni tablero. No se añaden horas por el trabajo asistido en segundo plano.


### Actualización de dedicación — 01/01/2027, 19:05 CET

El responsable comunicó retrospectivamente **5 h reales adicionales** correspondientes al tramo posterior a las 4 h ya declaradas a las 17:52. El registro queda:

| Fecha | Dedicación efectiva declarada |
|---|---:|
| 20/12/2026 | 6 h |
| 21–30/12/2026 | 0 h |
| 31/12/2026 | 3 h |
| 01/01/2027 | 9 h (4 h + 5 h) |
| **Total acumulado** | **18 h** |

La estimación original del Sprint 4 era 16 h; la desviación declarada es +2 h. Las 5 h adicionales corresponden a una declaración retrospectiva, sin deducirlas del tiempo de ejecución asistida ni distribuirlas por historia. El tramo posterior corresponde al circuito de vinculación/consulta/ficha e interfaz (6 h planificadas nominales; T3 transversal no se vuelve a contar). Se publicó el circuito en main (bb9048d), se sincronizó Windows (25/25 pruebas unitarias) y pgAdmin creó la copia Custom previa a vinculación, con índice comprobado de 352 entradas (189.785 bytes). El script de permisos quedó preparado; no se acredita su aplicación ni el recorrido HTTP local completo debido a desconexión del PC. Se preserva la separación entre resultados ya comprobados y pendientes. No se cambian issues ni tablero.

### Revisión global del repositorio — 01/01/2027

La revisión de coherencia y regresión se recoge en el [registro técnico, apartado 37](SPRINT_4_TECHNICAL_LOG.md#37-revisión-de-coherencia-y-regresión-del-repositorio-01012027). Se verificaron la documentación de referencia, las rutas y los vínculos internos, el estado de las issues oficiales, las baterías SQL y las suites unitarias y de integración en una base aislada. El resultado mantuvo las 25/25 unitarias y las suites 25/25, 40/40 y 56/56 (incluida la interfaz de navegador). Continúan pendientes la validación local integral, los criterios de autorización diferenciada y dos mejoras menores de validación de entradas. No se altera el acumulado de 18 h declarado a las 19:05 CET.

### Validación local y sincronización final — 01/01/2027

Tras comprobar el respaldo, se aplicó la concesión de vinculación en `sapo_db` y se verificó el rol restringido de la aplicación, sin UPDATE/DELETE general. El circuito (`bb9048d`) superó 25/25 comprobaciones HTTP/SQL e interfaz servida en Windows. Se mantuvo activo el vínculo TESTIGO ID 3 entre persona ID 3 e incidencia ID 6; el archivo lógico se verificó en aislamiento. La actualización a `11f3bb8` se completó sin conflictos y con 29/29 pruebas del backend superadas. En Chrome se comprobó la ficha y navegación. En este corte seguía pendiente la prueba de autorización diferenciada de SAPO-005. No se modificaron historias, tablero ni bases históricas. Se mantienen las 18 h declaradas. Véase el [registro técnico, apartado 39](SPRINT_4_TECHNICAL_LOG.md#39-instalación-y-validación-local-del-circuito-01012027).

### Revisión y cierre interno de historias — 01/01/2027

Se verificaron los criterios de las historias del sprint y se cerraron las issues #4, #6, #7, #12, #13, #14 y #16. SAPO-005 se dividió expresamente: se cerró #5 por la matriz y middleware acreditados y se creó SAPO-033 (#57) para el contraste HTTP de una operación exclusiva real. No se amplió el alcance funcional. La revisión del recuento confirmó 15 historias cerradas de 33 (45,5 %). Se conserva la dedicación declarada de 18 h; no se modificaron los campos del tablero. [Cierre técnico Sprint 4](SPRINT_4_CLOSURE_REPORT.md).


**Confirmación de dedicación (01/01/2027):** la revisión y cierre realizados al final de la jornada están incluidos en las cinco horas declaradas retrospectivamente; se mantienen 9 h el 01/01 y 18 h acumuladas, sin añadir tiempo.

### Revisión previa a la entrega — 02/01/2027

Se verificó en Windows la copia local limpia y sincronizada con main (`66b9956`). La suite del backend dio 29/29 pruebas correctas. PostgreSQL 18.7 respondió mediante el rol `sapo_app` conectado a `sapo_db` (25 tablas, 191 columnas); las dos bases históricas permanecen con conexiones deshabilitadas. El servicio se inició para la demostración y los endpoints de salud de API y base de datos respondieron correctamente. La interfaz se sirvió con HTTP 200. Mediante consultas de solo lectura se confirmó la persona ficticia ID 3, la incidencia ID 6 en estado REGISTRADO y el vínculo activo TESTIGO ID 3. No se modificaron registros ni privilegios. Esta comprobación no equivale a repetir las pruebas integrales ni a una restauración de backup.

La revisión de las indicaciones docentes aclara la declaración de IA en cada cierre de sprint pertinente y la conveniencia de presentar primero el resultado funcional en el vídeo, con duración máxima de cinco minutos. Se actualiza el criterio documental, manteniendo el historial de los informes previos. La revisión posterior de la propuesta y los mínimos docentes dio lugar a la planificación actualizada del Sprint 5: se incorporaron tres historias nuevas, se reclasificó SAPO-009 y se amplió SAPO-017. No se imputan horas adicionales sin declaración del responsable.

El 02/01 se comprobaron en GitHub Projects los estados del Sprint 4, los campos de #41, #42, #52 y #53 y la asignación de las 16 historias del Sprint 5 y la tarea técnica #61. La planificación revisada estima 33,5 h y reserva 5,5 h de margen. No se modifica la dedicación declarada del Sprint 4.

La consulta de solo lectura ejecutada en pgAdmin sobre `sapo_db` como `postgres` el 02/01 confirmó 25 tablas y 191 columnas. Una segunda consulta de unión devolvió la persona ficticia ID 3, la incidencia ID 6 (`REGISTRADO`) y la vinculación activa `TESTIGO`. No se modificaron datos ni se añadió dedicación efectiva no declarada.

### Vídeo e informe de cierre — 02/01/2027

El [vídeo de cierre del Sprint 4](https://youtu.be/yLOob1_goa8) se grabó y publicó el 02/01. Se incorporó el enlace al informe PDF de cierre y a las referencias de GitHub. La entrega académica permanece pendiente de confirmación; no se añade tiempo al total declarado sin un registro de dedicación.

La entrega académica del Informe 04 se confirmó el 02/01/2027. Se conserva el cierre interno de 15/33 historias y 18 h de dedicación declarada, sin imputar dedicación adicional no comunicada. La evaluación docente sigue pendiente. La planificación del Sprint 5 queda registrada por separado, con 16 historias y 33,5 h estimadas más 5,5 h de margen.
