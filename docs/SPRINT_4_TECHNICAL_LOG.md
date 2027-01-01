# Registro técnico del Sprint 4 — S.A.P.O.

**Última actualización:** 31/12/2026

> **Corte vigente al cierre del 31/12/2026:** los apartados históricos que indiquen que los GRANTS de PERSONA no se habían ejecutado o que faltaban todas las pruebas HTTP quedan superados por los apartados 29 y 31, respectivamente. El estado consolidado vigente es: GRANTS ejecutados y verificados; health check correcto; login y consulta con ADMINISTRADOR y AGENTE; 7/7 pruebas HTTP negativas/de validación superadas. No se ha insertado ninguna persona. Para las horas, prevalece el worklog: 9 h acumuladas.  
**Estado de planificación:** propuesta pendiente de revisión docente.  
**Estado de este registro:** línea base técnica y trazabilidad de decisiones; no acredita por sí sola el cierre de historias.  
**Base de desarrollo adoptada y verificada:** `sapo_db`, renombrada el 20/12/2026 desde `sapo_db_jsonb_prueba_20261218`. Su esquema es JSONB (25 tablas/191 columnas). `ALLOW_CONNECTIONS` está habilitado (TRUE); la base anterior `sapo_db_pre_jsonb_20261220` y la histórica `sapo_db_original_20261128` siguen bloqueadas (FALSE). pgAdmin y el pool de Node.js han confirmado que la aplicación conecta a `sapo_db` como `sapo_app`, esquema `public`, PostgreSQL 18.7.

Este documento conserva las decisiones y comprobaciones técnicas del Sprint 4 para que el trabajo pueda retomarse en el Sprint 5 sin reconstruir el contexto a partir de conversaciones. Se actualizará conforme se implementen y prueben los cambios.

## 1. Línea base de la base de datos

### 1.1. Diagnóstico pre-adopción de la base anterior del 20/12/2026

La exportación inicial de pgAdmin sobre la base pre-JSONB `sapo_db` confirma estos datos históricos. Se conserva el resultado para trazabilidad y comparación, pero no se utiliza como diagnóstico de la base objetivo JSONB:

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

Los primeros cuatro puntos de infraestructura reflejan la línea base de partida del 18/12/2026; la implementación de autenticación añadida el 20/12 está descrita en la sección 17.

- Backend CommonJS con Node.js y Express 5.
- Dependencias declaradas: `dotenv`, `express` y `pg`.
- El pool PostgreSQL se crea en `backend/src/config/database.js`.
- La configuración de `backend/src/config/env.js` carga `backend/.env`.
- El valor por defecto de `DB_NAME` es `sapo_db`; el valor por defecto de `DB_USER` es `sapo_app`.
- Comprobación local real del pool Node.js el 20/12/2026: `database_name=sapo_db`, `connected_user=sapo_app`, `current_schema=public`, `server_version=18.7`.
- La API tiene `GET /api/health`, `GET /api/health/database`, `POST /api/auth/login` y `GET /api/auth/me`.
- Se ha implementado autenticación Bearer en `POST /api/auth/login` y `GET /api/auth/me`, con hashes scrypt, bloqueo, expiración y revocación por `auth_version`. Las pruebas unitarias originales (6/6) y las comprobaciones HTTP documentadas están superadas.
- Se ha añadido una matriz de permisos y el middleware `requirePermission`. El 20/12/2026 se integraron rutas protegidas de personas (`/api/personas`) con autenticación y permisos `persona:read`/`persona:write`; falta verificar las respuestas HTTP y la persistencia en `sapo_db`.

No se deben compartir ni versionar archivos `.env`, contraseñas, tokens, credenciales de prueba o hashes reales.

## 3. Historias en preparación

### SAPO-004 — Inicio de sesión (#4)

Criterios registrados en la issue:

- Un usuario de prueba válido puede autenticarse.
- Las credenciales inválidas se rechazan con una respuesta controlada.
- Las contraseñas no se almacenan en texto plano y las rutas protegidas exigen autenticación.

Estado técnico: criterios de aceptación de la issue cubiertos por evidencia: login válido para ADMINISTRADOR y AGENTE; credenciales inválidas con HTTP 401; contraseñas almacenadas como hashes scrypt y nunca en texto plano; `GET /api/auth/me` protegido con HTTP 401 sin token; tokens manipulados y caducados rechazados; bloqueo temporal y recuperación verificados; revocación por `auth_version` verificada con token antiguo HTTP 401 y nuevo login HTTP 200. Las seis pruebas unitarias originales se ejecutaron localmente con 6/6 correctas. La issue #4 sigue abierta en GitHub a la espera de revisión/cierre por el responsable; no se ha cerrado automáticamente.

### SAPO-005 — Permisos según perfil (#5)

Criterios registrados en la issue:

- Existen al menos dos perfiles de prueba con permisos diferenciados.
- Los permisos se verifican en el servidor para cada operación protegida.
- Un perfil sin permiso recibe acceso denegado.

Estado técnico actualizado al 20/12/2026: matriz y middleware implementados; cinco pruebas unitarias de autorización superadas. El middleware ya está integrado en las rutas iniciales `/api/personas` (`persona:read` y `persona:write`). La batería completa local pasó 16/16. Falta ejecutar pruebas HTTP de estas rutas contra PostgreSQL y demostrar una operación de negocio real permitida a ADMINISTRADOR y denegada a AGENTE; por ello SAPO-005 permanece abierta. La dependencia de alcance se explica en `docs/AUTHORIZATION_DESIGN_SPRINT4.md`.

## 4. Decisiones y restricciones vigentes

1. El trabajo inicial de autenticación y permisos se desarrollará sobre la estructura actual de `sapo_db`.
2. La migración JSONB ya se aplicó en la copia restaurada y esta fue adoptada como `sapo_db` durante el Sprint 4. No volver a ejecutar el esquema completo ni la migración JSONB sobre la base adoptada.
3. La estructura, las restricciones, los índices, los triggers y los permisos mínimos de autenticación se han diagnosticado; las cuentas ficticias `admin.demo` y `agente.demo` ya se provisionaron y verificaron de forma controlada, siguiendo los triggers y dependencias de historiales.
4. Las cuentas y datos utilizados para demostrar el prototipo serán exclusivamente ficticios.
5. Las contraseñas se almacenarán como hashes con un mecanismo adecuado; nunca en texto plano.
6. Las credenciales de prueba se crearán mediante un procedimiento controlado que no incorpore secretos al repositorio.
7. Las comprobaciones de permisos se realizarán en el backend; ocultar elementos de interfaz no constituye autorización.
8. Los cambios de esquema que resulten necesarios se documentarán y justificarán por separado. No se modificará la base activa para resolver una duda sin diagnóstico previo.

## 5. Relación con la migración del Sprint 5

La adopción de JSONB se completó el 20/12/2026 durante Sprint 4. La copia restaurada `sapo_db_jsonb_prueba_20261218` fue renombrada a `sapo_db`; la base anterior se conserva como `sapo_db_pre_jsonb_20261220` y la histórica como `sapo_db_original_20261128`. La nueva `sapo_db` ya fue comprobada desde pgAdmin y desde el pool de Node.js.

**No se debe repetir en Sprint 5 la migración de snapshots JSONB ni volver a ejecutar el esquema completo sobre la base adoptada.** Sprint 5 deberá centrarse en la implementación funcional que aproveche `AUDITORIA_CAMPO` (por ejemplo, escritura transaccional de cambios por campo), transiciones auditadas, proceso automático de avisos y pruebas de recuperación pendientes.

La adopción no elimina la necesidad de:
1. Conservar los backups previos y mantener la base pre-JSONB bloqueada como referencia.
2. Documentar la estrategia de backup periódico y retención.
3. Completar una restauración de prueba independiente del backup pre-adopción del 20/12.
4. Probar procedimientos de recuperación en una base aislada antes de cualquier operación destructiva.
5. No tocar `sapo_db_pre_jsonb_20261220` ni `sapo_db_original_20261128` durante el desarrollo ordinario.

Referencias:
- [Ensayo local de normalización JSONB](MIGRACION_NORMALIZACION_JSONB_COPIA.md)
- [Informe técnico de migración incremental](MIGRACION_CONTROLADA_SAPO_DB.md)
- [Migración JSONB versionada](../database/migrations/20261218_normalizar_jsonb_auditoria.sql)
- [Pruebas del esquema](../database/tests/README.md)
- [Plan del Sprint 4](SPRINT_4_PLAN.md)

## 6. Próximas comprobaciones

Infraestructura y diseño de autenticación ya verificados:
- [x] Comprobar restricciones, índices y triggers de usuario/perfil en la base anterior y contrastar el SQL canónico.
- [x] Confirmar el rol real del pool y sus permisos mínimos sobre la nueva `sapo_db`.
- [x] Definir hash de contraseña, token con caducidad/revocación y política de intentos fallidos.
- [x] Implementar una primera versión de los endpoints de login y perfil protegido.

Pendiente para completar SAPO-004 y SAPO-005:
- [x] Ejecutar localmente `npm.cmd test`: 6/6 pruebas unitarias superadas.
- [x] Configurar `AUTH_TOKEN_SECRET` solo en `.env` local; comprobados 64 bytes sin revelar su valor.
- [x] Diagnosticar usuarios, perfiles, organización y unidades en `sapo_db`.
- [x] Provisionar cuentas ficticias ADMINISTRADOR y AGENTE mediante transacción controlada.
- [x] Probar login correcto/incorrecto, restablecimiento de intentos, bloqueo temporal tras cinco fallos, rechazo incluso con contraseña correcta mientras está bloqueada y recuperación posterior.
- [x] Probar token ausente, manipulado/caducado y revocación por `auth_version`.
- [x] Implementar matriz y middleware de autorización por rol y verificar concesión/denegación en pruebas unitarias.
- [ ] Integrar autorización con operaciones HTTP de negocio reales y demostrar una operación permitida y otra denegada entre perfiles; SAPO-005 sigue abierta.
- [ ] Revisar y cerrar la issue #4, cuyos criterios técnicos están cubiertos por evidencia.
- [ ] No cerrar la issue #5 hasta integrar la autorización en operaciones HTTP reales y evidenciar permisos diferenciados.

## 7. Registro de cambios

| Fecha | Cambio | Evidencia |
|---|---|---|
| 20/12/2026 | Línea base inicial de `sapo_db`: PostgreSQL 18.7, tres perfiles activos y cero usuarios/asignaciones. Consulta de solo lectura ejecutada en pgAdmin. | Exportación CSV del diagnóstico local; resumen reflejado en este documento. |
| 20/12/2026 | Revisión del código de conexión/configuración y del estado de las issues #4 y #5. | `backend/src/config/env.js`, `backend/src/config/database.js`, `backend/src/app.js`; issues #4 y #5 abiertas. |

**Nota de alcance:** la línea base anterior describe únicamente los elementos comprobados. No afirma que la autenticación, las pruebas del backend o la migración a `AUDITORIA_CAMPO` estén implementadas.


## 8. Segundo diagnóstico y contraste con la versión JSONB (20/12/2026)

Se recibió y revisó la exportación CSV de pgAdmin generada sobre la base activa `sapo_db`. La consulta fue de solo lectura y cubrió perfiles, restricciones, índices, triggers y privilegios del rol de aplicación.

### 8.1. Resultado observado en `sapo_db`

**Perfiles:** continúan activos los tres perfiles base:
- `ADMINISTRADOR`, id observado 1.
- `SUPERVISOR`, id observado 2.
- `AGENTE`, id observado 3.

**Restricciones observadas:**
- `USUARIO`: PK; CHECK de intentos fallidos no negativos; CHECK de `auth_version >= 1`; validación de username y email sin espacios exteriores ni cadenas vacías; NOT NULL de los campos obligatorios.
- `PERFIL`: PK; UNIQUE de `codigo`; CHECK de código en mayúsculas y sin espacios exteriores; NOT NULL de sus campos obligatorios.
- `HISTORIAL_PERFIL_USUARIO`: PK; FK a `USUARIO` y `PERFIL`; CHECK de fechas (`fecha_fin` NULL o posterior a `fecha_inicio`); restricción EXCLUDE GiST para impedir solapamientos de periodos del mismo usuario y perfil; NOT NULL de campos obligatorios.

**Índices observados (7):**
- Claves primarias de las tres tablas.
- UNIQUE de `PERFIL.codigo`.
- Índices únicos normalizados `uq_usuario_username_normalizado` y `uq_usuario_email_normalizado`.
- Índice GiST `ex_hist_perfil_periodo`.

**Triggers observados (6):**
- `trg_alta_historial_perfil`: los nuevos periodos deben nacer abiertos.
- `trg_validar_alta_perfil_usuario`: valida perfil activo y requisitos asociados al perfil.
- `trg_proteger_historial_perfil`: protege el historial frente a borrado y modificaciones históricas.
- `trg_proteger_perfil`: impide eliminar físicamente perfiles y modificar su código; protege los perfiles base y evita archivar perfiles con asignaciones vigentes.
- `trg_bloquear_delete_usuario`: impide el borrado físico de usuarios.
- `trg_proteger_archivado_usuario`: impide archivar usuarios que mantengan asignaciones/avisos en gestión o historiales abiertos.

### 8.2. Privilegios observados del rol `sapo_app`

El rol existe, no es superusuario, no puede crear bases ni roles y tiene `USAGE` sobre el esquema `public`. Sin embargo, la consulta devuelve:

- `USUARIO`: sin `SELECT`, `INSERT` ni `UPDATE`.
- `HISTORIAL_PERFIL_USUARIO`: sin `SELECT` ni `INSERT`.

**Bloqueo identificado:** con los privilegios observados, el backend conectado como `sapo_app` no podrá consultar usuarios ni sus perfiles, ni registrar las asignaciones necesarias para las cuentas de prueba. No se han concedido privilegios ni cambiado roles durante el diagnóstico. Deben definirse y probarse los permisos mínimos antes de ejecutar la autenticación.

La salida no incluyó comprobación de privilegios sobre `PERFIL`, `HISTORIAL_PERTENENCIA_ORGANIZATIVA` ni `HISTORIAL_UNIDAD_USUARIO`; quedan pendientes de diagnóstico si la implementación necesita consultarlos.

### 8.3. Comparación con el SQL canónico actualizado y la migración JSONB

Se contrastaron las definiciones de `USUARIO`, `PERFIL` y `HISTORIAL_PERFIL_USUARIO`, sus restricciones, índices y triggers observados en `sapo_db` con `database/schema/SAPO_SCHEMA.sql` y con el contenido de `database/migrations/20261218_normalizar_jsonb_auditoria.sql`.

**Resultado de la comparación:** no se identifican cambios de estructura o reglas de autenticación/perfiles en esas tres tablas entre la base activa examinada y el SQL canónico actualizado. Se mantienen los campos de autenticación, las claves/índices normalizados, las reglas de periodos, los triggers de protección y las validaciones de asignación de perfiles.

La migración JSONB del 18/12/2026 no contiene operaciones sobre `USUARIO`, `PERFIL` ni `HISTORIAL_PERFIL_USUARIO`. Sus cambios son:
- Crear `AUDITORIA_CAMPO` para almacenar una fila por campo modificado, con valores JSONB escalares e indicadores de presencia.
- Trasladar a esa tabla el contenido de `AUDITORIA.valores_anteriores` y `AUDITORIA.valores_nuevos`, comprobando recuentos y valores.
- Eliminar esas dos columnas antiguas de `AUDITORIA`.
- Eliminar `EJECUCION_PROCESO.resultado`, previa comprobación de que no haya resultados no nulos.

Por tanto, el ensayo JSONB no aporta nuevos campos, usuarios, credenciales, asignaciones ni permisos de aplicación. La copia `sapo_db_jsonb_prueba_20261218` fue restaurada desde la base de origen y recibió esa migración; el script no modifica los privilegios del rol `sapo_app`. No obstante, los privilegios de la copia migrada no se han consultado directamente y no se presentan como verificados: deberán comprobarse allí antes de promoverla como base de trabajo.

