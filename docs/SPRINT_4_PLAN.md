# Propuesta de planificación del Sprint 4 — S.A.P.O.

> **Estado: planificación de trabajo preparada por el responsable para comunicar en el Informe 03 y reflejar en GitHub Projects.**  
> Esta planificación sustituye como candidato de trabajo al listado amplio de 17 historias incluido inicialmente en la hoja de ruta. No modifica el Product Backlog; las fechas y la asignación del campo Sprint del tablero deben sincronizarse con este documento.  
> **Periodo previsto revisado:** 20/12/2026–02/01/2027.  
> **Entrega del informe:** 02/01/2027.  
> **Hito de revisión anticipada:** 14/01/2027.  
> **Capacidad propuesta:** 16 horas en ocho jornadas de trabajo de aproximadamente 2 h; 01/01 y 06/01, fines de semana, sin sesiones planificadas.  
> **Base de datos objetivo adoptada:** `sapo_db`, que desde el 20/12/2026 identifica la copia restaurada y migrada a JSONB (antes `sapo_db_jsonb_prueba_20261218`). La base pre-JSONB se conserva como `sapo_db_pre_jsonb_20261220` y la histórica como `sapo_db_original_20261128`. El intercambio de nombres está ejecutado y verificado. La nueva `sapo_db` acepta conexiones y el diagnóstico posterior al renombrado ha confirmado 25 tablas/191 columnas, `AUDITORIA_CAMPO`, catálogos y privilegios de autenticación de `sapo_app`. La base anterior y la histórica permanecen bloqueadas. La conexión real del backend se ha probado: el pool devuelve `sapo_db`, `sapo_app`, `public` y PostgreSQL 18.7.

## 1. Objetivo del Sprint

Entregar un primer flujo funcional de extremo a extremo para el prototipo: un usuario ficticio inicia sesión, el backend comprueba sus permisos, el usuario autorizado registra y localiza personas ficticias y puede registrar incidencias, asociarles personas y consultar el resultado.

El incremento debe poder demostrarse con datos exclusivamente ficticios mediante una interfaz web mínima y la API REST. La prioridad es tener un circuito pequeño, integrado y probado; no intentar implementar en una sola iteración todos los módulos de la hoja de ruta.

Este sprint continúa el orden de trabajo indicado por el profesor: diseñar antes de construir, desarrollar de forma incremental y revisar el incremento al finalizar. Al tratarse de Single Scrum, se descomponen las historias en tareas pequeñas y manejables y se ajusta el alcance a la capacidad individual.

## 2. Estado técnico de partida y restricciones

A 18/12/2026, el repositorio contiene:
- Backend Node.js/Express con `GET /api/health`, `GET /api/health/database`, `POST /api/auth/login` y `GET /api/auth/me`. No existen aún endpoints de negocio ni repositorios de personas/incidencias. El middleware de autenticación está implementado; la matriz y middleware de autorización inicial se añadieron el 20/12/2026.
- `backend/package.json` incluye dotenv, Express y pg; no se han añadido dependencias externas para autenticación/autorización. SAPO-004 se probó localmente con 6/6 pruebas unitarias correctas y evidencias HTTP; la matriz de autorización añade cinco pruebas nuevas todavía pendientes de ejecución local.
- `frontend/` solo contiene directorios `.gitkeep`; no existe todavía una interfaz web implementada.
- `tests/unit/` y `tests/integration/` están vacíos.
- La base anterior `sapo_db` conserva el esquema pre-JSONB de 24 tablas/187 columnas.
- La copia restaurada `sapo_db_jsonb_prueba_20261218` contiene el esquema migrado de 25 tablas/191 columnas, con `AUDITORIA_CAMPO` y sin las columnas JSONB antiguas de `AUDITORIA` ni `EJECUCION_PROCESO.resultado`.
- El ensayo del 18/12/2026 comparó los recuentos de las 24 tablas compartidas y 20 registros de catálogo entre origen y copia, sin discrepancias. La comparación no fue fila a fila de todas las tablas.
- El diagnóstico del 20/12/2026 en la copia JSONB confirmó PostgreSQL 18.7, 25 tablas, 191 columnas, tres perfiles, una organización y siete tipos de incidente.

