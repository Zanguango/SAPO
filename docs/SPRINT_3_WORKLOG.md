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
| 18/12/2026 | SAPO-031 (#52), T6: ensayo local completo de la migración JSONB en copia restaurada y verificaciones posteriores. | 2 h (aprox. retrospectiva) | 2 h (aprox.) | Backup Custom de 168 KB; diagnóstico previo 12/12 OK; migración con COMMIT; auditoría estructural de 621 filas; batería funcional con ROLLBACK; comparación de 24 tablas y 20 registros de catálogo; comprobación final de sapo_db. Véase [informe del ensayo local](MIGRACION_NORMALIZACION_JSONB_COPIA.md). | Se migró únicamente sapo_db_jsonb_prueba_20261218. sapo_db conserva 24 tablas/187 columnas y no se renombró ninguna base. |
| 18/12/2026 | SAPO-032 (#53), T1 adelantada: inventario de las vistas del producto y selección de pantallas para modelado. | 1 h estimada | Incluido en sesión conjunta T1–T5 (mínimo 6 h; sin desglose) | [UI_SCREEN_INVENTORY.md](UI_SCREEN_INVENTORY.md): 28 vistas inventariadas; 14 seleccionadas para modelado (50,0 %). | T1 se adelanta desde el 22/12 para dejar fijada la cobertura antes de diseñar. |
| 18/12/2026 | SAPO-032 (#53), T2 (diseño de navegación y permisos) | 2 h previstas | Incluido en sesión conjunta T1–T5 (mínimo 6 h; sin desglose) | [UI_FLOWS_AND_FIELDS.md](UI_FLOWS_AND_FIELDS.md): flujos, perfiles propuestos ADMINISTRADOR/AGENTE, matriz de permisos y definición de campos, acciones y validaciones de las 14 vistas seleccionadas. | Documento preparado para revisión; no implica que la autenticación o autorización estén implementadas. |
| 18/12/2026 | SAPO-032 (#53), T3 adelantada: wireframes de baja fidelidad | 2 h estimadas en la planificación | Incluido en sesión conjunta T1–T5 (mínimo 6 h; sin desglose) | [UI_WIREFRAMES.md](UI_WIREFRAMES.md): 14 vistas representadas con el marco de navegación y sus controles principales. | Wireframes revisados visualmente; se detectaron desviaciones de alineación en algunas líneas del marco ASCII, corregidas y verificadas en los 15 bloques. |
| 18/12/2026 | SAPO-032 (#53), T4 adelantada: definición de salidas de reportes y estadística | 2 h estimadas en la planificación | Incluido en sesión conjunta T1–T5 (mínimo 6 h; sin desglose) | [UI_REPORT_OUTPUTS.md](UI_REPORT_OUTPUTS.md): filtros, fuentes, columnas, agrupaciones, detalle, totales, fórmulas y reglas de validación de S26, S27 y S28. | Definición revisada en T5; las pruebas de resultados quedan para la implementación. |
| 18/12/2026 | SAPO-032 (#53), T5 adelantada: revisión de coherencia de los artefactos | 1 h estimada en la planificación | Incluido en sesión conjunta T1–T5 (mínimo 6 h; sin desglose) | Contraste de UI_SCREEN_INVENTORY.md, UI_FLOWS_AND_FIELDS.md, UI_WIREFRAMES.md y UI_REPORT_OUTPUTS.md con Product Backlog, PROJECT_BASELINE, ARCHITECTURE, DATABASE_DESIGN y SQL canónico. | Sin ampliaciones de alcance; revisión cruzada completada. La decisión de perfiles permanece como propuesta para SAPO-005. |
| 19–20/12/2026 | Descanso | — | — | No planificado | — |
| 21/12/2026 | Revisión de coherencia de SAPO-031 y preparación de evidencias del incremento. | 2 h | Pendiente de registrar | Matriz, DATABASE_DESIGN.md e informe del ensayo JSONB. | Revisar los criterios de SAPO-031 que sigan pendientes; no reabrir el cambio de base activa. |
| 22/12/2026 | Revisión final de flujos, roles y campos de SAPO-032. | 1 h | Pendiente de registrar | UI_FLOWS_AND_FIELDS.md y SECURITY_CHECKLIST.md. | Ajustar los artefactos si la revisión detecta incoherencias. |
| 23/12/2026 | Revisión de wireframes y salidas. | 2 h | Pendiente de registrar | UI_WIREFRAMES.md y UI_REPORT_OUTPUTS.md. | Comprobar estados vacíos, errores, permisos y totales con el flujo documentado. |
| 24/12/2026 | Ajustes y cierre de coherencia de SAPO-032. | 2 h | Pendiente de registrar | Artefactos de diseño de SAPO-032 y checklist de entregables. | Mantener solo datos y ejemplos ficticios; no ampliar el alcance. |
| 25/12/2026 | Descanso por Navidad | — | — | No planificado | — |
| 26–27/12/2026 | Descanso | — | — | No planificado | — |
| 28/12/2026 | Revisión final del Sprint 3, cierre de evidencias y preparación del informe. | 2 h | Pendiente de registrar | Worklog, issues, artefactos y validación de Definition of Done. | No cerrar SAPO-031/032 si faltan criterios o evidencias. |
| **Total planificado** |  | **18 h** | **Al menos 14 h registradas (aprox.)** |  |  |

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
| 18/12/2026 | SAPO-031 (#52), T6 (preparación de cambio) | Actualización del SQL canónico, migración versionada de AUDITORIA a AUDITORIA_CAMPO, retirada de EJECUCION_PROCESO.resultado, fixtures y pruebas positivas/negativas, y adaptación de documentación/criterios. | Pendiente de confirmar | `SAPO_SCHEMA.sql`, `20261218_normalizar_jsonb_auditoria.sql`, pruebas de migración y CHANGE_REQUEST_20261218_JSONB_AUDITORIA.md; commits `f82e7b6`, `8419ca4`, `39711d1` y posteriores. | No se ha ejecutado en sapo_db ni en la base histórica. La creación del esquema, la batería principal y la migración positiva/negativa han pasado en GitHub Actions #36, incluida la comparación exacta de cada valor migrado con su snapshot de origen. |
| 18/12/2026 | SAPO-031 (#52), T6 (ensayo local en copia restaurada) | Backup completo de `sapo_db`, restauración en `sapo_db_jsonb_prueba_20261218`, diagnóstico previo, ejecución de la migración JSONB, auditoría de estructura, batería de integridad, comparación de recuentos/catálogos y comprobación de que la base de desarrollo no cambió. | 2 h (aprox. retrospectiva; dedicación declarada para el ensayo local) | [Informe del ensayo local](MIGRACION_NORMALIZACION_JSONB_COPIA.md); backup externo `sapo_db_pre_jsonb_20261218.backup`; CSV locales de auditoría y comparación; CI [#36](https://github.com/Zanguango/SAPO/actions/runs/50314667182). | Migración terminada con COMMIT únicamente en la copia temporal. Batería de integridad terminada con ROLLBACK. Los recuentos de las 24 tablas compartidas y los 20 registros de catálogo coinciden; `sapo_db` conserva 24 tablas/187 columnas. `AUDITORIA` estaba vacía, por lo que la conversión de snapshots reales no se ejercitó con datos locales; sí se verificó con fixture en CI. |
| 18/12/2026 | SAPO-032 (#53), T1 (inventario de pantallas) | Identificación de las vistas del producto completo, clasificación por alcance, selección de las vistas a modelar y cálculo de la cobertura. | Incluido en sesión conjunta T1–T5 (mínimo 6 h; sin desglose) | [UI_SCREEN_INVENTORY.md](UI_SCREEN_INVENTORY.md): 28 vistas inventariadas; 14 seleccionadas (50,0 %). | Inventario documentado y coherente con la línea base. |
| 18/12/2026 | SAPO-032 (#53), T2 (navegación, roles, campos y validaciones) | Definición de la ruta principal de navegación, propuesta de dos perfiles diferenciados, matriz de acceso y especificación de campos, acciones y validaciones para las vistas seleccionadas. | Incluido en sesión conjunta T1–T5 (mínimo 6 h; sin desglose) | [UI_FLOWS_AND_FIELDS.md](UI_FLOWS_AND_FIELDS.md). | Diseño documentado; ADMINISTRADOR/AGENTE es una propuesta para SAPO-005, no una autorización implementada. |
| 18/12/2026 | SAPO-032 (#53), T3 (wireframes de baja fidelidad) | Maquetación esquemática de las 14 vistas seleccionadas, con componentes, campos, acciones y navegación común; incorporación de estados transversales de interacción. | Incluido en sesión conjunta T1–T5 (mínimo 6 h; sin desglose) | [UI_WIREFRAMES.md](UI_WIREFRAMES.md). | Wireframes revisados en T5 y contrastados con T2; se mantienen en baja fidelidad. |
| 18/12/2026 | SAPO-032 (#53), T4 (salidas de reportes y estadística) | Definición de filtros, fuentes de datos, columnas, agrupaciones, detalle, totales y fórmulas de los dos reportes y la estadística. | Incluido en sesión conjunta T1–T5 (mínimo 6 h; sin desglose) | [UI_REPORT_OUTPUTS.md](UI_REPORT_OUTPUTS.md). | Salidas revisadas contra SAPO-020/021/022 y el modelo; pruebas de resultado pendientes de la implementación. |
| 18/12/2026 | SAPO-032 (#53), T5 (revisión cruzada) | Contraste del inventario, flujos, wireframes y salidas con Product Backlog, línea base, arquitectura, modelo de datos y esquema SQL. | Incluido en sesión conjunta T1–T5 (mínimo 6 h; sin desglose) | Los cuatro artefactos UI enlazados desde README y el Sprint 3; revisión registrada en issue #53. | No se detectaron ampliaciones de alcance; las consultas y pruebas de datos se realizarán durante la implementación. |
| 18/12/2026 | SAPO-031 (#52), segunda sesión conjunta | Análisis inicial de las relaciones 14–24 y revisión documental transversal: inventario completo, justificaciones 1FN–3FN de las primeras cuatro tablas, índices UNIQUE, restricciones EXCLUDE y actualización de README/DATABASE_DESIGN. | 1 h 30 min (aprox., retrospectiva) | `NORMALIZATION_MATRIX.md`, `DATABASE_DESIGN.md`, `README.md`; commits `b4bfda4`, `d170576`, `970fee7`, `9e7a039`, `6553920` y posteriores. | Tiempo registrado como una sola sesión; no se reparte artificialmente entre subbloques. Sin cambios en PostgreSQL. |
| 18/12/2026 | SAPO-032 (#53), T1–T5 (sesión conjunta) | Trabajo conjunto de inventario de las 28 vistas y selección de 14 (50,0 %), definición de navegación/permisos/campos/validaciones, elaboración de 14 wireframes, diseño de las salidas de S26–S28 y revisión cruzada con backlog, arquitectura y modelo de datos. | Al menos 6 h (aprox. retrospectiva; dedicación declarada por el responsable, sin desglose artificial) | [UI_SCREEN_INVENTORY.md](UI_SCREEN_INVENTORY.md), [UI_FLOWS_AND_FIELDS.md](UI_FLOWS_AND_FIELDS.md), [UI_WIREFRAMES.md](UI_WIREFRAMES.md), [UI_REPORT_OUTPUTS.md](UI_REPORT_OUTPUTS.md); wireframes alineados en commit `83018ec`. | Las cinco tareas se registran como una sesión conjunta para evitar inventar un reparto. Los ajustes posteriores se anotarán por separado. |
| 18/12/2026 | SAPO-031 (#52), T2/T4 (revisión documental) | Comprobación de inventario y secciones 1–24, corrección de las justificaciones 1FN–3FN de las primeras cuatro relaciones, contraste de índices UNIQUE y restricciones EXCLUDE, y actualización de README/DATABASE_DESIGN. | Incluido en la segunda sesión conjunta de 1 h 30 min (sin desglose por tarea) | `NORMALIZATION_MATRIX.md`, `DATABASE_DESIGN.md`, `README.md`; commits `6553920`, `9e7a039` y posteriores. | Se completa la primera pasada documental; queda pendiente la revisión cruzada final y la decisión JSONB. |
| 21/12/2026 | Pendiente |  |  |  |  |
| 22/12/2026 | Pendiente |  |  |  |  |
| 23/12/2026 | Pendiente |  |  |  |  |
| 24/12/2026 | Pendiente |  |  |  |  |
| 28/12/2026 | Pendiente |  |  |  |  |

## 4. Desviaciones, decisiones y problemas

Registrar aquí cualquier diferencia respecto a la planificación: tareas que hayan requerido más o menos tiempo, dependencias, cambios aprobados, bloqueos y su impacto. Si se modifica el alcance, enlazar la issue o solicitud de cambio correspondiente.

**Incidencias y decisiones registradas a 18/12/2026:** se adelantaron bloques del análisis de normalización y la revisión documental, con las aproximaciones retrospectivas indicadas en el calendario. La revisión cruzada previa al cambio comprobó la cobertura de 187/187 columnas del esquema inicial. El esquema canónico actualizado incorpora `AUDITORIA_CAMPO` y retira `EJECUCION_PROCESO.resultado`, con 25 tablas y 191 columnas. La CI #36 validó la creación del esquema, la batería funcional y los casos positivos/negativos de migración con fixtures. Además, el 18/12 se realizó el ensayo local completo en una copia restaurada, con una dedicación aproximada declarada de 2 h. El diagnóstico previo devolvió 12/12 reglas sin violaciones; la migración terminó con `COMMIT`; la auditoría estructural confirmó los recuentos esperados; y la batería funcional terminó correctamente con `ROLLBACK`. Los recuentos de las 24 tablas compartidas y los 20 registros de catálogo comparados coinciden con `sapo_db`. La tabla `AUDITORIA` estaba vacía en el origen, por lo que no había snapshots reales locales que convertir; la conservación exacta de valores se validó mediante la fixture de CI. La copia `sapo_db_jsonb_prueba_20261218` permanece como entorno de ensayo y no se ha promovido a base activa. `sapo_db` conserva el esquema previo de 24 tablas/187 columnas y `sapo_db_original_20261128` no se modificó. También se adelantaron y documentaron T1–T4 de SAPO-032: inventario de 28 vistas con 14 seleccionadas (50,0 %), flujos y campos, 14 wireframes de baja fidelidad y salidas de S26–S28. La revisión cruzada T5 contrastó estos artefactos con el Product Backlog, la línea base, la arquitectura y el modelo de datos. No se detectaron ampliaciones de alcance. Las consultas y pruebas de datos se mantienen como trabajo de implementación futuro. La dedicación retrospectiva de SAPO-032 T1–T5 se registra como un mínimo conjunto de 6 h, sin desglose artificial entre tareas; las sesiones del 22–24/12 quedan reservadas para revisión y ajustes.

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
- [Informe del ensayo local de normalización JSONB](MIGRACION_NORMALIZACION_JSONB_COPIA.md).
- [Inventario de pantallas y selección del 50 %](UI_SCREEN_INVENTORY.md).
- [Flujos, roles, campos y validaciones](UI_FLOWS_AND_FIELDS.md).
- [Arquitectura](ARCHITECTURE.md).
- [Product Backlog](PRODUCT_BACKLOG.md).
- [Issue SAPO-031 (#52)](https://github.com/Zanguango/SAPO/issues/52).
- [Issue SAPO-032 (#53)](https://github.com/Zanguango/SAPO/issues/53).