### 8.4. Reglas de negocio que condicionan el alta de usuarios de prueba

La función canónica `fn_validar_alta_perfil_usuario()`, activada por `trg_validar_alta_perfil_usuario`, exige que:
- todo nuevo periodo de perfil se inserte abierto (`fecha_fin IS NULL`);
- el perfil referenciado exista y esté activo;
- para `AGENTE` y `SUPERVISOR`, exista una pertenencia organizativa vigente para la fecha de inicio;
- para `AGENTE` y `SUPERVISOR`, exista además una adscripción a unidad vigente y coherente con la pertenencia organizativa.

Por ello, no se debe crear directamente una asignación de perfil AGENTE/SUPERVISOR sin preparar antes los historiales organizativo y de unidad exigidos por los triggers. El perfil ADMINISTRADOR no activa esas dos comprobaciones específicas en la función, aunque sigue sujeto a las FK, fechas, periodos y demás restricciones.

### 8.5. Consecuencias para Sprint 4 y Sprint 5

1. La implementación de #4 y #5 puede trabajar sobre el esquema actual: no necesita esperar a la migración JSONB.
2. Antes de probar el login, habrá que preparar usuarios ficticios mediante un procedimiento controlado y seguro.
3. Para el perfil AGENTE habrá que preparar también la pertenencia organizativa y la unidad, además del historial de perfil.
4. Debe resolverse el acceso de mínimo privilegio para `sapo_app`; no se concederán permisos amplios ni se utilizará el superusuario como sustituto de la configuración de aplicación.
5. La migración del Sprint 5 seguirá siendo independiente. Esta comparación no sustituye el diagnóstico de privilegios de la copia migrada, ni el backup, restauración, pruebas y reversión que requiere su eventual promoción.

### 8.6. Registro de cambios añadido

| Fecha | Cambio | Evidencia |
|---|---|---|
| 20/12/2026 | Auditoría de restricciones, índices y triggers de USUARIO/PERFIL/HISTORIAL_PERFIL_USUARIO; detección de privilegios insuficientes para `sapo_app`. | CSV de diagnóstico de pgAdmin; resumen sin datos personales reflejado en este documento. |
| 20/12/2026 | Comparación con SQL canónico y script de migración JSONB: sin cambios de autenticación/perfiles; migración limitada a AUDITORIA y EJECUCION_PROCESO. | `database/schema/SAPO_SCHEMA.sql`, `database/migrations/20261218_normalizar_jsonb_auditoria.sql` y `docs/MIGRACION_NORMALIZACION_JSONB_COPIA.md`. |


## 9. Evaluación de la base JSONB como entorno de desarrollo y decisión de adopción (20/12/2026)

### 9.1. Resultado del diagnóstico directo sobre la copia migrada

La consulta de solo lectura ejecutada en pgAdmin sobre `sapo_db_jsonb_prueba_20261218` devolvió:

| Comprobación | Resultado |
|---|---|
| Base consultada | `sapo_db_jsonb_prueba_20261218` |
| Usuario de conexión del diagnóstico | `postgres` |
| PostgreSQL | 18.7 |
| Tablas | 25 |
| Columnas | 191 |
| `AUDITORIA_CAMPO` existe | Sí |
| `AUDITORIA.valores_anteriores` eliminada | Sí |
| `AUDITORIA.valores_nuevos` eliminada | Sí |
| `EJECUCION_PROCESO.resultado` eliminada | Sí |
| Perfiles | 3 |
| Organizaciones | 1 |
| Tipos de incidente | 7 |

El resultado confirma que la copia mantiene la estructura de destino de la migración JSONB y los catálogos principales. La copia procede del backup completo de `sapo_db` del 18/12/2026; el informe de ensayo documenta la comparación de recuentos en las 24 tablas compartidas y de 20 filas de catálogo seleccionadas. No se ha realizado una comparación fila a fila de todas las tablas.

### 9.2. Privilegios de `sapo_app` en la copia JSONB

La consulta directa a la copia JSONB confirmó:
- `CONNECT` sobre la base: TRUE.
- `USAGE` sobre el esquema `public`: TRUE.
- `SELECT` sobre `PERFIL`, `USUARIO`, `HISTORIAL_PERFIL_USUARIO` y `PERSONA`: FALSE.
- `INSERT` sobre `USUARIO`, `HISTORIAL_PERFIL_USUARIO` y `PERSONA`: FALSE.
- `UPDATE` sobre `USUARIO`: FALSE.

**Conclusión:** la copia migrada no está todavía preparada para que la aplicación la utilice con el rol `sapo_app`. No se han concedido permisos durante los diagnósticos. Antes de cambiar el nombre o la configuración operativa se debe definir una matriz de privilegios mínimos, conceder solo los necesarios y comprobarlos de nuevo sobre la propia copia.

### 9.3. Decisión de continuidad: no repetir el desarrollo ni la migración

Se adopta como decisión de planificación que el Sprint 4 utilice la copia migrada JSONB como entorno objetivo, una vez superadas las comprobaciones de permisos y conexión. No se continuará desarrollando nuevas funcionalidades sobre la base pre-JSONB.

El trabajo de base de datos previo en `sapo_db` no se considera perdido ni debe repetirse: la copia JSONB se restauró desde un backup completo de dicha base. Los datos y cambios locales existentes a 18/12/2026 forman parte de la copia, y el ensayo verificó recuentos de las 24 tablas compartidas y catálogos seleccionados. Los diagnósticos pre-adopción realizados el 20/12 sobre `sapo_db` se conservan como evidencia histórica, pero no se contabilizan como implementación funcional del Sprint 4 ni como trabajo de desarrollo sobre la base objetivo.

### 9.4. Intercambio de nombres previsto, todavía no ejecutado

Para mantener la configuración ordinaria de la aplicación con `DB_NAME=sapo_db` y evitar ambigüedades entre la base antigua y la migrada, se propone el siguiente intercambio lógico de nombres:

1. Renombrar la base pre-JSONB `sapo_db` a `sapo_db_pre_jsonb_20261220`.
2. Renombrar la copia migrada `sapo_db_jsonb_prueba_20261218` a `sapo_db`.
3. Mantener intacta `sapo_db_original_20261128` como histórico.
4. Mantener sin cambios las bases auxiliares `sapo_db_seeds_prueba` y `sapo_db_seeds_vacia`.

El intercambio todavía **no se ha ejecutado**. Requiere detener el backend y cualquier sesión conectada a ambas bases, comprobar backup y recuperación, confirmar los permisos de `sapo_app` en la copia, ejecutar los renombrados con un rol administrador y verificar después la conexión real de la aplicación. La configuración privada `.env` no se subirá a GitHub.

### 9.5. Trabajo pendiente antes de adoptar la base

- [ ] Definir matriz de privilegios mínimos de `sapo_app` por historia/operación.
- [ ] Aplicar los GRANT mínimos sobre la copia JSONB, sin usar el superusuario desde el backend.
- [ ] Confirmar permisos requeridos en `USUARIO`, `PERFIL`, `HISTORIAL_PERFIL_USUARIO`, historiales organizativos y `PERSONA`; ampliar después solo cuando la implementación lo requiera.
- [ ] Confirmar que la aplicación local puede conectarse a la copia con `sapo_app`.
- [ ] Verificar estructura y catálogos después del cambio de nombres.
- [ ] Ejecutar pruebas de humo de conexión y lectura sin modificar datos.
- [ ] Registrar el nombre final de la base operativa, el identificador de backup y el procedimiento de recuperación.

### 9.6. Registro de cambios añadido

| Fecha | Cambio | Evidencia |
|---|---|---|
| 20/12/2026 | Diagnóstico directo de la copia JSONB: 25 tablas, 191 columnas, migración verificada, catálogos 3/1/7 y privilegios incompletos de `sapo_app`. | CSV de pgAdmin `data-1797768300314.csv` y captura de pgAdmin; no se versionan los ficheros de exportación. |
| 20/12/2026 | Decisión de planificación de usar la copia JSONB para el Sprint 4; intercambio de nombres pendiente de permisos y pruebas. | Actualización del plan `SPRINT_4_PLAN.md` y este registro técnico. |


## 10. Backup previo a la adopción de la base JSONB (20/12/2026)

Se generó en pgAdmin 4 un backup completo de la base `sapo_db_jsonb_prueba_20261218`, antes de preparar el intercambio de nombres.

| Dato | Resultado observado |
|---|---|
| Base respaldada | `sapo_db_jsonb_prueba_20261218` |
| Servidor | PostgreSQL 18, localhost:5432 |
| Herramienta | `pg_dump` ejecutado por pgAdmin 4 |
| Formato | Custom |
| Archivo | `sapo_db_jsonb_pre_adopcion_20261220.backup` |
| Ruta local | `C:\\NACHO\\VIU\\2026-2027\\47GIIN\\SAPO_BACKUPS\\sapo_db_jsonb_pre_adopcion_20261220.backup` |
| Tamaño mostrado por Windows | 172 KB |
| Estado de pgAdmin | `Successfully completed` |
| Contenido observado en el log | Incluye `public.auditoria_campo` y las tablas principales de la aplicación |

El archivo está fuera de la carpeta del repositorio `SAPO`; no se ha versionado ni subido a GitHub.

**Alcance de la evidencia:** la operación de `pg_dump` terminó correctamente y Windows muestra el archivo esperado y su tamaño. Todavía no se ha realizado una restauración de prueba independiente de este nuevo backup; por ello se registra como backup generado correctamente, no como restauración verificada.

No se han renombrado bases ni se han concedido permisos durante esta operación.


## 11. Preparación de permisos mínimos de autenticación (20/12/2026)

Se creó y verificó en GitHub el script `database/security/GRANTS_SAPO_APP_AUTH_SPRINT4.sql`.

El script está limitado por una guarda a la base `sapo_db_jsonb_prueba_20261218`; aborta si se ejecuta en otra base. Concede a `sapo_app` únicamente:
- SELECT por columnas de `USUARIO` para identificar la cuenta por username/email, verificar el hash y consultar estado de autenticación.
- UPDATE por columnas de `USUARIO` para mantener los intentos fallidos, el bloqueo temporal y la fecha de modificación.
- SELECT por columnas de `PERFIL` y `HISTORIAL_PERFIL_USUARIO` para recuperar las asignaciones vigentes y evaluar autorización.

No concede INSERT en `USUARIO` ni en `HISTORIAL_PERFIL_USUARIO`; el alta inicial de cuentas ficticias se hará mediante provisión administrativa controlada. Tampoco concede privilegios globales ni de administración. Los permisos de las historias de personas e incidencias se añadirán de forma incremental, con el alcance de cada historia.

**Estado inicial:** el archivo fue creado y verificado en GitHub.  
**Ejecución confirmada el 20/12/2026:** se ejecutó desde pgAdmin conectado como `postgres` a `sapo_db_jsonb_prueba_20261218`. La guarda de base permitió la operación; la salida mostró el aviso `Permisos mínimos de autenticación concedidos y verificados para sapo_app en sapo_db_jsonb_prueba_20261218.`, seguido de `COMMIT` y `Query returned successfully` (67 ms).

La ejecución confirma que los permisos definidos se concedieron en la copia JSONB. Aun así, antes de renombrar se realizará una consulta independiente de privilegios efectivos y de identidad de conexión.

- Script: [GRANTS_SAPO_APP_AUTH_SPRINT4.sql](../database/security/GRANTS_SAPO_APP_AUTH_SPRINT4.sql)
- Commit de creación: `b7f41eaa7a32f13613cc34e16edddd3ba089bc10`.


### 11.1. Evidencia de ejecución

La captura de pgAdmin del 20/12/2026 muestra:
- Query Tool conectado a `sapo_db_jsonb_prueba_20261218` mediante el rol administrativo `postgres`.
- El script `GRANTS_SAPO_APP_AUTH_SPRINT4.sql` abierto.
- Mensaje NOTICE de permisos mínimos concedidos y verificados.
- `COMMIT` y ejecución correcta en 67 ms.

No se concedieron privilegios sobre las tablas de personas/incidentes en esta fase, ni permisos INSERT sobre usuarios/historial de perfiles. Los permisos posteriores se diseñarán al implementar esas operaciones.



## 12. Verificación independiente de privilegios y preparación del intercambio (20/12/2026)

Se ejecutó una segunda consulta de solo lectura directamente en `sapo_db_jsonb_prueba_20261218`, conectando como `postgres`. El CSV exportado y la captura de pgAdmin muestran:

| Privilegio comprobado para `sapo_app` | Resultado |
|---|---|
| CONNECT a la base | TRUE |
| USAGE en esquema `public` | TRUE |
| SELECT de `USUARIO.username` | TRUE |
| SELECT de `USUARIO.password_hash` | TRUE |
| UPDATE de `USUARIO.intentos_fallidos` | TRUE |
| UPDATE de `USUARIO.bloqueado_hasta` | TRUE |
| SELECT de `PERFIL.codigo` | TRUE |
| SELECT de `HISTORIAL_PERFIL_USUARIO.id_usuario` | TRUE |
| INSERT de `USUARIO.username` | FALSE |

La salida también confirma que la sesión de diagnóstico utilizó la base JSONB y el rol administrativo `postgres`. El resultado es coherente con la matriz de mínimo privilegio del script.

**Conclusión:** los privilegios de base de datos necesarios para la fase inicial de autenticación están aplicados y verificados de forma independiente. La ausencia de INSERT en USUARIO es intencionada; la provisión de cuentas de prueba seguirá siendo una operación administrativa separada. No se han concedido aún los permisos para las historias de personas/incidentes.

### 12.1. Estado de adopción

Quedan satisfechos:
- Backup completo de la copia JSONB generado el 20/12/2026, archivo externo al repositorio, 172 KB mostrados por Windows y operación `pg_dump` completada correctamente.
- Permisos mínimos de autenticación concedidos y verificados.
- Comparación estructural de tablas de autenticación con el SQL canónico sin diferencias identificadas.
- La copia JSONB mantiene 25 tablas/191 columnas, `AUDITORIA_CAMPO` y los catálogos principales.

Quedan pendientes:
- Cerrar Query Tools/sesiones y detener el backend antes del intercambio.
- Renombrar la base pre-JSONB `sapo_db` a `sapo_db_pre_jsonb_20261220`.
- Renombrar `sapo_db_jsonb_prueba_20261218` a `sapo_db`.
- Rehabilitar conexiones en ambas bases después del cambio.
- Verificar nombres, permisos de conexión y estructura después del intercambio.
- Cambiar/probar la conexión de backend solo después de comprobar el resultado.

**No se ha ejecutado ningún renombrado todavía.** El CSV y la captura de esta verificación se mantienen como evidencia de conversación; no se suben al repositorio. La conclusión y los valores agregados quedan registrados aquí.


## 13. Diagnóstico de sesiones antes del intercambio de nombres (20/12/2026)

Se ejecutó desde la base administrativa `postgres`, con el rol `postgres`, una consulta de solo lectura a `pg_database` y `pg_stat_activity`.

Resultado:

| Base | Acepta conexiones | Sesiones activas |
|---|---:|---:|
| `sapo_db` (pre-JSONB) | TRUE | 2 |
| `sapo_db_jsonb_prueba_20261218` (JSONB) | TRUE | 1 |
| `sapo_db_original_20261128` (histórica) | FALSE | 0 |
| `sapo_db_seeds_prueba` | TRUE | 0 |
| `sapo_db_seeds_vacia` | TRUE | 0 |

La conexión de diagnóstico estaba correctamente establecida en `postgres` como `postgres`.

**Decisión operativa:** no ejecutar todavía los renombrados porque ambas bases objetivo mantienen sesiones abiertas (dos en la anterior y una en la copia JSONB). No se ha terminado ninguna sesión ni se ha alterado `datallowconn`. El siguiente paso consiste en identificar pid, aplicación cliente, usuario y estado de las conexiones de ambas bases; después se cerrarán las pestañas/servicios correspondientes y se repetirá el conteo hasta obtener cero sesiones.

