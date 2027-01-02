# Línea base del proyecto y decisiones de S.A.P.O.

**Proyecto:** S.A.P.O. — Sistema Avanzado Policial Operativo  
**Asignatura:** Proyecto de Ingeniería de Software (47GIIN) — VIU  
**Responsable:** Ignacio Teruel Cuartero  
**Revisión de coherencia:** 31/12/2026  
**Repositorio:** https://github.com/Zanguango/SAPO  
**Tablero:** https://github.com/users/Zanguango/projects/1

Este documento consolida las fuentes rectoras, el alcance aprobado, las decisiones técnicas y las pautas de trabajo acordadas. Se utiliza como punto de recuperación al continuar el proyecto en otra conversación. No sustituye a la propuesta aprobada, al Product Backlog ni a los documentos específicos de cada sprint.

## 1. Fuentes rectoras y orden de prevalencia

Cuando dos documentos parezcan contradecirse, aplicar este orden:

1. **Requisitos oficiales de la asignatura:** `2024-25_47GIIN - Requisitos implementación(1).pdf`. Exigen arquitectura, modelo completo en al menos 1FN–3FN, modelado de interfaces del 50 % del producto, modelado de reportes, alrededor de 15 CRUD en la arquitectura global, gestión de acceso, auditoría y backups descritos, y para la implementación del 20 % al menos un circuito CRUD, tres CRUD básicos, CRUD de datos generales de organización, un proceso automatizado, inicio de sesión/permisos, dos reportes, persistencia y una estadística.
2. **Propuesta final entregada:** `47GIIN_IgnacioTeruelCuartero_PropuestaFinalFinal(1).pdf`, fechada el 10/11/2026. Es la referencia principal para el alcance funcional seleccionado, restricciones y planificación inicial.
3. **Evaluación de la propuesta en segunda instancia:** `Evaluación de la propuesta - segunda instancia - 12-11-2026.pdf`. Resultado: APROBADO. Observación del profesor: las funcionalidades que dependan de otras entidades deben disponer de datos vinculados mediante algún mecanismo. Esto exige preparar datos ficticios iniciales y reproducibles.
4. **Planificación definitiva del Sprint 1:** `SAPO_Planificacion_Sprint_1_Definitiva.pdf`, periodo 19–30/11/2026, 14 horas y cuatro historias. Esta versión sustituye las fechas anteriores de Sprint 1 de la propuesta.
5. **Instrucciones de planificación y cierre:** `47GIIN - Sobre la planificación y cierre de las iteraciones.pdf`, junto con `47GIIN - Modelo de informe de avance.docx`. La lista operativa por iteración del repositorio es `docs/SPRINT_DELIVERABLES_CHECKLIST.md`.
6. **Documentación operativa del repositorio:** `docs/PROJECT_BASELINE.md` (línea base de continuidad), `docs/PRODUCT_BACKLOG.md`, `docs/DATABASE_DESIGN.md`, planificaciones, registros de trabajo de cada sprint, informes de cierre, arquitectura, entorno, seguridad y semillas.
7. **Histórico del Product Backlog del 17/11/2026:** `SAPO_Product_Backlog.xlsx`, `SAPO_Product_Backlog.csv` y `SAPO_Product_Backlog_Entrega.pdf` son snapshots históricos y no la fuente vigente. El Excel/CSV y el PDF no coinciden en varios campos de alcance; la propuesta aprobada, los requisitos oficiales y el Product Backlog actual prevalecen.
8. **Prototipo anterior:** `sapo.zip` contiene un frontend y un backend antiguos basados en SQLite. Es referencia histórica, no la arquitectura vigente PostgreSQL/Node.js prevista para 47GIIN. El RAR de la actividad 45GIIN no se ha vuelto a extraer en esta revisión.

La propuesta describe un plan inicial de sprints hasta enero de 2027. Como el Sprint 1 se replanificó y quedó aprobado para el 19–30 de noviembre, las fechas de las iteraciones posteriores se revisan de forma individual. La planificación del Sprint 2 (01–14/12/2026) quedó aprobada el 01/12/2026. No se deben copiar automáticamente las fechas antiguas ni solapar iteraciones.

## 2. Naturaleza y límites del producto

S.A.P.O. es exclusivamente un **prototipo académico de un escenario simulado**:

- Usar solo datos ficticios.
- No conectar con sistemas policiales, judiciales o administrativos reales.
- No utilizar ni almacenar datos reales, clasificados o información operativa auténtica.
- No utilizar geolocalización real, biometría, reconocimiento facial ni consultas a bases externas.
- No enviar comunicaciones externas desde el proceso automático.
- No desplegar en producción ni presentarlo como sistema operativo institucional.
- «Avanzado» significa integración funcional de información, roles, trazabilidad, consultas e informes; no implica IA ni predicción.

## 3. Interpretación obligatoria del alcance

**Distinguir el alcance del proyecto del sprint en curso.**

- **Incremento** significa que la funcionalidad forma parte del prototipo que debe entregarse en 47GIIN. Puede implementarse en el Sprint 2, 3, 4 o 5; no deja de estar comprometida por no haberse trabajado en el Sprint 1.
- **Futuro** significa que la funcionalidad queda fuera del incremento comprometido para esta asignatura y se conserva como visión del producto completo.
- **Incremento condicionado** solo debe usarse cuando la propuesta supedita expresamente la funcionalidad a que resulte necesaria o se justifique.
- Una historia marcada como `Futuro` no debe utilizarse para representar simplemente «todavía no iniciada» o «programada para un sprint posterior».
- La planificación del sprint solo asigna parte del Product Backlog a una iteración; no cambia por sí sola el alcance global.

Por tanto, los siguientes elementos **sí forman parte del prototipo de 47GIIN aunque se implementen en sprints posteriores**: CRUD básico de datos generales de la organización, proceso automático de seguimiento, dos reportes y una estadística.

## 4. Alcance funcional mínimo comprometido

La selección del apartado 8 de la propuesta final establece el siguiente incremento aproximado del 20 %:

| Área | Resultado mínimo comprometido | Historias relacionadas |
|---|---|---|
| Personas | Crear, listar, consultar por identificador y modificar personas ficticias. | SAPO-006, 007, 008 |
| Incidentes | Crear, listar, consultar y actualizar estado de incidencias ficticias asociadas a personas. | SAPO-012, 013, 014, 015, 016 |
| Autenticación | Inicio de sesión y comprobación de permisos básicos con al menos dos perfiles de prueba. | SAPO-004, 005 |
| Persistencia | PostgreSQL para el circuito y datos iniciales ficticios relacionados. | SAPO-002, 003 y tarea técnica #51 |
| Organización | CRUD mínimo de los datos generales ficticios de la organización usados en cabeceras e informes. No equivale a administrar todas las unidades organizativas. | SAPO-017 |
| Automatización | Tarea programada que detecta incidencias pendientes tras un umbral configurable y crea avisos de seguimiento sin duplicados. Debe registrar la ejecución y no enviar comunicaciones externas. | SAPO-018, 019 |
| Reporte 1 | Listado de incidencias por periodo y estado, con filtros básicos. | SAPO-020 |
| Reporte 2 | Informe de actividad por tipo de incidente, con detalle consultable de la incidencia, las personas vinculadas y los datos de seguimiento permitidos. | SAPO-021 y SAPO-016 |
| Estadística 1 | Conteo agregado de incidencias por tipo o estado en un periodo. | SAPO-022 |
| Auditoría mínima | Registrar acciones relevantes de los flujos implementados con usuario/origen, fecha, operación y entidad. La consulta del histórico completo queda como evolución futura. | SAPO-023 |
| Verificación | Pruebas unitarias, de integración y funcionales con datos ficticios, incluida la ejecución repetida del proceso y la comprobación de que no duplica avisos. | SAPO-027 |
| Respaldo | Describir cómo se contemplan los backups y realizar la prueba de restauración en una base aislada indicada en la propuesta. No se exige una plataforma empresarial automatizada. | SAPO-029 |
| Documentación y seguridad | Guía reproducible de entorno/ejecución y controles básicos de privacidad, secretos, autenticación, permisos y errores. | SAPO-028, 030 |

