# Diseño de autenticación — Sprint 4 (S.A.P.O.)

**Fecha:** 20/12/2026  
**Historias relacionadas:** SAPO-004 (#4) y, como siguiente ampliación, SAPO-005 (#5).  
**Base de datos:** `sapo_db` (esquema JSONB adoptado).  
**Estado al cierre del 31/12/2026:** SAPO-004 implementada y técnicamente respaldada por pruebas unitarias y HTTP; cuentas ficticias `admin.demo` y `agente.demo` provisionadas y verificadas. Los criterios descritos en la issue #4 disponen de evidencia; la issue sigue OPEN hasta revisión/cierre formal.

## 1. Objetivo y alcance

Implementar autenticación de usuarios ficticios mediante API REST, sin guardar contraseñas en texto plano y sin conceder al rol de aplicación permisos para crear cuentas. El backend se conecta a PostgreSQL como `sapo_app`; la provisión inicial de usuarios y perfiles se realiza mediante un procedimiento administrativo separado.

La historia SAPO-004 cubre:
- Autenticación por nombre de usuario o correo electrónico.
- Rechazo genérico de credenciales incorrectas.
- Hash de contraseñas con sal individual.
- Bloqueo temporal tras intentos fallidos.
- Token de acceso de duración limitada.
- Middleware para exigir autenticación y validar que la cuenta continúa activa.
- Endpoint protegido de comprobación de identidad.

La autorización funcional por perfil se desarrolla en SAPO-005 y no se considera cerrada por el mero hecho de disponer del middleware de autenticación.

## 2. Componentes implementados

| Archivo | Responsabilidad |
|---|---|
| `backend/src/services/password.service.js` | Generar y verificar hashes scrypt. |
| `backend/src/services/token.service.js` | Firmar y verificar tokens JWT HS256 mediante `node:crypto`. |
| `backend/src/repositories/auth.repository.js` | Consultas parametrizadas para usuario, intentos y perfiles vigentes. |
| `backend/src/services/auth.service.js` | Transacción de login, bloqueo y recuperación de principal. |
| `backend/src/controllers/auth.controller.js` | Validar peticiones y construir respuestas HTTP. |
| `backend/src/middleware/auth.middleware.js` | Exigir Bearer token y comprobar estado/versionado del usuario. |
| `backend/src/routes/auth.routes.js` | Rutas `POST /login` y `GET /me`. |
| `backend/src/config/env.js` | Configuración de expiración, bloqueo y secreto local. |
| `backend/test/*.test.js` | Pruebas unitarias con el test runner nativo de Node. |

No se añaden dependencias externas nuevas para autenticación.

## 3. Hash de contraseñas

Se utiliza `scrypt`, disponible en el módulo nativo `node:crypto`:
- N = 32768
- r = 8
- p = 1
- Salt aleatoria de 16 bytes por contraseña.
- Clave derivada de 64 bytes.
- Límite de memoria configurado en 64 MiB.

Formato almacenado en `USUARIO.password_hash`:

```text
scrypt$32768$8$1$<salt-base64url>$<derived-key-base64url>
```

La función de verificación compara los resultados con `timingSafeEqual`. Rechaza hashes con formato o parámetros no admitidos. Las nuevas contraseñas deben tener al menos 12 caracteres y no superar 1024 bytes.

Los hashes nunca se registran en logs. Las contraseñas no se escriben en GitHub ni en los documentos del proyecto.

## 4. Token de acceso

Se utiliza JWT firmado con HS256 mediante `node:crypto`, sin dependencia externa:
- Emisor: `sapo-api`.
- Audiencia: `sapo-client`.
- Identidad: `sub = id_usuario`.
- Versión de autenticación: `ver = USUARIO.auth_version`.
- Emisión y expiración: `iat` y `exp`.
- Identificador aleatorio: `jti`.
- Duración por defecto: 900 segundos (15 minutos).
- Duración máxima permitida: 3600 segundos.

El middleware vuelve a consultar el usuario y sus perfiles vigentes en PostgreSQL en cada petición protegida. Rechaza cuentas inactivas o tokens cuyo `auth_version` no coincide con el valor actual, permitiendo invalidar sesiones elevando esa versión mediante una operación administrativa controlada.

### Secreto local

La variable `AUTH_TOKEN_SECRET` debe contener al menos 32 bytes aleatorios. Se genera localmente, por ejemplo:

```powershell
node -e "console.log(require('node:crypto').randomBytes(48).toString('base64url'))"
```

El valor se copia únicamente al archivo local `backend/.env`. No se comparte, no se incluye en capturas y no se versiona. `backend/.env.example` solo contiene el nombre de la variable vacío.

## 5. Bloqueo por intentos fallidos

Valores por defecto:
- Máximo de intentos fallidos consecutivos: 5.
- Bloqueo temporal: 15 minutos.

Se utilizan las columnas existentes `intentos_fallidos` y `bloqueado_hasta`. La actualización de intentos se ejecuta en una transacción con bloqueo de fila para serializar intentos concurrentes sobre la misma cuenta. Un login correcto reinicia los contadores.

Las respuestas por usuario inexistente, contraseña errónea, usuario inactivo o cuenta bloqueada no revelan cuál de estas condiciones se ha producido.

La protección implementada es de ámbito de cuenta. No sustituye una futura limitación de peticiones por IP ni controles de perímetro propios de un servicio expuesto a Internet; el prototipo no se desplegará en producción.

## 6. Endpoints

### POST `/api/auth/login`

Petición JSON:

```json
{
  "identifier": "usuario-demo",
  "password": "<contraseña introducida localmente>"
}
```

`identifier` admite username o email. La respuesta correcta devuelve `status`, `tokenType`, `accessToken`, `expiresIn` y datos mínimos del usuario (id, username y roles). La respuesta usa `Cache-Control: no-store`.

Errores:
- 400: cuerpo ausente o formato inválido.
- 401: credenciales no válidas.
- 500: error interno genérico, sin trazas ni datos de configuración en la respuesta.

### GET `/api/auth/me`

Requiere:

```http
Authorization: Bearer <accessToken>
```

Devuelve identidad y roles actuales. Sin token o con un token inválido/caducado/revocado responde 401.

## 7. Privilegios PostgreSQL

El script `database/security/GRANTS_SAPO_APP_AUTH_SPRINT4.sql` concede al rol `sapo_app`:
- SELECT por columnas necesarias de `USUARIO`.
- UPDATE por columnas de intentos/bloqueo/fecha de modificación.
- SELECT por columnas de `PERFIL` y `HISTORIAL_PERFIL_USUARIO`.

No concede INSERT en `USUARIO` ni en `HISTORIAL_PERFIL_USUARIO`. Tampoco concede privilegios administrativos. La creación inicial de cuentas y sus historiales se realiza como tarea de provisión controlada usando un rol administrativo y datos ficticios.

## 8. Pruebas y estado

Pruebas unitarias incluidas:
- Hash scrypt y verificación correcta/incorrecta.
- Validación de longitud.
- Rechazo de hashes malformados o con parámetros no permitidos.
- Firma, integridad y expiración de tokens.
- Rechazo de formatos de token inválidos.

Ejecución prevista en PowerShell (usar `npm.cmd` por la política actual de Windows):

```powershell
Set-Location 'C:\NACHO\VIU\2026-2027\47GIIN\SAPO\backend'
npm.cmd test
```

Resultado local de primera batería: `npm.cmd test` ejecutado el 20/12/2026, 6 pruebas de autenticación/hash/token superadas, 0 fallidas. El secreto se comprobó localmente como configurado (64 bytes), sin mostrar su valor.

**Verificaciones posteriores con cuentas ficticias (20/12/2026):** login correcto e incorrecto; bloqueo temporal tras cinco intentos fallidos; rechazo durante el bloqueo y recuperación posterior; token válido, ausente, manipulado y caducado; revocación del token anterior al incrementar `auth_version` y nuevo login satisfactorio. Las pruebas se realizaron sin imprimir ni compartir contraseñas o tokens.

**Estado:** los tres criterios descritos en SAPO-004 cuentan con evidencia técnica: usuario válido, rechazo controlado de credenciales incorrectas y contraseñas no almacenadas en texto plano/rutas protegidas autenticadas. La issue #4 permanece OPEN para revisión/cierre formal. La autorización diferenciada por perfil es SAPO-005 y conserva su propio pendiente.

Ninguna historia se considera terminada hasta que sus criterios de aceptación y pruebas estén demostrados.


## 9. Provisión de cuentas ficticias

La base de desarrollo confirmada `sapo_db` contiene inicialmente cero usuarios y cero historiales. Ya existen tres perfiles activos, una organización ficticia activa y tres unidades ficticias activas.

Se preparó `database/security/PROVISIONAR_CUENTAS_DEMO_SPRINT4.sql`, con marcadores para dos hashes scrypt generados localmente. El script crea:
- `admin.demo` con `ADMINISTRADOR`, sin adscripción organizativa requerida por los triggers.
- `agente.demo` con `AGENTE`, después de crear su pertenencia a `ORGANIZACION DEMO SAPO` y adscripción a `SEGURIDAD CIUDADANA`.

El script tiene guarda de base/rol, precondiciones de tablas vacías, validación de formato del hash y transacción atómica. Se utilizó el 20/12/2026 para provisionar las cuentas ficticias `admin.demo` y `agente.demo`, con sus perfiles vigentes y la adscripción organizativa requerida para AGENTE. Las credenciales y hashes se generaron localmente y no se incorporaron a GitHub ni a este documento.