La base histórica y las dos bases auxiliares aparecen sin sesiones en este diagnóstico. No se modificarán.


### 13.1. Identificación de las tres sesiones abiertas

La consulta a `pg_stat_activity` del 20/12/2026 identificó las conexiones con estos datos no sensibles:

| PID | Base | Rol de conexión | Aplicación | Estado | Espera |
|---:|---|---|---|---|---|
| 3864 | `sapo_db` | `sapo_app` | pgAdmin 4 - DB:sapo_db | idle | ClientRead |
| 5196 | `sapo_db` | `postgres` | pgAdmin 4 - DB:sapo_db | idle | ClientRead |
| 5952 | `sapo_db_jsonb_prueba_20261218` | `postgres` | pgAdmin 4 - DB:sapo_db_jsonb_prueba_20261218 | idle | ClientRead |

Las tres conexiones proceden de localhost (`::1`) y son sesiones de cliente PostgreSQL en estado idle; no se estaba ejecutando ninguna consulta en el instante del diagnóstico. El resultado apunta a Query Tools/conexiones de pgAdmin aún abiertos.

No se ejecutó `pg_terminate_backend` ni se cerró ninguna sesión desde SQL. Próxima acción: cerrar ordenadamente los Query Tools o desconectar el servidor registrado con `sapo_app`, y repetir el conteo antes de renombrar.


### 13.2. Cierre ordenado de sesiones y verificación previa al intercambio (20/12/2026)

El usuario desconectó desde pgAdmin la conexión registrada de la aplicación que seguía abierta. Después cerró los Query Tools de las dos bases y ejecutó desde `postgres/postgres@PostgreSQL 18` la consulta agregada de `pg_stat_activity`.

**Resultado:** Data Output mostró cero filas para el filtro de `sapo_db` y `sapo_db_jsonb_prueba_20261218`. Dado que la consulta agrupa únicamente las sesiones encontradas, cero filas significa que ambas bases tenían cero sesiones activas en el momento de la verificación.

La captura de pgAdmin muestra la conexión de mantenimiento en `postgres` como `postgres`, la consulta ejecutada correctamente y el resultado vacío. No fue necesario terminar sesiones mediante SQL.

**Estado:** requisito de cero sesiones superado para iniciar el intercambio de nombres. Los renombrados siguen pendientes; no se ha ejecutado aún ningún `ALTER DATABASE`.


### 13.3. Bloqueo temporal de conexiones para el intercambio (20/12/2026)

Desde Query Tool conectado a `postgres` como `postgres`, se ejecutaron correctamente:

- `ALTER DATABASE sapo_db WITH ALLOW_CONNECTIONS false;`
- `ALTER DATABASE sapo_db_jsonb_prueba_20261218 WITH ALLOW_CONNECTIONS false;`

La consulta posterior a `pg_database` devolvió ambas bases y confirmó `datallowconn = false` en los dos casos. pgAdmin indicó ejecución correcta y dos filas afectadas.

El bloqueo evita nuevas conexiones durante el cambio de nombres. Las bases histórica y auxiliares no se modificaron. La sesión administrativa de mantenimiento permanece conectada a `postgres`.

**Estado:** ambas bases objetivo están bloqueadas temporalmente para nuevas conexiones; todavía no se ha ejecutado ningún renombrado. Siguiente paso: renombrar primero la base pre-JSONB a `sapo_db_pre_jsonb_20261220` y verificar el nombre antes de renombrar la copia JSONB a `sapo_db`.


### 13.4. Primer renombrado completado (20/12/2026)

Desde la conexión de mantenimiento `postgres/postgres@PostgreSQL 18` se ejecutó correctamente:

```sql
ALTER DATABASE sapo_db
RENAME TO sapo_db_pre_jsonb_20261220;
```

pgAdmin mostró `ALTER DATABASE` y `Query returned successfully`. La consulta posterior a `pg_database` devolvió las dos bases que deben quedar para el siguiente paso:
- `sapo_db_pre_jsonb_20261220` con `datallowconn = false`.
- `sapo_db_jsonb_prueba_20261218` con `datallowconn = false`.

La base con el nombre original `sapo_db` ya no aparece en el resultado, confirmando el primer renombrado. No se modificaron la base histórica ni las bases auxiliares.

**Estado:** primer renombrado completado; la copia JSONB conserva todavía su nombre temporal y sigue sin aceptar conexiones. Siguiente paso: renombrar `sapo_db_jsonb_prueba_20261218` a `sapo_db`, manteniéndola bloqueada hasta verificar su identidad.


## 14. Estado operativo vigente tras el intercambio de nombres (20/12/2026)

Esta sección prevalece sobre los estados pendientes o nombres temporales descritos en las secciones anteriores, que se conservan como registro cronológico de cómo se realizaron las operaciones.

**Estado actual confirmado mediante la consulta a `pg_database`:**

| Nombre actual | Contenido/función | Acepta conexiones |
|---|---|---:|
| `sapo_db` | Copia migrada JSONB, antes `sapo_db_jsonb_prueba_20261218` | TRUE |
| `sapo_db_pre_jsonb_20261220` | Base anterior pre-JSONB, antes `sapo_db` | FALSE |
| `sapo_db_original_20261128` | Base histórica | FALSE |
| `sapo_db_seeds_prueba` | Base auxiliar de pruebas de seeds | TRUE |
| `sapo_db_seeds_vacia` | Base auxiliar vacía para seeds | TRUE |

La nueva `sapo_db` procede del backup completo de 18/12/2026 restaurado y migrado a JSONB. El 20/12 se generó además el backup externo `sapo_db_jsonb_pre_adopcion_20261220.backup` (172 KB, pg_dump completado correctamente).

**Estado posterior verificado el 20/12/2026:** se habilitaron conexiones únicamente en la nueva `sapo_db` y se abrió una conexión de pgAdmin a `sapo_db` como `postgres`. El diagnóstico posterior al renombrado confirmó 25 tablas/191 columnas, `AUDITORIA_CAMPO`, retirada de las columnas anteriores, tres perfiles, una organización y siete tipos de incidente. También confirmó CONNECT, lectura de hash y perfiles y actualización de intentos para `sapo_app`; la inserción directa en `USUARIO` sigue denegada. La base pre-JSONB y la histórica continúan bloqueadas. La prueba de conexión del backend Node.js permanece pendiente.

La configuración local del backend usa por defecto `DB_NAME=sapo_db`, por lo que, tras habilitar y verificar la nueva base, ese nombre volverá a apuntar al esquema JSONB sin necesidad de modificar el archivo privado `.env`. No se ha comprobado todavía la conexión real de Node.js tras el cambio.



### 14.1. Habilitación de conexiones en la nueva base (20/12/2026)

Desde la conexión de mantenimiento `postgres/postgres@PostgreSQL 18` se ejecutó correctamente:

```sql
ALTER DATABASE sapo_db WITH ALLOW_CONNECTIONS true;
```

La consulta posterior a `pg_database` mostró:
- `sapo_db`: `datallowconn = TRUE`.
- `sapo_db_pre_jsonb_20261220`: `datallowconn = FALSE`.
- `sapo_db_original_20261128`: `datallowconn = FALSE`.

pgAdmin indicó ejecución correcta (42 ms) y la consulta de verificación devolvió tres filas. La base pre-JSONB y la histórica continúan inaccesibles para conexiones nuevas; no se modificaron.

**Estado:** la nueva `sapo_db` ya acepta conexiones. Falta abrir una conexión nueva a este nombre y comprobar que el esquema JSONB, los catálogos y los privilegios de `sapo_app` se conservan tras el renombrado. La prueba de conexión del backend Node.js permanece pendiente.


### 14.2. Verificación posterior al renombrado: identidad, esquema y permisos (20/12/2026)

Se abrió un Query Tool nuevo conectado a `sapo_db/postgres@PostgreSQL 18` y se ejecutó el diagnóstico completo previsto para la adopción. El CSV resultante confirma:

| Comprobación | Resultado |
|---|---:|
| `current_database()` | `sapo_db` |
| Usuario de diagnóstico | `postgres` |
| PostgreSQL | 18.7 |
| Tablas | 25 |
| Columnas | 191 |
| `AUDITORIA_CAMPO` existe | TRUE |
| Snapshot anterior retirado | TRUE |
| Snapshot nuevo retirado | TRUE |
| `EJECUCION_PROCESO.resultado` retirado | TRUE |
| Perfiles | 3 |
| Organizaciones | 1 |
| Tipos de incidente | 7 |
| `sapo_app` CONNECT | TRUE |
| `sapo_app` SELECT de `USUARIO.password_hash` | TRUE |
| `sapo_app` UPDATE de `USUARIO.intentos_fallidos` | TRUE |
| `sapo_app` SELECT de `PERFIL.codigo` | TRUE |
| `sapo_app` INSERT de `USUARIO` | FALSE |

La consulta terminó correctamente en 43 ms y devolvió una fila. La evidencia confirma que el nombre `sapo_db` identifica la base JSONB después del intercambio y que los privilegios de autenticación se conservaron tras el renombrado.

**Estado de adopción:** base JSONB adoptada y verificada por pgAdmin. La base pre-JSONB y la base histórica permanecen con `ALLOW_CONNECTIONS false`. La conexión real de Node.js se ha comprobado después mediante `GET /api/health/database`, con respuesta HTTP 200 y `database.status = connected` (ver sección 15.2). La prueba confirma conectividad con la base configurada en el `.env` local; el nombre efectivo de la base se debe explicitar en una verificación posterior, porque este endpoint solo devuelve el estado conectado.



## 15. Arranque del backend en Windows/PowerShell y particularidad de npm (20/12/2026)

Se intentó ejecutar el backend desde PowerShell en Windows. El comando `npm` a secas presenta el bloqueo habitual de PowerShell al intentar ejecutar el wrapper `npm.ps1` debido a la política de ejecución configurada en el equipo. El usuario utilizó `npm.cmd run dev`, que sí se ejecutó correctamente.

La terminal mostró:
- `injected env (6) from .env`: dotenv cargó seis variables desde el archivo local `.env`.
- `S.A.P.O. API escuchando en el puerto 3000`: el servidor Express inició correctamente.

**Convención operativa para este entorno:** indicar siempre `npm.cmd` en los comandos de PowerShell (por ejemplo, `npm.cmd install`, `npm.cmd run dev`, `npm.cmd test`). No es necesario modificar la política de ejecución para continuar con el proyecto. Como alternativa opcional, el usuario puede evaluar `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned`, pero no se ha ejecutado ni cambiado la política de Windows.

### 15.1. Primera petición HTTP: URL incorrecta

La captura del navegador muestra una petición a una URL que contiene caracteres adicionales después de la ruta `/api/health/database` (incluye `**` y un parámetro de seguimiento), y el backend respondió `404 Ruta no encontrada`. Este resultado no demuestra un fallo de PostgreSQL: la ruta solicitada no coincide exactamente con la ruta registrada.

La dirección correcta para la prueba es:

```text
http://localhost:3000/api/health/database
```

El servidor sí estaba iniciado, pero la conectividad PostgreSQL desde Node.js queda pendiente de una petición a la URL exacta. Resultado esperado: HTTP 200 con `status: ok` y `database.status: connected`; si PostgreSQL no está disponible o el usuario/contraseña de `.env` no son válidos, el controlador devolverá HTTP 503 con `Base de datos no disponible`. No compartir ni subir el contenido de `.env`.


### 15.2. Conexión PostgreSQL desde Node.js confirmada (20/12/2026)

Tras corregir la URL de la primera petición, el usuario abrió exactamente `http://localhost:3000/api/health/database`. La respuesta del navegador fue:

```json
{
  "status": "ok",
  "service": "sapo-api",
  "database": {
    "status": "connected"
  }
}
```

Esto confirma que el backend Express, mediante el pool PostgreSQL configurado en el archivo local `.env`, ejecutó satisfactoriamente la consulta de salud de base de datos. El servidor escucha en el puerto 3000 y dotenv cargó seis variables desde `.env`.

La ruta de salud no devuelve `current_database()`; por tanto, el resultado confirma conexión con la base indicada por la configuración local, pero no identifica por sí mismo el nombre de la base. La configuración de código tiene `DB_NAME=sapo_db` como valor por defecto; no se ha compartido ni inspeccionado el contenido privado del `.env`. No se han publicado secretos.

**Estado:** conectividad PostgreSQL desde Node.js verificada. La infraestructura está preparada para empezar la implementación de SAPO-004, manteniendo pendiente una comprobación explícita de la identidad de la base efectiva del pool. Las historias #4 y #5 continúan abiertas; el health check no equivale a login implementado.


## 16. Identidad de la conexión del pool Node.js confirmada (20/12/2026)

Se ejecutó una comprobación directa desde una segunda consola PowerShell en el directorio `backend`, importando el servicio `getDatabaseInfo()` que utiliza el pool PostgreSQL de la aplicación. La salida fue:

```text
database_name: 'sapo_db'
connected_user: 'sapo_app'
current_schema: 'public'
server_version: '18.7'
```

La consola confirmó también que dotenv cargó seis variables desde el `.env` local. La prueba se realizó con el backend ya iniciado en el puerto 3000 y no requirió compartir el contenido del archivo de secretos.

**Conclusión:** queda confirmada de forma explícita la identidad de la base JSONB y el rol de mínimo privilegio utilizados por Node.js; no es una inferencia a partir del endpoint de salud. La nueva `sapo_db` es el entorno efectivo de la aplicación.

### 16.1. Estado de las pruebas de infraestructura

- [x] Backup pre-adopción JSONB generado correctamente.
- [x] Permisos mínimos de autenticación concedidos y verificados.
- [x] Sesiones cerradas antes del intercambio.
- [x] Base anterior conservada como `sapo_db_pre_jsonb_20261220`.
- [x] Copia JSONB adoptada como `sapo_db`.
- [x] Conexiones habilitadas solo en la nueva `sapo_db`.
- [x] Esquema JSONB verificado tras el renombrado: 25 tablas/191 columnas.
- [x] Health check PostgreSQL desde Express: `status=ok`, `database.status=connected`.
- [x] Identidad del pool Node.js: `sapo_db` / `sapo_app` / `public` / PostgreSQL 18.7.
- [ ] Pruebas de autenticación con usuarios ficticios (SAPO-004).
- [ ] Pruebas de autorización por perfil (SAPO-005).



## 17. Primera implementación backend de SAPO-004 (20/12/2026)

Se incorporó a `main` una primera implementación del flujo de autenticación, sin añadir dependencias externas:

- Hash/verificación de contraseña con scrypt de Node.js (N=32768, r=8, p=1, salt 16 bytes, clave derivada 64 bytes).
- Token de acceso JWT HS256 firmado con `node:crypto`, con emisor/audiencia, `sub`, `auth_version`, `iat`, `exp` y `jti`; duración por defecto 15 minutos y máximo 60 minutos.
- Login por username/email con consultas parametrizadas.
- Respuesta uniforme 401 para credenciales incorrectas, cuenta inactiva o bloqueada.
- Bloqueo de cuenta tras cinco intentos fallidos durante 15 minutos por defecto, con operación transaccional y bloqueo de fila.
- Middleware Bearer que valida firma, expiración, estado actual de la cuenta y versión de autenticación; recupera los perfiles vigentes desde PostgreSQL.
- `POST /api/auth/login` y `GET /api/auth/me` (protegido).
- Respuestas de autenticación con `Cache-Control: no-store` y middleware de error que no expone trazas ni configuración.
- Pruebas unitarias nativas de Node para password hashing y tokens; script `npm test` añadido. No se han incorporado dependencias nuevas al `package.json`.

Archivos principales:
- `backend/src/services/password.service.js`
- `backend/src/services/token.service.js`
- `backend/src/repositories/auth.repository.js`
- `backend/src/services/auth.service.js`
- `backend/src/middleware/auth.middleware.js`
- `backend/src/controllers/auth.controller.js`
- `backend/src/routes/auth.routes.js`
- `backend/test/password.service.test.js`
- `backend/test/token.service.test.js`
- `docs/AUTHENTICATION_DESIGN_SPRINT4.md`

