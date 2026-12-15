# Planificación propuesta del Sprint 3 — S.A.P.O.

**Estado:** propuesta preparada para presentar al profesor; pendiente de aprobación.  
**Asignatura:** Proyecto de Ingeniería de Software (47GIIN) — VIU  
**Proyecto:** S.A.P.O. — Sistema Avanzado Policial Operativo  
**Responsable:** Ignacio Teruel Cuartero  
**Periodo propuesto:** 15/12/2026–28/12/2026 (14 días naturales)  
**Entrega del informe de cierre:** 29/12/2026  
**Esfuerzo estimado:** 16 horas  
**Repositorio:** https://github.com/Zanguango/SAPO  
**Tablero:** https://github.com/users/Zanguango/projects/1

## 1. Objetivo de la iteración

Completar los dos entregables de diseño que siguen pendientes y que son requisitos explícitos de la asignatura: la justificación formal de la normalización del modelo completo en 1FN, 2FN y 3FN, y el modelado de las interfaces de al menos el 50 % del producto junto con las salidas de los informes y la estadística.

Se prioriza este trabajo antes de ampliar la implementación funcional para respetar la indicación del profesor de diseñar primero, construir después y mejorar iterativamente. El Sprint 3 no incorpora CRUD ni funcionalidades de negocio nuevas.

## 2. Incremento esperado

Al cierre se espera disponer de:

- Una matriz documentada para las 24 relaciones del modelo, con atributos, claves primarias/candidatas y dependencias funcionales relevantes.
- Una justificación explícita de 1FN, 2FN y 3FN por relación, o una lista de excepciones con su tratamiento propuesto.
- Un análisis específico de los campos JSONB de AUDITORIA y EJECUCION_PROCESO respecto a la atomicidad de 1FN.
- Un inventario de las pantallas previstas para el producto y una selección identificada que alcance, como mínimo, el 50 % modelado.
- Wireframes/mockups de los flujos principales del incremento: autenticación y permisos, personas, incidencias, organización, seguimiento e informes/estadística.
- Modelado de las salidas de los dos informes y de la estadística, incluyendo campos, filtros y relaciones con los datos persistidos.
- Enlaces a los artefactos desde la documentación central, manteniendo docs/DATABASE_DESIGN.md como referencia única del modelo de datos.

## 3. Sprint Backlog

