# Informe de avance y cierre — Iteración 2 (Sprint 2)

**Informe:** 02  
**Proyecto:** S.A.P.O. — Sistema Avanzado Policial Operativo  
**Asignatura:** Proyecto de Ingeniería de Software (47GIIN) — VIU  
**Responsable:** Ignacio Teruel Cuartero  
**Iteración:** 2 — Sprint 2  
**Periodo aprobado:** 01/12/2026–14/12/2026  
**Fecha de presentación:** 14/12/2026  
**Repositorio:** https://github.com/Zanguango/SAPO  
**Herramienta de seguimiento:** https://github.com/users/Zanguango/projects/1  
**Vídeo de cierre:** https://youtu.be/IDmnbNqbtD4

> Este archivo es el resumen Markdown de trazabilidad. La entrega académica es el PDF de cierre, que incluye en el mismo documento la planificación propuesta de Sprint 3, comenzando en una página nueva. El PDF se entrega en el campus virtual; el registro detallado de ejecución está en [SPRINT_2_WORKLOG.md](SPRINT_2_WORKLOG.md).

## 1. Resumen y avance respecto al informe anterior

En el Informe 01 estaban cerradas cuatro historias del Product Backlog: SAPO-001, SAPO-003, SAPO-028 y SAPO-030. Durante el Sprint 2 se cerró además SAPO-002 (#2), por lo que a 14/12/2026 figuran cinco historias completadas de las 32 del Product Backlog: 15,6 % por recuento simple. La tarea técnica #51 también se completó, pero no se cuenta como una HU ni como una historia adicional.

El Sprint 2 cumplió sus dos elementos comprometidos: conexión técnica del backend con PostgreSQL (SAPO-002) y carga inicial reproducible de ORGANIZACION y TIPO_INCIDENTE (#51).

## 2. Avances logrados

### 2.1. SAPO-002 (#2) — Conexión del backend con PostgreSQL

Se inicializó Node.js/Express, se centralizó la configuración mediante dotenv, se verificó la exclusión de `.env`, se creó el rol `sapo_app` con privilegios mínimos y se implementó un pool PostgreSQL mediante `pg`. La conexión real identificó `sapo_db`, `sapo_app`, `public` y PostgreSQL 18.7. Los endpoints técnicos `GET /api/health` y `GET /api/health/database` respondieron correctamente cuando el servicio estaba disponible.

La prueba con `DB_PORT=65432` devolvió HTTP 503 y registró `ECONNREFUSED`; tras restaurar la configuración y reiniciar la API, la conexión volvió a HTTP 200. No se afirma reconexión automática dentro del mismo proceso.

**Evidencias:** [issue #2](https://github.com/Zanguango/SAPO/issues/2) · [entorno y pruebas](ENVIRONMENT.md) · [commit de integración PostgreSQL](https://github.com/Zanguango/SAPO/commit/c51c53a400832be5c9a592d0b277a40622130c0c).

### 2.2. Tarea técnica #51 — Carga reproducible de catálogos

Se incorporó `database/seeds/01_catalogos_base.sql`, el diagnóstico de solo lectura y su documentación de validación. La procedencia histórica original no se recuperó; se preparó una reproducción equivalente desde valores ficticios observados y se dejó constancia de esa limitación.

La carga se ejecutó dos veces en `sapo_db_seeds_prueba` y dos veces en `sapo_db_seeds_vacia`. Ambas bases obtuvieron 10/10 comprobaciones correctas, cero duplicados y cinco de cinco claves foráneas validadas. Las bases activa e histórica no se usaron como destino.

**Evidencias:** [issue #51](https://github.com/Zanguango/SAPO/issues/51) · [script de carga](../database/seeds/01_catalogos_base.sql) · [diagnóstico](../database/diagnostics/VERIFICAR_SEEDS_CATALOGOS.sql) · [informe de validación](SEEDS_CATALOGOS_VALIDATION.md) · [commit de la carga](https://github.com/Zanguango/SAPO/commit/64cc1acba6f88ffd7b360a2c9cf56fcffa483172).

## 3. Esfuerzo

No se llevó registro horario contemporáneo. Se consigna una aproximación retrospectiva solicitada por el responsable; no es una medición cronometrada.

| Elemento | Estimación aprobada | Aproximación retrospectiva |
|---|---:|---:|
| SAPO-002 (#2) | 8 h | 7 h |
| Tarea técnica #51 | 6 h | 5 h |
| **Total** | **14 h** | **12 h** |

## 4. Problemas e impacto

- **Procedencia histórica de catálogos:** no se recuperó el procedimiento original. Se mitigó con una reproducción equivalente, versionada y probada en copias aisladas; no impidió completar la tarea.
- **Recuperación ante fallo de conexión:** se probó tras restaurar la configuración y reiniciar la API, no mediante reconexión en caliente.
- **Registro horario:** no hubo registro contemporáneo; las horas del informe son aproximaciones retrospectivas.
- **PowerShell durante la preparación del vídeo:** la política de ejecución bloqueó el wrapper `npm.ps1`. Se utilizó `npm.cmd` sin modificar la política de seguridad del sistema; la demostración pudo realizarse.
- **Alcance funcional:** CRUD, login/permisos funcionales e interfaz web no formaban parte del Sprint 2 y continúan pendientes.

## 5. Validación del incremento y DoD

La DoD de SAPO-002 se verificó mediante las respuestas HTTP 200/503, identificación de conexión, privilegios mínimos, exclusión de secretos, recuperación tras reinicio y cierre ordenado del pool. La DoD de #51 se verificó con dos escenarios aislados, dos ejecuciones en cada base, diagnósticos 10/10, cero duplicados y cinco claves foráneas validadas.

## 6. Artefactos de diseño

No se generaron nuevos diagramas UML, wireframes ni modelos de diseño durante el Sprint 2. Su alcance fue técnico: conexión, configuración, scripts de carga y validación. Se reutilizó el diseño de datos preexistente como referencia, sin atribuir su creación a esta iteración. Los scripts y el informe de validación son artefactos técnicos de implementación/verificación, no nuevos artefactos de diseño.

## 7. Avance global

Cinco de 32 historias del Product Backlog están completadas: `5 / 32 × 100 = 15,6 %`. Es un indicador simple por recuento, sin ponderación por horas o complejidad; no equivale al porcentaje de código o funcionalidades implementadas. La tarea técnica #51 y las tareas #54–#56 no forman parte del numerador.

## 8. Siguiente iteración

La planificación propuesta del Sprint 3 (15–28/12/2026; informe previsto 29/12/2026; 16 h) compromete provisionalmente:

- SAPO-031 (#52), 8 h: justificación formal de normalización 1FN–3FN para las 24 relaciones, con análisis de JSONB.
- SAPO-032 (#53), 8 h: inventario y modelado de al menos el 50 % de las interfaces, y diseño de las salidas de dos informes y una estadística.

La propuesta está pendiente de aprobación docente. El detalle se encuentra en [SPRINT_3_PLAN.md](SPRINT_3_PLAN.md); el calendario completo está en [ROADMAP_SPRINTS_3_5.md](ROADMAP_SPRINTS_3_5.md).

## 9. Documentos y evidencias

- [Planificación aprobada de Sprint 2](SPRINT_2_PLAN.md).
- [Registro de trabajo de Sprint 2](SPRINT_2_WORKLOG.md).
- [Entorno de desarrollo](ENVIRONMENT.md).
- [Validación de catálogos](SEEDS_CATALOGOS_VALIDATION.md).
- [Planificación propuesta de Sprint 3](SPRINT_3_PLAN.md).
- [Checklist de entregables por sprint](SPRINT_DELIVERABLES_CHECKLIST.md).
- [Vídeo de cierre del Sprint 2](https://youtu.be/IDmnbNqbtD4).

**PDF de entrega:** informe de avance y cierre Sprint 2 con planificación propuesta del Sprint 3, preparado en el formato de Trabajo Práctico VIU y con la planificación en página nueva.

## 10. Actualización posterior de la planificación del Sprint 3 — 16–18/12/2026

Esta nota complementa el estado de la siguiente iteración que constaba en el informe presentado el 14/12/2026; no modifica retrospectivamente su contenido ni la evidencia de la entrega.

- El artefacto «Cierre de Sprint 2 + planificación de Sprint 3» recibió evaluación **APROBADO** el 16/12/2026. La planificación original de Sprint 3 era de 16 h: SAPO-031 (8 h) y SAPO-032 (8 h).
- El 18/12/2026 se incorporó T6 a SAPO-031 para la migración versionada de normalización JSONB, fixtures y pruebas, y se reestimó el sprint a 18 h (SAPO-031 10 h; SAPO-032 8 h). El cambio fue aprobado internamente y documentado en la solicitud de cambio. No consta aprobación docente específica del incremento de 2 h.
- El resultado de #52 y #53 se documenta en el worklog del Sprint 3; ambas issues se cerraron internamente el 18/12/2026 con evidencias. La evaluación docente del incremento se mantiene pendiente del cierre del Sprint 3.

Véanse [la planificación actualizada del Sprint 3](SPRINT_3_PLAN.md), [el worklog](SPRINT_3_WORKLOG.md) y [la solicitud de cambio JSONB](CHANGE_REQUEST_20261218_JSONB_AUDITORIA.md).
