# Planificación del Sprint 3 — S.A.P.O.

**Estado:** planificación original de 16 h aprobada por el profesor el 16/12/2026. Reestimación a 18 h el 18/12/2026 por incorporación de T6, aprobada internamente por el responsable del proyecto; no consta aprobación docente específica del incremento de 2 h.  
**Asignatura:** Proyecto de Ingeniería de Software (47GIIN) — VIU  
**Proyecto:** S.A.P.O. — Sistema Avanzado Policial Operativo  
**Responsable:** Ignacio Teruel Cuartero  
**Periodo aprobado:** 15/12/2026–28/12/2026 (14 días naturales)  
**Entrega del informe de cierre:** 29/12/2026  
**Esfuerzo revisado:** 18 horas (16 h de planificación original aprobada + 2 h incorporadas mediante T6)  
**Repositorio:** https://github.com/Zanguango/SAPO  
**Tablero:** https://github.com/users/Zanguango/projects/1

## 1. Objetivo de la iteración

Completar los dos entregables de diseño que siguen pendientes y que son requisitos explícitos de la asignatura: la justificación formal de la normalización del modelo completo en 1FN, 2FN y 3FN, y el modelado de las interfaces de al menos el 50 % del producto junto con las salidas de los informes y la estadística.

Se prioriza este trabajo antes de ampliar la implementación funcional para respetar la indicación del profesor de diseñar primero, construir después y mejorar iterativamente. El Sprint 3 no incorpora CRUD ni funcionalidades de negocio nuevas.

## 2. Incremento esperado

Al cierre se espera disponer de:

- Una matriz documentada para las 25 relaciones del esquema canónico actualizado, con atributos, claves primarias/candidatas y dependencias funcionales relevantes.
- Una justificación explícita de 1FN, 2FN y 3FN por relación, incluyendo AUDITORIA_CAMPO y las restricciones que limitan los valores JSONB a escalares.
- Una migración versionada para convertir los snapshots de AUDITORIA a AUDITORIA_CAMPO y retirar EJECUCION_PROCESO.resultado, con pruebas positivas y negativas en bases temporales.
- [Inventario de pantallas](UI_SCREEN_INVENTORY.md), con 28 vistas identificadas y 14 seleccionadas para modelado (50,0 %); [flujos, roles, campos, acciones y validaciones](UI_FLOWS_AND_FIELDS.md); [wireframes de baja fidelidad](UI_WIREFRAMES.md) para las 14 vistas; y [salidas de reportes y estadística](UI_REPORT_OUTPUTS.md). Los artefactos T1–T4 están preparados y T5 ha realizado la revisión cruzada.
- Wireframes/mockups de los flujos principales del incremento: autenticación y permisos, personas, incidencias, organización, seguimiento e informes/estadística.
- Modelado de las salidas de los dos informes y de la estadística, incluyendo campos, filtros y relaciones con los datos persistidos.
- Enlaces a los artefactos desde la documentación central, manteniendo docs/DATABASE_DESIGN.md como referencia única del modelo de datos.

## 3. Sprint Backlog