Configuración local nueva (no versionada): `AUTH_TOKEN_SECRET`, `AUTH_TOKEN_TTL_SECONDS` (900), `AUTH_MAX_FAILED_ATTEMPTS` (5) y `AUTH_LOCK_DURATION_MINUTES` (15). El secreto debe generarse localmente con al menos 32 bytes aleatorios y añadirse únicamente a `backend/.env`; nunca compartirlo ni subirlo al repositorio.

**Estado en el momento de esta anotación inicial:** archivos de implementación y pruebas creados en GitHub; quedaban pendientes las pruebas locales y HTTP. Esta anotación es histórica y queda actualizada por las secciones 23–25, que documentan la posterior ejecución local y el avance de las rutas de personas.

### 17.1. Comandos locales de verificación

Usar PowerShell con `npm.cmd`:
```powershell
Set-Location 'C:\\NACHO\\VIU\\2026-2027\\47GIIN\\SAPO'
git pull origin main
Set-Location backend
npm.cmd test
```

Antes de iniciar la API para probar login, generar un secreto local y añadirlo a `backend/.env`. No pegar ese secreto en el chat ni incluirlo en capturas o commits.


## 18. Primera ejecución local de pruebas unitarias de autenticación (20/12/2026)

Después de actualizar `main`, el usuario ejecutó en PowerShell desde `backend`:

```powershell
npm.cmd test
```

Resultado observado en la terminal:
- tests: 6
- suites: 0
- pass: 6
- fail: 0
- cancelled: 0
- skipped: 0
- todo: 0

Pruebas superadas:
1. Hash scrypt no reversible y verificación correcta/incorrecta.
2. Validación de longitud mínima y límite de bytes.
3. Rechazo de hashes alterados o con parámetros no admitidos.
4. Creación de token firmado con identidad y versión de autenticación.
5. Rechazo de firmas alteradas y tokens caducados.
6. Rechazo de formato de token incorrecto.

El comando `npm.cmd` se mantiene como convención para PowerShell en este equipo.

### 18.1. Rotación preventiva del secreto de token

La captura de terminal de esta sesión muestra el valor del secreto aleatorio que se generó mediante consola. Por prudencia, ese valor no debe utilizarse como secreto definitivo. El usuario generó un nuevo secreto, lo copió al portapapeles y posteriormente comprobó la configuración local con un proceso Node independiente. La salida fue `secretConfigured: true` y `secretBytes: 64`; dotenv cargó diez variables del `.env`. El usuario confirmó que el servidor que permanece activo está en otra ventana; la señal de detención mostrada en la captura correspondía a una ejecución anterior. No se registra ni se versiona el secreto visible ni el nuevo.

**Alcance:** las seis pruebas unitarias no requieren ni demuestran conexión real de login contra cuentas de base de datos. Quedan pendientes las pruebas de integración/HTTP con usuarios ficticios y de middleware de autenticación.


### 18.2. Generación de un nuevo secreto y reinicio del servidor (20/12/2026)

En la captura posterior, el usuario ejecutó localmente:
- Generación de un nuevo valor mediante `randomBytes(48).toString('base64url')`.
- Copia directa al portapapeles con `Set-Clipboard`.
- Eliminación de la variable temporal de PowerShell con `Remove-Variable`.
- Arranque del backend con `npm.cmd run dev`.

La terminal muestra `injected env (10) from .env` y `S.A.P.O. API escuchando en el puerto 3000`. La captura no expone el nuevo valor generado.

**Verificación pendiente:** la captura no demuestra por sí sola que el valor del portapapeles se haya pegado y guardado específicamente en `AUTH_TOKEN_SECRET` dentro de `backend/.env`. No se da por completada la rotación hasta que el usuario confirme ese paso. El secreto anterior visible en una captura debe considerarse comprometido y no reutilizarse. No se registra ningún valor de secreto en este documento.


## 19. Diagnóstico de usuarios y estructura organizativa para cuentas ficticias (20/12/2026)

La consulta de solo lectura ejecutada en pgAdmin sobre la nueva `sapo_db` devolvió:

| Dato | Resultado |
|---|---:|
| Usuarios | 0 |
| Usuarios activos | 0 |
| Perfiles asignados | 0 |
| Perfiles vigentes | 0 |
| Pertenencias organizativas vigentes | 0 |
| Adscripciones a unidad vigentes | 0 |

Perfiles activos ya existentes:
- id 1 — `ADMINISTRADOR`
- id 2 — `SUPERVISOR`
- id 3 — `AGENTE`

Organización ficticia activa:
- id 1 — `ORGANIZACION DEMO SAPO`

Unidades ficticias activas:
- id 1 — `DIRECCION GENERAL`
- id 2 — `SEGURIDAD CIUDADANA`
- id 3 — `INVESTIGACION`

No se deben duplicar los perfiles, la organización ni las unidades; se reutilizarán los registros existentes. Para la prueba se propone una cuenta `ADMINISTRADOR` y una cuenta `AGENTE`; el agente se adscribirá a la organización ficticia 1 y a la unidad activa `SEGURIDAD CIUDADANA` (id 2), creando primero la pertenencia y después la adscripción y la asignación del perfil. El trigger de `HISTORIAL_PERFIL_USUARIO` exige pertenencia y unidad vigentes para AGENTE/SUPERVISOR. ADMINISTRADOR no está sujeto a esa condición específica.

### 19.1. Comprobación local de secreto

La consola PowerShell cargó 10 variables desde `.env` y la comprobación local devolvió:
- `secretConfigured: true`
- `secretBytes: 64`

No se imprimió el valor del secreto. La captura muestra que el backend recibió SIGINT y cerró el servidor antes de realizar esta comprobación; por tanto, el servidor debe volver a arrancarse después de terminar la configuración local. No se almacena el secreto en este registro.

### 19.2. Preparación de pruebas de cuentas

- [ ] Preparar un procedimiento SQL administrativo, transaccional y protegido para provisionar dos cuentas ficticias con hashes scrypt generados localmente.
- [ ] Usar identificadores ficticios y correos reservados bajo `example.invalid`.
- [ ] No introducir contraseñas ni hashes reales en GitHub, en el chat ni en capturas.
- [ ] Probar login válido/incorrecto y bloqueo de cuenta sobre la base JSONB.


### 19.3. Script de provisión de cuentas demo preparado (20/12/2026)

Se creó `database/security/PROVISIONAR_CUENTAS_DEMO_SPRINT4.sql` y se verificó en GitHub. Contiene únicamente marcadores, nunca hashes ni contraseñas reales.

Características de seguridad:
- Solo permite ejecutarse en `sapo_db` y como `postgres`.
- Exige que `USUARIO`, `HISTORIAL_PERFIL_USUARIO`, `HISTORIAL_PERTENENCIA_ORGANIZATIVA` e `HISTORIAL_UNIDAD_USUARIO` estén vacías.
- Valida que ambos hashes coincidan con el formato scrypt generado por el servicio del backend.
- Crea `admin.demo@example.invalid` con perfil ADMINISTRADOR.
- Crea `agente.demo@example.invalid`, después la pertenencia a `ORGANIZACION DEMO SAPO`, la adscripción a `SEGURIDAD CIUDADANA` y finalmente el perfil AGENTE.
- Reutiliza los perfiles, organización y unidad existentes; no inserta catálogos ni modifica datos previos.
- Toda la operación es transaccional; una excepción cancela la provisión completa.

**Estado:** script creado en GitHub; todavía NO se ha ejecutado. Para usarlo, generar dos hashes scrypt localmente mediante `backend/src/services/password.service.js` y sustituir los marcadores solo en la copia local del SQL/Query Tool. No subir cambios con hashes ni compartirlos.



#### 19.4.4. Comprobación del secreto local y diagnóstico de datos para cuentas ficticias (20/12/2026)

##### 19.4.4.1. Configuración de secreto y estado del servidor

El usuario confirmó que el backend sigue ejecutándose en otra ventana de PowerShell; el mensaje de detención/SIGINT visible en una captura anterior pertenecía a una ejecución previa y no representa el estado actual del servidor.

En una consola PowerShell independiente se importó `backend/src/config/env.js` y se comprobó la configuración sin imprimir el secreto. Resultado observado:
- `secretConfigured: true`
- `secretBytes: 64`
- dotenv cargó diez variables desde `.env`.

La longitud supera el mínimo de 32 bytes exigido por el servicio de tokens. El valor real no se incluye en el repositorio ni en este registro.

##### 19.4.4.2. Diagnóstico de solo lectura de datos para provisionar usuarios

La consulta ejecutada sobre la base adoptada `sapo_db` devolvió:

| Dato | Resultado |
|---|---:|
| Usuarios | 0 |
| Usuarios activos | 0 |
| Asignaciones de perfil | 0 |
| Asignaciones de perfil vigentes | 0 |
| Pertenencias organizativas vigentes | 0 |
| Adscripciones a unidad vigentes | 0 |

Perfiles activos:
- id 1: `ADMINISTRADOR`.
- id 2: `SUPERVISOR`.
- id 3: `AGENTE`.

Organización activa:
- id 1: `ORGANIZACION DEMO SAPO`.

Unidades activas de dicha organización:
- id 1: `DIRECCION GENERAL`.
- id 2: `SEGURIDAD CIUDADANA`.
- id 3: `INVESTIGACION`.

No se creó ni modificó ningún registro en este diagnóstico.

##### 19.4.4.3. Reglas de provisión de perfiles

El SQL canónico establece:
- Todo nuevo historial debe nacer abierto (`fecha_fin IS NULL`).
- La asignación `ADMINISTRADOR` solo necesita un perfil activo y un periodo abierto; la función de validación no exige pertenencia ni adscripción organizativa para ese código.
- Las asignaciones `AGENTE` y `SUPERVISOR` requieren una pertenencia organizativa vigente y una adscripción a unidad vigente.
- El trigger de historial de unidad exige que la unidad esté activa y pertenezca a la misma organización que la pertenencia.

Por tanto, el usuario ficticio ADMINISTRADOR puede recibir su historial de perfil directamente. Para AGENTE, el orden transaccional correcto es: alta de usuario, historial de pertenencia a `ORGANIZACION DEMO SAPO`, historial de unidad en `SEGURIDAD CIUDADANA` (id observado 2), e historial de perfil AGENTE. Se conservarán los IDs generados por identity; no se fijarán manualmente.

#### 19.4.5. Plantilla de provisión controlada creada

Se añadió `database/security/PROVISIONAR_CUENTAS_DEMO_SPRINT4.sql` a GitHub. La plantilla:
- Solo permite ejecutarse en `sapo_db` como `postgres`.
- Comprueba que aún no existan usuarios.
- Resuelve perfiles, organización y unidad por su código/nombre y estado activo.
- Exige hashes con el formato y parámetros scrypt definidos en el servicio.
- Crea las cuentas ficticias `admin.demo` y `agente.demo`, con sus historiales correspondientes, dentro de una transacción.
- No concede permisos a `sapo_app`, ni contiene credenciales o hashes reales.

**Estado:** plantilla SQL canónica creada y versionada, todavía no ejecutada. Los hashes se generan localmente a partir de contraseñas ficticias elegidas por el usuario y se pegarán en una copia local privada del SQL, nunca en el archivo versionado.


#### 19.4.6. Incidencia en la utilidad local de generación de hashes (20/12/2026)

La primera función PowerShell propuesta para generar hashes utilizó `node -e` con JavaScript multilínea pasado como argumento. En Windows PowerShell 5.1, el argumento llegó a Node truncado/alterado y produjo `SyntaxError: Invalid or unexpected token`.

La operación falló antes de generar el hash; no se debe utilizar ningún contenido que hubiera previamente en el portapapeles. No se ejecutó SQL ni se insertaron cuentas.

**Corrección:** sustituir la técnica `node -e` multilínea por un archivo JavaScript temporal sin secretos, fuera del repositorio, y pasar la contraseña enmascarada a través de `Process.StandardInput`. El archivo temporal solo contiene lógica de hashing, no credenciales. La contraseña y el hash se mantienen en el equipo local; el hash se copia al portapapeles y se introduce únicamente en una copia local no versionada de la plantilla SQL.


#### 19.4.7. Hashes generados; selección de archivo SQL y retirada de plantilla duplicada (20/12/2026)

La segunda utilidad PowerShell 5.1 funcionó. La captura confirma:
- Hash de `admin.demo` generado y copiado al portapapeles.
- Hash de `agente.demo` generado y copiado al portapapeles.
- Archivo JavaScript temporal eliminado mediante `Remove-Item`.

En una captura de pgAdmin se observó que el editor abierto era `PROVISIONAR_CUENTAS_DEMO_SPRINT4.template.sql` y contenía los dos hashes en líneas locales no guardadas (pestaña marcada con asterisco). Para evitar confundir dos variantes de la provisión, se eliminó de `main` el archivo duplicado `database/security/PROVISIONAR_CUENTAS_DEMO_SPRINT4.template.sql` mediante el commit `96069f7a1f6c36bcf161d5cd3bc42ce0a64c62d2`.

**Archivo canónico que se debe utilizar:** `database/security/PROVISIONAR_CUENTAS_DEMO_SPRINT4.sql`. Este contiene marcadores `__HASH_ADMINISTRADOR__` y `__HASH_AGENTE__`, comprobación del entorno/rol, guards de tablas de historial vacías, resolución estricta de perfiles/organización/unidad, provisión en orden requerido por triggers y aserciones finales dentro de una transacción.

En aquella fase todavía no se había ejecutado SQL. Las cadenas de la captura eran hashes, no contraseñas en texto claro; no se incluyen en el repositorio ni se reproducen en esta documentación. La provisión se completó más adelante según la sección 20.


#### 19.4.8. Primera validación del archivo local de provisión (20/12/2026)

La comprobación local de `%TEMP%\\PROVISIONAR_CUENTAS_DEMO_SPRINT4.local.sql` devolvió:
- `HashesValidos = 0`
- `MarcadoresPendientes = True`

En esa primera comprobación, el archivo temporal privado `%TEMP%\PROVISIONAR_CUENTAS_DEMO_SPRINT4.local.sql` aún conservaba los marcadores. En la captura posterior el usuario aclaró que los hashes estaban en la pestaña correcta `PROVISIONAR_CUENTAS_DEMO_SPRINT4.sql*`; después los trasladó a la copia privada.

No guardar la pestaña antigua, no ejecutar SQL y no insertar cuentas. La siguiente acción es copiar las dos declaraciones con hash desde el buffer antiguo al archivo temporal privado `%TEMP%\\PROVISIONAR_CUENTAS_DEMO_SPRINT4.local.sql`, validar de nuevo que aparecen exactamente dos hashes compatibles y que no quedan marcadores, y ejecutar solo tras revisión.


#### 19.4.9. Validación correcta de la copia privada SQL (20/12/2026)

Se verificó localmente el archivo temporal de provisión con PowerShell. Resultado:
- `HashesValidos = 2`
- `MarcadoresPendientes = False`

La captura de pgAdmin muestra abierta la pestaña `PROVISIONAR_CUENTAS_DEMO_SPRINT4.sql*` (archivo canónico, sin sufijo `.template`) y las dos variables `v_hash_admin` y `v_hash_agent` con hashes scrypt. El asterisco indica modificaciones no guardadas en el editor; se mantiene así para evitar que los hashes se guarden en el archivo versionado. La conexión superior es `sapo_db/postgres@PostgreSQL 18`.

**Resultado en ese momento:** archivo correcto seleccionado, dos hashes con formato válido y ningún marcador pendiente. La revisión de preparación quedó superada. La ejecución posterior y la verificación de usuarios se registran en la sección 20.


## 20. Provisión de cuentas ficticias ejecutada y verificada (20/12/2026)

### 20.1. Ejecución transaccional

