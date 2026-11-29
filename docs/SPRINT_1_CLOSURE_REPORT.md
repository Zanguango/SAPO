# Informe de avance y cierre — Iteración 1 (Sprint 1)

**Informe:** 01  
**Proyecto:** S.A.P.O. — Sistema Avanzado Policial Operativo  
**Asignatura:** Proyecto de Ingeniería de Software (47GIIN) — VIU  
**Responsable:** Ignacio Teruel Cuartero  
**Iteración:** 1 — Sprint 1  
**Periodo:** 19/11/2026–30/11/2026  
**Actualización documental:** 29/11/2026  
**Fecha prevista de emisión:** 30/11/2026 (tras la comprobación final del cierre)  
**Repositorio:** https://github.com/Zanguango/SAPO  
**Herramienta de seguimiento:** https://github.com/users/Zanguango/projects/1  
**Vídeo de cierre:** Grabado y publicado; enlace incorporado en esta versión: https://youtu.be/2A_PbxtvO3E

## 1. Resumen ejecutivo

El Sprint 1 se planificó como una iteración de preparación documental y técnica. Su objetivo era dejar definidos la estructura del repositorio, la arquitectura lógica, el modelo de persistencia del circuito práctico, las dependencias de datos iniciales, el inventario del entorno y las pautas iniciales de seguridad y privacidad. No estaba previsto entregar una aplicación funcional ni implementar el backend.

La planificación definitiva, aprobada por el profesor el 26/11/2026, estableció un periodo del 19 al 30/11/2026 y 14 horas estimadas. Las cuatro historias comprometidas (SAPO-001, SAPO-003, SAPO-028 y SAPO-030) figuran cerradas en GitHub a 28/11/2026.

**Avance global orientativo: 12,5 %**, calculado como 4 de los 32 elementos del Product Backlog completados. Es un indicador simple por recuento de elementos, sin ponderación por esfuerzo ni complejidad; no representa un 12,5 % de software funcional. El backend, la interfaz y la conexión Node.js/Express–PostgreSQL continúan sin implementar.

El cierre formal de la iteración está previsto para el 30/11/2026. Esta actualización, fechada el 29/11/2026, incorpora el enlace del vídeo de cierre y recoge la confirmación del responsable de que los ajustes del tablero GitHub Projects se han realizado.

## 2. Avances respecto de la planificación aprobada

| Historia | Estado | Resultado acreditado |
|---|---|---|
| SAPO-001 — Repositorio, estructura y arquitectura | Finalizado | Estructura inicial versionada, arquitectura por capas documentada, README y `.gitignore` preparados. |
| SAPO-003 — Modelo de persistencia del circuito | Finalizado | Entidades, relaciones, cardinalidades, restricciones y dependencias del circuito personas–incidencias documentadas; mecanismo y orden de datos ficticios identificados. |
| SAPO-028 — Documentación del entorno | Finalizado | Inventario PostgreSQL/pgAdmin, requisitos de herramientas, plantilla `backend/.env.example` y guía inicial de entorno documentados. |
| SAPO-030 — Seguridad, privacidad y datos ficticios | Finalizado | Checklist documentada: datos exclusivamente ficticios, límites de no producción, autenticación/permisos previstos, gestión de secretos y validaciones. |

### 2.1 Repositorio y arquitectura

Se dispone de una estructura inicial versionada para documentación, backend, frontend, base de datos y pruebas. La arquitectura describe la separación entre interfaz web, API REST, servicios, repositorios y persistencia PostgreSQL. Esta arquitectura es documental: no acredita que existan endpoints, servicios o interfaz ejecutables.

### 2.2 Modelo de datos y persistencia

El modelo de referencia está versionado en `database/schema/SAPO_SCHEMA.sql` y contiene 24 tablas que abarcan organización, usuarios/perfiles, personas, antecedentes, incidencias, vinculaciones, catálogos, documentos, avisos, auditoría, procesos y alertas. Se documentaron las relaciones y dependencias necesarias para el circuito práctico.