| ID | Elemento | Tipo | Estimación |
|---|---|---|---:|
| SAPO-031 (#52) | Justificar la normalización del modelo completo en 1FN, 2FN y 3FN, incluido el cambio controlado de JSONB | Historia de usuario | 10 h |
| SAPO-032 (#53) | Modelar las interfaces del 50 % del producto y las salidas | Historia de usuario | 8 h |
| **Total** | **2 historias** |  | **18 h** |

Las dos historias pertenecen al Product Backlog. Las descomposiciones siguientes son tareas técnicas del Sprint Backlog y no deben añadirse como elementos al Product Backlog.

## 4. Descomposición y estimaciones

### SAPO-031 (#52) — Normalización (10 h)

| Tarea | Trabajo | Estimación |
|---|---|---:|
| T1 | Contrastar el esquema SQL canónico y el inventario de las 25 tablas con docs/DATABASE_DESIGN.md. | 1 h |
| T2 | Identificar atributos, claves primarias/candidatas y dependencias funcionales por relación. | 2 h |
| T3 | Justificar 1FN y atomicidad: una fila por campo en AUDITORIA_CAMPO y valores JSONB escalares; retirar resultado JSONB de EJECUCION_PROCESO. | 2 h |
| T4 | Justificar 2FN y 3FN por relación; identificar dependencias parciales/transitivas o excepciones. | 2 h |
| T5 | Revisar la coherencia entre matriz, modelo SQL y decisiones de diseño; incorporar conclusiones en docs/DATABASE_DESIGN.md. | 1 h |
| T6 | Preparar la migración versionada de normalización JSONB, fixtures y pruebas positivas/negativas; validar en una base temporal de CI y documentar el resultado. | 2 h |
| **Total** |  | **10 h** |

**Criterios de aceptación:** están analizadas las 25 relaciones del esquema canónico; se identifican atributos, claves y dependencias relevantes; se justifica cada forma normal; los valores JSONB de AUDITORIA_CAMPO son escalares; EJECUCION_PROCESO no contiene resultado JSONB; la migración y sus pruebas quedan versionadas y validadas en bases temporales; la documentación queda enlazada desde el diseño de datos.

La actualización del esquema está justificada por SAPO-031, SAPO-018 y SAPO-019 y documentada en CHANGE_REQUEST_20261218_JSONB_AUDITORIA.md. A 18/12/2026, CI #36 y el ensayo en copia restaurada han terminado satisfactoriamente. La migración no se aplica a `sapo_db` ni a la base histórica dentro de este sprint; cualquier sustitución de la base activa requiere un cambio separado, con backup, verificaciones y reversión.

### SAPO-032 (#53) — Interfaces y salidas (8 h)

| Tarea | Trabajo | Estimación |
|---|---|---:|
| T1 | Inventariar pantallas del producto completo y señalar de forma verificable cuáles componen al menos el 50 %. | 1 h |
| T2 | Definir navegación, perfiles de prueba, campos, acciones y validaciones de las vistas seleccionadas; documentar la matriz de permisos. | 2 h |
| T3 | Elaborar y revisar wireframes de baja fidelidad de las 14 vistas seleccionadas a partir de los flujos y campos documentados. | 2 h |
| T4 | Documentar filtros, fuentes, columnas, agrupaciones, detalle, totales y reglas de cálculo de los dos reportes y la estadística. | 2 h |
| T5 | Contrastar los artefactos con Product Backlog, modelo de datos y arquitectura; enlazarlos desde la documentación. | 1 h |
| **Total** |  | **8 h** |

**Criterios de aceptación:** existe un inventario completo; el 50 % modelado queda identificado y es comprobable; se representan los flujos principales seleccionados; los dos informes y la estadística tienen salidas definidas; los diseños son coherentes con las historias, permisos y modelo de datos.

**Revisión de alcance (18/12/2026):** se amplía la estimación de SAPO-031 de 8 a 10 horas y la del Sprint 3 de 16 a 18 horas al incorporar T6 (migración versionada y pruebas). La modificación se justifica en CHANGE_REQUEST_20261218_JSONB_AUDITORIA.md. El ensayo local en copia restaurada se adelantó al 18/12/2026 y su dedicación aproximada de 2 h está registrada en `SPRINT_3_WORKLOG.md`; el detalle de resultados y límites se recoge en `MIGRACION_NORMALIZACION_JSONB_COPIA.md`. La ejecución no modificó `sapo_db` ni cambió la base activa. La estimación planificada se mantiene; el tiempo real de cada actividad se consigna en el worklog.

## 5. Calendario de trabajo por días

La dedicación estimada vigente es de 18 horas: 10 h para SAPO-031 (incluye T6) y 8 h para SAPO-032. Las dos historias se completaron documentalmente y se cerraron internamente el 18/12/2026. La dedicación real registrada a esa fecha es de al menos 14 h aproximadas: 8 h aproximadas para SAPO-031, 6 h como mínimo conjunto para SAPO-032; la revisión cruzada final de SAPO-031 no añade horas al total por no disponer de cronometraje independiente. Las jornadas del 21–24/12 y el 28/12 se destinan al cierre global del sprint: consolidar evidencias, preparar el informe de avance 03, elaborar el guion y las capturas del vídeo, revisar el paquete de entrega y preparar la planificación siguiente. No se imputará tiempo adicional sin confirmación del responsable. Los sábados y domingos quedan libres y también se deja libre el 25/12 por Navidad.

| Fecha | Dedicación | Trabajo previsto |
|---|---:|---|
| Martes 15/12 | 1 h 30 min | **#52 T1 (1 h):** contrastar el esquema SQL y el inventario de las 24 relaciones existentes en esa fecha (el esquema se amplió a 25 el 18/12 al incorporar AUDITORIA_CAMPO). **#52 T2 (30 min):** comenzar el inventario de atributos y claves. |
| Miércoles 16/12 | 1 h 30 min | **#52 T2 (1 h 30 min):** revisar atributos, claves y dependencias funcionales de `TIPO_INCIDENTE`, `ESTADO_INCIDENTE` y `TRANSICION_ESTADO_INCIDENTE` (tablas 11–13). |
| Jueves 17/12 | 1 h 30 min | **#52 T3 (1 h 30 min):** revisar 1FN y la atomicidad de los atributos; empezar el análisis específico de JSONB. |
| Viernes 18/12 | 4 h 30 min | **#52 T3 (30 min):** terminar el análisis de 1FN/JSONB. **#52 T4 (1 h):** comenzar la revisión de 2FN y 3FN. **#52 T6 (2 h, adelantada):** ensayo local de la migración JSONB en copia restaurada y verificaciones posteriores. **#53 T1 (1 h, adelantada):** inventariar las vistas y fijar la selección del 50 % para modelado. |
| Sábado 19/12 y domingo 20/12 | Descanso | Sin trabajo planificado. |
| Lunes 21/12 | 2 h | Consolidar evidencias de SAPO-031 y SAPO-032 en el registro del sprint; revisar la checklist de entregables y preparar la estructura del informe de avance 03. |
| Martes 22/12 | 1 h | Preparar el guion y la selección de capturas para el vídeo de cierre del Sprint 3, distinguiendo diseño documentado de funcionalidades implementadas. |
| Miércoles 23/12 | 2 h | Redactar el informe de avance 03: avances, decisiones, limitaciones, evidencias y trabajo previsto para la siguiente iteración. |
| Jueves 24/12 | 2 h | Completar el borrador del informe, revisar enlaces del repositorio y preparar la propuesta de planificación del Sprint 4; dejar el 25/12 libre. |
| Viernes 25/12 | Descanso | Navidad. Sin trabajo planificado. |
| Sábado 26/12 y domingo 27/12 | Descanso | Sin trabajo planificado. |
| Lunes 28/12 | 2 h | Cierre global del Sprint 3: revisar criterios y evidencias, terminar informe y vídeo, consolidar la planificación siguiente y preparar la entrega del 29/12. |
| **Total** | **18 h** | **#52: 10 h · #53: 8 h** |

La distribución por día mantiene el periodo del sprint y las 18 h estimadas, sin confundirlas con el tiempo real. El T6 de SAPO-031 y las tareas T1–T5 de SAPO-032 se adelantaron y documentaron el 18/12/2026. Las dos historias están cerradas internamente con sus evidencias; no quedan tareas de normalización ni de diseño de interfaces pendientes dentro de SAPO-031/032. El trabajo restante del sprint se limita a consolidar el informe, el vídeo, la planificación de la siguiente iteración y las evidencias de cierre. La evaluación docente del incremento y la aprobación específica de la reestimación de 2 h no se presuponen.

**Ritmo recomendado:** una sesión al día, sin recuperar trabajo durante los fines de semana. Al terminar cada sesión, actualizar el registro de trabajo con lo que realmente se haya completado, el tiempo dedicado y la evidencia disponible.

## 6. Validación y Definition of Done

- La normalización se contrastó con el SQL canónico (25/25 relaciones y 191/191 columnas) y las 25 fichas contienen justificaciones separadas de 1FN, 2FN y 3FN; la matriz registra las dependencias, claves globales, unicidades parciales y claves temporales.
- La cobertura se calcula mediante el inventario de 28 vistas y las 14 seleccionadas para modelado (50,0 %); los wireframes correspondientes están versionados.
- Las salidas de reportes y estadística están contrastadas con SAPO-020, SAPO-021 y SAPO-022; su ejecución y validación con datos de prueba quedan para la fase de implementación.
- Cada artefacto tendrá ubicación versionada, versión/fecha y enlace desde la documentación principal.
- Las issues solo se cerrarán cuando los criterios estén satisfechos y las evidencias estén incorporadas.

## 7. Riesgos y límites

- La revisión cruzada de las 25 relaciones y sus dependencias funcionales se completó el 18/12/2026 y quedó documentada en la matriz. Si un cambio posterior del esquema o de las reglas de dominio afecta a atributos o dependencias, se revisarán las fichas afectadas; no se presupone que la matriz permanezca inmutable.
- La migración JSONB ha superado CI y el ensayo local en copia restaurada. Su eventual aplicación a `sapo_db` requiere un cambio separado; no forma parte de este ensayo.
- El periodo incluye Nochebuena y Navidad. Se ha dejado el 25/12 y los fines de semana sin sesiones; las 18 horas estimadas se distribuyen en las jornadas planificadas entre el 15 y el 28/12.
- No se iniciará la implementación funcional de las interfaces como sustituto de su modelado.

## 8. Enlaces

- [GitHub Projects](https://github.com/users/Zanguango/projects/1)
- [Repositorio](https://github.com/Zanguango/SAPO)
- [Product Backlog](https://github.com/Zanguango/SAPO/blob/main/docs/PRODUCT_BACKLOG.md)
- [Diseño de datos](https://github.com/Zanguango/SAPO/blob/main/docs/DATABASE_DESIGN.md)
- [Inventario de pantallas](https://github.com/Zanguango/SAPO/blob/main/docs/UI_SCREEN_INVENTORY.md)
- [Flujos y definición de interfaces](https://github.com/Zanguango/SAPO/blob/main/docs/UI_FLOWS_AND_FIELDS.md)
- [Salidas de reportes y estadística](https://github.com/Zanguango/SAPO/blob/main/docs/UI_REPORT_OUTPUTS.md)
- [SAPO-031 (#52)](https://github.com/Zanguango/SAPO/issues/52)
- [SAPO-032 (#53)](https://github.com/Zanguango/SAPO/issues/53)

---

**Límite del prototipo:** S.A.P.O. utiliza exclusivamente datos ficticios; no se conecta a sistemas reales ni se despliega en producción.


## 9. Entregables y trazabilidad del sprint

La planificación y el cierre seguirán la [checklist de entregables mínimos por sprint](SPRINT_DELIVERABLES_CHECKLIST.md). El registro cronológico de ejecución se mantiene en [SPRINT_3_WORKLOG.md](SPRINT_3_WORKLOG.md). Se ha creado un [borrador interno del informe de cierre](SPRINT_3_CLOSURE_REPORT.md), pendiente de actualizar tras las sesiones restantes y antes de generar el PDF VIU. También está preparado el [borrador del guion del vídeo](SPRINT_3_VIDEO_SCRIPT.md), con una duración objetivo de 4 min 50 s. La propuesta detallada de Sprint 4 está en [SPRINT_4_PLAN.md](SPRINT_4_PLAN.md), pendiente de aprobación y de confirmar capacidad. El PDF final contendrá la planificación aprobada a partir de una página nueva.
