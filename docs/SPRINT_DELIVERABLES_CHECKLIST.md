# Entregables mínimos de cada sprint — S.A.P.O. (47GIIN)

**Revisión:** 18/12/2026  
**Fuentes:** documento del profesor «2026 12 03 Observaciones generales»; «Sobre la planificación y cierre de las iteraciones»; «Modelo de informe de avance» de VIU.

Este documento es la lista de control operativa que se utilizará en los Sprints 3, 4 y 5. Distingue los requisitos expresos del profesor de las prácticas internas de trazabilidad de S.A.P.O.

## 1. Antes de iniciar cada sprint — planificación

### Requisitos de la entrega de planificación

- [ ] PDF con formato de Trabajo Práctico VIU, carátula e índice cuando se presente como documento autónomo.
- [ ] Objetivo de la iteración redactado en forma narrativa.
- [ ] Incremento de producto esperado, explicado de manera verificable.
- [ ] Fechas de inicio y finalización y duración del sprint.
- [ ] Sprint Backlog con las historias de usuario que se comprometen en esa iteración.
- [ ] Descomposición en tareas técnicas cuando corresponda.
- [ ] Estimación en horas de cada historia de usuario y de cada tarea técnica.
- [ ] Enlace a GitHub Projects y enlace al repositorio GitHub en el texto anexo de entrega.

### Comprobaciones de planificación y tablero

- [ ] La planificación, los issues, el Product Backlog y GitHub Projects describen el mismo alcance y periodo. No reconstruir la planificación retrospectivamente a partir del tablero.
- [ ] El Product Backlog contiene historias/requisitos de producto, no tareas puramente técnicas.
- [ ] Las tareas técnicas se incluyen en el Sprint Backlog (asociadas a una HU o en un backlog técnico de la iteración), con estimación en horas.
- [ ] Toda tarea técnica recurrente se vuelve a incluir y estimar en cada sprint donde se realiza.
- [ ] La iteración está configurada en GitHub Projects con las mismas fechas de la planificación.
- [ ] El docente puede acceder al tablero y al repositorio durante el sprint.
- [ ] No se compromete una HU que no tenga criterios de aceptación comprobables y capacidad razonable para terminarse en la iteración.

## 2. Durante el sprint — trazabilidad del trabajo

**Práctica interna del proyecto:** mantener `docs/SPRINT_N_WORKLOG.md` como registro cronológico y técnico. No sustituye a la planificación aprobada ni al informe PDF.

- [ ] Registrar la fecha real de cada actividad cuando exista evidencia.
- [ ] Separar historias del Product Backlog y tareas técnicas.
- [ ] Enlazar issues, commits, scripts, documentos, pruebas y resultados.
- [ ] Registrar problemas y su impacto, así como las decisiones adoptadas.
- [ ] Registrar el tiempo real utilizado por HU y por tarea técnica. No deducirlo de la estimación ni de la duración entre commits.
- [ ] Si no se llevó registro horario, utilizar una aproximación retrospectiva únicamente si el responsable puede darla; identificarla expresamente como aproximación y no como tiempo cronometrado.
- [ ] Identificar los artefactos de diseño que se hayan creado o actualizado. Evitar sobredocumentar y reutilizar artefactos existentes cuando corresponda.
- [ ] Si cambia el alcance, el periodo o el contenido comprometido, registrar el cambio y su justificación.

## 3. Al cerrar cada sprint — informe de avance y cierre

### PDF de cierre

