# Vinculación y consulta de incidencias — diseño Sprint 4

**Historias:** SAPO-013 (#13), SAPO-014 (#14), SAPO-016 (#16). Diseño 01/01/2027 antes de la implementación. Complementa [alta de incidencias](INCIDENT_API_DESIGN_SPRINT4.md), [flujo y campos S07–S09](UI_FLOWS_AND_FIELDS.md) y [autorización](AUTHORIZATION_DESIGN_SPRINT4.md). Datos exclusivamente ficticios.

## Contratos

| Método/ruta | Permiso | Resultado |
|---|---|---|
| GET /api/incidencias (opcional id exacto) | incident:read | 200 con count/items (máximo 100 incidencias activas): ID, título, fecha, tipo, estado |
| GET /api/incidencias/:id | incident:read | 200 item integrado con datos principales, nombres de organización/tipo/ubicación, estado, vínculos activos con nombre, apellidos, DNI ficticio, tipo, descripción e ID de vínculo; personas [] si no hay asociaciones |
| POST /api/incidencias/:id/personas | incident:associate | 201 vínculo (ID generado, persona, incidencia, tipo, descripción, activo) |
| PATCH /api/incidencias/:id/personas/:idVinculacion/archivar | incident:associate | 200 vínculo archivado lógicamente; no acepta campos ni reactiva vínculos |

IDs positivos BIGINT como cadenas o números enteros seguros en el cuerpo. El tipo se limita a los 12 códigos del esquema; descripción opcional texto. Se rechazan campos no permitidos, identidad/estado impuestos, datos inválidos. 400 por referencias inválidas, 409 duplicado activo, 404 por consulta de incidencia inexistente/inactiva, vínculo inexistente/inactivo o de otra incidencia. 401 sin identidad; 403 sin permiso. ADMINISTRADOR y AGENTE comparten estos permisos; no acredita SAPO-005.

La ficha integrada ejecuta una única consulta SQL parametrizada que obtiene incidente y sus vínculos/personas activas, evita leer otros campos personales y devuelve un array vacío cuando proceda. El listado se restringe a activos y no incorpora filtros avanzados. La política vigente del prototipo es por perfil, no se afirma un alcance por unidad/organización no implementado. Los estados de transición, avisos y auditoría transversal no forman parte de estas historias.

## Decisión de seguridad

El preensayo del 01/01 reprodujo 42501 al insertar un vínculo como sapo_app: el trigger canónico bloquea PERSONA e INCIDENTE con FOR UPDATE para preservar la integridad frente a cambios concurrentes. Se conserva la función y sus bloqueos; se adaptan referencias con public y search_path fijo pg_catalog, pg_temp, ejecutándose como rol dedicado NOLOGIN sin privilegios administrativos, SELECT y UPDATE(activo) estrictamente para las filas bloqueadas. No se concede UPDATE/DELETE a sapo_app en PERSONA o INCIDENTE.

El archivo administrativo separado instala ese rol y una función de archivo lógico con SQL estático y parámetros de incidencia/vínculo. Solo la función puede marcar activo=false y fecha_modificacion; sapo_app no obtiene UPDATE/DELETE directo sobre vínculos ni ejecución del trigger. La nueva función de archivo dispone de EXECUTE exclusivo para la aplicación y no permite modificar identidad o reactivar. La unicidad activa y las referencias se conservan; el archivo conserva fila, identidad y fechas. No se presenta como auditoría transversal SAPO-023.

La autorización para aplicar el script en sapo_db local se revisará separadamente después de probarlo en aislamiento. No afecta al rol del alta de INCIDENCIA ni a las bases históricas. Se probarán vínculos válidos, múltiples tipos/personas, duplicado, referencias inválidas/inactivas, terminales, archivo, nuevo vínculo tras archivo, persistencia, consultas vacías y agregadas, privilegios y bloqueo; regresión de alta y PERSONA.

## Interfaz mínima del circuito comprometido

Usar HTML/CSS/JavaScript nativos desde Express (mismo origen), sin dependencias de interfaz ni acceso SQL. Aplicar los flujos y wireframes existentes: login, navegación básica, listado/búsqueda/alta PERSONA, listado/alta/ficha INCIDENCIA y asociación/archivo lógico; mostrar los nombres de catálogos y vínculos y resultado vacío. El token Bearer solo en memoria de la página, cierre de sesión local, volver al login si una operación recibe 401. No exponer claves ni introducir datos reales. Elementos no implementados de S09, como avisos y cambios de estado, no se simulan.


## Resultado comprobado en aislamiento

25/25 pruebas unitarias; regresión de PERSONA 25/25, alta de INCIDENCIA 40/40, circuito integrado 56/56 (incluye seis comprobaciones en Chromium). El ensayo utiliza un clúster PostgreSQL 18.7 creado de cero, autenticación real con credenciales aleatorias efímeras y backend Express, no la base activa. Prueba reproducible [integrated_http_isolated.cjs](../tests/integration/integrated_http_isolated.cjs). Las dependencias auxiliares de ensayo se instalan fuera del repositorio: embedded-postgres 18.7.0-beta.19, playwright-core y Chromium. SAPO_TEST_PG_MODULE y, para la prueba en navegador, SAPO_TEST_BROWSER_MODULE/SAPO_TEST_CHROMIUM identifican esos componentes. No se cambiaron dependencias de producción. Véase [registro técnico 36](SPRINT_4_TECHNICAL_LOG.md#36-circuito-integrado-de-incidencias-01012027). No se declara instalada la concesión ni la interfaz verificada en Windows hasta la prueba local. SAPO-005 sigue abierto.

## Validación local en sapo_db — 01/01/2027

La concesión de vinculación se aplicó en sapo_db tras comprobar una copia de seguridad previa. El circuito bb9048d superó 25/25 comprobaciones locales HTTP/SQL e interfaz servida; se conservó un vínculo TESTIGO ficticio activo. La revisión final 11f3bb8 se sincronizó en Windows con 29/29 pruebas del backend. Chrome confirmó la consulta de la ficha integrada y la navegación a la persona vinculada. El archivo lógico positivo se verificó en aislamiento; no se archivó el vínculo de demostración. SAPO-005 continúa pendiente de una denegación real diferenciada por perfil.

Se verificó el rol sapo_link_validator sin login ni membresía a sapo_app; las funciones SECURITY DEFINER con search_path fijo y ausencia de UPDATE/DELETE general. La prueba local cubrió identidad, listado, búsqueda exacta y vacía, errores 400/404, ficha inicial vacía, referencias inválidas, vínculo TESTIGO 201 por AGENTE, duplicado 409, ficha integrada con ambos perfiles, archivo inexistente 404 y persistencia de un único vínculo. Véase [registro técnico, apartado 39](SPRINT_4_TECHNICAL_LOG.md#39-instalación-y-validación-local-del-circuito-01012027).

**Revisión de criterios:** SAPO-013, SAPO-014 y SAPO-016 cumplen los criterios acreditados y se cerraron internamente. La comprobación diferenciada por perfil queda registrada en SAPO-033 (#57), tras la división de SAPO-005.