El usuario ejecutó una sola vez el archivo privado local basado en `database/security/PROVISIONAR_CUENTAS_DEMO_SPRINT4.sql`, conectado en pgAdmin a `sapo_db/postgres@PostgreSQL 18`. Los dos hashes scrypt se sustituyeron únicamente en el buffer local no guardado; no se añadieron hashes ni contraseñas reales al repositorio.

La pestaña SQL mostró asterisco de modificaciones locales. pgAdmin devolvió:

```text
NOTICE: Provisión demo completada: 2 usuarios ficticios,
2 perfiles vigentes y 1 adscripción organizativa/unidad para AGENTE.
COMMIT
Query returned successfully in 129 msec.
```

Por tanto, la transacción terminó correctamente y se confirmaron las inserciones. No volver a ejecutar la provisión inicial; el script contiene guardas que abortarán si ya existen usuarios o historiales.

### 20.2. Verificación independiente de los registros creados

Se ejecutó una consulta de solo lectura y se exportó su resultado a CSV. La tabla devuelta contiene exactamente dos filas:

| username | usuario_activo | perfil | organización | unidad |
|---|---:|---|---|---|
| `admin.demo` | TRUE | `ADMINISTRADOR` | No requerida | No requerida |
| `agente.demo` | TRUE | `AGENTE` | `ORGANIZACION DEMO SAPO` | `SEGURIDAD CIUDADANA` |

Ambas asignaciones de perfil tienen `fecha_fin IS NULL`. La asignación AGENTE tiene además una pertenencia organizativa y adscripción a unidad vigentes. La cuenta ADMINISTRADOR no requiere adscripción organizativa según el trigger de alta de perfil del esquema canónico.

La verificación coincide con el resultado inicial de pgAdmin (dos filas) y con el CSV leído. El diagnóstico no devuelve hashes ni contraseñas.

**Estado:** cuentas ficticias provisionadas y verificadas. No se han probado todavía los endpoints HTTP de login, bloqueo ni perfil autenticado; SAPO-004 sigue pendiente de pruebas de integración. SAPO-005 sigue pendiente de autorización específica por rol.

### 20.3. Limpieza y confidencialidad

La copia privada local y el buffer no guardado de pgAdmin contienen hashes de las cuentas demo. No deben guardarse en el repositorio ni subirse a GitHub. Tras confirmar que no se necesitan para otra operación, eliminar la copia privada de `%TEMP%` y cerrar el Query Tool/descartar cambios del buffer sensible, sin modificar la base de datos. Conservar las contraseñas ficticias localmente para pruebas HTTP; no compartirlas en el chat ni incluirlas en capturas.


## 21. Pruebas HTTP de login y perfil autenticado con las dos cuentas demo (20/12/2026)

El usuario ejecutó localmente la función PowerShell `Test-SapoLogin` contra la API activa en `http://localhost:3000` para ambas cuentas ficticias, sin mostrar contraseñas ni tokens.

Resultado de la captura:
| Cuenta | POST /api/auth/login | Perfil devuelto | Tipo | Expiración | GET /api/auth/me |
|---|---|---|---|---:|---|
| `admin.demo` | `ok` | `ADMINISTRADOR` | Bearer | 900 s | `ok`, mismo usuario |
| `agente.demo` | `ok` | `AGENTE` | Bearer | 900 s | `ok`, mismo usuario |

Ambas pruebas demuestran que:
- El backend acepta las credenciales de las cuentas provisionadas.
- El token de acceso se firma y puede utilizarse como Bearer.
- El endpoint protegido `GET /api/auth/me` valida el token y recupera la identidad/roles actuales desde PostgreSQL.
- Los perfiles devueltos coinciden con las asignaciones vigentes verificadas en la base.

En la parte superior de la captura aparece además un intento previo que terminó en HTTP 401. Como no se documentó si la contraseña se introdujo mal deliberadamente o fue un intento inicial incorrecto, no se computa como prueba formal de rechazo de credenciales. Se probará de forma controlada una contraseña incorrecta en el siguiente paso.

**Estado:** login correcto y endpoint de identidad protegida verificados para ADMINISTRADOR y AGENTE. SAPO-004 sigue abierta hasta probar de forma explícita credenciales incorrectas, bloqueo temporal, cuenta inactiva y los casos de token inválido/caducado. SAPO-005 sigue pendiente de autorización efectiva por rol en rutas de negocio.


## 22. Prueba negativa de credenciales y recuperación de login (20/12/2026)

La captura de PowerShell muestra:
- Una petición de login a `admin.demo` con credencial incorrecta: HTTP 401.
- Una petición de login a `agente.demo` con credencial incorrecta: HTTP 401.
- Otra petición de login a `admin.demo` con credencial incorrecta: HTTP 401.
- Posteriormente, `admin.demo` se autenticó correctamente: `Login=ok`, perfil `ADMINISTRADOR`, token Bearer con 900 segundos y `GET /api/auth/me=ok`.

La captura demuestra el rechazo de credenciales incorrectas mediante respuesta genérica HTTP 401 y que la cuenta ADMINISTRADOR pudo volver a iniciar sesión correctamente después de los rechazos. La prueba no se usa como prueba del umbral de bloqueo: no se controló de forma aislada un conjunto exacto de cinco fallos consecutivos, y el intento previo visto en otra captura no debe mezclarse con este ensayo.

El intento incorrecto con `agente.demo` puede haber dejado un contador de fallo. Antes de continuar se consultarán `intentos_fallidos` y `bloqueado_hasta` para ambas cuentas. Si AGENTE conserva un fallo, se efectuará un login correcto para restablecerlo. No se realizará todavía el ensayo de cinco fallos ni se marcarán como probados los 15 minutos de bloqueo.

**Estado:** rechazo de contraseña incorrecta verificado (HTTP 401); recuperación de login correcto demostrada para ADMINISTRADOR. La comprobación del restablecimiento del contador y el ensayo de bloqueo temporal siguen pendientes.


### 22.1. Estado de contadores tras las pruebas negativas (20/12/2026)

Consulta de solo lectura ejecutada sobre `sapo_db` como `postgres`:

| Cuenta | intentos_fallidos | bloqueado_hasta | activo |
|---|---:|---|---:|
| `admin.demo` | 0 | NULL | TRUE |
| `agente.demo` | 1 | NULL | TRUE |

La cuenta ADMINISTRADOR quedó con contador cero tras un login correcto posterior a los rechazos. La cuenta AGENTE mantiene un intento fallido y no está bloqueada. Antes del ensayo controlado de cinco fallos consecutivos, se efectuará un login correcto de `agente.demo` y se verificará que el contador vuelve a cero; el ensayo de bloqueo se realizará solo después de comprobar ambos contadores en cero.


### 22.2. Restablecimiento de contadores antes de probar bloqueo (20/12/2026)

El usuario volvió a autenticarse correctamente con ambas cuentas demo:
- `admin.demo`: login y `GET /api/auth/me` correctos.
- `agente.demo`: login y `GET /api/auth/me` correctos.

La consulta posterior de solo lectura sobre `sapo_db` confirmó:

| Cuenta | intentos_fallidos | bloqueado_hasta | activo |
|---|---:|---|---:|
| `admin.demo` | 0 | NULL | TRUE |
| `agente.demo` | 0 | NULL | TRUE |

Esto confirma que el login correcto reinicia los intentos fallidos y que ambas cuentas están activas y desbloqueadas. Los datos constituyen el estado inicial limpio para el ensayo controlado del umbral de cinco fallos.


### 22.3. Ensayo controlado del umbral de bloqueo temporal (20/12/2026)

Con ambos contadores previamente a cero, se realizaron cinco intentos consecutivos con contraseña incorrecta para `agente.demo`. Los cinco respondieron HTTP 401 mediante la función local `Test-SapoLogin`.

Consulta de solo lectura ejecutada inmediatamente después en `sapo_db`:
- `intentos_fallidos = 5`.
- `bloqueado_hasta = 2026-12-20 17:15:59.497234+...` (timestamp visible parcialmente en pgAdmin).
- `bloqueo_vigente = TRUE`.
- `minutos_restantes = 14.7`.

La evidencia confirma que el quinto intento activa un bloqueo de aproximadamente 15 minutos. El ensayo se realizó sobre `agente.demo`; la cuenta `admin.demo` no se utilizó ni se modificó durante esta prueba.

**Estado:** umbral y duración del bloqueo temporal verificados en aplicación y base de datos. La contraseña correcta durante el bloqueo también fue rechazada (sección 22.4) y la limpieza y recuperación de la cuenta se completaron (sección 22.5).


### 22.4. Rechazo de contraseña correcta durante un bloqueo activo (20/12/2026)

Después de activar el bloqueo por cinco fallos para `agente.demo`, el usuario realizó otra petición de login introduciendo la contraseña correcta. La API respondió HTTP 401. La consulta inmediatamente posterior en pgAdmin confirmó que la cuenta seguía con:
- `intentos_fallidos = 5`.
- `bloqueado_hasta` informado.
- `bloqueo_vigente = TRUE`.

No se incrementó el contador durante la petición con contraseña correcta, ni se eliminó el bloqueo. Esto demuestra que una contraseña correcta no permite eludir el bloqueo vigente.

**Estado:** umbral de cinco fallos, duración aproximada de 15 minutos y rechazo incluso de la contraseña correcta durante el bloqueo, todos verificados. La cuenta fue posteriormente restablecida y el login correcto de recuperación se completó en la sección 22.5.

### 22.5. Limpieza del bloqueo y recuperación final de la cuenta AGENTE (20/12/2026)

Una vez probado que el bloqueo impedía el acceso incluso con la contraseña correcta, se ejecutó en pgAdmin sobre `sapo_db` el bloque transaccional limitado a `agente.demo`. El UPDATE requería que la cuenta estuviera activa, tuviera cinco intentos fallidos y un `bloqueado_hasta` todavía futuro; se comprobó `ROW_COUNT = 1` y la transacción terminó con `COMMIT` (66 ms).

La consulta posterior de solo lectura devolvió:

| Cuenta | intentos_fallidos | bloqueado_hasta | activo |
|---|---:|---|---:|
| `admin.demo` | 0 | NULL | TRUE |
| `agente.demo` | 0 | NULL | TRUE |

A continuación, el usuario ejecutó `Test-SapoLogin "agente.demo"` con la contraseña correcta. Resultado visible:
- `Login = ok`.
- `Usuario = agente.demo`.
- `Perfil = AGENTE`.
- `TokenType = Bearer`.
- `ExpiraEn = 900`.
- `EndpointMe = ok`.
- `UsuarioMe = agente.demo`.

**Resultado:** ciclo completo de bloqueo y recuperación superado. Ambas cuentas quedan activas, desbloqueadas y con contador cero. El ensayo no dejó cuentas de demostración bloqueadas.

### 22.6. Validación HTTP de tokens válidos, ausentes y manipulados (20/12/2026)

El usuario ejecutó la función PowerShell local `Test-SapoTokenValidation`, autenticándose como `admin.demo`. El token y la contraseña no se imprimieron en la terminal.

Resultado observado:
| Caso | HTTP |
|---|---:|
| Token válido en `GET /api/auth/me` | 200 |
| Cabecera Authorization ausente | 401 |
| Firma del token manipulada | 401 |

La comprobación confirma que el middleware acepta un Bearer válido, exige autenticación y verifica la firma antes de permitir el acceso. La firma alterada se rechaza sin revelar información adicional.

**Pendiente SAPO-004:** comprobar revocación mediante discrepancia de `auth_version` (y, si los criterios lo requieren, cuenta inactiva). La caducidad real se verificó en la sección 22.7.

### 22.7. Caducidad real de token y restauración de TTL normal (20/12/2026)

Se modificó temporalmente `AUTH_TOKEN_TTL_SECONDS` en el `.env` local a 5 segundos, se reinició el backend y se ejecutó `Test-SapoTokenExpiry` con `admin.demo`. Resultado observado:

| Comprobación | Resultado |
|---|---:|
| TTL devuelto por login | 5 segundos |
| Token antes de caducar | HTTP 200 |
| Token después de esperar 7 segundos | HTTP 401 |

Después se restauró `AUTH_TOKEN_TTL_SECONDS=900` en el `.env` local. La segunda ejecución mostró:

| Comprobación | Resultado |
|---|---:|
| TTL devuelto por login | 900 segundos |
| Token antes de caducar | HTTP 200 |
| Token después de esperar 7 segundos | HTTP 200 |

La segunda respuesta confirma que el backend activo ya carga la duración normal de 900 segundos. La contraseña y los tokens no se muestran ni se guardan en la documentación. No es necesario repetir la prueba de expiración.

**Estado:** caducidad verificada con token real y configuración normal de 900 segundos restaurada. Pendiente únicamente la prueba de revocación por incremento de `auth_version` y revisión final de criterios de aceptación.


### 22.8. Incremento de auth_version y nuevo login (20/12/2026)

La evidencia aportada muestra:
1. Se emitió para `admin.demo` un token Bearer con duración declarada de 900 segundos; una petición a `GET /api/auth/me` antes de modificar la versión devolvió HTTP 200. El token quedó guardado temporalmente en una variable de PowerShell.
2. En pgAdmin, conectado a `sapo_db` como `postgres`, se ejecutó una transacción que incrementó `public.usuario.auth_version` para la cuenta activa `admin.demo`; la pestaña Messages devolvió `COMMIT` y ejecución satisfactoria.
3. Posteriormente, `Test-SapoLogin "admin.demo"` completó un login nuevo: `Login=ok`, perfil ADMINISTRADOR, Bearer, TTL 900 y `GET /api/auth/me=ok`.
4. Se eliminó la variable `SapoRevocationToken` de la sesión PowerShell.

**Resultado confirmado en la repetición documentada en la sección 22.9:** el token anterior recibió HTTP 401 después de incrementar `auth_version`; el login nuevo funcionó y la variable con el token antiguo se eliminó.

### 22.9. Verificación explícita de revocación de token antiguo (20/12/2026)

La segunda ejecución del ciclo de revocación aporta la evidencia que faltaba:
1. `New-SapoRevocationToken` autenticó `admin.demo`, guardó el token solo en memoria de PowerShell y verificó `GET /api/auth/me = HTTP 200` antes de revocar.
2. En pgAdmin se ejecutó el incremento de `auth_version` para `admin.demo`; Messages mostró `UPDATE 1`.
3. Se ejecutó `Test-SapoRevokedToken` usando el token conservado en memoria; resultado visible: `HTTP 401`.
4. Se ejecutó un nuevo `Test-SapoLogin "admin.demo"`; resultado: `Login=ok`, perfil ADMINISTRADOR, Bearer, TTL 900 y `EndpointMe=ok`.
5. Se eliminó la variable global `SapoRevocationToken` de la sesión PowerShell.

Esto demuestra la invalidación inmediata del token previo al cambiar `auth_version`, y que la cuenta puede autenticarse de nuevo y obtener una sesión vigente. La prueba se realizó sin imprimir ni compartir los tokens.

**Estado:** revocación por `auth_version` verificada. La suite de autenticación cubre hashes, login, errores de credenciales, contadores y bloqueo temporal, tokens válidos/ausentes/manipulados/caducados y revocación. Antes de declarar SAPO-004 completada, contrastar esta evidencia con todos los criterios de aceptación literales de la historia y comprobar que la issue y el plan de pruebas los recogen. La comprobación de cuenta inactiva queda pendiente solo si forma parte de los criterios de aceptación de SAPO-004.

### 22.10. Revisión de criterios oficiales SAPO-004 y comienzo de SAPO-005 (20/12/2026)

Se consultó la issue #4 en GitHub. Sus criterios son: (1) usuario de prueba válido puede autenticarse; (2) credenciales inválidas se rechazan con respuesta controlada; (3) contraseñas no se almacenan en texto plano y las rutas protegidas exigen autenticación.

