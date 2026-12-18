# Planificación propuesta del Sprint 3 — S.A.P.O.

**Estado:** propuesta preparada para presentar al profesor; pendiente de aprobación.  
**Asignatura:** Proyecto de Ingeniería de Software (47GIIN) — VIU  
**Proyecto:** S.A.P.O. — Sistema Avanzado Policial Operativo  
**Responsable:** Ignacio Teruel Cuartero  
**Periodo propuesto:** 15/12/2026–28/12/2026 (14 días naturales)  
**Entrega del informe de cierre:** 29/12/2026  
**Esfuerzo estimado revisado:** 18 horas  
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

### SAPO-031 (#52) — Normalización (8 h)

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

La actualización del esquema ya está justificada por SAPO-031, SAPO-018 y SAPO-019, y documentada en CHANGE_REQUEST_20261218_JSONB_AUDITORIA.md. No se aplicará a sapo_db hasta completar CI y probar la migración en una copia restaurada.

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

La dedicación estimada revisada es de 18 horas, tras añadir 2 horas a SAPO-031 para T6. El ensayo local de T6 y las tareas T1–T5 de SAPO-032 se adelantaron en forma de artefactos y revisión documental al 18/12/2026. Se registra una dedicación retrospectiva conjunta de al menos 6 h para SAPO-032 T1–T5, sin desglose artificial entre tareas. Las correcciones visuales adicionales de los días 22–24/12 se anotarán como nuevas sesiones y no se duplicará el tiempo ya registrado. Las sesiones del 22, 23 y 24/12 se reservan para la revisión final de los diseños, posibles ajustes y comprobación de los casos vacíos/errores/permisos; el 28/12 se destina a la consolidación de evidencias y preparación del cierre. Los sábados y domingos quedan libres y también se deja libre el 25/12 por Navidad.

| Fecha | Dedicación | Trabajo previsto |
|---|---:|---|
| Martes 15/12 | 1 h 30 min | **#52 T1 (1 h):** contrastar el esquema SQL y el inventario de las 24 tablas. **#52 T2 (30 min):** comenzar el inventario de atributos y claves. |
| Miércoles 16/12 | 1 h 30 min | **#52 T2 (1 h 30 min):** revisar atributos, claves y dependencias funcionales de `TIPO_INCIDENTE`, `ESTADO_INCIDENTE` y `TRANSICION_ESTADO_INCIDENTE` (tablas 11–13). |
| Jueves 17/12 | 1 h 30 min | **#52 T3 (1 h 30 min):** revisar 1FN y la atomicidad de los atributos; empezar el análisis específico de JSONB. |
| Viernes 18/12 | 4 h 30 min | **#52 T3 (30 min):** terminar el análisis de 1FN/JSONB. **#52 T4 (1 h):** comenzar la revisión de 2FN y 3FN. **#52 T6 (2 h, adelantada):** ensayo local de la migración JSONB en copia restaurada y verificaciones posteriores. **#53 T1 (1 h, adelantada):** inventariar las vistas y fijar la selección del 50 % para modelado. |
| Sábado 19/12 y domingo 20/12 | Descanso | Sin trabajo planificado. |
| Lunes 21/12 | 2 h | **#52 T4 (1 h):** completar la revisión de 2FN y 3FN. **#52 T5 (1 h):** revisar coherencia e incorporar la matriz y conclusiones en docs/DATABASE_DESIGN.md. |
| Martes 22/12 | 1 h | **#53 revisión (1 h):** revisar la propuesta de perfiles, la navegación y los campos de las vistas; ajustar lo que resulte necesario tras la lectura conjunta de los artefactos. |
| Miércoles 23/12 | 2 h | **#53 revisión (1 h):** comprobar los 14 wireframes y los estados de interacción. **#53 revisión (1 h):** comprobar los filtros, agrupaciones, detalle y totales de los reportes/estadística. |
| Jueves 24/12 | 2 h | **#53 ajustes (1 h):** incorporar correcciones resultantes de la revisión. **#53 T5 (1 h):** cerrar coherencia y trazabilidad de los artefactos. |
| Viernes 25/12 | Descanso | Navidad. Sin trabajo planificado. |
| Sábado 26/12 y domingo 27/12 | Descanso | Sin trabajo planificado. |
| Lunes 28/12 | 2 h | **Cierre de SAPO-031/SAPO-032 (2 h):** revisar criterios de aceptación, enlazar evidencias, actualizar issues/worklog y preparar el informe de Sprint 3. |
| **Total** | **18 h** | **#52: 10 h · #53: 8 h** |

