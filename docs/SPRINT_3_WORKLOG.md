# Registro de trabajo — Sprint 3

**Proyecto:** S.A.P.O. — Sistema Avanzado Policial Operativo  
**Asignatura:** Proyecto de Ingeniería de Software (47GIIN) — VIU  
**Periodo:** 15/12/2026–28/12/2026  
**Cierre previsto:** 28/12/2026  
**Informe y vídeo:** 29/12/2026  
**Repositorio:** https://github.com/Zanguango/SAPO  
**Tablero:** https://github.com/users/Zanguango/projects/1

Este registro se actualiza al terminar cada sesión. Las horas reales se anotan como aproximaciones cuando no se ha llevado un cronometraje; no se deducen de las estimaciones. Los fines de semana y el 25/12 quedan reservados para descanso.

## 1. Sprint Backlog comprometido/propuesto

| ID | Elemento | Estimación | Resultado al inicio |
|---|---|---:|---|
| SAPO-031 (#52) | Justificación formal 1FN–3FN para las 25 relaciones y normalización controlada de JSONB | 10 h | En curso |
| SAPO-032 (#53) | Diseño de interfaces del 50 % y salidas de informes/estadística | 8 h | Pendiente |
| **Total** | **2 historias** | **18 h** | **Sprint iniciado** |

La planificación detallada está en [SPRINT_3_PLAN.md](SPRINT_3_PLAN.md). Si la aprobación docente de la planificación se recibe después del inicio previsto, se actualizará el estado documental sin afirmar una aprobación anterior a la fecha real.

## 2. Calendario y registro diario

| Fecha | Trabajo previsto / realizado | Estimación de la sesión | Tiempo real | Estado / evidencia | Incidencias |
|---|---|---:|---:|---|---|
| 15/12/2026 | Contraste del inventario y análisis inicial de las relaciones 1–4. Creación de la matriz. | 1 h 30 min previstas | 1 h (aprox. retrospectiva) | Matriz inicial versionada y enlazada desde DATABASE_DESIGN.md. | Sin incidencias; no se modificó PostgreSQL. |
| 15/12/2026 | Adelanto del análisis de las tablas de historial 5–7, previsto inicialmente para el 16/12. | No previsto inicialmente | 1 h (aprox. retrospectiva) | Atributos, claves candidatas temporales, dependencias y reglas de integridad incorporadas a NORMALIZATION_MATRIX.md. | Sin incidencias; no se modificó PostgreSQL. |
| 15/12/2026 | Adelanto de #52 T2 para las relaciones 8–10, previstas inicialmente para el 16/12. | 1 h 30 min previstas para el bloque del 16/12 | 1 h (aprox. retrospectiva) | Análisis inicial de PERSONA, TIPO_ANTECEDENTE y ANTECEDENTE incorporado a NORMALIZATION_MATRIX.md. | Sin incidencias; no se modificó PostgreSQL. |
| 16/12/2026 | #52 T2: bloque previsto para TIPO_INCIDENTE, ESTADO_INCIDENTE y TRANSICION_ESTADO_INCIDENTE (tablas 11–13); completado finalmente el 18/12. | 1 h 30 min | Pendiente de confirmar | Véase registro del 18/12; análisis inicial incorporado a NORMALIZATION_MATRIX.md. | La sesión se desplazó para completar el bloque antes de continuar con T3. |
| 17/12/2026 | #52 T3: revisar atomicidad/1FN y comenzar análisis específico de JSONB. | 1 h 30 min | Pendiente de registrar | Pendiente | — |
| 18/12/2026 | #52 T2 (reprogramada): análisis inicial de TIPO_INCIDENTE, ESTADO_INCIDENTE y TRANSICION_ESTADO_INCIDENTE (tablas 11–13), y comienzo de T3 con la revisión de JSONB. | 1 h 30 min previstas para el bloque original; dedicación real: 1 h 30 min (aprox.) para la sesión conjunta | 1 h 30 min (aprox.) | NORMALIZATION_MATRIX.md y DATABASE_DESIGN.md; avances registrados en issue #52. | Se priorizó completar las tablas 11–13 y empezar el análisis de atomicidad JSONB; T3 no queda cerrada. |
| 18/12/2026 | Segunda sesión: #52 T2/T4, análisis inicial de las relaciones 14–24 y revisión de consistencia documental de la matriz, claves e índices. | No prevista inicialmente como bloque separado | 1 h 30 min (aprox.) | Matriz contrastada con las 24 relaciones iniciales (antes de añadir AUDITORIA_CAMPO); README y DATABASE_DESIGN.md actualizados. | Se completa la primera pasada documental; quedan pendientes la revisión cruzada final y la decisión sobre JSONB. |
| 19–20/12/2026 | Descanso | — | — | No planificado | — |
| 21/12/2026 | Final de T4 y T5: coherencia y actualización de DATABASE_DESIGN.md. | 2 h | Pendiente de registrar | Pendiente | — |
| 22/12/2026 | #53 T1 y comienzo de T2: inventario de pantallas y navegación. | 2 h | Pendiente de registrar | Pendiente | — |
| 23/12/2026 | Final de T2 y comienzo de T3: roles, campos, acciones y wireframes. | 2 h | Pendiente de registrar | Pendiente | — |
| 24/12/2026 | Final de T3 y comienzo de T4: wireframes y salidas de informes/estadística. | 2 h | Pendiente de registrar | Pendiente | — |
| 25/12/2026 | Descanso por Navidad | — | — | No planificado | — |
| 26–27/12/2026 | Descanso | — | — | No planificado | — |
| 28/12/2026 | Final de T4 y T5: salidas, revisión de coherencia y evidencias. | 2 h | Pendiente de registrar | Pendiente | — |
| **Total planificado** |  | **18 h** | **6 h confirmadas aprox.** |  |  |

## 3. Registro de ejecución

Añadir una entrada al finalizar cada sesión:

| Fecha | Historia/tarea | Trabajo realizado | Tiempo real | Evidencia / commit | Incidencias |
|---|---|---|---:|---|---|
| 15/12/2026 | SAPO-031 (#52), T1/T2 parcial | Contraste del inventario y análisis inicial de atributos, claves y dependencias de ORGANIZACION, UNIDAD_ORGANIZATIVA, PERFIL y USUARIO. | 1 h (aprox.) | `NORMALIZATION_MATRIX.md`, `DATABASE_DESIGN.md`. | Sin incidencias; sin cambios en PostgreSQL. |
| 15/12/2026 | SAPO-031 (#52), adelanto de T2 | Análisis de las tablas 5–7: claves candidatas temporales derivadas de EXCLUDE, dependencias y reglas de integridad. | 1 h (aprox.) | `NORMALIZATION_MATRIX.md`, SQL canónico; commit `6780302` y revisiones posteriores. | Sin incidencias; sin cambios en PostgreSQL. |
| 15/12/2026 | SAPO-031 (#52), adelanto de T2 | Análisis de las tablas 8–10: atributos, claves alternativas normalizadas, dependencias y reglas de integridad. | 1 h (aprox.) | `NORMALIZATION_MATRIX.md`, SQL canónico; commit `a87080d`. | Sin incidencias; sin cambios en PostgreSQL. |
| 16/12/2026 | Pendiente |  |  |  |  |
| 17/12/2026 | Pendiente |  |  |  |  |
| 18/12/2026 | SAPO-031 (#52), T2 (reprogramada) | Análisis inicial de las relaciones 11–13: atributos, claves candidatas, dependencias funcionales, formas normales y reglas de integridad; contraste con SQL canónico. | Incluido en la sesión conjunta de 1 h 30 min (sin desglose por tarea) | `NORMALIZATION_MATRIX.md`, `DATABASE_DESIGN.md`; commit `9246391` y `24f17f0`. | Sin modificaciones de la base de datos. |
| 18/12/2026 | SAPO-031 (#52), T3 (inicio) | Revisión inicial de atomicidad de `AUDITORIA.valores_anteriores`, `AUDITORIA.valores_nuevos` y `EJECUCION_PROCESO.resultado`; identificación de límites del DDL y alternativas de tratamiento. | Incluido en la sesión conjunta de 1 h 30 min (sin desglose por tarea) | `NORMALIZATION_MATRIX.md`, `DATABASE_DESIGN.md`; commits `3378246` y `c360a16`. | Se deja decisión pendiente; no se modifica el SQL. |
| 18/12/2026 | SAPO-031 (#52), T2 (continuación) | Análisis inicial de UBICACION, INCIDENTE y VINCULACION_PERSONA_INCIDENTE (tablas 14–16): atributos, claves, dependencias, formas normales e índices parciales. | Incluido en la segunda sesión conjunta de 1 h 30 min (sin desglose por tarea) | `NORMALIZATION_MATRIX.md`, `DATABASE_DESIGN.md`; commit `b4bfda4`. | Sin modificaciones de la base de datos. |
| 18/12/2026 | SAPO-031 (#52), T2 (continuación) | Análisis inicial de ASIGNACION_INCIDENTE, DOCUMENTO_ASOCIADO y AVISO_SEGUIMIENTO (tablas 17–19): atributos, claves, dependencias, restricciones de destino y unicidad parcial. | Incluido en la segunda sesión conjunta de 1 h 30 min (sin desglose por tarea) | `NORMALIZATION_MATRIX.md`, `DATABASE_DESIGN.md`; commit `d170576`. | Sin modificaciones de la base de datos. |
| 18/12/2026 | SAPO-031 (#52), T2/T3 (continuación) | Análisis inicial de AUDITORIA, EJECUCION_PROCESO y ALERTA_TECNICA (tablas 20–22): claves, dependencias, índices parciales y revisión específica de los campos JSONB. | Incluido en la segunda sesión conjunta de 1 h 30 min (sin desglose por tarea) | `NORMALIZATION_MATRIX.md`, `DATABASE_DESIGN.md`; commit `970fee7`. | La atomicidad JSONB queda pendiente de decisión; sin modificaciones de la base de datos. |
| 18/12/2026 | SAPO-031 (#52), T2 (continuación) | Análisis inicial de ACTUACION_ALERTA y CONFIGURACION_UMBRAL (tablas 23–24): claves, dependencias, unicidad de la versión y reglas de inmutabilidad. | Incluido en la segunda sesión conjunta de 1 h 30 min (sin desglose por tarea) | `NORMALIZATION_MATRIX.md`, `DATABASE_DESIGN.md`; commit `9e7a039`. | Sin modificaciones de la base de datos. |
| 18/12/2026 | SAPO-031 (#52), T3/T4 (revisión cruzada) | Comparación campo por campo de las 187 columnas del esquema previo (24 relaciones) con sus fichas; revisión de 1FN–3FN, claves compuestas y restricciones únicas; formulación de la propuesta de cambio JSONB conforme a SAPO-018/019. | Pendiente de confirmar | `NORMALIZATION_MATRIX.md`, `DATABASE_DESIGN.md`; commit `2dc6e92` y actualización posterior. | Se documenta la propuesta; la modificación se registra después como T6, sin aplicar a sapo_db. |
| 18/12/2026 | SAPO-031 (#52), T6 (preparación de cambio) | Actualización del SQL canónico, migración versionada de AUDITORIA a AUDITORIA_CAMPO, retirada de EJECUCION_PROCESO.resultado, fixtures y pruebas positivas/negativas, y adaptación de documentación/criterios. | Pendiente de confirmar | `SAPO_SCHEMA.sql`, `20261218_normalizar_jsonb_auditoria.sql`, pruebas de migración y CHANGE_REQUEST_20261218_JSONB_AUDITORIA.md; commits `f82e7b6`, `8419ca4`, `39711d1` y posteriores. | No se ha ejecutado en sapo_db ni en la base histórica. La creación del esquema, la batería principal y la migración positiva/negativa han pasado en GitHub Actions #35, incluida la comparación exacta de cada valor migrado con su snapshot de origen. |
| 18/12/2026 | SAPO-031 (#52), segunda sesión conjunta | Análisis inicial de las relaciones 14–24 y revisión documental transversal: inventario completo, justificaciones 1FN–3FN de las primeras cuatro tablas, índices UNIQUE, restricciones EXCLUDE y actualización de README/DATABASE_DESIGN. | 1 h 30 min (aprox., retrospectiva) | `NORMALIZATION_MATRIX.md`, `DATABASE_DESIGN.md`, `README.md`; commits `b4bfda4`, `d170576`, `970fee7`, `9e7a039`, `6553920` y posteriores. | Tiempo registrado como una sola sesión; no se reparte artificialmente entre subbloques. Sin cambios en PostgreSQL. |
| 18/12/2026 | SAPO-031 (#52), T2/T4 (revisión documental) | Comprobación de inventario y secciones 1–24, corrección de las justificaciones 1FN–3FN de las primeras cuatro relaciones, contraste de índices UNIQUE y restricciones EXCLUDE, y actualización de README/DATABASE_DESIGN. | Incluido en la segunda sesión conjunta de 1 h 30 min (sin desglose por tarea) | `NORMALIZATION_MATRIX.md`, `DATABASE_DESIGN.md`, `README.md`; commits `6553920`, `9e7a039` y posteriores. | Se completa la primera pasada documental; queda pendiente la revisión cruzada final y la decisión JSONB. |
| 21/12/2026 | Pendiente |  |  |  |  |
| 22/12/2026 | Pendiente |  |  |  |  |
| 23/12/2026 | Pendiente |  |  |  |  |
| 24/12/2026 | Pendiente |  |  |  |  |
| 28/12/2026 | Pendiente |  |  |  |  |

## 4. Desviaciones, decisiones y problemas

Registrar aquí cualquier diferencia respecto a la planificación: tareas que hayan requerido más o menos tiempo, dependencias, cambios aprobados, bloqueos y su impacto. Si se modifica el alcance, enlazar la issue o solicitud de cambio correspondiente.

**Incidencias registradas a 18/12/2026:** no se han producido bloqueos ni se ha modificado la base de datos. Se adelantó el análisis de las relaciones 5–7 y 8–10. El 18/12 se completó el análisis inicial de las relaciones 11–13 y se inició la revisión JSONB, con 1 h 30 min retrospectivas aproximadas para esa sesión conjunta. En sesiones posteriores del mismo día se documentó el análisis inicial de las relaciones 14–24 (bloques 14–16, 17–19, 20–22 y 23–24). También se completó una revisión de estructura que añadió justificación explícita 1FN–3FN a las cuatro primeras relaciones y verificó la cobertura de índices UNIQUE y restricciones EXCLUDE. La segunda sesión conjunta dedicada a los bloques 14–24 y a la revisión de consistencia documental se registra retrospectivamente con 1 h 30 min aproximadas, sin desglose artificial entre tareas. El 18/12/2026 se añadió T6 a SAPO-031 con una estimación de 2 h para la migración versionada y sus pruebas, con distribución prevista entre el 22 y el 23/12. El tiempo real de preparación de T6 queda pendiente de confirmar y no se suma al total ejecutado. En la revisión cruzada previa al cambio se comprobó la cobertura de 187/187 columnas del esquema inicial de 24 relaciones. Tras la decisión aprobada se añadió AUDITORIA_CAMPO y se retiró EJECUCION_PROCESO.resultado; el esquema canónico actualizado contiene 25 tablas y 191 columnas. La creación limpia, la batería de integridad, los casos de migración JSONB positivos/negativos y los diagnósticos de solo lectura pasaron en GitHub Actions #35, incluida la comparación exacta de cada valor migrado con el snapshot de origen. El tiempo real de preparación de T6 sigue pendiente de confirmar.

## 5. Validación y Definition of Done

Este apartado se completará al cierre con:
- evidencias de la matriz de normalización y su contraste con las 25 relaciones del esquema canónico actualizado;
- comprobación del análisis de JSONB y de las justificaciones 1FN–3FN;
- inventario total de pantallas y cálculo verificable del 50 % modelado;
- wireframes/mockups y diseños de las salidas de dos informes y una estadística;
- revisión de coherencia con Product Backlog, arquitectura y modelo de datos;
- confirmación de criterios de aceptación y enlaces a los artefactos versionados.

No marcar una historia como finalizada ni cerrar su issue hasta que sus criterios de aceptación y evidencias estén completos.

## 6. Documentación relacionada

- [Planificación del Sprint 3](SPRINT_3_PLAN.md).
- [Checklist de entregables por sprint](SPRINT_DELIVERABLES_CHECKLIST.md).
- [Diseño de datos](DATABASE_DESIGN.md).
- [Arquitectura](ARCHITECTURE.md).
- [Product Backlog](PRODUCT_BACKLOG.md).
- [Issue SAPO-031 (#52)](https://github.com/Zanguango/SAPO/issues/52).
- [Issue SAPO-032 (#53)](https://github.com/Zanguango/SAPO/issues/53).
