# S.A.P.O. — Product Backlog

**Proyecto:** Sistema Avanzado Policial Operativo  
**Asignatura:** Proyecto de Ingeniería de Software (47GIIN) — VIU  
**Autor:** Ignacio Teruel Cuartero  
**Repositorio:** [Zanguango/SAPO](https://github.com/Zanguango/SAPO)  
**Tablero:** [SAPO – Gestión del proyecto](https://github.com/users/Zanguango/projects/1)  
**Versión:** 1.7 — 2 de enero de 2027  
**Última actualización:** revisión de mínimos docentes y alcance de Sprint 5; incorporación de SAPO-034–036 y reclasificación de SAPO-009. Pendiente de aprobación docente.

> **Naturaleza del proyecto.** S.A.P.O. es un prototipo académico de un escenario simulado y utiliza exclusivamente datos ficticios. No se conecta con sistemas policiales, judiciales ni administrativos reales. «Avanzado» alude a la integración funcional, no a inteligencia artificial ni a capacidades predictivas. El resultado es un prototipo en entorno de desarrollo o demostración, no un sistema de producción.

## 1. Visión del producto

Integrar información ficticia de personas e incidencias para facilitar el registro y consulta de actuaciones en un entorno académico controlado, con persistencia relacional, validaciones y autenticación con permisos básicos.

## 2. Alcance comprometido para la asignatura

La implementación práctica se concentra en aproximadamente el 20 % del producto. No se limita al circuito personas–incidentes: también incluye las versiones mínimas expresamente seleccionadas en la propuesta aprobada, aunque se desarrollen en sprints posteriores. **Un elemento de alcance Incremento sigue comprometido para la entrega de 47GIIN aunque todavía no se haya planificado en el sprint actual.**

**Dentro del incremento:** estructura y arquitectura; conexión de la API con PostgreSQL; CRUD de personas, incidencias asociadas a personas y tipos de incidencia, con archivo lógico y actualización de estado según reglas; autenticación y permisos parametrizables con al menos dos perfiles de prueba; CRUD mínimo de datos generales de la organización con logotipo configurable; tarea programada de seguimiento sin duplicados; dos reportes; una estadística; registro mínimo de acciones relevantes como control transversal; pruebas y documentación. La consulta de antecedentes solo se incorpora si se justifica como necesaria para completar el circuito. La validación incluye una prueba de copia/restauración PostgreSQL en un entorno aislado, según la propuesta aprobada.

**Visión futura (fuera del incremento práctico mínimo de esta asignatura):** CRUD completo de antecedentes; administración completa de usuarios y perfiles; consulta del histórico completo de auditoría; gestión CRUD de unidades organizativas, restantes catálogos y ubicaciones; gestión completa de documentos, asignaciones y módulos auxiliares; filtros avanzados; automatización empresarial y políticas empresariales de backup/recuperación. La persistencia, catálogos y registros mínimos necesarios para las funciones comprometidas sí forman parte del prototipo.

**Interpretación de alcance:** `Incremento` significa que se construirá durante el proyecto 47GIIN, no necesariamente en el Sprint 1. `Futuro` significa fuera del incremento comprometido para la asignatura. Consulta [docs/PROJECT_BASELINE.md](PROJECT_BASELINE.md) para la matriz de alcance y los criterios rectores.

**Interpretación del requisito de CRUD:** los aproximadamente 15 CRUD corresponden a las entidades del producto completo y su arquitectura. La implementación práctica corresponde aproximadamente al 20 % del producto. La aclaración docente contrastada el 02/01/2027 exige tres CRUD básicos además del de organización, salvo excepción expresamente acordada. Al no constar esa excepción en la propuesta aprobada, se seleccionan PERSONA, INCIDENCIA y TIPO_INCIDENTE, además de ORGANIZACION, manteniendo el circuito y los restantes mínimos. Se incorporan los archivados pendientes y el logotipo configurable; el cambio de alcance queda pendiente de aprobación docente. Cada conjunto de operaciones CRUD sobre una entidad cuenta como un CRUD, no como cuatro.

**Referencia única del modelo de datos:** el diseño existente se documenta en [docs/DATABASE_DESIGN.md](DATABASE_DESIGN.md). La preparación y primera ejecución del esquema SQL son trabajo previo al Sprint 1; las historias que reutilicen esa estructura deben enlazar esta evidencia, sin volver a atribuirse la creación del modelo. Cualquier modificación futura del modelo deberá vincularse a un requisito/historia y registrarse mediante el procedimiento de control de cambios.

## 3. Convenciones de priorización

| Prioridad | Significado |
|---|---|
| Alta | Necesaria para el incremento práctico o sus controles esenciales. |
| Media | Menor urgencia que los elementos de prioridad Alta; se programa después, pero sigue comprometido cuando el alcance es Incremento. |
| Baja | Elemento de visión futura, sin compromiso de implementación actual. |

| Alcance | Significado |
|---|---|
| Incremento | Parte del compromiso práctico. |
| Incremento condicionado | Solo se incorpora si se justifica como necesario para el circuito principal. |
| Futuro | Se conserva en la visión del producto, pero no se compromete en el incremento actual. |

La prioridad y el alcance son atributos distintos: un elemento puede tener prioridad **Baja** y alcance **Futuro**. Los campos correspondientes de GitHub Projects deben reflejar esta distinción.

## 4. Resumen del Product Backlog

| ID | Elemento | Prioridad | Alcance |
|---|---|---|---|
| SAPO-001 | Preparar repositorio, estructura y arquitectura del proyecto | Alta | Incremento |
| SAPO-002 | Configurar conexión del backend con PostgreSQL | Alta | Incremento |
| SAPO-003 | Definir el esquema de persistencia necesario para personas e incidencias | Alta | Incremento |
| SAPO-004 | Implementar inicio de sesión | Alta | Incremento |
| SAPO-005 | Implementar la matriz y el middleware de permisos por perfil | Alta | Incremento |
| SAPO-006 | Registrar una persona ficticia | Alta | Incremento |
| SAPO-007 | Listar, consultar y buscar personas por identificador | Alta | Incremento |
| SAPO-008 | Actualizar los datos permitidos de una persona | Alta | Incremento |
| SAPO-009 | Archivar una persona | Alta | Incremento |
| SAPO-010 | Consultar antecedentes ficticios asociados a una persona, si el flujo lo requiere | Media | Incremento condicionado |
| SAPO-011 | Gestionar antecedentes mediante operaciones completas | Baja | Futuro |
| SAPO-012 | Registrar una incidencia ficticia | Alta | Incremento |
| SAPO-013 | Asociar una o varias personas a una incidencia | Alta | Incremento |
| SAPO-014 | Listar y consultar incidencias | Alta | Incremento |
| SAPO-015 | Actualizar el estado de una incidencia | Alta | Incremento |
| SAPO-016 | Mostrar la ficha integrada de una incidencia y sus personas relacionadas | Media | Incremento |
| SAPO-017 | Gestionar datos generales de la organización (CRUD mínimo) | Alta | Incremento |
| SAPO-018 | Detectar incidencias pendientes de revisión para el proceso automático | Alta | Incremento |
| SAPO-019 | Generar avisos de seguimiento sin duplicados mediante una tarea programada | Alta | Incremento |
| SAPO-020 | Generar el reporte de incidencias por periodo y estado | Alta | Incremento |
| SAPO-021 | Generar el segundo reporte: actividad por tipo y detalle de incidencias | Alta | Incremento |
| SAPO-022 | Consultar la estadística agregada del circuito | Alta | Incremento |
| SAPO-023 | Registrar eventos mínimos de auditoría de las operaciones comprometidas | Media | Incremento |
| SAPO-024 | Consultar el histórico completo de auditoría de forma restringida | Baja | Futuro |
| SAPO-025 | Administrar usuarios y perfiles | Baja | Futuro |
| SAPO-026 | Incorporar filtros avanzados de búsqueda | Baja | Futuro |
| SAPO-027 | Verificar el flujo mediante pruebas funcionales y de integración | Alta | Incremento |
| SAPO-028 | Documentar instalación, configuración y uso del prototipo | Media | Incremento |
| SAPO-029 | Verificar copia y restauración básica de PostgreSQL en entorno de prueba | Alta | Incremento |
| SAPO-030 | Revisar seguridad, privacidad y tratamiento de datos ficticios | Alta | Incremento |
| SAPO-031 | Justificar la normalización del modelo completo en 1FN, 2FN y 3FN | Alta | Incremento |
| SAPO-032 | Modelar las interfaces del 50 % del producto y las salidas | Alta | Incremento |
| SAPO-033 | Verificar la autorización diferenciada por perfil en operaciones reales | Alta | Incremento |
| SAPO-034 | Archivar una incidencia | Alta | Incremento |
| SAPO-035 | Gestionar tipos de incidencia (CRUD mínimo) | Alta | Incremento |
| SAPO-036 | Parametrizar los permisos por perfil | Alta | Incremento |

**Total: 36 elementos.** SAPO-034–036 se incorporan a partir de la revisión del 02/01; SAPO-009 cambia de alcance. La división previa de SAPO-005 se mantiene. La asignación a una iteración se gestiona en GitHub Projects y no cambia la pertenencia de un elemento al Product Backlog.

## 5. Historias de usuario y criterios de aceptación

Los criterios siguientes expresan condiciones observables para considerar aceptado cada elemento cuando se planifique y ejecute. En los elementos futuros son una definición preliminar del resultado esperado; no implican que deban implementarse en el incremento actual.

### SAPO-001 — Preparar repositorio, estructura y arquitectura del proyecto

**Prioridad:** Alta  
**Alcance:** Incremento

**Historia de usuario:** Como responsable del desarrollo, quiero organizar el repositorio y definir su arquitectura inicial, para construir el prototipo sobre una base mantenible.

**Criterios de aceptación:**
- Existe una estructura de carpetas para documentación, frontend, backend y base de datos, aunque no incluya lógica funcional.
- El README describe el proyecto, tecnologías, alcance y forma de trabajo.
- La arquitectura identifica interfaz web, API REST y persistencia, con sus responsabilidades.

### SAPO-002 — Configurar conexión del backend con PostgreSQL

**Prioridad:** Alta  
**Alcance:** Incremento

**Historia de usuario:** Como desarrollador, quiero conectar la API Node.js/Express con PostgreSQL, para persistir y consultar los datos del prototipo.

**Criterios de aceptación:**
- El backend conecta con `sapo_db` usando configuración por variables de entorno.
- Se realiza una consulta de prueba y se gestiona de forma controlada la pérdida de conexión.
- No se guardan credenciales reales en el repositorio ni se muestran en errores.

### SAPO-003 — Definir el esquema de persistencia necesario para personas e incidencias

**Prioridad:** Alta  
**Alcance:** Incremento

**Historia de usuario:** Como analista/desarrollador, quiero definir las entidades y relaciones del circuito, para asegurar que la base de datos responde al alcance práctico.

**Criterios de aceptación:**
- Se identifican las tablas y campos necesarios para personas, incidencias, usuarios/perfiles y sus relaciones.
- Se documentan claves, cardinalidades y restricciones.
- Se diferencia el modelo necesario para el incremento de las entidades de módulos futuros.
- Se identifican las entidades vinculadas cuyos registros deben existir previamente para poder utilizar las operaciones y se define un mecanismo de provisión de datos ficticios iniciales (por ejemplo, scripts SQL de carga o fixtures), documentando dependencias y orden de carga.

### SAPO-004 — Implementar inicio de sesión

**Prioridad:** Alta  
**Alcance:** Incremento

**Historia de usuario:** Como usuario de prueba, quiero iniciar sesión con mis credenciales, para acceder al prototipo de forma autenticada.

**Criterios de aceptación:**
- Un usuario de prueba válido puede autenticarse.
- Las credenciales inválidas no permiten acceder y generan una respuesta controlada.
- Las contraseñas no se almacenan en texto plano y las rutas protegidas exigen autenticación.

### SAPO-005 — Implementar la matriz y el middleware de permisos por perfil

**Prioridad:** Alta  
**Alcance:** Incremento

**Historia de usuario:** Como usuario de prueba, quiero disponer de permisos según mi perfil, para limitar el acceso a operaciones autorizadas.

**Criterios de aceptación de la parte realizada (división del 01/01/2027):**
- Existen dos perfiles ficticios de prueba (ADMINISTRADOR y AGENTE), con una matriz de permisos que diferencia operaciones compartidas y exclusivas.
- Las operaciones del circuito implementadas en Sprint 4 comprueban autenticación y permiso en el servidor.
- El middleware permite o deniega los permisos asignados, con pruebas unitarias de autorización (incluida denegación 403) y pruebas HTTP de las operaciones comunes y del acceso sin identidad.

La acreditación HTTP de la denegación a un perfil en una operación de negocio real, criterio original pendiente, se traslada a SAPO-033 (#57). Los criterios originales permanecen recogidos en el registro de división; el alcance funcional no se reduce.

### SAPO-006 — Registrar una persona ficticia

**Prioridad:** Alta  
**Alcance:** Incremento

**Historia de usuario:** Como usuario autorizado, quiero registrar una persona ficticia, para disponer de sus datos para asociarla a incidencias.

**Criterios de aceptación:**
- Se puede registrar una persona con los campos obligatorios definidos.
- Los datos se validan antes de persistirse.
- La persona se guarda y se evita duplicar su identificador único.

### SAPO-007 — Listar, consultar y buscar personas por identificador

**Prioridad:** Alta  
**Alcance:** Incremento

**Historia de usuario:** Como usuario autorizado, quiero listar personas y buscar una por identificador, para localizar un registro ficticio.

**Criterios de aceptación:**
- Se obtiene un listado de personas con campos permitidos.
- Se puede consultar por identificador único.
- Una búsqueda sin coincidencias devuelve un resultado vacío controlado.

### SAPO-008 — Actualizar los datos permitidos de una persona

**Prioridad:** Alta  
**Alcance:** Incremento

**Historia de usuario:** Como usuario autorizado, quiero modificar los datos editables de una persona, para mantener actualizado el registro.

**Criterios de aceptación:**
- Se modifican únicamente los campos autorizados y editables.
- Los cambios se validan y persisten en PostgreSQL.
- El DNI es inmutable tras el alta según la regla del esquema; no se modifica mediante esta operación ordinaria.
- Se respeta la unicidad del DNI normalizado.

### SAPO-009 — Archivar una persona

**Prioridad:** Alta  
**Alcance:** Incremento

**Historia de usuario:** Como usuario gestor, quiero archivar una persona, para conservar su información sin eliminarla físicamente.

**Criterios de aceptación:**
- Solo perfiles autorizados pueden archivar.
- El archivo marca el registro como inactivo sin borrar sus datos.
- Las consultas ordinarias distinguen registros archivados y se conservan sus relaciones.

### SAPO-010 — Consultar antecedentes ficticios asociados a una persona

**Prioridad:** Media  
**Alcance:** Incremento condicionado

**Historia de usuario:** Como usuario autorizado, quiero consultar antecedentes ficticios de una persona cuando sean necesarios para completar el circuito práctico, para disponer de contexto adicional sin ampliar innecesariamente el alcance.

**Criterios de aceptación:**
- La consulta solo se incorpora si se justifica como necesaria para completar un flujo comprometido.
- Los antecedentes son exclusivamente ficticios y están vinculados a la persona seleccionada.
- La consulta es de solo lectura y respeta el permiso del perfil correspondiente; la autorización se comprueba en backend.
- Si no se necesita para completar el circuito principal, no se implementa en el incremento. El CRUD completo de antecedentes queda fuera.

### SAPO-011 — Gestionar antecedentes mediante operaciones completas

**Prioridad:** Baja  
**Alcance:** Futuro

**Historia de usuario:** Como usuario gestor, quiero crear, consultar, modificar y archivar antecedentes, para gestionar el módulo completo de antecedentes.

**Criterios de aceptación:**
- Se definen operaciones de alta, consulta, modificación y archivo.
- Las operaciones validan datos y mantienen relaciones con personas.
- El módulo queda fuera del incremento práctico actual.

### SAPO-012 — Registrar una incidencia ficticia

**Prioridad:** Alta  
**Alcance:** Incremento

**Historia de usuario:** Como usuario autorizado, quiero registrar una incidencia ficticia, para iniciar el circuito operativo principal.

**Criterios de aceptación:**
- Se crea una incidencia con título, descripción, fecha y referencias válidas a organización y tipo de incidente; la ubicación es opcional.
- La organización, el tipo y la ubicación (cuando se indique) deben existir y estar activos.
- El estado inicial lo fija el servidor/base de datos como `REGISTRADO`; el cliente no puede elegirlo.
- El identificador se genera en PostgreSQL y se respetan las claves foráneas y restricciones.

### SAPO-013 — Asociar una o varias personas a una incidencia

**Prioridad:** Alta  
**Alcance:** Incremento

**Historia de usuario:** Como usuario autorizado, quiero asociar personas ficticias a una incidencia, para reflejar quién está relacionado con el hecho.

**Criterios de aceptación:**
- Una incidencia activa y no terminal puede asociarse a una o varias personas existentes y activas.
- La relación queda persistida y se recupera al consultar la incidencia.
- Se registra uno de los tipos de vinculación permitidos por el esquema.
- Se evitan relaciones duplicadas activas y referencias inexistentes; las vinculaciones se archivan lógicamente, no se eliminan físicamente.

### SAPO-014 — Listar y consultar incidencias

**Prioridad:** Alta  
**Alcance:** Incremento

**Historia de usuario:** Como usuario autorizado, quiero listar incidencias y consultar su detalle, para realizar el seguimiento operativo.

**Criterios de aceptación:**
- Se obtiene un listado con información resumida autorizada.
- Se consulta el detalle mediante identificador.
- Las incidencias inexistentes o no accesibles producen una respuesta controlada.

### SAPO-015 — Actualizar el estado de una incidencia

**Prioridad:** Alta  
**Alcance:** Incremento

**Historia de usuario:** Como usuario autorizado, quiero cambiar el estado de una incidencia, para reflejar su evolución.

**Criterios de aceptación:**
- Los perfiles autorizados pueden cambiar el estado de una incidencia existente y activa.
- Solo se aceptan estados y transiciones definidos en el catálogo; un estado terminal no puede reabrirse.
- El cambio y su evento de auditoría `STATE_CHANGE` se guardan en una única transacción, con el estado anterior y el nuevo en los campos JSONB acordados.
- Las transiciones no permitidas se rechazan y no dejan un cambio ni un evento parcial.

### SAPO-016 — Mostrar la ficha integrada de una incidencia y sus personas relacionadas

**Prioridad:** Media  
**Alcance:** Incremento

**Historia de usuario:** Como usuario autorizado, quiero consultar una ficha integrada de incidencia y personas, para comprender el registro en una sola consulta.

**Criterios de aceptación:**
- La ficha muestra datos principales, estado y personas relacionadas.
- La información se recupera de los registros persistidos y refleja sus cambios.
- Se respetan permisos y se representa correctamente la ausencia de personas relacionadas.

### SAPO-017 — Gestionar datos generales de la organización (CRUD mínimo)

**Prioridad:** Alta  
**Alcance:** Incremento

**Historia de usuario:** Como usuario autorizado de administración, quiero crear, consultar, modificar y archivar los datos generales ficticios de la organización, para utilizarlos en las cabeceras y los informes del prototipo.

**Criterios de aceptación:**
- Se pueden crear y consultar/listar los datos generales de la organización ficticia.
- Se pueden modificar los campos permitidos y archivar o desactivar lógicamente un dato obsoleto.
- El archivado se rechaza si la organización mantiene unidades activas, historiales de pertenencia abiertos, incidentes activos o asignaciones activas a unidades de esa organización.
- Se configura una referencia de logotipo ficticio validada y persistida; las cabeceras e informes utilizan la configuración.
- Los datos se persisten en PostgreSQL y se validan en servidor.
- Este alcance no incluye el CRUD completo de unidades organizativas, que se mantiene como evolución futura.

### SAPO-018 — Detectar incidencias pendientes de revisión para el proceso automático

**Prioridad:** Alta  
**Alcance:** Incremento

**Historia de usuario:** Como responsable del sistema, quiero que una tarea programada identifique incidencias que lleven en estado pendiente más de un umbral configurable, para activar su seguimiento sin intervención manual.

**Criterios de aceptación:**
- El proceso identifica solo incidencias activas que permanecen en el estado de revisión definido durante el umbral configurado.
- Cada cambio de estado realizado por la API inserta, en la misma transacción, una cabecera en `AUDITORIA` y una línea en `AUDITORIA_CAMPO` para el campo `estado`, con los indicadores de presencia y los valores anterior/nuevo.
- El tiempo se calcula desde el `fecha_evento` del último evento `STATE_CHANGE` cuyo detalle tenga `nombre_campo='estado'`, `nuevo_presente=TRUE` y `valor_nuevo=to_jsonb('PENDIENTE'::TEXT)`, siempre que la incidencia continúe en ese estado. No se usa `fecha_modificacion` general.
- Si una incidencia figura como pendiente pero carece del evento de transición necesario, el proceso no debe inventar una fecha ni emitir el aviso; debe dejar constancia de una inconsistencia para revisión.
- La regla y el umbral quedan documentados y son verificables con fechas controladas.
- La detección por sí sola no altera el estado de la incidencia.

**Contrato de persistencia:** la cabecera y el detalle se insertan dentro de la misma transacción que el cambio de estado. Los valores JSONB de AUDITORIA_CAMPO son escalares; objetos y arrays no están permitidos.

### SAPO-019 — Generar avisos de seguimiento sin duplicados mediante una tarea programada

**Prioridad:** Alta  
**Alcance:** Incremento

**Historia de usuario:** Como responsable de seguimiento, quiero que el proceso automático cree un registro de aviso vinculado a la incidencia que supera el umbral, para dejar constancia y evitar duplicidades.

**Criterios de aceptación:**
- Cuando una incidencia cumple la condición de SAPO-018, el proceso crea un aviso con `origen='AUTOMATICO'`, vinculado a ella y con clave de deduplicación no nula.
- Antes de insertarlo, comprueba si ya existe un aviso equivalente; el índice único de `clave_deduplicacion` es la última defensa frente a duplicados.
- Un aviso nuevo comienza en estado `PENDIENTE` y sin usuario responsable ni fecha de gestión.
- Cada ejecución se registra en `EJECUCION_PROCESO` con un identificador idempotente.
- El aviso queda persistido y puede consultarse desde la ficha o el reporte correspondiente.
- El proceso se ejecuta sin intervención manual una vez configurado y no envía mensajes ni comunicaciones externas.

### SAPO-020 — Generar el reporte de incidencias por periodo y estado

**Prioridad:** Alta  
**Alcance:** Incremento

**Historia de usuario:** Como responsable del sistema, quiero obtener un listado de incidencias por periodo y estado, para analizar la actividad del circuito implementado.

**Criterios de aceptación:**
- El reporte permite seleccionar un periodo y uno o varios estados dentro de los filtros básicos definidos.
- Los resultados y totales corresponden con las incidencias persistidas y los filtros seleccionados.
- Se controla el caso sin resultados y se respetan los permisos de acceso.
- Los datos del reporte se verifican con un conjunto de prueba conocido.

### SAPO-021 — Generar el segundo reporte: actividad por tipo y detalle de incidencias

**Prioridad:** Alta  
**Alcance:** Incremento

**Historia de usuario:** Como responsable del sistema, quiero consultar la actividad agrupada por tipo de incidente y acceder al detalle de un incidente, para conocer su contexto operativo y las personas relacionadas.

**Criterios de aceptación:**
- El reporte agrupa la actividad por tipo de incidente y presenta totales verificables.
- Desde el resultado se puede consultar el detalle de la incidencia seleccionada, incluyendo sus personas vinculadas y los datos de seguimiento permitidos.
- No se muestran campos no autorizados ni datos sensibles innecesarios.
- El resultado se contrasta con datos de prueba conocidos.

### SAPO-022 — Consultar la estadística agregada del circuito

**Prioridad:** Alta  
**Alcance:** Incremento

**Historia de usuario:** Como responsable del sistema, quiero consultar un indicador estadístico agregado de las incidencias, para obtener una visión resumida del circuito.

**Criterios de aceptación:**
- Se implementa al menos un conteo de incidencias por tipo o estado en un periodo seleccionado.
- La fórmula, origen de datos y filtros quedan documentados.
- Los valores se contrastan con un conjunto de prueba conocido.
- Se presentan datos agregados y no se exponen datos personales innecesarios.

### SAPO-023 — Registrar eventos mínimos de auditoría de las operaciones comprometidas

**Prioridad:** Media  
**Alcance:** Incremento

**Historia de usuario:** Como responsable del proyecto, quiero registrar las acciones relevantes sobre personas, incidencias, organización y seguimiento, para mantener la trazabilidad del prototipo.

**Criterios de aceptación:**
- Se registran, como mínimo, usuario u origen, fecha/hora, acción, entidad afectada e identificador del registro cuando proceda.
- Para modificaciones relevantes se conservan valores anteriores y posteriores de los campos permitidos, excluyendo contraseñas, tokens, secretos y datos sensibles innecesarios.
- Los eventos se almacenan de forma append-only y no se modifican ni eliminan desde las operaciones ordinarias.
- La auditoría avanzada de todo el producto queda fuera del incremento.

### SAPO-024 — Consultar el histórico completo de auditoría de forma restringida

**Prioridad:** Baja  
**Alcance:** Futuro

**Historia de usuario:** Como administrador autorizado, quiero consultar el histórico completo de auditoría, para revisar las operaciones registradas en el producto.

**Criterios de aceptación:**
- La consulta permite filtros por periodo, usuario, entidad y tipo de acción.
- Solo perfiles expresamente autorizados pueden acceder; la autorización se comprobaría en el backend.
- Se devuelven solo los datos necesarios y nunca se exponen contraseñas, tokens o secretos.
- La consulta completa del histórico no forma parte del mínimo funcional del 20 %; el prototipo sí conservará registros mínimos de acciones relevantes conforme a SAPO-023.

### SAPO-025 — Administrar usuarios y perfiles

**Prioridad:** Baja  
**Alcance:** Futuro

**Historia de usuario:** Como administrador, quiero gestionar usuarios y perfiles, para administrar las cuentas del producto completo.

**Criterios de aceptación:**
- Se definen operaciones para crear, consultar, modificar y desactivar usuarios y perfiles.
- Se aplican restricciones para evitar asignaciones inválidas o ausencia de administrador.
- La administración completa queda como visión futura; el incremento requiere solo perfiles de prueba.

### SAPO-026 — Incorporar filtros avanzados de búsqueda

**Prioridad:** Baja  
**Alcance:** Futuro

**Historia de usuario:** Como usuario autorizado, quiero combinar varios criterios de búsqueda, para localizar registros con precisión.

**Criterios de aceptación:**
- Se documentan criterios combinables y su comportamiento.
- Los filtros se aplican en el servidor y validan los valores recibidos.
- La búsqueda respeta permisos y queda fuera del incremento actual.

### SAPO-027 — Verificar el flujo mediante pruebas funcionales y de integración

**Prioridad:** Alta  
**Alcance:** Incremento

**Historia de usuario:** Como responsable de calidad/desarrollador, quiero verificar el circuito con pruebas reproducibles, para demostrar que el incremento cumple los requisitos.

**Criterios de aceptación:**
- Se prueban los flujos principales de personas, incidencias, asociación y cambio de estado.
- Se prueban errores relevantes: datos inválidos, identificadores inexistentes y permisos insuficientes.
- Las pruebas de integración verifican persistencia en PostgreSQL y sus resultados quedan documentados.

### SAPO-028 — Documentar instalación, configuración y uso del prototipo

**Prioridad:** Media  
**Alcance:** Incremento

**Historia de usuario:** Como desarrollador/evaluador, quiero disponer de instrucciones para preparar y ejecutar el prototipo, para facilitar su revisión y demostración académica.

**Criterios de aceptación:**
- Se enumeran requisitos previos y versiones tecnológicas.
- Se documentan configuración de PostgreSQL, variables de entorno, dependencias y arranque a medida que estén implementados.
- Se proporciona un ejemplo de configuración sin credenciales reales y pasos reproducibles.

### SAPO-029 — Verificar copia y restauración básica de PostgreSQL en entorno de prueba

**Prioridad:** Alta  
**Alcance:** Incremento

**Historia de usuario:** Como responsable del prototipo, quiero disponer de un procedimiento básico de copia y restauración y verificarlo en una base aislada, para demostrar la recuperación de la persistencia.

**Criterios de aceptación:**
- Se documentan los comandos/procedimiento de copia y restauración adecuados al entorno académico.
- Se realiza una copia de una base de prueba y se restaura en una instancia limpia o aislada.
- Tras restaurar, se verifican recuentos y relaciones relevantes.
- La prueba nunca se realiza sobre datos reales ni sobrescribe la base local de trabajo.
- La automatización empresarial y las políticas avanzadas de backup quedan fuera del incremento.

### SAPO-030 — Revisar seguridad, privacidad y tratamiento de datos ficticios

**Prioridad:** Alta  
**Alcance:** Incremento

**Historia de usuario:** Como responsable del proyecto, quiero aplicar criterios básicos de seguridad y privacidad, para evitar exposición de secretos y preservar el carácter académico.

**Criterios de aceptación:**
- Se utilizan exclusivamente datos ficticios; no hay conexiones a sistemas institucionales reales.
- Las credenciales y secretos se excluyen del código y del control de versiones.
- Se documentan autenticación, permisos, validación de entradas, errores y limitación de uso fuera de producción.

### SAPO-031 — Justificar la normalización del modelo completo en 1FN, 2FN y 3FN

**Prioridad:** Alta  
**Alcance:** Incremento

**Historia de usuario:** Como analista/desarrollador, quiero justificar formalmente las tres primeras formas normales del modelo de datos completo, para acreditar el requisito de diseño de la asignatura.

**Criterios de aceptación:**
- Se documentan las 25 relaciones del esquema canónico actualizado, sus atributos, claves primarias/candidatas y dependencias funcionales relevantes.
- Se justifica, relación por relación, el cumplimiento de 1FN, 2FN y 3FN o se identifican y corrigen las excepciones.
- Se explica el tratamiento de los valores JSONB de AUDITORIA_CAMPO: cada celda debe contener un valor escalar y el esquema debe rechazar objetos y arrays. EJECUCION_PROCESO no conserva un resultado JSONB genérico.
- El análisis se contrasta con el SQL de referencia y queda enlazado desde DATABASE_DESIGN.md.
- La migración versionada conserva los snapshots escalares y aborta sin pérdida de datos si encuentra valores anidados o resultados de ejecución no nulos.
- La batería de pruebas valida el esquema nuevo y la migración en bases temporales; no se aplica a la base activa sin prueba previa sobre una copia restaurada.

### SAPO-032 — Modelar las interfaces del 50 % del producto y las salidas

**Prioridad:** Alta  
**Alcance:** Incremento

**Historia de usuario:** Como responsable del diseño, quiero modelar las interfaces de usuario de al menos el 50 % del producto y sus salidas principales, para cumplir los requisitos de diseño y facilitar la implementación.

**Criterios de aceptación:**
- Existe un inventario de pantallas previstas para el producto completo y se identifica de forma explícita cuáles forman el 50 % modelado.
- Se modelan los flujos principales de personas, incidencias, autenticación/permisos, organización, seguimiento e informes/estadística que correspondan al alcance.
- Se representan estados, campos, acciones, validaciones, navegación y restricciones de visibilidad por perfil.
- Se modelan las salidas de los dos reportes y de la estadística, con campos y filtros.
- Los prototipos/diseños se enlazan desde la documentación y se mantienen coherentes con el Product Backlog y el modelo de datos.

### SAPO-033 — Verificar la autorización diferenciada por perfil en operaciones reales

**Prioridad:** Alta  
**Alcance:** Incremento

**Historia de usuario:** Como responsable del prototipo, quiero que una operación reservada al perfil ADMINISTRADOR pueda ejecutarse con ese perfil y sea denegada a AGENTE, para acreditar que los permisos diferenciados se aplican de forma efectiva a las funcionalidades reales del sistema.

**Criterios de aceptación:**
- Una operación de negocio real incluida en el alcance, con permiso exclusivo de ADMINISTRADOR, está protegida por autenticación y autorización en el servidor (por ejemplo, una operación de gestión de organización prevista en SAPO-017, #17).
- Un ADMINISTRADOR autenticado puede ejecutar esa operación mediante la API con datos ficticios válidos; un AGENTE autenticado recibe HTTP 403 y no se produce la modificación solicitada.
- Se verifica que las operaciones compartidas entre ambos perfiles y el rechazo de solicitudes sin autenticación siguen funcionando correctamente.
- Se documentan las pruebas HTTP y la comprobación de ausencia de efectos no autorizados.

**Procedencia:** división de SAPO-005 (#5) acordada el 01/01/2027 al revisar el Sprint 4. La matriz y el middleware de permisos ya están implementados; esta historia conserva la parte funcional pendiente de acreditar, sin ampliar el alcance original ni introducir una ruta artificial. Candidata a Sprint 5; su asignación y estimación se determinan en la planificación.

### SAPO-034 — Archivar una incidencia

**Prioridad:** Alta  
**Alcance:** Incremento

**Historia de usuario:** Como usuario autorizado, quiero archivar una incidencia ficticia, para conservar el registro histórico sin mantenerlo en la actividad ordinaria.

**Criterios de aceptación:**
- El archivo lógico conserva la identidad, datos, asociaciones y auditoría; no hay borrado físico.
- Se respetan las dependencias, restricciones de integridad y permisos; los casos no autorizados o incompatibles se rechazan sin efectos parciales.
- La consulta ordinaria diferencia registros activos y archivados; se verifica por HTTP y SQL con datos ficticios.

**Estimación inicial:** 1 h (Sprint 5). Incorporación acordada el 02/01/2027 tras revisar los mínimos docentes. Pendiente de validación docente.

**Issue:** [#58](https://github.com/Zanguango/SAPO/issues/58)

### SAPO-035 — Gestionar tipos de incidencia (CRUD mínimo)

**Prioridad:** Alta  
**Alcance:** Incremento

**Historia de usuario:** Como usuario autorizado de administración, quiero crear, consultar, modificar y archivar los tipos de incidencia del catálogo, para mantener las opciones del circuito sin cambiar el código.

**Criterios de aceptación:**
- Se utilizan la entidad TIPO_INCIDENTE existente y sus datos iniciales; alta, listado/detalle, edición de campos permitidos y archivo lógico con persistencia.
- Se validan obligatoriedad, unicidad y referencias en servidor; no se archiva un tipo con incidencias activas dependientes.
- Las opciones activas se reflejan en el formulario de incidencia; se conservan las referencias históricas y se comprueba la denegación a perfiles no autorizados.

**Estimación inicial:** 3 h (Sprint 5). Incorporación acordada el 02/01/2027 tras revisar los mínimos docentes. Pendiente de validación docente.

**Issue:** [#59](https://github.com/Zanguango/SAPO/issues/59)

### SAPO-036 — Parametrizar los permisos por perfil

**Prioridad:** Alta  
**Alcance:** Incremento

**Historia de usuario:** Como responsable de administración del prototipo, quiero que la asignación de permisos a los perfiles se configure en la base de datos, para modificar las autorizaciones sin cambiar el código de aplicación.

**Criterios de aceptación:**
- Se modela el catálogo de permisos y su relación N:M con perfiles; la carga inicial reproduce la matriz de permisos vigente.
- El backend consulta la asignación persistida y deniega por defecto permisos no asignados, sin confiar en el cliente.
- Se comprueba un cambio controlado de asignación sin editar código y la autorización diferenciada de SAPO-033; se mantienen los controles de acceso y los secretos fuera del repositorio.
- Los cambios estructurales se migran y validan sobre una copia aislada antes de la promoción a sapo_db; no se implementa la administración completa de usuarios y perfiles.

**Estimación inicial:** 2,5 h (Sprint 5). Incorporación acordada el 02/01/2027 tras revisar los mínimos docentes. Pendiente de validación docente.

**Issue:** [#60](https://github.com/Zanguango/SAPO/issues/60)

## 6. Desglose técnico orientativo

1. Preparación del entorno y de la conexión Node.js/Express–PostgreSQL.
2. Preparación reproducible de datos ficticios y catálogos necesarios.
3. Implementación de autenticación y permisos básicos con perfiles de prueba.
4. CRUD mínimo de personas e implementación del circuito de incidencias asociadas.
5. CRUD mínimo de datos generales de la organización.
6. Proceso programado de detección de pendientes y creación idempotente de avisos.
7. Reporte por periodo/estado, segundo reporte por tipo con detalle y estadística agregada.
8. Registro mínimo de auditoría de acciones relevantes.
9. Pruebas unitarias, de integración y funcionales; copia/restauración de PostgreSQL en entorno aislado.
10. Modelado de interfaces del 50 % de las pantallas y de las salidas de reporte.
11. Justificación formal de 1FN, 2FN y 3FN del modelo global.
12. Documentación, seguridad y demostración académica.

## 7. Tecnologías y organización

- **Backend:** JavaScript con Node.js y Express para una API REST.
- **Frontend:** HTML, CSS y JavaScript.
- **Persistencia:** PostgreSQL.
- **Arquitectura:** cliente-servidor por capas: interfaz web, API REST y persistencia.
- **Control de versiones:** Git y GitHub.
- **Seguimiento:** GitHub Projects, con estados, prioridad, alcance e iteraciones.
- **Metodología:** Scrum adaptado al trabajo individual (Single Scrum), con planificación, seguimiento, revisión del incremento y retrospectiva.

## 8. Criterios generales de aceptación del incremento

- El sistema utiliza exclusivamente datos ficticios y no se conecta a servicios institucionales reales.
- Se completa el circuito de alta, listado, consulta y modificación de personas y el circuito de registro/consulta/actualización de estado de incidencias relacionadas.
- Se implementa el CRUD mínimo de datos generales de la organización.
- Existe inicio de sesión y al menos dos perfiles de prueba con permisos diferenciados, comprobados en backend.
- El proceso programado detecta incidencias pendientes tras un umbral y crea avisos de seguimiento sin duplicados ni comunicaciones externas.
- Se generan dos reportes (periodo/estado y actividad por tipo con detalle) y al menos una estadística agregada del circuito.
- Se registran las acciones relevantes de las operaciones comprometidas, excluyendo secretos y datos sensibles innecesarios; la consulta del histórico completo queda fuera del incremento.
- Las entradas se validan y los errores se gestionan sin dejar datos inconsistentes.
- Las pruebas verifican los flujos principales, errores y restauración de una copia en entorno aislado.
- La documentación permite preparar, configurar y ejecutar el prototipo.

## 9. Gestión y trazabilidad

El repositorio contiene el código y la documentación versionada. GitHub Issues representa cada elemento mediante su identificador SAPO; GitHub Projects permite priorizar, clasificar por alcance, reflejar el estado y asignar iteraciones. La planificación de cada sprint concretará tareas, responsable, criterios aplicables y resultados esperados.

- [Repositorio](https://github.com/Zanguango/SAPO)
- [Documento del Product Backlog](https://github.com/Zanguango/SAPO/blob/main/docs/PRODUCT_BACKLOG.md)
- [Tablero de gestión](https://github.com/users/Zanguango/projects/1)

La selección de historias podrá revisarse en la planificación, manteniendo como prioridad el circuito principal y evitando ampliar el alcance sin justificación.

### Revisión de coherencia con GitHub Projects — 28/11/2026

El Product Backlog de este documento prevalece como referencia de prioridad y alcance. En la revisión del tablero se localizaron campos `Prioridad` y `Alcance` que no reflejan esta tabla:

| Issue / historia | Prioridad que debe figurar | Alcance que debe figurar |
|---|---|---|
| #17 / SAPO-017 — Datos de organización | Alta | Incremento |
| #18 / SAPO-018 — Detección de pendientes | Alta | Incremento |
| #19 / SAPO-019 — Avisos de seguimiento | Alta | Incremento |
| #20 / SAPO-020 — Reporte por periodo/estado | Alta | Incremento |
| #41 / SAPO-021 — Reporte por tipo/detalle | Alta | Incremento |
| #42 / SAPO-022 — Estadística | Alta | Incremento |
| #43 / SAPO-023 — Auditoría mínima | Media | Incremento |
| #49 / SAPO-029 — Copia/restauración | Media | Incremento |
| #52 / SAPO-031 — Normalización 1FN–3FN | Alta | Incremento |
| #53 / SAPO-032 — Interfaces del 50 % y salidas | Alta | Incremento |

Las issues #52 y #53 deben conservarse abiertas. La tarea técnica #51 está relacionada con la provisión reproducible de catálogos y se incorpora a la propuesta de Sprint 2, pero no es una historia adicional del total de 32 elementos del Product Backlog. En la revisión del campo `Sprint` se localizaron #51, #54, #55 y #56 asignadas a Sprint 1, aunque ninguna pertenece a las cuatro historias del Sprint Backlog aprobado: retirar esas cuatro asignaciones; proponer #51 para Sprint 2 tras la aprobación y dejar #54–56 sin iteración. Confirmar que #1, #3, #48 y #50 permanecen en Sprint 1. La asignación de iteraciones se realiza en GitHub Projects y no altera el alcance global.

### Actualización de estado de SAPO-031 y SAPO-032 — 18/12/2026

La instrucción histórica de la revisión del 28/11/2026 de conservar abiertas las issues #52 y #53 queda superada por el cierre de sus criterios de aceptación y evidencias el 18/12/2026:

- **SAPO-031 (#52):** cerrada internamente. La matriz cubre 25/25 relaciones y 191/191 columnas del SQL canónico, con justificación separada de 1FN, 2FN y 3FN. La migración JSONB está versionada, CI #36 pasó y el ensayo local en copia restaurada terminó correctamente. La base activa `sapo_db` no recibió el cambio.
- **SAPO-032 (#53):** cerrada internamente. Se inventariaron 28 vistas y se modelaron 14 (50,0 %), con flujos, roles propuestos, campos, validaciones, 14 wireframes y salidas de dos informes y una estadística.

Ambos cierres son internos y no anticipan una calificación ni aprobación docente. Las dos historias siguen formando parte del total de 32 historias del Product Backlog; las tareas técnicas #51 y #54–#56 no se cuentan como historias.


### Estado del Product Backlog — 01/01/2027

La revisión de las issues oficiales confirma siete historias cerradas de las 32 definidas (21,9 % por recuento simple), sin incluir tareas técnicas ni duplicados archivados. Las historias #4–#7, #12–#14 y #16 del Sprint 4 figuran abiertas. La implementación de SAPO-004, 006, 007 y 012 cuenta con evidencia técnica local, y SAPO-013, 014 y 016 con evidencia integrada aislada, 25/25 comprobaciones de circuito en Windows y consulta visual de la ficha integrada en Chrome. SAPO-005 requiere todavía una operación real diferenciada por perfil. La revisión de criterios de aceptación y la decisión formal sobre el cierre corresponden al cierre de la iteración; no se modifican el alcance ni la prioridad de las historias. La [planificación](SPRINT_4_PLAN.md) y el [registro técnico](SPRINT_4_TECHNICAL_LOG.md) recogen las evidencias del incremento.

### Cierre interno del Sprint 4 y división de SAPO-005 — 01/01/2027

Se revisaron los criterios originales de las ocho historias comprometidas. Se cerraron SAPO-004, 006, 007, 012, 013, 014 y 016 con evidencia técnica y funcional, y se descompuso SAPO-005. La parte de implementación de la matriz y middleware se cerró como #5; la acreditación HTTP de una operación exclusiva de ADMINISTRADOR, denegada a AGENTE sin efectos no autorizados, se conserva como SAPO-033 ([#57](https://github.com/Zanguango/SAPO/issues/57)), candidata a Sprint 5 junto a SAPO-017. La división conserva los criterios originales: existencia de dos perfiles diferenciados, verificación de permisos en el servidor y denegación de acceso a un perfil sin permiso.

El Product Backlog pasa de 32 a 33 historias sin añadir alcance funcional. El cierre interno queda en **15/33 historias (45,5 %)** por recuento no ponderado, frente a 7/32 (21,9 %) al cierre anterior. La variación de denominador se debe exclusivamente a la división, por lo que no representa un aumento proporcional de funcionalidades. Las tareas técnicas y duplicados archivados no cuentan. Las historias cerradas son SAPO-001–007, 012–014, 016, 028, 030–032. SAPO-033 permanece abierta. El campo Sprint y los estados de GitHub Projects quedan sujetos a la actualización del responsable. La revisión no equivale a aprobación docente.


### Revisión del alcance práctico — 02/01/2027

La revisión del alcance incorpora los mínimos aclarados por el profesor. SAPO-009 (#9) se reclasifica como Alta / Incremento; se añaden SAPO-034 (#58), SAPO-035 (#59) y SAPO-036 (#60). Se amplía SAPO-017 (#17) con el logotipo configurable y SAPO-029 (#49) pasa a prioridad Alta para asegurar la validación de recuperación. El cierre histórico del Sprint 4 permanece en 15/33; el punto de partida revisado es 15/36 (41,7 % por recuento no ponderado). Se planifican dieciséis historias y seis subtareas técnicas agrupadas en #61, con 33,5 h estimadas y 5,5 h de margen. Las tareas técnicas no cuentan como historias. La asignación de las 16 historias y la tarea técnica #61 a Sprint 5 se verificó el 02/01; aprobación docente pendiente. No se modifica la versión funcional del Sprint 4.
