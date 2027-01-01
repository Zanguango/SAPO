# Arquitectura inicial de S.A.P.O.

## 1. Propósito y alcance

Este documento define la arquitectura lógica prevista para el prototipo académico S.A.P.O. La solución seguirá un modelo cliente-servidor por capas. La arquitectura describe responsabilidades y comunicaciones; no significa que los componentes de software estén ya implementados.

El incremento práctico del 20 % se centra en el circuito simulado de personas e incidencias y contempla además autenticación/permisos básicos, CRUD mínimo de datos generales de la organización, proceso programado de seguimiento sin duplicados, dos reportes, una estadística, auditoría mínima y verificación básica de copia/restauración. Algunas piezas se implementarán en sprints posteriores al Sprint 1; eso no las convierte en alcance futuro fuera de la asignatura. No se contemplan conexiones con sistemas policiales, judiciales o administrativos reales ni despliegue en producción. La matriz vinculante está en [PROJECT_BASELINE.md](PROJECT_BASELINE.md).

## 2. Vista lógica de componentes

```mermaid
flowchart LR
    U[Usuario de prueba] --> UI[Interfaz web<br/>HTML CSS JavaScript]
    UI -->|HTTP JSON| API[API REST<br/>Node.js + Express]
    subgraph API_LAYER[Backend]
        API --> AUTH[Middleware<br/>autenticación y permisos]
        AUTH --> R[Routes]
        R --> C[Controllers]
        C --> S[Services<br/>reglas de negocio]
        S --> D[Repositories<br/>acceso a datos]
    end
    D -->|SQL parametrizado| DB[(PostgreSQL<br/>sapo_db)]
    S --> SCH[Scheduler<br/>proceso de seguimiento]
    S --> REP[Consultas de informes<br/>y estadística]
    S --> AUD[Registro de auditoría]
    SCH --> D
    REP --> D
    AUD --> D
    SEED[Scripts SQL de esquema<br/>y datos ficticios] -. preparación .-> DB
```

## 3. Responsabilidades por capa

### Interfaz web

Presenta los formularios y vistas de consulta del prototipo. Recoge entradas del usuario, realiza comprobaciones básicas de interacción y consume la API mediante peticiones HTTP con respuestas JSON. La interfaz no accede directamente a PostgreSQL.

### API REST

La API está implementada con Node.js y Express. Expone los endpoints técnicos `GET /api/health` y `GET /api/health/database`, los endpoints de autenticación `POST /api/auth/login` y `GET /api/auth/me`, y una API inicial protegida de PERSONA: `GET /api/personas`, `GET /api/personas/:id`, búsqueda exacta por DNI y `POST /api/personas`. La conectividad, los inicios de sesión y las pruebas HTTP negativas/de validación de PERSONA se verificaron el 31/12/2026. El 01/01/2027 se verificaron localmente alta válida, persistencia, consulta y duplicado de PERSONA. Se incorporaron GET /api/incidencias/catalogos y POST /api/incidencias, protegidas por incident:read/create; se probaron en un clúster aislado, no en la base local. El resto de módulos de negocio sigue pendiente. La API constituye el límite de entrada al backend. El trigger de alta de INCIDENTE emplea, mediante concesión administrativa controlada, un rol propio sin login y privilegios de bloqueo limitados, sin otorgar UPDATE/DELETE a sapo_app. Véase [diseño SAPO-012](INCIDENT_API_DESIGN_SPRINT4.md).

### Middleware de autenticación y autorización

Comprueba la identidad de la sesión o token y verifica los permisos básicos del perfil de prueba antes de permitir operaciones protegidas. Las comprobaciones efectivas deben realizarse en el servidor; ocultar controles en la interfaz no sustituye a la autorización.

### Controladores y servicios

Los controladores traducen peticiones HTTP a llamadas de aplicación y forman las respuestas. Los servicios concentran las reglas de negocio y coordinan operaciones que pueden afectar a más de una entidad, por ejemplo crear una incidencia y asociarle personas.

### Repositorios y persistencia

Los repositorios encapsulan las consultas y operaciones sobre PostgreSQL. El acceso a datos se realizará desde el backend, con consultas parametrizadas y respetando claves, relaciones y restricciones. La interfaz no tendrá credenciales de base de datos.

### Programador de tareas y seguimiento

El backend incluirá un proceso programado que revisará los incidentes activos que permanezcan en el estado pendiente durante un umbral configurable. El proceso utilizará un dato verificable del momento en que el incidente entró en ese estado, creará un aviso asociado y registrará la ejecución. Antes de insertar comprobará que no exista un aviso equivalente, para evitar duplicados. No enviará comunicaciones externas. La lógica se implementará en el backend y respetará las restricciones de PostgreSQL.

### Informes y estadística

Los servicios de consulta expondrán los dos reportes mínimos del prototipo: listado de incidencias por periodo/estado y actividad agrupada por tipo con acceso al detalle de cada incidencia, sus personas vinculadas y los datos de seguimiento permitidos. También se proporcionará una estadística agregada por tipo o estado en un periodo. Los resultados se calcularán sobre datos persistidos y se validarán con conjuntos de prueba conocidos.

### Auditoría mínima

