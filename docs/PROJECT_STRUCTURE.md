# Estructura del proyecto S.A.P.O.

La organización del repositorio corresponde a la arquitectura cliente-servidor por capas. A 01/01/2027 se han implementado la autenticación, las operaciones de alta y consulta de personas, el alta y la consulta de incidencias, su vinculación con personas y una interfaz web mínima. La estructura distingue el modelo completo de datos de las funcionalidades que realmente se encuentran desarrolladas.

## 1. Organización de archivos

```text
SAPO/
├── README.md
├── .github/workflows/
│   └── database-validation.yml
├── backend/
│   ├── .env.example
│   ├── package.json
│   ├── package-lock.json
│   ├── src/
│   │   ├── app.js
│   │   ├── index.js
│   │   ├── config/          # entorno y pool PostgreSQL
│   │   ├── controllers/     # salud, autenticación, personas e incidencias
│   │   ├── middleware/      # autenticación y autorización
│   │   ├── repositories/    # acceso parametrizado a datos
│   │   ├── routes/          # contratos HTTP
│   │   ├── security/        # matriz de permisos
│   │   ├── services/        # conexión, autenticación, contraseña y token
│   │   └── validators/      # validación de entradas
│   └── test/                # pruebas unitarias de Node.js
├── frontend/
│   ├── index.html
│   ├── css/app.css
│   └── js/app.js
├── database/
│   ├── schema/              # esquema SQL canónico
│   ├── migrations/          # cambios versionados del modelo
│   ├── security/            # permisos específicos y plantilla de cuentas demo
│   ├── seeds/               # datos iniciales ficticios
│   ├── diagnostics/         # consultas de comprobación de solo lectura
│   └── tests/               # integridad y migración
├── tests/
│   ├── integration/         # suites de integración aislada
│   └── unit/                # reservado; unitarias actuales en backend/test
└── docs/                    # diseños, planificación, registros y evidencias
```

El árbol resume los componentes; no reproduce todos los archivos de documentación ni los marcadores de directorio.

## 2. Responsabilidades

| Ruta | Responsabilidad |
|---|---|
| `backend/src/config/` | `env.js` centraliza la configuración externa y `database.js` mantiene el pool PostgreSQL compartido. La contraseña procede de la configuración local excluida de Git. |
| `backend/src/app.js` y `index.js` | Configuración de Express, publicación de la interfaz y arranque del servidor; incluye cierre ordenado de HTTP y del pool. |
| `controllers/` | Adaptación de peticiones HTTP, validación de entradas y respuestas controladas. |
| `middleware/` y `security/` | Identidad Bearer, recuperación de perfiles vigentes y verificación de permisos por operación. |
| `repositories/` | Consultas parametrizadas de autenticación, PERSONA e INCIDENCIA, incluida la ficha integrada y el archivo de asociaciones. |
| `routes/` | Rutas técnicas, autenticación, PERSONA e INCIDENCIA/CATÁLOGOS/VINCULACIONES. |
| `services/` | Servicios de conexión y autenticación, hash de contraseñas y gestión de tokens. |
| `validators/` | Validación de datos de alta de personas, incidencias y vinculación. |
| `frontend/` | Interfaz HTML/CSS/JavaScript de mismo origen, sin conexión directa a PostgreSQL. |
| `database/schema/` y `migrations/` | Modelo canónico y migraciones incrementales/normalización JSONB, ensayadas sobre bases aisladas. |
| `database/security/` | Concesiones de acceso específicas para autenticación, personas, incidencias y vinculación; plantilla de cuentas ficticias sin secretos. |
| `database/seeds/` | Carga reproducible de ORGANIZACION y TIPO_INCIDENTE, validada en copias aisladas (#51). |
| `database/diagnostics/` y `tests/` | Diagnósticos de solo lectura, pruebas de integridad, migración y regresión de la API. |
| `docs/` | Línea base, backlog, arquitectura, modelo, interfaces, planificación y registros de ejecución. |

## 3. Estado de validación

La concesión de vinculación se aplicó en sapo_db tras comprobar una copia de seguridad previa. El circuito bb9048d superó 25/25 comprobaciones locales HTTP/SQL e interfaz servida; se conservó un vínculo TESTIGO ficticio activo. La revisión final 11f3bb8 se sincronizó en Windows con 29/29 pruebas del backend. Chrome confirmó la consulta de la ficha integrada y la navegación a la persona vinculada. El archivo lógico positivo se verificó en aislamiento; no se archivó el vínculo de demostración. SAPO-005 continúa pendiente de una denegación real diferenciada por perfil. Las suites aisladas superaron 27/27 PERSONA, 40/40 alta de INCIDENCIA y 56/56 del recorrido integrado. Los resultados se recogen en el [registro técnico](SPRINT_4_TECHNICAL_LOG.md).

La aplicación utiliza `sapo_db` a través del rol `sapo_app`. La base previa a la normalización y la instancia histórica se conservan separadas. Los datos se validan en el servidor, el acceso SQL se parametriza y las credenciales se excluyen del repositorio.

Quedan pendientes la prueba HTTP de autorización diferenciada entre perfiles y los módulos de edición de personas, estado de incidencia, gestión de organización, seguimiento, informes, estadísticas y auditoría transversal. La existencia de estructuras de datos para estas funcionalidades no acredita todavía su implementación.

La historia SAPO-005 se cerró por la parte de matriz y middleware acreditada; la evidencia HTTP de denegación diferenciada permanece en SAPO-033 (#57), sin cambio en las funcionalidades implementadas.
