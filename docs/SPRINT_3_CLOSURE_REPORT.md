# Borrador de informe de avance y cierre — Sprint 3 — S.A.P.O.

> **Estado del documento: BORRADOR INTERNO actualizado a 18/12/2026.**  
> El cierre anticipado revisado de Sprint 3 es el 19/12/2026 y la entrega académica está prevista para ese mismo día. Este borrador recoge únicamente resultados ya acreditados a 18/12; deberá actualizarse con las sesiones restantes, el tiempo real, el vídeo y la planificación detallada de Sprint 4 antes de generar el PDF definitivo.

## Datos de identificación

| Campo | Información |
|---|---|
| Informe | 03 — borrador |
| Iteración | Sprint 3 |
| Periodo inicialmente aprobado | 15/12/2026–28/12/2026 |
| Periodo operativo revisado | 15/12/2026–19/12/2026 |
| Cierre/entrega revisados | 19/12/2026 |
| Proyecto | S.A.P.O. — Sistema Avanzado Policial Operativo |
| Asignatura | Proyecto de Ingeniería de Software (47GIIN) — VIU |
| Responsable | Ignacio Teruel Cuartero |
| Repositorio | https://github.com/Zanguango/SAPO |
| Tablero | https://github.com/users/Zanguango/projects/1 |
| Vídeo | Pendiente de grabación y publicación; duración máxima 5 minutos |

**Naturaleza del proyecto:** prototipo académico de un escenario simulado, con datos exclusivamente ficticios. No se conecta a sistemas policiales, judiciales ni administrativos reales ni se contempla su despliegue en producción.

## 1. Resumen ejecutivo

El objetivo del Sprint 3 ha sido completar dos entregables de diseño exigidos para el proyecto: la justificación de normalización del modelo de datos completo en 1FN, 2FN y 3FN, y el modelado de las interfaces de usuario del 50 % del producto junto con las salidas de dos informes y una estadística.

