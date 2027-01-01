# Propuesta de planificación del Sprint 4 — S.A.P.O.

> **Estado: planificación de trabajo preparada para comunicar en el Informe 03; el responsable confirmó su sincronización con GitHub Projects. La planificación sigue pendiente de aprobación docente.**  
> Esta planificación sustituye como candidato de trabajo al listado amplio de 17 historias incluido inicialmente en la hoja de ruta. No modifica el Product Backlog. El responsable confirmó que actualizó las fechas de iteración y asignó a Sprint 4 las ocho historias #4, #5, #6, #7, #12, #13, #14 y #16; las candidatas de Sprint 5 permanecen sin asignar.  
> **Periodo previsto revisado:** 20/12/2026–02/01/2027.  
> **Entrega del informe:** 02/01/2027.  
> **Hito de revisión anticipada:** 14/01/2027.  
> **Capacidad estimada original:** 16 horas. Situación real confirmada el 01/01/2027: **18 horas efectivas declaradas** (6 h el 20/12, 3 h el 31/12 y 9 h el 01/01: 4 h iniciales + 5 h adicionales retrospectivas); 0 horas y ninguna actividad del 21 al 30/12. Las previsiones de los días sin actividad se cancelan, no se arrastran como deuda ni se fuerzan para alcanzar 16 horas. La diferencia entre estimación y dedicación declarada es de +2 h.
> **Base de datos objetivo adoptada:** `sapo_db`, que desde el 20/12/2026 identifica la copia restaurada y migrada a JSONB (antes `sapo_db_jsonb_prueba_20261218`). La base pre-JSONB se conserva como `sapo_db_pre_jsonb_20261220` y la histórica como `sapo_db_original_20261128`. El intercambio de nombres está ejecutado y verificado. La nueva `sapo_db` acepta conexiones y el diagnóstico posterior al renombrado ha confirmado 25 tablas/191 columnas, `AUDITORIA_CAMPO`, catálogos y privilegios de autenticación de `sapo_app`. La base anterior y la histórica permanecen bloqueadas. La conexión real del backend se ha probado: el pool devuelve `sapo_db`, `sapo_app`, `public` y PostgreSQL 18.7.

## 1. Objetivo del Sprint

Entregar un primer flujo funcional de extremo a extremo para el prototipo: un usuario ficticio inicia sesión, el backend comprueba sus permisos, el usuario autorizado registra y localiza personas ficticias y puede registrar incidencias, asociarles personas y consultar el resultado.

El incremento debe poder demostrarse con datos exclusivamente ficticios mediante una interfaz web mínima y la API REST. La prioridad es tener un circuito pequeño, integrado y probado; no intentar implementar en una sola iteración todos los módulos de la hoja de ruta.

Este sprint continúa el orden de trabajo indicado por el profesor: diseñar antes de construir, desarrollar de forma incremental y revisar el incremento al finalizar. Al tratarse de Single Scrum, se descomponen las historias en tareas pequeñas y manejables y se ajusta el alcance a la capacidad individual.

## 2. Estado técnico de partida y restricciones

