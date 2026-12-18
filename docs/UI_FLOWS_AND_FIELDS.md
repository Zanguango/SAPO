# Flujos de navegación, roles y definición de pantallas — S.A.P.O.

**Proyecto:** S.A.P.O. — Sistema Avanzado Policial Operativo  
**Asignatura:** Proyecto de Ingeniería de Software (47GIIN) — VIU  
**Fecha:** 18/12/2026  
**Historia asociada:** SAPO-032 (#53)  
**Relacionado con:** [inventario de pantallas](UI_SCREEN_INVENTORY.md)

## 1. Objetivo y alcance

Este documento concreta la navegación, los perfiles de prueba, los campos, las acciones y las validaciones de las pantallas seleccionadas para el modelado del Sprint 3. Se basa en el Product Backlog, la línea base funcional, la arquitectura cliente-servidor y el esquema SQL canónico.

La definición es un artefacto de diseño. No implica que los endpoints, las pantallas o la autorización estén implementados. El prototipo utiliza exclusivamente datos ficticios y no se conecta a sistemas reales.

## 2. Perfiles de prueba y permisos

El modelo contiene tres perfiles base protegidos: `ADMINISTRADOR`, `SUPERVISOR` y `AGENTE`. Para la demostración mínima de SAPO-005 se propone utilizar **ADMINISTRADOR** y **AGENTE**, porque representan de forma clara la administración de la organización y la operativa del circuito. `SUPERVISOR` permanece en el modelo global, pero no se necesita para acreditar el mínimo de dos perfiles diferenciados.

| Área / acción del incremento | ADMINISTRADOR | AGENTE |
|---|---|---|
| Iniciar sesión y acceder al panel | Sí | Sí |
| Consultar listado y ficha de personas | Sí | Sí |
| Registrar y modificar campos permitidos de personas | Sí | Sí |
| Consultar incidencias | Sí | Sí |
| Registrar incidencias | Sí | Sí |
| Asociar personas a incidencias | Sí | Sí |
| Cambiar el estado mediante transiciones válidas | Sí | Sí |
| Consultar avisos vinculados a una incidencia | Sí | Sí |
| Consultar datos generales de organización | Sí | Sí, solo lectura |
| Crear/modificar/desactivar datos generales de organización | Sí | No |
| Reporte de incidencias por periodo y estado | Sí | No |
| Reporte de actividad por tipo y acceso a detalle | Sí | No |
| Estadística agregada del circuito | Sí | No |
| Administrar usuarios/perfiles | No en el incremento | No |
| Consultar histórico completo de auditoría | No en el incremento | No |

**Criterios de aplicación:**
- Los permisos se comprobarán en el backend para cada operación protegida. Ocultar un enlace en la interfaz no sustituye a la autorización de servidor.
- La interfaz adaptará el menú y las acciones disponibles al perfil, pero una petición directa no autorizada deberá rechazarse igualmente en la API.
- No se diseñan pantallas CRUD para usuarios o perfiles: SAPO-025 es Futuro. Las cuentas de prueba se provisionarán mediante el mecanismo de datos ficticios definido para el proyecto.
- El prototipo no desarrolla todavía un sistema de asignación multiunidad o de permisos configurables por pantalla. El perfil AGENTE se utilizará en el ámbito ficticio de la organización de prueba.
- La selección ADMINISTRADOR/AGENTE es una propuesta para el diseño del incremento; deberá confirmarse al planificar la implementación de SAPO-005.

## 3. Navegación principal

```mermaid
flowchart TD
    A[Usuario sin sesión] --> B[S01 Inicio de sesión]
    B -->|Credenciales válidas| C[S02 Panel principal]
    B -->|Credenciales inválidas| B1[Mensaje genérico de error]
    C --> D[S03 Listado de personas]
    D --> E[S04 Ficha de persona]
    D --> F[S05 Formulario de persona]
    E --> F
    C --> G[S07 Listado de incidencias]
    G --> H[S08 Formulario de incidencia]
    G --> I[S09 Ficha de incidencia]
    H --> I
    I --> J[Asociar persona / cambiar estado]
    I --> K[S12 Avisos vinculados]
    C --> L[S10 Datos de organización]
    L --> M[S11 Formulario de organización]
    C --> N[S26 Reporte por periodo y estado]
    C --> O[S27 Actividad por tipo]
    O --> I
    C --> P[S28 Estadística agregada]
```

**Reglas de navegación:**
- Sin sesión válida, el único acceso permitido es S01.
- Tras autenticar, se muestra S02 con las entradas permitidas para el perfil.
- El detalle del reporte S27 reutiliza la ficha S09; no se crea una tercera ficha diferente.
- S12 se abre desde la incidencia o desde un resultado de actividad, para consultar los avisos relacionados. No incorpora envío de comunicaciones externas.
- Si el usuario intenta abrir una vista o ejecutar una acción para la que no tiene permiso, el backend devuelve acceso denegado y la interfaz muestra un mensaje controlado.

## 4. Campos, acciones y validaciones por pantalla

### S01 — Inicio de sesión

**Acceso:** público antes de autenticarse.

**Campos:**
- Nombre de usuario o correo.
- Contraseña.

**Acciones:** iniciar sesión.

**Validaciones y comportamiento:**
- Ambos campos son obligatorios.
- No se revela si el nombre de usuario existe; las credenciales inválidas producen un mensaje genérico.
- La autenticación se realiza en backend; la contraseña se contrasta con el hash almacenado y nunca se devuelve ni se registra.
- Las cuentas inactivas o bloqueadas no pueden iniciar sesión.
- La interfaz no almacena ni muestra el hash, la versión de autenticación ni información interna de bloqueo.

### S02 — Panel principal y navegación

**Acceso:** ADMINISTRADOR y AGENTE.

**Contenido:** menú de acceso a personas e incidencias; acceso de ADMINISTRADOR a organización, reportes y estadística; resumen del perfil autenticado. No incorpora indicadores adicionales ni métricas que amplíen SAPO-022.

**Acciones:** navegar a una vista autorizada, cerrar sesión.

**Validaciones y comportamiento:**
- El menú se genera según los permisos del perfil.
- La API valida de nuevo cada operación.
- La sesión termina mediante la acción de cierre; no se exponen tokens ni credenciales.

### S03 — Listado y consulta de personas

**Acceso:** ADMINISTRADOR y AGENTE.

**Campos mostrados:** identificador, DNI, nombre, apellidos y, cuando proceda, estado activo.

**Entrada de consulta:** DNI/identificador de persona.

**Acciones:** consultar, abrir ficha S04, iniciar alta desde S05.

**Validaciones y comportamiento:**
- El listado devuelve únicamente campos permitidos.
- La consulta por DNI se compara respetando la unicidad normalizada del esquema.
- Si no hay coincidencias, se muestra un resultado vacío controlado.
- No se incorpora el archivo de personas en el incremento (SAPO-009, Futuro).

### S04 — Ficha de persona

**Acceso:** ADMINISTRADOR y AGENTE.

**Campos mostrados:** DNI, nombre, apellidos, fecha de nacimiento, teléfono, email, domicilio y observaciones. Se muestra el identificador de registro cuando resulte útil para la consulta.

**Acciones:** volver al listado, abrir edición S05.

**Validaciones y comportamiento:**
- Los datos se obtienen de PostgreSQL.
- No se presentan datos de antecedentes salvo que SAPO-010 se justifique y active expresamente.
- No existe acción de archivo en el incremento.
- Se evita exponer información no necesaria para el flujo.

### S05 — Formulario de alta/edición de persona

**Acceso:** ADMINISTRADOR y AGENTE.

**Campos:**

| Campo | Obligatorio | Regla de entrada |
|---|---|---|
| DNI | Sí | Hasta 20 caracteres, sin espacios laterales ni valor vacío; único tras normalizar mayúsculas y espacios |
| Nombre | Sí | Hasta 100 caracteres |
| Apellidos | Sí | Hasta 150 caracteres |
| Fecha de nacimiento | No | Fecha válida |
| Teléfono | No | Hasta 30 caracteres |
| Email | No | Hasta 254 caracteres |
| Domicilio | No | Texto individual |
| Observaciones | No | Texto individual |

**Acciones:** guardar, cancelar.

**Validaciones y comportamiento:**
- El DNI se exige al crear y no puede modificarse en la edición ordinaria.
- La unicidad del DNI se vuelve a comprobar en backend y PostgreSQL.
- Los datos de contacto son campos individuales; no se concatenan varios teléfonos o correos en una misma columna.
- Las validaciones del cliente mejoran la interacción, pero las reglas definitivas se ejecutan en el servidor.

### S07 — Listado y consulta de incidencias

**Acceso:** ADMINISTRADOR y AGENTE.

**Campos mostrados:** identificador, título, fecha del incidente, tipo y estado actual.

**Entrada de consulta:** identificador de incidencia.

**Acciones:** buscar, limpiar búsqueda, abrir ficha S09, iniciar registro desde S08.

**Validaciones y comportamiento:**
- Se muestran incidencias disponibles para el usuario autenticado.
- La consulta por identificador inexistente produce un resultado controlado.
- No se introduce el conjunto de filtros avanzados de SAPO-026 (Futuro).

### S08 — Formulario de registro de incidencia

**Acceso:** ADMINISTRADOR y AGENTE.

**Campos:**

| Campo | Obligatorio | Regla de entrada |
|---|---|---|
| Título | Sí | Hasta 200 caracteres |
| Descripción | Sí | Texto no vacío |
| Fecha del incidente | Sí | Fecha/hora válida |
| Organización | Sí | Selección de una organización existente y activa |
| Tipo de incidente | Sí | Selección de un tipo existente y activo |
| Ubicación | No | Selección de una ubicación existente cuando se indique |

**Acciones:** guardar, cancelar.

**Validaciones y comportamiento:**
- El identificador lo genera PostgreSQL.
- El estado inicial es `REGISTRADO` y lo determina el servidor/base de datos; no se ofrece como campo editable.
- El cliente no puede enviar un identificador de organización, tipo o ubicación arbitrario: el backend comprueba existencia y estado activo.
- Tras guardar, la interfaz abre la ficha S09.

### S09 — Ficha integrada de incidencia

**Acceso:** ADMINISTRADOR y AGENTE.

**Campos mostrados:** identificador, título, descripción, fecha del incidente, organización, tipo, estado, ubicación cuando exista, personas vinculadas y sus tipos de vinculación, además del resumen de avisos de seguimiento.

**Acciones:**
- Añadir una persona existente y activa indicando el tipo de vinculación.
- Consultar una persona vinculada.
- Cambiar estado a una transición permitida.
- Abrir S12 para consultar avisos vinculados.
- Volver al listado S07.

**Validaciones y comportamiento:**
- Solo se asocian personas existentes y activas a incidencias activas y no terminales.
- El tipo de vinculación se selecciona entre los códigos permitidos: VICTIMA, AFECTADO, PERJUDICADO, DENUNCIANTE, TESTIGO, INVESTIGADO, DETENIDO, PRESUNTO_AUTOR, REPRESENTANTE, SOLICITANTE, AGENTE_ACTUANTE u OTRO.
- Se impide duplicar una vinculación activa equivalente.
- El selector de estado solo presenta transiciones válidas para el estado actual. Las transiciones del catálogo son: REGISTRADO → EN_GESTION; EN_GESTION → PENDIENTE o RESUELTO; PENDIENTE → EN_GESTION o RESUELTO. RESUELTO es terminal.
- El cambio de estado y su evento de auditoría se guardan en una única transacción. La interfaz no escribe directamente los registros de auditoría.
- El cambio de estado no puede dejar un cambio de negocio sin su evento de auditoría.

### S10 — Consulta de datos generales de organización

**Acceso:** ADMINISTRADOR y AGENTE, solo lectura.

**Campos mostrados:** nombre, descripción y estado activo.

**Acciones:** ADMINISTRADOR abre edición S11; AGENTE solo consulta.

**Validaciones y comportamiento:** los datos se recuperan de la organización ficticia persistida. Esta vista no administra unidades organizativas.

### S11 — Formulario de datos generales de organización

**Acceso:** solo ADMINISTRADOR.

**Campos:** nombre (obligatorio, hasta 150 caracteres), descripción (opcional) y estado activo.

**Acciones:** crear, guardar cambios, cancelar y desactivar/archivar lógicamente cuando proceda.

**Validaciones y comportamiento:**
- El nombre debe ser único.
- No se elimina físicamente la organización.
- La desactivación se rechaza si existen unidades activas, historiales de pertenencia abiertos, incidentes activos o asignaciones activas a unidades de esa organización, según las reglas del modelo.
- El servidor aplica las restricciones; la interfaz presenta un mensaje de negocio controlado si la operación se rechaza.

### S12 — Panel de avisos vinculados

**Acceso:** ADMINISTRADOR y AGENTE desde una ficha de incidencia o el contexto del reporte.

**Campos mostrados:** identificador del aviso, origen, estado, fecha de creación, fecha de gestión y descripción cuando exista.

**Acciones:** volver a la ficha de incidencia, abrir el detalle contextual permitido.

**Validaciones y comportamiento:**
- Es una vista de consulta del aviso vinculado a la incidencia.
- No muestra la clave de deduplicación ni detalles internos de idempotencia.
- No permite editar o eliminar avisos desde este panel en el incremento mínimo.
- El proceso automático no envía mensajes ni comunicaciones externas.

### S26 — Reporte de incidencias por periodo y estado

**Acceso:** ADMINISTRADOR en la propuesta de permisos del incremento.

**Filtros:** fecha inicial, fecha final y uno o varios estados.

**Salida:** tabla de incidencias que cumplen los filtros, con identificador, título, fecha, tipo, estado y acción para abrir S09; resumen del total y subtotales por estado.

**Acciones:** ejecutar consulta, limpiar filtros, abrir ficha S09 cuando el usuario esté autorizado.

**Validaciones y comportamiento:**
- La fecha inicial no puede ser posterior a la fecha final.
- Los estados deben pertenecer al catálogo vigente.
- Un periodo sin resultados se representa explícitamente, con total cero.
- Los totales se calculan sobre los mismos filtros aplicados a las filas.

### S27 — Reporte de actividad por tipo de incidente

**Acceso:** ADMINISTRADOR en la propuesta de permisos del incremento.

**Filtros básicos:** periodo y tipo de incidente (uno o varios, según la consulta).

**Salida:** grupos por tipo de incidente, total por grupo y detalle de incidencias; al desplegar el detalle se muestran las personas vinculadas y el seguimiento permitido, sin multiplicar el conteo.

**Acciones:** ejecutar consulta, desplegar/consultar detalle, abrir ficha S09.

**Validaciones y comportamiento:**
- Los totales de cada grupo corresponden a los registros que cumplen el periodo y los tipos seleccionados.
- El acceso al detalle reutiliza S09 e incluye personas vinculadas y avisos permitidos.
- No se muestran datos personales que no sean necesarios para el propósito del reporte.
- Este diseño representa un único reporte agrupado por tipo con acceso a detalle; no crea un tercer reporte.

### S28 — Estadística agregada del circuito

**Acceso:** ADMINISTRADOR en la propuesta de permisos del incremento.

**Filtros:** periodo y agrupación por tipo o estado.

**Salida:** conteo agregado y porcentaje del total por cada valor del grupo seleccionado (tipo o estado), más total general. Puede representarse como tabla y gráfico sencillo con los mismos conteos.

**Acciones:** actualizar la consulta, cambiar agrupación, limpiar periodo.

**Validaciones y comportamiento:**
- La fórmula y el origen son los registros de INCIDENTE persistidos.
- El conteo respeta el periodo y la agrupación seleccionados.
- Se muestran resultados agregados; no se exponen nombres, DNI ni detalles personales.
- Los valores deben poder contrastarse con un conjunto de prueba conocido.

## 5. Reglas transversales de interacción y seguridad

1. Todas las entradas se validan en backend; la validación del navegador es complementaria.
2. Todas las consultas usan parámetros; la interfaz no contiene credenciales ni accede directamente a PostgreSQL.
3. Los errores se presentan con mensajes comprensibles, sin consultas SQL, trazas, rutas internas ni configuración.
4. Las operaciones relevantes generan auditoría mínima. No se registran contraseñas, tokens, secretos ni datos sensibles innecesarios.
5. La autorización se aplica a cada operación en el servidor, no únicamente a botones o enlaces.
6. Los datos de prueba son ficticios. No se usan datos personales ni integraciones reales.
7. No se implementan en estas pantallas archivo de personas, administración completa de usuarios/perfiles, consulta completa del histórico de auditoría, filtros avanzados ni CRUD de módulos futuros.

## 6. Relación con el inventario y los siguientes trabajos

- [Inventario de pantallas](UI_SCREEN_INVENTORY.md): 28 vistas totales y 14 seleccionadas para modelado.
- T2 concreta el flujo, los perfiles, los campos, las acciones y las validaciones que deben reflejar los wireframes.
- Los wireframes de baja fidelidad de S01–S05, S07–S12 y S26–S28 están en [UI_WIREFRAMES.md](UI_WIREFRAMES.md).
- El formato de salida de S26, S27 y S28 está definido en [UI_REPORT_OUTPUTS.md](UI_REPORT_OUTPUTS.md), con filtros, columnas, agrupaciones, detalle y totales.

---

**Estado a 18/12/2026:** T2–T5 completadas como diseño. La navegación, los perfiles propuestos ADMINISTRADOR/AGENTE, los campos, las acciones y las validaciones de las 14 vistas están documentados y contrastados con Product Backlog, línea base, arquitectura y SQL canónico. La revisión final incorporó los ajustes de S07 (búsqueda por identificador), S09 (asociación contextual), S11 (reutilización del formulario en alta/edición) y S26–S28 (subtotales, detalle de personas/seguimiento y porcentajes). La selección ADMINISTRADOR/AGENTE sigue siendo una propuesta de diseño pendiente de confirmar al implementar SAPO-005; no se presenta como autorización implementada.
