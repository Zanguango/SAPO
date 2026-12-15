# Registro de trabajo — Sprint 3

**Proyecto:** S.A.P.O. — Sistema Avanzado Policial Operativo  
**Asignatura:** Proyecto de Ingeniería de Software (47GIIN) — VIU  
**Periodo:** 15/12/2026–28/12/2026  
**Cierre previsto:** 28/12/2026  
**Informe y vídeo:** 29/12/2026  
**Repositorio:** https://github.com/Zanguango/SAPO  
**Tablero:** https://github.com/users/Zanguango/projects/1

Este registro se inicia antes de ejecutar el trabajo. Las horas y actividades de la columna «real» se completarán al terminar cada sesión; no se deben rellenar por anticipado ni deducir a partir de las estimaciones. Los fines de semana y el 25/12 quedan reservados para descanso.

## 1. Sprint Backlog comprometido/propuesto

| ID | Elemento | Estimación | Resultado al inicio |
|---|---|---:|---|
| SAPO-031 (#52) | Justificación formal 1FN–3FN para las 24 relaciones | 8 h | Pendiente |
| SAPO-032 (#53) | Diseño de interfaces del 50 % y salidas de informes/estadística | 8 h | Pendiente |
| **Total** | **2 historias** | **16 h** | **No iniciado** |

La planificación detallada está en [SPRINT_3_PLAN.md](SPRINT_3_PLAN.md). Si la aprobación docente de la planificación se recibe después del inicio previsto, se actualizará el estado documental sin afirmar una aprobación anterior a la fecha real.

## 2. Calendario y registro diario

| Fecha | Trabajo previsto | Estimación de la sesión | Tiempo real | Estado / evidencia | Incidencias |
|---|---|---:|---:|---|---|
| 15/12/2026 | Contraste del inventario completo y análisis inicial de ORGANIZACION, UNIDAD_ORGANIZATIVA, PERFIL y USUARIO. Creación de la matriz. | 1 h 30 min previstas | 1 h (aprox. retrospectiva) | Inventario y matriz versionados. | Sin incidencias; no se modificó PostgreSQL. |
| 15/12/2026 | Adelanto del análisis de las tablas de historial (5–7), previsto inicialmente para el 16/12. | No previsto inicialmente | Pendiente de confirmar | Atributos, claves candidatas temporales, dependencias y reglas de integridad documentadas en NORMALIZATION_MATRIX.md. | Sin incidencias; no se modificó PostgreSQL. |
| 16/12/2026 | #52 T2: revisar `PERSONA`, `TIPO_ANTECEDENTE` y `ANTECEDENTE` | 1 h 30 min | Pendiente de registrar | Pendiente |
| 17/12/2026 | #52 T3: 1FN y atomicidad/JSONB | 1 h 30 min | Pendiente de registrar | Pendiente |
| 18/12/2026 | Final de #52 T3 (0,5 h) y comienzo de #52 T4 (1 h) | 1 h 30 min | Pendiente de registrar | Pendiente |
| 19–20/12/2026 | Descanso | — | — | No planificado |
| 21/12/2026 | Final de #52 T4 (1 h) y #52 T5 (1 h) | 2 h | Pendiente de registrar | Pendiente |
| 22/12/2026 | #53 T1 (1 h) y comienzo de #53 T2 (1 h) | 2 h | Pendiente de registrar | Pendiente |
| 23/12/2026 | Final de #53 T2 (1 h) y comienzo de #53 T3 (1 h) | 2 h | Pendiente de registrar | Pendiente |
| 24/12/2026 | Final de #53 T3 (1 h) y comienzo de #53 T4 (1 h) | 2 h | Pendiente de registrar | Pendiente |
| 25/12/2026 | Descanso por Navidad | — | — | No planificado |
| 26–27/12/2026 | Descanso | — | — | No planificado |
| 28/12/2026 | Final de #53 T4 (1 h) y #53 T5 (1 h) | 2 h | Pendiente de registrar | Pendiente |
| **Total** |  | **16 h** | **Por registrar** |  |

## 3. Registro de ejecución

Añadir una entrada al finalizar cada sesión:

| Fecha | Historia/tarea | Trabajo realizado | Tiempo real | Evidencia / commit | Incidencias |
|---|---|---|---:|---|---|
| 15/12/2026 | SAPO-031 (#52) | Contraste del inventario completo y análisis inicial de atributos, claves y dependencias de las relaciones 1–4. Creación de la matriz. | 1 h (aprox.) | `NORMALIZATION_MATRIX.md`, `DATABASE_DESIGN.md`, commit de la matriz inicial. | Sin incidencias; sin cambios en PostgreSQL. |
| 15/12/2026 | SAPO-031 (#52), adelanto de las tareas previstas para el 16/12 | Análisis de atributos, claves candidatas implícitas y dependencias de las relaciones 5–7; revisión de restricciones temporales y triggers asociados. | Pendiente de confirmar | `NORMALIZATION_MATRIX.md`, contraste con `SAPO_SCHEMA.sql`, commit 6780302. | Sin incidencias; sin cambios en PostgreSQL. |
| 16/12/2026 | Pendiente |  |  |  |  |
| 17/12/2026 | Pendiente |  |  |  |  |
| 18/12/2026 | Pendiente |  |  |  |  |
| 21/12/2026 | Pendiente |  |  |  |  |
| 22/12/2026 | Pendiente |  |  |  |  |
| 23/12/2026 | Pendiente |  |  |  |  |
| 24/12/2026 | Pendiente |  |  |  |  |
| 28/12/2026 | Pendiente |  |  |  |  |

## 4. Desviaciones, decisiones y problemas

Registrar aquí cualquier diferencia respecto a la planificación: tareas que hayan requerido más o menos tiempo, dependencias, cambios aprobados, bloqueos y su impacto. Si se modifica el alcance, enlazar la issue o solicitud de cambio correspondiente.

**Incidencias registradas a 15/12/2026:** no se han producido bloqueos y no se ha modificado la base de datos. El análisis adicional de las relaciones 5–7 se adelantó respecto al calendario inicial; su tiempo real queda pendiente de confirmar.

## 5. Validación y Definition of Done

Este apartado se completará al cierre con:
- evidencias de la matriz de normalización y su contraste con las 24 relaciones reales;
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