**Decisión de base de datos para Sprint 4:** no desarrollar nuevas funcionalidades sobre la base pre-JSONB. La base objetivo es `sapo_db`, que identifica la copia JSONB restaurada y migrada. La base anterior se conserva como `sapo_db_pre_jsonb_20261220` y la histórica como `sapo_db_original_20261128`. Los permisos mínimos de autenticación de `sapo_app` se concedieron y verificaron el 20/12/2026 mediante `database/security/GRANTS_SAPO_APP_AUTH_SPRINT4.sql`. El backup completo previo a la adopción se generó correctamente. Los renombrados y la habilitación de conexiones están ejecutados; el diagnóstico posterior confirmó 25 tablas/191 columnas, `AUDITORIA_CAMPO`, catálogos y privilegios. El backend Node.js también ha respondido HTTP 200 en `GET /api/health/database`, con `database.status = connected`. La identidad efectiva del pool Node.js se ha comprobado explícitamente: `sapo_db` / `sapo_app` / `public` / PostgreSQL 18.7. La implementación de SAPO-004 está en `main`; las seis pruebas unitarias locales originales pasaron (0 fallos), `AUTH_TOKEN_SECRET` se comprobó localmente configurado (64 bytes), las cuentas demo se provisionaron y las pruebas HTTP de login, bloqueo, caducidad y revocación se completaron. La matriz/middleware de autorización también está en `main`; las cinco nuevas pruebas se ejecutaron localmente y pasaron. Falta integrar la autorización en rutas de negocio reales. La base pre-JSONB y la histórica permanecen bloqueadas para nuevas conexiones.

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
- #20–#21 · Dos reportes.
- #22 · Estadística agregada.
- #23 · Auditoría mínima transversal de todas las operaciones.
- #27 · Campaña completa de pruebas funcionales e integración de todo el incremento.
- #29 · Prueba final de backup/restauración exigida por el alcance.

Estas historias siguen perteneciendo al incremento del proyecto, no pasan a ser Futuro. Se proponen para Sprint 5, previa estimación y ajuste de capacidad. La estructura JSONB ya estará adoptada como base de trabajo al iniciar las funcionalidades posteriores, por lo que Sprint 5 no deberá repetir esa migración. Podrá centrarse en la implementación de la escritura transaccional de auditoría en `AUDITORIA`/`AUDITORIA_CAMPO`, las transiciones auditadas y el proceso automático, además de las pruebas de backup/restauración que sigan pendientes. La adopción de la copia en Sprint 4 no elimina la obligación de conservar un procedimiento documentado de recuperación y reversión.

## 6. Calendario de trabajo propuesto

Se reservan ocho jornadas de aproximadamente dos horas. El Sprint comienza el domingo 20/12/2026; las sesiones previstas se realizan los días 21–24 y 28–31/12. No se planifican sesiones el 25/12 (Navidad), fines de semana ni el 01/01 (Año Nuevo).

| Fecha | Dedicación | Trabajo previsto |
|---|---:|---|
| Lunes 21/12/2026 | 2 h | T1 (1 h) y comienzo de #4 (1 h). |
| Martes 22/12/2026 | 2 h | Completar #4 y comenzar #5. |
| Miércoles 23/12/2026 | 2 h | Completar #5 y comenzar #6. |
| Jueves 24/12/2026 | 2 h | Completar #6 e iniciar #7. |
| Lunes 28/12/2026 | 2 h | Completar #7 y realizar #12: alta de incidencia. |
| Martes 29/12/2026 | 2 h | #13: asociación de personas a incidencias. |
| Miércoles 30/12/2026 | 2 h | #14 y comienzo de #16: listado, consulta y ficha. |
| Jueves 31/12/2026 | 2 h | Terminar #16, T2/T3, recorrido integrado y evidencias; priorizar correcciones bloqueantes. |
| **Total** | **16 h** | |

La distribución diaria es orientativa; el worklog registrará lo efectivamente realizado, no lo que se había previsto. Si una historia no cumple todos sus criterios, no se marcará como completada y se revisará el alcance antes de comprometerla.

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

## 8. Riesgos y mitigaciones

| Riesgo | Impacto | Mitigación |
|---|---|---|
| El backend parte solo de endpoints técnicos y no existe frontend implementado. | Alto | Mantener una interfaz mínima sin frameworks ni componentes innecesarios; priorizar un recorrido completo sobre el acabado visual. |
| Autenticación/perfiles dependen de USUARIO, PERFIL e HISTORIAL_PERFIL_USUARIO. | Alto | Validar primero el esquema de la base activa y preparar dos cuentas ficticias; no asumir que los catálogos implican usuarios ya creados. |
| Las horas son limitadas para ocho historias y una interfaz. | Alto | Mantener 16 h como capacidad máxima propuesta; recortar primero acabado visual, no las validaciones de seguridad ni los criterios de aceptación. |
| La copia JSONB todavía no está preparada para la aplicación porque `sapo_app` carece de privilegios DML/lectura sobre las tablas consultadas. | Alto | Conceder únicamente los permisos imprescindibles, validar backend y pruebas de humo y solo entonces efectuar el intercambio de nombres; conservar la base pre-JSONB. |
| El flujo principal puede revelar defectos de modelo o integridad. | Medio | Utilizar datos ficticios de prueba y registrar cualquier cambio de esquema por separado, con justificación y pruebas. |

