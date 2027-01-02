# Planificación del Sprint 5 — S.A.P.O.

**Periodo:** 03/01/2027–16/01/2027 (14 días).  
**Revisión anticipada:** 14/01/2027. **Informe de cierre previsto:** 17/01/2027.  
**Responsable:** Ignacio Teruel Cuartero.  
**Capacidad estimada:** 33,5 h de incremento y validación; 5,5 h de margen para revisión y correcciones (39 h de capacidad orientativa).  
**Estado:** revisión del 02/01/2027 acordada internamente; doce historias iniciales asignadas en GitHub Projects, ampliación pendiente de sincronización del tablero por el responsable y aprobación docente.

## Objetivo y alcance

Completar el circuito funcional y los mínimos de implementación práctica: CRUD de PERSONA, INCIDENCIA y TIPO_INCIDENTE, además del CRUD de ORGANIZACION con logotipo configurable; autenticación, permisos parametrizables, seguimiento automatizado persistente, dos reportes, una estadística, auditoría y recuperación. Tras contrastar las indicaciones docentes (tres CRUD básicos más organización salvo excepción expresamente acordada), se amplía la planificación inicial de doce historias a dieciséis: SAPO-009 y las nuevas SAPO-034–036. No consta una excepción escrita en la propuesta aprobada. Se mantiene la naturaleza académica y ficticia, no se incorporan módulos completos de antecedentes, unidades ni administración de usuarios. La revisión de alcance no constituye aprobación docente. El estado de partida pasa de 15/33 (45,5 %) al cierre del Sprint 4 a 15/36 (41,7 %) al incorporar tres historias nuevas. Si se completan las dieciséis, quedarían 31/36 (86,1 %, recuento no ponderado); cuatro futuras y SAPO-010 condicionada.

## Sprint Backlog y estimación

