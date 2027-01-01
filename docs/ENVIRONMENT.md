# Entorno de desarrollo — S.A.P.O.

> **Estado a 01/01/2027:** la base de desarrollo es `sapo_db`, correspondiente a la copia JSONB adoptada el 20/12/2026 (25 tablas y 191 columnas). El backend Node.js/Express incorpora autenticación y operaciones de personas e incidencias. La interfaz mínima y el circuito completo se verificaron en un clúster aislado con Chromium; se verificó también la concesión de vinculación en sapo_db, el circuito HTTP/SQL (25/25) y la consulta de la ficha integrada desde Chrome en Windows. Los apartados históricos conservan las comprobaciones realizadas en cada fecha.

## 1. Inventario del entorno (estado a 01/01/2027)

| Componente | Tecnología | Estado comprobado |
|---|---|---|
| Sistema de trabajo | Windows 11 | Entorno local utilizado para el proyecto. |
| Base de datos | PostgreSQL 18.7 | Versión confirmada por la consulta SELECT version() ejecutada desde pgAdmin 4. |
| Administración de BD | pgAdmin 4 | Versión 9.19 confirmada en Help → About; conexión activa a sapo_db. |
| Base local | `sapo_db`, esquema `public` | Base normalizada adoptada el 20/12: 25 tablas y 191 columnas; las bases pre-JSONB e histórica se conservan separadas. El inventario previo a la normalización consta en el apartado 3. |
| Backend | JavaScript, Node.js, Express y node-postgres | Node.js v26.14.0 (LTS, línea Lithium), npm 11.21.3, Express 5.3.0, dotenv 18.0.10 y pg 8.23.1. API HTTP operativa con `GET /api/health` y comprobación de conexión PostgreSQL en `GET /api/health/database`; pool configurado mediante `.env` y rol `sapo_app`. Autenticación, alta/consulta PERSONA e INCIDENCIA, vinculación y archivo lógico implementados. Concesión local de vinculación verificada; 29/29 pruebas del backend tras sincronizar la versión final. |
| Frontend | HTML, CSS y JavaScript | Interfaz de mismo origen servida por Express, validada en Chromium sobre base aislada. |
| Control de versiones | Git y GitHub | Git 2.56.1.windows.2 instalado y reconocido desde PowerShell 5.1 el 02/12/2026. Repositorio público disponible en GitHub. |
| Seguimiento | GitHub Projects | Tablero público; Sprint 4 asignado y fechas de las iteraciones configuradas. |

Las comprobaciones iniciales de comandos del 26/11/2026 se recogen en el apartado 4; la verificación posterior de Node.js, npm y Git se añade en el apartado 4.1. Que `psql` no se reconozca en CMD en la comprobación inicial no implica que el servidor PostgreSQL no funcione: la conexión con `sapo_db` está confirmada desde pgAdmin 4. La línea base de decisiones y alcance del proyecto se mantiene en [docs/PROJECT_BASELINE.md](PROJECT_BASELINE.md).

## 2. Requisitos previos para el desarrollo

El desarrollo y la ejecución del prototipo requieren:
- PostgreSQL y la base sapo_db.
- pgAdmin o un cliente PostgreSQL equivalente.
- Node.js y npm para instalar dependencias y ejecutar la API.
- Git para trabajar con el repositorio.
- Un navegador web moderno para probar la interfaz.

Antes de iniciar el desarrollo del backend, las herramientas necesarias deberán estar instaladas o accesibles desde CMD o PowerShell. Las comprobaciones iniciales del 26/11/2026 mostraron que `node`, `npm`, `git` y `psql` no estaban disponibles como comandos. El 02/12/2026 se instalaron y verificaron Node.js, npm y Git, según el apartado 4.1; la disponibilidad de `psql` sigue sin actualizarse y no bloquea la conexión prevista mediante el paquete `pg` del backend:

```powershell
node --version
npm --version
git --version
psql --version
```

Para confirmar los detalles de PostgreSQL desde la propia base:

```sql
SELECT version();
SELECT current_database(), current_schema();
```