## 9. Preparación de la revisión anticipada del 14/01/2027

El incremento de Sprint 4 debe quedar disponible y estable para la revisión anticipada del 14/01. El informe de cierre de Sprint 4 se prevé para el 02/01/2027, al término de esta iteración. Documentará el resultado real, las historias terminadas, las pendientes y los problemas encontrados. La revisión anticipada del 14/01 tendrá lugar durante Sprint 5; no se presentarán como terminadas funcionalidades que todavía no estén implementadas.

La entrega anticipada es un hito de revisión, no una nueva convocatoria ni una razón para cerrar historias incompletas.

## 10. Enlaces y referencias

- [GitHub Projects](https://github.com/users/Zanguango/projects/1)
- [Repositorio](https://github.com/Zanguango/SAPO)
- [Product Backlog](PRODUCT_BACKLOG.md)
- [Project Baseline](PROJECT_BASELINE.md)
- [Arquitectura](ARCHITECTURE.md)
- [Diseño de datos](DATABASE_DESIGN.md)
- [Flujos y campos de interfaces](UI_FLOWS_AND_FIELDS.md)
- [Wireframes](UI_WIREFRAMES.md)
- Issues: [#4](https://github.com/Zanguango/SAPO/issues/4), [#5](https://github.com/Zanguango/SAPO/issues/5), [#6](https://github.com/Zanguango/SAPO/issues/6), [#7](https://github.com/Zanguango/SAPO/issues/7), [#12](https://github.com/Zanguango/SAPO/issues/12), [#13](https://github.com/Zanguango/SAPO/issues/13), [#14](https://github.com/Zanguango/SAPO/issues/14), [#16](https://github.com/Zanguango/SAPO/issues/16).

**Límite del prototipo:** datos exclusivamente ficticios, sin conexión con sistemas reales ni despliegue en producción.

**Criterio de estado:** la planificación se comunica con el Informe 03. El campo Sprint/Iteration de GitHub Projects debe actualizarse para reflejar las fechas 20/12/2026–02/01/2027. El worklog recogerá la dedicación real y cualquier ajuste de alcance durante la ejecución.


## 11. Avance comprobado de autenticación (20/12/2026)

La base JSONB `sapo_db` está adoptada y el backend conecta como `sapo_app`. Se han provisionado y verificado las cuentas ficticias `admin.demo` (ADMINISTRADOR) y `agente.demo` (AGENTE).

Evidencia funcional:
- Ambas cuentas superan `POST /api/auth/login`.
- Ambas reciben token Bearer con expiración de 900 segundos.
- Ambas superan `GET /api/auth/me`, que devuelve su propia identidad y perfil.
- Las credenciales incorrectas se rechazan con HTTP 401.
- Un login correcto posterior restablece los intentos fallidos.
- En `agente.demo`, cinco intentos incorrectos consecutivos produjeron HTTP 401 y la base confirmó `intentos_fallidos=5`, `bloqueado_hasta` informado y `bloqueo_vigente=TRUE`, con aproximadamente 14,7 minutos restantes.

Pendiente para cerrar SAPO-004:
1. Probar revocación por `auth_version`/cuenta inactiva.
2. Ejecutar cualquier prueba adicional prevista por los criterios de aceptación y documentar evidencia.

SAPO-005 continúa pendiente: se debe implementar y probar autorización efectiva por rol en endpoints de negocio (acceso permitido para el perfil autorizado y denegado para el otro). La autenticación y la devolución de perfiles no acreditan todavía autorización por rol.

La recuperación tras el ensayo de bloqueo ya se ha completado: `agente.demo` se desbloqueó mediante UPDATE transaccional condicionado; consulta posterior confirmó ambas cuentas con contador cero y bloqueo NULL; el login de agente volvió a responder `ok` y `/api/auth/me` también. Quedan pendientes las pruebas de token ausente/manipulado/caducado y revocación por estado/`auth_version`.

Pruebas de tokens HTTP ya realizadas con `admin.demo`:
- Bearer válido: HTTP 200.
- Sin cabecera Authorization: HTTP 401.
- Firma manipulada: HTTP 401.
Caducidad y revocación por `auth_version` verificadas posteriormente; el token antiguo respondió 401 tras el `UPDATE 1` y el nuevo login volvió a responder 200.

Caducidad de token verificada el 20/12/2026: con TTL temporal de 5 segundos, `GET /api/auth/me` devolvió 200 antes de expirar y 401 tras esperar 7 segundos. Se restauró `AUTH_TOKEN_TTL_SECONDS=900`; el token volvió a permanecer válido tras 7 segundos (200).


Revocación por `auth_version` verificada el 20/12/2026: se emitió un token y se comprobó HTTP 200; tras incrementar `auth_version` en PostgreSQL (`UPDATE 1`), el token antiguo recibió HTTP 401; un login nuevo de `admin.demo` devolvió Login y `/api/auth/me` correctos. La variable antigua se eliminó de PowerShell.

Prueba de revocación completada: `admin.demo` obtuvo un token válido (200); PostgreSQL incrementó `auth_version` (`UPDATE 1`); la petición con el token previo respondió 401; un nuevo login y `/api/auth/me` funcionaron (200). Se eliminó el token previo de la memoria de PowerShell.

## 12. Autorización por perfil: primera implementación y dependencia de alcance (20/12/2026)

Se añadieron a `main`:
- `backend/src/security/permissions.js`: política de permisos derivada de la matriz del diseño `UI_FLOWS_AND_FIELDS.md`.
- `backend/src/middleware/authorization.middleware.js`: middleware `requirePermission(permission)` con respuesta 401 si falta identidad y 403 `Acceso denegado` si el perfil no está autorizado. Los permisos no definidos generan error al crear el middleware.
- `backend/test/authorization.middleware.test.js`: cinco pruebas unitarias nuevas.
- `docs/AUTHORIZATION_DESIGN_SPRINT4.md`: definición de permisos y estado.

Matriz relevante:
- ADMINISTRADOR y AGENTE: lectura/escritura de personas y operaciones del circuito de incidencias; lectura de datos generales de organización.
- Solo ADMINISTRADOR: escritura de datos generales de organización, reportes y estadística.
- La administración de usuarios/perfiles y el histórico completo de auditoría quedan fuera del incremento.

**Dependencia importante:** la planificación actual de Sprint 4 incluye SAPO-006/007/012/013/014/016, cuyas operaciones están permitidas a ambos perfiles en el diseño. Las operaciones que diferencian ADMINISTRADOR y AGENTE corresponden a SAPO-017/020/021/022, excluidas del Sprint 4. Hasta revisar formalmente el alcance o integrar una operación real de esas historias, la política se puede probar unitariamente, pero SAPO-005 no se considerará Done ni se afirmará que cada endpoint de negocio está protegido.

Resultado local confirmado el 20/12/2026: tras `git pull origin main`, `npm.cmd test` finalizó con 11 pruebas, 11 aprobadas, 0 fallidas, 0 omitidas. Las pruebas nuevas demuestran la política unitaria; no sustituyen las pruebas HTTP en rutas de negocio. Después de crear endpoints, cada ruta protegida deberá combinar `requireAuthentication` y el permiso específico correspondiente, y se deberá realizar una prueba HTTP permitida/denegada entre perfiles.

El 20/12/2026 se ejecutó localmente `npm.cmd test` tras actualizar `main`: 11 pruebas aprobadas, 0 fallidas, 0 omitidas. La autorización se ha probado unitariamente, pero la integración HTTP con operaciones de negocio reales queda pendiente. SAPO-005 no se declara completada.

## 12. Inicio del circuito de personas (20/12/2026)

Se incorporó la primera versión de los endpoints protegidos de personas para avanzar SAPO-006 y SAPO-007. La definición de rutas y validaciones está en `docs/PERSON_API_DESIGN_SPRINT4.md`. La API ofrece listado, búsqueda exacta por DNI normalizado, detalle por ID y alta, con autenticación y permisos en backend.

Se añadió `database/security/GRANTS_SAPO_APP_PERSONA_SPRINT4.sql` para conceder a `sapo_app` exclusivamente SELECT sobre columnas utilizadas, INSERT sobre campos introducidos por el usuario y USAGE sobre la secuencia identity de PERSONA. El script aborta fuera de `sapo_db` y verifica privilegios; todavía no se ha ejecutado.

Antes de probar los endpoints: actualizar `main`, ejecutar `npm.cmd test` (16 pruebas esperadas), revisar y ejecutar el script de privilegios en pgAdmin como `postgres` conectado a `sapo_db`, reiniciar el backend si es necesario y realizar pruebas HTTP con datos ficticios. No crear registros reales, no ejecutar scripts de esquema y no modificar las bases históricas.
