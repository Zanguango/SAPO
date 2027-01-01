# API de personas — Sprint 4 (S.A.P.O.)

**Historias relacionadas:** SAPO-006 (#6) y SAPO-007 (#7).  
**Fecha:** 20/12/2026.  
**Estado al cierre del 31/12/2026:** implementación inicial incorporada a `main`; batería unitaria 16/16; privilegios mínimos de `sapo_app` aplicados/verificados en `sapo_db` con COMMIT; health check, login y consultas HTTP con ambos perfiles correctos; 7/7 pruebas HTTP negativas/de validación superadas. Pendientes alta válida, persistencia, búsqueda de un registro existente y conflicto por duplicado.

## 1. Endpoints

Todos los endpoints requieren `Authorization: Bearer <token>` y comprueban el permiso en backend.

| Método | Ruta | Permiso | Resultado |
|---|---|---|---|
| GET | `/api/personas` | `persona:read` | Listado de personas activas, máximo 100, con campos de resumen. |
| GET | `/api/personas?dni=DEMO-001` | `persona:read` | Búsqueda exacta por DNI normalizado; devuelve lista vacía si no existe. |
| GET | `/api/personas/:id` | `persona:read` | Ficha detallada por identificador de registro. |
| POST | `/api/personas` | `persona:write` | Alta de persona ficticia. |

Los perfiles ADMINISTRADOR y AGENTE tienen estos permisos según la matriz de diseño vigente. El alta no acepta campos internos como `id_persona` ni `activo`: PostgreSQL genera el identificador y establece el estado inicial.

## 2. Validación y persistencia

La validación de entrada se realiza en `backend/src/validators/person.validator.js`:
- DNI obligatorio, hasta 20 caracteres.
- Nombre obligatorio, hasta 100 caracteres.
- Apellidos obligatorios, hasta 150 caracteres.
- Fecha de nacimiento opcional, estrictamente `YYYY-MM-DD` y fecha de calendario válida.
- Teléfono opcional, hasta 30 caracteres.
- Email opcional, hasta 254 caracteres y validación básica de formato.
- Domicilio y observaciones opcionales.
- Rechazo de campos desconocidos para evitar asignación masiva.

El repositorio usa consultas parametrizadas. La unicidad normalizada de DNI se deja también a PostgreSQL mediante `uq_persona_dni_normalizado`; el conflicto se traduce a HTTP 409. Los registros archivados no aparecen en listado, búsqueda ni ficha ordinaria.

## 3. Permisos de base de datos

El script `database/security/GRANTS_SAPO_APP_PERSONA_SPRINT4.sql`:
- aborta si no se ejecuta conectado a `sapo_db`;
- concede SELECT únicamente sobre columnas de PERSONA que usa la API;
- concede INSERT únicamente sobre los campos proporcionados por el cliente;
- no concede UPDATE, DELETE ni privilegios sobre tablas de usuarios o historiales;
- verifica los privilegios antes de confirmar la transacción.

El script debe ejecutarse manualmente en pgAdmin como `postgres`, conectado a `sapo_db`, después de revisar el archivo. No se debe ejecutar sobre las bases histórica, pre-JSONB o de pruebas. No se ejecuta automáticamente desde Node.js.

## 4. Pruebas y estado

Se añade `backend/test/person.validator.test.js` con cinco casos:
1. entrada válida y normalización de espacios;
2. campos obligatorios;
3. campos desconocidos y asignación masiva;
4. fechas imposibles o con formato no admitido;
5. formato de email y longitudes máximas.

El 20/12/2026, después de `git pull origin main`, se ejecutó `npm.cmd test`: 16 pruebas, 16 aprobadas, 0 fallidas, 0 omitidas y 0 canceladas. Las cinco pruebas de esta historia cubren el validador; no prueban por sí solas el acceso HTTP ni la persistencia. El 31/12/2026 se ejecutó correctamente `database/security/GRANTS_SAPO_APP_PERSONA_SPRINT4.sql` en `sapo_db` como `postgres`; Messages confirmó el NOTICE de permisos verificados y `COMMIT`. Los privilegios mínimos requeridos para la API ya están aplicados. Las pruebas HTTP de petición sin token, DNI vacío, ID inválido/inexistente y altas inválidas ya se ejecutaron con los resultados documentados. El siguiente paso es comprobar que el DNI ficticio elegido no existe, ejecutar una alta válida, recuperar el registro y probar el rechazo de duplicado. Las altas manuales usarán exclusivamente datos ficticios.

**Estado actualizado 31/12/2026:** permisos mínimos de `sapo_app` aplicados y verificados en `sapo_db` con COMMIT. **Límite:** SAPO-006/007 no se consideran completadas hasta superar pruebas HTTP contra la base activa y verificar persistencia, búsqueda, duplicados, errores y autenticación. La implementación de personas no cierra SAPO-005: ADMINISTRADOR y AGENTE comparten los permisos de este circuito según la matriz actual.


**Actualización de evidencia 01/01/2027:** se ejecutó el backend sin modificaciones, en un clúster PostgreSQL 18.7 creado de cero e independiente de la base activa del responsable. Resultado: 25/25 comprobaciones (4 preparación, 16 HTTP y 5 SQL), incluida alta válida, ID generado, persistencia, búsqueda con/sin coincidencia y duplicado 409. Se verificaron los campos de resumen y la ausencia de permisos SQL UPDATE/DELETE. Véanse [prueba reproducible](../tests/integration/person_http_isolated.cjs) y [registro técnico, apartado 32](SPRINT_4_TECHNICAL_LOG.md#32-pruebas-independientes-de-integración-persona-01012027). Esta evidencia complementa la sesión local del 31/12; no prueba el alta en la instalación Windows del responsable. Se mantienen pendientes la revisión formal, la validación en el entorno de demostración exigida por el diseño y SAPO-005 (denegación HTTP diferenciada en una operación real). No se cambian los contratos ni la política de permisos.


**Actualización local 01/01/2027 (posterior al ensayo aislado):** 16/16 comprobaciones HTTP correctas contra la base activa de desarrollo `sapo_db` en la instalación Windows del responsable. Alta válida 201, ID generado, recuperación por ID y DNI normalizado a través de un segundo perfil, listado con campos permitidos, búsqueda vacía, repetición normalizada 409 y validaciones negativas. Recuperación final del mismo único registro ficticio. Véase [registro técnico, apartado 33](SPRINT_4_TECHNICAL_LOG.md#33-validación-http-en-la-instalación-windows-del-responsable-01012027). Se satisface la prueba de integración local prevista para SAPO-006/007; resta revisión/cierre formal. SAPO-005 sigue pendiente por la diferencia de autorización HTTP. No se alteran los contratos ni la matriz.

**Corrección de validación del 01/01:** los campos de texto y el DNI de búsqueda rechazan caracteres nulos antes del acceso a PostgreSQL. Las solicitudes con cuerpo JSON superior a 10 KB reciben HTTP 413; las entradas con caracteres nulos reciben HTTP 400. La regresión aislada de PERSONA pasó de 25 a 27 comprobaciones correctas, sin nuevas filas tras los rechazos; la evidencia Windows corresponde a la versión anterior (16/16 HTTP). Véase [registro técnico, apartado 38](SPRINT_4_TECHNICAL_LOG.md#38-corrección-de-validación-de-entradas-y-regresión-01012027).
