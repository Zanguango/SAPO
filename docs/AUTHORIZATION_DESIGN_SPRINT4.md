# Diseño de autorización por perfil — Sprint 4 (S.A.P.O.)

**Historia:** SAPO-005 (#5).  
**Fecha:** 20/12/2026.  
**Estado al 31/12/2026:** matriz y middleware implementados; cinco pruebas unitarias de autorización superadas dentro de la batería total 16/16. Las rutas de PERSONA se probaron por HTTP: autenticación obligatoria y validaciones negativas superadas (incluidas respuestas 401 sin token). Sigue pendiente una operación real que demuestre una diferencia de permisos entre ADMINISTRADOR y AGENTE; las rutas actuales de PERSONA conceden a ambos los mismos permisos.

## 1. Fuente de la política

La matriz se toma del artefacto de diseño `docs/UI_FLOWS_AND_FIELDS.md`, apartado 2. La selección de perfiles de demostración es ADMINISTRADOR y AGENTE. SUPERVISOR sigue existiendo en el catálogo, pero no se utiliza para acreditar el mínimo de SAPO-005 en este incremento.

Los permisos no se reciben del cliente ni se aceptan desde cabeceras o cuerpo de la petición. El middleware consulta exclusivamente los roles que `requireAuthentication` ha recuperado del historial vigente en PostgreSQL y colocado en `req.auth.roles`.

## 2. Matriz implementada

| Permiso | ADMINISTRADOR | AGENTE |
|---|---:|---:|
| `persona:read` | Sí | Sí |
| `persona:write` | Sí | Sí |
| `incident:read` | Sí | Sí |
| `incident:create` | Sí | Sí |
| `incident:associate` | Sí | Sí |
| `incident:transition` | Sí | Sí |
| `alerts:read` | Sí | Sí |
| `organization:read` | Sí | Sí |
| `organization:write` | Sí | No |
| `reports:read` | Sí | No |
| `statistics:read` | Sí | No |

No se definen permisos para administrar usuarios/perfiles ni consultar el histórico completo de auditoría: esas capacidades están fuera del incremento práctico (SAPO-025 y SAPO-024).

## 3. Componentes

- `backend/src/security/permissions.js`: catálogo de permisos y función pura `hasPermission(roles, permission)`.
- `backend/src/middleware/authorization.middleware.js`: fábrica `requirePermission(permission)`.
- `backend/test/authorization.middleware.test.js`: pruebas de concesión, denegación, identidad ausente y permisos desconocidos.

El middleware devuelve:
- HTTP 401 si no existe `req.auth`.
- HTTP 403 con mensaje genérico `Acceso denegado` si la identidad no dispone del rol requerido.
- Continúa con `next()` solo cuando el perfil tiene el permiso.

Un permiso no definido provoca un error al construir el middleware, para evitar que un typo en una ruta desactive accidentalmente la protección.

## 4. Integración con rutas y limitación actual

La primera integración en rutas de negocio reales se ha realizado en el router de personas:
- `GET /api/personas` y `GET /api/personas/:id`: `requireAuthentication` + `requirePermission("persona:read")`.
- `POST /api/personas`: `requireAuthentication` + `requirePermission("persona:write")`.

ADMINISTRADOR y AGENTE tienen permiso sobre esas operaciones según la matriz de diseño. Por tanto, esta integración acredita que las rutas exigen identidad y pasan por el permiso de operación, pero no genera por sí misma una denegación diferenciada entre perfiles.

La matriz reserva a ADMINISTRADOR la escritura de datos generales de organización, reportes y estadística. Esas operaciones corresponden a historias fuera del alcance seleccionado de Sprint 4. Para completar SAPO-005 habrá que:
1. incorporar y probar una operación real del alcance a la que solo acceda ADMINISTRADOR, previa revisión formal de alcance y estimación; o
2. completar más adelante la autorización HTTP cuando se desarrollen organización/reportes/estadística.

No se creará un endpoint ficticio de administración solo para aparentar el cumplimiento. Hasta demostrar por HTTP una petición permitida y otra denegada por perfil en una operación real, SAPO-005 permanece abierta.

## 5. Ejecución de pruebas

Desde `backend`, en Windows PowerShell:

```powershell
npm.cmd test
```

La prueba de autorización añade cinco casos a la batería nativa de Node: ADMINISTRADOR permitido, AGENTE denegado para escritura de organización, ambos perfiles permitidos para lectura de personas, identidad ausente y permiso desconocido. El 20/12/2026 se ejecutó localmente la batería completa y pasó con 16 pruebas, 16 aprobadas y 0 fallos. Las cinco pruebas de autorización son unitarias; no sustituyen la comprobación HTTP de un endpoint de negocio.

## 6. Integración inicial en rutas de personas (20/12/2026)

Se ha montado el middleware en las primeras rutas de negocio reales:
- `GET /api/personas` y `GET /api/personas/:id`: `requireAuthentication` + `requirePermission("persona:read")`.
- `POST /api/personas`: `requireAuthentication` + `requirePermission("persona:write")`.

ADMINISTRADOR y AGENTE están autorizados en esas operaciones según la matriz de diseño. Esta integración no demuestra todavía la diferencia de permisos entre los perfiles porque el diseño concede ambas operaciones a los dos. La política ADMINISTRADOR-only para organización/reportes/estadística está preparada, pero esos endpoints no forman parte del alcance de Sprint 4.

Las rutas se han incorporado a GitHub y sus pruebas unitarias forman parte del resultado 16/16. Faltan pruebas HTTP locales y verificación de los privilegios SQL de PERSONA. SAPO-005 no se considera finalizada hasta demostrar en una operación real del alcance un permiso concedido a un perfil y denegado al otro.

## 7. Validación posterior — 01/01/2027

La integración se amplió a `GET /api/incidencias/catalogos`, `POST /api/incidencias`, `GET /api/incidencias`, `GET /api/incidencias/:id`, `POST /api/incidencias/:id/personas` y `PATCH /api/incidencias/:id/personas/:idVinculacion/archivar`, con los permisos definidos en la matriz. Se verificaron ambos perfiles, el rechazo sin identidad y los privilegios SQL de PERSONA y alta de INCIDENCIA en Windows; el recorrido de consulta y vinculación se comprobó en aislamiento. Con 25 pruebas unitarias aprobadas, SAPO-005 mantiene su limitación original: las operaciones expuestas comparten permisos; quedan pendientes la operación exclusiva real y su prueba HTTP con ambos perfiles.

**Validación local del circuito integrado, 01/01/2027:** ambas cuentas ficticias iniciaron sesión, consultaron la incidencia y su ficha vinculada y se verificó el rechazo sin identidad. La vinculación válida se ejecutó con AGENTE y el intento de duplicado se rechazó con ADMINISTRADOR. La comprobación de la diferencia de acceso entre perfiles sigue pendiente; los dos perfiles están autorizados en este flujo. Véase [registro técnico, apartado 39](SPRINT_4_TECHNICAL_LOG.md#39-instalación-y-validación-local-del-circuito-01012027).

## 8. División de SAPO-005 tras la revisión del Sprint 4 — 01/01/2027

La matriz y middleware implementados, las cinco pruebas unitarias de autorización, las pruebas HTTP de las operaciones comunes y la protección ante identidad ausente satisfacen la parte realizada. Al cierre interno se divide SAPO-005 para conservar explícitamente la denegación HTTP pendiente en SAPO-033 ([#57](https://github.com/Zanguango/SAPO/issues/57)), candidata a Sprint 5 con SAPO-017. #5 se cierra únicamente por su parte acreditada. No se declara cumplida la denegación HTTP real ni se modifica la matriz de permisos.
