# Estructura del proyecto S.A.P.O.

La estructura versionada organiza el repositorio de acuerdo con la arquitectura cliente-servidor por capas. **Estado de referencia a 31/12/2026:** el backend Node.js/Express incluye autenticación Bearer, middleware de autorización y una API inicial protegida de PERSONA conectada a PostgreSQL; el frontend y los módulos funcionales de incidencias, asociación, organización, seguimiento, informes, estadística y auditoría todavía no están implementados. La existencia de carpetas no implica que sus funcionalidades estén implementadas.

**Nota sobre el árbol siguiente:** conserva una fotografía de la estructura inicial documentada durante la preparación del repositorio; no es un inventario exhaustivo de los archivos añadidos en los Sprints 1–4. Para el estado funcional vigente prevalecen las tablas de este documento, `README.md` y los registros específicos de Sprint 4.

```text
SAPO/
├── README.md
├── .gitignore
├── backend/
│   ├── .env.example
│   ├── package.json
│   ├── package-lock.json
│   └── src/
│       ├── app.js
│       ├── index.js
│       ├── config/
│       │   ├── .gitkeep
│       │   ├── env.js
│       │   └── database.js
│       ├── controllers/
│       │   └── health.controller.js
│       ├── middleware/.gitkeep
│       ├── repositories/.gitkeep
│       ├── routes/
│       │   └── health.routes.js
│       └── services/
│           ├── .gitkeep
│           └── database.service.js
├── database/
│   ├── schema/
│   │   └── SAPO_SCHEMA.sql
│   ├── migrations/
│   │   └── 20261127_migracion_incremental_sapo_db.sql
│   ├── diagnostics/
│   │   ├── AUDITAR_ESQUEMA_LOCAL_SOLO_LECTURA.sql
│   │   ├── VERIFICAR_COMPATIBILIDAD_DATOS_PRE_MIGRACION_SOLO_LECTURA.sql
│   │   ├── VERIFICAR_COPIA_RESTAURADA_SAPO_SOLO_LECTURA.sql
│   │   └── VERIFICAR_SEEDS_CATALOGOS.sql
│   ├── seeds/
│   │   ├── 01_catalogos_base.sql
│   │   └── README.md
│   └── tests/
│       ├── README.md
│       └── TEST_REGLAS_INTEGRIDAD.sql
├── docs/
│   ├── PROJECT_BASELINE.md
│   ├── PRODUCT_BACKLOG.md
│   ├── SPRINT_1_PLAN.md
│   ├── SPRINT_1_WORKLOG.md
│   ├── SPRINT_2_WORKLOG.md
│   ├── SPRINT_2_CLOSURE_REPORT.md
│   ├── SPRINT_DELIVERABLES_CHECKLIST.md
│   ├── SPRINT_2_PLAN.md
│   ├── SPRINT_3_PLAN.md
│   ├── SPRINT_3_WORKLOG.md
│   ├── ROADMAP_SPRINTS_3_5.md
│   ├── SPRINT_1_CLOSURE_REPORT.md
│   ├── ARCHITECTURE.md
│   ├── PROJECT_STRUCTURE.md
│   ├── DATABASE_DESIGN.md
│   ├── NORMALIZATION_MATRIX.md
│   ├── ENVIRONMENT.md
│   ├── MIGRACION_CONTROLADA_SAPO_DB.md
│   ├── SEEDS_CATALOGOS_VALIDATION.md
│   └── SECURITY_CHECKLIST.md
├── frontend/
│   ├── css/.gitkeep
│   └── js/.gitkeep
└── tests/
    ├── integration/.gitkeep
    └── unit/.gitkeep
```

## Directorios y artefactos