La evidencia acumulada cubre esos tres criterios: login de ambos perfiles; rechazo HTTP 401; scrypt en el almacenamiento; `GET /api/auth/me` protegido y pruebas HTTP de token ausente, manipulado y caducado; bloqueo y revocación también comprobados. Por contenido de criterios, SAPO-004 está técnicamente cubierta; la issue #4 permanece OPEN en GitHub y no se ha cerrado por esta actualización documental.

Para SAPO-005, se inspeccionó la matriz de permisos del diseño de Sprint 3. ADMINISTRADOR y AGENTE comparten las operaciones de personas e incidencias; la diferencia de permisos está en escritura de datos generales de organización, reportes y estadística. La planificación actual de Sprint 4 deja fuera SAPO-017, SAPO-020, SAPO-021 y SAPO-022, por lo que todavía no existe una operación de negocio del alcance seleccionado que permita demostrar una denegación HTTP entre ambos perfiles.

Como base reutilizable se añadieron:
- `backend/src/security/permissions.js`: matriz explícita de permisos para ADMINISTRADOR y AGENTE.
- `backend/src/middleware/authorization.middleware.js`: middleware `requirePermission`, que responde 401 sin identidad y 403 con `Acceso denegado` cuando el rol no dispone del permiso.
- `backend/test/authorization.middleware.test.js`: cinco pruebas unitarias para concesión, denegación, identidad ausente y permisos desconocidos.
- `docs/AUTHORIZATION_DESIGN_SPRINT4.md`: matriz, componentes, límites y dependencia de planificación.

En el punto temporal de esta anotación, los archivos acababan de añadirse a `main` y aún no se habían ejecutado las cinco pruebas nuevas ni conectado el middleware. Este estado inicial queda superado por las secciones 23–25: posteriormente se pasó la batería de 16/16 y se integró el middleware en las rutas de personas. SAPO-005 sigue abierta porque falta una prueba HTTP diferenciada por perfil. No se creó un endpoint ficticio.

## 23. Ejecución local de la batería unitaria completa (20/12/2026)

Después de incorporar al repositorio la API inicial de personas y actualizar el árbol local con `git pull origin main`, se ejecutó `npm.cmd test` desde la carpeta `backend`.

| Métrica | Resultado |
|---|---:|
| Pruebas | 16 |
| Aprobadas | 16 |
| Fallidas | 0 |
| Omitidas | 0 |
| Canceladas | 0 |

Las 16 pruebas corresponden a seis pruebas de hashes de contraseña/tokens, cinco pruebas de política/middleware de autorización y cinco pruebas de validación de datos de persona.

**Interpretación:** el resultado confirma que las pruebas unitarias existentes y añadidas pasan en el entorno local. No equivale a una prueba HTTP/integración de la API de personas ni acredita privilegios SQL o persistencia en PostgreSQL.

## 24. API inicial de personas incorporada a `main` (20/12/2026)

Se revisaron las issues #6 y #7 y el SQL canónico `database/schema/SAPO_SCHEMA.sql`. La tabla `PERSONA` tiene identificador `BIGINT GENERATED ALWAYS AS IDENTITY`, DNI obligatorio de hasta 20 caracteres, nombre obligatorio de hasta 100, apellidos obligatorios de hasta 150, campos opcionales de nacimiento/contacto/domicilio/observaciones, estado activo y fechas de creación/modificación. La unicidad normalizada del DNI se aplica con el índice `uq_persona_dni_normalizado` sobre `UPPER(BTRIM(dni))`.

Se incorporaron:
- `backend/src/validators/person.validator.js`: campos permitidos, obligatoriedad, límites, fecha calendario y formato básico de email; rechaza campos internos o desconocidos.
- `backend/src/repositories/person.repository.js`: consultas parametrizadas para listado, búsqueda exacta por DNI normalizado, detalle por ID y alta.
- `backend/src/controllers/person.controller.js`: respuestas 400/404/409 controladas.
- `backend/src/routes/person.routes.js`: autenticación obligatoria y permisos `persona:read`/`persona:write`.
- `backend/src/app.js`: router montado en `/api/personas`.
- `backend/test/person.validator.test.js`: cinco pruebas unitarias que forman parte de las 16 aprobadas.
- `database/security/GRANTS_SAPO_APP_PERSONA_SPRINT4.sql`: script acotado a `sapo_db`, con SELECT por columnas, INSERT por columnas y USAGE de la secuencia identity de PERSONA, sin UPDATE ni DELETE.
- `docs/PERSON_API_DESIGN_SPRINT4.md`: contrato de los endpoints y procedimiento de privilegios.

Endpoints: `GET /api/personas`, `GET /api/personas?dni=...`, `GET /api/personas/:id` y `POST /api/personas`.

**Estado:** código y pruebas unitarias incorporados a GitHub y actualizados localmente; 16/16 pruebas superadas. El script de permisos de PERSONA todavía no se ha ejecutado. Quedan pendientes las pruebas HTTP/persistencia con datos exclusivamente ficticios; no se ha ejecutado un INSERT en PERSONA ni se declara SAPO-006/007 completada.

## 25. Dedicación efectiva y distribución del trabajo (20/12/2026)

El responsable comunica **6 horas de trabajo efectivo** realizadas durante esta jornada. Se registra la cifra agregada, sin atribución horaria artificial por historia o tarea, porque no existe un desglose fiable por actividad.

El plan propuso originalmente una capacidad de 16 horas. El responsable confirma el 31/12 que solo se realizaron 6 horas el 20/12 y que no pudo trabajar del 21 al 30/12 (0 horas). La previsión de 10 horas restantes quedó sin realizar y se cancela; no constituye deuda horaria. La sesión se reanuda el 31/12 y el trabajo que no pueda verificarse se trasladará con transparencia al siguiente periodo.

## 26. Corte de continuidad a 31/12/2026

En la comprobación del repositorio remoto realizada el 31/12/2026, el bloque más reciente de commits de implementación y documentación identificado corresponde al 20/12/2026. No se observan commits posteriores en el historial consultado. Esto no demuestra ausencia de trabajo local no publicado ni permite imputar horas a los días posteriores.

El worklog y el plan han sido ajustados para marcar las jornadas 21–30/12 como pendientes de reconciliación de dedicación y actividades. La hora prevista para 31/12 también debe convertirse en dedicación real solo cuando el responsable confirme el cierre de la jornada.

El código de personas revisado en `main` corresponde al SQL canónico: `PERSONA` contiene `id_persona` identity, `dni`, `nombre`, `apellidos`, fecha de nacimiento, teléfono, email, domicilio, observaciones, `activo`, `fecha_creacion` y `fecha_modificacion`, con índice único `uq_persona_dni_normalizado` sobre `UPPER(BTRIM(dni))`. Las consultas y las columnas de respuesta de la API corresponden a ese diseño.

Se reforzó `database/security/GRANTS_SAPO_APP_PERSONA_SPRINT4.sql` para verificar que `sapo_app` no tenga privilegios `UPDATE` ni `DELETE` ni a nivel de tabla ni a nivel de columna. Sigue siendo necesario confirmar si se ha ejecutado manualmente en `sapo_db`; no existe evidencia aportada de su ejecución ni de pruebas HTTP/persistencia de la API de personas.

## 27. Corrección del calendario real y reanudación (31/12/2026)

El responsable aclara que no pudo realizar trabajo alguno entre el 21 y el 30 de diciembre de 2026. El calendario efectivo se corrige así:

| Periodo | Dedicación efectiva | Situación |
|---|---:|---|
| 20/12/2026 | 6 h | Trabajo realizado y documentado. |
| 21–24/12/2026 | 0 h | Sin actividad; imposibilidad de trabajar comunicada por el responsable. |
| 25–27/12/2026 | 0 h | Sin sesiones previstas. |
| 28–30/12/2026 | 0 h | Sin actividad; imposibilidad de trabajar comunicada por el responsable. |
| 31/12/2026 | Pendiente de cierre | Sesión reanudada. |

La estimación inicial de 16 horas era una previsión de capacidad. Las 10 horas previstas para los días 21–31 no se consideran horas realizadas ni deuda que deba recuperarse; el trabajo se ajustará a la disponibilidad real y las historias incompletas continuarán en el siguiente periodo/iteración si fuera necesario.

**Siguiente dependencia técnica confirmada:** el script `database/security/GRANTS_SAPO_APP_PERSONA_SPRINT4.sql` no se ha ejecutado. El responsable confirma que no le consta haberlo hecho y no existe resultado de ejecución en la conversación. El script fue revisado el 31/12 y reforzado para comprobar también privilegios `UPDATE`/`DELETE` a nivel de tabla y columna. La ejecución permanece pendiente de revisión final y confirmación de conexión `sapo_db/postgres` en pgAdmin.

## 28. Corrección del script de privilegios PERSONA (31/12/2026)

Durante el primer intento de ejecutar `database/security/GRANTS_SAPO_APP_PERSONA_SPRINT4.sql`, pgAdmin mostró SQLSTATE `25P02` (transacción abortada). La causa identificada en la revisión del script fue una comprobación inválida: `has_any_column_privilege(..., 'DELETE')`. PostgreSQL permite comprobar privilegios de columna solo para SELECT, INSERT, UPDATE y REFERENCES; DELETE es un privilegio de tabla. Referencia: documentación oficial de PostgreSQL 18, tabla 9.72, funciones de comprobación de privilegios.

El 31/12/2026 se corrigió el script en `main` (commit `3e910e822c682570e57de774141fee0f1feaf1da`): se eliminó la comprobación de DELETE a nivel de columna y se conserva la comprobación `has_table_privilege(..., 'DELETE')`, junto con comprobaciones a nivel de tabla y columna para UPDATE.

El primer intento no debe considerarse exitoso: el bloque DO de verificación abortó la transacción y no confirmó los GRANT. Posteriormente se limpió la transacción y se ejecutó la versión corregida, con resultado satisfactorio documentado en la sección 29.

## 29. Ejecución satisfactoria de privilegios mínimos PERSONA (31/12/2026)

El responsable ejecutó en pgAdmin la versión corregida de `database/security/GRANTS_SAPO_APP_PERSONA_SPRINT4.sql`, con la conexión visible `sapo_db/postgres@PostgreSQL 18`.

Resultado visible en la pestaña Messages:

```text
NOTICE: Permisos mínimos de PERSONA concedidos y verificados para sapo_app en sapo_db.
COMMIT
Query returned successfully in 42 msec.
```

El bloque `DO $verify$` terminó sin excepción. En el contexto del script esto verifica: privilegios SELECT de las columnas requeridas; INSERT de los campos permitidos; USAGE sobre la secuencia identity de `PERSONA.id_persona`; ausencia de UPDATE a nivel de tabla o columna y ausencia de DELETE a nivel de tabla.

**Conclusión:** los privilegios mínimos de `sapo_app` sobre PERSONA están aplicados y confirmados en `sapo_db`. No se concede UPDATE ni DELETE. En ese corte todavía no se habían realizado pruebas HTTP de personas; la validación posterior del mismo día se recoge en las secciones 30 y 31. La alta válida y su persistencia continúan pendientes.

## 30. Verificación de permisos mínimos de PERSONA y primeras pruebas HTTP (31/12/2026)

### 30.1. Concesión de privilegios mínimos

Tras el primer intento fallido documentado en la incidencia de esta jornada, se corrigió la comprobación de privilegios del script y se volvió a ejecutar la versión corregida de `database/security/GRANTS_SAPO_APP_PERSONA_SPRINT4.sql` en pgAdmin, conectado a `sapo_db` como `postgres`.

La captura final de pgAdmin muestra:
- Aviso: `Permisos mínimos de PERSONA concedidos y verificados para sapo_app en sapo_db.`
- `COMMIT`.
- `Query returned successfully` (42 ms).

**Resultado:** la transacción terminó correctamente y el propio bloque de verificación del script confirmó los privilegios mínimos definidos para la API de PERSONA. El primer intento con SQLSTATE `25P02` queda como incidencia corregida; no debe interpretarse como el resultado final.

### 30.2. Conectividad HTTP del backend

Con el backend iniciado en una ventana de PowerShell, se consultó:

```text
GET http://localhost:3000/api/health/database
```

La respuesta observada fue:
- `status: ok`
- `service: sapo-api`
- `database.status: connected`

La primera petición se intentó antes de arrancar el backend y falló con “No es posible conectar con el servidor remoto”. Tras iniciar el servidor se repitió la misma petición y respondió correctamente. La incidencia fue de orden de ejecución, no un fallo persistente de PostgreSQL.

### 30.3. Login y consulta HTTP de personas con los dos perfiles

Se ejecutaron las pruebas locales de PowerShell contra la API:

| Cuenta ficticia | Perfil observado | Login | Consulta de personas | Resultado |
|---|---|---|---|---|
| `admin.demo` | `ADMINISTRADOR` | Correcto | Correcta; `TotalPersonas = 0` | Correcto |
| `agente.demo` | `AGENTE` | Correcto | Correcta; `count = 0`, `items = []` | Correcto |

La respuesta vacía de AGENTE es válida: el endpoint respondió con `status: ok`, sin error y sin registros. No se insertó ninguna persona ni se modificaron datos de negocio durante estas comprobaciones.

### 30.4. Alcance y pendientes

Estas evidencias acreditan:
- ejecución correcta de los privilegios mínimos de PERSONA en la base activa;
- backend iniciado y conexión PostgreSQL confirmada por HTTP;
- login y consulta de personas funcionales para ADMINISTRADOR y AGENTE.

No acreditan todavía:
- una operación HTTP denegada a un perfil y permitida a otro;
- la diferencia efectiva de permisos por perfil exigida para cerrar SAPO-005;
- alta válida, persistencia, búsqueda por DNI existente ni duplicados.

Las pruebas HTTP de validación de entradas se documentan en la sección 31, posterior cronológicamente a este primer corte.

Por tanto, SAPO-005 y las historias de personas afectadas permanecen abiertas hasta completar sus criterios y pruebas de aceptación. No se insertarán datos reales; cualquier alta de prueba utilizará exclusivamente datos ficticios.

### 30.5. Registro de cambios

| Fecha | Cambio | Evidencia |
|---|---|---|
| 31/12/2026 | Concesión y verificación de privilegios mínimos de PERSONA para `sapo_app` en `sapo_db`. | Captura de pgAdmin: NOTICE, COMMIT y ejecución correcta en 42 ms. |
| 31/12/2026 | Health check HTTP confirma conexión del backend con PostgreSQL. | Captura de PowerShell: `status=ok`, `database.status=connected`. |
| 31/12/2026 | Login y consulta de personas correctos con ADMINISTRADOR y AGENTE; ambos obtienen lista vacía. | Capturas de PowerShell de las pruebas de `admin.demo` y `agente.demo`. |


## 31. Pruebas HTTP de autenticación y validación de PERSONA (31/12/2026)

Tras confirmar los privilegios mínimos de PERSONA y la conectividad del backend, se ejecutaron desde PowerShell las siguientes comprobaciones HTTP:

| Prueba | HTTP observado | Interpretación |
|---|---:|---|
| `GET /api/personas` sin token | 401 | La ruta exige autenticación. |
| `GET /api/personas/1` sin token | 401 | El detalle también exige autenticación. |
| `GET /api/personas/abc` con ADMINISTRADOR | 400 | Se rechaza el identificador con formato inválido. |
| `GET /api/personas/1` con ADMINISTRADOR | 404 | Se responde persona no encontrada para el ID consultado. |
| `GET /api/personas?dni=` con ADMINISTRADOR | 400 | Se rechaza el parámetro DNI vacío. |
| `POST /api/personas` con cuerpo vacío `{}` | 400 | Se rechaza la ausencia de campos obligatorios. |
| `POST /api/personas` con campo adicional no permitido | 400 | Se rechazan propiedades fuera del contrato de entrada. |

**Resultado:** 7/7 pruebas HTTP superadas con los códigos esperados. Se usó la cuenta ficticia `admin.demo` para los casos autenticados. Las dos peticiones POST se rechazaron antes de llegar al repositorio; no se insertaron filas ni se modificaron datos de negocio.