El estado de partida del 18/12 incluía el backend Node.js/Express y los endpoints técnicos de salud/conexión. A partir del 20/12 se incorporaron autenticación (`POST /api/auth/login`, `GET /api/auth/me`), la matriz de permisos y una primera API protegida de personas (`GET/POST /api/personas` y consultas por DNI/ID). Los puntos siguientes recogen el estado inicial y las comprobaciones realizadas al comienzo de Sprint 4.
- `backend/package.json` incluye dotenv, Express y pg; no se han añadido dependencias externas para autenticación/autorización. SAPO-004 cuenta con evidencias HTTP de autenticación, bloqueo, expiración y revocación. Las cinco pruebas de autorización y las cinco de validación de personas se ejecutaron localmente junto con las seis originales: 16/16 aprobadas, 0 fallos.
- `frontend/` solo contiene directorios `.gitkeep`; no existe todavía una interfaz web implementada.
- `tests/unit/` y `tests/integration/` están vacíos.
- La base anterior `sapo_db` conserva el esquema pre-JSONB de 24 tablas/187 columnas.
- La copia restaurada `sapo_db_jsonb_prueba_20261218` contiene el esquema migrado de 25 tablas/191 columnas, con `AUDITORIA_CAMPO` y sin las columnas JSONB antiguas de `AUDITORIA` ni `EJECUCION_PROCESO.resultado`.
- El ensayo del 18/12/2026 comparó los recuentos de las 24 tablas compartidas y 20 registros de catálogo entre origen y copia, sin discrepancias. La comparación no fue fila a fila de todas las tablas.
- El diagnóstico del 20/12/2026 en la copia JSONB confirmó PostgreSQL 18.7, 25 tablas, 191 columnas, tres perfiles, una organización y siete tipos de incidente.

**Decisión de base de datos para Sprint 4:** no desarrollar nuevas funcionalidades sobre la base pre-JSONB. La base objetivo es `sapo_db`, que identifica la copia JSONB restaurada y migrada. La base anterior se conserva como `sapo_db_pre_jsonb_20261220` y la histórica como `sapo_db_original_20261128`. Los permisos mínimos de autenticación de `sapo_app` se concedieron y verificaron el 20/12/2026 mediante `database/security/GRANTS_SAPO_APP_AUTH_SPRINT4.sql`. El backup completo previo a la adopción se generó correctamente. Los renombrados y la habilitación de conexiones están ejecutados; el diagnóstico posterior confirmó 25 tablas/191 columnas, `AUDITORIA_CAMPO`, catálogos y privilegios. El backend Node.js también ha respondido HTTP 200 en `GET /api/health/database`, con `database.status = connected`. La identidad efectiva del pool Node.js se ha comprobado explícitamente: `sapo_db` / `sapo_app` / `public` / PostgreSQL 18.7. La implementación de SAPO-004 está en `main`; las seis pruebas unitarias originales pasaron, `AUTH_TOKEN_SECRET` se comprobó localmente configurado (64 bytes), las cuentas demo se provisionaron y las pruebas HTTP de login, bloqueo, caducidad y revocación se completaron. La matriz/middleware de autorización también está en `main`; sus cinco pruebas unitarias pasaron y está integrado en la API inicial de personas. El 31/12 se verificaron por HTTP la conectividad, el login y el listado de personas con ambos perfiles, además de 7/7 casos negativos/de validación. Siguen pendientes una alta válida con persistencia y una operación real que demuestre la denegación diferenciada entre perfiles. La base pre-JSONB y la histórica permanecen bloqueadas para nuevas conexiones.

**Continuidad de datos y trabajo:** la copia JSONB procede de un backup completo de `sapo_db` realizado el 18/12/2026. Por tanto, conserva el estado de los datos de aquella fecha y el trabajo de base de datos realizado hasta entonces; no es una base vacía ni requiere repetir la carga de catálogos. Los diagnósticos ejecutados posteriormente sobre la base pre-JSONB se conservan como evidencia histórica de comparación, pero no se contabilizan como implementación funcional del Sprint 4.

La organización ficticia y los siete tipos de incidente existentes en los catálogos se reutilizan como datos de referencia. No se volverá a ejecutar la carga #51 en la base activa ni se fijarán manualmente valores de columnas identity.

**Diagnóstico para cuentas de prueba (20/12/2026):** `sapo_db` tiene 0 usuarios y 0 historiales/asignaciones. Existen los tres perfiles activos (ADMINISTRADOR, SUPERVISOR y AGENTE), la organización activa `ORGANIZACION DEMO SAPO` y tres unidades activas: DIRECCION GENERAL, SEGURIDAD CIUDADANA e INVESTIGACION. La provisión de prueba se completó el 20/12/2026: `admin.demo` está activo con perfil ADMINISTRADOR y `agente.demo` está activo con perfil AGENTE, pertenencia a la organización demo y adscripción a SEGURIDAD CIUDADANA. La consulta independiente devolvió exactamente dos filas y confirmó ambas asignaciones vigentes. La plantilla canónica se conserva en `database/security/PROVISIONAR_CUENTAS_DEMO_SPRINT4.sql`; no debe repetirse la provisión inicial. Los hashes se generaron localmente y nunca se guardaron en GitHub.

