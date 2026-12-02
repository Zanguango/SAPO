# Planificación aprobada del Sprint 2 — S.A.P.O.

<small>**Estado:** aprobada por el profesor el 01/12/2026, en la evaluación del artefacto «Cierre iteración 1 + Planificación iteración 2».</small>

**Asignatura:** Proyecto de Ingeniería de Software (47GIIN) — VIU  
**Proyecto:** S.A.P.O. — Sistema Avanzado Policial Operativo  
**Responsable:** Ignacio Teruel Cuartero  
**Fecha de preparación:** 28/11/2026  
**Fecha de aprobación:** 01/12/2026  
**Periodo propuesto:** 01/12/2026–14/12/2026 (14 días naturales)  
**Esfuerzo estimado:** 14 horas  
**Repositorio:** https://github.com/Zanguango/SAPO  
**Tablero:** https://github.com/users/Zanguango/projects/1

## 1. Objetivo de la iteración

Establecer la primera base ejecutable del backend S.A.P.O. mediante la preparación del entorno Node.js, la configuración segura de parámetros, la conexión controlada de una API Node.js/Express con la base activa PostgreSQL y la verificación de una consulta real. En paralelo, definir y probar un mecanismo reproducible de carga para los catálogos de organización y tipos de incidente, atendiendo la observación del profesor sobre la disponibilidad de datos de entidades vinculadas.

El Sprint 2 se limita a preparar la persistencia desde el backend y los datos de catálogo que necesita el circuito. No pretende entregar todavía los CRUD funcionales ni la aplicación completa.

## 2. Incremento esperado

Al cierre del sprint se espera disponer de:

- Entorno de desarrollo con Node.js LTS, npm y Git disponibles desde terminal, con versiones registradas.
- Proyecto backend mínimo inicializado con Node.js y Express, estructura de carpetas coherente con la arquitectura y scripts de ejecución.
- Configuración mediante variables de entorno, sin secretos versionados ni expuestos en errores.
- Rol PostgreSQL de aplicación `sapo_app` creado o verificado con privilegios mínimos, sin utilizar el propietario de la base ni un superusuario como cuenta de ejecución.
- Pool de conexiones PostgreSQL configurado desde el backend y conexión comprobada contra la base activa `sapo_db`.
- Consulta de verificación reproducible y endpoint técnico de estado de conexión.
- Tratamiento controlado de pérdida de conexión, sin exponer credenciales ni detalles internos.
- Script de carga ficticia e idempotente para `ORGANIZACION` y `TIPO_INCIDENTE`, probado al menos dos veces sobre una restauración aislada.

**No forma parte del incremento de esta iteración:** autenticación, permisos de aplicación, CRUD de personas/incidencias/organización, interfaz web, scheduler, informes ni estadística. Esos elementos se mantienen dentro del alcance global del proyecto y se distribuirán en sprints posteriores.

## 3. Plazos

- **Inicio propuesto:** martes 1 de diciembre de 2026.
- **Finalización propuesta:** lunes 14 de diciembre de 2026.
- **Duración:** 14 días naturales, dentro del intervalo de 7 a 21 días indicado por la asignatura.
- **Esfuerzo estimado:** 14 horas de trabajo individual.

La planificación fue aprobada por el profesor el 01/12/2026. El periodo 01–14/12/2026 queda autorizado como Sprint 2. La planificación no reutiliza las fechas antiguas de la propuesta inicial.

## 4. Sprint Backlog

