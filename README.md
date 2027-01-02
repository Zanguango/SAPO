# S.A.P.O. — Sistema Avanzado Policial Operativo

Prototipo académico desarrollado para la asignatura **Proyecto de Ingeniería de Software (47GIIN), VIU**. El sistema permite gestionar un escenario simulado de registro y consulta de incidencias relacionadas con personas. El proyecto utiliza exclusivamente datos ficticios y no contempla integración con sistemas policiales, judiciales o administrativos reales ni despliegue en producción.

## Estado del proyecto a 02/01/2027

El Sprint 4 comprende el periodo del 20/12/2026 al 02/01/2027. Su objetivo es desarrollar un primer recorrido funcional, desde la autenticación hasta la consulta de una incidencia y sus personas vinculadas.

| Historia | Implementación y comprobación |
|---|---|
| SAPO-004 (#4) | Autenticación Bearer, login, consulta de identidad, caducidad y revocación. Historia cerrada internamente tras la validación local. |
| SAPO-005 (#5) | Matriz de permisos y comprobaciones en servidor acreditadas; cerrada la parte implementada. Permanece SAPO-033 (#57) como prueba HTTP diferenciada pendiente. |
| SAPO-006/007 (#6 y #7) | Alta, listado y consulta de personas. Persistencia, validaciones y duplicados comprobados en Windows. |
| SAPO-012 (#12) | Alta de incidencias y catálogos, estado inicial REGISTRADO. Backend y concesión de privilegios verificados en Windows. |
| SAPO-013/014/016 (#13, #14 y #16) | Asociación y archivo lógico, listado, búsqueda y ficha integrada. Implementación en main, concesión verificada en sapo_db y 25/25 comprobaciones locales del circuito. Archivo lógico positivo probado en aislamiento. |
| Interfaz web (T2) | Login, panel principal, formularios y consultas de personas e incidencias. Interfaz conectada a la API, probada en Chromium aislado y consulta visual de ficha y persona vinculada en Chrome local. |

La base de desarrollo es `sapo_db`; las dos bases anteriores se conservan separadas, con las conexiones deshabilitadas. Tras la copia de seguridad y la concesión controlada de permisos de vinculación, se comprobó el circuito local (commit `bb9048d`). La versión de código `11f3bb8` superó las 29 pruebas del backend. La interfaz permitió consultar la ficha de incidencia y acceder a la persona vinculada. El archivo lógico se verificó en el entorno aislado; en la base activa se conserva el vínculo ficticio TESTIGO para la demostración. La prueba de autorización diferenciada queda pendiente en SAPO-033 (#57).

| Comprobaciones | Entorno | Resultado |
|---|---|---:|
| Backend: pruebas unitarias | Windows, versión inicial | 25/25 |
| Backend: pruebas de regresión y validación adicional | Windows y copia aislada | 29/29 |
| PERSONA: integración y SQL | PostgreSQL 18.7 aislado | 27/27 |
| Alta de INCIDENCIA: integración y SQL | PostgreSQL 18.7 aislado | 40/40 |
| Circuito integrado, incluida interfaz | PostgreSQL 18.7 aislado y Chromium | 56/56 |
| PERSONA: HTTP local | Windows, sapo_db | 16/16 |
| Alta de INCIDENCIA: HTTP/SQL local | Windows, sapo_db | 17/17 |
| Circuito integrado: HTTP/SQL e interfaz servida | Windows, sapo_db | 25/25 |

Los resultados corresponden a baterías distintas, detalladas en el [registro técnico de Sprint 4](docs/SPRINT_4_TECHNICAL_LOG.md). El cierre interno se recoge en el informe técnico y la evaluación docente permanece pendiente. La planificación del Sprint 4 es de 16 h y la dedicación declarada a 01/01 asciende a 18 h. El seguimiento está documentado en el [worklog](docs/SPRINT_4_WORKLOG.md).

Al finalizar el Sprint 4 se contabilizaron **15 de 33 historias cerradas (45,5 %)**. Se cerraron siete historias completas y la parte acreditada de SAPO-005; la parte pendiente se registra como SAPO-033, sin ampliar el alcance. El indicador no pondera complejidad ni esfuerzo; las tareas técnicas y las issues duplicadas archivadas no se incluyen. Al cierre anterior era 7/32 (21,9 %). La revisión de alcance del Sprint 5 incorpora tres historias nuevas: el punto de partida revisado es 15/36 (41,7 %).

## Alcance del incremento práctico

El incremento académico, aproximadamente el 20 % del producto, comprende autenticación y permisos parametrizables, el circuito de personas e incidencias, CRUD básicos de personas, incidencias y tipos de incidente, CRUD de organización con logotipo configurable, seguimiento automático sin duplicados, dos reportes, una estadística, auditoría mínima y pruebas, incluida copia y restauración en un entorno aislado.

La edición y archivo de personas, las transiciones y archivo de incidencias, la gestión de tipos de incidente y organización, los permisos parametrizables, los avisos, las salidas y la validación final siguen pendientes. Estas funcionalidades pertenecen al incremento y no se confunden con las historias clasificadas como Futuro. La definición completa y la distribución por iteraciones se recogen en la [línea base](docs/PROJECT_BASELINE.md) y el [Product Backlog](docs/PRODUCT_BACKLOG.md).

## Tecnologías y estructura

- **Backend:** JavaScript, Node.js y Express. API REST, controladores, middleware, validadores, repositorios y servicios.
- **Frontend:** HTML, CSS y JavaScript, servido desde Express en el mismo origen. La interfaz consume la API y mantiene el token Bearer en memoria, sin acceso directo a PostgreSQL.
- **Base de datos:** PostgreSQL 18.7. La base activa `sapo_db` procede de la copia normalizada adoptada el 20/12/2026. El esquema canónico contiene 25 tablas y 191 columnas.
- **Pruebas:** `backend/test` contiene las unitarias; `tests/integration` las tres suites HTTP/SQL aisladas. `database/tests` contiene las pruebas de integridad y migración.
- **Documentación:** `docs` conserva la línea base, los diseños, las planificaciones y las evidencias del desarrollo.

La [arquitectura](docs/ARCHITECTURE.md), la [estructura del proyecto](docs/PROJECT_STRUCTURE.md) y el [entorno de desarrollo](docs/ENVIRONMENT.md) describen las responsabilidades de los componentes y los requisitos de ejecución. La configuración privada se conserva en `backend/.env`, excluido de Git; el repositorio contiene una plantilla sin credenciales.

## Desarrollo y seguimiento

| Iteración | Planificación | Registro de trabajo | Cierre / vídeo |
|---|---|---|---|
| Sprint 1 · 19–30/11/2026 | [Plan](docs/SPRINT_1_PLAN.md) | [Registro](docs/SPRINT_1_WORKLOG.md) | [Informe](docs/SPRINT_1_CLOSURE_REPORT.md) · [Vídeo](https://youtu.be/2A_PbxtvO3E) |
| Sprint 2 · 01–14/12/2026 | [Plan](docs/SPRINT_2_PLAN.md) | [Registro](docs/SPRINT_2_WORKLOG.md) | [Informe](docs/SPRINT_2_CLOSURE_REPORT.md) · [Vídeo](https://youtu.be/IDmnbNqbtD4) |
| Sprint 3 · 15–19/12/2026 | [Plan](docs/SPRINT_3_PLAN.md) | [Registro](docs/SPRINT_3_WORKLOG.md) | Informe 03 entregado · [Vídeo](https://youtu.be/4fx3AdXBrGM) |
| Sprint 4 · 20/12/2026–02/01/2027 | [Plan](docs/SPRINT_4_PLAN.md) | [Registro](docs/SPRINT_4_WORKLOG.md) · [Registro técnico](docs/SPRINT_4_TECHNICAL_LOG.md) | [Cierre técnico](docs/SPRINT_4_CLOSURE_REPORT.md) · [Vídeo](https://youtu.be/yLOob1_goa8) · Informe 04 entregado el 02/01/2027 |

El Sprint 1 y el Sprint 2 obtuvieron evaluación satisfactoria de sus avances. El Sprint 3 cerró internamente las historias de normalización e interfaces y se entregó el 19/12/2026; no consta una aceptación docente específica de su adelanto. La planificación del Sprint 4 se comunicó en el Informe 03 y se sincronizó con el tablero; sigue pendiente de aprobación docente.

El calendario contempla la revisión anticipada recomendada por el profesor el 14/01/2027 y la primera convocatoria oficial el 03/02/2027. La [hoja de ruta](docs/ROADMAP_SPRINTS_3_5.md) y el [tablero de GitHub Projects](https://github.com/users/Zanguango/projects/1) recogen el seguimiento de las iteraciones. La [lista de entregables por sprint](docs/SPRINT_DELIVERABLES_CHECKLIST.md) establece los requisitos de planificación, validación e informe.

## Documentación de diseño y pruebas

### Arquitectura, datos y migraciones

- [Diseño de la base de datos](docs/DATABASE_DESIGN.md), referencia documental del modelo.
- [Esquema SQL canónico](database/schema/SAPO_SCHEMA.sql) y [matriz de normalización 1FN–3FN](docs/NORMALIZATION_MATRIX.md).
- [Ensayo de migración incremental](docs/MIGRACION_CONTROLADA_SAPO_DB.md) y [normalización JSONB en copia restaurada](docs/MIGRACION_NORMALIZACION_JSONB_COPIA.md).
- [Solicitud de cambio de auditoría](docs/CHANGE_REQUEST_20261218_JSONB_AUDITORIA.md) y [migración versionada](database/migrations/20261218_normalizar_jsonb_auditoria.sql).
- [Datos iniciales ficticios](database/seeds/README.md), [validación de catálogos](docs/SEEDS_CATALOGOS_VALIDATION.md) y [diagnóstico de carga](database/diagnostics/VERIFICAR_SEEDS_CATALOGOS.sql).
- [Pruebas SQL](database/tests/README.md), [diagnóstico de esquema](database/diagnostics/AUDITAR_ESQUEMA_LOCAL_SOLO_LECTURA.sql) y [verificación de copias restauradas](database/diagnostics/VERIFICAR_COPIA_RESTAURADA_SAPO_SOLO_LECTURA.sql).

### Interfaces y contratos de API

- [Inventario de pantallas](docs/UI_SCREEN_INVENTORY.md): 28 vistas, 14 modeladas (50 %).
- [Flujos, roles, campos y validaciones](docs/UI_FLOWS_AND_FIELDS.md), [wireframes](docs/UI_WIREFRAMES.md) y [diseño de reportes y estadística](docs/UI_REPORT_OUTPUTS.md).
- [Autenticación](docs/AUTHENTICATION_DESIGN_SPRINT4.md) y [autorización](docs/AUTHORIZATION_DESIGN_SPRINT4.md).
- [API de personas](docs/PERSON_API_DESIGN_SPRINT4.md), [alta de incidencias](docs/INCIDENT_API_DESIGN_SPRINT4.md) y [vinculación, consulta e interfaz](docs/INCIDENT_LINK_QUERY_DESIGN_SPRINT4.md).
- [Seguridad y privacidad](docs/SECURITY_CHECKLIST.md).

El repositorio conserva los artefactos de diseño anteriores a la implementación, los registros técnicos y las evidencias verificables. Los secretos y los materiales privados de preparación de las entregas quedan fuera del árbol de trabajo versionado.


### Continuidad: Sprint 5

[Planificación Sprint 5](docs/SPRINT_5_PLAN.md): 16 historias y seis subtareas técnicas (issue #61), 33,5 h estimadas y 5,5 h de margen. El periodo 03–16/01 se mantiene, con revisión anticipada el 14/01. La asignación en el tablero se verificó el 02/01; aprobación docente pendiente.
