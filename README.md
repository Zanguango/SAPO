# S.A.P.O. — Sistema Avanzado Policial Operativo

Prototipo académico de la asignatura **Proyecto de Ingeniería de Software (47GIIN), VIU**.

S.A.P.O. modela un escenario simulado de registro y consulta de incidencias asociadas a personas ficticias. Utiliza exclusivamente datos ficticios y no se conecta con sistemas policiales, judiciales ni administrativos reales. No es un producto de producción.

## Documentación y seguimiento

- [Línea base y decisiones del proyecto](docs/PROJECT_BASELINE.md)
- [Product Backlog](docs/PRODUCT_BACKLOG.md)
- [Planificación Sprint 1](docs/SPRINT_1_PLAN.md)
- [Registro de trabajo Sprint 1](docs/SPRINT_1_WORKLOG.md)
- [Informe de cierre Sprint 1](docs/SPRINT_1_CLOSURE_REPORT.md)
- [Planificación Sprint 2 aprobada](docs/SPRINT_2_PLAN.md)
- [Registro de trabajo Sprint 2](docs/SPRINT_2_WORKLOG.md)
- [Informe de cierre Sprint 2](docs/SPRINT_2_CLOSURE_REPORT.md)
- [Checklist de entregables mínimos por sprint](docs/SPRINT_DELIVERABLES_CHECKLIST.md)
- [Planificación propuesta Sprint 3](docs/SPRINT_3_PLAN.md)
- [Inventario de pantallas y cobertura del 50 %](docs/UI_SCREEN_INVENTORY.md)
- [Flujos, roles, campos y validaciones de interfaces](docs/UI_FLOWS_AND_FIELDS.md)
- [Wireframes de baja fidelidad de las 14 vistas](docs/UI_WIREFRAMES.md)
- [Diseño de salidas de reportes y estadística](docs/UI_REPORT_OUTPUTS.md)
- [Registro diario Sprint 3](docs/SPRINT_3_WORKLOG.md)
- [Planificación Sprint 4](docs/SPRINT_4_PLAN.md)
- [Registro diario Sprint 4](docs/SPRINT_4_WORKLOG.md)
- [Registro técnico Sprint 4](docs/SPRINT_4_TECHNICAL_LOG.md)
- [Diseño de autenticación Sprint 4](docs/AUTHENTICATION_DESIGN_SPRINT4.md)
- [Diseño de autorización Sprint 4](docs/AUTHORIZATION_DESIGN_SPRINT4.md)
- [Diseño de API de personas Sprint 4](docs/PERSON_API_DESIGN_SPRINT4.md)
- [Diseño de API de alta de incidencias Sprint 4](docs/INCIDENT_API_DESIGN_SPRINT4.md)
- [Diseño de vinculación, consulta e interfaz Sprint 4](docs/INCIDENT_LINK_QUERY_DESIGN_SPRINT4.md)
- [Calendario y hoja de ruta Sprints 3–5](docs/ROADMAP_SPRINTS_3_5.md)
- [Vídeo de cierre Sprint 1](https://youtu.be/2A_PbxtvO3E)
- [Vídeo de cierre Sprint 2](https://youtu.be/IDmnbNqbtD4)
- [Arquitectura de la solución](docs/ARCHITECTURE.md)
- [Estructura del proyecto](docs/PROJECT_STRUCTURE.md)
- [Entorno de desarrollo](docs/ENVIRONMENT.md)
- [Estrategia y scripts de datos iniciales ficticios](database/seeds/README.md)
- [Informe de validación de ORGANIZACION y TIPO_INCIDENTE](docs/SEEDS_CATALOGOS_VALIDATION.md)
- [Diagnóstico de la carga inicial (solo lectura)](database/diagnostics/VERIFICAR_SEEDS_CATALOGOS.sql)
- [Diagnóstico de esquema local (solo lectura)](database/diagnostics/AUDITAR_ESQUEMA_LOCAL_SOLO_LECTURA.sql)
- [Verificación de copia restaurada (solo lectura)](database/diagnostics/VERIFICAR_COPIA_RESTAURADA_SAPO_SOLO_LECTURA.sql)
- [Informe técnico del ensayo de migración incremental](docs/MIGRACION_CONTROLADA_SAPO_DB.md)
- [Diseño de la base de datos — referencia documental única](docs/DATABASE_DESIGN.md)
- [Matriz de normalización 1FN–3FN (25 relaciones; AUDITORIA_CAMPO y tratamiento JSONB)](docs/NORMALIZATION_MATRIX.md)
- [Solicitud de cambio: normalización de auditoría](docs/CHANGE_REQUEST_20261218_JSONB_AUDITORIA.md)
- [Migración versionada de normalización JSONB](database/migrations/20261218_normalizar_jsonb_auditoria.sql)
- [Checklist de seguridad y privacidad](docs/SECURITY_CHECKLIST.md)
- [Tablero GitHub Projects](https://github.com/users/Zanguango/projects/1)

## Alcance del incremento práctico

El incremento académico, aproximadamente el 20 % del producto, incluye el circuito personas–incidencias, autenticación y permisos básicos, CRUD mínimo de datos generales de la organización, proceso automático de seguimiento sin duplicados, dos reportes, una estadística, auditoría mínima, pruebas y verificación básica de copia/restauración. Algunas funcionalidades se implementarán en sprints posteriores; eso no las convierte en alcance futuro fuera de la asignatura. La matriz completa está en [docs/PROJECT_BASELINE.md](docs/PROJECT_BASELINE.md).

## Tecnologías

- Backend: JavaScript, Node.js y Express (API REST).
- Frontend: HTML, CSS y JavaScript.
- Base de datos: PostgreSQL.
- Arquitectura: cliente-servidor por capas.

## Estructura del proyecto

- `backend/src`: configuración, controladores, middleware, repositorios, rutas y servicios. La autenticación y la API inicial de PERSONA están implementadas; el resto de los módulos de negocio sigue pendiente.
- `backend/test`: pruebas unitarias de autenticación, autorización y validación de personas e incidencias.
- `frontend`: recursos CSS y JavaScript previstos para la interfaz web; a 31/12/2026 las carpetas contienen únicamente `.gitkeep`.
- `database/schema`: contiene `SAPO_SCHEMA.sql`, esquema canónico validado desde una base PostgreSQL 18.7 vacía mediante GitHub Actions. La base activa `sapo_db` procede de una restauración a la que se aplicó y verificó la migración incremental versionada; el esquema canónico completo no se ejecutó directamente sobre la instancia histórica.
- `database/seeds`: scripts versionados para cargar ORGANIZACION y TIPO_INCIDENTE, con ejecución idempotente y validación en copias aisladas.
- `tests`: pruebas de integración HTTP aisladas de PERSONA e INCIDENTE; las unitarias están en `backend/test`.
- `docs`: backlog, planificación, registros de sprint y documentación técnica.

La existencia de una carpeta no acredita una funcionalidad. El estado implementado y las limitaciones vigentes se detallan en «Estado actual — 31/12/2026».

## Estado histórico (14/12/2026)

> Este apartado conserva la fotografía histórica del proyecto a 14/12/2026. Para el estado vigente, consultar «Estado actual — 31/12/2026» al final de este README y los registros específicos de Sprint 4.

Las historias SAPO-001, SAPO-003, SAPO-028 y SAPO-030 del Sprint 1 aparecen cerradas como `Done` en GitHub Projects. El informe de cierre del Sprint 1 y la planificación de Sprint 2 se presentaron el 29/11/2026 y fueron evaluados el 01/12/2026 con resultado **APROBADO**. El profesor consideró correctos los avances presentados en el documento y en el vídeo, y correcta la planificación de la siguiente iteración.

La estructura inicial y la documentación de arquitectura, modelo de datos, entorno, seguridad y línea base de alcance están versionadas. El ensayo de migración incremental se completó satisfactoriamente en una copia restaurada y verificada. El 28/11/2026 esa copia se activó como base de desarrollo `sapo_db`; la instancia histórica se conserva como `sapo_db_original_20261128`, con las conexiones deshabilitadas. La verificación posterior confirmó 24 tablas, 187 columnas, 31 claves foráneas, 71 índices, 50 CHECK, 48 triggers y 37 funciones propias, además de los recuentos de catálogos 1/7/3/4/5. La comparación no cubre todas las filas de negocio. El backend Node.js/Express dispone de un pool PostgreSQL `pg` conectado a `sapo_db` mediante `sapo_app`, configuración externa con `dotenv`, endpoint técnico de estado de conexión y tratamiento de errores con respuestas controladas. El archivo `.env` local está excluido de Git. La conexión técnica quedó verificada el 04/12/2026 y se integró mediante el commit [c51c53a](https://github.com/Zanguango/SAPO/commit/c51c53a400832be5c9a592d0b277a40622130c0c). La tarea técnica #51 se completó el 14/12/2026: se incorporó una carga idempotente de ORGANIZACION y TIPO_INCIDENTE, validada dos veces sobre una copia restaurada con datos y dos veces sobre otra copia restaurada solo con estructura. Los diagnósticos obtuvieron 10/10 comprobaciones correctas en ambas bases. Los CRUD, repositorios de entidades, autenticación/autorización funcional, frontend y resto de funcionalidades de negocio siguen pendientes. El Sprint 1 quedó aprobado tras la evaluación del 01/12/2026. El Sprint 2, con periodo 01–14/12/2026, quedó aprobado y se completó con SAPO-002 y la tarea técnica #51. El registro de ejecución está en [docs/SPRINT_2_WORKLOG.md](docs/SPRINT_2_WORKLOG.md) y el vídeo de cierre en https://youtu.be/IDmnbNqbtD4. El siguiente sprint aborda los entregables de diseño todavía pendientes antes de ampliar la implementación funcional.

El profesor ha recomendado preparar una versión completa del proyecto y del informe para revisión anticipada alrededor del 14/01/2027, con margen para incorporar mejoras antes de la primera convocatoria del 03/02/2027. La hoja de ruta actualizada está en [docs/ROADMAP_SPRINTS_3_5.md](docs/ROADMAP_SPRINTS_3_5.md).

**Referencia del modelo de datos:** `docs/DATABASE_DESIGN.md` es el único documento de diseño de la base de datos. El esquema SQL se preparó y ejecutó antes del Sprint 1. El repositorio conserva `database/schema/SAPO_SCHEMA.sql` como esquema canónico, validado desde una base vacía con PostgreSQL 18.7 y con su batería automatizada. La migración incremental hacia ese modelo se ensayó con éxito en una copia restaurada, posteriormente activada como `sapo_db`; la instancia original se conserva como `sapo_db_original_20261128`. La tarea técnica #51 dispone de una carga equivalente reproducible para ambos catálogos. El procedimiento histórico de alta no pudo recuperarse; esta limitación y los resultados de las pruebas están documentados en [docs/SEEDS_CATALOGOS_VALIDATION.md](docs/SEEDS_CATALOGOS_VALIDATION.md).


## Actualización del esquema canónico — 18/12/2026

El esquema canónico de GitHub se ha actualizado para incluir 25 tablas, 191 columnas, 32 claves foráneas, 53 restricciones CHECK y 49 triggers. Se ha añadido AUDITORIA_CAMPO para almacenar una fila por campo modificado, con valores JSONB escalares, y se ha retirado EJECUCION_PROCESO.resultado.

La migración versionada y las pruebas positivas/negativas están en `database/migrations` y `database/tests`. La validación automatizada de CI [#36](https://github.com/Zanguango/SAPO/actions/runs/50314667182) terminó correctamente, incluida la verificación exacta de los valores migrados y los escenarios de rechazo. El 18/12/2026 se completó también el ensayo local en la copia restaurada `sapo_db_jsonb_prueba_20261218`: diagnóstico previo sin violaciones, migración con `COMMIT`, auditoría estructural, batería de integridad y comparación de recuentos/catálogos superadas. Los resultados y la limitación relativa a la ausencia de registros locales de `AUDITORIA` se documentan en [docs/MIGRACION_NORMALIZACION_JSONB_COPIA.md](docs/MIGRACION_NORMALIZACION_JSONB_COPIA.md). **La base de desarrollo `sapo_db` no recibió este cambio y permanece en 24 tablas/187 columnas; la copia migrada no se ha renombrado ni promovido a base activa.** La instancia histórica `sapo_db_original_20261128` tampoco se modificó.

## Estado del proyecto — 18/12/2026

### Sprint 3

La planificación original de Sprint 3 (16 h: SAPO-031 8 h y SAPO-032 8 h) fue aprobada por el profesor el 16/12/2026. El 18/12 se incorporó T6 a SAPO-031 y se reestimó a 18 h (10 h + 8 h); el responsable aprobó internamente el cambio, pero no consta aprobación docente específica del incremento de 2 h.

- [SAPO-031 (#52)](https://github.com/Zanguango/SAPO/issues/52): cerrada internamente. Matriz de 25 relaciones/191 columnas, justificación de 1FN–3FN por relación, migración JSONB versionada, CI #36 y ensayo local en copia restaurada. [Matriz de normalización](docs/NORMALIZATION_MATRIX.md) · [Informe de ensayo local](docs/MIGRACION_NORMALIZACION_JSONB_COPIA.md).
- [SAPO-032 (#53)](https://github.com/Zanguango/SAPO/issues/53): cerrada internamente. 28 vistas inventariadas, 14 modeladas (50,0 %), flujos, 14 wireframes y salidas de dos informes y una estadística. [Inventario](docs/UI_SCREEN_INVENTORY.md) · [Wireframes](docs/UI_WIREFRAMES.md) · [Salidas](docs/UI_REPORT_OUTPUTS.md).

**Cierre del Sprint 3:** el Informe 03 y el vídeo se entregaron el 19/12/2026. El PDF final y el guion privado se conservaron fuera del repositorio. Vídeo: [cierre Sprint 3](https://youtu.be/4fx3AdXBrGM).

**Planificación de Sprint 4:** [SPRINT_4_PLAN.md](docs/SPRINT_4_PLAN.md), 16 h y ocho historias para implementar el primer flujo funcional de extremo a extremo; sincronizar el campo Sprint de GitHub Projects.

El cierre interno de ambas historias no equivale a calificación ni aprobación docente del incremento; la valoración está pendiente del cierre del Sprint 3.

### Avance del Product Backlog

A 18/12/2026 figuran cerradas 7 de las 32 historias oficiales del Product Backlog (21,9 % por recuento simple): las cinco reflejadas en el informe de Sprint 2 más SAPO-031 y SAPO-032. Es un indicador de historias cerradas, no un porcentaje de código, funcionalidad implementada ni esfuerzo; las tareas técnicas #51 y #54–#56 no se cuentan como historias.

### Estado funcional y bases de datos

El Sprint 3 se dedicó a diseño y normalización; no implementó CRUD ni nuevas funcionalidades de negocio. La API sigue limitada a endpoints técnicos de salud/conexión: autenticación/autorización funcional, repositorios y CRUD, frontend, proceso programado, reportes, estadística y auditoría mínima siguen pendientes de implementación y validación en las iteraciones posteriores.

El SQL canónico contiene 25 tablas/191 columnas; la base activa de desarrollo sapo_db conserva 24 tablas/187 columnas y no recibió la migración JSONB. La copia sapo_db_jsonb_prueba_20261218 fue migrada y verificada, pero no se ha promovido a base activa. La instancia histórica sapo_db_original_20261128 permanece sin modificar.

El cierre operativo de Sprint 3 se adelanta al 19/12/2026 porque el trabajo se concentró intensivamente y las dos historias comprometidas finalizaron antes de lo previsto; se aprovecha ese adelanto para iniciar Sprint 4 el 20/12. La duración efectiva de Sprint 3 es de 5 días naturales, frente a los 14 días del periodo inicialmente aprobado, por lo que se documenta como una excepción puntual y no como pauta futura. No consta aprobación docente específica del adelanto. Sprint 4 queda del 20/12/2026 al 02/01/2027 y Sprint 5 del 03/01/2027 al 16/01/2027; la revisión anticipada del 14/01 se mantiene dentro de Sprint 5. El informe VIU debe integrar la planificación siguiente en página nueva, validación/DoD y avance global explicado; el vídeo no debe superar cinco minutos. La memoria final incorporará la declaración de uso de IA conforme a la guía VIU; no se añadirá por defecto a cada informe de sprint.


## Estado de referencia — 31/12/2026

La fuente de continuidad vigente para Sprint 4 es:
- [Planificación Sprint 4](docs/SPRINT_4_PLAN.md) — periodo 20/12/2026–02/01/2027; propuesta pendiente de aprobación docente.
- [Registro diario Sprint 4](docs/SPRINT_4_WORKLOG.md) — **9 horas efectivas acumuladas**: 6 h el 20/12 y 3 h el 31/12; 0 h del 21 al 30/12.
- [Registro técnico Sprint 4](docs/SPRINT_4_TECHNICAL_LOG.md) — decisiones, pruebas y límites de la implementación.

### Incremento técnico comprobado

- La base de desarrollo activa es `sapo_db`, correspondiente a la copia JSONB adoptada el 20/12/2026. El esquema documentado es de 25 tablas y 191 columnas. Las bases de referencia `sapo_db_pre_jsonb_20261220` y `sapo_db_original_20261128` se conservan separadas y bloqueadas para nuevas conexiones, según el registro técnico.
- El backend Node.js/Express dispone de autenticación Bearer y una API inicial protegida de PERSONA.
- El script de privilegios mínimos `database/security/GRANTS_SAPO_APP_PERSONA_SPRINT4.sql` se ejecutó correctamente en `sapo_db` como `postgres`; la verificación confirmó permisos de lectura/alta y ausencia de UPDATE/DELETE sobre PERSONA para `sapo_app`.
- El health check HTTP confirmó conexión con PostgreSQL. Las cuentas ficticias `admin.demo` (ADMINISTRADOR) y `agente.demo` (AGENTE) iniciaron sesión y consultaron el listado de personas correctamente; el resultado fue vacío.
- Se superaron 7/7 comprobaciones HTTP de autenticación y validación: dos 401 sin token, 400 por ID inválido, 404 por ID inexistente, 400 por DNI vacío y dos 400 por altas inválidas. No se insertaron personas ni se modificaron datos de negocio.
- La batería unitaria de 16/16 corresponde a la ejecución del 20/12; no debe confundirse con las siete comprobaciones HTTP del 31/12.

### Estado de historias y límites

Las issues #4–#7, #12–#14 y #16 continúan abiertas en GitHub. SAPO-004 dispone de evidencia técnica de sus criterios descritos, pero requiere revisión/cierre formal. SAPO-005 sigue pendiente de una prueba HTTP real que demuestre una operación de negocio permitida y otra denegada por perfil. SAPO-006/007 no se consideran completadas: faltan alta válida, persistencia, búsqueda de persona existente y prueba de duplicado. Las historias de incidencias y ficha integrada todavía no se han implementado.

El frontend continúa sin archivos funcionales: las carpetas `frontend/css` y `frontend/js` solo contienen marcadores `.gitkeep`. Las carpetas raíz `tests/unit` y `tests/integration` también siguen vacías; las pruebas unitarias actuales están en `backend/test`.

El Sprint 3 fue entregado el 19/12/2026, incluido el vídeo de cierre [https://youtu.be/4fx3AdXBrGM](https://youtu.be/4fx3AdXBrGM). Este enlace acredita el recurso de entrega, no una calificación docente.

**Privacidad:** los guiones personales de vídeo, tutoriales privados y secretos no se suben a GitHub. Los worklogs, registros técnicos, decisiones y evidencias verificables forman parte de la documentación versionada. En el árbol actual de `main` no aparece ningún archivo de guion o script de vídeo de Sprint 3. Los archivos internos `docs/SPRINT_3_VIDEO_SCRIPT.md` y `docs/SPRINT_3_CLOSURE_REPORT.md` se eliminaron de `main`. Sus contenidos pueden seguir recuperables desde el historial Git de commits anteriores; no se ha reescrito ese historial.


## Estado actual — 01/01/2027

- PERSONA: 16/16 comprobaciones HTTP locales adicionales y 25/25 en clúster aislado, evidencias en el registro técnico 32–33. SAPO-004, 006 y 007 pendientes de revisión/cierre formal.
- INCIDENCIA: diseño [SAPO-012](docs/INCIDENT_API_DESIGN_SPRINT4.md), rutas protegidas GET /api/incidencias/catalogos y POST /api/incidencias, permisos controlados y verificación de 40/40 comprobaciones aisladas. La concesión se aplicó posteriormente con autorización y backup local verificado; 17/17 comprobaciones HTTP/SQL en Windows, alta ficticia con estado REGISTRADO y persistencia independiente. SAPO-012 permanece abierta para revisión formal; S08 se incorporó posteriormente en el circuito integrado ensayado en aislamiento.
- Circuito: SAPO-013/014/016 e interfaz S01–S09 mínima implementados y ensayados en clúster aislado, incluida prueba Chromium de alta, vínculo, ficha y archivo. Pendiente aplicar la concesión controlada y reproducir en Windows.
- Batería unitaria actual: 25/25, regresiones PERSONA 25/25 e INCIDENTE 40/40, integración completa 56/56 (incluye seis comprobaciones en navegador). SAPO-005 continúa sin evidencia de denegación diferenciada por HTTP. La dedicación efectiva declarada es 13 h al 01/01 (incluidas las 4 h comunicadas ese día); no se contabiliza el trabajo asistido como tiempo del responsable.
