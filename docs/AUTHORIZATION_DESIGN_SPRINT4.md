# Diseño de autorización por perfil — Sprint 4 (S.A.P.O.)

**Historia:** SAPO-005 (#5).  
**Fecha:** 20/12/2026.  
**Estado:** matriz de permisos y middleware inicial implementados y cubiertos por pruebas unitarias; pendiente su integración en rutas de negocio reales.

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

La API actual contiene endpoints técnicos y autenticación (`/api/health`, `/api/auth/login`, `/api/auth/me`). Aún no hay endpoints de negocio para personas, incidencias, organización, reportes o estadística. Por eso el middleware y la política se implementan ahora como base reutilizable y se prueban unitariamente, pero todavía no se han conectado a operaciones de negocio HTTP.

La aceptación completa de SAPO-005 exige conectar cada endpoint de negocio a `requireAuthentication` y al permiso concreto correspondiente, y demostrar al menos una operación permitida y otra denegada por perfil mediante HTTP. No se creará un endpoint ficticio de administración solo para aparentar el cumplimiento.

### Dependencia de planificación que debe resolverse

La matriz de diseño diferencia ADMINISTRADOR y AGENTE en las operaciones de escritura de datos generales de organización, reportes y estadística. Sin embargo, la planificación de Sprint 4 deja fuera SAPO-017, SAPO-020, SAPO-021 y SAPO-022; las historias SAPO-006/007/012/013/014/016 permiten las mismas operaciones a ambos perfiles.

Por tanto, el middleware puede prepararse y probarse en este sprint, pero para demostrar una denegación HTTP de negocio según perfil será necesario:
1. integrar la política cuando se implementen las operaciones reales de organización/reportes/estadística; o
2. revisar formalmente el alcance de Sprint 4 e incorporar una operación real de solo ADMINISTRADOR, con su estimación y criterios, sin crear una ruta artificial.

Hasta resolver esa dependencia y conectar los middleware a endpoints, SAPO-005 permanece abierta.

## 5. Ejecución de pruebas

Desde `backend`, en Windows PowerShell:

```powershell
npm.cmd test
```

La prueba de autorización añade cinco casos a la batería nativa de Node: ADMINISTRADOR permitido, AGENTE denegado para escritura de organización, ambos perfiles permitidos para lectura de personas, identidad ausente y permiso desconocido.

## 6. Integración inicial en rutas de personas (20/12/2026)

Se ha montado el middleware en las primeras rutas de negocio reales:
- `GET /api/personas` y `GET /api/personas/:id`: `requireAuthentication` + `requirePermission("persona:read")`.
- `POST /api/personas`: `requireAuthentication` + `requirePermission("persona:write")`.

ADMINISTRADOR y AGENTE están autorizados en esas operaciones según la matriz de diseño. Esta integración no demuestra todavía la diferencia de permisos entre los perfiles porque el diseño concede ambas operaciones a los dos. La política ADMINISTRADOR-only para organización/reportes/estadística está preparada, pero esos endpoints no forman parte del alcance de Sprint 4.

Las rutas y el acceso a base de datos se han incorporado a GitHub, pero faltan pruebas HTTP locales y verificación de privilegios. SAPO-005 no se considera finalizada hasta demostrar en una operación real del alcance un permiso concedido a un perfil y denegado al otro.