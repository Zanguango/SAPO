# Arquitectura de S.A.P.O.

## 1. Propósito y alcance

La arquitectura lógica de S.A.P.O. responde a un modelo cliente-servidor por capas. El diagrama representa la solución prevista para el incremento académico; en el apartado 6 se distingue la parte implementada de los componentes pendientes.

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

La API REST está implementada con Node.js y Express. Expone los endpoints técnicos de salud y conexión, autenticación y consulta de identidad, operaciones de alta y consulta de PERSONA, catálogos y alta de incidencias, listado y ficha integrada, vinculación y archivo lógico. Los contratos están documentados en [autenticación](AUTHENTICATION_DESIGN_SPRINT4.md), [personas](PERSON_API_DESIGN_SPRINT4.md), [alta de incidencias](INCIDENT_API_DESIGN_SPRINT4.md) y [vinculación y consulta](INCIDENT_LINK_QUERY_DESIGN_SPRINT4.md). La interfaz se sirve desde el mismo origen y no accede a PostgreSQL directamente. Los privilegios de acceso se delimitan mediante concesiones administrativas independientes.

### Middleware de autenticación y autorización

Comprueba la identidad de la sesión o token y verifica los permisos básicos del perfil de prueba antes de permitir operaciones protegidas. Las comprobaciones efectivas deben realizarse en el servidor; ocultar controles en la interfaz no sustituye a la autorización.

### Controladores y servicios

Los controladores adaptan las peticiones y devuelven respuestas HTTP. Los validadores comprueban las entradas; los servicios gestionan la autenticación y la conexión. Los casos simples de PERSONA e INCIDENCIA delegan las consultas a los repositorios y las reglas de integridad a PostgreSQL. Las operaciones que requieran coordinación transaccional, como el cambio de estado auditado, incorporarán servicios específicos.

### Repositorios y persistencia

Los repositorios encapsulan las consultas y operaciones sobre PostgreSQL. El acceso a datos se realiza desde el backend, con consultas parametrizadas y respetando claves, relaciones y restricciones. La interfaz no dispone de credenciales de base de datos.

### Programador de tareas y seguimiento

El backend incluirá un proceso programado que revisará los incidentes activos que permanezcan en el estado pendiente durante un umbral configurable. El proceso utilizará un dato verificable del momento en que el incidente entró en ese estado, creará un aviso asociado y registrará la ejecución. Antes de insertar comprobará que no exista un aviso equivalente, para evitar duplicados. No enviará comunicaciones externas. La lógica se implementará en el backend y respetará las restricciones de PostgreSQL.

### Informes y estadística

Los servicios de consulta expondrán los dos reportes mínimos del prototipo: listado de incidencias por periodo/estado y actividad agrupada por tipo con acceso al detalle de cada incidencia, sus personas vinculadas y los datos de seguimiento permitidos. También se proporcionará una estadística agregada por tipo o estado en un periodo. Los resultados se calcularán sobre datos persistidos y se validarán con conjuntos de prueba conocidos.

### Auditoría mínima

Las operaciones relevantes de los flujos comprometidos crearán eventos de auditoría con usuario u origen, fecha/hora, acción, entidad e identificador de registro cuando proceda. Para modificaciones relevantes se conservarán los valores previos y posteriores de campos permitidos. No se registrarán contraseñas, tokens, secretos ni datos sensibles innecesarios. La consulta del histórico completo no forma parte del mínimo del 20 % (SAPO-024, Futuro); si se incorpora en una evolución posterior, deberá limitarse a perfiles autorizados y verificarse en backend.

### Datos iniciales ficticios

Los scripts de esquema y de carga se mantienen separados. El esquema canónico está versionado en [database/schema/SAPO_SCHEMA.sql](../database/schema/SAPO_SCHEMA.sql) y la migración incremental aplicada a una restauración está registrada en [database/migrations/20261127_migracion_incremental_sapo_db.sql](../database/migrations/20261127_migracion_incremental_sapo_db.sql). El diseño del esquema y las dependencias del circuito están documentados en [DATABASE_DESIGN.md](DATABASE_DESIGN.md), única referencia documental del modelo. La estrategia, las claves de negocio, el orden de dependencias y las instrucciones de carga están descritos en [database/seeds/README.md](../database/seeds/README.md). La carga idempotente de `ORGANIZACION` y `TIPO_INCIDENTE` está implementada en [database/seeds/01_catalogos_base.sql](../database/seeds/01_catalogos_base.sql), con diagnóstico de solo lectura en [VERIFICAR_SEEDS_CATALOGOS.sql](../database/diagnostics/VERIFICAR_SEEDS_CATALOGOS.sql). La tarea técnica [#51](https://github.com/Zanguango/SAPO/issues/51) se cerró el 14/12/2026 tras dos ejecuciones en cada una de dos bases aisladas y diez de diez comprobaciones correctas en ambas. Los resultados y la limitación de procedencia histórica están en [docs/SEEDS_CATALOGOS_VALIDATION.md](SEEDS_CATALOGOS_VALIDATION.md). Esta carga cubre los dos catálogos; no implica que existan CRUD funcionales ni que se haya cargado información personal o de incidencias.

## 4. Flujo principal del incremento

1. El usuario de prueba accede a la interfaz web.
2. La interfaz envía una petición a la API REST.
3. El middleware comprueba autenticación y permisos.
4. El controlador valida la petición mediante el validador correspondiente.
5. El controlador o servicio, según el caso de uso, delega el acceso a datos al repositorio y las reglas de integridad se verifican también en PostgreSQL.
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

**Estado a 01/01/2027:** se encuentra implementado el circuito de autenticación, alta y consulta de personas, alta, consulta y ficha de incidencias, vinculación y archivo lógico. El acceso a las rutas de negocio requiere identidad y permiso de operación; ADMINISTRADOR y AGENTE comparten los permisos de las operaciones actualmente expuestas. Sigue pendiente demostrar una denegación HTTP real diferenciada por perfil.

La interfaz HTML, CSS y JavaScript se sirve desde Express, consume la API REST y conserva el token Bearer únicamente en memoria. La validación en PostgreSQL 18.7 aislado y Chromium confirmó el recorrido integrado. En Windows se verificaron 29 pruebas del backend de la versión final, PERSONA (16/16 HTTP), alta de incidencias (17/17 HTTP/SQL) y el circuito integrado (25/25). La concesión de vinculación se aplicó en sapo_db tras comprobar una copia de seguridad previa. El circuito bb9048d superó 25/25 comprobaciones locales HTTP/SQL e interfaz servida; se conservó un vínculo TESTIGO ficticio activo. La revisión final 11f3bb8 se sincronizó en Windows con 29/29 pruebas del backend. Chrome confirmó la consulta de la ficha integrada y la navegación a la persona vinculada. El archivo lógico positivo se verificó en aislamiento; no se archivó el vínculo de demostración. SAPO-005 continúa pendiente de una denegación real diferenciada por perfil. Los roles de validación sin login y las funciones acotadas preservan los bloqueos del modelo sin conceder UPDATE o DELETE general a sapo_app.

Las transiciones auditadas, gestión de organización, programador de tareas, avisos, reportes, estadística y auditoría transversal pertenecen al incremento práctico, pero todavía no están implementados. El [registro técnico del Sprint 4](SPRINT_4_TECHNICAL_LOG.md) conserva la secuencia de decisiones y las evidencias del desarrollo.

En el cierre interno del Sprint 4 se descompuso SAPO-005. La parte acreditada de matriz y middleware se cerró; la denegación HTTP diferenciada por perfil queda en SAPO-033 (#57), dependiente de una operación real de administración.