Estas pruebas complementan, pero no sustituyen, las 16 pruebas unitarias 16/16 del 20/12/2026. Acreditan controles HTTP de autenticación, formato de ID, parámetros y validación de entrada. No acreditan todavía una alta válida/persistencia, búsqueda de una persona existente, conflicto por DNI duplicado ni denegación HTTP diferenciada por perfil.

**Siguiente paso:** antes de insertar, comprobar que el DNI ficticio elegido no existe; después ejecutar una única alta ficticia, recuperar el registro y comprobar el comportamiento de duplicado. Mantener el uso exclusivo de datos ficticios.

**Dedicación:** el responsable añadió 1 hora efectiva al cierre de la jornada del 31/12/2026. La dedicación total del día queda en 3 horas (2 h registradas previamente + 1 h adicional), y el total acumulado del Sprint 4 asciende a 9 horas (6 h del 20/12 + 3 h del 31/12). El detalle horario agregado queda en `docs/SPRINT_4_WORKLOG.md`; no se distribuyen horas artificialmente entre historias.


## 32. Pruebas independientes de integración PERSONA (01/01/2027)

**Origen y alcance:** ejecución asistida por IA, realizada en un entorno Linux aislado distinto del equipo Windows del responsable. Referencia de código ensayada: `cd5d96e282f625ff993bc99dd58a54d76ef74588` (rama `main`). Node.js 24.24.0, PostgreSQL 18.7 real, Express y pg de `backend/package-lock.json`. No se accedió a la base local activa ni a sus copias históricas; no se utilizaron datos, contraseñas ni tokens del responsable. La evidencia se debe revisar por el responsable antes del cierre formal de las historias.

### 32.1. Preparación y reproducibilidad

Se ejecutó `npm ci` y la batería de pruebas unitarias del backend: **16/16 aprobadas, 0 fallos, 0 omitidas**. Se creó un clúster PostgreSQL desde cero, con puerto de loopback y credenciales aleatorias efímeras, mediante el paquete auxiliar de pruebas `embedded-postgres@18.7.0-beta.19` (binario observado: PostgreSQL 18.7). No se añadieron dependencias al backend. Se aplicó el esquema canónico, se creó el rol `sapo_app` de mínimo privilegio y se aplicó el script AUTH en una base aislada con el nombre requerido por su guarda; posteriormente se renombró esa base dentro del clúster desechable a `sapo_db` para ejecutar los scripts canónicos de provisión de cuentas demo y permisos PERSONA, sin alterar sus guardas. Se generó una organización y unidad ficticias mínimas para las cuentas demo. No se usó ningún backup del responsable.

La prueba reproducible queda versionada en [tests/integration/person_http_isolated.cjs](../tests/integration/person_http_isolated.cjs), commit `fe970871bb9f459e09cd1417ba44c98e6f7da947`. En el ensayo Linux, las dependencias del backend se instalaron con `npm ci`; el paquete auxiliar PostgreSQL se instaló en una carpeta temporal ajena al repositorio, y se ejecutó el script desde la raíz con `SAPO_TEST_PG_MODULE` apuntando a esa carpeta. El script inicia el servidor Express en loopback con puerto efímero y lo detiene junto con PostgreSQL al finalizar. No es una instrucción para ejecutar los GRANTS en la base de desarrollo ni sustituye las comprobaciones locales previas. La plataforma Windows no fue ensayada por este script.

### 32.2. Resultados de la última ejecución

**25/25 comprobaciones superadas:** 4 de preparación, 16 HTTP reales y 5 comprobaciones independientes de PostgreSQL. Se distinguen de las 16 pruebas unitarias (no se mezclan las métricas).

| Comprobación | Resultado observado |
|---|---|
| Esquema canónico en clúster nuevo | Correcto, PostgreSQL 18.7 |
| GRANT AUTH, provisión demo y GRANT PERSONA | 3/3 correctos, guardas originales |
| Health check | HTTP 200; base conectada |
| Login ADMINISTRADOR y AGENTE | 2/2 HTTP 200; roles vigentes |
| Login incorrecto / listado sin token | 2/2 HTTP 401 |
| Búsqueda sin coincidencia | HTTP 200; count 0 |
| Alta ficticia con campos obligatorios | HTTP 201; ID generado |
| Persistencia mediante consulta independiente | 1 fila, mismo ID |
| Detalle por ID como AGENTE | HTTP 200; mismo registro |
| Búsqueda normalizada por DNI como AGENTE | HTTP 200; 1 coincidencia |
| Listado ADMINISTRADOR | HTTP 200; solo campos autorizados de resumen |
| Alta duplicada con DNI en minúscula y espacios | HTTP 409 |
| Recuento tras duplicado | Sigue existiendo exactamente 1 fila |
| Alta sin campos obligatorios / con campo prohibido | 2/2 HTTP 400 |
| ID inválido / inexistente / parámetro DNI vacío | HTTP 400 / 404 / 400 |
| Recuento tras altas inválidas | Sigue existiendo exactamente 1 fila |
| Intentos de UPDATE / DELETE con `sapo_app` | 2/2 rechazados por PostgreSQL, SQLSTATE 42501 |

No se guardaron secretos, hashes o tokens en el repositorio. La persona utilizada es un registro inequívocamente ficticio (`DEMO-SAPO-TEST-01`); la base de ensayo se detuvo y eliminó tras la ejecución.

### 32.3. Criterios de aceptación y límites