A 18/12/2026, las dos historias comprometidas —SAPO-031 (#52) y SAPO-032 (#53)— tienen sus criterios de aceptación internos satisfechos, evidencias versionadas y las issues cerradas internamente. SAPO-031 incluye además una migración JSONB versionada, validación automatizada en CI y un ensayo local sobre copia restaurada. SAPO-032 dispone del inventario de pantallas, flujos, permisos propuestos, campos y validaciones, 14 wireframes y el diseño de las salidas.

El cierre de las issues es una decisión de gestión interna del proyecto y no equivale a aprobación o calificación docente. El calendario se acorta de forma excepcional porque el trabajo se concentró intensivamente durante los primeros días y permitió completar antes de lo previsto las dos historias comprometidas. Para aprovechar ese adelanto y comenzar antes el siguiente incremento, el responsable fija el cierre operativo y la entrega del Informe 03 el 19/12/2026, con inicio de Sprint 4 el 20/12. El periodo original aprobado por el profesor era 15–28/12 (14 días); el periodo operativo resultante es de 5 días naturales. No consta aprobación docente específica de este adelanto.

La planificación original, de 16 h, fue aprobada por el profesor el 16/12/2026. El 18/12 se añadió T6 a SAPO-031 y se reestimó el sprint a 18 h (10 h + 8 h), con aprobación interna del responsable; no consta aprobación docente específica del incremento de 2 h. El worklog registra al menos 14 h aproximadas, sin presentar estimaciones como tiempo real ni inventar desglose de las sesiones conjuntas.

## 2. Avances respecto al informe anterior

### 2.1 SAPO-031 (#52): normalización del modelo

Se revisó el esquema SQL canónico actualizado, que contiene 25 tablas y 191 columnas. La matriz de normalización incluye 25 fichas con atributos, claves, dependencias funcionales y justificación separada de 1FN, 2FN y 3FN. La comprobación independiente contrastó las 25 relaciones y las 191 columnas con el SQL canónico, sin detectar columnas omitidas ni añadidas.

La revisión contempla claves candidatas globales, claves compuestas, restricciones EXCLUDE y unicidades parciales condicionadas; estas últimas no se presentan indebidamente como claves candidatas globales.

Se adoptó y versionó el cambio controlado de JSONB:
- Se incorpora `AUDITORIA_CAMPO`, con una fila por campo modificado.
- Los valores JSONB admitidos se limitan a escalares mediante restricciones CHECK; se rechazan objetos y arrays anidados.
- Se retira `EJECUCION_PROCESO.resultado`, al no existir un requisito funcional que justifique almacenar un resultado dinámico genérico.
- Se incorpora una migración transaccional con comprobaciones previas, conservación de valores y condiciones de rechazo.

La ejecución GitHub Actions #36 terminó con éxito en PostgreSQL 18.7. Incluyó creación limpia del esquema, batería de integridad, migración positiva, conservación exacta de snapshots de prueba —incluidos JSON null y lados ausentes—, rechazo de objetos/arrays anidados, rechazo de resultados no nulos y comprobación de que un rechazo no deja cambios parciales.

El ensayo local se realizó durante aproximadamente 2 h en la copia restaurada `sapo_db_jsonb_prueba_20261218`: backup Custom de 168 KB, diagnóstico previo 12/12 sin violaciones, migración con COMMIT, auditoría estructural, batería funcional con ROLLBACK y comparación de las 24 tablas compartidas y 20 registros de catálogo.

**Limitación documentada:** la tabla `AUDITORIA` estaba vacía en la base de origen. Por ello, el ensayo local no convirtió snapshots históricos reales; la conservación exacta de valores y los escenarios de rechazo se validaron mediante fixtures en CI. La base activa `sapo_db` conserva 24 tablas y 187 columnas y no recibió el cambio. La instancia histórica `sapo_db_original_20261128` tampoco se modificó, y la copia migrada no se promovió a base activa.

**Evidencias:** [issue #52](https://github.com/Zanguango/SAPO/issues/52), [matriz de normalización](NORMALIZATION_MATRIX.md), [diseño de datos](DATABASE_DESIGN.md), [solicitud de cambio JSONB](CHANGE_REQUEST_20261218_JSONB_AUDITORIA.md), [informe de ensayo local](MIGRACION_NORMALIZACION_JSONB_COPIA.md), [pruebas](../database/tests/README.md) y [CI #36](https://github.com/Zanguango/SAPO/actions/runs/50314667182).

### 2.2 SAPO-032 (#53): interfaces y salidas

Se inventariaron 28 vistas del producto completo y se seleccionaron 14 para modelado, lo que representa el 50,0 %.

Se documentaron:
- Flujos de navegación y propuesta de perfiles ADMINISTRADOR/AGENTE, con matriz de permisos.
- Campos, acciones y validaciones de las vistas seleccionadas.
- 14 wireframes de baja fidelidad y un marco general de navegación.
- Filtros, fuentes, columnas, agrupaciones, detalle, totales y reglas de cálculo de dos informes y una estadística.

La revisión visual corrigió la alineación del marco común y de las vistas. La revisión de contenido ajustó S07 (búsqueda por identificador), S09 (asociación contextual de personas), S11 (reutilización de formulario en alta/edición) y S26–S28 (subtotales, detalle de personas/seguimiento y porcentajes).

Los perfiles ADMINISTRADOR/AGENTE siguen siendo una propuesta de diseño pendiente de confirmar al implementar SAPO-005. Los wireframes y las salidas son modelos: no acreditan que existan pantallas, autenticación, permisos o reportes funcionales.

**Evidencias:** [issue #53](https://github.com/Zanguango/SAPO/issues/53), [inventario](UI_SCREEN_INVENTORY.md), [flujos y campos](UI_FLOWS_AND_FIELDS.md), [wireframes](UI_WIREFRAMES.md) y [salidas](UI_REPORT_OUTPUTS.md).

### 2.3 Estado de la implementación

El Sprint 3 se ha centrado en diseño y normalización; no ha incorporado CRUD ni funcionalidades de negocio nuevas. La API sigue limitada a endpoints técnicos de salud/conexión. La autenticación y autorización funcionales, repositorios y CRUD, frontend, proceso automatizado, informes, estadística y auditoría mínima siguen pendientes de implementación y validación en las iteraciones posteriores.

## 3. Esfuerzo estimado y dedicación registrada

La planificación original de 16 h (8 h por historia) fue aprobada el 16/12/2026. Tras incorporar T6, la estimación vigente es de 18 h: 10 h para SAPO-031 y 8 h para SAPO-032. La ampliación de 2 h está aprobada internamente; no consta aprobación docente específica de esa reestimación.

| Elemento | Estimación vigente | Dedicación registrada a 18/12 | Naturaleza del registro |
|---|---:|---:|---|
| SAPO-031 (#52) | 10 h | Aproximadamente 8 h | Estimación retrospectiva; incluye unas 2 h de ensayo local T6. |
| SAPO-032 (#53) | 8 h | Al menos 6 h | Mínimo retrospectivo conjunto T1–T5; sin reparto artificial por tarea. |
| Revisión cruzada final de SAPO-031 | Incluida en el trabajo de revisión | Sin tiempo adicional | No se añade al acumulado al no existir cronometraje independiente. |
| **Total** | **18 h** | **Al menos 14 h aprox.** | Aproximaciones retrospectivas; no son tiempos cronometrados. |

El worklog distingue las sesiones realizadas de la sesión de entrega del 19/12, cuyo tiempo se anotará después de ejecutarla. Las actividades previstas del 21 al 28/12 se cancelan como parte de Sprint 3 y no se imputan.

## 4. Problemas, decisiones y limitaciones

1. **Datos históricos de auditoría:** `AUDITORIA` estaba vacía en la base de origen. La conversión de snapshots reales locales no pudo ejercitarse, aunque la conservación se validó con fixtures en CI. Esta limitación está documentada y no se presenta como una prueba local con datos reales.
2. **Separación de bases:** la migración se ejecutó solo sobre una copia restaurada. No se cambió `sapo_db`, la instancia histórica ni la configuración de conexión de la aplicación. La eventual migración de la base de desarrollo requiere un cambio separado, backup, verificaciones y plan de reversión.
3. **Diseño frente a implementación:** los wireframes, flujos, permisos y salidas son artefactos de diseño. No se presentan como funcionalidades implementadas.
4. **Perfiles:** ADMINISTRADOR/AGENTE es una propuesta documental y deberá confirmarse al implementar SAPO-005.
5. **Registro horario:** parte de la dedicación es retrospectiva. No se dispone de cronometraje contemporáneo y no se han repartido artificialmente las sesiones conjuntas.
6. **Reestimación:** las dos horas añadidas por T6 se aprobaron internamente, pero no consta aprobación docente específica.
7. **Capacidad del Sprint 4:** la hoja de ruta contiene un conjunto amplio de historias candidatas. La planificación siguiente deberá estimar cada historia y tarea técnica, comprobar dependencias y comprometer solo el trabajo compatible con la capacidad real.

## 5. Avance global del proyecto

A 18/12/2026 figuran cerradas internamente 7 de las 32 historias oficiales del Product Backlog:

`7 / 32 × 100 = 21,875 % → 21,9 %`

Las siete historias son SAPO-001, SAPO-002, SAPO-003, SAPO-028, SAPO-030, SAPO-031 y SAPO-032.

El porcentaje es un indicador simple y no ponderado por horas, complejidad ni funcionalidad. No representa el porcentaje de código implementado ni el grado de cumplimiento de los requisitos funcionales. Las tareas técnicas #51 y #54–#56 no forman parte del total de 32 historias y no se incluyen en el numerador.

## 6. Validación del incremento y Definition of Done

A 18/12/2026, los criterios internos de SAPO-031 y SAPO-032 se comprobaron contra sus evidencias versionadas:

- [x] SAPO-031: matriz de 25 relaciones/191 columnas, justificaciones 1FN–3FN, SQL canónico, migración JSONB versionada, CI #36 y ensayo local en copia restaurada.
- [x] SAPO-032: inventario de 28 vistas, 14 seleccionadas, 14 wireframes, flujos, campos, acciones, validaciones y salidas de dos informes y una estadística.
- [x] Documentos y evidencias enlazados desde README y desde las issues.
- [x] Límites y decisiones pendientes de implementación documentados.
- [x] Separación entre esquema canónico actualizado, base activa y copia temporal de ensayo.

El cierre interno de las issues #52 y #53 no equivale a aceptación ni calificación docente. La validación docente del incremento se mantiene pendiente de la evaluación del cierre del Sprint 3.

**Pendiente para la entrega del 19/12:** registrar el tiempo y el resultado real de la sesión final, comprobar el enlace del vídeo y verificar que el PDF integra la planificación revisada de Sprint 4. La evaluación docente se registrará cuando se produzca.

## 7. Próxima iteración

La hoja de ruta revisada sitúa Sprint 4 entre el 20/12/2026 y el 02/01/2027. Tras contrastar el estado real del repositorio y la capacidad del trabajo individual, se ha preparado una propuesta de 16 h centrada en un primer flujo funcional de extremo a extremo: autenticación y permisos, alta/consulta de personas, alta de incidencias, asociación de personas y consulta/ficha integrada. El detalle se encuentra en [SPRINT_4_PLAN.md](SPRINT_4_PLAN.md).

La propuesta incluye ocho historias (#4, #5, #6, #7, #12, #13, #14 y #16) y tareas técnicas acotadas para cuentas ficticias, interfaz mínima y pruebas. Quedan fuera de este sprint #8, #15, #17–#23, #27 y #29, que se reservan como candidatos para Sprint 5. La migración JSONB a la base activa se planifica como cambio controlado previo a las historias que dependen de AUDITORIA_CAMPO; no se ejecutará dentro del Sprint 4.

La propuesta de Sprint 4 está en borrador, con inicio previsto el 20/12/2026, y pendiente de aprobación. No debe asignarse formalmente a GitHub Projects ni presentarse como planificación aprobada hasta cerrar la capacidad y obtener la aprobación que corresponda. En el PDF final de Sprint 3 se incorporará esta planificación detallada en una página nueva, conforme a las indicaciones de VIU.

## 8. Enlaces

- [Repositorio GitHub](https://github.com/Zanguango/SAPO)
- [GitHub Projects](https://github.com/users/Zanguango/projects/1)
- [Planificación Sprint 3](SPRINT_3_PLAN.md)
- [Worklog Sprint 3](SPRINT_3_WORKLOG.md)
- [Product Backlog](PRODUCT_BACKLOG.md)
- [Project Baseline](PROJECT_BASELINE.md)
- [Issue SAPO-031 (#52)](https://github.com/Zanguango/SAPO/issues/52)
- [Issue SAPO-032 (#53)](https://github.com/Zanguango/SAPO/issues/53)

## 9. Pendiente antes de generar el PDF definitivo

- [ ] Registrar el tiempo y el resultado real de la sesión de revisión/entrega del 19/12, una vez finalizada.
- [ ] Confirmar que no hay cambios de alcance o incidencias nuevas desde 18/12.
- [x] Preparar un borrador de planificación de Sprint 4, con ocho historias candidatas, tareas técnicas y estimación inicial de 16 h: [SPRINT_4_PLAN.md](SPRINT_4_PLAN.md).
- [ ] Revisar disponibilidad/capacidad y aprobación de Sprint 4 antes de asignar historias en GitHub Projects.
- [ ] Incorporar la planificación aprobada en el mismo PDF, comenzando en una página nueva.
- [ ] Preparar y grabar el vídeo de cierre, con duración no superior a cinco minutos, enlazándolo en el PDF.
- [ ] Revisar el formato VIU, carátula, índice, numeración, enlaces y legibilidad.
- [ ] No incluir la declaración de uso de IA en este informe de sprint; se reservará para la memoria final, conforme a la decisión del responsable del proyecto.
- [ ] Registrar la entrega y, cuando exista, la evaluación docente.

**Justificación del cierre anticipado:** el trabajo se concentró intensivamente entre el 15 y el 18/12, lo que permitió completar SAPO-031 y SAPO-032 antes de lo previsto. Se decidió aprovechar ese adelanto para entregar el Informe 03 el 19/12 e iniciar Sprint 4 el 20/12. El periodo originalmente aprobado era 15–28/12/2026 (14 días); el periodo operativo revisado es de 5 días naturales. Se trata de una circunstancia excepcional, no de una pauta habitual, y no consta aprobación docente específica del cambio.

**Criterio de veracidad:** este archivo es un borrador de trabajo al 18/12/2026. No debe presentarse como informe final del sprint hasta cerrar y comprobar todos los puntos pendientes.