## 3. Comprobación histórica de la base de datos — 26/11/2026 (antes de la migración)

La consulta de verificación ejecutada en pgAdmin 4 sobre la instancia histórica `sapo_db` el 26/11/2026 devolvió los siguientes resultados:

| Indicador | Resultado |
|---|---:|
| Base de datos | sapo_db |
| Esquema | public |
| Versión | PostgreSQL 18.7, 64 bits |
| Tablas | 24 |
| Claves foráneas | 31 |
| Organizaciones | 1 |
| Tipos de incidente | 7 |
| Estados de incidente | 4 |
| Transiciones de estado | 5 |
| Personas | 0 |
| Incidentes | 0 |

Los recuentos de tablas y claves foráneas son una comprobación de la instancia en ejecución; no equivalen a una inspección individual de cada columna, índice, restricción, función y trigger.

La organización y los siete tipos de incidente ya existían en la instancia histórica. El esquema canónico incluye los registros iniciales de `PERFIL`, `ESTADO_INCIDENTE` y `TRANSICION_ESTADO_INCIDENTE`, pero no incorpora registros de `ORGANIZACION` ni `TIPO_INCIDENTE`. La revisión del Query History disponible y de los scripts del repositorio no permitió recuperar el procedimiento histórico de alta. El 14/12/2026 se incorporó una reproducción equivalente e idempotente, validada en copias aisladas; los resultados se documentan en `docs/SEEDS_CATALOGOS_VALIDATION.md` y en la [tarea técnica #51](https://github.com/Zanguango/SAPO/issues/51). La comparación de compatibilidad y la migración incremental posterior se documentan en `docs/MIGRACION_CONTROLADA_SAPO_DB.md`.

### Estado posterior a la migración y activación de la base de desarrollo — 28/11/2026

El ensayo de migración incremental se realizó sobre la copia restaurada `sapo_db_migracion_prueba`. Tras superar la batería de pruebas y las comprobaciones posteriores, la copia se renombró como `sapo_db` y se habilitaron las conexiones. La instancia histórica se renombró como `sapo_db_original_20261128` y quedó con las conexiones deshabilitadas.

La verificación ejecutada desde pgAdmin 4, conectada a la nueva `sapo_db`, devolvió:

| Indicador | Resultado |
|---|---:|
| Tablas | 24 |
| Columnas | 187 |
| Claves foráneas | 31 |
| Índices de catálogo | 71 |
| Restricciones CHECK | 50 |
| Triggers no internos | 48 |
| Funciones propias `fn_*` | 37 |
| ORGANIZACION | 1 |
| TIPO_INCIDENTE | 7 |
| PERFIL | 3 |
| ESTADO_INCIDENTE | 4 |
| TRANSICION_ESTADO_INCIDENTE | 5 |

Los recuentos coinciden con los resultados obtenidos en la copia migrada antes de su cambio de nombre. La comprobación de los cinco catálogos no equivale a una comparación individual de todas las filas de negocio. También se verificó en el Explorador de Windows el archivo `sapo_db_post_migracion_20261128.backup`, de 168 KB, modificado el 28/11/2026 a las 18:58, dentro de `…\\VIU\\2026-2027\\47GIIN\\SAPO_BACKUPS`. La parte inicial de la ruta no aparece en la captura.

## 4. Disponibilidad de herramientas de línea de comandos — 26/11/2026

La información de Help → About de pgAdmin registra la versión 9.19 (Desktop), Python 3.13.14 y Electron 45.2.3. Estos datos completan el inventario del entorno de administración.

Las comprobaciones individuales en CMD mostraron que `node`, `npm` y `git` no se reconocían como comandos; también se comprobó que `psql --version` no estaba disponible. Las capturas correspondientes se conservan como evidencia. Esto puede significar que las herramientas no están instaladas o que sus directorios no están configurados en PATH. Antes del desarrollo del backend habrá que instalar Node.js y Git o corregir PATH; para usar `psql`, habrá que instalar las herramientas cliente o añadir su carpeta `bin` al PATH.

### 4.1. Verificación posterior de Node.js, npm y Git — 02/12/2026

Tras la instalación de las herramientas, se verificó su disponibilidad desde terminales nuevas:

| Comando | Resultado | Terminal |
|---|---|---|
| `node --version` | `v26.14.0` | CMD |
| `npm --version` | `11.21.3` | CMD |
| `git --version` | `git version 2.56.1.windows.2` | Windows PowerShell 5.1 |

Node.js 26.14.0 pertenece a la línea **26.x Lithium**, clasificada como LTS por el proyecto oficial de Node.js. Las tres herramientas se reconocieron correctamente al ejecutar sus comandos de versión. Las capturas de la comprobación se conservaron en el registro de trabajo de la conversación; no contienen rutas de instalación verificadas mediante `where.exe`.

**Resultado para SAPO-002:** T1 — preparación y comprobación de Node.js LTS, npm y Git — completada el 02/12/2026. No implica que el backend, Express, la conexión PostgreSQL ni los CRUD estén implementados.

Fuentes de versión y estado LTS: [Node.js v26.14.0](https://nodejs.org/en/download/archive/v26.14.0) · [Calendario oficial de versiones](https://nodejs.org/en/about/previous-releases).

### 4.2. Inicialización de la API y prueba del endpoint de estado — 02/12/2026

Se inicializó el proyecto Node.js en `backend/` mediante npm y se incorporó Express como dependencia. La instalación añadió 65 paquetes, auditó 66 y no informó vulnerabilidades en esa ejecución. El manifiesto declara Express `^5.3.0`.

La aplicación se organizó de acuerdo con la arquitectura por capas:

- `backend/src/index.js`: punto de entrada y arranque del servidor HTTP.
- `backend/src/app.js`: configuración de Express, middleware JSON y tratamiento de rutas no encontradas.
- `backend/src/routes/health.routes.js`: definición de la ruta GET de estado.
- `backend/src/controllers/health.controller.js`: respuesta del endpoint de estado.

Se configuraron los scripts npm `dev` (`node --watch src/index.js`) y `start` (`node src/index.js`). La ejecución local mediante `npm run dev` inició el servidor en el puerto 3000. La petición manual `GET http://localhost:3000/api/health` devolvió una respuesta JSON con `status: "ok"`, `service: "sapo-api"` y marca temporal ISO 8601; la comprobación se realizó desde el navegador el 02/12/2026.

**Resultado para SAPO-002:** T2 — inicialización del proyecto, incorporación de Express, configuración de scripts y estructura mínima — completada. La prueba final tras la limpieza de los archivos se repitió satisfactoriamente el 03/12/2026. El código y los manifiestos quedaron integrados en la rama `main` mediante el commit [1ffa215](https://github.com/Zanguango/SAPO/commit/1ffa215b1907e7b1bdd25319d8cc78082865a9d7).

**Límite de esta prueba:** el endpoint solo acredita que la API HTTP está operativa. No consulta PostgreSQL, no comprueba credenciales ni verifica el estado de la base `sapo_db`; esos trabajos permanecen en T4–T6.

### 4.3. Configuración de variables de entorno — 03/12/2026

Se incorporó `dotenv@18.0.10` como dependencia del backend. La versión queda fijada en el manifiesto mediante el rango `^18.0.10` y en `package-lock.json` mediante la resolución exacta a `18.0.10`, con registro de descarga en `registry.npmjs.org`.

Se creó el archivo local `backend/.env` a partir de `backend/.env.example`. La exclusión del archivo real se verificó con `git check-ignore -v .env`, que identificó la regla `.env` de `.gitignore`. El archivo local no se incorporó al commit ni se publicó en GitHub.

La lectura de la configuración se centralizó en `backend/src/config/env.js`. El módulo carga el archivo `.env` mediante una ruta explícita, valida que los puertos sean enteros dentro del rango permitido y expone un objeto de configuración inmutable con los parámetros HTTP y de base de datos. `backend/src/index.js` utiliza ahora el puerto leído desde ese módulo. El rol PostgreSQL `sapo_app` se creó y su contraseña se estableció mediante pgAdmin. La autenticación independiente se verificó el 04/12/2026 (apartado 4.4). La variable `DB_PASSWORD` se configuró posteriormente en el archivo local `.env`, y la conexión desde Node.js se verificó en los apartados 4.5 y 4.6.

Tras el cambio, se arrancó nuevamente la API en modo desarrollo y la petición `GET http://localhost:3000/api/health` devolvió `status: "ok"` el 03/12/2026. Esta comprobación verifica la carga de configuración y la disponibilidad HTTP; no acredita todavía una conexión PostgreSQL.

**Resultado para SAPO-002:** T3 — configuración externa, carga de variables y exclusión de `.env` del control de versiones — completada el 03/12/2026. Los cambios quedaron integrados en `main` mediante el commit [9ec60b4](https://github.com/Zanguango/SAPO/commit/9ec60b4d97b5ecd18cf4c43fbb79bb827f610707).

### 4.4. Rol de aplicación PostgreSQL y conexión independiente — 04/12/2026

El rol de inicio de sesión `sapo_app` se creó en PostgreSQL 18.7 para separar la conexión de la API de la cuenta administrativa `postgres`. La revisión de sus atributos confirmó:

| Atributo | Valor |
|---|---|
| `rolcanlogin` | `true` |
| `rolsuper` | `false` |
| `rolcreatedb` | `false` |
| `rolcreaterole` | `false` |
| `rolreplication` | `false` |
| `rolbypassrls` | `false` |
| `rolinherit` | `false` |

Se establecieron los privilegios explícitos `CONNECT` sobre la base `sapo_db` y `USAGE` sobre el esquema `public`. Las comprobaciones de privilegios efectivos devolvieron `CONNECT=true`, `CREATE DATABASE=false`, `USAGE SCHEMA=true` y `CREATE SCHEMA=false`. Los permisos generales que ya correspondían a `PUBLIC` no se retiraron. No se concedieron privilegios sobre tablas ni secuencias en esta fase.

La contraseña del rol se estableció localmente mediante las propiedades del rol en pgAdmin; no se registra en la documentación. El 04/12/2026 se registró una conexión independiente en pgAdmin con el servidor `S.A.P.O. - sapo_app`. La consulta de identificación devolvió `current_database() = sapo_db`, `current_user = sapo_app`, `current_schema() = public` y versión `18.7`.

**Resultado para SAPO-002:** T4 — creación del rol de aplicación, asignación de privilegios mínimos de conexión y uso del esquema, y verificación de autenticación independiente — completada el 04/12/2026.

**Límite de esta prueba:** esta sección documenta la creación del rol y su autenticación independiente desde pgAdmin. La integración del rol en el pool de Node.js y la consulta desde la API se completaron posteriormente en T5 (apartado 4.5).

### 4.5. Pool PostgreSQL e integración desde Node.js — 04/12/2026

Se incorporó `pg@8.23.1` al backend. El módulo `backend/src/config/database.js` configura un pool compartido con un máximo de cinco conexiones, tiempo de inactividad de 30.000 ms y tiempo máximo de establecimiento de conexión de 5.000 ms. Los parámetros se obtienen del módulo centralizado `backend/src/config/env.js`; la contraseña se carga exclusivamente desde el archivo local `.env`.

El servicio `backend/src/services/database.service.js` ejecuta mediante `pool.query()` una consulta de solo lectura que identifica `current_database()`, `current_user`, `current_schema()` y `current_setting('server_version')`. La prueba directa desde Node.js devolvió `sapo_db`, `sapo_app`, `public` y PostgreSQL `18.7`.

Se incorporó el endpoint técnico `GET /api/health/database`. En caso de conexión correcta devuelve HTTP 200 con un estado genérico de conexión, sin revelar el nombre de la base, el usuario, el esquema ni la versión. En caso de error devuelve HTTP 503 y un mensaje genérico. El registro de error se limita al código PostgreSQL; no se registran credenciales ni consultas.

La prueba del endpoint devolvió HTTP 200 y `{"status":"ok","service":"sapo-api","database":{"status":"connected"}}` el 04/12/2026.

**Resultado para SAPO-002:** T5 — configuración del pool, conexión con `sapo_db` mediante `sapo_app`, consulta de verificación y endpoint técnico — completada el 04/12/2026. Los cambios se integraron en `main` mediante el commit [c51c53a](https://github.com/Zanguango/SAPO/commit/c51c53a400832be5c9a592d0b277a40622130c0c).

**Límite de esta implementación:** la consulta verifica la conexión y la identidad de la sesión; no implementa CRUD, repositorios de entidades ni operaciones funcionales del dominio.

### 4.6. Pruebas de fallo, recuperación y cierre del pool — 04/12/2026

La pérdida de conexión se simuló estableciendo temporalmente `DB_PORT=65432` en la sesión de PowerShell y arrancando la API con esa configuración. El endpoint `GET /api/health/database` devolvió HTTP 503 y el proceso registró únicamente el código `ECONNREFUSED`. La respuesta no incluyó trazas, consultas SQL, credenciales ni configuración interna.

Para comprobar la recuperación, se eliminó la variable temporal `DB_PORT`, se reinició la API con los valores del archivo local `.env` y se repitió la petición. El endpoint volvió a devolver HTTP 200 con el estado genérico `connected`. Esta prueba acredita la recuperación tras restaurar la configuración y reiniciar la API; no se considera una prueba de reconexión automática dentro del mismo proceso.

El cierre ordenado se verificó arrancando el servidor directamente con `node src/index.js` y enviando `SIGINT` mediante `Ctrl+C`. La secuencia ejecutó `server.close()`, esperó a `pool.end()` y registró `Servidor HTTP y pool PostgreSQL cerrados correctamente.`.

**Resultado para SAPO-002:** T6 — simulación de pérdida de conexión, respuesta HTTP controlada, recuperación tras restaurar la configuración y reinicio, y cierre ordenado del pool — completada el 04/12/2026. Las pruebas corresponden al entorno local de desarrollo y no modificaron tablas ni datos.

## 5. Trabajo previo al Sprint 1

Antes de iniciar el Sprint 1 ya existían el modelo SQL y la instancia local histórica `sapo_db`; ese trabajo constituye la situación de partida y no se contabiliza como esfuerzo de Sprint 1. La fecha exacta de su preparación no se reconstruye retrospectivamente. El diseño está descrito en [docs/DATABASE_DESIGN.md](DATABASE_DESIGN.md), único documento de referencia del modelo. El SQL canónico actual se conserva en `database/schema/SAPO_SCHEMA.sql`; el script incremental está en `database/migrations/`. La base activa `sapo_db` procede de la copia restaurada y migrada, mientras que la instancia histórica se conserva como `sapo_db_original_20261128`. Las decisiones de alcance y continuidad están en [docs/PROJECT_BASELINE.md](PROJECT_BASELINE.md).

Durante el Sprint 1 se documentaron el circuito práctico, el estado de la instancia local y los criterios para preparar datos ficticios relacionados. El registro de esas actividades está en [docs/SPRINT_1_WORKLOG.md](SPRINT_1_WORKLOG.md).

## 6. Variables de entorno del backend

La plantilla `backend/.env.example` contiene los nombres de configuración utilizados por la API. El archivo local `backend/.env` se creó a partir de esa plantilla y está excluido del control de versiones mediante `.gitignore`. Los valores privados no se incorporan al repositorio; tampoco se versionan contraseñas, tokens ni otros secretos.

| Variable | Finalidad | Valor local previsto |
|---|---|---|
| `PORT` | Puerto HTTP de la API | `3000` |
| `DB_HOST` | Servidor PostgreSQL | `localhost` |
| `DB_PORT` | Puerto PostgreSQL | `5432` |
| `DB_NAME` | Base de datos | `sapo_db` |
| `DB_USER` | Cuenta de conexión de la API | `sapo_app` |
| `DB_PASSWORD` | Contraseña privada del rol | Configurada exclusivamente en el `.env` local; no versionada |

El módulo `backend/src/config/env.js` carga y valida los parámetros de configuración. El rol `sapo_app` se utiliza desde el pool PostgreSQL del backend. La contraseña permanece exclusivamente en el archivo local `.env`, que está excluido de Git; no debe copiarse al archivo de ejemplo, a documentos ni a commits.

## 7. Datos iniciales ficticios

Los scripts de datos iniciales se mantendrán separados del esquema. Las cargas respetarán las dependencias entre entidades y utilizarán exclusivamente datos ficticios. La base activa `sapo_db` contiene una organización, siete tipos de incidente, cuatro estados y cinco transiciones, verificados el 28/11/2026 después de la migración y del cambio de nombre. La carga `database/seeds/01_catalogos_base.sql` reproduce una organización y siete tipos de incidente con valores ficticios observados en `sapo_db`. La prueba del 14/12/2026 se realizó dos veces sobre una copia restaurada con datos y dos veces sobre una copia restaurada solo con estructura; en ambas se validaron diez comprobaciones de diez. El historial de pgAdmin no permitió recuperar el procedimiento histórico de alta. Los resultados y esta limitación están documentados en `docs/SEEDS_CATALOGOS_VALIDATION.md`.

La secuencia de preparación está documentada en database/seeds/README.md.

## 8. Arranque del backend

Desde la carpeta `backend/`, con Node.js y las dependencias instaladas:

- `npm.cmd run dev`: inicia la API en modo desarrollo mediante `node --watch src/index.js` (comando recomendado en PowerShell para evitar el bloqueo de `npm.ps1`).
- `npm.cmd start`: inicia la API mediante `node src/index.js` desde PowerShell.

Las rutas `GET /api/health` y `GET /api/health/database` se han verificado localmente. La segunda ejecuta una consulta PostgreSQL mediante el pool configurado y devuelve un estado genérico de conexión. Además, el backend incorpora autenticación Bearer y una API inicial de PERSONA (`GET` listado/búsqueda, `GET` detalle y `POST` alta) con validación y permisos en servidor. La persistencia de PERSONA y alta de INCIDENCIA se verificaron localmente el 01/01. El circuito de consulta, vinculación y ficha con interfaz web está implementado y verificado en aislamiento y en la base activa de Windows; la prueba positiva de archivo lógico se ejecutó en aislamiento.


## 9. Nota operativa de PowerShell: npm.ps1 y npm.cmd — 14/12/2026

Durante la preparación de la demostración del Sprint 2, PowerShell bloqueó la ejecución de `npm.ps1` debido a la política de ejecución de scripts del sistema. Node.js y npm estaban instalados; el bloqueo afectaba al wrapper PowerShell, no al runtime de Node.js ni al backend.

Para evitar cambiar la política de seguridad de Windows, se utilizó el ejecutable `npm.cmd` desde PowerShell. En el directorio `backend`, los comandos comprobados son:

```powershell
node --version
npm.cmd --version
git --version
npm.cmd run dev
```

Para probar la API desde una segunda ventana de PowerShell:

```powershell
curl.exe -i http://localhost:3000/api/health
curl.exe -i http://localhost:3000/api/health/database
```

Para simular una conexión PostgreSQL fallida en la ventana que ejecuta la API, detener primero el servidor con `Ctrl+C` y luego ejecutar:

```powershell
$env:DB_PORT = "65432"
npm.cmd run dev
```

Tras comprobar la respuesta HTTP 503 desde la segunda ventana, detener de nuevo el servidor y restaurar el entorno:

```powershell
Remove-Item Env:DB_PORT -ErrorAction SilentlyContinue
npm.cmd run dev
```

La petición posterior a `/api/health/database` debe volver a HTTP 200 si la configuración local es correcta. El cierre ordenado se comprueba con `Ctrl+C`.

En CMD, la sintaxis de variable temporal es distinta:

```cmd
set DB_PORT=65432
npm run dev
```

Para retirarla en CMD:

```cmd
set DB_PORT=
```

La utilización de `npm.cmd` en PowerShell evita modificar la política de ejecución de scripts del sistema. Los comandos de CMD y PowerShell se documentan por separado debido a sus diferencias de sintaxis.