| Historia / tarea | Desglose de trabajo y evidencia prevista | Estimación |
|---|---|---:|
| [SAPO-008 #8](https://github.com/Zanguango/SAPO/issues/8) | Contrato y edición de persona (0,5 h); persistencia y pruebas de campos/DNI inmutable (1 h). | 1,5 h |
| [SAPO-015 #15](https://github.com/Zanguango/SAPO/issues/15) | Reglas de transición y actualización (1 h); auditoría transaccional STATE_CHANGE (1 h); pruebas negativas y rollback (0,5 h). | 2,5 h |
| [SAPO-009 #9](https://github.com/Zanguango/SAPO/issues/9) | Archivo lógico de persona, dependencias y pruebas HTTP/SQL. | 1 h |
| [SAPO-034 #58](https://github.com/Zanguango/SAPO/issues/58) | Archivo lógico de incidencia y conservación de referencias, con pruebas. | 1 h |
| [SAPO-035 #59](https://github.com/Zanguango/SAPO/issues/59) | CRUD de tipos de incidencia (2 h); validaciones, permisos y comprobaciones de uso en formulario (1 h). | 3 h |
| [SAPO-036 #60](https://github.com/Zanguango/SAPO/issues/60) | Modelo de permisos y carga de matriz (0,75 h); migración y validación aislada (1 h); lectura dinámica y pruebas (0,75 h). | 2,5 h |
| [SAPO-017 #17](https://github.com/Zanguango/SAPO/issues/17) | CRUD mínimo organización (1,5 h); archivo con dependencias (0,5 h); validación y permisos (0,5 h); logotipo configurable y comprobación (1 h). | 3,5 h |
| [SAPO-033 #57](https://github.com/Zanguango/SAPO/issues/57) | Contraste HTTP ADMINISTRADOR/AGENTE en operación exclusiva y comprobación de ausencia de efectos no autorizados. | 0,5 h |
| [SAPO-023 #43](https://github.com/Zanguango/SAPO/issues/43) | Eventos mínimos append-only y filtros de campos (1 h); integración con operaciones y pruebas de atomicidad y exclusión de secretos (1 h). | 2 h |
| [SAPO-018 #18](https://github.com/Zanguango/SAPO/issues/18) | Detección por último evento de entrada a PENDIENTE y umbral (1 h); pruebas temporales e inconsistencias (0,5 h). | 1,5 h |
| [SAPO-019 #19](https://github.com/Zanguango/SAPO/issues/19) | Ejecución programada y deduplicación (1 h); persistencia de avisos y ejecución (0,5 h); verificación repetida (0,5 h). | 2 h |
| [SAPO-020 #20](https://github.com/Zanguango/SAPO/issues/20) | Reporte periodo/estado y filtros (1 h); contraste de totales y resultado vacío (0,5 h). | 1,5 h |
| [SAPO-021 #41](https://github.com/Zanguango/SAPO/issues/41) | Reporte por tipo/detalle y seguimiento (1 h); verificación con datos de prueba (0,5 h). | 1,5 h |
| [SAPO-022 #42](https://github.com/Zanguango/SAPO/issues/42) | Estadística agregada (0,5 h); fórmula, filtros y contraste (0,5 h). | 1 h |
| [SAPO-027 #47](https://github.com/Zanguango/SAPO/issues/47) | Campaña de pruebas integradas (1 h); regresiones y evidencias (0,5 h). | 1,5 h |
| [SAPO-029 #49](https://github.com/Zanguango/SAPO/issues/49) | Copia y restauración en base aislada (0,5 h); contraste de recuentos, relaciones y documentación (0,5 h). | 1 h |
| S5-T1 (#61) | Refinar diseño y contratos antes de los bloques de implementación. | 1 h |
| S5-T2 (#61) | Integración de formularios, avisos y salidas en la interfaz. | 1,5 h |
| S5-T3 (#61) | Actualización de documentación técnica y evidencias reproducibles. | 1 h |
| S5-T4 (#61) | Menú con elementos pendientes, ayuda contextual y comprobación de formularios. | 1 h |
| S5-T5 (#61) | Cabecera de organización/logotipo, título, filtros, paginación y totales de los informes cuando proceda. | 0,5 h |
| S5-T6 (#61) | Actualizar modelo, trazabilidad y decisiones; comprobar instalación reproducible. | 1 h |
| **Total** | **27,5 h de historias + 6 h de tareas técnicas.** | **33,5 h** |

## Distribución orientativa

| Fechas | Bloque | Horas previstas |
|---|---|---:|
| 03–04/01 | Diseño inicial (0,5 h S5-T1), permisos parametrizables y organización/logotipo; migración conjunta validada antes de promoción. | 6,5 |
| 05–06/01 | Edición y archivo de persona, archivo de incidencia y CRUD de tipos. | 6,5 |
| 07–08/01 | Cambio de estado, auditoría mínima y contraste de permisos. | 5 |
| 09–10/01 | Diseño de seguimiento (0,5 h S5-T1), detección y avisos. | 4 |
| 11–13/01 | Dos reportes y estadística (4 h); presentación (0,5 h), ayuda/menú (1 h), integración UI (1,5 h), pruebas (1,5 h), recuperación (1 h), documentación y verificación (2 h). | 11,5 |
| 14/01 | Revisión anticipada y contraste con requisitos, preparación de memoria. | 2,5 |
| 15–16/01 | Margen para correcciones, cierre y documentación final. | 3 |
| **Total de capacidad orientativa** | **33,5 h planificadas + 5,5 h de margen.** | **39** |

La preparación de cada bloque precede a la implementación correspondiente; las pruebas y la documentación se actualizan de forma progresiva. SAPO-015/023 preceden a SAPO-018/019; SAPO-036 y SAPO-017 preceden a SAPO-033. Se garantiza la coherencia de los CRUD y dependencias antes de archivar; se verifica la configuración del logo sin codificar una imagen fija. Las salidas se contrastan con datos conocidos y el circuito completo se valida antes de la revisión. El margen no constituye tiempo ya realizado ni aprobación de horas. La consolidación posterior del 18/01 al 02/02 queda disponible si resulta necesaria tras la revisión docente; primera convocatoria oficial 03/02/2027.

## Definition of Done

- Aceptación por historia contrastada con las issues, propuesta y mínimos docentes aclarados; pruebas positivas, negativas y evidencia reproducible.
- Datos exclusivamente ficticios, sin conexiones institucionales reales ni comunicaciones externas. Control de acceso en servidor, permisos mínimos y exclusión de secretos.
- Pruebas SQL y HTTP, regresión y recorrido funcional en Windows; distinguir evidencia aislada de evidencia local.
- sapo_db coherente con la versión publicada; ante cambios estructurales, copia comprobada, restauración aislada, migración validada y promoción controlada con posibilidad de reversión. No eliminar históricos.
- Copia/restauración real en base aislada, con contraste de integridad; no sustituir la base de trabajo durante la prueba.
- Código, diseño, registros y documentación técnica sincronizados; horas reales solo declaradas, sin repartirlas artificialmente. Informe y guion privado fuera del repositorio; declaración veraz del uso de IA en el cierre de la iteración y memoria final.
- Cierre interno exclusivamente de historias que satisfagan sus criterios; aprobación docente pendiente.

## Sincronización pendiente del tablero

Las doce historias de la planificación del 01/01 se mantienen asignadas al Sprint 5. Incorporar #9, #58–#60 (Alta / Incremento / Pendiente), y la tarea técnica #61 con subtareas S5-T1–T6; la tarea técnica no se suma al recuento de historias. Corregir #41 y #42 a Alta / Incremento; completar #52 (SAPO-031) y #53 (SAPO-032) con Alta / Incremento y sus IDs, conservando el cierre y Sprint 3. La gestión de campos e iteraciones corresponde al responsable. No se modifican las fechas de la iteración.

**Referencias:** [Product Backlog](PRODUCT_BACKLOG.md) · [Línea base](PROJECT_BASELINE.md) · [Hoja de ruta](ROADMAP_SPRINTS_3_5.md) · [Cierre Sprint 4](SPRINT_4_CLOSURE_REPORT.md).
