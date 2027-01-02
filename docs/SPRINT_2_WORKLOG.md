# Registro de trabajo — Sprint 2

**Proyecto:** S.A.P.O. — Sistema Avanzado Policial Operativo  
**Asignatura:** Proyecto de Ingeniería de Software (47GIIN) — VIU  
**Periodo:** 01/12/2026–14/12/2026  
**Fecha de cierre:** 14/12/2026  
**Repositorio:** https://github.com/Zanguango/SAPO  
**Tablero:** https://github.com/users/Zanguango/projects/1  
**Vídeo de cierre:** https://youtu.be/IDmnbNqbtD4

Este registro recoge la ejecución de los elementos incluidos en la planificación aprobada del Sprint 2. Separa la historia de usuario SAPO-002 de la tarea técnica #51, vinculada a SAPO-003. Las tareas #54–#56 pertenecen a trabajo técnico complementario del Sprint 1 y no forman parte del esfuerzo del Sprint 2.

## 1. Planificación aprobada y alcance

La planificación del Sprint 2 se preparó el 28/11/2026 y fue aprobada por el profesor el 01/12/2026. El periodo aprobado fue del 01/12/2026 al 14/12/2026, con una estimación total de 14 horas.

| ID | Elemento | Tipo | Estimación | Estado al cierre |
|---|---|---|---:|---|
| SAPO-002 (#2) | Configurar conexión del backend con PostgreSQL | Historia de usuario | 8 h | Finalizado |
| Tarea técnica #51 | Recuperar/documentar y preparar carga idempotente de catálogos | Tarea técnica vinculada a SAPO-003 | 6 h | Finalizado |
| **Total** | **1 historia + 1 tarea técnica** |  | **14 h** | **Completado** |

La tarea #51 no es una historia adicional del Product Backlog y no modifica su total de 32 historias. El incremento de la iteración se limitó a la conexión técnica del backend y a la carga reproducible de dos catálogos. No incluyó CRUD funcional, autenticación/autorización de aplicación, interfaz web, proceso programado, informes ni estadística.

## 2. Trabajo realizado — SAPO-002 (#2)

**Historia:** Configurar conexión del backend con PostgreSQL.  
**Estimación aprobada:** 8 horas.  
**Resultado:** completada y cerrada el 04/12/2026.

### 02/12/2026 — Herramientas, inicialización de Node.js y Express

Se verificó la disponibilidad de Node.js v26.14.0 LTS, npm 11.21.3 y Git 2.56.1.windows.2 desde terminales de Windows. Se inicializó el proyecto backend en `backend/`, se incorporó Express 5.3.0, se definieron los scripts de ejecución `dev` y `start`, y se preparó la estructura mínima de la API.

Se implementaron el punto de entrada `src/index.js`, la configuración de Express en `src/app.js`, la ruta técnica `GET /api/health` y su controlador. La aplicación arrancó en modo desarrollo y el endpoint respondió HTTP 200 con estado `ok`.

**Evidencia:** [commit 1ffa215 — inicialización de la API](https://github.com/Zanguango/SAPO/commit/1ffa215b1907e7b1bdd25319d8cc78082865a9d7).  
**Detalle técnico:** [docs/ENVIRONMENT.md — apartado 4.2](ENVIRONMENT.md#42-inicialización-de-la-api-y-prueba-del-endpoint-de-estado--02122026).

### 03/12/2026 — Configuración externa y protección de secretos

Se incorporó `dotenv@18.0.10` y se centralizó la lectura y validación de la configuración en `backend/src/config/env.js`. Se creó el archivo local `.env` a partir de `.env.example`. Su exclusión del control de versiones se comprobó con `git check-ignore -v .env`; el archivo real no se incorporó al repositorio.

Se volvió a iniciar la API y se comprobó el endpoint HTTP de estado.

**Evidencia:** [commit 9ec60b4 — configuración externa](https://github.com/Zanguango/SAPO/commit/9ec60b4d97b5ecd18cf4c43fbb79bb827f610707).  
**Detalle técnico:** [docs/ENVIRONMENT.md — apartado 4.3](ENVIRONMENT.md#43-configuración-de-variables-de-entorno--03122026).

### 04/12/2026 — Rol PostgreSQL de aplicación y privilegios mínimos

Se creó el rol `sapo_app` para separar la conexión de la API de la cuenta administrativa. Se verificó que puede iniciar sesión, pero no dispone de privilegios administrativos (`SUPERUSER`, `CREATEDB`, `CREATEROLE`, `REPLICATION`, `BYPASSRLS` e `INHERIT` desactivados). Se otorgaron `CONNECT` sobre `sapo_db` y `USAGE` sobre el esquema `public`; no se concedieron permisos de administración del esquema ni privilegios sobre tablas o secuencias en esta fase.

Una conexión independiente desde pgAdmin confirmó la identidad de sesión en `sapo_db`, usuario `sapo_app`, esquema `public` y PostgreSQL 18.7. La contraseña se configuró localmente y no se incorporó a la documentación ni al repositorio.

**Detalle técnico:** [docs/ENVIRONMENT.md — apartado 4.4](ENVIRONMENT.md#44-rol-de-aplicación-postgresql-y-conexión-independiente--04122026).

### 04/12/2026 — Pool PostgreSQL e integración desde Node.js

Se incorporó `pg@8.23.1` y se configuró un pool compartido en `backend/src/config/database.js`, con máximo de cinco conexiones, tiempo de inactividad de 30.000 ms y tiempo máximo de conexión de 5.000 ms. El servicio `backend/src/services/database.service.js` ejecuta una consulta de identificación de la base, usuario, esquema y versión.

Se implementó el endpoint técnico `GET /api/health/database`. La conexión desde Node.js identificó `sapo_db`, `sapo_app`, `public` y PostgreSQL 18.7. El endpoint devolvió HTTP 200 con un estado genérico `connected`, sin exponer los datos internos de conexión.

**Evidencia:** [commit c51c53a — integración del pool PostgreSQL](https://github.com/Zanguango/SAPO/commit/c51c53a400832be5c9a592d0b277a40622130c0c).  
**Detalle técnico:** [docs/ENVIRONMENT.md — apartado 4.5](ENVIRONMENT.md#45-pool-postgresql-e-integración-desde-nodejs--04122026).

### 04/12/2026 — Prueba de pérdida de conexión, recuperación y cierre

Se configuró temporalmente un puerto PostgreSQL incorrecto (`DB_PORT=65432`). La API respondió HTTP 503 y el proceso registró únicamente el código `ECONNREFUSED`; la respuesta no reveló credenciales, consultas SQL ni trazas internas.

Para comprobar la recuperación, se retiró la variable temporal, se restauró la configuración local y se reinició la API. El endpoint volvió a responder HTTP 200 con estado `connected`. Se comprobó también el cierre ordenado del servidor HTTP y del pool mediante `SIGINT` y `pool.end()`.

La prueba acredita la recuperación tras restaurar la configuración y reiniciar la API; no demuestra reconexión automática dentro del mismo proceso.

**Detalle técnico:** [docs/ENVIRONMENT.md — apartado 4.6](ENVIRONMENT.md#46-pruebas-de-fallo-recuperación-y-cierre-del-pool--04122026).

### Resultado y límites de SAPO-002

Los criterios de aceptación de la issue #2 quedaron satisfechos y la historia se cerró el 04/12/2026. El backend dispone de los endpoints técnicos `GET /api/health` y `GET /api/health/database`, y de conexión PostgreSQL mediante el rol de aplicación.

Esta historia no implementa CRUD de personas, incidencias u organización; tampoco implementa login, permisos de aplicación, interfaz web ni reglas funcionales de negocio. La conexión técnica no debe presentarse como una aplicación funcional completa.

**Issue:** [SAPO-002 (#2)](https://github.com/Zanguango/SAPO/issues/2).

## 3. Trabajo realizado — tarea técnica #51

**Tarea:** Recuperar y documentar la carga inicial de catálogos.  
**Vinculación:** SAPO-003 (#3).  
**Estimación aprobada:** 6 horas.  
**Resultado:** completada y cerrada el 14/12/2026.

### 13/12/2026 — Inspección y procedencia de los datos

Se exportaron de la base activa `sapo_db` los valores ficticios existentes de `ORGANIZACION` y `TIPO_INCIDENTE`. La revisión del Query History disponible en pgAdmin y de los scripts del repositorio no permitió recuperar la sentencia ni el procedimiento histórico que originó esos registros.

La carga añadida es, por tanto, una reproducción equivalente basada en los valores observados, no el mecanismo original de inserción. Esta limitación se documentó expresamente. La base activa `sapo_db` y la histórica `sapo_db_original_20261128` no se utilizaron como destino de la carga ni del diagnóstico.

### 14/12/2026 — Implementación de la carga reproducible

Se incorporó `database/seeds/01_catalogos_base.sql`, que prepara una organización ficticia y siete tipos de incidente. El script:
- utiliza claves de negocio y no introduce manualmente identificadores `IDENTITY`;
- utiliza `ON CONFLICT DO NOTHING` y no ejecuta operaciones `UPDATE` ni `DELETE`;
- comprueba los valores esperados y los recuentos;
- valida las claves foráneas que referencian ambos catálogos;
- ejecuta la operación dentro de una transacción;
- incluye una guarda para permitir la ejecución únicamente en las bases aisladas `sapo_db_seeds_prueba` y `sapo_db_seeds_vacia`.

Se incorporó además `database/diagnostics/VERIFICAR_SEEDS_CATALOGOS.sql`, una consulta de solo lectura con diez comprobaciones y un detalle de las claves foráneas. El diagnóstico también comprueba que la base actual sea una de las dos copias autorizadas.

**Evidencia:** [commit 64cc1ac — carga reproducible de catálogos](https://github.com/Zanguango/SAPO/commit/64cc1acba6f88ffd7b360a2c9cf56fcffa483172).  
**Archivos:** [script de carga](../database/seeds/01_catalogos_base.sql) · [diagnóstico de solo lectura](../database/diagnostics/VERIFICAR_SEEDS_CATALOGOS.sql).

### Pruebas sobre copias aisladas

Se realizaron dos escenarios, sin utilizar como destino las bases activas o históricas:

| Base de ensayo | Estado inicial | Ejecuciones de la carga | Diagnóstico |
|---|---|---:|---:|
| `sapo_db_seeds_prueba` | Restauración completa con datos de catálogo | 2 | 10/10 correctas |
| `sapo_db_seeds_vacia` | Restauración de esquema sin las filas de catálogo | 2 | 10/10 correctas |

En la copia restaurada con datos, las dos ejecuciones finalizaron con `COMMIT`, conservando una organización y siete tipos de incidente sin duplicados. En la copia restaurada solo con estructura, la primera ejecución insertó los registros de referencia y la segunda no generó duplicados ni alteró los valores.

En ambas bases se verificaron cero duplicados de organización, cero duplicados normalizados de tipos de incidente, la restricción única de organización, el índice único funcional de tipos de incidente y cinco de cinco claves foráneas validadas.

**Informe de validación:** [docs/SEEDS_CATALOGOS_VALIDATION.md](SEEDS_CATALOGOS_VALIDATION.md).

### Resultado y límites de #51

La tarea técnica #51 se cerró el 14/12/2026. La carga es reproducible e idempotente para los dos escenarios de restauración ensayados. La procedencia histórica original de las inserciones no pudo recuperarse y queda registrada como limitación.

La prueba no acredita que estén implementados los CRUD ni otras funcionalidades de negocio. El script de carga y su diagnóstico deben ejecutarse exclusivamente sobre las dos bases aisladas indicadas.

**Issue:** [Tarea técnica #51](https://github.com/Zanguango/SAPO/issues/51).

## 4. Esfuerzo estimado y aproximación retrospectiva

No se llevó un registro horario contemporáneo durante la ejecución. Se registra una aproximación retrospectiva, ligeramente inferior a las estimaciones aprobadas, según la estimación indicada por Ignacio. No se presenta como medición cronometrada ni se distribuye retrospectivamente entre tareas técnicas individuales.

| Elemento | Estimación aprobada | Aproximación retrospectiva | Diferencia |
|---|---:|---:|---:|
| SAPO-002 (#2) | 8 h | 7 h | −1 h |
| Tarea técnica #51 | 6 h | 5 h | −1 h |
| **Total** | **14 h** | **12 h** | **−2 h** |

La aproximación debe interpretarse con esa limitación metodológica.

## 5. Definition of Done y validación del incremento

### SAPO-002

La finalización se verificó mediante:
- versiones de Node.js, npm y Git registradas;
- ejecución reproducible de la API y respuesta HTTP 200 del endpoint de estado;
- exclusión de `.env` comprobada con `git check-ignore`;
- privilegios mínimos del rol `sapo_app` comprobados;
- consulta real ejecutada desde Node.js contra `sapo_db`;
- respuesta HTTP 200 en conexión correcta y HTTP 503 ante la conexión fallida;
- recuperación tras restaurar configuración y reiniciar el proceso, y cierre ordenado del pool;
- commits y documentación técnica enlazados en la issue.

### Tarea técnica #51

La finalización se verificó mediante:
- carga SQL versionada y protegida por preflight de base de datos;
- diagnóstico SQL de solo lectura;
- repetición de la carga en dos copias aisladas;
- diez comprobaciones correctas de diez en cada copia;
- cinco de cinco claves foráneas validadas y ausencia de duplicados;
- documentación de la procedencia no recuperada y de los límites de la prueba;
- issue cerrada con evidencias enlazadas.

Ambos elementos aparecen cerrados en GitHub. La validación corresponde a los criterios específicos de esta iteración y no implica que los módulos funcionales excluidos del Sprint 2 estén implementados.

## 6. Problemas, limitaciones y decisiones

| Aspecto | Situación | Tratamiento / impacto |
|---|---|---|
| Procedencia histórica de catálogos | No se recuperó la sentencia o procedimiento original. | Se documentó la limitación y se preparó una reproducción equivalente a partir de los valores ficticios exportados. |
| Riesgo sobre datos locales | La carga podría alterar registros si se ejecutara sobre la base incorrecta. | El seed y el diagnóstico incluyen preflight que restringe su ejecución a dos bases aisladas. |
| Recuperación de conexión | La prueba de fallo no fue una reconexión automática en caliente. | Se documentó exactamente la recuperación comprobada: restaurar configuración y reiniciar la API. |
| Registro horario | No hubo registro contemporáneo de tiempos. | Se consignan estimaciones retrospectivas de 7 h y 5 h, sin afirmar precisión cronometrada. |
| PowerShell durante la preparación del vídeo | PowerShell bloqueó la ejecución de `npm.ps1` por la política de ejecución de scripts. | Se utilizó `npm.cmd` para consultar la versión y ejecutar el backend, sin modificar la política de seguridad de Windows. La incidencia no impidió grabar el vídeo. La solución queda documentada en `docs/ENVIRONMENT.md`, apartado 9. |
| Alcance funcional | CRUD, login, permisos de aplicación, frontend, scheduler e informes siguen pendientes. | Se mantienen fuera del incremento del Sprint 2 y dentro de la hoja de ruta de sprints posteriores cuando corresponda. |

## 7. Estado de cierre y avance global

La planificación del Sprint 2 incluyó una historia del Product Backlog y una tarea técnica. Las dos están cerradas: SAPO-002 (#2) y #51. La tarea técnica no se cuenta como historia completada del Product Backlog.

A 14/12/2026 hay cinco historias completadas de las 32 del Product Backlog: SAPO-001, SAPO-002, SAPO-003, SAPO-028 y SAPO-030.

\[
\text{Avance por recuento} = \frac{5}{32}\times 100 = 15,6\%
\]

Este porcentaje es un indicador simple por recuento, sin ponderación por horas o complejidad. No representa un 15,6 % de funcionalidades implementadas ni sustituye la evaluación del incremento funcional.

## 8. Vídeo de cierre

**Vídeo facilitado por el responsable:** [Cierre del Sprint 2 — S.A.P.O.](https://youtu.be/IDmnbNqbtD4).

El vídeo se grabó siguiendo el guion de cierre, que organiza una parte técnica y otra funcional y fija una duración objetivo de 4 minutos y 50 segundos para respetar el máximo de cinco minutos indicado por la asignatura. Se incorpora el enlace facilitado por el responsable; la duración efectiva no se ha medido independientemente en este registro.

## 9. Documentación y evidencias relacionadas

- [Planificación aprobada del Sprint 2](SPRINT_2_PLAN.md).
- [Informe de cierre del Sprint 2](SPRINT_2_CLOSURE_REPORT.md).
- [Checklist de entregables mínimos por sprint](SPRINT_DELIVERABLES_CHECKLIST.md).
- [Issue SAPO-002 (#2)](https://github.com/Zanguango/SAPO/issues/2).
- [Tarea técnica #51](https://github.com/Zanguango/SAPO/issues/51).
- [Entorno de desarrollo y conexión PostgreSQL](ENVIRONMENT.md), incluida la nota operativa de PowerShell.
- [Informe de validación de catálogos](SEEDS_CATALOGOS_VALIDATION.md).
- [Diseño de la base de datos](DATABASE_DESIGN.md).
- [Vídeo de cierre del Sprint 2](https://youtu.be/IDmnbNqbtD4).

---

**Límite del prototipo:** S.A.P.O. es un prototipo académico de un escenario simulado; utiliza exclusivamente datos ficticios, no se conecta a sistemas policiales, judiciales ni administrativos reales y no se despliega en producción.
