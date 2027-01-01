# Checklist de seguridad y privacidad — S.A.P.O.

## 1. Naturaleza y límites del prototipo

- [x] El proyecto se define como prototipo académico para un escenario simulado.
- [x] Se establece el uso exclusivo de datos ficticios.
- [x] Se excluyen conexiones con sistemas policiales, judiciales o administrativos reales.
- [x] Se documenta que no es un sistema de producción ni debe desplegarse como tal.

## 2. Identidad y acceso

- [x] El modelo global contempla tres perfiles base protegidos: `ADMINISTRADOR`, `SUPERVISOR` y `AGENTE`.
- [ ] Demostrar por HTTP al menos dos perfiles de prueba con permisos diferenciados. La matriz/middleware están implementados, pero falta una operación real que permita verificar la concesión a un perfil y la denegación al otro.
- [x] La autenticación Bearer está implementada en el backend.
- [x] Las rutas de negocio exigen autenticación y comprueban en servidor el permiso de operación.

**Perfiles de prueba implementados:** `ADMINISTRADOR` y `AGENTE`; `SUPERVISOR` se conserva en el modelo global. La matriz/middleware están implementados. Ambos perfiles comparten los permisos de PERSONA, INCIDENCIA y vinculación; falta demostrar por HTTP una operación real permitida a uno y denegada al otro para cerrar SAPO-005.
- [x] Almacenar contraseñas como hash scrypt; no se almacenan en texto plano.
- [x] Implementar y probar login, autenticación Bearer, expiración y revocación de sesión; evidencia técnica y pruebas registradas en `docs/SPRINT_4_TECHNICAL_LOG.md`.

## 3. Validación y persistencia

- [x] La arquitectura separa controladores, servicios y repositorios.
- [x] Las entradas deberán validarse en el servidor antes de ejecutar operaciones.
- [x] Las consultas a PostgreSQL deberán utilizar parámetros, no concatenación directa de entradas.
- [x] Validación de PERSONA comprobada por HTTP, incluidos alta válida, persistencia, duplicado, entrada inválida, consulta por ID/DNI y resultado vacío.
- [x] Probar referencias activas, restricciones de la vinculación, duplicados y persistencia en el circuito aislado (56/56 comprobaciones).
- [x] Reproducir la vinculación y ficha integrada en sapo_db: 25/25 comprobaciones locales, un vínculo ficticio activo, sin duplicados.
- [ ] Verificar las transacciones de los módulos pendientes.

## 4. Secretos y configuración

- [x] Se incorpora `.gitignore` para excluir archivos locales `.env` y secretos.
- [x] Se prepara `backend/.env.example` sin credenciales reales.
- [ ] Comprobar antes de cada publicación que no se hayan incluido contraseñas, tokens o secretos.
- [x] Crear el rol de inicio de sesión `sapo_app` con atributos administrativos desactivados, sin membresías heredadas; conceder `CONNECT` sobre `sapo_db` y `USAGE` sobre `public`, y verificar la autenticación independiente desde pgAdmin (T4, 04/12/2026).
- [x] Configurar y probar el backend Node.js para que utilice `sapo_app` y no el propietario de la base ni un superusuario (T5, 04/12/2026); la conexión por pool se verificó contra `sapo_db`.
- [ ] No conceder `TRUNCATE`, `ALTER`, `DROP` ni privilegios de administración del esquema al usuario de ejecución; separar las credenciales de migración de las credenciales de la aplicación.
- [x] En PERSONA, el script de privilegios mínimos verifica que `sapo_app` no tiene `DELETE` ni `UPDATE` sobre la tabla/columnas protegidas.
- [x] Verificación local de privilegios específicos para alta de INCIDENCIA; ausencia de UPDATE/DELETE general.
- [x] Ensayo aislado de concesión de vinculación, archivo lógico restringido, roles NOLOGIN, funciones acotadas y bloqueo de filas.
- [x] Aplicar y verificar la concesión de vinculación en sapo_db con copia previa comprobada; rol NOLOGIN, SECURITY DEFINER, search_path fijo y ausencia de UPDATE/DELETE directo.
- [ ] Revisar los privilegios de los módulos posteriores.

## 5. Auditoría mínima, errores y registros

- [x] El incremento práctico contempla auditoría mínima de las acciones relevantes de las operaciones implementadas.
- [x] Los eventos no deben incluir contraseñas, tokens, secretos ni datos sensibles innecesarios.
- [x] La arquitectura establece que los errores se tratarán en el backend.
- [ ] Evitar exponer trazas, consultas SQL, contraseñas o configuración interna en las respuestas de la API.
- [ ] Evitar registrar credenciales, tokens o datos de autenticación en logs.
- [x] En el endpoint técnico de estado PostgreSQL, limitar el registro de fallos al código de error y devolver HTTP 503 con mensaje genérico, sin consultas, trazas, credenciales ni configuración interna (T5–T6, 04/12/2026).
- [x] Probar por HTTP solicitudes inválidas y rutas de PERSONA sin token (401); falta demostrar denegación 403 diferenciada por perfil en una operación real.
- [ ] Verificar la creación de eventos de auditoría en las operaciones del prototipo.
- [ ] Si en una evolución se incorpora la consulta del histórico completo (SAPO-024, Futuro), comprobar la autorización de los perfiles permitidos en backend.

## 6. Datos ficticios y demostración

- [x] Los datos de prueba deberán ser inventados y no corresponder a personas reales.
- [x] Los scripts de carga se mantendrán separados del esquema.
- [x] Se documenta la necesidad de proporcionar registros de entidades vinculadas antes de ejecutar determinadas operaciones.
- [ ] Revisar los datos de demostración antes de grabar el vídeo o publicar capturas para evitar exposición accidental de datos no ficticios.

## 7. Copias y restauración

- [x] La asignatura exige contemplar y describir el mecanismo de backup.
- [x] La propuesta incluye una prueba de restauración de PostgreSQL en una instancia de prueba durante la fase de validación.
- [ ] Ejecutar y documentar una copia y restauración en una base aislada, verificando recuentos y relaciones.

## 8. Alcance de esta checklist

Las casillas marcadas reflejan controles implementados y evidencias concretas; las notas delimitan los casos todavía no cubiertos. La autorización HTTP diferenciada por perfil y la auditoría funcional siguen pendientes. La persistencia de personas, altas de incidencias y vinculación se verificó localmente; el archivo lógico positivo y su conservación histórica se probaron en aislamiento. El registro mínimo de acciones relevantes forma parte del incremento práctico; la consulta del histórico completo de auditoría (SAPO-024) queda fuera del 20 % y se conserva como evolución futura. La propuesta incluye una prueba de copia/restauración en una base aislada; no se requiere una solución empresarial de backup automatizado. La definición detallada de este alcance está en [docs/PROJECT_BASELINE.md](PROJECT_BASELINE.md).

La revisión del cierre del 01/01 dividió SAPO-005; la comprobación HTTP de una operación exclusiva de ADMINISTRADOR, denegada a AGENTE sin modificación de datos, continúa abierta en SAPO-033 (#57).