## 3. Sprint Backlog propuesto

| ID | Historia | Resultado comprometido | Estimación |
|---|---|---|---:|
| #4 · SAPO-004 | Inicio de sesión | Autenticar usuarios ficticios con credenciales válidas, rechazar las inválidas y no almacenar contraseñas en texto plano. | 2 h |
| #5 · SAPO-005 | Permisos por perfil | Proteger en backend las operaciones del circuito y diferenciar al menos ADMINISTRADOR y AGENTE. | 1,5 h |
| #6 · SAPO-006 | Alta de persona | Registrar personas ficticias con validación y prevención de identificadores duplicados. | 1,5 h |
| #7 · SAPO-007 | Consulta de personas | Listar y buscar por identificador, con campos permitidos y resultado vacío controlado. | 1 h |
| #12 · SAPO-012 | Alta de incidencia | Crear incidencias con organización/tipo activos, ubicación opcional e inicio en REGISTRADO fijado por servidor/base. | 1,5 h |
| #13 · SAPO-013 | Asociación de personas | Vincular personas activas a incidencias activas no terminales, con tipos permitidos y sin duplicados activos. | 1,5 h |
| #14 · SAPO-014 | Consulta de incidencias | Listar y consultar incidencias por identificador, con errores controlados. | 1,5 h |
| #16 · SAPO-016 | Ficha integrada | Mostrar datos principales de la incidencia y sus personas vinculadas; representar correctamente que no existan personas. | 1 h |
| | **Subtotal de historias** | | **11,5 h** |

### Tareas técnicas del Sprint Backlog

| Tarea | Trabajo | Estimación |
|---|---|---:|
| T1 | Preparar credenciales de prueba exclusivamente ficticias, asignación de perfiles mediante `HISTORIAL_PERFIL_USUARIO`, configuración segura por variables de entorno y estrategia de autenticación. | 1 h |
| T2 | Crear la interfaz web mínima en HTML/CSS/JavaScript para login, alta/búsqueda de personas y alta/consulta de incidencias; consumir exclusivamente la API. | 2 h |
| T3 | Añadir pruebas unitarias/de integración del flujo comprometido, errores y permisos; documentar datos de prueba y ejecución reproducible. | 1,5 h |
| | **Subtotal de tareas técnicas** | **4,5 h** |

**Esfuerzo total propuesto: 16 horas.**

Las estimaciones son iniciales y deben revisarse si el primer contacto con el código o con la base activa revela una dependencia no prevista. Las pruebas básicas de cada historia forman parte de su aceptación; T3 cubre la comprobación transversal del flujo integrado, no sustituye las pruebas propias de cada historia.

## 4. Orden de dependencias

