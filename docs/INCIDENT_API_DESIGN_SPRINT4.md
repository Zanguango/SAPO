# API de alta de incidencias — S.A.P.O. (Sprint 4)

**Historia:** SAPO-012 (#12). **Diseño:** 01/01/2027. Referencias: [S08](UI_FLOWS_AND_FIELDS.md#s08--formulario-de-registro-de-incidencia), [modelo de datos](DATABASE_DESIGN.md) y [autorización](AUTHORIZATION_DESIGN_SPRINT4.md). Prototipo académico, exclusivamente datos ficticios. El alcance de este diseño es el incremento backend de alta; no acredita aún interfaz S08, asociación, listado/detalle de incidencias ni cierre de historias.

## Contrato de la API

| Método y ruta | Permiso | Resultado |
|---|---|---|
| GET /api/incidencias/catalogos | incident:read | 200 con organizaciones, tipos y ubicaciones activas (ID como cadena y nombre) |
| POST /api/incidencias | incident:create | 201 con item, ID generado por PostgreSQL y estado inicial REGISTRADO |

Ambos permisos están en la matriz vigente para ADMINISTRADOR y AGENTE. Se requiere autenticación. No se altera la política de perfiles ni se considera demostrada SAPO-005.

Cuerpo JSON de POST: titulo (texto no vacío, máximo 200 caracteres), descripcion (texto no vacío), fecha_incidente (fecha/hora ISO 8601 con offset explícito o Z), id_organizacion e id_tipo_incidente (enteros positivos BIGINT, representables como cadena para evitar pérdida de precisión), id_ubicacion opcional (entero positivo o null). Se rechazan campos desconocidos, incluido id_estado_incidente, activo, ID y fechas técnicas. El identificador y el estado los determina la base de datos. El límite global del JSON es 10 KB. El repositorio utiliza parámetros SQL y devuelve exclusivamente campos funcionales del alta.

Los catálogos sirven como fuente de selección de S08; la API vuelve a comprobar referencias incluso si previamente se ofrecieron. Entrada inválida o referencia inexistente/inactiva: 400 controlado. Sin autenticación: 401. Sin permiso: 403. Incidencia interna: 500 genérico. No se devuelven trazas ni SQL. Si falta el estado REGISTRADO activo (invariante interna de configuración), se considera error interno, no dato inválido del cliente.

## Decisión de seguridad previa a la implementación

En un clúster aislado PostgreSQL 18.7 (commit 8398d29) se reprodujo SQLSTATE 42501 al insertar una incidencia como sapo_app con SELECT/INSERT mínimos: el trigger fn_validar_alta_incidente toma FOR SHARE en organización, tipo y ubicación. PostgreSQL exige adicionalmente privilegio UPDATE para bloqueos de filas. El mismo preensayo detectó 42501 en el trigger de vínculos al bloquear PERSONA; esa otra función queda fuera de esta historia.

No se concede UPDATE de catálogos o PERSONA a sapo_app ni se eliminan bloqueos. Se propone un rol dedicado sapo_incident_validator, NOLOGIN, sin membresías para la aplicación ni capacidades administrativas, propietario exclusivamente del trigger de alta. Sus privilegios de columna se limitan a los datos que la función consulta y UPDATE(activo) para los bloqueos; la función no ejecuta UPDATE alguno. Se fija search_path a pg_catalog, pg_temp y se califican las tablas public. Se retira EXECUTE de PUBLIC y se comprueba que sapo_app no tiene EXECUTE directo, CREATE en public, membresía del rol, ni UPDATE/DELETE en catálogos, PERSONA o INCIDENTE. El trigger existente sigue validando y bloqueando filas dentro de la transacción de inserción. El estado REGISTRADO se elige por código y actividad, nunca por ID fijo.

La concesión se instala mediante script administrativo transaccional separado del esquema canónico; solo se admite el nombre sapo_db, rol postgres, instalación controlada y tras revisión expresa. El script debe fallar ante precondiciones no satisfechas; no modifica registros. Las pruebas se ejecutan primero en una instancia desechable del mismo nombre, nunca en la base activa ni en las históricas. La adopción local queda pendiente de revisión.

## Pruebas de aceptación previstas

- Catálogos: solo referencias activas y campos permitidos, ambos perfiles.
- Alta válida con y sin ubicación: 201, ID generado, estado REGISTRADO persistido.
- Rechazo de estado impuesto, omisiones, tipos/fechas inválidos, referencias inexistentes/inactivas; ausencia de filas nuevas tras rechazos.
- Login/autenticación real del backend con rol sapo_app; verificar que no puede actualizar/borrar catálogos, PERSONA o INCIDENTE ni ejecutar directamente el validador privilegiado.
- Repetir las pruebas unitarias anteriores y la integración PERSONA para detectar regresión.
- La vinculación, su archivo lógico y la consulta de incidencias serán historias posteriores; no crear rutas artificiales para SAPO-005.


## Resultado de implementación (posterior al diseño)

En clúster independiente PostgreSQL 18.7: 22/22 unitarias, 25/25 comprobaciones de PERSONA y 40/40 de alta de INCIDENCIA (incluye preparación, HTTP, SQL y regresión). Prueba reproducible [incident_http_isolated.cjs](../tests/integration/incident_http_isolated.cjs), [registro técnico 34](SPRINT_4_TECHNICAL_LOG.md#34-sapo-012--diseño-alta-de-incidencias-y-permisos-01012027). El paquete auxiliar de pruebas `embedded-postgres@18.7.0-beta.19` se instaló en una carpeta temporal ajena al repositorio, sin modificar dependencias del backend. SAPO_TEST_PG_MODULE identifica esa carpeta al ejecutar la prueba. No se ha aplicado el script administrativo en Windows, no hay interfaz funcional ni evidencia de cierre formal.


**Validación local posterior, 01/01/2027:** previa copia de seguridad local Custom e índice comprobado, el responsable aplicó la concesión versionada en PostgreSQL 18.7. Se confirmó la configuración del rol validador y se superaron 17/17 comprobaciones HTTP/SQL locales, alta ficticia 201 sin ubicación, estado REGISTRADO y persistencia independiente. El caso con ubicación y el alta AGENTE están acreditados en ensayo aislado. [Registro técnico, apartado 35](SPRINT_4_TECHNICAL_LOG.md#35-sapo-012--concesión-y-alta-validada-en-windows-01012027). Se mantiene pendiente revisión formal y la interfaz S08; no se altera el contrato ni el alcance.

**Estado integrado posterior a la validación local:** S08 dispone de formulario funcional servido por Express, conectado a la API de catálogos y alta. El recorrido en Chromium sobre PostgreSQL 18.7 aislado incluye el alta y la ficha inicial. El diseño de consulta y vinculación está en [INCIDENT_LINK_QUERY_DESIGN_SPRINT4.md](INCIDENT_LINK_QUERY_DESIGN_SPRINT4.md). El circuito integrado se validó posteriormente en Windows con 25/25 comprobaciones locales, incluida una vinculación ficticia recuperada desde la ficha. La prueba local de alta SAPO-012 estaba acreditada en la batería 17/17.

**Tratamiento del límite global JSON:** las peticiones cuyo cuerpo excede 10 KB se rechazan con HTTP 413 y un mensaje genérico, manteniendo HTTP 400 para JSON mal formado. Esta corrección no cambia los datos aceptados en el alta.