### Aclaración sobre auditoría, antecedentes y backups

- **SAPO-010 — Consulta de antecedentes:** `Incremento condicionado`; solo se implementa si es necesaria para completar el circuito práctico. El CRUD completo de antecedentes queda fuera.
- **SAPO-023 — Auditoría mínima:** `Incremento`; se registran las acciones relevantes de los flujos comprometidos.
- **SAPO-024 — Consulta del histórico completo de auditoría:** `Futuro`; queda fuera del mínimo del 20 %. El requisito de auditoría se cubre mediante registro mínimo de acciones, y la propuesta plantea la consulta restringida como parte del diseño completo.
- **SAPO-029 — Backups:** la asignatura exige describirlos y la propuesta incorpora un escenario de prueba de backup/restauración en una instancia aislada. El compromiso es documentar y demostrar esta prueba, no desarrollar un servicio empresarial de backup automatizado.

## 5. Aclaraciones sobre el alcance funcional

### Aclaración sobre los dos reportes

La propuesta describe en el apartado de módulos un reporte de incidentes por periodo y estado y otro de actividad por tipo; en la tabla de selección del 20 % define el segundo como detalle de incidente con personas vinculadas y datos de seguimiento. Para conservar ambos criterios sin crear un tercer reporte, el segundo reporte se diseñará como **actividad agrupada por tipo con acceso al detalle de cada incidencia y sus personas/seguimiento permitido**. Esta interpretación debe conservarse en las historias, interfaces, pruebas y demostración.

## 6. Los 15 CRUD de la arquitectura global

La propuesta enumera 15 entidades CRUD para la arquitectura completa. Esto **no significa que deban implementarse los 15 CRUD completos** dentro del 20 % práctico. La selección mínima de la sección anterior delimita qué operaciones y módulos se entregan en la asignatura.

Los 15 CRUD globales son: Personas; Antecedentes; Incidentes; Usuarios; Perfiles; Datos de organización; Unidades organizativas; Tipos de incidente; Estados de incidente; Tipos de antecedente; Ubicaciones simuladas; Avisos de seguimiento; Documentos asociados; Vinculaciones persona–incidente; y Asignaciones de incidentes.

No contar Create, Read, Update y Delete como cuatro CRUD independientes: el conjunto de operaciones sobre una entidad es un CRUD. En las entidades que requieren trazabilidad, se prefiere archivado lógico frente a borrado físico.

## 7. Diseño de base de datos y decisiones técnicas

### Referencia documental y trabajo previo

- `docs/DATABASE_DESIGN.md` es el único documento descriptivo de diseño de la base de datos. No crear documentos paralelos por sprint que dupliquen el modelo.
- La preparación y primera ejecución del esquema SQL de S.A.P.O. son trabajo previo al Sprint 1. No volver a contabilizarlos como trabajo del Sprint 1 o de futuros sprints.
- Toda historia futura que reutilice el esquema debe enlazar `docs/DATABASE_DESIGN.md` y la evidencia existente, sin narrar de nuevo la creación del esquema.
- Los cambios futuros del esquema deben tener requisito/historia, justificación, script versionado y trazabilidad de control de cambios.

### Modelo existente

**Fotografía histórica del 18/12/2026:** el esquema SQL canónico actualizado contiene 25 tablas, 191 columnas, 32 claves foráneas, 38 índices explícitos, 53 restricciones CHECK y 49 triggers; sus 41 sentencias `CREATE OR REPLACE FUNCTION` corresponden a 37 nombres propios distintos. En ese corte, la migración JSONB se había validado mediante CI y ensayado en una copia restaurada, pero todavía no se había aplicado a la base activa, que entonces conservaba 24 tablas y 187 columnas. **Estado posterior vigente:** el 20/12/2026 la copia migrada se adoptó como base activa `sapo_db`; la base anterior se conservó como `sapo_db_pre_jsonb_20261220` y la histórica como `sapo_db_original_20261128`, ambas separadas y bloqueadas. El diagnóstico de solo lectura exportado el 26/11/2026 (PostgreSQL 18.7) es una fotografía anterior a esa adopción: registró 24 tablas, 187 columnas, 31 claves foráneas, 71 índices de catálogo, 42 triggers y 36 funciones propias (`fn_*`). Las 38 denominaciones de índices explícitos del diseño inicial aparecían en esa instancia. Los 71 índices de catálogo incluían también los generados por claves primarias y restricciones de unicidad/exclusión. El catálogo recogía 248 rutinas en total, incluidas las de PostgreSQL y extensiones. La instancia registraba las extensiones `btree_gist` 1.8 y `plpgsql` 1.0. Para el estado vigente de la base activa prevalecen los apartados 19.2 de esta línea base y los registros técnicos del Sprint 4.

