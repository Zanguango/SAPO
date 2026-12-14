# Calendario y hoja de ruta de los Sprints 3–5 — S.A.P.O.

**Revisión:** 14/12/2026  
**Entrega final del proyecto:** 03/02/2027  
**Herramienta de seguimiento:** https://github.com/users/Zanguango/projects/1

## 1. Cadencia acordada

Tras el Sprint 2 (01–14/12/2026), se fija una cadencia de tres iteraciones consecutivas de 14 días naturales. El último informe de avance se entregará el 26/01/2027 y quedará margen para consolidar el informe final, evidencias y presentación hasta el 03/02/2027.

| Sprint | Inicio | Fin | Informe/entrega de avance |
|---|---|---|---|
| Sprint 2 | 01/12/2026 | 14/12/2026 | 14/12/2026 |
| Sprint 3 | 15/12/2026 | 28/12/2026 | 29/12/2026 |
| Sprint 4 | 29/12/2026 | 11/01/2027 | 12/01/2027 |
| Sprint 5 | 12/01/2027 | 25/01/2027 | 26/01/2027 |
| Entrega final | — | — | 03/02/2027 |

Cada sprint se planifica y cierra por separado. El periodo y el Sprint Backlog definitivos deben figurar en el documento presentado al profesor y coincidir con GitHub Projects.

## 2. Distribución funcional propuesta

La distribución es una hoja de ruta, no sustituye la aprobación de las planificaciones individuales. Las historias siguen perteneciendo al Product Backlog y solo se comprometen formalmente cuando se aprueba cada Sprint Planning.

| Iteración | Historias propuestas | Foco |
|---|---|---|
| Sprint 3 | #52 SAPO-031; #53 SAPO-032 | Cerrar normalización 1FN–3FN y diseño de interfaces/salidas antes de ampliar la construcción. |
| Sprint 4 | #4 SAPO-004; #5 SAPO-005; #6 SAPO-006; #7 SAPO-007; #8 SAPO-008; #12 SAPO-012; #13 SAPO-013; #14 SAPO-014; #15 SAPO-015; #17 SAPO-017; #43 SAPO-023 | Autenticación y permisos; operaciones principales de personas e incidencias; CRUD mínimo de organización y auditoría mínima vinculada a las operaciones. |
| Sprint 5 | #16 SAPO-016; #18 SAPO-018; #19 SAPO-019; #20 SAPO-020; #41 SAPO-021; #42 SAPO-022; #47 SAPO-027; #49 SAPO-029 | Ficha integrada, seguimiento automatizado, dos informes, estadística, pruebas de integración/funcionales y verificación aislada de copia/restauración. |

SAPO-010 (consulta de antecedentes) sigue siendo de alcance condicionado y no se programa salvo que el flujo implementado demuestre que es necesaria. Las historias Futuro no se trasladan a estos sprints.

## 3. Condiciones de planificación

- Estimar en horas cada historia y cada tarea técnica del sprint correspondiente. No se asignan horas a Sprint 4 y Sprint 5 en esta hoja de ruta; se estimarán cuando se prepare cada planificación.
- Descomponer el trabajo técnico en tareas del Sprint Backlog, sin convertir tareas de infraestructura o implementación en historias de Product Backlog.
- No comprometer más historias de las que puedan finalizarse dentro de la iteración. Si una historia comprometida no puede completarse, documentar la división entre funcionalidad terminada y pendiente, conforme a las directrices del profesor.
- En los sprints que implementen operaciones auditables, incluir las tareas técnicas de auditoría en el Sprint Backlog correspondiente; si la instrumentación continúa en más de un sprint, reflejarla y estimarla en cada planificación.
- Reutilizar docs/DATABASE_DESIGN.md como referencia única del diseño de datos y actualizarlo de forma controlada.
- Presentar un informe de cierre al final de cada sprint, incorporando la planificación detallada del siguiente en el mismo PDF y comenzando en página nueva.
- Mantener la herramienta de seguimiento y el repositorio accesibles para el profesor durante todo el desarrollo.

## 4. Riesgo de capacidad

El Sprint 2 tuvo una estimación aprobada de 14 horas. Para su cierre se utilizará una aproximación retrospectiva de 7 horas para SAPO-002 y 5 horas para la tarea técnica #51, porque no se registró el tiempo de forma contemporánea. Este dato sirve como referencia de capacidad observada, no como límite obligatorio.

La distribución de historias de Sprint 4 y Sprint 5 todavía es una propuesta por dependencias y no una confirmación de que su esfuerzo quepa en cada periodo. Sus planificaciones deberán estimar la descomposición técnica y ajustar el alcance comprometido a la disponibilidad real. No dejar historias parcialmente trabajadas abiertas por simple cambio de sprint.

## 5. Sincronización con GitHub Projects

La persona responsable debe mantener en el tablero:
- Iteraciones consecutivas con las fechas de la tabla.
- #52 y #53 asignadas a Sprint 3 cuando se presente/valide esa planificación.
- Las historias de Sprint 4 y Sprint 5 sin asignación definitiva hasta preparar sus planificaciones, evitando adelantar compromisos no aprobados.
- #2 y #51 en Sprint 2, ambas en Finalizado.
- Estados alineados con los resultados reales y las evidencias de cada historia/tarea.

La visibilidad pública del repositorio y del tablero fue confirmada por el responsable del proyecto; debe mantenerse durante la asignatura para permitir el acceso del profesor.
