# Registro de trabajo — Sprint 1

**Proyecto:** S.A.P.O. — Sistema Avanzado Policial Operativo  
**Periodo:** 19/11/2026–30/11/2026  
**Repositorio:** https://github.com/Zanguango/SAPO  
**Tablero:** https://github.com/users/Zanguango/projects/1

Este registro separa el trabajo previo al Sprint 1, las cuatro historias comprometidas en la planificación aprobada y las tareas técnicas complementarias. Las fechas se consignan cuando existe evidencia de su realización.

## 1. Situación previa al Sprint 1

Antes del 19/11/2026 ya existían el modelo SQL de S.A.P.O. y una instancia local PostgreSQL denominada `sapo_db`, con trabajo previo sobre claves, restricciones, relaciones, funciones y triggers. La preparación y primera ejecución del esquema constituyen trabajo previo; no se contabilizan como esfuerzo del Sprint 1 ni se les asignan fechas retrospectivas.

La referencia documental única del diseño es [docs/DATABASE_DESIGN.md](DATABASE_DESIGN.md). Durante la iteración se consolidó y versionó el esquema canónico `database/schema/SAPO_SCHEMA.sql`. Su validación desde una base vacía y el posterior ensayo de migración incremental se documentan como evidencias técnicas diferenciadas.

## 2. Trabajo realizado durante el Sprint 1

### 26/11/2026 — Repositorio, estructura y arquitectura (SAPO-001)

Se revisó el repositorio y se preparó la estructura inicial para documentación, backend, frontend, base de datos y pruebas. Se documentó la arquitectura cliente-servidor por capas y las responsabilidades previstas de interfaz, API REST, middleware, controladores, servicios, repositorios y persistencia. También se actualizó el README y se incorporó el `.gitignore`.

