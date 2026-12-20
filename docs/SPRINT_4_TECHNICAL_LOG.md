# Registro técnico del Sprint 4 — S.A.P.O.

**Última actualización:** 20/12/2026  
**Estado de planificación:** propuesta pendiente de revisión docente.  
**Estado de este registro:** línea base técnica inicial; no acredita por sí sola el cierre de historias.

Este documento conserva las decisiones y comprobaciones técnicas del Sprint 4 para que el trabajo pueda retomarse en el Sprint 5 sin reconstruir el contexto a partir de conversaciones. Se actualizará conforme se implementen y prueben los cambios.

## 1. Línea base de la base de datos

### 1.1. Diagnóstico de solo lectura del 20/12/2026

La exportación de resultados de pgAdmin confirma:

| Dato | Resultado |
|---|---|
| Base consultada | `sapo_db` |
| Motor | PostgreSQL 18.7 |
| Usuario de conexión de pgAdmin | `postgres` |
| Tabla `USUARIO` | Existe |
| Tabla `PERFIL` | Existe |
| Tabla `HISTORIAL_PERFIL_USUARIO` | Existe |
| Usuarios | 0 |
| Usuarios activos | 0 |
| Perfiles | 3 |
| Asignaciones de perfil vigentes | 0 |
| Asignaciones de perfil históricas | 0 |

Los tres perfiles existentes están activos: `ADMINISTRADOR`, `AGENTE` y `SUPERVISOR`. No se consultaron ni exportaron datos personales, correos, nombres de usuario ni hashes.

La consulta fue de lectura y finalizó correctamente. No se realizaron operaciones de inserción, actualización o borrado.

### 1.2. Columnas observadas

**USUARIO**

- `id_usuario`: bigint, no nulo.
- `username`: character varying, no nulo.
- `email`: character varying, no nulo.
- `password_hash`: text, no nulo.
- `intentos_fallidos`: integer, no nulo, valor por defecto 0.
- `bloqueado_hasta`: timestamp with time zone, nullable.
- `auth_version`: integer, no nulo, valor por defecto 1.
- `activo`: boolean, no nulo, valor por defecto true.
- `fecha_creacion`: timestamp with time zone, no nulo, valor por defecto CURRENT_TIMESTAMP.
- `fecha_modificacion`: timestamp with time zone, no nulo, valor por defecto CURRENT_TIMESTAMP.

**PERFIL**

- `id_perfil`: bigint, no nulo.
- `codigo`: character varying, no nulo.
- `descripcion`: character varying, nullable.
- `protegido`: boolean, no nulo, valor por defecto false.
- `activo`: boolean, no nulo, valor por defecto true.

**HISTORIAL_PERFIL_USUARIO**

- `id_historial_perfil`: bigint, no nulo.
- `id_usuario`: bigint, no nulo.
- `id_perfil`: bigint, no nulo.
- `fecha_inicio`: timestamp with time zone, no nulo, valor por defecto CURRENT_TIMESTAMP.
- `fecha_fin`: timestamp with time zone, nullable.

El diagnóstico de columnas no sustituye la comprobación de claves, índices, restricciones, triggers ni funciones instaladas. Esos elementos quedan pendientes de una segunda consulta de solo lectura antes de escribir la lógica de autenticación.

## 2. Contexto de código verificado en `main`

- Backend CommonJS con Node.js y Express 5.
- Dependencias declaradas: `dotenv`, `express` y `pg`.
- El pool PostgreSQL se crea en `backend/src/config/database.js`.
- La configuración de `backend/src/config/env.js` carga `backend/.env`.
- El valor por defecto de `DB_NAME` es `sapo_db`; el valor por defecto de `DB_USER` es `sapo_app`.
- La conexión observada en pgAdmin utilizó `postgres`. No se ha comprobado todavía qué usuario utiliza realmente el backend local ni si su conexión es satisfactoria.
- La API tiene los endpoints técnicos `GET /api/health` y `GET /api/health/database`.
- No se ha verificado todavía un mecanismo de autenticación o autorización implementado en el backend.

No se deben compartir ni versionar archivos `.env`, contraseñas, tokens, credenciales de prueba o hashes reales.

## 3. Historias en preparación

### SAPO-004 — Inicio de sesión (#4)

Criterios registrados en la issue:

- Un usuario de prueba válido puede autenticarse.
- Las credenciales inválidas se rechazan con una respuesta controlada.
- Las contraseñas no se almacenan en texto plano y las rutas protegidas exigen autenticación.

