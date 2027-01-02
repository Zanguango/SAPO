# Calendario y hoja de ruta de los Sprints 3–5 — S.A.P.O.

**Revisión:** 01/01/2027 (estado del incremento y calendario de cierre)
**Entrega anticipada para revisión del profesor:** 14/01/2027  
**Primera convocatoria / entrega oficial final:** 03/02/2027  
**Herramienta de seguimiento:** https://github.com/users/Zanguango/projects/1

## 1. Calendario y fechas clave

Se mantiene la cadencia de 14 días naturales para los Sprints 4 y 5. El Sprint 3, cuyo periodo inicial aprobado era de 14 días, se acorta excepcionalmente al 19/12 porque el trabajo se concentró intensivamente y las dos historias comprometidas finalizaron antes de lo previsto; el responsable decide aprovechar ese adelanto para entregar el Informe 03 el 19/12 e iniciar la siguiente iteración el 20/12. La duración operativa resultante es de 5 días y no se adopta como pauta futura. No consta aprobación docente específica del cambio. A raíz de la recomendación del profesor, se mantiene un hito intermedio: disponer de una versión completa del proyecto y del informe final alrededor del 14/01/2027 para recibir observaciones con tiempo suficiente para mejorarla o corregirla antes de la primera convocatoria.

| Iteración o hito | Inicio | Fin | Entrega / resultado |
|---|---|---|---|
| Sprint 2 | 01/12/2026 | 14/12/2026 | Informe de cierre 14/12/2026 |
| Sprint 3 | 15/12/2026 | 19/12/2026 | Informe 03: 19/12/2026 (cierre anticipado decidido por el responsable; periodo original aprobado hasta 28/12) |
| Sprint 4 | 20/12/2026 | 02/01/2027 | Informe de cierre 02/01/2027 |
| **Entrega anticipada para revisión** | — | **14/01/2027** | Versión completa del proyecto e informe final para revisión/observaciones del profesor |
| Sprint 5 | 03/01/2027 | 16/01/2027 | Informe de cierre 17/01/2027; incluye revisión anticipada del 14/01 |
| Cierre y preparación de convocatoria | 18/01/2027 | 02/02/2027 | Consolidación de correcciones, evidencias y paquete final |
| **Primera convocatoria** | — | **03/02/2027** | Entrega oficial final / nueva entrega revisada, según las instrucciones de la asignatura |

El 14/01/2027 se considera una entrega anticipada para obtener revisión y margen de mejora. No sustituye ni modifica la fecha oficial de primera convocatoria indicada para el 03/02/2027. La nueva estrategia sigue la recomendación comunicada por el profesor; cualquier requisito concreto sobre el formato o canal de esa revisión se confirmará con él.

## 2. Distribución funcional propuesta

La distribución es una hoja de ruta de trabajo, no sustituye la aprobación de las planificaciones individuales. Las historias siguen perteneciendo al Product Backlog y solo se comprometen formalmente cuando se aprueba cada Sprint Planning.

| Iteración | Historias propuestas | Foco |
|---|---|---|
| Sprint 3 | #52 SAPO-031; #53 SAPO-032 | Cerrar el diseño previo a la construcción: normalización 1FN–3FN e interfaces/salidas. |
| Sprint 4 | Propuesta inicial de 18/12: #4 SAPO-004; #5 SAPO-005; #6 SAPO-006; #7 SAPO-007; #12 SAPO-012; #13 SAPO-013; #14 SAPO-014; #16 SAPO-016 | Primer flujo funcional vertical: autenticación/permisos, alta y consulta de personas, alta de incidencias, vinculación y consulta/ficha integrada. 16 h planificadas para comunicar en el Informe 03; ver `SPRINT_4_PLAN.md`. El responsable confirmó la sincronización de fechas y la asignación de estas ocho historias en GitHub Projects. |
| Sprint 5 | Candidatas: #8 SAPO-008; #15 SAPO-015; #17 SAPO-017; #18 SAPO-018; #19 SAPO-019; #20 SAPO-020; #41 SAPO-021; #42 SAPO-022; #43 SAPO-023; #47 SAPO-027; #49 SAPO-029 | Completar actualización de personas, transiciones auditadas, organización, automatización, reportes, estadística, auditoría mínima y validación/restauración. Requiere estimación de capacidad y planificación propia; no es compromiso aún. |

