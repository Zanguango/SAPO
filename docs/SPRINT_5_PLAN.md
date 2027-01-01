# Planificación del Sprint 5 — S.A.P.O.

**Periodo:** 03/01/2027–16/01/2027 (14 días).  
**Revisión anticipada:** 14/01/2027. **Informe de cierre previsto:** 17/01/2027.  
**Responsable:** Ignacio Teruel Cuartero.  
**Capacidad estimada:** 22,5 h de incremento y validación; 5,5 h de margen para preparación de revisión, documentación final y correcciones (28 h de capacidad orientativa).  
**Estado:** planificación acordada internamente el 01/01/2027, pendiente de aprobación docente y asignación en GitHub Projects.

## Objetivo y alcance

Completar las doce historias abiertas de alcance Incremento del Product Backlog, consolidando el circuito funcional comprometido en la propuesta aprobada. Al inicio se contabilizan 15/33 historias cerradas internamente. Si se completan y validan las doce, quedarían 27/33 (81,8 %) por recuento no ponderado, con cinco historias de evolución futura (SAPO-009, 011, 024, 025 y 026) y una condicionada (SAPO-010, consulta de antecedentes) que solo se incorporará si resulta indispensable. No se amplía el alcance del prototipo.

## Sprint Backlog y estimación

| Historia / tarea | Desglose de trabajo y evidencia prevista | Estimación |
|---|---|---:|
| [SAPO-008 #8](https://github.com/Zanguango/SAPO/issues/8) | Contrato y edición de persona (0,5 h); persistencia y pruebas de campos/DNI inmutable (1 h). | 1,5 h |
| [SAPO-015 #15](https://github.com/Zanguango/SAPO/issues/15) | Reglas de transición y actualización (1 h); auditoría transaccional STATE_CHANGE (1 h); pruebas negativas y rollback (0,5 h). | 2,5 h |
| [SAPO-017 #17](https://github.com/Zanguango/SAPO/issues/17) | CRUD mínimo organización (1,5 h); archivo con dependencias (0,5 h); validación y pruebas de permisos (0,5 h). | 2,5 h |
| [SAPO-033 #57](https://github.com/Zanguango/SAPO/issues/57) | Contraste HTTP ADMINISTRADOR/AGENTE en operación exclusiva y comprobación de ausencia de efectos no autorizados. | 0,5 h |
| [SAPO-023 #43](https://github.com/Zanguango/SAPO/issues/43) | Eventos mínimos append-only y filtros de campos (1 h); integración con operaciones y pruebas de atomicidad y exclusión de secretos (1 h). | 2 h |
| [SAPO-018 #18](https://github.com/Zanguango/SAPO/issues/18) | Detección por último evento de entrada a PENDIENTE y umbral (1 h); pruebas temporales e inconsistencias (0,5 h). | 1,5 h |
| [SAPO-019 #19](https://github.com/Zanguango/SAPO/issues/19) | Ejecución programada y deduplicación (1 h); persistencia de avisos y ejecución (0,5 h); verificación repetida (0,5 h). | 2 h |
| [SAPO-020 #20](https://github.com/Zanguango/SAPO/issues/20) | Reporte periodo/estado y filtros (1 h); contraste de totales y resultado vacío (0,5 h). | 1,5 h |
| [SAPO-021 #41](https://github.com/Zanguango/SAPO/issues/41) | Reporte por tipo/detalle y seguimiento (1 h); verificación con datos de prueba (0,5 h). | 1,5 h |
| [SAPO-022 #42](https://github.com/Zanguango/SAPO/issues/42) | Estadística agregada (0,5 h); fórmula, filtros y contraste (0,5 h). | 1 h |
| [SAPO-027 #47](https://github.com/Zanguango/SAPO/issues/47) | Campaña de pruebas integradas (1 h); regresiones y evidencias (0,5 h). | 1,5 h |
| [SAPO-029 #49](https://github.com/Zanguango/SAPO/issues/49) | Copia y restauración en base aislada (0,5 h); contraste de recuentos, relaciones y documentación (0,5 h). | 1 h |
| T1 | Refinar diseño y contratos antes de los bloques de implementación. | 1 h |
| T2 | Integración de formularios, avisos y salidas en la interfaz. | 1,5 h |
| T3 | Actualización de documentación técnica y evidencias reproducibles. | 1 h |
| **Total** | **19 h de historias + 3,5 h de tareas técnicas.** | **22,5 h** |

## Distribución orientativa

| Fechas | Bloque | Horas previstas |
|---|---|---:|
| 03–04/01 | Diseño inicial (0,5 h de T1), edición de persona y transición auditada. | 4,5 |
| 05–06/01 | Organización, autorización diferenciada y auditoría transversal. | 5 |
| 07–08/01 | Diseño del seguimiento (0,5 h de T1), detección y avisos. | 4 |
| 09–10/01 | Dos reportes y estadística. | 4 |
| 11–13/01 | Integración UI, pruebas, recuperación aislada y documentación; preparación del incremento revisable. | 5 |
| 14/01 | Revisión anticipada y contraste con requisitos, preparación de memoria. | 2,5 |
| 15–16/01 | Margen para correcciones, cierre y documentación final. | 3 |
| **Total de capacidad orientativa** | **22,5 h planificadas + 5,5 h de margen.** | **28** |

La preparación de cada bloque precede a la implementación correspondiente; las pruebas y la documentación se actualizan de forma progresiva. SAPO-015/023 preceden a SAPO-018/019; SAPO-017 permite verificar SAPO-033. Las salidas se contrastan con datos conocidos y el circuito completo se valida antes de la revisión. El margen no constituye tiempo ya realizado ni aprobación de horas. La consolidación posterior del 18/01 al 02/02 queda disponible si resulta necesaria tras la revisión docente; primera convocatoria oficial 03/02/2027.

## Definition of Done

- Aceptación por historia contrastada con las issues y el alcance de la propuesta; pruebas positivas, negativas y evidencia reproducible.
- Datos exclusivamente ficticios, sin conexiones institucionales reales ni comunicaciones externas. Control de acceso en servidor, permisos mínimos y exclusión de secretos.
- Pruebas SQL y HTTP, regresión y recorrido funcional en Windows; distinguir evidencia aislada de evidencia local.
- sapo_db coherente con la versión publicada; ante cambios estructurales, copia comprobada, restauración aislada, migración validada y promoción controlada con posibilidad de reversión. No eliminar históricos.
- Copia/restauración real en base aislada, con contraste de integridad; no sustituir la base de trabajo durante la prueba.
- Código, diseño, registros y documentación técnica sincronizados; horas reales solo declaradas, sin repartirlas artificialmente. Informe y guion privado fuera del repositorio.
- Cierre interno exclusivamente de historias que satisfagan sus criterios; aprobación docente pendiente.

**Referencias:** [Product Backlog](PRODUCT_BACKLOG.md) · [Línea base](PROJECT_BASELINE.md) · [Hoja de ruta](ROADMAP_SPRINTS_3_5.md) · [Cierre Sprint 4](SPRINT_4_CLOSURE_REPORT.md).