| ID | Elemento | Tipo | Estimación |
|---|---|---|---:|
| SAPO-031 (#52) | Justificar la normalización del modelo completo en 1FN, 2FN y 3FN | Historia de usuario | 8 h |
| SAPO-032 (#53) | Modelar las interfaces del 50 % del producto y las salidas | Historia de usuario | 8 h |
| **Total** | **2 historias** |  | **16 h** |

Las dos historias pertenecen al Product Backlog. Las descomposiciones siguientes son tareas técnicas del Sprint Backlog y no deben añadirse como elementos al Product Backlog.

## 4. Descomposición y estimaciones

### SAPO-031 (#52) — Normalización (8 h)

| Tarea | Trabajo | Estimación |
|---|---|---:|
| T1 | Contrastar el esquema SQL canónico y el inventario de las 24 tablas con docs/DATABASE_DESIGN.md. | 1 h |
| T2 | Identificar atributos, claves primarias/candidatas y dependencias funcionales por relación. | 2 h |
| T3 | Justificar 1FN, incluida la atomicidad de atributos y el análisis explícito de JSONB en AUDITORIA y EJECUCION_PROCESO. | 2 h |
| T4 | Justificar 2FN y 3FN por relación; identificar dependencias parciales/transitivas o excepciones. | 2 h |
| T5 | Revisar la coherencia entre matriz, modelo SQL y decisiones de diseño; incorporar conclusiones en docs/DATABASE_DESIGN.md. | 1 h |
| **Total** |  | **8 h** |

**Criterios de aceptación:** están analizadas las 24 relaciones; se identifican atributos, claves y dependencias relevantes; se justifica cada forma normal o se explican las excepciones; el análisis JSONB no se omite; la documentación queda enlazada desde el diseño de datos.

No se modificará el esquema SQL solo para que la documentación parezca normalizada. Cualquier cambio de modelo requerirá justificación, historia/requisito, migración versionada y validación.

### SAPO-032 (#53) — Interfaces y salidas (8 h)

| Tarea | Trabajo | Estimación |
|---|---|---:|
| T1 | Inventariar pantallas del producto completo y señalar de forma verificable cuáles componen al menos el 50 %. | 1 h |
| T2 | Definir navegación, roles, campos, acciones y validaciones de autenticación, personas, incidencias y organización. | 2 h |
| T3 | Elaborar wireframes/mockups de los flujos seleccionados y sus estados principales. | 2 h |
| T4 | Modelar las salidas de los dos informes y la estadística: filtros, columnas, agrupaciones, detalle y totales. | 2 h |
| T5 | Contrastar los artefactos con Product Backlog, modelo de datos y arquitectura; enlazarlos desde la documentación. | 1 h |
| **Total** |  | **8 h** |

**Criterios de aceptación:** existe un inventario completo; el 50 % modelado queda identificado y es comprobable; se representan los flujos principales seleccionados; los dos informes y la estadística tienen salidas definidas; los diseños son coherentes con las historias, permisos y modelo de datos.

## 5. Calendario de trabajo por días

La dedicación estimada es de 16 horas. Para repartirla sin cargar demasiado cada jornada, se organizan nueve sesiones de entre 1 h 30 min y 2 h. Los sábados y domingos quedan libres. También se deja libre el 25/12 por Navidad.

| Fecha | Dedicación | Trabajo previsto |
|---|---:|---|
| Martes 15/12 | 1 h 30 min | **#52 T1 (1 h):** contrastar el esquema SQL y el inventario de las 24 tablas. **#52 T2 (30 min):** comenzar el inventario de atributos y claves. |
| Miércoles 16/12 | 1 h 30 min | **#52 T2 (1 h 30 min):** revisar atributos, claves y dependencias funcionales de `TIPO_INCIDENTE`, `ESTADO_INCIDENTE` y `TRANSICION_ESTADO_INCIDENTE` (tablas 11–13). |
| Jueves 17/12 | 1 h 30 min | **#52 T3 (1 h 30 min):** revisar 1FN y la atomicidad de los atributos; empezar el análisis específico de JSONB. |
| Viernes 18/12 | 1 h 30 min | **#52 T3 (30 min):** terminar el análisis de 1FN/JSONB. **#52 T4 (1 h):** comenzar la revisión de 2FN y 3FN. |
| Sábado 19/12 y domingo 20/12 | Descanso | Sin trabajo planificado. |
| Lunes 21/12 | 2 h | **#52 T4 (1 h):** completar la revisión de 2FN y 3FN. **#52 T5 (1 h):** revisar coherencia e incorporar la matriz y conclusiones en docs/DATABASE_DESIGN.md. |
| Martes 22/12 | 2 h | **#53 T1 (1 h):** inventariar todas las pantallas y calcular la cobertura. **#53 T2 (1 h):** comenzar navegación, roles, campos, acciones y validaciones. |
| Miércoles 23/12 | 2 h | **#53 T2 (1 h):** completar la definición de los flujos. **#53 T3 (1 h):** comenzar wireframes/mockups. |
| Jueves 24/12 | 2 h | **#53 T3 (1 h):** completar wireframes/mockups principales. **#53 T4 (1 h):** comenzar el diseño de las salidas de informes y estadística. |
| Viernes 25/12 | Descanso | Navidad. Sin trabajo planificado. |
| Sábado 26/12 y domingo 27/12 | Descanso | Sin trabajo planificado. |
| Lunes 28/12 | 2 h | **#53 T4 (1 h):** completar las salidas de los dos informes y la estadística. **#53 T5 (1 h):** revisar la coherencia con backlog, modelo de datos y arquitectura; enlazar artefactos y preparar evidencias de cierre. |
| **Total** | **16 h** | **#52: 8 h · #53: 8 h** |

La distribución por día es orientativa dentro de cada bloque, pero se mantiene el total estimado de cada historia y el periodo del sprint. Si una tarea requiere más tiempo del previsto, se anotará el tiempo real y se revisará el alcance antes de darla por terminada; no se ocultarán desviaciones para ajustar el registro a la estimación.

**Ritmo recomendado:** una sesión al día, sin recuperar trabajo durante los fines de semana. Al terminar cada sesión, actualizar el registro de trabajo con lo que realmente se haya completado, el tiempo dedicado y la evidencia disponible.

## 6. Validación y Definition of Done

- La normalización se revisará contra el SQL canónico y las 24 relaciones reales; no se aceptará un análisis basado solo en el número de tablas o claves.
- La cobertura del 50 % se comprobará comparando el inventario total de pantallas con las pantallas efectivamente modeladas.
- Los diseños de informes y estadística se contrastarán con las historias SAPO-020, SAPO-021 y SAPO-022.
- Cada artefacto tendrá ubicación versionada, versión/fecha y enlace desde la documentación principal.
- Las issues solo se cerrarán cuando los criterios estén satisfechos y las evidencias estén incorporadas.

## 7. Riesgos y límites

- La revisión de 24 tablas y dependencias funcionales puede revelar casos que requieran una explicación más profunda. No ocultar excepciones para forzar una conclusión de cumplimiento.
- El análisis JSONB puede concluir que algún atributo requiere descomposición o una justificación de diseño específica; cualquier cambio debe pasar por control de cambios.
- El periodo incluye Nochebuena y Navidad. Se ha dejado el 25/12 y los fines de semana sin sesiones; las 16 horas se concentran en nueve jornadas entre el 15 y el 28/12.
- No se iniciará la implementación funcional de las interfaces como sustituto de su modelado.

## 8. Enlaces

- [GitHub Projects](https://github.com/users/Zanguango/projects/1)
- [Repositorio](https://github.com/Zanguango/SAPO)
- [Product Backlog](https://github.com/Zanguango/SAPO/blob/main/docs/PRODUCT_BACKLOG.md)
- [Diseño de datos](https://github.com/Zanguango/SAPO/blob/main/docs/DATABASE_DESIGN.md)
- [SAPO-031 (#52)](https://github.com/Zanguango/SAPO/issues/52)
- [SAPO-032 (#53)](https://github.com/Zanguango/SAPO/issues/53)

---

**Límite del prototipo:** S.A.P.O. utiliza exclusivamente datos ficticios; no se conecta a sistemas reales ni se despliega en producción.


## 9. Entregables y trazabilidad del sprint

La planificación y el cierre seguirán la [checklist de entregables mínimos por sprint](SPRINT_DELIVERABLES_CHECKLIST.md). El registro cronológico de ejecución, con el calendario diario y espacios para anotar el tiempo real, se mantendrá en [docs/SPRINT_3_WORKLOG.md](SPRINT_3_WORKLOG.md). Al cierre se generará `docs/SPRINT_3_CLOSURE_REPORT.md` y el PDF VIU contendrá la planificación de Sprint 4 a partir de una página nueva.

El guion del vídeo de Sprint 3 incluirá las pantallas, locución y marcas de tiempo, además del anexo exacto de comandos PowerShell/CMD y consultas SQL que se utilicen en la demostración.