**Evidencia:** [commit a0fe474 — estructura inicial y arquitectura](https://github.com/Zanguango/SAPO/commit/a0fe474a61dae6a9aa9f8aad175941587faa2606).

Documentos: [Arquitectura](ARCHITECTURE.md) · [Estructura del proyecto](PROJECT_STRUCTURE.md) · [README](../README.md).

### 26/11/2026 — Revisión y documentación del modelo de datos (SAPO-003)

Se revisó el esquema PostgreSQL existente y se delimitaron las entidades y relaciones necesarias para el circuito práctico de personas e incidencias. Se documentaron las claves, cardinalidades, restricciones y dependencias entre entidades en el documento único de diseño de la base de datos.

En pgAdmin 4 se comprobó la instancia PostgreSQL 18.7, esquema `public`, 24 tablas y 31 claves foráneas. También se registraron los datos de referencia existentes: una organización, siete tipos de incidente, cuatro estados y cinco transiciones. No había personas ni incidencias.

Se identificó que los siete tipos de incidente mostraban fecha de creación 17/11/2026, anterior al inicio del Sprint 1. La procedencia de la organización y de los tipos de incidente y la preparación de una carga reproducible se mantienen en la [tarea técnica #51](https://github.com/Zanguango/SAPO/issues/51).

El 26/11 se revisaron las definiciones SQL anteriores y se corrigieron cuatro puntos: la cláusula `FOR UPDATE` dentro de `EXISTS`, las validaciones de las vinculaciones, la inmutabilidad de documentos archivados y el trigger de ejecuciones para `INSERT`. El resultado consolidado quedó versionado como `database/schema/SAPO_SCHEMA.sql`.

**Evidencias:** [commit a87c401 — modelo de datos y dependencias](https://github.com/Zanguango/SAPO/commit/a87c40150b7e558a3374de6cd819b5754cd1f4d1), [commit 2f50042 — contraste inicial de recuentos locales](https://github.com/Zanguango/SAPO/commit/2f50042998c52469f3c31d6a5416039ad75e4302), [esquema canónico](https://github.com/Zanguango/SAPO/blob/main/database/schema/SAPO_SCHEMA.sql).

Documentos: [Diseño de la base de datos](DATABASE_DESIGN.md) · [Estrategia de datos iniciales](../database/seeds/README.md).

### 26/11/2026 — Documentación del entorno (SAPO-028)

Se documentaron la conexión local a PostgreSQL, el esquema `public`, PostgreSQL 18.7 y pgAdmin 4 versión 9.19. Se preparó `backend/.env.example` sin credenciales reales y se describieron los parámetros previstos para el futuro backend.

Las comprobaciones de CMD mostraron que `node`, `npm`, `git` y `psql` no se reconocían como comandos. Se registró como requisito previo su instalación o configuración de PATH antes de iniciar el desarrollo del backend.

**Evidencias:** [commit f4ac4d6 — documentación del entorno y checklist](https://github.com/Zanguango/SAPO/commit/f4ac4d601ad51009518fd12b0f1c3b78d9f5977b) y [commit 013d312 — plantilla de configuración](https://github.com/Zanguango/SAPO/commit/013d3124d7beadb9710ef84625a88764574e2c33).

Documentos: [Entorno de desarrollo](ENVIRONMENT.md) · [Plantilla de variables de entorno](../backend/.env.example).

### 26/11/2026 — Seguridad, privacidad y datos ficticios (SAPO-030)

Se preparó una checklist que documenta la naturaleza académica del prototipo, el uso exclusivo de datos ficticios, los perfiles previstos, la autorización en backend, la validación de entradas, la protección de secretos y las limitaciones de no producción. Las medidas que requieren código se mantienen como pendientes de implementación.

**Evidencia:** [commit f4ac4d6 — checklist de seguridad y privacidad](https://github.com/Zanguango/SAPO/commit/f4ac4d601ad51009518fd12b0f1c3b78d9f5977b).

Documento: [Checklist de seguridad y privacidad](SECURITY_CHECKLIST.md).

## 3. Estado de las historias del Sprint 1

A 28/11/2026, las cuatro historias que integraban el Sprint Backlog aprobado por el profesor aparecen cerradas en GitHub:

| Historia | Issue | Estado | Esfuerzo estimado |
|---|---:|---|---:|
| SAPO-001 — Repositorio, estructura y arquitectura | #1 | Finalizado | 4 h |
| SAPO-003 — Modelo de persistencia del circuito | #3 | Finalizado | 4 h |
| SAPO-028 — Documentación del entorno | #48 | Finalizado | 3 h |
| SAPO-030 — Seguridad, privacidad y datos ficticios | #50 | Finalizado | 3 h |
| **Total** | **4 historias** | **Completadas** | **14 h estimadas** |

Las estimaciones reflejan el esfuerzo planificado. El cumplimiento de criterios se basa en los documentos y evidencias enlazados en cada issue. El cierre formal de la iteración está previsto para el 30/11/2026.

## 4. Trabajo técnico complementario fuera del Sprint Backlog

Entre el 26 y el 28/11/2026 se desarrollaron las tareas técnicas #54, #55 y #56, independientes de las cuatro historias comprometidas en la planificación aprobada. La #54 recogió el contraste del esquema histórico; la #55, la validación del esquema canónico desde una base vacía en CI; y la #56, el diagnóstico ampliado de compatibilidad, la restauración de una copia aislada, la migración incremental, la verificación estructural y las pruebas de integridad. Este trabajo técnico complementario no se contabiliza dentro de las 14 horas estimadas del Sprint 1 ni altera retrospectivamente su Sprint Backlog.

Tras superar las verificaciones, la copia migrada se promovió a base activa `sapo_db`; la instancia histórica se conservó como `sapo_db_original_20261128` y mantiene las conexiones deshabilitadas. La existencia y el tamaño de 168 KB del backup posterior a la migración quedaron comprobados en el Explorador de Windows. Las tareas #54–56 se registran como trabajo técnico complementario, no como historias del Sprint Backlog aprobado. Los detalles de la migración, resultados y límites se documentan en [docs/MIGRACION_CONTROLADA_SAPO_DB.md](MIGRACION_CONTROLADA_SAPO_DB.md).

## 5. Pendientes y límites identificados al cierre del Sprint 1 (30/11/2026)

- La justificación formal de 1FN, 2FN y 3FN para el modelo global de 24 tablas sigue pendiente en SAPO-031 (#52).
- El modelado de interfaces de al menos el 50 % del producto y de los reportes/estadística sigue pendiente en SAPO-032 (#53).
- La procedencia y la carga idempotente de `ORGANIZACION` y `TIPO_INCIDENTE` siguen abiertas en la tarea técnica #51. Esta tarea no formó parte de las cuatro historias aprobadas para Sprint 1.
- Node.js, npm, Git y el cliente `psql` deben instalarse o configurarse en PATH antes del desarrollo del backend. La conexión Node.js/Express–PostgreSQL no está implementada.
- La copia de seguridad posterior a la migración se ha verificado por existencia y tamaño; la prueba formal de restauración aislada exigida por SAPO-029 (#49) sigue pendiente.
- La aplicación funcional, el frontend, el login, los CRUD y las pruebas de integración de la API no forman parte del incremento previsto para Sprint 1.

## 6. Criterio de trazabilidad

El diseño SQL y la primera ejecución de la base pertenecen al trabajo previo al Sprint 1. La tarea técnica #56 se documenta como trabajo complementario independiente, sin incluirla en el cómputo de esfuerzo de las historias aprobadas. Las historias posteriores que reutilicen el esquema deberán enlazar [docs/DATABASE_DESIGN.md](DATABASE_DESIGN.md) y las evidencias existentes.

Cualquier modificación futura del modelo deberá vincularse a un requisito o historia y documentarse mediante el procedimiento de control de cambios de la asignatura.

## 7. Resolución posterior al Sprint 1 — 14/12/2026

La tarea técnica #51, que en el cierre del Sprint 1 permanecía abierta, se completó durante el Sprint 2 y se cerró el 14/12/2026. Se versionaron `database/seeds/01_catalogos_base.sql` y `database/diagnostics/VERIFICAR_SEEDS_CATALOGOS.sql`, junto con el informe `docs/SEEDS_CATALOGOS_VALIDATION.md`. La carga se ejecutó dos veces en `sapo_db_seeds_prueba` y dos veces en `sapo_db_seeds_vacia`; ambas bases obtuvieron 10/10 comprobaciones correctas y cinco de cinco claves foráneas validadas. La procedencia técnica histórica no pudo recuperarse y queda documentada como limitación. Esta resolución posterior no modifica retrospectivamente el Sprint Backlog ni las evidencias del Sprint 1.