1. **Autenticación y permisos (#4–#5):** crear el mecanismo de identidad y el middleware de protección. Las verificaciones de permiso se realizarán en el servidor; ocultar botones en la interfaz no cuenta como autorización.
2. **Personas (#6–#7):** alta y consulta/listado para que existan registros que puedan vincularse.
3. **Incidencias (#12):** alta usando catálogos existentes y estado inicial REGISTRADO fijado en servidor/base de datos.
4. **Vinculación (#13):** asociar personas previamente creadas a incidencias existentes, respetando actividad, estado y unicidad.
5. **Consulta y ficha (#14–#16):** recuperar el listado, detalle y personas vinculadas desde datos persistidos.
6. **Interfaz y pruebas transversales (T2–T3):** integrar las operaciones anteriores y recorrer el flujo completo.

### Condiciones técnicas de seguridad

- La contraseña se almacenará exclusivamente como hash derivado con un mecanismo adecuado; no se guardarán secretos ni credenciales de prueba en el repositorio.
- El mecanismo de sesión/token tendrá caducidad y validación en servidor, con secretos fuera del código y del control de versiones.
- Los perfiles de prueba serán ADMINISTRADOR y AGENTE, siguiendo la propuesta de diseño; SUPERVISOR se conserva en el modelo global, pero no se implementa en este incremento.
- Se utilizarán consultas parametrizadas y validación de entradas en el servidor.
- Las respuestas no expondrán trazas, consultas, credenciales ni datos de configuración.
- Los datos de personas/incidencias serán ficticios. La interfaz no se conectará directamente a PostgreSQL.

## 5. Fuera del Sprint 4

No se comprometen en esta iteración:
- #8 · Modificar datos de persona.
- #15 · Cambiar estado de incidencia y registrar el evento de auditoría correspondiente.
- #17 · CRUD mínimo de datos generales de organización.
- #18–#19 · Detección automática de pendientes y creación de avisos.
- #20 (SAPO-020) y #41 (SAPO-021) · Dos reportes.
- #42 (SAPO-022) · Estadística agregada.
- #43 (SAPO-023) · Auditoría mínima transversal de todas las operaciones.
- #47 (SAPO-027) · Campaña completa de pruebas funcionales e integración de todo el incremento.
- #49 (SAPO-029) · Prueba final de copia/restauración exigida por el alcance.

Estas historias siguen perteneciendo al incremento del proyecto, no pasan a ser Futuro. Se proponen para Sprint 5, previa estimación y ajuste de capacidad. La estructura JSONB ya estará adoptada como base de trabajo al iniciar las funcionalidades posteriores, por lo que Sprint 5 no deberá repetir esa migración. Podrá centrarse en la implementación de la escritura transaccional de auditoría en `AUDITORIA`/`AUDITORIA_CAMPO`, las transiciones auditadas y el proceso automático, además de las pruebas de backup/restauración que sigan pendientes. La adopción de la copia en Sprint 4 no elimina la obligación de conservar un procedimiento documentado de recuperación y reversión.

## 6. Calendario y registro de dedicación

El responsable confirma que no pudo trabajar del 21 al 30/12: se registran 0 horas efectivas y ninguna actividad en esas fechas. El total efectivo confirmado al cierre del 31/12 es de 9 horas (6 h el 20/12 y 3 h el 31/12; 0 h del 21 al 30/12). Véase `docs/SPRINT_4_WORKLOG.md`.

| Fecha | Dedicación efectiva | Trabajo / estado real |
|---|---:|---|
| Domingo 20/12/2026 | **6 h** | Adopción base JSONB, autenticación, cuentas demo, autorización inicial, API de personas y batería unitaria 16/16. |
| 21/12/2026 | **0 h** | Sin actividad; el responsable no pudo trabajar. |
| 22/12/2026 | **0 h** | Sin actividad; el responsable no pudo trabajar. |
| 23/12/2026 | **0 h** | Sin actividad; el responsable no pudo trabajar. |
| 24/12/2026 | **0 h** | Sin actividad; el responsable no pudo trabajar. |
| 25–27/12/2026 | 0 h | Sin sesiones planificadas. |
| 28/12/2026 | **0 h** | Sin actividad; el responsable no pudo trabajar. |
| 29/12/2026 | **0 h** | Sin actividad; el responsable no pudo trabajar. |
| 30/12/2026 | **0 h** | Sin actividad; el responsable no pudo trabajar. |
| Jueves 31/12/2026 | **3 h efectivas** | GRANTS mínimos de PERSONA aplicados; health check, login/consulta con ADMINISTRADOR y AGENTE; 7/7 pruebas HTTP de autenticación/validación superadas. Sin altas ni cambios de datos de negocio. |
| Viernes 01/01/2027 | **9 h declaradas** | 4 h iniciales y 5 h retrospectivas adicionales. Pruebas PERSONA, alta de INCIDENCIA, circuito integrado y preparación de validación local. |
| **Total efectivo a 01/01** | **18 h** | 6 h el 20/12 + 3 h el 31/12 + 9 h el 01/01. Estimación original: 16 h. |

El calendario de ejecución registra 6 horas el 20/12, 0 horas del 21 al 30/12, 3 horas el 31/12 y 9 horas declaradas el 01/01. No se dispone de un reparto completo por historia o tarea. Si una historia no cumple todos sus criterios, se revisará su alcance y se dividirán expresamente la parte terminada y la pendiente conforme a las directrices del profesor, previa revisión del responsable.

## 7. Definition of Done propuesta

- Cada historia seleccionada cumple todos sus criterios de aceptación y se enlaza a su evidencia.
- La autenticación y autorización se verifican en backend con dos perfiles ficticios, incluyendo al menos una petición no autorizada.
- Las altas y consultas de personas/incidencias persisten en PostgreSQL y respetan claves, restricciones y reglas de negocio.
- La asociación se recupera en la ficha/listado y no permite relaciones activas duplicadas.
- La interfaz consume la API y permite ejecutar el flujo sin acceder directamente a la base de datos.
- Se prueban, como mínimo, entradas inválidas, identificadores inexistentes, duplicados y permisos insuficientes.
- La configuración y los pasos de ejecución están documentados; no se versionan secretos ni credenciales.
- Se muestran solo datos ficticios.
- El incremento se demuestra y revisa antes de la entrega del informe de Sprint 4.

## 8. Riesgos y mitigaciones identificados al 31/12 (registro histórico)

| Riesgo | Impacto | Mitigación |
|---|---|---|
| El frontend sigue sin implementar y el objetivo de flujo completo supera el avance funcional acreditado a 31/12. | Alto | No presentar el objetivo como logrado; priorizar primero alta/persistencia de PERSONA y después revisar capacidad antes de abordar incidencias o interfaz. |
| La autorización diferenciada entre perfiles no se ha demostrado por HTTP. | Alto | No inventar endpoints; identificar una operación real del alcance con permisos distintos o trasladar la evidencia a la iteración en la que exista esa operación. |
| Las horas son limitadas para ocho historias y una interfaz. | Alto | Mantener 16 h como capacidad máxima propuesta; recortar primero acabado visual, no las validaciones de seguridad ni los criterios de aceptación. |
| La API de personas tiene pruebas HTTP negativas, pero falta demostrar alta válida, persistencia, búsqueda y duplicado. | Alto | Antes de insertar, comprobar que el DNI ficticio no existe; ejecutar una única alta, recuperar el registro y probar el conflicto de duplicado. |
| El flujo principal puede revelar defectos de modelo o integridad. | Medio | Utilizar datos ficticios de prueba y registrar cualquier cambio de esquema por separado, con justificación y pruebas. |

## 9. Preparación de la revisión anticipada del 14/01/2027

El incremento de Sprint 4 debe quedar disponible y estable para la revisión anticipada del 14/01. El informe de cierre de Sprint 4 se prevé para el 02/01/2027, al término de esta iteración. Documentará el resultado real, las historias terminadas, las pendientes y los problemas encontrados. La revisión anticipada del 14/01 tendrá lugar durante Sprint 5; no se presentarán como terminadas funcionalidades que todavía no estén implementadas.

La entrega anticipada es un hito de revisión, no una nueva convocatoria ni una razón para cerrar historias incompletas.

## 10. Enlaces y referencias

- [GitHub Projects](https://github.com/users/Zanguango/projects/1)
- [Repositorio](https://github.com/Zanguango/SAPO)
- [Product Backlog](PRODUCT_BACKLOG.md)
- [Project Baseline](PROJECT_BASELINE.md)
- [Registro diario Sprint 4](SPRINT_4_WORKLOG.md)
- [Registro técnico Sprint 4](SPRINT_4_TECHNICAL_LOG.md)
- [Arquitectura](ARCHITECTURE.md)
- [Diseño de datos](DATABASE_DESIGN.md)
- [Flujos y campos de interfaces](UI_FLOWS_AND_FIELDS.md)
- [Wireframes](UI_WIREFRAMES.md)
- Issues: [#4](https://github.com/Zanguango/SAPO/issues/4), [#5](https://github.com/Zanguango/SAPO/issues/5), [#6](https://github.com/Zanguango/SAPO/issues/6), [#7](https://github.com/Zanguango/SAPO/issues/7), [#12](https://github.com/Zanguango/SAPO/issues/12), [#13](https://github.com/Zanguango/SAPO/issues/13), [#14](https://github.com/Zanguango/SAPO/issues/14), [#16](https://github.com/Zanguango/SAPO/issues/16).

**Límite del prototipo:** datos exclusivamente ficticios, sin conexión con sistemas reales ni despliegue en producción.

**Criterio de estado:** la planificación se comunicó con el Informe 03 y el responsable confirmó la actualización del campo Sprint/Iteration de GitHub Projects para reflejar el calendario revisado y las ocho historias seleccionadas. La planificación continúa pendiente de aprobación docente. El worklog `docs/SPRINT_4_WORKLOG.md` recoge la dedicación real y los ajustes de alcance.


## 11. Estado comprobado de autenticación (20/12/2026)

La base JSONB `sapo_db` está adoptada y el backend conecta como `sapo_app`. Se han provisionado y verificado las cuentas ficticias `admin.demo` (ADMINISTRADOR) y `agente.demo` (AGENTE).

Evidencia funcional ya obtenida:
- Ambas cuentas superan `POST /api/auth/login` y `GET /api/auth/me`; reciben token Bearer con expiración de 900 segundos.
- Las credenciales incorrectas se rechazan con HTTP 401.
- Cinco fallos consecutivos activan el bloqueo temporal; la contraseña correcta no lo elude y la recuperación posterior quedó verificada.
- Tokens válidos, ausentes, manipulados y caducados se comprobaron por HTTP.
- La revocación mediante incremento de `auth_version` se comprobó: el token anterior responde 401 y un nuevo login funciona.

**Estado SAPO-004:** los criterios descritos en la issue #4 están técnicamente cubiertos por las evidencias disponibles. La issue sigue abierta en GitHub hasta su revisión/cierre formal; no se afirma que esté cerrada.

## 12. Estado de autorización y API inicial de personas (20/12/2026)

### SAPO-005 — Autorización por perfil

La matriz y el middleware `requirePermission` están implementados. Las cinco pruebas unitarias de autorización pasaron y el middleware está montado en las rutas de personas:
- `GET /api/personas` y `GET /api/personas/:id`: autenticación + `persona:read`.
- `POST /api/personas`: autenticación + `persona:write`.

ADMINISTRADOR y AGENTE comparten esos permisos de personas. Por tanto, las pruebas unitarias y esta integración no demuestran todavía una operación de negocio denegada a uno de los perfiles. SAPO-005 permanece abierta hasta realizar una prueba HTTP real permitida/denegada según perfil en una operación incluida en el alcance, sin crear endpoints artificiales.

### SAPO-006/007 — Personas

Se incorporó la primera implementación de listado, búsqueda exacta por DNI normalizado, consulta por ID y alta. Las cinco pruebas unitarias del validador pasaron. La batería local completa ejecutada después de actualizar `main` fue de **16/16 aprobadas, 0 fallos**.

Verificaciones realizadas el 31/12/2026:
1. Se ejecutó correctamente `database/security/GRANTS_SAPO_APP_PERSONA_SPRINT4.sql` en `sapo_db`; el bloque de verificación confirmó privilegios mínimos para `sapo_app`.
2. El health check confirmó conexión PostgreSQL y el login/listado HTTP funcionó con ADMINISTRADOR y AGENTE.
3. Se superaron 7/7 pruebas HTTP de autenticación y validación: 401 sin token, 400 por ID/DNI/cuerpo inválidos, 404 por ID inexistente y rechazo de campos no permitidos.

Pendiente: alta válida con datos ficticios, persistencia, recuperación del registro, búsqueda por DNI existente y conflicto 409 por duplicado. No se insertaron personas en las pruebas del 31/12.

SAPO-006/007 permanecen abiertas hasta que se complete la prueba de integración y se evidencien todos los criterios de aceptación.

## 13. Registro diario y redistribución

Al cierre del 31/12/2026, la dedicación efectiva acumulada es de **9 horas**: 6 h el 20/12 y 3 h el 31/12; del 21 al 30/12 no hubo actividad ni dedicación. No existe desglose fiable por historia o tarea, por lo que no se distribuyen horas artificialmente por ticket. La estimación original de 16 horas queda como previsión no alcanzada, no como deuda. Las 7 horas no realizadas respecto a esa estimación no se imputan ni se arrastran.

El detalle cronológico y las evidencias están en `docs/SPRINT_4_WORKLOG.md` y `docs/SPRINT_4_TECHNICAL_LOG.md`. El estado al cierre distingue las pruebas HTTP negativas ya realizadas de las pruebas de alta válida/persistencia que continúan pendientes. El alcance restante se ajustará a la capacidad real sin cerrar historias incompletas.


## Corte de seguimiento del 01/01/2027 (no altera la planificación comunicada)

En un entorno independiente asistido por IA se han superado 16/16 pruebas unitarias y 25/25 comprobaciones de integración/preparación/SQL sobre PostgreSQL 18.7. SAPO-006/007 disponen de evidencia de los criterios de aceptación en ese entorno; falta su revisión formal y la demostración en el entorno de desarrollo del responsable. SAPO-005 continúa abierta y no se acreditan las historias de incidencias ni la interfaz. Véase [registro técnico, apartado 32](SPRINT_4_TECHNICAL_LOG.md#32-pruebas-independientes-de-integración-persona-01012027). Se preserva el alcance planificado, la aprobación docente pendiente, el calendario y las 9 h efectivas confirmadas hasta el 31/12; no se imputan horas de ejecución asistida al responsable.


### Continuación del corte del 01/01/2027 — evidencia local

Se verificó posteriormente la instalación Windows del responsable: 16/16 unitarias y 16/16 comprobaciones HTTP locales adicionales contra `sapo_db`, incluida alta ficticia, persistencia por API, consulta por ID/DNI normalizado y duplicado. [Registro técnico, apartado 33](SPRINT_4_TECHNICAL_LOG.md#33-validación-http-en-la-instalación-windows-del-responsable-01012027). SAPO-006/007 cuentan con evidencia local para revisión/cierre formal; SAPO-004 conserva la evidencia técnica y SAPO-005 no está cerrada. La planificación comunicada no se modifica, la aprobación docente no se presume y no se atribuyen horas de ejecución asistida al responsable.


### Continuación del corte del 01/01/2027 — SAPO-012

Backend inicial de alta/catálogos de incidencias implementado y verificado en aislamiento: 22/22 pruebas unitarias, 25/25 regresión PERSONA, 40/40 comprobaciones de integración y SQL. Pendiente aplicar la concesión revisada y acreditar la instalación local, así como implementar S08. SAPO-013/014/016 y SAPO-005 permanecen pendientes; no se sustituye el plan comunicado ni se infiere aprobación o dedicación adicional. Evidencia: [registro técnico, apartado 34](SPRINT_4_TECHNICAL_LOG.md#34-sapo-012--diseño-alta-de-incidencias-y-permisos-01012027).


### Evidencia local posterior del 01/01/2027 — SAPO-012

Con autorización expresa, copia local comprobada y concesión revisada, el backend de alta de incidencias se validó en Windows: 22/22 unitarias y 17/17 comprobaciones HTTP/SQL, con registro ficticio persistido en REGISTRADO. [Registro técnico, apartado 35](SPRINT_4_TECHNICAL_LOG.md#35-sapo-012--concesión-y-alta-validada-en-windows-01012027). SAPO-012 dispone de evidencia técnica local de backend; S08 y revisión formal pendientes. No se modifica la planificación comunicada o el tablero ni se atribuyen horas de IA al responsable.


**Actualización horaria del 01/01 a las 17:52:** el responsable declara 4 h efectivas de la jornada, total 13 h. No se imputan horas adicionales de ejecución asistida ni se altera la planificación comunicada.


### Corte integrado del 01/01/2027

Se dispone del circuito backend e interfaz mínima del objetivo comprometido, verificado de extremo a extremo en navegador con PostgreSQL 18.7 aislado: 25/25 unitarias y 56/56 verificaciones integradas; regresiones PERSONA y alta INCIDENCIA superadas. Pendiente revisión de la concesión de vínculos, aplicación y demostración local. SAPO-005 sigue sin una operación real diferenciada por perfil. Se preserva el alcance planificado y la aprobación docente pendiente; dedicación efectiva declarada 13 h. [Registro técnico, apartado 36](SPRINT_4_TECHNICAL_LOG.md#36-circuito-integrado-de-incidencias-01012027).


### Actualización de dedicación del 01/01/2027 a las 19:05 CET

El responsable declara retrospectivamente 5 h reales adicionales desde el último corte de 4 h. La jornada del 01/01 suma 9 h y el Sprint 4 acumula **18 h declaradas**, 2 h por encima de la estimación original de 16 h. Se mantiene la planificación comunicada y no se presume aprobación docente. El alcance con estimación nominal del tramo posterior es SAPO-013 (1,5 h), SAPO-014 (1,5 h), SAPO-016 (1 h) y T2 (2 h): 6 h; T3 es transversal a toda la iteración (1,5 h), no se duplica. No hay un desglose fiable de las 5 h reales entre tickets. El código está publicado y sincronizado; 25/25 unitarias en Windows y copia previa a vinculación verificada; la concesión y la validación HTTP local siguen pendientes por desconexión del equipo. No se modifican las historias ni el tablero.

### Validación local posterior del 01/01/2027

La concesión de vinculación se aplicó en sapo_db tras comprobar una copia de seguridad previa. El circuito bb9048d superó 25/25 comprobaciones locales HTTP/SQL e interfaz servida; se conservó un vínculo TESTIGO ficticio activo. La revisión final 11f3bb8 se sincronizó en Windows con 29/29 pruebas del backend. Chrome confirmó la consulta de la ficha integrada y la navegación a la persona vinculada. El archivo lógico positivo se verificó en aislamiento; no se archivó el vínculo de demostración. SAPO-005 continúa pendiente de una denegación real diferenciada por perfil. La dedicación declarada continúa en 18 h y las historias quedan pendientes de la revisión formal de cierre. [registro técnico, apartado 39](SPRINT_4_TECHNICAL_LOG.md#39-instalación-y-validación-local-del-circuito-01012027).

### Resultado de revisión interna — 01/01/2027

Sin alterar la planificación originalmente comunicada, se revisaron las ocho historias del sprint. Se cerraron internamente las siete historias completas SAPO-004, 006, 007, 012, 013, 014 y 016 y la parte realizada de SAPO-005 (#5). La comprobación HTTP de un permiso exclusivo real se trasladó a SAPO-033 (#57), según la división acordada. El Sprint Backlog original se conserva como registro de la previsión de 16 h. Se han declarado 18 h de ejecución hasta el 01/01; no se presume aprobación docente ni la entrega del vídeo. El [informe técnico de cierre](SPRINT_4_CLOSURE_REPORT.md) y el Product Backlog reflejan el resultado.
