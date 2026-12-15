# Estructura del proyecto S.A.P.O.

La estructura versionada organiza el repositorio de acuerdo con la arquitectura cliente-servidor por capas. El backend contiene una API técnica Express conectada a PostgreSQL para la comprobación de estado; los módulos de negocio, repositorios de entidades, middleware de autenticación/autorización y frontend siguen siendo preparatorios. La existencia de carpetas no implica que sus funcionalidades estén implementadas.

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
| `backend/src/controllers/` | Adaptación de peticiones HTTP a casos de uso; contiene el controlador técnico `health.controller.js`. Los controladores funcionales del dominio siguen pendientes. |
| `backend/src/middleware/` | Autenticación, autorización y tratamiento transversal; estructura preparada, sin middleware funcional. |
| `backend/src/repositories/` | Acceso a datos PostgreSQL; estructura preparada, sin repositorios funcionales. |
| `backend/src/routes/` | Contiene `health.routes.js`, con los endpoints técnicos `GET /api/health` y `GET /api/health/database`. Las rutas de negocio siguen pendientes. |
| `backend/src/services/` | Contiene `database.service.js`, que ejecuta la consulta técnica de identificación de la conexión PostgreSQL. Los servicios funcionales del dominio siguen pendientes. |
| `database/schema/` | Contiene el esquema canónico versionado `SAPO_SCHEMA.sql`, validado desde una base PostgreSQL 18.7 vacía. |
| `database/migrations/` | Contiene el script incremental usado en el ensayo aislado y en la copia que posteriormente quedó activa como `sapo_db`. |
| `database/diagnostics/` | Consultas de solo lectura para inventario estructural, compatibilidad de datos, comprobación de copias restauradas y verificación de los seeds de catálogos. |
| `database/seeds/` | Contiene `01_catalogos_base.sql` y `README.md`: carga idempotente de una organización y siete tipos de incidente, reglas de negocio, orden de dependencias y procedimiento de ejecución; validado en copias aisladas (#51). |
| `database/tests/` | Batería SQL de pruebas estructurales y funcionales de integridad, ejecutada sobre una copia aislada. |
| `frontend/` | Carpetas preparadas para CSS y JavaScript; la interfaz aún no está implementada. |
| `tests/unit/` y `tests/integration/` | Ubicación prevista para las pruebas del backend y de la integración API–PostgreSQL; todavía sin suites de aplicación. |
| `docs/` | Línea base y directrices del profesor, backlog, planificaciones Sprint 1–3, registros diarios Sprint 1–3, hoja de ruta Sprint 3–5, registros y cierres de Sprint 1 y Sprint 2, checklist mínima por sprint, arquitectura, diseño de datos y matriz de normalización, entorno, seguridad e informes técnicos. |

## Convenciones iniciales

- Mantener la lógica de negocio en servicios, no en controladores HTTP.
- Encapsular el acceso SQL en repositorios y utilizar consultas parametrizadas.
- No incluir archivos `.env`, contraseñas, tokens ni datos personales reales.
- Mantener separado el esquema SQL de los scripts de carga ficticia.
- Versionar scripts de carga idempotentes y probarlos primero en una base aislada.
- La base de desarrollo activa es `sapo_db`, que procede de una restauración migrada y verificada. La instancia histórica se conserva como `sapo_db_original_20261128`, con conexiones deshabilitadas.
- Cualquier modificación del esquema debe vincularse a un requisito o historia y registrarse mediante una migración revisada y versionada.
- Añadir código cuando se implemente cada componente; no crear lógica vacía para simular funcionalidad.
- La ruta técnica `GET /api/health` solo comprueba la disponibilidad HTTP de la API. La conexión PostgreSQL se comprueba por separado mediante `GET /api/health/database`; ninguno de estos endpoints implementa operaciones funcionales del dominio.