SAPO-010 (consulta de antecedentes) sigue siendo de alcance condicionado y no se programa salvo que el flujo implementado demuestre que es necesaria. Las historias Futuro no se trasladan a estos sprints.

La propuesta revisada de Sprint 4 queda limitada a ocho historias y 16 h, según `SPRINT_4_PLAN.md`. Las historias candidatas de Sprint 5 no están comprometidas y deberán dimensionarse de forma realista. La revisión del 14/01 tendrá lugar dentro del Sprint 5; el informe anticipado deberá identificar claramente lo completado, lo parcial y lo pendiente.

## 3. Objetivos de la entrega anticipada del 14/01/2027

Para esa fecha se pretende disponer de:

- Una versión integrada y ejecutable del incremento funcional mínimo, con los flujos que estén realmente implementados y probados.
- Evidencias de autenticación y permisos, circuito operativo de personas e incidentes, organización, automatización, dos informes, estadística y auditoría mínima, según su grado real de finalización.
- Modelo y diseño coherentes con la implementación, incluyendo la matriz de normalización y el modelado de interfaces/salidas.
- Pruebas ejecutadas, resultados y defectos conocidos.
- Documentación de entorno, instalación, configuración, datos ficticios y ejecución.
- Informe final completo en versión de revisión, con alcance implementado, limitaciones, validación y evidencias.

La documentación de esa fecha debe diferenciar claramente lo completado, lo parcialmente completado y lo pendiente. No se presentará el prototipo como completo si faltan requisitos mínimos.

## 4. Sprint 5: mejora después de la revisión

Sprint 5 se orienta a aprovechar el tiempo entre la entrega anticipada y la convocatoria oficial. Al comenzar se recogerán las observaciones que haya enviado el profesor. Si todavía no hay respuesta, se continuará con la lista interna de verificación del alcance mínimo y los defectos ya identificados, sin esperar de forma pasiva.

El trabajo de Sprint 5 debe priorizar:
1. Corregir observaciones concretas del profesor.
2. Completar requisitos mínimos que hayan quedado pendientes, si su esfuerzo y dependencias lo permiten.
3. Ejecutar regresión y pruebas funcionales sobre los flujos integrados.
4. Repetir y documentar la prueba aislada de copia/restauración.
5. Revisar coherencia entre código, base de datos, diseño, Product Backlog, issues e informes.
6. Preparar una versión revisada del informe final y las evidencias para la primera convocatoria.

Sprint 5 termina el 16/01/2027, con entrega de su informe prevista para el 17/01. La consolidación final se adelanta al 18/01–02/02. La fecha oficial de convocatoria sigue siendo el 03/02/2027.

## 5. Condiciones de planificación

- Estimar en horas cada historia y cada tarea técnica del sprint correspondiente. Las estimaciones se recogen en las planificaciones de cada iteración; Sprint 4 dispone de una propuesta detallada de 16 h y Sprint 5 requiere su propia estimación.
- Descomponer el trabajo técnico en tareas del Sprint Backlog, sin convertir tareas de infraestructura o implementación en historias de Product Backlog.
- No comprometer más historias de las que puedan finalizarse dentro de la iteración. Si una historia comprometida no puede completarse, documentar la división entre funcionalidad terminada y pendiente, conforme a las directrices del profesor.
- En los sprints que implementen operaciones auditables, incluir las tareas técnicas de auditoría en el Sprint Backlog correspondiente; si la instrumentación continúa en más de un sprint, reflejarla y estimarla en cada planificación.
- Reutilizar `docs/DATABASE_DESIGN.md` como referencia única del diseño de datos y actualizarlo de forma controlada.
- Presentar un informe de cierre al final de cada sprint, incorporando la planificación detallada del siguiente en el mismo PDF y comenzando en página nueva.
- Mantener la herramienta de seguimiento y el repositorio accesibles para el profesor durante todo el desarrollo.
- La revisión anticipada del 14/01 debe utilizar el canal y formato que indique el profesor; no se considerará una nueva convocatoria administrativa.

## 6. Riesgo de capacidad

El Sprint 2 tuvo una estimación aprobada de 14 horas. Para su cierre se utilizó una aproximación retrospectiva de 7 horas para SAPO-002 y 5 horas para la tarea técnica #51, porque no se registró el tiempo de forma contemporánea. Este dato sirve como referencia de capacidad observada, no como límite obligatorio.

