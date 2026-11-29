# Entorno de desarrollo — S.A.P.O.

## 1. Inventario del entorno (comprobación del 26/11/2026)

| Componente | Tecnología | Estado comprobado |
|---|---|---|
| Sistema de trabajo | Windows 11 | Entorno local utilizado para el proyecto. |
| Base de datos | PostgreSQL 18.7 | Versión confirmada por la consulta SELECT version() ejecutada desde pgAdmin 4. |
| Administración de BD | pgAdmin 4 | Versión 9.19 confirmada en Help → About; conexión activa a sapo_db. |
| Base local | `sapo_db`, esquema `public` | Base activa procedente de la copia migrada. Verificación del 28/11: 24 tablas, 187 columnas, 31 FK, 71 índices, 50 CHECK, 48 triggers y 37 funciones `fn_*`; catálogos: 1 organización, 7 tipos de incidente, 3 perfiles, 4 estados y 5 transiciones. |
| Backend | JavaScript, Node.js y Express | Tecnología elegida. La API todavía no está implementada. En CMD, node y npm no se reconocieron como comandos el 26/11; instalación o PATH pendiente. |
| Frontend | HTML, CSS y JavaScript | Tecnología prevista; interfaz aún no implementada. |
| Control de versiones | Git y GitHub | Repositorio público disponible en GitHub. En CMD, git no se reconoció como comando el 26/11; instalación o PATH pendiente. |
| Seguimiento | GitHub Projects | Tablero del proyecto y Sprint 1 configurados. |

Los resultados de las comprobaciones individuales de comandos se detallan en el apartado 4. Que `psql` no se reconozca en CMD no implica que el servidor PostgreSQL no funcione: la conexión con `sapo_db` está confirmada desde pgAdmin 4. La línea base de decisiones y alcance del proyecto se mantiene en [docs/PROJECT_BASELINE.md](PROJECT_BASELINE.md).

## 2. Requisitos previos para el desarrollo

El desarrollo y la ejecución del prototipo requieren:
- PostgreSQL y la base sapo_db.
- pgAdmin o un cliente PostgreSQL equivalente.
- Node.js y npm para instalar dependencias y ejecutar la futura API.
- Git para trabajar con el repositorio.
- Un navegador web moderno para probar la interfaz.

Antes de iniciar el desarrollo del backend, las herramientas necesarias deberán estar instaladas o accesibles desde CMD o PowerShell. Las comprobaciones registradas el 26/11/2026 mostraron que `node`, `npm`, `git` y `psql` no estaban disponibles como comandos:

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

La organización y los siete tipos de incidente ya existían en la instancia histórica. El esquema canónico incluye los registros iniciales de `PERFIL`, `ESTADO_INCIDENTE` y `TRANSICION_ESTADO_INCIDENTE`, pero no incorpora registros de `ORGANIZACION` ni `TIPO_INCIDENTE`. La procedencia de estos dos catálogos y la carga idempotente para reproducirlos siguen abiertas en la [tarea técnica #51](https://github.com/Zanguango/SAPO/issues/51). La comparación de compatibilidad y la migración incremental posterior se documentan en `docs/MIGRACION_CONTROLADA_SAPO_DB.md`.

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

## 5. Trabajo previo al Sprint 1

Antes de iniciar el Sprint 1 ya existían el modelo SQL y la instancia local histórica `sapo_db`; ese trabajo constituye la situación de partida y no se contabiliza como esfuerzo de Sprint 1. La fecha exacta de su preparación no se reconstruye retrospectivamente. El diseño está descrito en [docs/DATABASE_DESIGN.md](DATABASE_DESIGN.md), único documento de referencia del modelo. El SQL canónico actual se conserva en `database/schema/SAPO_SCHEMA.sql`; el script incremental está en `database/migrations/`. La base activa `sapo_db` procede de la copia restaurada y migrada, mientras que la instancia histórica se conserva como `sapo_db_original_20261128`. Las decisiones de alcance y continuidad están en [docs/PROJECT_BASELINE.md](PROJECT_BASELINE.md).

Durante el Sprint 1 se documentaron el circuito práctico, el estado de la instancia local y los criterios para preparar datos ficticios relacionados. El registro de esas actividades está en [docs/SPRINT_1_WORKLOG.md](SPRINT_1_WORKLOG.md).

## 6. Variables de entorno del futuro backend

La plantilla `backend/.env.example` contiene los nombres de configuración previstos para la API. Cuando se implemente el backend, se utilizará un archivo local `.env` creado a partir de esa plantilla. Los valores locales no se incorporarán al repositorio; tampoco se versionarán contraseñas, tokens ni otros secretos.

Variables previstas:
- PORT: puerto HTTP de la API.
- DB_HOST: servidor PostgreSQL.
- DB_PORT: puerto de PostgreSQL.
- DB_NAME: nombre de la base de datos de desarrollo; `sapo_db`.
- DB_USER: usuario de conexión con privilegios mínimos necesarios.
- DB_PASSWORD: contraseña local, que nunca debe versionarse.

El archivo de ejemplo contiene valores de muestra, no credenciales reales. Todavía no existe un backend que consuma esta configuración. `DB_NAME` ya se ha fijado en `sapo_db`; `DB_USER=sapo_app` es el nombre previsto para la cuenta de aplicación, cuya creación y asignación de privilegios mínimos se verificarán al implementar SAPO-002.

## 7. Datos iniciales ficticios

Los scripts de datos iniciales se mantendrán separados del esquema. Las cargas respetarán las dependencias entre entidades y utilizarán exclusivamente datos ficticios. La base activa `sapo_db` contiene una organización, siete tipos de incidente, cuatro estados y cinco transiciones, verificados el 28/11/2026 después de la migración y del cambio de nombre. El mecanismo idempotente para reproducir la organización y los tipos de incidente aún no está implementado; se abordará en la tarea técnica #51 y se probará primero en una copia aislada.

La secuencia de preparación está documentada en database/seeds/README.md.

## 8. Arranque de la aplicación

Los comandos de ejecución del producto quedan pendientes de la implementación del backend y del frontend. Una vez disponibles, este apartado incorporará los requisitos de instalación, la configuración local y los comandos de arranque verificados.