- **[SAPO-006 (#6)](https://github.com/Zanguango/SAPO/issues/6):** evidencia técnica de alta válida, validación previa a la persistencia, persistencia y unicidad normalizada en el entorno aislado.
- **[SAPO-007 (#7)](https://github.com/Zanguango/SAPO/issues/7):** evidencia técnica de listado con campos permitidos, detalle por identificador y búsqueda con/sin coincidencias; errores controlados.
- **[SAPO-004 (#4)](https://github.com/Zanguango/SAPO/issues/4):** se reproduce login correcto e incorrecto y protección de ruta. Las evidencias de bloqueo, caducidad y revocación constan en sesiones anteriores. Pendiente revisión formal.
- **[SAPO-005 (#5)](https://github.com/Zanguango/SAPO/issues/5):** sigue pendiente una autorización HTTP diferenciada sobre una operación real. Ambos perfiles pueden consultar y crear PERSONA según la matriz de diseño; el rechazo SQL 42501 no equivale al HTTP 403 diferenciado. No se creó endpoint artificial ni se cambió la matriz.
- SAPO-012/013/014/016 no se prueban en esta ejecución. No existe aún interfaz web funcional acreditada por esta evidencia.

No se cerraron issues ni se modificó GitHub Projects. El estado académico del incremento, la revisión de la DoD y la aprobación docente siguen siendo independientes. No se imputa el tiempo de ejecución asistida por IA al responsable: el total confirmado por él sigue siendo **9 horas al 31/12/2026**; cualquier dedicación adicional requiere su declaración.


## 33. Validación HTTP en la instalación Windows del responsable (01/01/2027)

**Referencia ensayada:** rama `main`, commit `a0b2b03e79c5e3a2e5d792a9f40b4b312a1f44d8`. Continuación directa del ensayo aislado de la sección 32. Se comprobó el árbol de trabajo limpio y el backend local configurado para `localhost:5432`, base `sapo_db`, rol `sapo_app`, API en puerto 3000. No se imprimió la configuración sensible. Se inició el backend sin modificar su código y se verificó por HTTP el estado de conexión. El responsable introdujo las contraseñas de las dos cuentas ficticias en un prompt local oculto; no se registraron contraseñas, hashes, tokens ni respuestas con información ajena al registro de prueba.

### 33.1. Evidencias observadas

| Comprobación | Resultado |
|---|---|
| Health de PostgreSQL | 200, connected |
| Login ADMINISTRADOR | 200, perfil correcto |
| Login AGENTE | 200, perfil correcto |
| Listado sin token | 401 |
| Búsqueda del DNI ficticio antes del alta | 200, cero coincidencias |
| Alta de PERSONA ficticia | 201, ID generado |
| Detalle por ID como AGENTE | 200, mismo registro |
| Búsqueda por DNI normalizado como AGENTE | 200, una coincidencia |
| Listado como ADMINISTRADOR | 200, campos de resumen permitidos |
| Segundo intento con DNI normalizado duplicado | 409 |
| Alta con campos obligatorios ausentes | 400 |
| Alta con campo prohibido | 400 |
| ID de formato inválido | 400 |
| DNI vacío | 400 |
| Recuperación final por DNI | 200, mismo único registro |
| Comprobación posterior de alta con campo prohibido | 200, cero coincidencias |

**Resultado local: 16/16 comprobaciones HTTP correctas.** Se creó un único registro, inequívocamente ficticio (`DEMO-SAPO-LOCAL-01`), retenido para la demostración académica. La recuperación posterior por ID/DNI y el recuento final acreditan el flujo de persistencia a través de la API. No se ejecutó SQL administrativo manual ni se modificaron/escribieron otros registros de PERSONA, salvo el funcionamiento ordinario de autenticación de las cuentas demo. No se cambiaron los scripts de permisos, la matriz de autorización o las credenciales.

### 33.2. Revisión de criterios y alcance

- [SAPO-006 (#6)](https://github.com/Zanguango/SAPO/issues/6): alta válida con ID generado, validación de entradas, persistencia y unicidad comprobadas también en la instalación local. Evidencia técnica suficiente para proponer su cierre formal.
- [SAPO-007 (#7)](https://github.com/Zanguango/SAPO/issues/7): listado autorizado con campos de resumen, consulta por ID y DNI normalizado y ausencia de coincidencias comprobados también localmente. Evidencia técnica suficiente para proponer su cierre formal.
- [SAPO-004 (#4)](https://github.com/Zanguango/SAPO/issues/4): ambos logins, autenticación obligatoria y las evidencias previas de bloqueo, caducidad y revocación respaldan sus criterios. Pendiente revisión/cierre formal.
- [SAPO-005 (#5)](https://github.com/Zanguango/SAPO/issues/5): pendiente demostrar una operación real con permiso diferenciado entre ADMINISTRADOR y AGENTE. La falta de token (401) no equivale a una denegación autenticada por perfil (403). Las pruebas de PERSONA no cierran esta historia.
- SAPO-012/013/014/016 e interfaz: fuera de esta prueba; no se declara avance por estos resultados.

La prueba local se distingue de las 16 unitarias y de las 25 comprobaciones aisladas. No se cerraron issues ni se modificó el tablero. La dedicación efectiva adicional del responsable no se ha cuantificado; el acumulado declarado a 31/12 sigue en 9 horas.


## 34. SAPO-012 — diseño, alta de incidencias y permisos (01/01/2027)

### 34.1. Diseño y preensayo de seguridad

Se preparó antes del código [INCIDENT_API_DESIGN_SPRINT4.md](INCIDENT_API_DESIGN_SPRINT4.md), basado en S08, esquema canónico y matriz vigente. Un preensayo en PostgreSQL 18.7 aislado sobre 8398d29 reprodujo SQLSTATE 42501 para un alta de incidencia por sapo_app (FOR SHARE sobre ORGANIZACION) y también para una vinculación persona-incidencia (FOR UPDATE sobre PERSONA) con concesiones de solo lectura y alta. La prueba de vínculo es un hallazgo de diseño para SAPO-013, no su implementación.

Se diseñó un rol dedicado sin login para el validador de alta de INCIDENTE. La función SECURITY DEFINER conserva los bloqueos, usa nombres cualificados y search_path fijo; el rol posee solo privilegios de columnas necesarios y sapo_app no adquiere UPDATE/DELETE ni membresía del rol, ni EXECUTE directo. El script [GRANTS_SAPO_APP_INCIDENTE_SPRINT4.sql](../database/security/GRANTS_SAPO_APP_INCIDENTE_SPRINT4.sql) contiene precondiciones y verificación transaccional. No se modifica la función de vínculos ni se aplica el script a la instalación local hasta la revisión del responsable.

### 34.2. Incremento técnico y resultados observados

Se implementaron GET /api/incidencias/catalogos y POST /api/incidencias con los permisos existentes incident:read y incident:create y validación del contrato. Estado REGISTRADO elegido por el trigger, consultas parametrizadas. Se añadieron seis pruebas unitarias: **22/22** aprobadas, sin fallos. La suite HTTP aislada existente de PERSONA se repitió sobre el nuevo backend: **25/25** comprobaciones correctas.

En [prueba aislada reproducible de INCIDENTE](../tests/integration/incident_http_isolated.cjs), PostgreSQL 18.7 con clúster creado desde cero, cuentas demo efímeras y backend Node.js 24.24.0, se obtuvieron **40/40 comprobaciones superadas**. Se instalaron los scripts versionados de autenticación, PERSONA e INCIDENTE con sus guardas originales, sin usar ningún dato del responsable. Resumen:

| Grupo | Evidencia |
|---|---|
| Preparación y guardas | Esquema, AUTH, cuentas y PERSONA; concesión INCIDENTE; negativa fuera de sapo_db y al repetir la instalación |
| Autenticación | Health 200, login ADMINISTRADOR/AGENTE 200, catálogo y alta sin token 401 |
| Catálogos | Dos perfiles, solo activos, campos id/nombre |
| Alta y persistencia | ADMINISTRADOR sin ubicación y AGENTE con ubicación, HTTP 201, IDs distintos, REGISTRADO elegido por servidor y persistencia corroborada por consulta independiente |
| Validación | 12 rechazos HTTP 400: estado impuesto, campo interno, datos ausentes, fechas/ID inválidos y referencias inexistentes/inactivas; recuento final sin filas adicionales |
| Seguridad SQL | Sin UPDATE/DELETE en seis tablas; sin membresía, ejecución directa del trigger ni estado impuesto por SQL; UPDATE de catálogo rechazado y conflicto de bloqueo NOWAIT 55P03; rollback del ensayo de bloqueo |
| Regresión de PERSONA con nueva concesión | Alta 201, lectura 200 y duplicado 409 |

**Límite:** el backend de SAPO-012 queda implementado y acreditado únicamente en el entorno independiente. Falta revisar la concesión con el responsable y probar en sapo_db de desarrollo; S08 no está implementada, no se cierran historias. SAPO-013 necesita diseño específico de su validador de vínculos; no se ha aplicado el candidato en la base activa. Tampoco se implementaron SAPO-014/016 ni se resolvió SAPO-005. La dedicación efectiva del responsable no se ha declarado para el 01/01; no se suman horas asistidas.


## 35. SAPO-012 — concesión y alta validada en Windows (01/01/2027)

**Referencia ensayada:** commit `62f2fff22a443795b154c2e82d8d92ebdfd07687`. El responsable autorizó expresamente la copia de seguridad, concesión y prueba con un único registro ficticio. Se sincronizó `main` mediante fast-forward, con árbol limpio, y se superaron **22/22 pruebas unitarias** en Node.js sobre Windows, sin fallos ni omisiones.

### 35.1. Copia de seguridad y concesión

La conexión CLI como postgres no se completó inicialmente por autenticación; no hubo modificaciones. Se utilizó la conexión guardada de pgAdmin 4 a `sapo_db/postgres@PostgreSQL 18 (localhost:5432)`, sin recuperar ni registrar contraseñas. Se realizó una copia **Custom** fuera del repositorio, en la carpeta local SAPO_BACKUPS: `sapo_db_pre_incidente_20270101_1741_pgadmin.backup` (183.875 bytes). pgAdmin notificó proceso completado y `pg_restore -l` confirmó un índice legible con 326 entradas, incluida la tabla INCIDENTE. SHA-256: `758a81a992817493417e74bdb83d054b379a16f0ee837d476658dab41dbe54be`. No se realizó una restauración de esta copia; no se atribuye esa validación.

El responsable ejecutó en Query Tool el archivo versionado `database/security/GRANTS_SAPO_APP_INCIDENTE_SPRINT4.sql` (blob `6bc36f0e31363607a4daf4dd63912452c41ebff0`) conectado explícitamente a `sapo_db` como postgres. Se verificó el estado posterior mediante una conexión independiente de solo lectura como `sapo_app`: PostgreSQL 18.7, propietario de `fn_validar_alta_incidente` igual a `sapo_incident_validator`, SECURITY DEFINER activo, search_path fijo `pg_catalog, pg_temp`, rol sin login ni superusuario, sin membresía o ejecución directa para sapo_app. Se confirmó ausencia de UPDATE en PERSONA, ORGANIZACION e INCIDENTE y de DELETE en INCIDENTE; INSERT de título permitido, INSERT del estado inicial denegado. Antes de probar el alta había cero incidencias y el registro ficticio no existía. No se accedió a las bases históricas ni se modificaron credenciales.

### 35.2. Validación HTTP/SQL local

**17/17 comprobaciones superadas** mediante autenticación real con cuentas ficticias e introducción local de contraseñas, sin registrar secretos ni tokens:

| Comprobación | Resultado observado |
|---|---|
| Health PostgreSQL | 200, conectado |
| Login ADMINISTRADOR / AGENTE | 200 / 200 |
| Catálogos sin token | 401 |
| Catálogos ADMINISTRADOR / AGENTE | 200 / 200; campos ID y nombre |
| Alta sin token | 401 |
| Estado impuesto, campos ausentes y fecha inválida | 3 × 400 |
| Referencia inexistente de organización, tipo y ubicación | 3 × 400 |
| Recuento tras rechazos | 0 filas nuevas |
| Alta ficticia ADMINISTRADOR sin ubicación | 201, ID 6, REGISTRADO |
| Persistencia SQL independiente como sapo_app y recuento final | Misma incidencia, exactamente una nueva fila |
| Regresión de PERSONA | 200, registro ficticio previo consultable |

Se conserva una incidencia inequívocamente ficticia `DEMO-SAPO-INC-LOCAL-01` (ID 6) para demostrar el circuito. La recuperación independiente comprobó REGISTRADO y ubicación nula. La prueba local con ubicación activa y alta como AGENTE no se repitió para limitar las altas locales; ambos casos están acreditados en aislamiento (sección 34). No se implementó todavía S08 ni asociación, consulta/listado o ficha integrada. Se verifican los criterios técnicos del backend SAPO-012 y queda pendiente su revisión formal y la demostración funcional de interfaz. SAPO-005 continúa sin denegación HTTP diferenciada, SAPO-013/014/016 pendientes. No se cerraron issues ni se modificó el tablero. No se contabiliza tiempo asistido como dedicación del responsable; siguen confirmadas 9 h al 31/12.


## 36. Circuito integrado de incidencias (01/01/2027)

Con 13 h efectivas confirmadas por el responsable (6+3+4), se continuó el incremento sin imputar dedicación asistida. Se preparó el [diseño](INCIDENT_LINK_QUERY_DESIGN_SPRINT4.md) antes de escribir los componentes de SAPO-013, 014, 016 y la interfaz mínima. El preensayo del apartado 34 había reproducido 42501 en el bloqueo PERSONA de vínculos; ahora se conserva ese bloqueo en un validador SECURITY DEFINER aislado, propietario sin login/roles administrativos y privilegios por columna. La función independiente de archivo solo permite marcar un vínculo activo como archivado y actualizar su fecha; se preservan identidad y registro histórico, sin UPDATE/DELETE directo a sapo_app. La [concesión de vinculación](../database/security/GRANTS_SAPO_APP_VINCULACION_SPRINT4.sql) se aplicó exclusivamente en clúster descartable, pendiente autorización y validación en Windows.

Se implementaron listado (máx. 100, búsqueda ID), ficha integrada y rutas de asociación/archivo. Interfaz mínima funcional con login, listado/alta/ficha de PERSONA, listado/alta/ficha de INCIDENCIA, asociación y archivo. El navegador usa API y token Bearer solo en memoria, CSP mismo origen y no almacena credenciales. No presenta funciones no implementadas (transición, avisos, auditoría, organización, reportes, estadística).

### Evidencia

- 25/25 unitarias (tres nuevas de contrato de vinculación), regresión PERSONA 25/25 y alta de incidencias 40/40.
- 56/56 comprobaciones de [integración completa](../tests/integration/integrated_http_isolated.cjs) sobre PostgreSQL 18.7 real y backend Node.js, clúster limpio, secretos efímeros. Incluye autorización de rutas por perfil, 401 sin token, lista/ID/ficha vacía, alta de dos personas y dos incidencias, vínculo múltiple, distintos tipos, duplicado 409, referencias/persona inactiva/incidencia inactiva o terminal rechazadas, 404 por consulta inexistente, archivo con identidad conservada, vínculo nuevo tras archivo y revisión de privilegios SQL sin UPDATE/DELETE directos. Los intentos de tomar FOR UPDATE NOWAIT en PERSONA e INCIDENTE desde una segunda conexión obtuvieron 55P03; los bloqueos del trigger se conservan.
- Se incluyen seis comprobaciones de navegador real Chromium en el entorno aislado: login/panel; alta/ficha PERSONA; alta INCIDENCIA y lista de vínculos vacía; asociación visible; archivo reflejado en la ficha; cierre de sesión sin errores JavaScript. No se utilizó ningún dato de la instalación Windows. Dos comprobaciones adicionales de la suite verifican que Express sirve HTML y JavaScript en mismo origen con CSP.
- La primera ejecución de navegador falló al lanzar el binario Chromium del entorno (no disponible); se repitió con binario de ensayo instalado fuera del repositorio y completó 56/56. No se modificaron las dependencias de producción.

SAPO-013/014/016 y el circuito visual disponen de evidencia tecnológica independiente, pendientes de validación local y revisión formal. SAPO-005 no se acredita: ADMINISTRADOR/AGENTE comparten los permisos de las operaciones implementadas; no se fabrica una ruta administrativa fuera de alcance. No se cerraron issues ni se modificó el tablero. Las funciones de otros módulos se mantienen fuera del incremento validado.

## 37. Revisión de coherencia y regresión del repositorio (01/01/2027)

Se revisó el árbol de main sobre el commit `4db17938cc599261952b9a462bd71635a47cadad`: 110 archivos versionados, incluidos 37 documentos Markdown. La revisión contrastó el estado de implementación con la planificación, los registros técnicos, los contratos de las API y las 32 historias oficiales del Product Backlog. Siete historias constan cerradas y las ocho del Sprint 4 continúan abiertas. Las tareas técnicas y las issues duplicadas archivadas quedan excluidas de ese recuento.

### Resultado de las pruebas en entorno aislado

| Batería | Resultado |
|---|---:|
| Backend: instalación limpia desde package-lock y pruebas unitarias | 25/25 |
| PERSONA: preparación, HTTP, persistencia y privilegios | 25/25 |
| Alta de INCIDENCIA: catálogo, HTTP, SQL y regresión | 40/40 |
| Consulta, ficha, vinculación, archivo lógico e interfaz en Chromium | 56/56 (6 de navegador) |
| Esquema SQL canónico y batería estructural/funcional | Correcto, ROLLBACK |
| Diagnósticos de esquema y copia restaurada | Correctos en base temporal |
| Carga de catálogos, dos ejecuciones en la base vacía, diagnóstico | 10/10 |
| Migración JSONB positiva, conservación exacta y protecciones | Correcta |
| Rechazo de JSON anidado y resultados de ejecución no nulos, sin cambios parciales | Ambos casos correctos |

La regresión se efectuó en clústeres PostgreSQL 18.7 nuevos y separados de la base de desarrollo del responsable. Las dependencias auxiliares de ensayo se instalaron fuera del repositorio. La primera repetición de navegador no pudo iniciarse porque el ejecutable Chromium del entorno no estaba disponible; se recuperó la capacidad de prueba mediante un binario temporal y la batería completa pasó. No se modificaron las dependencias de producción ni se ejecutaron scripts sobre la base local. Las 25 pruebas unitarias se habían comprobado también en Windows.

### Revisión documental y límites pendientes

La documentación de entrada y arquitectura se actualizó para reflejar el incremento real, conservando las fechas y los registros históricos. Se corrigieron cuatro referencias a materiales privados fuera del repositorio y cinco anclas de navegación, así como la correspondencia de las issues de Sprint 5 con los identificadores SAPO. La comprobación de enlaces relativos y anclas no detectó destinos rotos después de la corrección. La inspección del árbol versionado no identificó archivos de credenciales, backups, guiones de vídeo ni coincidencias con los patrones de claves privadas y tokens examinados; esta comprobación no equivale a una auditoría exhaustiva de todo el historial Git.

Se detectaron dos mejoras menores de validación: el validador de PERSONA admite caracteres nulos dentro de texto y una solicitud JSON que supera el límite de 10 KB recibe un 500 genérico. Se trata de casos de entrada inválida que conviene tratar como errores de cliente; no afectan a las pruebas positivas del circuito ni implican exposición de datos. Queda pendiente su corrección y regresión específica. La automatización de GitHub Actions cubre actualmente el esquema y las migraciones, no toda la batería HTTP/SQL del backend; las pruebas funcionales se conservan como scripts reproducibles.

La revisión no sustituye la aplicación de la concesión de vinculación ni la validación integral sobre sapo_db en Windows. El respaldo previo se creó y su índice se verificó; el equipo se desconectó antes de aplicar el script. Se mantiene SAPO-005 abierta hasta demostrar una denegación real diferenciada por perfil. La dedicación declarada a 01/01 asciende a 18 horas; esta revisión no añade tiempo sin nueva declaración.

## 38. Corrección de validación de entradas y regresión (01/01/2027)

Tras reproducir las dos incidencias del apartado anterior, se incorporó la comprobación de caracteres nulos en los campos de texto de PERSONA, el identificador de consulta por DNI y el identificador de login. El límite global de 10 KB del cuerpo JSON se conserva; cuando se supera se devuelve HTTP 413 con un mensaje controlado, en lugar de 500. Los errores JSON de sintaxis mantienen HTTP 400. La corrección no altera el esquema, las concesiones, la matriz de permisos ni los contratos de las operaciones válidas.

Las pruebas adicionales verifican el rechazo de los caracteres nulos antes de realizar consultas en la base y el tratamiento del tamaño del cuerpo. El ensayo se realizó sobre la copia aislada del repositorio y clústeres PostgreSQL nuevos. Resultado: **29/29** comprobaciones de la batería del backend (incluidas las nuevas comprobaciones HTTP de entrada), **27/27** de integración PERSONA (dos casos adicionales de rechazo de caracteres nulos, sin filas añadidas), **40/40** de alta de INCIDENCIA y **56/56** del circuito integrado, incluidas las seis comprobaciones en Chromium. El código local del ordenador del responsable no se modificó; la última batería acreditada directamente en Windows sigue siendo 25/25. Se mantienen pendientes la concesión de vinculación, su validación integral en Windows y SAPO-005.

No se incluyeron nuevas funcionalidades del Product Backlog en esta corrección ni se imputó dedicación adicional.

## 39. Instalación y validación local del circuito (01/01/2027)

### Respaldo y concesión en la base activa

Se comprobó la copia previa `sapo_db_pre_vinculacion_20270101_1811_pgadmin.backup` generada con pgAdmin en formato Custom (189.785 bytes, 352 entradas mediante pg_restore -l, incluida VINCULACION_PERSONA_INCIDENTE). El SHA-256 es `E7ED716FB75C93C4D31969AF17F2DA1EBAF976836E82A75F67268E5EC436DCDA`. La lectura del índice no constituye una restauración de prueba. Tras la reconexión del equipo se ejecutó la concesión `database/security/GRANTS_SAPO_APP_VINCULACION_SPRINT4.sql` en sapo_db como postgres. No se modificaron las bases históricas, el modelo relacional ni los datos mediante ese script.

Consulta independiente mediante el pool Node.js de sapo_app:
- Base y rol efectivos: sapo_db / sapo_app.
- Propietario de fn_archivar_vinculacion y fn_validar_vinculacion_persona_incidente: sapo_link_validator, sin login ni privilegios administrativos y sin membresía de sapo_app.
- Ambas funciones SECURITY DEFINER con search_path fijo pg_catalog, pg_temp. EXECUTE de la función de archivo concedido a sapo_app; ejecución directa del trigger de validación denegada.
- Ausencia de UPDATE y DELETE directos sobre PERSONA, INCIDENTE y VINCULACION_PERSONA_INCIDENTE.

### Comprobaciones locales (commit bb9048d)

Se utilizaron la incidencia ficticia DEMO-SAPO-INC-LOCAL-01 (ID 6, REGISTRADO) y la persona DEMO-SAPO-LOCAL-01 (ID 3). La primera ejecución del script temporal se detuvo por una variable reservada de PowerShell tras autenticar ambos perfiles. Se verificó que no existía ningún vínculo antes de repetir la prueba con la variable corregida.

| Bloque | Comprobaciones superadas |
|---|---:|
| Base y fixtures, conexión y autenticación de ambos perfiles | 4 |
| Listado y detalle sin identidad | 2 |
| Persona, listado exacto por ID con ambos perfiles, búsqueda vacía, ID inválido, incidencia inexistente y ficha inicial vacía | 7 |
| Vinculación: sin sesión, tipo/campo inválido, referencias inexistentes, alta TESTIGO por AGENTE (201), duplicado por ADMINISTRADOR (409) | 7 |
| Ficha integrada por ambos perfiles y archivo inexistente (404) | 3 |
| SQL independiente: un único vínculo TESTIGO activo; interfaz HTML servida por Express | 2 |
| **Total** | **25/25** |

La asociación ficticia ID 3 quedó activa, sin duplicados. El archivo lógico positivo, la retención del histórico y la nueva asociación tras archivo se comprobaron en las pruebas aisladas del apartado 36; el vínculo de demostración no se archivó.

### Sincronización de la revisión y comprobación visual

Se realizó un avance rápido de main desde bb9048d hasta 11f3bb8972ae533b653af3c604b0c34e0e227940 con árbol limpio y se repitió `npm.cmd test`: 29/29 pruebas aprobadas, cero fallos. El backend final sirvió la interfaz en http://localhost:3000. En Chrome local se inició sesión con ADMINISTRADOR, se consultó la incidencia ID 6 y su vínculo TESTIGO, se abrió la ficha de la persona ID 3 y se retornó a la incidencia. La navegación recuperó los datos ficticios persistidos. No se crearon nuevas filas durante la comprobación visual ni se registraron credenciales/tokens.

Los resultados concretan la validación local de SAPO-013, 014 y 016 y complementan las pruebas de SAPO-004, 006, 007 y 012. La matriz/middleware de permisos se comprobó, pero falta demostrar una denegación HTTP real diferenciada para completar SAPO-005. La revisión formal del cierre y la actualización de las historias se mantienen separadas de esta evidencia técnica. Se conservan 18 horas declaradas a 01/01; no se deduce tiempo adicional de las pruebas.

## 40. Revisión interna de criterios y división de historia (01/01/2027)

Tras revisar las evidencias locales y aisladas, se acordó el cierre interno de las siete historias completas #4, #6, #7, #12, #13, #14 y #16. Los casos de archivo lógico positivo y múltiples vinculaciones constan en la prueba aislada; la prueba local conserva el único vínculo ficticio para demostración. SAPO-005 (#5) se dividió en la matriz y middleware de permisos ya acreditados (parte cerrada) y SAPO-033 ([#57](https://github.com/Zanguango/SAPO/issues/57)), que mantiene la denegación HTTP de AGENTE ante una operación exclusiva de ADMINISTRADOR, sin efectos no autorizados. No se alteró el alcance del incremento. La operación real será vinculada a SAPO-017 sin crear endpoints artificiales.

El nuevo recuento de historias oficiales es 33 totales y 15 cerradas (45,5 % por recuento simple); antes del cierre eran 32 y 7 cerradas. Las tareas técnicas y duplicados no forman parte del recuento. No se actualizan los campos del tablero ni se presume la aceptación docente. El responsable autorizó el cierre interno. No se adicionan horas sin declaración. Véase [informe de cierre técnico](SPRINT_4_CLOSURE_REPORT.md).