Sprint 4 se planificó inicialmente con 16 h y a 01/01 se han declarado 18 h. El primer circuito está implementado, probado en aislamiento y validado en sapo_db tras aplicar la concesión de vinculación. El principal riesgo se desplaza a Sprint 5, que concentra transición/auditoría, automatización, reportes, estadística, pruebas funcionales y restauración. La migración JSONB ya se adoptó en Sprint 4 y no debe volver a planificarse como migración futura. La revisión del 14/01 debe reflejar con transparencia el estado real y el trabajo que continúe pendiente.

## 7. Sincronización con GitHub Projects

**Estado comprobado al 31/12/2026:** el responsable confirmó que actualizó en GitHub Projects las fechas de las iteraciones y asignó a Sprint 4 las ocho historias #4, #5, #6, #7, #12, #13, #14 y #16. Las candidatas de Sprint 5 permanecen sin asignar; no se consideran comprometidas hasta aprobar su planificación.

El tablero debe conservar:
- Sprint 3: 15–19/12/2026 (cierre anticipado; periodo original 15–28/12).
- Sprint 4: 20/12/2026–02/01/2027.
- Sprint 5: 03/01/2027–16/01/2027.
- #52 y #53 corresponden al Sprint 3; ambas issues se cerraron internamente el 18/12/2026 tras completar sus criterios y evidencias. La valoración docente del incremento sigue pendiente.
- #2 y #51 en Sprint 2, ambas en Finalizado.
- Estados alineados con los resultados reales y las evidencias de cada historia/tarea.

No es necesario crear una iteración adicional para los días 26/01–02/02: ese periodo queda como ventana de consolidación y preparación de la convocatoria, no como un Sprint 6.

La visibilidad pública del repositorio y del tablero fue confirmada por el responsable del proyecto; debe mantenerse durante la asignatura para permitir el acceso del profesor.

## 8. Actualización del estado del Sprint 3 — 18/12/2026

La planificación original del Sprint 3, por 16 h (SAPO-031: 8 h; SAPO-032: 8 h), recibió aprobación docente el 16/12/2026. El 18/12/2026 se incorporó T6 a SAPO-031 y se reestimó el sprint a 18 h (SAPO-031: 10 h; SAPO-032: 8 h), mediante un cambio aprobado internamente por el responsable y documentado en `CHANGE_REQUEST_20261218_JSONB_AUDITORIA.md`. No consta una aprobación docente específica del incremento de 2 h.