El primer contraste identificó cuatro diferencias de comportamiento en un trigger y tres funciones. Se aceptaron las protecciones locales como reglas del modelo global y se incorporaron al esquema SQL canónico validado: bloqueo del borrado físico y mayor control del ciclo de vida de alertas técnicas; reglas para creación, archivo y reactivación de avisos; e inmutabilidad y finalización controlada de ejecuciones de proceso. Estas decisiones no amplían por sí mismas el alcance práctico del Sprint 1. El esquema canónico se instaló desde cero y superó las pruebas automáticas en PostgreSQL 18.7, ejecución [#6](https://github.com/Zanguango/SAPO/actions/runs/45885898980). Posteriormente, la tarea técnica [#56](https://github.com/Zanguango/SAPO/issues/56) documentó el ensayo de migración incremental sobre una restauración aislada. Tras superar las verificaciones, esa copia se promovió el 28/11/2026 a base activa `sapo_db`; la instancia histórica se conservó, sin modificar sus datos, como `sapo_db_original_20261128` y con las conexiones deshabilitadas. La migración incremental no se ejecutó directamente sobre la instancia histórica.

### Decisiones de dominio y modelo

- Las claves primarias se generan mediante `GENERATED ALWAYS AS IDENTITY`; nunca fijar manualmente sus valores en seeds.
- La relación Persona–Incidente es N:M mediante `VINCULACION_PERSONA_INCIDENTE`.
- Una persona puede aparecer en diferentes incidentes y un incidente puede vincular varias personas, cada una con su tipo de vinculación.
- El SQL enumera los tipos de vinculación: `VICTIMA`, `AFECTADO`, `PERJUDICADO`, `DENUNCIANTE`, `TESTIGO`, `INVESTIGADO`, `DETENIDO`, `PRESUNTO_AUTOR`, `REPRESENTANTE`, `SOLICITANTE`, `AGENTE_ACTUANTE` y `OTRO`.
- Los estados acordados de antecedentes son `PENDIENTE`, `VIGENTE` y `ANULADO`.
- El modelo global contiene tres perfiles base protegidos: `ADMINISTRADOR`, `SUPERVISOR` y `AGENTE`. La implementación práctica requiere al menos dos perfiles de prueba con permisos distintos; no implica construir el CRUD completo de administración de usuarios/perfiles.
- La auditoría de cambios debe conservar valores anteriores y posteriores de los campos modificados cuando corresponda, excluyendo contraseñas, tokens, secretos y datos sensibles innecesarios.
- En la política funcional global acordada, el perfil AGENTE tiene un acceso más limitado; las consultas de antecedentes no deben quedar abiertas por defecto. Los permisos efectivos se verificarán en backend, no solo ocultando opciones en el frontend.

### SQL y reproducibilidad

El diseño del esquema evolucionó desde una definición anterior hacia una revisión posterior, disponible en `database/schema/SAPO_SCHEMA.sql`. Además de los ajustes de consistencia en transiciones, vinculaciones persona–incidente y documentos, se han adoptado e incorporado reglas de integridad para alertas técnicas, avisos de seguimiento y ejecuciones de proceso. También se añadieron controles cronológicos para actuaciones, alertas y avisos; campos de texto no vacíos en datos críticos; validación de claves de deduplicación y posterior normalización de los valores auditados a filas escalares en AUDITORIA_CAMPO. Se bloqueó el borrado físico de avisos y de las entidades con archivo lógico (organización, usuario, persona, incidente, antecedente y ubicación), se reforzó la inmutabilidad y restauración controlada de personas archivadas y se separó el archivado de incidentes/documentos de cualquier cambio de contenido. Además, se ajustaron bloqueos de filas para serializar comprobaciones de vigencia y transiciones frente a operaciones concurrentes.

El primer contraste y las reglas aceptadas están documentados en `docs/DATABASE_DESIGN.md`. El esquema canónico `database/schema/SAPO_SCHEMA.sql` se creó desde una base vacía en PostgreSQL 18.7 y superó la batería reproducible `database/tests/TEST_REGLAS_INTEGRIDAD.sql` mediante GitHub Actions, ejecución [#6](https://github.com/Zanguango/SAPO/actions/runs/45885898980). Esa validación de CI no modificó las bases locales. La tarea #56 aplicó después una migración incremental, versionada y con guardas, exclusivamente sobre una copia restaurada; tras las pruebas y verificaciones, dicha copia quedó activada como la base de desarrollo `sapo_db`.

El SQL incluye los registros iniciales de tres perfiles, cuatro estados y cinco transiciones. La base activa `sapo_db` contiene además una organización y siete tipos de incidente; los cinco recuentos de catálogo se volvieron a comprobar tras el cambio de nombre el 28/11/2026. La tarea técnica [#51](https://github.com/Zanguango/SAPO/issues/51) se cerró el 14/12/2026 tras incorporar y validar una carga reproducible de esos dos catálogos en copias aisladas. La procedencia histórica original no pudo recuperarse; la reproducción equivalente y sus resultados están documentados en `docs/SEEDS_CATALOGOS_VALIDATION.md`.

Las cargas iniciales deben:
- contener exclusivamente datos ficticios;
- respetar las claves foráneas y el orden de dependencias;
- resolverse por claves de negocio/códigos, no por IDs escritos a mano;
- poder repetirse sin duplicar datos;
- ejecutarse primero en una base aislada;
- no alterar la instancia local actual durante la investigación.

### Decisiones técnicas vigentes para el proceso automático y la auditoría

1. El proceso automático necesita conocer desde cuándo una incidencia permanece en estado PENDIENTE. Utilizar el evento de cambio de estado trazable; no utilizar fecha_modificacion general, ya que otras modificaciones podrían reiniciar el umbral.
2. El esquema normalizado conserva la cabecera de auditoría en AUDITORIA y almacena cada campo modificado en AUDITORIA_CAMPO. Los valores anterior/nuevo son JSONB, pero cada celda está limitada a un escalar JSON (cadena, número, booleano o JSON null); los objetos y arrays se rechazan. Los indicadores de presencia distinguen JSON null de un lado ausente.
3. El SQL no inserta automáticamente eventos en AUDITORIA: protege la inmutabilidad de eventos ya insertados, pero el backend debe crear la cabecera y las líneas de AUDITORIA_CAMPO en la misma transacción que la operación auditada.
4. INCIDENTE no contiene una fecha específica de entrada en el estado actual ni una tabla relacional de historial de estados. Para el proceso automático se utilizará AUDITORIA como cabecera del historial y AUDITORIA_CAMPO como detalle: cada cambio de estado realizado por la API insertará una fila con nombre_campo='estado', anterior_presente=TRUE, el estado anterior, nuevo_presente=TRUE y el nuevo estado. El evento debe insertarse en la misma transacción que el cambio. El proceso calculará la antigüedad en PENDIENTE consultando el último evento cuyo detalle tenga nombre_campo='estado', nuevo_presente=TRUE y valor_nuevo=to_jsonb('PENDIENTE'::TEXT); no usará fecha_modificacion general.
5. Se ha retirado EJECUCION_PROCESO.resultado JSONB del esquema porque SAPO-019 solo exige persistir los metadatos de ejecución, estado, fechas, identificador idempotente y detalle de error. Cualquier métrica futura se modelará con atributos escalares o una relación específica cuando exista un requisito concreto.
6. La migración `database/migrations/20261218_normalizar_jsonb_auditoria.sql` conserva los valores escalares de los snapshots. Aborta si detecta objetos/arrays anidados, claves vacías o resultados no nulos en ejecuciones; no elimina datos no trasladables. **Estado al 18/12/2026:** estaba validada en CI y en una copia restaurada, sin haberse aplicado aún a la base activa ni a la histórica. **Actualización del 20/12/2026:** la copia migrada y verificada se adoptó como base activa `sapo_db`; no debe repetirse la migración ni ejecutarse el esquema completo sobre esa base. La instancia histórica y la base pre-JSONB permanecen separadas y bloqueadas.

### Control de cambios — normalización de auditoría (18/12/2026)

La modificación del esquema aprobada por el responsable del proyecto queda documentada en `CHANGE_REQUEST_20261218_JSONB_AUDITORIA.md`. Se añade `AUDITORIA_CAMPO` y se retiran los snapshots compuestos de `AUDITORIA` y `EJECUCION_PROCESO.resultado`. **Corte del 18/12/2026:** la creación limpia del esquema y la migración positiva/negativa habían superado CI #36, y la migración se había ensayado en la copia restaurada `sapo_db_jsonb_prueba_20261218`; todavía no se había aplicado a la base activa ni a la histórica. **Actualización del 20/12/2026:** la copia migrada se adoptó como base activa `sapo_db`, tras backup, comprobaciones y cambio controlado de nombres. No consta aprobación docente específica del cambio JSONB ni de la reestimación de 2 h.

## 8. Requisitos de diseño pendientes de acreditar al inicio del Sprint 3 (14/12/2026)

La asignatura exige:
- arquitectura con componentes e interacciones;
- modelo de datos completo del producto en al menos 1FN, 2FN y 3FN;
- modelado de interfaces del 50 % del producto;
- modelado de las salidas/reportes.

El Sprint 1 dejó documentada la arquitectura inicial y el diseño general, pero quedan como tareas explícitas:
- justificar formalmente 1FN, 2FN y 3FN para el modelo completo de 25 relaciones, con claves y dependencias funcionales;
- modelar al menos el 50 % de las pantallas del producto y las salidas correspondientes a los dos reportes y la estadística;
- mantener las decisiones anteriores alineadas con el SQL, las historias y las pruebas.

Estas tareas quedan registradas en el Product Backlog como SAPO-031 y SAPO-032.

## 9. Organización del trabajo y entregables de cada sprint

Se aplica Scrum adaptado al trabajo individual (Single Scrum), con GitHub Projects para seguimiento y GitHub para control de versiones.

Cada sprint debe durar entre 7 y 21 días. Para planificar una iteración, el PDF debe incluir:
- objetivo narrativo;
- incremento esperado;
- fechas y plazos;
- Sprint Backlog con historias;
- descomposición en tareas técnicas y estimación de esfuerzo en horas.

En el texto anexo se incluyen los enlaces al tablero y al repositorio.

Para cerrar una iteración se entrega:
- informe PDF de avance que identifique lo realizado, problemas/dificultades y tareas de la siguiente iteración;
- planificación detallada de la iteración siguiente dentro del mismo PDF;
- vídeo de avances de máximo cinco minutos y enlace accesible;
- enlace al repositorio y evidencias de los trabajos.

La plantilla oficial del informe de avance requiere incluir: número de informe, fecha, iteración, enlaces al tablero y repositorio, enlace al vídeo cuando el informe es de cierre, porcentaje de avance global, avances desde el informe anterior, problemas e impacto y avances previstos para las próximas semanas. En los informes parciales no se exige aún el enlace al vídeo de cierre.

La plantilla de solicitud de cambios debe replicarse para cada cambio: fecha de presentación, módulo afectado, motivo, descripción detallada, estado previo, estado posterior y justificación. Cualquier cambio material de alcance, requisitos o diseño debe seguir este procedimiento del aula virtual y actualizar backlog, issue, documentación y planificación cuando corresponda.

Cada historia debe tener criterios de aceptación verificables. Cada tarea debe tener estimación de esfuerzo, resultado y evidencia. No se asignan fechas retrospectivas a trabajos anteriores ni se declara funcional una capa que solo está documentada.

### Criterio de desglose y trazabilidad (evaluación del profesor, 01/12/2026)

La evaluación del artefacto «Cierre iteración 1 + Planificación iteración 2» obtuvo el resultado **APROBADO**. El profesor consideró correctos los avances reflejados en el documento y en el vídeo, y correcta la planificación de la siguiente iteración. No se indicó una calificación numérica.

Como pauta para el trabajo futuro, cuando una tarea incluida en la descomposición técnica necesite más trazabilidad que una casilla de verificación, se creará una **sub-issue** vinculada a la issue principal. El commit que integre los cambios deberá enlazarse a esa sub-issue, para conservar la relación entre el trabajo concreto, su evidencia y el elemento de backlog al que contribuye.

La creación de sub-issues es condicional, no automática: se mantendrán las tareas en checklist cuando su seguimiento y verificación dentro de la issue principal sean suficientes. No se creará una sub-issue por cada paso técnico ni por cada casilla sin una necesidad real de seguimiento independiente.

## 10. Estado de referencia a 14/12/2026

- Propuesta final: entregada el 10/11/2026.
- Evaluación de la propuesta en segunda instancia: APROBADO el 12/11/2026, con observación sobre disponer de datos de entidades vinculadas.
- Sprint 1: planificación definitiva del 19 al 30/11/2026, 14 horas; planificación aprobada por el profesor el 26/11/2026.
- Historias de Sprint 1 marcadas Done en GitHub: SAPO-001, SAPO-003, SAPO-028 y SAPO-030.
- Cierre del Sprint 1: el informe PDF, la planificación de la siguiente iteración y el vídeo se presentaron el 29/11/2026. El profesor evaluó el artefacto el 01/12/2026 con resultado **APROBADO** y consideró correctos tanto el documento como el vídeo.
- Tarea técnica #51: cerrada el 14/12/2026 tras incorporar una carga idempotente para una organización y siete tipos de incidente y validarla en copias aisladas con datos y solo estructura.
- Tarea técnica #54: cerrada tras comparar el primer estado estructural de la instancia local con el diseño anterior.
- Tarea técnica #55: cerrada tras validar la creación desde cero del esquema canónico y la batería de integridad en CI PostgreSQL 18.7.
- Tareas técnicas #54–56: trabajo complementario, no incluido en las cuatro historias del Sprint Backlog aprobado.
- Tarea técnica #56: cerrada tras completar el diagnóstico de compatibilidad, la migración incremental sobre una copia restaurada y su verificación funcional.
- **Base de desarrollo activa:** `sapo_db`, que corresponde a la copia restaurada y migrada. Tras el ensayo, el 28/11/2026 se renombró `sapo_db_migracion_prueba` a `sapo_db` y se habilitaron sus conexiones (`datallowconn=true`).
- **Base histórica conservada:** `sapo_db_original_20261128`, correspondiente a la instancia anterior. Se renombró sin modificar sus datos y mantiene las conexiones deshabilitadas (`datallowconn=false`).
- **Verificación posterior al cambio de nombre:** en `sapo_db` se confirmaron 24 tablas, 187 columnas, 31 claves foráneas, 71 índices, 50 restricciones CHECK, 48 triggers no internos y 37 funciones propias `fn_*`. También se verificaron 1 organización, 7 tipos de incidente, 3 perfiles, 4 estados y 5 transiciones permitidas. Los resultados coinciden con la línea base estructural y de catálogos de la copia migrada.
- **Límite de la verificación:** los recuentos de estructura y los catálogos seleccionados no constituyen una comparación individual de todas las filas de negocio. La batería funcional cubre los casos incluidos en `TEST_REGLAS_INTEGRIDAD.sql`, no todos los posibles comportamientos de la aplicación.
- **Backup posterior a la migración:** se comprobó en el Explorador de Windows la existencia de `sapo_db_post_migracion_20261128.backup`, con un tamaño de 168 KB y fecha de modificación 28/11/2026 a las 18:58. La carpeta visible es `…\\VIU\\2026-2027\\47GIIN\\SAPO_BACKUPS`; la captura no muestra los directorios anteriores a `VIU`. El archivo es posterior a la migración y a las pruebas, y anterior al cambio de nombre.
- Comprobaciones iniciales del 26/11/2026: `node`, `npm`, `git` y `psql` no se reconocieron como comandos en CMD. El estado se actualizó el 02/12/2026 para Node.js, npm y Git tras su instalación; la disponibilidad del cliente `psql` no se ha vuelto a comprobar y no debe darse por instalada.
- Verificación de herramientas posterior (02/12/2026): Node.js v26.14.0 LTS y npm 11.21.3 reconocidos desde CMD; Git 2.56.1.windows.2 reconocido desde PowerShell 5.1. Esta comprobación completa la dependencia de entorno de T1 en SAPO-002. La disponibilidad de `psql` no se ha vuelto a comprobar y no debe darse por instalada.
- Verificación de T3 (03/12/2026): `dotenv@18.0.10` incorporado al backend; configuración HTTP/BD centralizada en `backend/src/config/env.js`; archivo local `.env` creado desde `.env.example` y exclusión comprobada con `git check-ignore`. Commit integrado en `main`: `9ec60b4`.
- Verificación de T4 (04/12/2026): rol PostgreSQL `sapo_app` creado con `LOGIN=true`, `SUPERUSER=false`, `CREATEDB=false`, `CREATEROLE=false`, `REPLICATION=false`, `BYPASSRLS=false` e `INHERIT=false`; permisos efectivos `CONNECT` y `USAGE` verificados, sin `CREATE DATABASE` ni `CREATE SCHEMA`. Conexión independiente desde pgAdmin confirmó `sapo_db` / `sapo_app` / `public` / PostgreSQL 18.7. No se concedieron privilegios sobre tablas ni secuencias.
- Verificación de T5 (04/12/2026): `pg@8.23.1` incorporado y pool PostgreSQL configurado con máximo de cinco conexiones, inactividad de 30.000 ms y tiempo de conexión de 5.000 ms. El backend ejecutó una consulta de identificación mediante `sapo_app` contra `sapo_db`, con resultado `public` / PostgreSQL 18.7. El endpoint `GET /api/health/database` devolvió HTTP 200 con estado genérico `connected`. Cambios integrados en `main` mediante el commit [c51c53a](https://github.com/Zanguango/SAPO/commit/c51c53a400832be5c9a592d0b277a40622130c0c).
- Verificación de T6 (04/12/2026): con `DB_PORT=65432` temporal, la API devolvió HTTP 503 y registró únicamente `ECONNREFUSED`; al retirar la variable y reiniciar con la configuración local correcta, el endpoint volvió a HTTP 200. El cierre mediante `SIGINT` confirmó el cierre de HTTP y `pool.end()`. La prueba de recuperación fue tras reiniciar la API, no una prueba de reconexión automática dentro del mismo proceso.
- Backend: API Node.js/Express ejecutable con `GET /api/health` y `GET /api/health/database`; pool PostgreSQL `pg@8.23.1` conectado a `sapo_db` mediante el rol `sapo_app` y configuración local `.env` excluida de Git. Se verificaron consulta de identificación, HTTP 200 en conexión correcta, HTTP 503 ante `ECONNREFUSED`, recuperación tras restaurar configuración y reiniciar la API, y cierre ordenado del pool. La integración técnica se incorporó mediante el commit `c51c53a`. Los CRUD, repositorios de entidades, autenticación/autorización funcional, frontend y resto de funcionalidades de negocio siguen pendientes.
- Sprint 2: la planificación del periodo 01–14/12/2026 fue aprobada por el profesor el 01/12/2026 como parte de la evaluación del cierre de Sprint 1 y la planificación de la iteración 2. Incluye SAPO-002 y la tarea técnica #51, con una estimación conjunta de 14 horas.
- La base `sapo_db` es la instancia de desarrollo vigente. No se debe eliminar ni sobrescribir `sapo_db_original_20261128` mientras no exista una política de conservación y un backup externo verificado.

## 11. Pautas de continuidad

Antes de cambiar cualquier documento, issue o componente:
1. comprobar este documento y la propuesta aprobada;
2. identificar si el cambio altera alcance, diseño, sprint o solo documentación;
3. conservar el trabajo previo al Sprint 1 separado de la evidencia de cada sprint;
4. actualizar coherentemente Product Backlog, issue GitHub, documentación técnica y criterios de prueba;
5. enlazar evidencia existente si se reutiliza trabajo previo;
6. registrar cualquier cambio de alcance mediante el procedimiento del aula virtual;
7. comprobar la estructura real del repositorio y no describir como existente lo que todavía está pendiente;
8. mantener el uso exclusivo de datos ficticios y la prohibición de conexiones reales.

**Regla central:** la propuesta aprobada define qué debe contener el prototipo; el Product Backlog lo descompone en historias; GitHub Projects lo distribuye entre sprints; los documentos técnicos describen cómo se construye; y las evidencias verificables demuestran lo que realmente se ha terminado.


## 12. Directrices del profesor incorporadas el 03/12/2026

**Fuente:** documento «2026 12 03 Observaciones generales», del Dr. Horacio Daniel Kuna, y documento oficial «Sobre la planificación y cierre de las iteraciones». Estas directrices complementan la propuesta aprobada, los requisitos oficiales y las decisiones de alcance de esta línea base; no autorizan por sí mismas cambios funcionales.

### 12.1. Coherencia y trazabilidad

- Mantener coherencia entre GitHub Projects, issues, Product Backlog, Sprint Backlog, planificación, informe y repositorio. La planificación aprobada define el trabajo comprometido; el tablero y los commits deben reflejarlo, no utilizarse para reconstruir retrospectivamente una planificación que nunca existió.
- Cuando cambien fechas, alcance, esfuerzo o contenido del Sprint, documentar el cambio en la planificación y explicarlo en el informe de esa iteración.
- El docente debe poder acceder durante todos los sprints al repositorio GitHub y a la herramienta de seguimiento. Comprobar la accesibilidad de ambos enlaces y no asumir que el acceso del propietario demuestra el acceso del docente.
- Mantener una cadencia regular y predecible. Las iteraciones deben durar entre 7 y 21 días, salvo ajuste documentado dentro de ese marco.

### 12.2. Product Backlog y Sprint Backlog

- El **Product Backlog** contiene historias de usuario/requisitos del producto; no incorporar tareas puramente técnicas de infraestructura o tecnología como elementos del backlog estándar.
- El **Sprint Backlog** sí debe incluir las tareas técnicas necesarias para alcanzar el incremento. Se pueden asociar a una historia o agrupar en un backlog técnico específico de esa iteración.
- Toda tarea técnica que se repita en varios sprints debe volver a figurar, con su estimación, en cada planificación donde se vaya a ejecutar.
- Estimar en horas tanto las historias de usuario como las tareas técnicas en la planificación. En el informe de cierre registrar también las horas reales utilizadas para cada una; no sustituir el tiempo real por la estimación.
- No dejar historias parcialmente ejecutadas abiertas entre sprints. Si una historia comprometida no puede completarse, dividirla de forma explícita en una historia con las funcionalidades terminadas y otra con las funcionalidades pendientes, con criterios de aceptación diferenciados, y explicar el cambio en el informe. Esta regla no obliga a cerrar historias futuras que permanecen sin seleccionar en el Product Backlog.

### 12.3. Informe de cierre, vídeo y Definition of Done

- Presentar el informe de avance al finalizar el sprint, no como informe intermedio.
- El informe debe seguir el modelo y los requisitos de VIU e incluir, como mínimo, avances, problemas e impacto, trabajo previsto para la próxima iteración, enlaces de seguimiento y repositorio, vídeo de cierre y porcentaje de avance global. En el mismo documento debe incorporarse la planificación detallada de la iteración siguiente.
- El vídeo debe durar como máximo cinco minutos y distinguir dos audiencias: una parte técnica, dirigida al Scrum Master y expresada con precisión técnica, y otra parte funcional, dirigida al Product Owner y explicada en lenguaje comprensible para una persona no informática.
- El informe debe explicar cómo se validó el incremento y cómo se verificó la **Definition of Done (DoD)**. No basta con afirmar que una issue está cerrada o que un commit existe.
- Como DoD operativa del proyecto, una historia/tarea solo se marcará como finalizada cuando sus criterios/resultado estén satisfechos, la validación correspondiente esté ejecutada y documentada, sus evidencias y artefactos estén enlazados, el código/documentación estén versionados cuando corresponda y el estado de la issue y del tablero coincidan con el resultado real. Una tarea incompleta no se declara Done; se divide o se replanifica según el apartado 12.2.

### 12.4. Artefactos de diseño y orden de construcción

- Identificar los artefactos de diseño necesarios para cada incremento, evitando la sobredocumentación. Pueden incluir modelos de datos, arquitectura/componentes, despliegue, secuencia, actividades, wireframes, prototipos o especificaciones de API, según el trabajo real del sprint.
- Presentar los artefactos en el sprint en que se generan y volver a incluirlos en la documentación final del proyecto.
- Diseñar antes de construir y mejorar el diseño de forma iterativa cuando aparezca nueva información. No generar diagramas o modelos como mera ingeniería inversa del código o de la base ya implementada.
- Cuando se reutilice un artefacto previo, enlazarlo e identificarlo como diseño anterior; no atribuir su creación al sprint actual.

### 12.5. Formato y entregables VIU

- La planificación y el informe de cada sprint deben utilizar el formato de Trabajo Práctico de la Universidad y su plantilla, con carátula e índice.
- La planificación del siguiente sprint debe comenzar en una página nueva del mismo PDF del informe de cierre.
- El contenido debe respetar además el documento «Sobre la planificación y cierre de las iteraciones».
- Ante dudas que afecten a interpretación o alcance, consultar al profesor por correo antes de introducir cambios materiales.

### 12.6. Aplicación y controles pendientes al 14/12/2026

- Sprint 2 incluye la historia SAPO-002 (estimación aprobada: 8 h) y la tarea técnica #51 (estimación aprobada: 6 h). La #51 es una tarea técnica vinculada a SAPO-003, no una historia adicional del Product Backlog.
- Ambas actividades figuran cerradas. No se llevó un registro horario contemporáneo; el registro de Sprint 2 consigna una aproximación retrospectiva explícita de 7 h para SAPO-002 y 5 h para la tarea técnica #51. Estas cifras no se presentan como tiempos cronometrados. El detalle de ejecución y evidencias se documenta en `docs/SPRINT_2_WORKLOG.md`; el resumen de cierre está en `docs/SPRINT_2_CLOSURE_REPORT.md` y el enlace del vídeo quedó incorporado.
- La vista Kanban de GitHub Projects muestra 27 elementos pendientes, 0 en curso, 0 en revisión y 9 finalizados. El Product Backlog oficial contiene 32 historias; el resto de elementos finalizados incluye tareas técnicas. No calcular el avance funcional dividiendo las tarjetas completadas del tablero entre todas las tarjetas, porque se mezclarían historias y tareas técnicas.
- El responsable ha ajustado en GitHub Projects la iteración Sprint 2 para que coincida con el periodo aprobado 01–14/12/2026. La discrepancia detectada en la revisión anterior queda resuelta según confirmación del responsable.
- El responsable confirma que el tablero GitHub Projects tiene visibilidad pública y que el profesor puede acceder. La ausencia de observaciones de acceso en las correcciones es coherente con esa confirmación. Mantener pública la herramienta y el repositorio durante todos los sprints.
- El vídeo de cierre del Sprint 2 fue grabado y el responsable facilitó el enlace https://youtu.be/IDmnbNqbtD4. Se incorpora al README y al registro `docs/SPRINT_2_WORKLOG.md`.



## 13. Calendario acordado y hoja de ruta hasta la primera convocatoria — versión del 16/12/2026 (histórica; reajustada en §16)

El calendario de esta sección refleja la planificación que constaba el 16/12/2026. Sus fechas operativas fueron reajustadas el 18/12/2026 y el estado vigente queda recogido en el apartado 16.

A raíz de una recomendación comunicada por el profesor, se añade un hito de entrega anticipada para el 14/01/2027. El objetivo es que el profesor pueda revisar una versión completa del informe y del proyecto con margen para mejorarla o corregirla antes de la primera convocatoria. Esta entrega anticipada no sustituye ni modifica la fecha oficial final del 03/02/2027.

| Iteración o hito | Inicio | Fin | Informe/entrega |
|---|---|---|---|
| Sprint 2 | 01/12/2026 | 14/12/2026 | 14/12/2026 |
| Sprint 3 | 15/12/2026 | 28/12/2026 | 29/12/2026 |
| Sprint 4 | 29/12/2026 | 11/01/2027 | 12/01/2027 |
| Entrega anticipada para revisión | — | — | 14/01/2027 |
| Sprint 5 | 12/01/2027 | 25/01/2027 | Cierre interno 26/01/2027 |
| Consolidación de la entrega final | 26/01/2027 | 02/02/2027 | Paquete final preparado |
| Primera convocatoria | — | — | 03/02/2027 |

La hoja de ruta detallada y sus riesgos de capacidad se encuentran en `docs/ROADMAP_SPRINTS_3_5.md`. El Sprint 3 ya está en marcha y mantiene el alcance y las fechas aprobadas/propuestas de su planificación individual.

### 13.1. Asignación por iteración propuesta

- **Sprint 3:** #52 SAPO-031 (normalización 1FN–3FN) y #53 SAPO-032 (interfaces y salidas).
- **Sprint 4:** prioridad a autenticación/permisos, circuito de personas e incidentes, datos generales de organización, automatización, dos informes, estadística y auditoría mínima. Historias candidatas: #4, #5, #6, #7, #8, #12, #13, #14, #15, #16, #17, #18, #19, #20, #41, #42 y #43. El conjunto es ambicioso y debe dimensionarse en horas antes de comprometerlo.
- **Sprint 5:** #47 (pruebas), #49 (verificación de copia/restauración) y correcciones derivadas de la revisión anticipada. Completar cualquier requisito mínimo que haya quedado pendiente, si la capacidad lo permite, y preparar la versión revisada para la primera convocatoria.
- **14/01/2027:** versión completa para revisión del profesor, con estado real de funcionalidades, pruebas, limitaciones y evidencias.
- **03/02/2027:** fecha oficial de la primera convocatoria conforme al calendario conocido del proyecto; la entrega revisada debe estar preparada antes de esa fecha.

La asignación de Sprint 4 y Sprint 5 es una hoja de ruta, no un compromiso formal ni una estimación de esfuerzo. Cada Sprint Planning debe confirmar capacidad, descomponer tareas técnicas y obtener la aprobación correspondiente. No presentar como completadas funciones que no estén implementadas y validadas. SAPO-010 permanece condicionada y no se programa salvo que el flujo lo justifique.

### 13.2. Controles de sincronización de GitHub Projects

- Mantener Sprint 2 con periodo 01–14/12/2026 y las issues #2 y #51 en Finalizado.
- Mantener Sprint 3 (15–28/12/2026), Sprint 4 (29/12/2026–11/01/2027) y Sprint 5 (12–25/01/2027).
- #52 y #53 siguen asignadas a Sprint 3; la asignación en el tablero no equivale por sí sola a aprobación docente.
- No asignar definitivamente las historias de Sprint 4 y Sprint 5 hasta preparar y validar sus planificaciones.
- No crear un Sprint 6 para la ventana 26/01–02/02: se reserva para consolidación y preparación de la primera convocatoria.
- Mantener los estados alineados con los resultados y evidencias reales.


## 14. Documentación mínima por iteración (14/12/2026)

La lista operativa de comprobación se mantiene en `docs/SPRINT_DELIVERABLES_CHECKLIST.md`. Distingue los requisitos formales del profesor de las prácticas de trazabilidad internas del proyecto.

A partir del Sprint 3, cada iteración conservará:
- planificación versionada `docs/SPRINT_N_PLAN.md`, con objetivo, incremento, fechas, Sprint Backlog, descomposición técnica y horas estimadas;
- registro de trabajo `docs/SPRINT_N_WORKLOG.md`, con cronología, evidencias, resultados y horas reales o aproximación retrospectiva explícita;
- resumen de cierre `docs/SPRINT_N_CLOSURE_REPORT.md`;
- PDF de cierre VIU con portada e índice, informe de avances/problemas/plan siguiente, vídeo, porcentaje global, validación y DoD, e incorporación de la planificación del sprint siguiente en página nueva;
- guion de vídeo privado, con parte técnica y funcional y anexo de comandos/consultas cuando se demuestre terminal o base de datos; se conserva fuera del repositorio y no se versiona.

La planificación y el informe PDF son las entregas académicas descritas por la Universidad. Los registros Markdown y la checklist son prácticas internas de trazabilidad para mantener coherencia y facilitar el informe final. El Sprint 2 ya cuenta con plan, worklog, resumen de cierre, PDF con planificación propuesta del Sprint 3, vídeo y evidencias enlazadas.

## 15. Estado de referencia actualizado — 18/12/2026

Esta sección complementa, sin reescribir, los estados históricos fechados en los apartados 10, 12.6, 13 y 14.

### 15.1. Sprint 3 y evaluación

- La planificación original del Sprint 3 (16 h: SAPO-031 8 h y SAPO-032 8 h) fue aprobada por el profesor el 16/12/2026, según la corrección docente de esa fecha.
- El 18/12/2026 se incorporó T6 a SAPO-031 para versionar y probar el cambio JSONB. La estimación se revisó a 18 h (SAPO-031 10 h; SAPO-032 8 h). La ampliación está aprobada internamente y documentada; no consta una aprobación docente específica de las 2 h adicionales.
- SAPO-031 (#52) y SAPO-032 (#53) se cerraron internamente el 18/12/2026 tras completar sus criterios y enlazar evidencias. No se atribuye al profesor una aceptación o calificación que todavía no consta.
- La dedicación mínima registrada en el worklog es de aproximadamente 14 h sobre 18 h estimadas. SAPO-031 suma aproximadamente 8 h identificadas; SAPO-032 registra al menos 6 h conjuntas. La revisión independiente final no añade tiempo sin cronometraje.

### 15.2. Resultados documentados

- **SAPO-031:** 25 relaciones y 191 columnas contrastadas con el SQL canónico; 25 justificaciones separadas de 1FN, 2FN y 3FN. CI #36 y el ensayo en copia restaurada finalizaron correctamente. La tabla AUDITORIA estaba vacía en la base de origen; la conservación exacta de snapshots se probó con fixtures en CI. sapo_db conserva 24 tablas/187 columnas y no recibió el cambio.
- **SAPO-032:** inventario de 28 vistas y selección de 14 (50,0 %), flujos, perfiles propuestos, campos, acciones, validaciones, 14 wireframes y diseños de dos informes y una estadística. Son artefactos de diseño; no acreditan implementación de frontend, login, permisos o reportes.
- Los cierres de #52 y #53 son de gestión interna del proyecto. La observación/evaluación docente del incremento corresponde al cierre del Sprint 3.

### 15.3. Estado funcional y próximos hitos

El Sprint 3 priorizó diseño y normalización; no incorporó CRUD ni funcionalidades de negocio nuevas. A 18/12/2026 siguen pendientes de implementación y validación funcional los CRUD de personas/incidencias/organización, autenticación/autorización, scheduler, informes, estadística, auditoría mínima y frontend, de acuerdo con su planificación posterior.

El cierre operativo del Sprint 3 se ha adelantado al 19/12/2026 y la entrega del Informe 03 está prevista para ese día. Sprint 4 comienza el 20/12/2026 y termina el 02/01/2027; Sprint 5 se sitúa del 03/01/2027 al 16/01/2027, con revisión anticipada el 14/01. El PDF debe integrar la planificación detallada del siguiente sprint en una página nueva, incorporar la validación y DoD, el avance global explicado y un vídeo de máximo cinco minutos. En la revisión de diciembre se interpretó que la declaración de uso de IA se reservaría para la memoria final. **Aclaración de 02/01/2027:** tras contrastar las sesiones y la guía de VIU, se confirma que también corresponde declarar el uso de IA en cada cierre de sprint pertinente. La declaración debe reflejar las herramientas, tareas e influencia reales de la asistencia, la revisión y decisiones efectivamente realizadas por el estudiante y el carácter ficticio de los datos, con registro de prompts pertinentes revisable. Esta actualización no modifica los informes históricos ni presupone aprobación docente.

Sprint 4 y Sprint 5 continúan como hoja de ruta, no como compromiso ni estimación aprobada. Sus planificaciones deben dimensionar capacidad e incluir tareas técnicas recurrentes antes de comprometer historias.

## 16. Reajuste de calendario decidido el 18/12/2026

Esta sección establece las fechas operativas revisadas y complementa el calendario originalmente recogido en el apartado 13. No reescribe el hecho histórico de que el profesor aprobó la planificación inicial de Sprint 3 para el periodo 15–28/12/2026.

El trabajo de Sprint 3 se concentró intensivamente entre el 15 y el 18/12 y permitió completar anticipadamente SAPO-031 y SAPO-032. Para aprovechar ese adelanto y comenzar antes el siguiente incremento, el responsable decide entregar el Informe 03 el 19/12/2026 y cerrar operativamente Sprint 3 en esa fecha, iniciando Sprint 4 el 20/12. El periodo original aprobado era 15–28/12/2026 (14 días); el periodo efectivo es de 5 días naturales. Se trata de una excepción puntual, no de una pauta recurrente; no consta aprobación docente específica de este cambio. La propuesta de Sprint 4 sigue pendiente de aprobación docente.

| Iteración o hito | Inicio revisado | Fin revisado | Entrega / resultado |
|---|---|---|---|
| Sprint 3 | 15/12/2026 | 19/12/2026 | Informe 03: 19/12/2026 |
| Sprint 4 | 20/12/2026 | 02/01/2027 | Informe de cierre previsto: 02/01/2027 |
| Sprint 5 | 03/01/2027 | 16/01/2027 | Informe de cierre previsto: 17/01/2027; revisión anticipada: 14/01/2027 |
| Consolidación final | 18/01/2027 | 02/02/2027 | Paquete final para convocatoria |
| Primera convocatoria | — | — | 03/02/2027 |

La revisión anticipada del 14/01 se mantiene dentro del Sprint 5. El periodo originalmente aprobado de Sprint 3 (15–28/12) queda registrado como antecedente y no debe confundirse con el periodo operativo revisado. Las fechas de GitHub Projects requieren actualización independiente; la modificación de esta documentación no cambia automáticamente el campo Iteration del tablero.

## 17. Estado del Sprint 4 y registro de dedicación — 20/12/2026

Esta actualización complementa los estados históricos de los apartados 15 y 16. El estado operativo vigente del Sprint 4 se mantiene en los documentos específicos de la iteración:

- Plan y distribución de sesiones: `docs/SPRINT_4_PLAN.md`.
- Registro diario de horas efectivas, cronología y evidencias: `docs/SPRINT_4_WORKLOG.md`.
- Registro técnico y decisiones de base de datos: `docs/SPRINT_4_TECHNICAL_LOG.md`.

El 20/12/2026 el responsable comunica 6 horas de trabajo efectivo. La jornada incluye adopción verificada de la copia JSONB como `sapo_db`, autenticación y pruebas de seguridad con cuentas ficticias, primera matriz/middleware de autorización, primera API protegida de personas y actualización local del repositorio. La batería unitaria completa ejecutada tras el pull pasó con **16/16 pruebas, 0 fallos**.

La API inicial de personas está incorporada en `main` y sus cinco pruebas de validación están aprobadas. Aún no se ha ejecutado el script de privilegios de PERSONA ni se han acreditado pruebas HTTP/persistencia contra PostgreSQL. SAPO-006/007 no se marcan Done. SAPO-005 tampoco se cierra: falta demostrar por HTTP una operación real permitida y otra denegada por perfil.

La propuesta de Sprint 4 conserva una capacidad estimada de 16 horas. Tras registrar las 6 horas efectivas del 20/12, se distribuyen 10 horas previstas entre ocho sesiones breves del 21–24 y 28–31/12. No se imputan horas ficticias por historia ni se exige prolongar jornadas para encajar el alcance. La planificación sigue pendiente de aprobación docente.

## 18. Corrección de dedicación real del Sprint 4 — 31/12/2026

El responsable confirma que no pudo trabajar del 21 al 30/12/2026. Por tanto, el calendario efectivo es: 6 horas realizadas el 20/12; 0 horas y ninguna actividad del 21 al 30/12; sesión reanudada el 31/12, con dedicación aún pendiente de cierre. La previsión inicial de 16 horas no se trata como obligación ni como deuda horaria. Las historias incompletas se trasladarán con su estado y evidencia reales.

El script `database/security/GRANTS_SAPO_APP_PERSONA_SPRINT4.sql` todavía no se ha ejecutado en `sapo_db`; no existe evidencia de ejecución en la conversación y el responsable confirma que no lo ha hecho. La siguiente sesión debe revisar el script, verificar pgAdmin conectado como `postgres` a `sapo_db`, conceder únicamente los privilegios mínimos de PERSONA y realizar pruebas HTTP con datos ficticios. No ejecutar el script sobre ninguna base histórica o de pruebas.

## 19. Estado consolidado y corrección de continuidad — 31/12/2026

Esta sección prevalece sobre las fotografías anteriores de Sprint 4 contenidas en los apartados 17 y 18 y sobre cualquier frase histórica que describa como pendiente una operación que ya se ha ejecutado. Los apartados anteriores se conservan como trazabilidad temporal, no como estado vigente.

### 19.1. Calendario y dedicación real

- Sprint 4: 20/12/2026–02/01/2027; su planificación continúa como propuesta pendiente de aprobación docente.
- 20/12: 6 horas efectivas.
- 21–30/12: 0 horas efectivas y sin actividad, según confirmación del responsable.
- 31/12: 3 horas efectivas.
- **Acumulado real: 9 horas efectivas** (6 h + 3 h). La capacidad original de 16 h era una estimación, no una deuda horaria.

El detalle diario y las evidencias están en `docs/SPRINT_4_WORKLOG.md`.

### 19.2. Estado técnico verificado al cierre

- La base de desarrollo activa es `sapo_db`, correspondiente a la copia JSONB adoptada el 20/12/2026; el registro técnico recoge 25 tablas/191 columnas. Las bases `sapo_db_pre_jsonb_20261220` y `sapo_db_original_20261128` se conservan como referencias separadas.
- La autenticación y la API inicial de PERSONA están implementadas en el backend. Las cuentas de demostración son ficticias y sus secretos no se versionan.
- El script `database/security/GRANTS_SAPO_APP_PERSONA_SPRINT4.sql` se ejecutó correctamente en pgAdmin, conectado a `sapo_db` como `postgres`. El resultado mostró NOTICE de permisos mínimos concedidos y verificados, `COMMIT` y ejecución correcta. El primer intento fallido por SQLSTATE 25P02 queda documentado como incidencia corregida.
- `GET /api/health/database` respondió correctamente con `status=ok` y `database.status=connected`.
- Login y consulta HTTP de personas funcionaron con `admin.demo` (ADMINISTRADOR) y `agente.demo` (AGENTE); ambos obtuvieron una lista vacía. No se insertaron personas.
- Se superaron 7/7 pruebas HTTP: listado y detalle sin token (401); ID mal formado (400); ID inexistente (404); DNI vacío (400); alta sin obligatorios (400); alta con campo no permitido (400).
- La batería unitaria anterior fue de 16/16. No confundir las pruebas unitarias con las pruebas HTTP.

### 19.3. Estado de historias

- **SAPO-004 (#4):** evidencia técnica disponible para los criterios descritos; issue todavía OPEN, pendiente de revisión/cierre formal.
- **SAPO-005 (#5):** OPEN. Falta demostrar por HTTP una operación real del alcance permitida a un perfil y denegada a otro. Las rutas de PERSONA comparten permisos entre ADMINISTRADOR y AGENTE y no demuestran esa diferencia.
- **SAPO-006/#6 y SAPO-007/#7:** OPEN. Hay endpoints y validaciones iniciales, pero faltan alta válida con datos ficticios, persistencia, consulta de un registro existente y conflicto por DNI duplicado. Las siete pruebas HTTP realizadas no insertaron datos.
- **SAPO-012/#12, SAPO-013/#13, SAPO-014/#14 y SAPO-016/#16:** OPEN y sin implementación funcional acreditada a este corte; dependen de incidencias y asociaciones todavía no construidas.

No se deben cerrar historias por el mero hecho de que sus endpoints respondan a casos negativos. Los criterios completos y la evidencia deben estar satisfechos.

### 19.4. Estructura, pruebas y privacidad

- El frontend aún no contiene implementación funcional: `frontend/css` y `frontend/js` conservan solo `.gitkeep`.
- Las carpetas superiores `tests/unit` y `tests/integration` conservan solo `.gitkeep`; las pruebas unitarias existentes están bajo `backend/test`.
- La rama `main` contiene los registros de Sprint 4 y los scripts SQL técnicos necesarios. No se identifican archivos de guion o script de vídeo en el árbol actual.
- Los guiones y documentos internos privados preparados con ChatGPT no deben subirse, sincronizarse ni incorporarse al repositorio. Los archivos internos `docs/SPRINT_3_VIDEO_SCRIPT.md` y `docs/SPRINT_3_CLOSURE_REPORT.md` se eliminaron de `main`; la eliminación no reescribió el historial Git y sus contenidos pueden seguir recuperables desde commits antiguos.

### 19.5. Continuidad inmediata

Siguiente secuencia recomendada: comprobar que el DNI ficticio elegido no existe; ejecutar una única alta válida de PERSONA; recuperar el registro y verificar persistencia; probar el rechazo de duplicado; después revisar el endpoint real que permita demostrar autorización diferenciada. No insertar datos reales ni inventar endpoints para satisfacer SAPO-005.

## 20. Estado de referencia a 01/01/2027

El incremento de Sprint 4 comprende autenticación, operaciones de alta y consulta de PERSONA, alta y consulta de INCIDENCIA, vinculación y ficha integrada con archivo lógico de asociaciones e interfaz HTML/CSS/JavaScript. La comprobación HTTP de una operación exclusiva de ADMINISTRADOR denegada a AGENTE se conserva como SAPO-033 (#57), resultante de la división expresa de SAPO-005 en el cierre de Sprint 4. No se considera implementada la edición de personas, gestión de organización, cambio de estado auditado, seguimiento, informes, estadística o auditoría transversal.

La base activa es `sapo_db`, procedente de la copia normalizada adoptada el 20/12/2026. La concesión controlada de PERSONA y alta de INCIDENCIA se verificó localmente. La concesión de vinculación se aplicó en sapo_db tras comprobar una copia de seguridad previa. El circuito bb9048d superó 25/25 comprobaciones locales HTTP/SQL e interfaz servida; se conservó un vínculo TESTIGO ficticio activo. La revisión final 11f3bb8 se sincronizó en Windows con 29/29 pruebas del backend. Chrome confirmó la consulta de la ficha integrada y la navegación a la persona vinculada. El archivo lógico positivo se verificó en aislamiento; no se archivó el vínculo de demostración. La comprobación HTTP de una operación exclusiva de ADMINISTRADOR denegada a AGENTE se conserva como SAPO-033 (#57), resultante de la división expresa de SAPO-005 en el cierre de Sprint 4. Las pruebas independientes de PERSONA (27/27), alta de INCIDENCIA (40/40) y circuito integrado (56/56, seis de navegador) se realizaron en clústeres PostgreSQL 18.7 aislados. Los resultados locales de PERSONA (16/16 HTTP) y alta de INCIDENCIA (17/17 HTTP/SQL) se distinguen de los ensayos aislados.

La planificación comunicada de Sprint 4 (16 h) sigue pendiente de aprobación docente, y a 01/01 se registran 18 h declaradas: 6 h el 20/12, 3 h el 31/12 y 9 h el 01/01. La revisión interna del Sprint 4 cerró las siete historias completas y la parte realizada de SAPO-005. La división conserva el criterio de denegación HTTP pendiente en SAPO-033 (#57), sin ampliar el alcance. El Product Backlog pasa a 33 historias, 15 cerradas (45,5 %); antes del cierre era 7/32 (21,9 %). La [planificación](SPRINT_4_PLAN.md), el [registro de dedicación](SPRINT_4_WORKLOG.md) y el [registro técnico](SPRINT_4_TECHNICAL_LOG.md) constituyen la referencia de resultados y evidencias de la iteración.


## 21. Revisión de planificación de continuidad — 02/01/2027

Tras revisar las indicaciones docentes y la propuesta aprobada, se acuerda incorporar al Sprint 5 los tres CRUD básicos completos (PERSONA, INCIDENCIA, TIPO_INCIDENTE) además de ORGANIZACION con logotipo configurable; permisos parametrizables en base de datos, ayuda contextual, presentación de informes y validación de recuperación. No consta una excepción escrita al número mínimo de CRUD. El cambio está acordado internamente, pendiente de aprobación docente. Las historias SAPO-009 (#9), SAPO-034 (#58), SAPO-035 (#59) y SAPO-036 (#60) se añaden a las doce ya asignadas; SAPO-017 amplía su criterio de logotipo. La tarea técnica #61 recoge S5-T1–T6 sin sumar historias al Product Backlog. El [plan revisado](SPRINT_5_PLAN.md) estima 33,5 h más 5,5 h de margen, preserva el periodo 03–16/01 y la revisión de 14/01. El cierre de Sprint 4 queda en 15/33; el nuevo denominador de 36 no altera las historias cerradas ni las horas declaradas. El nuevo punto de partida es 15/36 (41,7 %), sin confundir el indicador no ponderado con funcionalidad implementada. Por tratarse de una ampliación de planificación, no se modifica código, esquema ni datos del Sprint 4. La asignación de los nuevos elementos al tablero corresponde al responsable.