Las operaciones relevantes de los flujos comprometidos crearán eventos de auditoría con usuario u origen, fecha/hora, acción, entidad e identificador de registro cuando proceda. Para modificaciones relevantes se conservarán los valores previos y posteriores de campos permitidos. No se registrarán contraseñas, tokens, secretos ni datos sensibles innecesarios. La consulta del histórico completo no forma parte del mínimo del 20 % (SAPO-024, Futuro); si se incorpora en una evolución posterior, deberá limitarse a perfiles autorizados y verificarse en backend.

### Datos iniciales ficticios

Los scripts de esquema y de carga se mantienen separados. El esquema canónico está versionado en [database/schema/SAPO_SCHEMA.sql](../database/schema/SAPO_SCHEMA.sql) y la migración incremental aplicada a una restauración está registrada en [database/migrations/20261127_migracion_incremental_sapo_db.sql](../database/migrations/20261127_migracion_incremental_sapo_db.sql). El diseño del esquema y las dependencias del circuito están documentados en [DATABASE_DESIGN.md](DATABASE_DESIGN.md), única referencia documental del modelo. La estrategia, las claves de negocio, el orden de dependencias y las instrucciones de carga están descritos en [database/seeds/README.md](../database/seeds/README.md). La carga idempotente de `ORGANIZACION` y `TIPO_INCIDENTE` está implementada en [database/seeds/01_catalogos_base.sql](../database/seeds/01_catalogos_base.sql), con diagnóstico de solo lectura en [VERIFICAR_SEEDS_CATALOGOS.sql](../database/diagnostics/VERIFICAR_SEEDS_CATALOGOS.sql). La tarea técnica [#51](https://github.com/Zanguango/SAPO/issues/51) se cerró el 14/12/2026 tras dos ejecuciones en cada una de dos bases aisladas y diez de diez comprobaciones correctas en ambas. Los resultados y la limitación de procedencia histórica están en [docs/SEEDS_CATALOGOS_VALIDATION.md](SEEDS_CATALOGOS_VALIDATION.md). Esta carga cubre los dos catálogos; no implica que existan CRUD funcionales ni que se haya cargado información personal o de incidencias.

## 4. Flujo principal previsto

1. El usuario de prueba accede a la interfaz web.
2. La interfaz envía una petición a la API REST.
3. El middleware comprueba autenticación y permisos.
4. El controlador valida la forma de la petición y delega el caso de uso al servicio.
5. El servicio aplica reglas de negocio y utiliza uno o varios repositorios.
6. Los repositorios consultan o modifican PostgreSQL.
7. La API devuelve una respuesta HTTP/JSON y la interfaz presenta el resultado.

## 5. Principios y restricciones de diseño

- La interfaz web no se conecta directamente con PostgreSQL.
- Las credenciales y secretos permanecen fuera del código y del control de versiones.
- Las entradas se validan en el servidor y las consultas a base de datos se parametrizan.
- Las reglas de autorización se aplican en el backend.
- Se utilizan únicamente datos ficticios.
- Los registros relacionados necesarios para las pruebas se proporcionan mediante scripts o fixtures en el orden adecuado.
- La arquitectura se mantiene sencilla y proporcional al alcance académico.

## 6. Estado de implementación

En el Sprint 1 se documentaron la arquitectura lógica y la estructura inicial del repositorio. Entre el 02/12/2026 y el 04/12/2026 se inicializó el backend Node.js/Express, se centralizó la configuración mediante `dotenv` y se incorporó un pool PostgreSQL con `pg`. La API utiliza el rol `sapo_app` para consultar la base activa `sapo_db`. Los endpoints técnicos se verificaron localmente, incluida una respuesta controlada HTTP 503 ante un puerto PostgreSQL no disponible, la recuperación tras restaurar la configuración y reiniciar la API, y el cierre ordenado del pool.

**Actualización de implementación al 31/12/2026 (Sprint 4):** se incorporaron autenticación Bearer, login, consulta del perfil autenticado, middleware de autorización por permisos y API inicial de PERSONA. Las pruebas unitarias de autenticación, autorización y validación sumaron 16/16 el 20/12; el 31/12 se verificaron health check, login y consulta HTTP de PERSONA con los perfiles ADMINISTRADOR y AGENTE, además de 7/7 pruebas HTTP negativas/de validación. El script de privilegios mínimos de PERSONA se aplicó a `sapo_db` y se verificó con `COMMIT`. Esto no completa todavía el CRUD de personas: faltan alta válida, persistencia, recuperación/búsqueda de un registro existente y duplicado. Tampoco se ha demostrado una operación de negocio permitida a un perfil y denegada a otro, por lo que SAPO-005 sigue abierta. Los módulos de incidencias, asociación, organización, scheduler, reportes, estadística, auditoría funcional y frontend siguen pendientes según el Product Backlog y las planificaciones.


**Actualización integrada del 01/01/2027:** se añadieron listado/búsqueda y ficha de incidencias, vinculación y archivo lógico con función específica y una interfaz HTML/CSS/JavaScript funcional servida por Express en el mismo origen. La sesión usa token Bearer solo en memoria de la página. Los datos se consultan por API y no se exponen credenciales de PostgreSQL. El circuito se verificó en Chromium contra backend y PostgreSQL aislados. Falta revisión y despliegue local de la nueva concesión; no se han implementado transición de estado, auditoría transversal, avisos, edición de organización, reportes ni estadística en este incremento. [Diseño integrado](INCIDENT_LINK_QUERY_DESIGN_SPRINT4.md).