- [ ] Documento PDF con formato de Trabajo Práctico VIU, carátula e índice.
- [ ] Número de informe, fecha de presentación, número/nombre del sprint y periodo.
- [ ] Enlace al tablero y al repositorio.
- [ ] Enlace accesible al vídeo de cierre, de duración máxima de cinco minutos.
- [ ] Porcentaje de avance general del proyecto y explicación de cómo se calcula.
- [ ] Avances logrados desde el informe anterior.
- [ ] Estado de cada HU y tarea técnica comprometida: resultado, evidencia y desviaciones.
- [ ] Tiempo real utilizado para cada HU y tarea técnica, separado de su estimación.
- [ ] Problemas detectados y su impacto en el avance.
- [ ] Trabajo previsto para las próximas semanas.
- [ ] Explicación de cómo se validó el incremento y cómo se verificó la Definition of Done (DoD).
- [ ] Artefactos de diseño creados/actualizados en el sprint, o indicación expresa de que no se generaron artefactos nuevos y referencia a los artefactos previos reutilizados.
- [ ] La planificación detallada del siguiente sprint forma parte del mismo PDF y comienza en una página nueva.
- [ ] Incorporar una declaración proporcionada y veraz de uso de IA en cada informe de cierre de sprint en el que haya intervenido y en la memoria final, conforme a la guía VIU y a las aclaraciones del docente. Identificar las herramientas y versiones cuando se conozcan, las tareas efectivamente asistidas, su influencia, los datos utilizados y la revisión y decisiones reales del estudiante; mantener un registro de prompts pertinentes revisable sin exponer información sensible.

### Vídeo de cierre

- [ ] Duración no superior a cinco minutos.
- [ ] Parte funcional dirigida al Product Owner, con lenguaje comprensible para una persona no informática: presentar primero el resultado del incremento.
- [ ] Parte técnica dirigida al Scrum Master, con lenguaje técnico y evidencia concisa.
- [ ] Demostrar evidencias reales y diferenciar lo implementado de lo documentado o planificado.
- [ ] No mostrar secretos, credenciales, tokens ni datos reales.

## 4. Historias incompletas y cambios de sprint

- [ ] No dejar HU parcialmente ejecutadas abiertas entre sprints.
- [ ] Si una HU comprometida no puede completarse, dividirla expresamente en una HU con las funcionalidades terminadas y otra con las pendientes, con criterios de aceptación diferenciados, y explicarlo en el informe.
- [ ] No cerrar HU futuras que no se hayan seleccionado ni iniciado.
- [ ] Alinear cambios del tablero, planificación e informe; no alterar retrospectivamente el registro de lo aprobado.

## 5. Artefactos de diseño

Los artefactos se seleccionan según las necesidades del incremento; no se generan todos por obligación. El profesor cita, entre otros, modelo entidad-relación/lógico/físico, diagramas de componentes o despliegue, secuencia/actividades, wireframes/mockups, prototipos y especificaciones de API.

- [ ] Diseñar antes de construir, refinando de manera iterativa.
- [ ] Presentar cada artefacto en el sprint en que se genera.
- [ ] Incorporar los artefactos de todos los sprints al informe final.
- [ ] Cuando se reutilice un artefacto previo, enlazarlo e identificarlo como tal; no atribuir su creación al sprint actual.

## 6. Documentación estándar de S.A.P.O. por iteración

| Archivo | Función | Condición |
|---|---|---|
| `docs/SPRINT_N_PLAN.md` | Fuente versionada de objetivo, incremento, fechas, Sprint Backlog, tareas técnicas y estimaciones. | Una por sprint. |
| PDF de planificación | Entrega académica de planificación; puede presentarse autónomamente o integrada como planificación del siguiente sprint en el PDF de cierre anterior, según las instrucciones de VIU. | Antes de ejecutar la iteración / con el cierre anterior. |
| `docs/SPRINT_N_WORKLOG.md` | Cronología de ejecución, horas reales/retrospectivas, evidencias y problemas. | Práctica interna de trazabilidad recomendada para cada sprint. |
| `docs/SPRINT_N_CLOSURE_REPORT.md` | Resumen Markdown trazable del cierre y enlaces; no sustituye al PDF. | Práctica interna de consistencia documental. |
| PDF de informe de cierre + plan siguiente | Informe VIU y planificación detallada del siguiente sprint en una página nueva. | Una entrega al finalizar cada sprint. |
| Guion del vídeo | Pantallas, locución y tiempos, preparación y comprobación técnica. | Material privado de trabajo: conservar fuera de GitHub y no subir, sincronizar ni versionar. Debe incorporar comandos y consultas exactas cuando se muestre terminal o base de datos. |

## 7. Norma adicional para los guiones de vídeo

Cuando un guion incluya demostraciones técnicas, incorporará un anexo ejecutable:

- Terminal concreta utilizada (PowerShell o CMD) y comandos en su sintaxis real.
- Orden de ejecución, terminal principal/secundaria y comandos para arrancar/detener servicios.
- Consultas SQL completas, nombre de la base a la que se deben ejecutar y resultado esperado.
- Respuestas HTTP o resultados de pruebas que deben mostrarse.
- Advertencias sobre bases de datos de destino y comandos que no deben ejecutarse.
- Soluciones conocidas a problemas del entorno (por ejemplo, usar `npm.cmd` si PowerShell bloquea `npm.ps1`).
- No modificar políticas de seguridad de Windows solo para facilitar la grabación; preferir el ejecutable `.cmd` cuando sea suficiente.

## 9. Control específico del reajuste de calendario — estado revisado 31/12/2026

- [x] Entregar el Informe 03 el 19/12/2026 con el periodo operativo revisado de Sprint 3: 15–19/12/2026. Se conserva constancia de que la planificación inicialmente aprobada cubría 15–28/12/2026 y de que el adelanto fue decisión del responsable.
- [x] Incorporar en el mismo PDF la planificación detallada de Sprint 4, empezando en una página nueva: 20/12/2026–02/01/2027, 16 h, ocho historias y tres tareas técnicas.
- [x] Verificar/actualizar el campo Iteration de GitHub Projects para reflejar Sprint 3 (15–19/12/2026), Sprint 4 (20/12/2026–02/01/2027) y Sprint 5 (03/01/2027–16/01/2027). El responsable confirmó que ajustó las fechas de iteración y asignó a Sprint 4 las ocho historias #4, #5, #6, #7, #12, #13, #14 y #16. Las candidatas de Sprint 5 permanecen sin asignar; no se infiere que estén comprometidas.
- [ ] Confirmar que el texto de entrega enviado incluye enlaces al repositorio, GitHub Projects, PDF y vídeo accesible. El PDF contiene referencias del proyecto, pero no se conserva aquí el texto exacto del mensaje de entrega.
- [ ] El tiempo real de la revisión/entrega del 19/12 no quedó cronometrado ni confirmado. No se inventa una cifra retrospectiva; el worklog conserva esa limitación.
- [x] El vídeo de cierre quedó grabado y publicado: https://youtu.be/4fx3AdXBrGM. El enlace se incorporó al PDF final entregado.
- [ ] **Aclaración a 02/01/2027:** la revisión de las indicaciones del docente en las sesiones del curso confirma que debe declararse el uso de IA también en cada cierre de sprint pertinente. Se corrige el criterio anterior (reservar la declaración para la memoria final); el cierre del Sprint 4 deberá incorporar la declaración correspondiente. No se altera retrospectivamente el contenido de los informes ya entregados.

Las casillas pendientes requieren evidencias de entrega o verificación del tablero.

**Actualización del 02/01/2027:** se verificaron las 16 historias de Sprint 5 y la tarea técnica #61 en estado Pendiente, los campos de #41, #42, #52 y #53 y el cierre de las ocho historias correspondientes a Sprint 4.

## 8. Referencias oficiales

- «2026 12 03 Observaciones generales», Dr. Horacio Daniel Kuna, 03/12/2026.
- «Sobre la planificación y cierre de las iteraciones», VIU.
- «Modelo de informe de avance», VIU.
- «Guía IA para alumnos», VIU.
- Aplicación y directrices de continuidad en [PROJECT_BASELINE.md](PROJECT_BASELINE.md).

**Criterio de aplicación:** las casillas de las secciones 1 y 3 reflejan lo que la documentación académica exige. Los registros Markdown y el guion técnico son prácticas internas de S.A.P.O. para mejorar la trazabilidad; no se presentan como formatos obligatorios impuestos por la Universidad.


## 10. Privacidad de los materiales internos

Los guiones de vídeo y los materiales privados de preparación, incluidos los elaborados con ChatGPT, quedan excluidos del repositorio. Los registros técnicos y entregables académicos que formen parte del proyecto sí pueden mantenerse en GitHub, siempre que no incluyan secretos, credenciales, tokens, datos reales ni borradores privados. El material privado se conserva de forma separada del repositorio, sin afectar a la obligación de declarar el uso de IA y mantener el registro pertinente.
