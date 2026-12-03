# Estructura del proyecto S.A.P.O.

La estructura versionada organiza el repositorio de acuerdo con la arquitectura cliente-servidor por capas. Los directorios de frontend y backend son todavía una base preparatoria; la existencia de carpetas no implica que sus funcionalidades estén implementadas.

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
│       │   └── env.js
│       ├── controllers/
│       │   └── health.controller.js
│       ├── middleware/.gitkeep
│       ├── repositories/.gitkeep
│       ├── routes/
│       │   └── health.routes.js
│       └── services/.gitkeep
├── database/
│   ├── schema/
│   │   └── SAPO_SCHEMA.sql
│   ├── migrations/
│   │   └── 20261127_migracion_incremental_sapo_db.sql
│   ├── diagnostics/
│   │   ├── AUDITAR_ESQUEMA_LOCAL_SOLO_LECTURA.sql
│   │   ├── VERIFICAR_COMPATIBILIDAD_DATOS_PRE_MIGRACION_SOLO_LECTURA.sql
│   │   └── VERIFICAR_COPIA_RESTAURADA_SAPO_SOLO_LECTURA.sql
│   ├── seeds/
│   │   └── README.md
│   └── tests/
│       ├── README.md
│       └── TEST_REGLAS_INTEGRIDAD.sql
├── docs/
│   ├── PROJECT_BASELINE.md
│   ├── PRODUCT_BACKLOG.md
│   ├── SPRINT_1_PLAN.md
│   ├── SPRINT_1_WORKLOG.md
│   ├── SPRINT_2_PLAN.md
│   ├── SPRINT_1_CLOSURE_REPORT.md
│   ├── ARCHITECTURE.md
│   ├── PROJECT_STRUCTURE.md
│   ├── DATABASE_DESIGN.md
│   ├── ENVIRONMENT.md
│   ├── MIGRACION_CONTROLADA_SAPO_DB.md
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
| `backend/src/config/` | Contiene `env.js`, que centraliza la carga de variables desde `.env` con `dotenv` y valida la configuración HTTP/BD. La conexión efectiva a PostgreSQL sigue pendiente (SAPO-002). |
| `backend/src/app.js` y `backend/src/index.js` | Configuración de Express y punto de entrada del servidor HTTP; arranque local verificado el 02/12/2026. |
| `backend/src/controllers/` | Adaptación de peticiones HTTP a casos de uso; contiene el controlador técnico `health.controller.js`. Los controladores funcionales del dominio siguen pendientes. |
| `backend/src/middleware/` | Autenticación, autorización y tratamiento transversal; estructura preparada, sin middleware funcional. |
| `backend/src/repositories/` | Acceso a datos PostgreSQL; estructura preparada, sin repositorios funcionales. |
| `backend/src/routes/` | Definición de endpoints de la API REST; contiene `health.routes.js` para la ruta técnica `GET /api/health`. Las rutas de negocio siguen pendientes. |
| `backend/src/services/` | Reglas de negocio y coordinación de operaciones; estructura preparada, sin servicios funcionales. |
| `database/schema/` | Contiene el esquema canónico versionado `SAPO_SCHEMA.sql`, validado desde una base PostgreSQL 18.7 vacía. |
| `database/migrations/` | Contiene el script incremental usado en el ensayo aislado y en la copia que posteriormente quedó activa como `sapo_db`. |
| `database/diagnostics/` | Consultas de solo lectura para inventario estructural, compatibilidad de datos y comprobación de copias restauradas. |
| `database/seeds/` | Contiene la estrategia y el orden de carga; el script idempotente para organización y tipos de incidente sigue pendiente (#51). |
| `database/tests/` | Batería SQL de pruebas estructurales y funcionales de integridad, ejecutada sobre una copia aislada. |
| `frontend/` | Carpetas preparadas para CSS y JavaScript; la interfaz aún no está implementada. |
| `tests/unit/` y `tests/integration/` | Ubicación prevista para las pruebas del backend y de la integración API–PostgreSQL; todavía sin suites de aplicación. |
| `docs/` | Línea base, backlog, planificación, registro de trabajo, arquitectura, diseño de datos, entorno, seguridad e informes técnicos. |

## Convenciones iniciales

- Mantener la lógica de negocio en servicios, no en controladores HTTP.
- Encapsular el acceso SQL en repositorios y utilizar consultas parametrizadas.
- No incluir archivos `.env`, contraseñas, tokens ni datos personales reales.
- Mantener separado el esquema SQL de los scripts de carga ficticia.
- Versionar scripts de carga idempotentes y probarlos primero en una base aislada.
- La base de desarrollo activa es `sapo_db`, que procede de una restauración migrada y verificada. La instancia histórica se conserva como `sapo_db_original_20261128`, con conexiones deshabilitadas.
- Cualquier modificación del esquema debe vincularse a un requisito o historia y registrarse mediante una migración revisada y versionada.
- Añadir código cuando se implemente cada componente; no crear lógica vacía para simular funcionalidad.
- La ruta técnica `GET /api/health` solo comprueba la disponibilidad HTTP de la API; no debe interpretarse como una comprobación de conexión PostgreSQL.