Estado técnico: pendiente de implementación. La tabla `USUARIO` dispone de `password_hash`, `intentos_fallidos`, `bloqueado_hasta` y `auth_version`. La base consultada todavía no contiene usuarios con los que probar el flujo.

### SAPO-005 — Permisos según perfil (#5)

Criterios registrados en la issue:

- Existen al menos dos perfiles de prueba con permisos diferenciados.
- Los permisos se verifican en el servidor para cada operación protegida.
- Un perfil sin permiso recibe acceso denegado.

Estado técnico: pendiente de implementación. Existen los perfiles activos ADMINISTRADOR, AGENTE y SUPERVISOR, pero todavía no hay asignaciones en `HISTORIAL_PERFIL_USUARIO`.

## 4. Decisiones y restricciones vigentes

1. El trabajo inicial de autenticación y permisos se desarrollará sobre la estructura actual de `sapo_db`.
2. No ejecutar el esquema canónico ni la migración JSONB sobre `sapo_db` durante el Sprint 4.
3. No crear usuarios ni asignaciones hasta verificar restricciones, índices, triggers y permisos efectivos de la conexión de aplicación.
4. Las cuentas y datos utilizados para demostrar el prototipo serán exclusivamente ficticios.
5. Las contraseñas se almacenarán como hashes con un mecanismo adecuado; nunca en texto plano.
6. Las credenciales de prueba se crearán mediante un procedimiento controlado que no incorpore secretos al repositorio.
7. Las comprobaciones de permisos se realizarán en el backend; ocultar elementos de interfaz no constituye autorización.
8. Los cambios de esquema que resulten necesarios se documentarán y justificarán por separado. No se modificará la base activa para resolver una duda sin diagnóstico previo.

## 5. Relación con la migración del Sprint 5

La base activa `sapo_db` no debe confundirse con la copia de ensayo `sapo_db_jsonb_prueba_20261218`. El ensayo local de 18/12/2026 aplicó la migración JSONB únicamente sobre la copia restaurada; no promovió esa copia a base activa.

La actualización de la base activa sigue reservada a una tarea técnica independiente del Sprint 5. Antes de cambiar la conexión de la aplicación se deberá documentar y ejecutar, como mínimo:

1. Diagnóstico de versión y esquema de origen.
2. Backup completo y comprobación de que puede restaurarse.
3. Restauración aislada y verificación de recuentos/catálogos.
4. Aplicación de la migración correspondiente solo sobre la copia.
5. Verificación estructural, de integridad, de datos y de funcionamiento del backend.
6. Decisión explícita de promoción/cambio de conexión.
7. Procedimiento probado de reversión y conservación de la base histórica.

Referencias:
- [Ensayo local de normalización JSONB](MIGRACION_NORMALIZACION_JSONB_COPIA.md)
- [Informe técnico de migración incremental](MIGRACION_CONTROLADA_SAPO_DB.md)
- [Migración JSONB versionada](../database/migrations/20261218_normalizar_jsonb_auditoria.sql)
- [Pruebas del esquema](../database/tests/README.md)
- [Plan del Sprint 4](SPRINT_4_PLAN.md)

## 6. Próximas comprobaciones

Antes de implementar el login:

- [ ] Comprobar claves primarias/foráneas, restricciones e índices de las tres tablas.
- [ ] Comprobar triggers y funciones asociados a usuarios e historial de perfiles.
- [ ] Confirmar el usuario de PostgreSQL que utiliza realmente el backend y sus permisos mínimos.
- [ ] Definir estrategia de hash de contraseñas, expiración/revocación de sesión y política de intentos fallidos.
- [ ] Preparar un alta controlada de cuentas ficticias ADMINISTRADOR y AGENTE, sin credenciales versionadas.
- [ ] Añadir pruebas que cubran credenciales válidas/incorrectas, usuario inactivo, bloqueo y permisos insuficientes.

## 7. Registro de cambios

| Fecha | Cambio | Evidencia |
|---|---|---|
| 20/12/2026 | Línea base inicial de `sapo_db`: PostgreSQL 18.7, tres perfiles activos y cero usuarios/asignaciones. Consulta de solo lectura ejecutada en pgAdmin. | Exportación CSV del diagnóstico local; resumen reflejado en este documento. |
| 20/12/2026 | Revisión del código de conexión/configuración y del estado de las issues #4 y #5. | `backend/src/config/env.js`, `backend/src/config/database.js`, `backend/src/app.js`; issues #4 y #5 abiertas. |

**Nota de alcance:** la línea base anterior describe únicamente los elementos comprobados. No afirma que la autenticación, las pruebas del backend o la migración a `AUDITORIA_CAMPO` estén implementadas.