| Ruta | Responsabilidad y estado |
|---|---|
| `backend/src/config/` | Contiene `env.js`, que centraliza y valida la configuración externa, y `database.js`, que configura el pool PostgreSQL compartido con `pg`. La contraseña procede únicamente del `.env` local excluido de Git. |
| `backend/src/app.js` y `backend/src/index.js` | Configuración de Express y punto de entrada del servidor HTTP; el cierre ordenado del servidor y del pool PostgreSQL se verificó el 04/12/2026. |
| `backend/src/controllers/` | Adaptación de peticiones HTTP a casos de uso. Incluye controladores de salud, autenticación, PERSONA y alta/catálogos de INCIDENTE; otros módulos siguen pendientes. |
| `backend/src/middleware/` | Incluye middleware funcional de autenticación Bearer y autorización mediante `requirePermission`; la batería unitaria de autorización pasó cinco casos. La prueba HTTP de diferencia efectiva entre perfiles sigue pendiente. |
| `backend/src/repositories/` | Acceso parametrizado a PostgreSQL; existen repositorios iniciales de PERSONA e INCIDENTE (alta/catálogos). Los demás repositorios siguen pendientes. |
| `backend/src/routes/` | Contiene rutas técnicas de salud, autenticación y PERSONA. Se verificaron login y rutas de PERSONA por HTTP; se incorporaron las rutas de alta/catálogos de INCIDENTE, probadas en aislamiento; otras rutas siguen pendientes. |
| `backend/src/services/` | Incluye servicios de conexión, autenticación, contraseñas y tokens; los servicios funcionales de incidencias, organización, seguimiento, informes y auditoría siguen pendientes. |
| `database/schema/` | Contiene el esquema canónico versionado `SAPO_SCHEMA.sql`, validado desde una base PostgreSQL 18.7 vacía. |
| `database/migrations/` | Contiene el script incremental usado en el ensayo aislado y en la copia que posteriormente quedó activa como `sapo_db`. |
| `database/diagnostics/` | Consultas de solo lectura para inventario estructural, compatibilidad de datos, comprobación de copias restauradas y verificación de los seeds de catálogos. |
| `database/seeds/` | Contiene `01_catalogos_base.sql` y `README.md`: carga idempotente de una organización y siete tipos de incidente, reglas de negocio, orden de dependencias y procedimiento de ejecución; validado en copias aisladas (#51). |
| `database/tests/` | Batería SQL de pruebas estructurales y funcionales de integridad, ejecutada sobre una copia aislada. |
| `frontend/` | Carpetas preparadas para CSS y JavaScript; la interfaz aún no está implementada. |
| `backend/test/` | Ubicación de las pruebas unitarias actuales; la batería alcanzó 22/22 pruebas el 01/01/2027. |
| `docs/` | Incluye línea base, Product Backlog, arquitectura, diseño de datos, matriz de normalización, entorno, seguridad, inventario/diagramas de interfaz, checklist, hoja de ruta y planificaciones, worklogs e informes/registros técnicos de Sprint 1–4. |

## Convenciones iniciales

- Mantener la lógica de negocio en servicios, no en controladores HTTP.
- Encapsular el acceso SQL en repositorios y utilizar consultas parametrizadas.
- No incluir archivos `.env`, contraseñas, tokens ni datos personales reales.
- Mantener separado el esquema SQL de los scripts de carga ficticia.
- Versionar scripts de carga idempotentes y probarlos primero en una base aislada.
- La base de desarrollo activa es `sapo_db`, que procede de una restauración migrada y verificada. La instancia histórica se conserva como `sapo_db_original_20261128`, con conexiones deshabilitadas.
- Cualquier modificación del esquema debe vincularse a un requisito o historia y registrarse mediante una migración revisada y versionada.
- Añadir código cuando se implemente cada componente; no crear lógica vacía para simular funcionalidad.
- La ruta técnica `GET /api/health` solo comprueba la disponibilidad HTTP de la API. La conexión PostgreSQL se comprueba por separado mediante `GET /api/health/database`.
- La autenticación se verifica mediante `POST /api/auth/login` y `GET /api/auth/me`; las rutas iniciales de PERSONA incluyen `GET /api/personas`, `GET /api/personas/:id`, búsqueda exacta por DNI y `POST /api/personas`.
- Al 31/12/2026, las pruebas HTTP negativas y de validación de PERSONA pasaron 7/7; aún faltan alta válida, persistencia, recuperación/búsqueda de un registro existente y rechazo de DNI duplicado. No se insertaron personas en esas pruebas.
- Las pruebas unitarias se ejecutan desde `backend/` mediante `npm.cmd test` en PowerShell; `tests/integration` contiene las suites HTTP aisladas de PERSONA e INCIDENTE; `tests/unit` permanece reservado.

**Actualización 01/01/2027:** el backend incorpora `incident.routes.js`, `incident.controller.js`, `incident.repository.js`, `incident.validator.js` y seis pruebas unitarias. `database/security/GRANTS_SAPO_APP_INCIDENTE_SPRINT4.sql` es la concesión controlada probada en clúster aislado; queda pendiente la aplicación revisada a la base activa. Consulta y asociación de incidencias, ficha integrada y frontend no se han implementado. Se acreditan 16/16 HTTP locales de PERSONA y 40/40 comprobaciones aisladas de alta de INCIDENTE (incluida regresión de PERSONA).


**Actualización integrada del 01/01/2027:** `frontend/index.html`, `frontend/css/app.css` y `frontend/js/app.js` implementan las vistas mínimas del circuito (login, panel, PERSONA e INCIDENCIA con ficha y asociación/archivo). `incident.repository.js` y sus rutas/controlador incorporan consulta y vinculación; `link.validator.js` y `backend/test/link.validator.test.js` validan el contrato. `database/security/GRANTS_SAPO_APP_VINCULACION_SPRINT4.sql` es la nueva concesión separada; `tests/integration/integrated_http_isolated.cjs` prueba el circuito completo, incluyendo navegador opcional. 25/25 unitarias y 56/56 comprobaciones integradas con navegador real. La interfaz no es una simulación, pero su despliegue Windows queda pendiente.