| ID | Historia / tarea | Prioridad | Alcance | Estimación |
|---|---|---|---|---:|
| SAPO-002 (#2) | Configurar conexión del backend con PostgreSQL | Alta | Incremento | 8 h |
| Tarea técnica #51 | Recuperar/documentar y preparar carga idempotente de catálogos | Alta | Soporte a SAPO-003 | 6 h |
| **Total** | **1 historia + 1 tarea técnica** |  |  | **14 h** |

SAPO-002 es una historia del Product Backlog. La tarea #51 es una actividad técnica vinculada a SAPO-003 y no constituye un elemento adicional del total de 32 historias del Product Backlog.

## 5. Descomposición en tareas técnicas y estimaciones

### SAPO-002 — Configurar conexión del backend con PostgreSQL (8 h)

- **T1 (1 h):** instalar o configurar Node.js LTS, npm y Git; comprobar por separado las versiones y la resolución de comandos desde CMD o PowerShell.
- **T2 (1,5 h):** inicializar el proyecto Node.js, instalar Express y dependencias mínimas, definir scripts de ejecución y reflejar la estructura acordada en `backend/src/`.
- **T3 (1 h):** integrar la lectura de configuración externa, preparar el uso de `.env` local y verificar que `.env` y secretos permanecen excluidos de Git.
- **T4 (1,5 h):** crear o verificar el rol `sapo_app` con privilegios mínimos para conectar y realizar las consultas de comprobación. No utilizar el superusuario ni el propietario de la base como cuenta de aplicación; no conceder permisos de administración del esquema.
- **T5 (2 h):** implementar el pool de conexiones con el paquete `pg`, configurar el destino `sapo_db`, ejecutar una consulta verificable (`current_database()`, `current_schema()` y versión) y exponer un endpoint técnico de estado de conexión.
- **T6 (1 h):** probar la pérdida de conexión y la respuesta controlada del backend; evitar trazas SQL, credenciales o configuración interna en la respuesta.

**Resultado esperado de SAPO-002:** API técnica mínima ejecutable, conectada a la base activa, configurada por entorno y con tratamiento controlado de errores de conexión. No se considera implementado ningún CRUD.

### Tarea técnica #51 — Carga inicial reproducible de catálogos (6 h)

- **T1 (1 h):** inspeccionar estructura, datos y restricciones actuales de `ORGANIZACION` y `TIPO_INCIDENTE`; documentar los códigos/valores y la procedencia que pueda recuperarse.
- **T2 (1 h):** definir claves de negocio estables, criterios de idempotencia y tratamiento de registros que ya existan.
- **T3 (1,5 h):** implementar el script SQL de carga ficticia en `database/seeds/`, sin introducir manualmente valores de columnas `IDENTITY`.
- **T4 (1,75 h):** restaurar `sapo_db_post_migracion_20261128.backup` en una base aislada; ejecutar la carga dos veces y comprobar que no duplica filas y que respeta claves únicas y foráneas.
- **T5 (0,75 h):** documentar instrucciones, resultados, limitaciones y evidencia de commit vinculada a la tarea.

**Resultado esperado de #51:** carga versionada y reproducible de organización y tipos de incidente, o justificación documentada de cualquier dato que no deba sembrarse, con prueba aislada e idempotente.

## 6. Secuencia de trabajo prevista

| Fechas | Trabajo previsto |
|---|---|
| 01–02/12/2026 | Preparar Node.js LTS, npm y Git; inicializar el proyecto backend y sus scripts. |
| 03–04/12/2026 | Configurar entorno `.env`, variables y protección de secretos; crear/verificar el rol `sapo_app`. |
| 05–07/12/2026 | Implementar pool `pg`, conexión a `sapo_db`, consulta de verificación y endpoint técnico. |
| 08/12/2026 | Probar pérdida de conexión y tratamiento controlado de errores. |
| 09–10/12/2026 | Inspeccionar catálogos y restricciones; definir claves de negocio e idempotencia. |
| 11–12/12/2026 | Implementar la carga y probarla dos veces sobre una restauración aislada. |
| 13/12/2026 | Revisar código, documentación, coherencia del modelo y evidencias. |
| 14/12/2026 | Comprobar criterios, cerrar la iteración si está aprobada y preparar informe/vídeo. |

La secuencia es orientativa dentro del periodo propuesto. Los cambios de alcance o de fechas deberán someterse al procedimiento de la asignatura.

## 7. Criterios de aceptación del Sprint 2

1. Node.js, npm y Git se reconocen desde terminal y sus versiones quedan documentadas.
2. El proyecto backend se inicia de forma reproducible y contiene la estructura mínima prevista.
3. La configuración de base de datos se lee desde variables de entorno y no se versionan contraseñas ni secretos.
4. El backend conecta con `sapo_db` utilizando `sapo_app` con privilegios mínimos, sin cuenta de superusuario o propietaria.
5. Una consulta de prueba identifica `sapo_db` y el esquema esperado y puede ejecutarse desde el backend.
6. La pérdida de conexión produce una respuesta controlada y no expone secretos, credenciales o trazas internas.
7. La carga de `ORGANIZACION` y `TIPO_INCIDENTE` queda versionada o justificada y puede repetirse sin duplicados.
8. La prueba de carga se realiza sobre una base restaurada y aislada; no se modifica `sapo_db` ni `sapo_db_original_20261128` durante el ensayo.
9. Los resultados se documentan en GitHub con commits e instrucciones reproducibles.

## 8. Riesgos, dependencias y medidas

- **Disponibilidad de herramientas en Windows:** Node.js, npm y Git no se reconocieron en CMD el 26/11. Se resolverá esta dependencia al inicio y se conservarán las verificaciones de versión.
- **Privilegios excesivos de base de datos:** el backend no utilizará el usuario propietario ni un superusuario. Se separarán las credenciales de aplicación de las de administración.
- **Exposición de secretos:** `.env` quedará excluido del repositorio y no se incluirán datos sensibles en mensajes de error o logs.
- **Modificación de datos activos durante los seeds:** la carga se ejecutará primero en una restauración aislada y se comprobará su repetibilidad antes de considerar cualquier utilización en la base activa.
- **Procedencia no recuperable:** si no se localiza el script original de los catálogos, se documentará esa limitación y se preparará una carga equivalente con datos ficticios y claves estables.
- **Alcance funcional excesivo:** no se incorporarán login, CRUD ni frontend en esta iteración; el objetivo es la conexión técnica y la reproducibilidad de catálogos.

## 9. Enlaces del proyecto

- **GitHub Projects:** https://github.com/users/Zanguango/projects/1
- **Repositorio:** https://github.com/Zanguango/SAPO
- **Product Backlog:** https://github.com/Zanguango/SAPO/blob/main/docs/PRODUCT_BACKLOG.md
- **Línea base:** https://github.com/Zanguango/SAPO/blob/main/docs/PROJECT_BASELINE.md
- **Historia SAPO-002:** https://github.com/Zanguango/SAPO/issues/2
- **Tarea técnica #51:** https://github.com/Zanguango/SAPO/issues/51

---

**Nota de alcance:** S.A.P.O. es un prototipo académico de un escenario simulado con datos exclusivamente ficticios. No se conecta a sistemas policiales, judiciales ni administrativos reales ni contempla despliegue en producción.