La revisión de la base activa posterior a la migración confirmó 24 tablas, 187 columnas, 31 claves foráneas, 71 índices, 50 restricciones CHECK, 48 triggers no internos y 37 funciones propias `fn_*`. Los catálogos consultados contienen una organización, siete tipos de incidente, tres perfiles, cuatro estados y cinco transiciones. Estas comprobaciones estructurales no acreditan todavía la normalización formal 1FN–3FN, que continúa en SAPO-031 (#52).

### 2.3 Entorno y seguridad

Se documentó PostgreSQL 18.7 y pgAdmin 4 versión 9.19. Las comprobaciones de CMD del 26/11 no reconocieron `node`, `npm`, `git` ni `psql`; su instalación o configuración de PATH queda como dependencia previa al backend. Se preparó `backend/.env.example` sin credenciales reales.

La checklist de seguridad establece el uso de datos ficticios, la ausencia de conexiones institucionales reales, la protección de secretos y la necesidad de verificar la autenticación y permisos en backend. La checklist no significa que esos controles estén implementados en código.

## 3. Trabajo técnico complementario fuera del Sprint Backlog

Entre el 26 y el 28/11/2026 se desarrollaron las tareas técnicas #54, #55 y #56, separadas del esfuerzo de 14 horas y de las cuatro historias aprobadas para Sprint 1. La #54 cubrió el contraste del esquema histórico; la #55, la validación del esquema canónico desde una base vacía en CI; y la #56, el diagnóstico ampliado de compatibilidad, la restauración de una copia aislada, la migración incremental, la auditoría estructural posterior y la batería de pruebas de integridad.

Tras superar las verificaciones, la copia migrada se promovió a base activa `sapo_db`; la instancia histórica se conservó como `sapo_db_original_20261128`, con conexiones deshabilitadas. La verificación posterior confirmó los recuentos estructurales y de catálogo indicados en el apartado anterior. Se comprobó además la existencia del backup `sapo_db_post_migracion_20261128.backup`, de 168 KB, modificado el 28/11/2026 a las 18:58.

El ensayo de migración se considera satisfactorio en la copia restaurada. La comparación de recuentos y catálogos no equivale a una comparación individual de todas las filas de negocio. La prueba formal de restauración aislada requerida por SAPO-029 (#49) sigue pendiente; la existencia del backup no se presenta como cumplimiento de esa prueba.

**Informe técnico:** [docs/MIGRACION_CONTROLADA_SAPO_DB.md](MIGRACION_CONTROLADA_SAPO_DB.md).

## 4. Problemas, dificultades y aspectos pendientes

| Aspecto | Situación observada | Impacto y acción prevista |
|---|---|---|
| Herramientas de desarrollo | `node`, `npm`, `git` y `psql` no se reconocieron en CMD el 26/11. | Impide iniciar el backend desde terminal; instalación o corrección de PATH al comienzo de Sprint 2. |
| Datos vinculados | La base contiene una organización y siete tipos, pero la procedencia y la carga idempotente no están documentadas. | Tarea #51 propuesta para Sprint 2; pruebas en restauración aislada. |
| Normalización | No existe todavía justificación formal por relación de 1FN, 2FN y 3FN. | SAPO-031 (#52) permanece abierta. |
| Diseño de interfaces | No se ha acreditado el modelado del 50 % de pantallas ni de las salidas. | SAPO-032 (#53) permanece abierta. |
| Copia y restauración | Existe backup post-migración, pero no se ha documentado una restauración de prueba posterior. | SAPO-029 (#49) permanece abierta; debe probarse en instancia aislada. |
| GitHub Projects | Se detectaron desajustes iniciales entre campos Prioridad/Alcance, iteraciones y el Product Backlog. | El responsable confirmó el 29/11/2026 que los ajustes del tablero se han aplicado; la futura iteración Sprint 2 sigue condicionada a la aprobación del profesor. |

### 4.1 Ajustes de GitHub Projects realizados

El Product Backlog de `docs/PRODUCT_BACKLOG.md` prevalece para la prioridad y el alcance. La revisión del tablero detectó los siguientes valores que deben quedar alineados:

| Issue | Prioridad correcta | Alcance correcto |
|---|---|---|
| #17 SAPO-017 — Datos de organización | Alta | Incremento |
| #18 SAPO-018 — Detección de pendientes | Alta | Incremento |
| #19 SAPO-019 — Avisos de seguimiento | Alta | Incremento |
| #20 SAPO-020 — Reporte por periodo/estado | Alta | Incremento |
| #41 SAPO-021 — Reporte por tipo/detalle | Alta | Incremento |
| #42 SAPO-022 — Estadística | Alta | Incremento |
| #43 SAPO-023 — Auditoría mínima | Media | Incremento |
| #49 SAPO-029 — Copia/restauración | Media | Incremento |
| #52 SAPO-031 — Normalización | Alta | Incremento |
| #53 SAPO-032 — Interfaces y salidas | Alta | Incremento |

El responsable confirmó el 29/11/2026 que los ajustes de campos Prioridad/Alcance se han aplicado en el tablero conforme a los valores de la tabla anterior. También confirmó la corrección de las iteraciones: #51 se ha retirado de Sprint 1 y queda propuesta para Sprint 2 una vez aprobada; #54, #55 y #56 se han retirado de Sprint 1 y quedan sin iteración, como trabajo técnico complementario. Las cuatro historias aprobadas (#1, #3, #48 y #50) se mantienen como Finalizado/Done en Sprint 1. La creación formal de Sprint 2 y la asignación de #2 y #51 quedan condicionadas a la aprobación del profesor.

## 5. Avance global

El Product Backlog contiene 32 elementos. A la fecha de esta revisión, las cuatro historias incluidas en la planificación aprobada están cerradas:

\[\text{Avance por recuento} = \frac{4}{32} \times 100 = 12,5\%\]

Este porcentaje no está ponderado por horas ni complejidad y no debe interpretarse como porcentaje de funcionalidades implementadas. El incremento de software ejecutable sigue pendiente: no existe aún backend funcional, interfaz, autenticación ni CRUD.

## 6. Trabajo previsto para la siguiente iteración

Se prepara una propuesta de Sprint 2 para el periodo 01–14/12/2026, con 14 horas estimadas, condicionada a la aprobación del profesor. La iteración se centra en SAPO-002 (8 h) y la tarea técnica #51 (6 h).

El resultado esperado es una API Node.js/Express mínima conectada a `sapo_db`, con configuración externa, consulta técnica de prueba y tratamiento controlado de errores de conexión, así como una carga idempotente de catálogos verificada en una restauración aislada.

**Planificación detallada:** [docs/SPRINT_2_PLAN.md](SPRINT_2_PLAN.md).

## 7. Evidencias y enlaces

- Repositorio: https://github.com/Zanguango/SAPO
- GitHub Projects: https://github.com/users/Zanguango/projects/1
- Planificación Sprint 1 aprobada: [docs/SPRINT_1_PLAN.md](SPRINT_1_PLAN.md)
- Registro de trabajo: [docs/SPRINT_1_WORKLOG.md](SPRINT_1_WORKLOG.md)
- Línea base: [docs/PROJECT_BASELINE.md](PROJECT_BASELINE.md)
- Arquitectura: [docs/ARCHITECTURE.md](ARCHITECTURE.md)
- Diseño de base de datos: [docs/DATABASE_DESIGN.md](DATABASE_DESIGN.md)
- Entorno: [docs/ENVIRONMENT.md](ENVIRONMENT.md)
- Checklist de seguridad: [docs/SECURITY_CHECKLIST.md](SECURITY_CHECKLIST.md)
- Informe técnico de migración: [docs/MIGRACION_CONTROLADA_SAPO_DB.md](MIGRACION_CONTROLADA_SAPO_DB.md)
- Vídeo de cierre (máximo cinco minutos): https://youtu.be/2A_PbxtvO3E (enlace facilitado por el responsable; publicación comprobada por este).

## 8. Conclusión

El Sprint 1 ha completado las cuatro historias de preparación seleccionadas y ha dejado versionadas las bases documentales para iniciar el desarrollo del backend. Se mantienen pendientes los requisitos de diseño formal de normalización e interfaces, la carga reproducible de catálogos, la disponibilidad de herramientas de desarrollo y la prueba de restauración aislada.

El vídeo de cierre ya está grabado y publicado, y su enlace se incorpora en este informe. Según confirmación del responsable, los ajustes del tablero también se han realizado. El cierre formal de la iteración se efectuará el 30/11/2026. La planificación de Sprint 2 se presenta como propuesta para aprobación y no como iteración ya autorizada.

---

**Naturaleza del proyecto:** prototipo académico para escenario simulado, con datos exclusivamente ficticios. No se conecta con sistemas policiales, judiciales ni administrativos reales ni se despliega en producción.