A 18/12/2026, SAPO-031 (#52) y SAPO-032 (#53) están cerradas internamente con evidencias versionadas. Este estado no equivale a calificación o aceptación docente del incremento. El cierre administrativo del Sprint 3 y la entrega del Informe 03 se adelantan al 19/12; Sprint 4 empieza el 20/12. Sprint 4 dispone de una propuesta detallada de 16 h, todavía pendiente de aprobación; Sprint 5 sigue siendo una hoja de ruta que requiere planificación propia.

## 9. Ajuste de capacidad de Sprint 4 y distribución del trabajo restante — 18/12/2026

La lista de historias de la sección 2 era una primera agrupación funcional amplia y no una planificación comprometida. Tras revisar el repositorio a 18/12/2026, se confirma que el backend solo expone endpoints técnicos de salud/conexión, las carpetas frontend y tests están vacías y no existe todavía autenticación, middleware, repositorios ni CRUD. Por ello, intentar comprometer las 17 historias candidatas de la agrupación inicial en Sprint 4 no sería realista para una sola persona.

Se propone limitar Sprint 4 a 16 h y ocho historias: SAPO-004, SAPO-005, SAPO-006, SAPO-007, SAPO-012, SAPO-013, SAPO-014 y SAPO-016. El objetivo es entregar un recorrido funcional desde el inicio de sesión hasta la consulta de una incidencia y sus personas vinculadas, con interfaz mínima y pruebas. La propuesta detallada está en [SPRINT_4_PLAN.md](SPRINT_4_PLAN.md), pendiente de aprobación docente y de confirmar la disponibilidad real del responsable.

Se reservan como candidatas de Sprint 5 SAPO-008, SAPO-015, SAPO-017–023, SAPO-027 y SAPO-029. **La migración JSONB ya se ejecutó y la copia migrada fue adoptada como base activa `sapo_db` el 20/12/2026 durante Sprint 4**; por tanto, no debe volver a planificarse ni ejecutarse como tarea futura. Sprint 5 deberá implementar y probar las funcionalidades que dependen de `AUDITORIA_CAMPO`, además de las pruebas de recuperación pendientes, sin repetir la migración ni ejecutar de nuevo el esquema completo sobre la base activa.

El hito anticipado del 14/01/2027 se utilizará para mostrar el incremento real disponible, el trabajo en curso de Sprint 5 y las limitaciones conocidas. No se afirmará que todos los requisitos mínimos están terminados si permanecen historias sin implementar.

## 10. Ajuste de calendario — 18/12/2026

El Informe 03 se entregará el 19/12/2026 y el Sprint 3 se cerrará operativamente en esa fecha porque la concentración intensiva del trabajo permitió completar anticipadamente las dos historias comprometidas y se decidió adelantar el siguiente incremento. El periodo inicialmente aprobado por el profesor era 15–28/12/2026; el periodo efectivo es de 5 días naturales y constituye una excepción no recurrente. No consta aprobación docente específica de este cambio. No se solapan iteraciones: Sprint 4 comienza el 20/12/2026.

| Iteración o hito | Inicio revisado | Fin revisado | Entrega / resultado |
|---|---|---|---|
| Sprint 3 | 15/12/2026 | 19/12/2026 | Informe 03: 19/12/2026 |
| Sprint 4 | 20/12/2026 | 02/01/2027 | Informe de cierre: 02/01/2027 |
| Sprint 5 | 03/01/2027 | 16/01/2027 | Informe de cierre: 17/01/2027; revisión anticipada: 14/01/2027 |
| Consolidación final | 18/01/2027 | 02/02/2027 | Paquete final para convocatoria |
| Primera convocatoria | — | — | 03/02/2027 |

La revisión anticipada del 14/01 ocurre durante Sprint 5. Sprint 4 mantiene 14 días naturales, al igual que Sprint 5. La propuesta de Sprint 4 tiene 16 h y ocho historias, y permanece pendiente de aprobación. **Nota histórica del 18/12/2026:** estas fechas documentales no cambiaban por sí solas el campo Iteration de GitHub Projects y todavía requerían sincronización. Esa actualización se confirmó posteriormente por el responsable y queda registrada en el apartado 7 (estado comprobado al 31/12/2026).


## 11. Estado real de Sprint 4 — corte 31/12/2026

Esta actualización complementa la hoja de ruta original. Para las horas y evidencias detalladas prevalecen `SPRINT_4_WORKLOG.md` y `SPRINT_4_TECHNICAL_LOG.md`.

- Dedicación acumulada: **9 horas efectivas** (6 h el 20/12 y 3 h el 31/12; 0 h del 21 al 30/12).
- El script de privilegios mínimos de PERSONA se ejecutó correctamente en `sapo_db`; el backend confirmó conectividad PostgreSQL y el login/consulta HTTP funcionaron con ADMINISTRADOR y AGENTE.
- Las siete comprobaciones HTTP negativas y de validación terminaron con los códigos esperados (401, 400 y 404). No se insertaron personas ni se modificaron datos de negocio.
- SAPO-004 dispone de evidencia técnica y permanece abierta hasta revisión/cierre formal. SAPO-005 sigue pendiente de una prueba HTTP de autorización diferenciada por perfil. SAPO-006/007 siguen abiertas hasta probar alta válida, persistencia, búsqueda y duplicado. SAPO-012/013/014/016 no tienen implementación funcional acreditada todavía.
- La interfaz web aún no está implementada; `frontend/css` y `frontend/js` contienen únicamente `.gitkeep`. Las pruebas unitarias están en `backend/test`; los directorios raíz `tests/unit` y `tests/integration` siguen vacíos.
- La planificación Sprint 4 continúa pendiente de aprobación docente. Las horas estimadas inicialmente (16 h) no son deuda ni justifican cerrar historias incompletas.

La migración JSONB **ya se adoptó en Sprint 4**: no debe volver a presentarse como tarea futura de Sprint 5. El foco de Sprint 5 deberá ser el trabajo funcional pendiente que aproveche el esquema adoptado —auditoría transaccional, transiciones auditadas, automatización, reportes, estadística y pruebas de recuperación— según capacidad y planificación aprobada.

## 12. Estado del incremento a 01/01/2027

En main se encuentra implementado el primer circuito de autenticación, alta y consulta de personas, alta, vinculación y ficha de incidencias, junto con la interfaz web mínima. La concesión de vinculación se aplicó en sapo_db tras comprobar una copia de seguridad previa. El circuito bb9048d superó 25/25 comprobaciones locales HTTP/SQL e interfaz servida; se conservó un vínculo TESTIGO ficticio activo. La revisión final 11f3bb8 se sincronizó en Windows con 29/29 pruebas del backend. Chrome confirmó la consulta de la ficha integrada y la navegación a la persona vinculada. El archivo lógico positivo se verificó en aislamiento; no se archivó el vínculo de demostración. La comprobación HTTP de una operación exclusiva de ADMINISTRADOR denegada a AGENTE se conserva como SAPO-033 (#57), resultante de la división expresa de SAPO-005 en el cierre de Sprint 4. Las suites aisladas superaron 27/27 PERSONA, 40/40 alta INCIDENCIA y 56/56 circuito integrado.

La revisión de cierre dividió SAPO-005. La nueva historia SAPO-033 (#57) requiere una operación de negocio explícitamente diferenciada por perfil, que puede acreditarse con la gestión de organización (SAPO-017, #17). La planificación de Sprint 5 debe revisar esta dependencia y priorizar el cambio de estado auditado antes de la detección de pendientes y la generación de avisos; las salidas y la validación final completarán el incremento. La propuesta requiere revisión de capacidad y aprobación; no modifica el tablero ni las historias existentes. La dedicación a Sprint 4 asciende a 18 horas declaradas (16 estimadas).

### Revisión interna del Sprint 4 — 01/01/2027

Se cerraron SAPO-004, 006, 007, 012, 013, 014, 016 y la parte acreditada de SAPO-005. La parte pendiente se incorpora a Sprint 5 como candidata SAPO-033 (#57), de prioridad Alta y alcance Incremento; queda sin asignación al tablero hasta la planificación del responsable. El alcance del proyecto se mantiene. El Product Backlog contiene 33 historias oficiales y 15 cerradas internamente (45,5 % no ponderado). El [cierre técnico](SPRINT_4_CLOSURE_REPORT.md) detalla las evidencias.


### Planificación de continuidad — 01/01/2027

El [plan de Sprint 5](SPRINT_5_PLAN.md) reúne las doce historias abiertas de alcance Incremento, con 22,5 h estimadas y 5,5 h de margen para revisión y corrección (28 h de capacidad orientativa). El objetivo es tener el incremento revisable el 14/01/2027 y cerrar la iteración el 16/01. No se programan las cinco historias de evolución futura ni la consulta condicionada SAPO-010 salvo necesidad justificada. La planificación se acordó internamente, sin aprobación docente confirmada ni modificación automática del tablero.


## 13. Revisión de planificación de continuidad — 02/01/2027

Tras revisar las indicaciones docentes y la propuesta aprobada, se acuerda incorporar al Sprint 5 los tres CRUD básicos completos (PERSONA, INCIDENCIA, TIPO_INCIDENTE) además de ORGANIZACION con logotipo configurable; permisos parametrizables en base de datos, ayuda contextual, presentación de informes y validación de recuperación. No consta una excepción escrita al número mínimo de CRUD. El cambio está acordado internamente, pendiente de aprobación docente. Las historias SAPO-009 (#9), SAPO-034 (#58), SAPO-035 (#59) y SAPO-036 (#60) se añaden a las doce ya asignadas; SAPO-017 amplía su criterio de logotipo. La tarea técnica #61 recoge S5-T1–T6 sin sumar historias al Product Backlog. El [plan revisado](SPRINT_5_PLAN.md) estima 33,5 h más 5,5 h de margen, preserva el periodo 03–16/01 y la revisión de 14/01. El cierre de Sprint 4 queda en 15/33; el nuevo denominador de 36 no altera las historias cerradas ni las horas declaradas. El nuevo punto de partida es 15/36 (41,7 %), sin confundir el indicador no ponderado con funcionalidad implementada. Por tratarse de una ampliación de planificación, no se modifica código, esquema ni datos del Sprint 4. La asignación de los nuevos elementos al tablero corresponde al responsable.