La distribución por día es orientativa dentro de cada bloque, pero se mantiene el total estimado de cada historia y el periodo del sprint. El T6 de SAPO-031 y las tareas T1–T4 de SAPO-032 se adelantaron y documentaron el 18/12/2026. El T5 de SAPO-032 se utilizó para la revisión cruzada de los artefactos y sus enlaces. La dedicación real de SAPO-032 T1–T5 se registra como un mínimo conjunto de 6 h aproximadas, sin reparto artificial por tarea. La revisión de alineación de los wireframes se ha incorporado como ajuste de calidad; cualquier sesión adicional de corrección se registrará aparte. Las jornadas restantes se reservan para ajustes derivados de la revisión, completar los elementos de SAPO-031 que sigan pendientes y preparar las evidencias de cierre. No se altera el esfuerzo estimado de 18 h ni se declara cerrada una historia sin revisar todos sus criterios. Las jornadas restantes se reservan para ajustes derivados de la revisión, completar los elementos de SAPO-031 que sigan pendientes y preparar las evidencias de cierre. No se altera el esfuerzo estimado de 18 h ni se declara cerrada una historia sin revisar todos sus criterios.

**Ritmo recomendado:** una sesión al día, sin recuperar trabajo durante los fines de semana. Al terminar cada sesión, actualizar el registro de trabajo con lo que realmente se haya completado, el tiempo dedicado y la evidencia disponible.

## 6. Validación y Definition of Done

- La normalización se revisará contra el SQL canónico y las 24 relaciones reales; no se aceptará un análisis basado solo en el número de tablas o claves.
- La cobertura se calcula mediante el inventario de 28 vistas y las 14 seleccionadas para modelado (50,0 %); los wireframes correspondientes están versionados.
- Las salidas de reportes y estadística están contrastadas con SAPO-020, SAPO-021 y SAPO-022; su ejecución y validación con datos de prueba quedan para la fase de implementación.
- Cada artefacto tendrá ubicación versionada, versión/fecha y enlace desde la documentación principal.
- Las issues solo se cerrarán cuando los criterios estén satisfechos y las evidencias estén incorporadas.

## 7. Riesgos y límites

- La revisión de 25 relaciones y dependencias funcionales puede revelar casos que requieran una explicación más profunda. No ocultar excepciones para forzar una conclusión de cumplimiento.
- La migración JSONB ha superado CI y el ensayo local en copia restaurada. Su eventual aplicación a `sapo_db` requiere un cambio separado; no forma parte de este ensayo.
- El periodo incluye Nochebuena y Navidad. Se ha dejado el 25/12 y los fines de semana sin sesiones; las 16 horas se concentran en nueve jornadas entre el 15 y el 28/12.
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

La planificación y el cierre seguirán la [checklist de entregables mínimos por sprint](SPRINT_DELIVERABLES_CHECKLIST.md). El registro cronológico de ejecución, con el calendario diario y espacios para anotar el tiempo real, se mantendrá en [docs/SPRINT_3_WORKLOG.md](SPRINT_3_WORKLOG.md). Al cierre se generará `docs/SPRINT_3_CLOSURE_REPORT.md` y el PDF VIU contendrá la planificación de Sprint 4 a partir de una página nueva.

El guion del vídeo de Sprint 3 incluirá las pantallas, locución y marcas de tiempo, además del anexo exacto de comandos PowerShell/CMD y consultas SQL que se utilicen en la demostración.
