# Matriz de normalización del modelo de datos — S.A.P.O.

**Proyecto:** S.A.P.O. — Sistema Avanzado Policial Operativo  
**Asignatura:** Proyecto de Ingeniería de Software (47GIIN) — VIU  
**Revisión inicial:** 15/12/2026  
**Última actualización:** 18/12/2026  
**Fuente SQL contrastada:** `database/schema/SAPO_SCHEMA.sql`  
**SHA del esquema revisado:** `e3594567dbcb5eccb80bdca4da58e2ac4dabb5f6`  
**Documento de diseño relacionado:** [DATABASE_DESIGN.md](DATABASE_DESIGN.md)  
**Historia asociada:** [SAPO-031 (#52)](https://github.com/Zanguango/SAPO/issues/52)

## 1. Objetivo y forma de trabajo

Este documento recoge la revisión formal de las tres primeras formas normales del modelo relacional de S.A.P.O. La revisión se hace sobre el SQL canónico versionado, no sobre una reconstrucción posterior de la base activa.

Para cada relación se registrarán:
- atributos y dominios/tipos;
- clave primaria y claves candidatas declaradas;
- claves foráneas que permiten entender las relaciones entre entidades;
- dependencias funcionales relevantes;
- análisis de 1FN, 2FN y 3FN;
- excepciones, supuestos o decisiones que deban justificarse.

La presencia de una PK, FK, índice o restricción no demuestra por sí sola el cumplimiento de las formas normales. Las conclusiones se cerrarán después de revisar las dependencias funcionales reales y las claves candidatas.

## 2. Inventario contrastado de las 24 relaciones

El inventario del documento `DATABASE_DESIGN.md` coincide con las 24 sentencias `CREATE TABLE` de `database/schema/SAPO_SCHEMA.sql`.

| Nº | Área | Relación | Revisión de atributos y claves |
|---:|---|---|---|
| 1 | Organización, unidades y acceso | `ORGANIZACION` | Análisis inicial documentado |
| 2 | Organización, unidades y acceso | `UNIDAD_ORGANIZATIVA` | Análisis inicial documentado |
| 3 | Organización, unidades y acceso | `PERFIL` | Análisis inicial documentado |
| 4 | Organización, unidades y acceso | `USUARIO` | Análisis inicial documentado |
| 5 | Organización, unidades y acceso | `HISTORIAL_PERTENENCIA_ORGANIZATIVA` | Análisis inicial documentado |
| 6 | Organización, unidades y acceso | `HISTORIAL_UNIDAD_USUARIO` | Análisis inicial documentado |
| 7 | Organización, unidades y acceso | `HISTORIAL_PERFIL_USUARIO` | Análisis inicial documentado |
| 8 | Personas y antecedentes | `PERSONA` | Análisis inicial documentado |
| 9 | Personas y antecedentes | `TIPO_ANTECEDENTE` | Análisis inicial documentado |
| 10 | Personas y antecedentes | `ANTECEDENTE` | Análisis inicial documentado |
| 11 | Incidentes y catálogos | `TIPO_INCIDENTE` | Análisis inicial documentado |
| 12 | Incidentes y catálogos | `ESTADO_INCIDENTE` | Análisis inicial documentado |
| 13 | Incidentes y catálogos | `TRANSICION_ESTADO_INCIDENTE` | Análisis inicial documentado |
| 14 | Incidentes y catálogos | `UBICACION` | Análisis inicial documentado |
| 15 | Incidentes y catálogos | `INCIDENTE` | Análisis inicial documentado |
| 16 | Incidentes y catálogos | `VINCULACION_PERSONA_INCIDENTE` | Análisis inicial documentado |
| 17 | Operación y trazabilidad | `ASIGNACION_INCIDENTE` | Análisis inicial documentado |
| 18 | Operación y trazabilidad | `DOCUMENTO_ASOCIADO` | Análisis inicial documentado |
| 19 | Operación y trazabilidad | `AVISO_SEGUIMIENTO` | Análisis inicial documentado |
| 20 | Operación y trazabilidad | `AUDITORIA` | Análisis inicial documentado; 1FN condicionada por JSONB |
| 21 | Procesos y alertas técnicas | `EJECUCION_PROCESO` | Análisis inicial documentado; 1FN condicionada por JSONB |
| 22 | Procesos y alertas técnicas | `ALERTA_TECNICA` | Análisis inicial documentado |
| 23 | Procesos y alertas técnicas | `ACTUACION_ALERTA` | Análisis inicial documentado |
| 24 | Procesos y alertas técnicas | `CONFIGURACION_UMBRAL` | Análisis inicial documentado |

## 3. Revisión inicial de atributos y claves

Esta primera pasada registra las columnas y las claves que aparecen en el SQL. Las dependencias funcionales se consideran iniciales y deben confirmarse contra las reglas de negocio y las restricciones del esquema.

### 3.1. ORGANIZACION

**Atributos del SQL:**

| Atributo | Tipo | Nulabilidad / observación |
|---|---|---|
| `id_organizacion` | BIGINT IDENTITY | PK, NOT NULL |
| `nombre` | VARCHAR(150) | NOT NULL, UNIQUE |
| `descripcion` | TEXT | NULL permitido |
| `activo` | BOOLEAN | NOT NULL, valor por defecto TRUE |
| `fecha_creacion` | TIMESTAMPTZ | NOT NULL, valor por defecto CURRENT_TIMESTAMP |

**Claves:**
- PK: `id_organizacion`.
- Clave candidata alternativa: `nombre`, por la restricción `uq_organizacion_nombre` (UNIQUE y NOT NULL).

**Dependencias funcionales relevantes:**
- `id_organizacion → nombre, descripcion, activo, fecha_creacion`.
- `nombre → id_organizacion, descripcion, activo, fecha_creacion`.

**Justificación inicial:**
- **1FN:** todos los atributos son valores escalares: identificador, nombre, descripción, indicador de actividad y fecha de creación. No hay listas ni grupos repetidos en la relación.
- **2FN:** la PK `id_organizacion` y la clave candidata alternativa `nombre` son simples. No existe una clave candidata compuesta que pueda originar dependencias parciales.
- **3FN:** las dependencias funcionales identificadas parten de claves candidatas (`id_organizacion` y `nombre`). El DDL no establece una dependencia entre atributos no clave que determine otros atributos descriptivos; con las reglas disponibles no se aprecia una dependencia transitiva almacenada en esta relación.

### 3.2. UNIDAD_ORGANIZATIVA

**Atributos del SQL:**

| Atributo | Tipo | Nulabilidad / observación |
|---|---|---|
| `id_unidad` | BIGINT IDENTITY | PK, NOT NULL |
| `id_organizacion` | BIGINT | FK a ORGANIZACION, NOT NULL |
| `nombre` | VARCHAR(150) | NOT NULL |
| `descripcion` | TEXT | NULL permitido |
| `activo` | BOOLEAN | NOT NULL, valor por defecto TRUE |
| `fecha_creacion` | TIMESTAMPTZ | NOT NULL, valor por defecto CURRENT_TIMESTAMP |

**Claves:**
- PK: `id_unidad`.
- Clave candidata alternativa: `(id_organizacion, nombre)`, por la restricción `uq_unidad_nombre_organizacion` (UNIQUE).
- El SQL también declara `uq_unidad_id_organizacion` (UNIQUE sobre `(id_unidad, id_organizacion)`). No es una clave candidata mínima porque `id_unidad` ya identifica por sí sola cada fila; se conserva como restricción de unicidad compuesta para las referencias que la necesiten.

**Dependencias funcionales relevantes:**
- `id_unidad → id_organizacion, nombre, descripcion, activo, fecha_creacion`.
- `(id_organizacion, nombre) → id_unidad, descripcion, activo, fecha_creacion`.

**Justificación inicial:**
- **1FN:** todos los atributos contienen valores escalares; cada fila describe una unidad organizativa y referencia una sola organización.
- **2FN:** la PK `id_unidad` es simple. Respecto a la clave candidata alternativa compuesta `(id_organizacion, nombre)`, los atributos propios de la unidad (`descripcion`, `activo` y `fecha_creacion`) describen la unidad concreta, no dependen únicamente de la organización ni únicamente del nombre. El DDL permite varias unidades por organización y repetir nombres en organizaciones distintas; no se observa una dependencia parcial.
- **3FN:** no se identifica una dependencia funcional entre atributos no clave. La descripción de la organización no se almacena en esta tabla, sino que se obtiene mediante `id_organizacion`. Tanto la PK como la clave alternativa compuesta determinan los atributos restantes.

### 3.3. PERFIL

**Atributos del SQL:**

| Atributo | Tipo | Nulabilidad / observación |
|---|---|---|
| `id_perfil` | BIGINT IDENTITY | PK, NOT NULL |
| `codigo` | VARCHAR(50) | NOT NULL, UNIQUE; CHECK: mayúsculas y sin espacios laterales |
| `descripcion` | VARCHAR(250) | NULL permitido |
| `protegido` | BOOLEAN | NOT NULL, valor por defecto FALSE |
| `activo` | BOOLEAN | NOT NULL, valor por defecto TRUE |

**Claves:**
- PK: `id_perfil`.
- Clave candidata alternativa: `codigo`.

**Dependencias funcionales relevantes:**
- `id_perfil → codigo, descripcion, protegido, activo`.
- `codigo → id_perfil, descripcion, protegido, activo`.

**Justificación inicial:**
- **1FN:** todos los atributos son escalares; el código y la descripción son campos de texto individuales y los indicadores son booleanos.
- **2FN:** la PK `id_perfil` y la clave candidata alternativa `codigo` son simples, por lo que no se identifican dependencias parciales.
- **3FN:** las dependencias funcionales identificadas parten de claves candidatas. El DDL no establece que un atributo no clave (descripción, protección o actividad) determine otro atributo no clave.

### 3.4. USUARIO

**Atributos del SQL:**

| Atributo | Tipo | Nulabilidad / observación |
|---|---|---|
| `id_usuario` | BIGINT IDENTITY | PK, NOT NULL |
| `username` | VARCHAR(80) | NOT NULL; CHECK: sin espacios laterales ni vacío |
| `email` | VARCHAR(254) | NOT NULL; CHECK: sin espacios laterales ni vacío |
| `password_hash` | TEXT | NOT NULL |
| `intentos_fallidos` | INTEGER | NOT NULL, valor por defecto 0 |
| `bloqueado_hasta` | TIMESTAMPTZ | NULL permitido |
| `auth_version` | INTEGER | NOT NULL, valor por defecto 1 |
| `activo` | BOOLEAN | NOT NULL, valor por defecto TRUE |
| `fecha_creacion` | TIMESTAMPTZ | NOT NULL, valor por defecto CURRENT_TIMESTAMP |
| `fecha_modificacion` | TIMESTAMPTZ | NOT NULL, valor por defecto CURRENT_TIMESTAMP |

**Claves:**
- PK: `id_usuario`.
- Clave candidata funcional: `LOWER(BTRIM(username))`, por el índice único `uq_usuario_username_normalizado`.
- Clave candidata funcional: `LOWER(BTRIM(email))`, por el índice único `uq_usuario_email_normalizado`.

Los índices de unicidad se aplican a las expresiones normalizadas, no a las columnas originales sin transformar. Por eso se documentan como claves candidatas funcionales y no se simplifican afirmando que el índice es un UNIQUE convencional sobre `username` o `email`.

**Dependencias funcionales relevantes:**
- `id_usuario → username, email, password_hash, intentos_fallidos, bloqueado_hasta, auth_version, activo, fecha_creacion, fecha_modificacion`.
- `LOWER(BTRIM(username)) → id_usuario` y, por transitividad, los demás atributos de la fila.
- `LOWER(BTRIM(email)) → id_usuario` y, por transitividad, los demás atributos de la fila.

**Justificación inicial:**
- **1FN:** los atributos se almacenan como valores individuales: identificadores, nombre de usuario, correo, hash de contraseña, contadores, marcas temporales e indicadores. No se definen colecciones ni listas dentro de una columna.
- **2FN:** la PK `id_usuario` y las dos claves candidatas funcionales (`LOWER(BTRIM(username))` y `LOWER(BTRIM(email))`) son simples. No se identifica una clave candidata compuesta ni dependencias parciales.
- **3FN:** cada una de las claves candidatas identificadas determina el resto de los atributos del usuario. No se deriva del DDL que un atributo no clave como `intentos_fallidos`, `auth_version` o `activo` determine otro atributo no clave. Los índices expresionales se consideran sobre los valores normalizados y no alteran esta conclusión.

### 3.5. HISTORIAL_PERTENENCIA_ORGANIZATIVA

**Atributos del SQL:**

| Atributo | Tipo | Nulabilidad / observación |
|---|---|---|
| `id_historial` | BIGINT IDENTITY | PK, NOT NULL |
| `id_usuario` | BIGINT | FK a USUARIO, NOT NULL |
| `id_organizacion` | BIGINT | FK a ORGANIZACION, NOT NULL |
| `fecha_inicio` | TIMESTAMPTZ | NOT NULL, valor por defecto CURRENT_TIMESTAMP |
| `fecha_fin` | TIMESTAMPTZ | NULL mientras la pertenencia sigue abierta |

**Claves:**
- PK declarada: `id_historial`.
- Clave candidata temporal implícita: `(id_usuario, fecha_inicio)`. No está declarada como `UNIQUE` convencional, pero la exclusión `ex_pert_usuario_periodo` impide que dos periodos del mismo usuario se solapen. Como el CHECK exige que `fecha_fin` sea posterior a `fecha_inicio` cuando no es NULL, dos periodos del mismo usuario no pueden compartir el mismo instante de inicio.

**Dependencias funcionales relevantes:**
- `id_historial → id_usuario, id_organizacion, fecha_inicio, fecha_fin`.
- `(id_usuario, fecha_inicio) → id_historial, id_organizacion, fecha_fin`, bajo las reglas temporales del SQL.

**Justificación inicial:**
- **1FN:** todos los campos son valores escalares; las fechas se almacenan como instantes y no como listas o grupos repetidos.
- **2FN:** tomando la clave candidata compuesta `(id_usuario, fecha_inicio)`, la organización y la fecha de fin describen el periodo completo. No se aprecia que `id_organizacion` dependa solo del usuario, porque el historial permite que un usuario tenga pertenencias en organizaciones distintas en periodos diferentes. Tampoco `fecha_fin` depende solo del instante de inicio.
- **3FN:** no se identifica un atributo no clave que determine otro atributo no clave. La organización se referencia por FK y no se duplica su nombre u otros datos descriptivos en el historial.

**Reglas temporales relacionadas:** la exclusión GiST permite periodos consecutivos sin solapamiento porque el rango usa límite superior exclusivo `[)`. Los nuevos registros se crean abiertos; la fecha de inicio y la identidad del periodo son inmutables, y el periodo se cierra asignando una fecha final posterior. El cierre de una pertenencia exige cerrar antes sus adscripciones a unidad.

### 3.6. HISTORIAL_UNIDAD_USUARIO

**Atributos del SQL:**

| Atributo | Tipo | Nulabilidad / observación |
|---|---|---|
| `id_historial_unidad` | BIGINT IDENTITY | PK, NOT NULL |
| `id_historial` | BIGINT | FK a HISTORIAL_PERTENENCIA_ORGANIZATIVA, NOT NULL |
| `id_unidad` | BIGINT | FK a UNIDAD_ORGANIZATIVA, NOT NULL |
| `fecha_inicio` | TIMESTAMPTZ | NOT NULL, valor por defecto CURRENT_TIMESTAMP |
| `fecha_fin` | TIMESTAMPTZ | NULL mientras la adscripción sigue abierta |

**Claves:**
- PK declarada: `id_historial_unidad`.
- Clave candidata temporal implícita: `(id_historial, fecha_inicio)`, derivada de `ex_hist_unidad_periodo`, que impide solapamientos de adscripciones asociadas a un mismo periodo de pertenencia.

**Dependencias funcionales relevantes:**
- `id_historial_unidad → id_historial, id_unidad, fecha_inicio, fecha_fin`.
- `(id_historial, fecha_inicio) → id_historial_unidad, id_unidad, fecha_fin`, bajo la exclusión temporal.

**Justificación inicial:**
- **1FN:** los cinco atributos son escalares y cada fila representa una adscripción a una unidad durante un intervalo.
- **2FN:** con la clave candidata compuesta `(id_historial, fecha_inicio)`, `id_unidad` y `fecha_fin` dependen del periodo concreto. No se aprecia que la unidad dependa solo de `id_historial`, ya que una pertenencia puede comprender sucesivas adscripciones a unidades; tampoco que la fecha fin dependa solo de la fecha de inicio.
- **3FN:** la tabla no almacena datos descriptivos de la unidad ni de la pertenencia organizativa. Los identifica mediante sus claves foráneas, evitando repetir en esta relación la organización, el usuario o el nombre de la unidad.

**Reglas de integridad relacionadas:** el trigger `fn_validar_historial_unidad` comprueba que la unidad esté activa, pertenezca a la misma organización que la pertenencia y que el periodo de adscripción quede dentro del periodo organizativo. Esta validación entre tablas no introduce atributos descriptivos duplicados en la relación. La identidad y la fecha de inicio son inmutables, y las filas no se eliminan físicamente.

### 3.7. HISTORIAL_PERFIL_USUARIO

**Atributos del SQL:**

| Atributo | Tipo | Nulabilidad / observación |
|---|---|---|
| `id_historial_perfil` | BIGINT IDENTITY | PK, NOT NULL |
| `id_usuario` | BIGINT | FK a USUARIO, NOT NULL |
| `id_perfil` | BIGINT | FK a PERFIL, NOT NULL |
| `fecha_inicio` | TIMESTAMPTZ | NOT NULL, valor por defecto CURRENT_TIMESTAMP |
| `fecha_fin` | TIMESTAMPTZ | NULL mientras la asignación sigue abierta |

**Claves:**
- PK declarada: `id_historial_perfil`.
- Clave candidata temporal implícita: `(id_usuario, id_perfil, fecha_inicio)`, derivada de `ex_hist_perfil_periodo`. Un usuario puede tener perfiles diferentes simultáneamente y volver a recibir el mismo perfil en otro periodo, pero no puede solapar dos periodos del mismo perfil.

**Dependencias funcionales relevantes:**
- `id_historial_perfil → id_usuario, id_perfil, fecha_inicio, fecha_fin`.
- `(id_usuario, id_perfil, fecha_inicio) → id_historial_perfil, fecha_fin`, bajo la exclusión temporal.

**Justificación inicial:**
- **1FN:** todos los atributos son escalares; cada fila describe una asignación de un perfil a un usuario durante un intervalo.
- **2FN:** la fecha final depende de la asignación concreta, identificada por usuario, perfil y fecha de inicio. No depende únicamente del usuario ni únicamente del perfil, ya que cada uno puede aparecer en múltiples periodos.
- **3FN:** no se almacenan aquí el código o la descripción del perfil ni los datos del usuario. Estos datos se obtienen mediante las claves foráneas, por lo que no se identifica una dependencia transitiva almacenada dentro de la tabla.

**Reglas de integridad relacionadas:** el perfil debe existir y estar activo. Para los perfiles `AGENTE` y `SUPERVISOR`, el trigger comprueba que exista una pertenencia organizativa y una adscripción a unidad vigentes en la fecha de inicio del perfil. Esta es una regla de consistencia temporal entre relaciones, no una dependencia funcional adicional entre los atributos almacenados en esta tabla.

### 3.8. PERSONA

**Atributos del SQL:**

| Atributo | Tipo | Nulabilidad / observación |
|---|---|---|
| `id_persona` | BIGINT IDENTITY | PK, NOT NULL |
| `dni` | VARCHAR(20) | NOT NULL; CHECK: sin espacios laterales y no vacío |
| `nombre` | VARCHAR(100) | NOT NULL |
| `apellidos` | VARCHAR(150) | NOT NULL |
| `fecha_nacimiento` | DATE | NULL permitido |
| `telefono` | VARCHAR(30) | NULL permitido |
| `email` | VARCHAR(254) | NULL permitido |
| `domicilio` | TEXT | NULL permitido |
| `observaciones` | TEXT | NULL permitido |
| `activo` | BOOLEAN | NOT NULL, valor por defecto TRUE |
| `fecha_creacion` | TIMESTAMPTZ | NOT NULL, valor por defecto CURRENT_TIMESTAMP |
| `fecha_modificacion` | TIMESTAMPTZ | NOT NULL, valor por defecto CURRENT_TIMESTAMP |

**Claves:**
- PK: `id_persona`.
- Clave candidata funcional: `UPPER(BTRIM(dni))`, por el índice único `uq_persona_dni_normalizado`. La unicidad se aplica al DNI una vez eliminados espacios laterales y convertidas las letras a mayúsculas; no es un UNIQUE convencional sobre el valor original sin transformar.

**Dependencias funcionales relevantes:**
- `id_persona → dni, nombre, apellidos, fecha_nacimiento, telefono, email, domicilio, observaciones, activo, fecha_creacion, fecha_modificacion`.
- `UPPER(BTRIM(dni)) → id_persona` y, por transitividad, los demás atributos de la fila.

**Justificación inicial:**
- **1FN:** cada columna almacena un único valor de su dominio. El modelo no define listas ni grupos repetidos para teléfonos, correos o domicilios; se revisará en la validación final que el uso funcional mantenga ese criterio y no se introduzcan varios valores concatenados en un campo.
- **2FN:** la PK es simple y no hay dependencia parcial respecto a una clave compuesta.
- **3FN:** con las dependencias derivables del SQL, los atributos descriptivos dependen de la persona identificada y no se observa un atributo no clave que determine a otro atributo no clave. El DNI normalizado actúa como identificador alternativo de la misma fila, no como atributo descriptivo intermedio.

**Reglas relacionadas:** el trigger `trg_proteger_dni_persona` impide cambiar el DNI en operaciones ordinarias; las correcciones excepcionales requieren un procedimiento administrativo auditado. Esta inmutabilidad no crea una dependencia funcional distinta, pero refuerza el uso del DNI como identificador estable. Las reglas de archivado de PERSONA también conservan su información histórica.

### 3.9. TIPO_ANTECEDENTE

**Atributos del SQL:**

| Atributo | Tipo | Nulabilidad / observación |
|---|---|---|
| `id_tipo_antecedente` | BIGINT IDENTITY | PK, NOT NULL |
| `nombre` | VARCHAR(120) | NOT NULL |
| `descripcion` | TEXT | NULL permitido |
| `activo` | BOOLEAN | NOT NULL, valor por defecto TRUE |
| `fecha_creacion` | TIMESTAMPTZ | NOT NULL, valor por defecto CURRENT_TIMESTAMP |

**Claves:**
- PK: `id_tipo_antecedente`.
- Clave candidata funcional: `LOWER(BTRIM(nombre))`, por el índice único `uq_tipo_antecedente_nombre`. La comparación ignora diferencias de mayúsculas y espacios laterales.
- El SQL no incluye un CHECK que prohíba un nombre vacío o que obligue a almacenar el valor ya recortado; la unicidad se comprueba sobre la expresión normalizada.

**Dependencias funcionales relevantes:**
- `id_tipo_antecedente → nombre, descripcion, activo, fecha_creacion`.
- `LOWER(BTRIM(nombre)) → id_tipo_antecedente` y, por transitividad, los demás atributos de la fila.

**Justificación inicial:**
- **1FN:** cada fila representa un tipo de antecedente y sus columnas contienen valores escalares; no se definen colecciones ni atributos multivaluados.
- **2FN:** la PK es simple, por lo que no se producen dependencias parciales respecto a una clave compuesta.
- **3FN:** no se identifica una dependencia funcional entre atributos no clave. El nombre normalizado identifica el tipo completo y la descripción corresponde a ese tipo, no a otra entidad.

**Reglas relacionadas:** el trigger `trg_identidad_tipo_antecedente` impide el borrado físico del catálogo y no permite cambiar el nombre cuando ya existen antecedentes asociados. Esta regla conserva la referencia histórica; la unicidad del nombre continúa estando garantizada por el índice funcional.

### 3.10. ANTECEDENTE

**Atributos del SQL:**

| Atributo | Tipo | Nulabilidad / observación |
|---|---|---|
| `id_antecedente` | BIGINT IDENTITY | PK, NOT NULL |
| `id_persona` | BIGINT | FK a PERSONA, NOT NULL |
| `id_tipo_antecedente` | BIGINT | FK a TIPO_ANTECEDENTE, NOT NULL |
| `descripcion` | TEXT | NOT NULL |
| `estado` | VARCHAR(20) | NOT NULL, valor por defecto PENDIENTE; CHECK con PENDIENTE, VIGENTE y ANULADO |
| `fecha_registro` | TIMESTAMPTZ | NOT NULL, valor por defecto CURRENT_TIMESTAMP |
| `fecha_modificacion` | TIMESTAMPTZ | NOT NULL, valor por defecto CURRENT_TIMESTAMP |
| `activo` | BOOLEAN | NOT NULL, valor por defecto TRUE |

**Claves:**
- PK: `id_antecedente`.
- El SQL no declara claves alternativas ni índices UNIQUE adicionales para esta relación.
- `id_persona` e `id_tipo_antecedente` son claves foráneas, pero no identifican por sí solas un antecedente: una misma persona puede tener varios registros y un mismo tipo puede aparecer en distintos antecedentes.

**Dependencias funcionales relevantes:**
- `id_antecedente → id_persona, id_tipo_antecedente, descripcion, estado, fecha_registro, fecha_modificacion, activo`.
- No se puede afirmar a partir del SQL que `(id_persona, id_tipo_antecedente)` sea una clave: no existe una restricción que impida repetir ese par.

**Justificación inicial:**
- **1FN:** cada atributo almacena un valor por fila. La descripción es un texto narrativo único del antecedente; no se define como una lista de elementos ni como un conjunto de antecedentes.
- **2FN:** la PK es simple y no se observan dependencias parciales.
- **3FN:** no aparece una dependencia entre atributos no clave. La descripción y el estado pertenecen al antecedente concreto; los datos personales y la descripción del tipo se mantienen en sus tablas y se referencian mediante FK, evitando duplicarlos aquí.

**Reglas relacionadas:** el CHECK limita el estado a tres códigos. El trigger `trg_validar_estado_antecedente` impide archivar un antecedente que siga en estado PENDIENTE y, al darlo de alta o reactivarlo, comprueba que la persona y el tipo de antecedente estén activos. Son reglas de integridad entre relaciones y de ciclo de vida; no añaden una clave candidata a ANTECEDENTE.

### 3.11. TIPO_INCIDENTE

**Atributos del SQL:**

| Atributo | Tipo | Nulabilidad / observación |
|---|---|---|
| `id_tipo_incidente` | BIGINT IDENTITY | PK, NOT NULL |
| `nombre` | VARCHAR(120) | NOT NULL |
| `descripcion` | TEXT | NULL permitido |
| `activo` | BOOLEAN | NOT NULL, valor por defecto TRUE |
| `fecha_creacion` | TIMESTAMPTZ | NOT NULL, valor por defecto CURRENT_TIMESTAMP |

**Claves:**
- PK: `id_tipo_incidente`.
- Clave candidata funcional: `LOWER(BTRIM(nombre))`, por el índice único `uq_tipo_incidente_nombre`. La unicidad se aplica al nombre una vez eliminados los espacios laterales y convertidas las letras a minúsculas.
- El SQL no incluye un CHECK que impida que `nombre` esté vacío o contenga únicamente espacios. En ese caso, la expresión normalizada sería la cadena vacía; el índice evita repetirla, pero no sustituye una validación de contenido.

**Dependencias funcionales relevantes:**
- `id_tipo_incidente → nombre, descripcion, activo, fecha_creacion`.
- `LOWER(BTRIM(nombre)) → id_tipo_incidente` y, por transitividad, los demás atributos de la fila.

**Justificación inicial:**
- **1FN:** cada columna almacena un único valor escalar. La descripción es un campo de texto de un tipo de incidente y no se define como una colección de valores.
- **2FN:** la PK es simple, por lo que no existen dependencias parciales respecto a una clave primaria compuesta.
- **3FN:** el identificador y el nombre normalizado identifican el tipo de incidente completo. No se observa una dependencia entre atributos no clave; la descripción, la marca de actividad y la fecha de creación corresponden al tipo identificado.

**Reglas relacionadas:** el trigger de protección del catálogo impide el borrado físico y limita los cambios de identidad cuando el tipo ya está referenciado. Estas reglas conservan la integridad referencial e histórica, pero no añaden otra clave candidata ni una dependencia funcional entre atributos no clave.

### 3.12. ESTADO_INCIDENTE

**Atributos del SQL:**

| Atributo | Tipo | Nulabilidad / observación |
|---|---|---|
| `id_estado_incidente` | BIGINT IDENTITY | PK, NOT NULL |
| `codigo` | VARCHAR(50) | NOT NULL; UNIQUE; CHECK: igual a `UPPER(BTRIM(codigo))` y no vacío |
| `descripcion` | VARCHAR(200) | NOT NULL |
| `orden_visualizacion` | INTEGER | NOT NULL; CHECK: mayor o igual que cero |
| `protegido` | BOOLEAN | NOT NULL, valor por defecto FALSE |
| `es_terminal` | BOOLEAN | NOT NULL, valor por defecto FALSE |
| `activo` | BOOLEAN | NOT NULL, valor por defecto TRUE |

**Claves:**
- PK: `id_estado_incidente`.
- Clave candidata alternativa: `codigo`, por la restricción `uq_estado_incidente_codigo` junto con `NOT NULL`.
- `orden_visualizacion` no es una clave candidata: el SQL solo exige que sea mayor o igual que cero y no declara unicidad sobre este atributo.

**Dependencias funcionales relevantes:**
- `id_estado_incidente → codigo, descripcion, orden_visualizacion, protegido, es_terminal, activo`.
- `codigo → id_estado_incidente` y, por transitividad, los demás atributos de la fila.

**Justificación inicial:**
- **1FN:** todos los atributos son escalares: código y descripción son valores de texto, el orden es entero y los indicadores son booleanos.
- **2FN:** la PK y la clave candidata alternativa son simples. No hay una clave candidata compuesta que pueda originar dependencias parciales.
- **3FN:** las dependencias funcionales identificadas parten de claves candidatas. No se deriva del SQL que `orden_visualizacion`, `protegido`, `es_terminal` o `activo` determinen otros atributos no clave. La descripción y los indicadores pertenecen al estado identificado por su código.

**Reglas relacionadas:** el esquema inserta inicialmente los estados `REGISTRADO`, `EN_GESTION`, `PENDIENTE` y `RESUELTO`. El trigger `trg_proteger_estado_incidente` impide cambiar el código técnico, retirar la protección de los estados protegidos o eliminar físicamente estados; también aplica restricciones al archivado y a la terminalidad. Son reglas de ciclo de vida y consistencia, no claves alternativas adicionales. El valor de `orden_visualizacion` no queda protegido por una restricción de unicidad, aunque se utilice para ordenar la presentación.

### 3.13. TRANSICION_ESTADO_INCIDENTE

**Atributos del SQL:**

| Atributo | Tipo | Nulabilidad / observación |
|---|---|---|
| `id_transicion` | BIGINT IDENTITY | PK, NOT NULL |
| `id_estado_origen` | BIGINT | FK a ESTADO_INCIDENTE, NOT NULL |
| `id_estado_destino` | BIGINT | FK a ESTADO_INCIDENTE, NOT NULL |
| `activo` | BOOLEAN | NOT NULL, valor por defecto TRUE |

**Claves:**
- PK: `id_transicion`.
- Clave candidata alternativa compuesta: `(id_estado_origen, id_estado_destino)`, por la restricción `uq_transicion_origen_destino`.
- La restricción `ck_transicion_estados_distintos` impide que origen y destino sean el mismo estado. Ninguna de las dos FK es única por separado; un estado puede participar en varias transiciones como origen y también como destino.

**Dependencias funcionales relevantes:**
- `id_transicion → id_estado_origen, id_estado_destino, activo`.
- `(id_estado_origen, id_estado_destino) → id_transicion, activo`.

**Justificación inicial:**
- **1FN:** los cuatro atributos son escalares. Cada fila representa una transición entre un único estado de origen y un único estado de destino, con un indicador de actividad.
- **2FN:** tomando la clave candidata compuesta `(id_estado_origen, id_estado_destino)`, el atributo `activo` describe la transición concreta entre ambos estados. No se identifica una dependencia parcial de `activo` respecto al origen por separado o al destino por separado; el esquema permite que un mismo estado participe en varias transiciones.
- **3FN:** no se almacenan en esta tabla los códigos, descripciones ni indicadores de los estados relacionados. Se conservan únicamente sus identificadores mediante las dos claves foráneas, evitando duplicar atributos descriptivos de `ESTADO_INCIDENTE`. No se aprecia una dependencia transitiva entre atributos no clave.

**Reglas relacionadas:** el trigger `trg_validar_transicion_catalogo` impide el borrado físico y hace inmutables el origen y el destino una vez creada la transición. Cuando la transición está activa, exige que el estado de origen exista, esté activo y no sea terminal, y que el destino esté activo. Estas validaciones entre tablas no modifican las claves candidatas de la relación. El SQL incluye inicialmente cinco transiciones permitidas; esos registros ilustran el catálogo, pero no constituyen una restricción de unicidad distinta de la pareja origen-destino.

### 3.14. UBICACION

**Atributos del SQL:**

| Atributo | Tipo | Nulabilidad / observación |
|---|---|---|
| `id_ubicacion` | BIGINT IDENTITY | PK, NOT NULL |
| `nombre` | VARCHAR(150) | NOT NULL |
| `descripcion` | TEXT | NULL permitido |
| `direccion_simulada` | VARCHAR(250) | NULL permitido |
| `municipio` | VARCHAR(120) | NULL permitido |
| `provincia` | VARCHAR(120) | NULL permitido |
| `activo` | BOOLEAN | NOT NULL, valor por defecto TRUE |
| `fecha_creacion` | TIMESTAMPTZ | NOT NULL, valor por defecto CURRENT_TIMESTAMP |

**Claves:**
- PK: `id_ubicacion`.
- Clave candidata funcional: `LOWER(BTRIM(nombre))`, por el índice único `uq_ubicacion_nombre_normalizado`. La unicidad se aplica al nombre una vez eliminados los espacios laterales y convertidas las letras a minúsculas.
- El SQL no incluye un CHECK que prohíba un nombre vacío o compuesto solo por espacios. El índice impide repetir el resultado normalizado, pero no sustituye una validación de contenido.

**Dependencias funcionales relevantes:**
- `id_ubicacion → nombre, descripcion, direccion_simulada, municipio, provincia, activo, fecha_creacion`.
- `LOWER(BTRIM(nombre)) → id_ubicacion` y, por transitividad, los demás atributos de la fila.

**Justificación inicial:**
- **1FN:** cada columna almacena un valor por fila. Nombre, descripción, dirección simulada, municipio y provincia son campos simples; el esquema no define listas de direcciones ni varios municipios/provincias dentro de una misma columna.
- **2FN:** la PK y la clave candidata funcional alternativa se basan en un único identificador o expresión de nombre; no se identifica una clave candidata compuesta con dependencias parciales.
- **3FN:** no se deriva del SQL una dependencia entre atributos descriptivos no clave. Municipio y provincia se almacenan como datos de la ubicación, pero el DDL no establece una regla funcional por la que uno determine al otro. La tabla que referencia la ubicación conserva solo `id_ubicacion`, sin duplicar esos datos.

**Reglas relacionadas:** el SQL bloquea el borrado físico de ubicaciones mediante `trg_bloquear_delete_ubicacion`. La ubicación puede quedar archivada mediante `activo`; las validaciones de alta, cambio y reactivación de incidentes exigen que la ubicación seleccionada esté activa. Estas reglas preservan referencias y ciclo de vida, pero no añaden claves candidatas.

### 3.15. INCIDENTE

**Atributos del SQL:**

| Atributo | Tipo | Nulabilidad / observación |
|---|---|---|
| `id_incidente` | BIGINT IDENTITY | PK, NOT NULL |
| `id_organizacion` | BIGINT | FK a ORGANIZACION, NOT NULL |
| `id_tipo_incidente` | BIGINT | FK a TIPO_INCIDENTE, NOT NULL |
| `id_estado_incidente` | BIGINT | FK a ESTADO_INCIDENTE, NOT NULL |
| `id_ubicacion` | BIGINT | FK a UBICACION, NULL permitido |
| `titulo` | VARCHAR(200) | NOT NULL |
| `descripcion` | TEXT | NOT NULL |
| `fecha_incidente` | TIMESTAMPTZ | NOT NULL |
| `activo` | BOOLEAN | NOT NULL, valor por defecto TRUE |
| `fecha_creacion` | TIMESTAMPTZ | NOT NULL, valor por defecto CURRENT_TIMESTAMP |
| `fecha_modificacion` | TIMESTAMPTZ | NOT NULL, valor por defecto CURRENT_TIMESTAMP |

**Claves:**
- PK: `id_incidente`.
- El SQL no declara claves candidatas alternativas ni índices UNIQUE sobre los atributos de esta tabla.
- Los índices sobre `id_organizacion`, `id_estado_incidente`, `fecha_incidente` e `id_tipo_incidente` son índices no únicos para consulta. Ninguno convierte por sí solo esos atributos en claves.
- Las cuatro FK identifican relaciones con otras entidades, pero no son únicas: una organización, un tipo, un estado o una ubicación pueden estar asociados a muchos incidentes.

**Dependencias funcionales relevantes:**
- `id_incidente → id_organizacion, id_tipo_incidente, id_estado_incidente, id_ubicacion, titulo, descripcion, fecha_incidente, activo, fecha_creacion, fecha_modificacion`.
- No se puede afirmar a partir del SQL que el título, la fecha del incidente o alguna combinación de FK identifique de forma única una incidencia.

**Justificación inicial:**
- **1FN:** los atributos almacenan valores escalares. Las relaciones con organización, tipo, estado y ubicación se representan mediante identificadores; título y descripción se guardan como campos de texto y no como colecciones de valores.
- **2FN:** la única clave candidata identificada es la PK simple `id_incidente`; no puede haber dependencias parciales respecto a una clave compuesta.
- **3FN:** no se identifica una dependencia funcional entre atributos no clave. Los datos descriptivos de la organización, el tipo, el estado y la ubicación no se copian en INCIDENTE, sino que se obtienen mediante las FK. Con las dependencias derivables del DDL, los atributos restantes dependen de la clave del incidente.

**Reglas relacionadas:** el trigger de alta asigna en servidor el estado inicial `REGISTRADO` y exige que la organización y el tipo estén activos; si se indica una ubicación, también debe estar activa. La organización propietaria es inmutable. El cambio de ubicación y de tipo se valida frente al estado de actividad de las entidades referenciadas. El archivado impide combinar la baja lógica con cambios operativos y exige que no existan avisos pendientes ni asignaciones activas; la reactivación comprueba que organización, tipo y ubicación sigan activos y que el estado no sea terminal. Los incidentes no se eliminan físicamente. Estas reglas de integridad no introducen claves candidatas adicionales ni dependencias entre atributos descriptivos de la misma relación.

### 3.16. VINCULACION_PERSONA_INCIDENTE

**Atributos del SQL:**

| Atributo | Tipo | Nulabilidad / observación |
|---|---|---|
| `id_vinculacion` | BIGINT IDENTITY | PK, NOT NULL |
| `id_persona` | BIGINT | FK a PERSONA, NOT NULL |
| `id_incidente` | BIGINT | FK a INCIDENTE, NOT NULL |
| `tipo_vinculacion` | VARCHAR(40) | NOT NULL; CHECK con los códigos permitidos |
| `descripcion` | TEXT | NULL permitido |
| `activo` | BOOLEAN | NOT NULL, valor por defecto TRUE |
| `fecha_creacion` | TIMESTAMPTZ | NOT NULL, valor por defecto CURRENT_TIMESTAMP |
| `fecha_modificacion` | TIMESTAMPTZ | NOT NULL, valor por defecto CURRENT_TIMESTAMP |

**Claves:**
- PK: `id_vinculacion`.
- El SQL no declara una clave candidata alternativa que sea única en todas las filas.
- El índice único parcial `uq_vinculacion_activa` se aplica a `(id_persona, id_incidente, tipo_vinculacion)` únicamente cuando `activo = TRUE`. Impide tener dos vinculaciones vigentes iguales, pero permite que existan vinculaciones archivadas con la misma terna y que una terna archivada vuelva a registrarse como activa.
- Por tanto, esa terna es una combinación única condicionada para el subconjunto de filas activas, no una clave candidata global de la relación completa. La condición parcial debe mantenerse explícita al describir la restricción.

**Dependencias funcionales relevantes:**
- `id_vinculacion → id_persona, id_incidente, tipo_vinculacion, descripcion, activo, fecha_creacion, fecha_modificacion`.
- El índice parcial no permite afirmar sin condición que `(id_persona, id_incidente, tipo_vinculacion)` determine el resto de atributos en toda la tabla; esa unicidad solo está garantizada para las filas con `activo = TRUE`.

**Justificación inicial:**
- **1FN:** cada fila representa una vinculación concreta entre una persona y un incidente. Los identificadores, el código de tipo, la descripción y las marcas temporales se almacenan como valores individuales; el CHECK limita el tipo a uno de los códigos previstos.
- **2FN:** la clave candidata global identificada, `id_vinculacion`, es simple, por lo que no se aprecian dependencias parciales. El índice compuesto parcial no se trata como clave candidata de toda la relación y, por tanto, no se usa para afirmar una dependencia funcional global.
- **3FN:** no se identifica una dependencia entre atributos no clave. Los datos personales y los datos propios del incidente no se duplican en esta relación, sino que se recuperan mediante `id_persona` e `id_incidente`. La descripción corresponde a la vinculación concreta.

**Reglas relacionadas:** el trigger `fn_validar_vinculacion_persona_incidente` prohíbe el borrado físico y hace inmutables la persona, el incidente, el tipo de vinculación y la fecha de creación una vez dada de alta. Para crear o reactivar una fila, exige que la persona esté activa y que el incidente esté activo y no se encuentre en un estado terminal. El archivado se representa mediante `activo = FALSE`, lo que permite conservar el histórico y explica el carácter parcial del índice único. Estas reglas no añaden una clave candidata global.

### 3.17. ASIGNACION_INCIDENTE

**Atributos del SQL:**

| Atributo | Tipo | Nulabilidad / observación |
|---|---|---|
| `id_asignacion` | BIGINT IDENTITY | PK, NOT NULL |
| `id_incidente` | BIGINT | FK a INCIDENTE, NOT NULL |
| `id_usuario` | BIGINT | FK a USUARIO, NULL permitido; destinatario alternativo |
| `id_unidad` | BIGINT | FK a UNIDAD_ORGANIZATIVA, NULL permitido; destinatario alternativo |
| `fecha_inicio` | TIMESTAMPTZ | NOT NULL, valor por defecto CURRENT_TIMESTAMP |
| `fecha_fin` | TIMESTAMPTZ | NULL mientras la asignación está activa |
| `activo` | BOOLEAN | NOT NULL, valor por defecto TRUE |
| `observaciones` | TEXT | NULL permitido |

**Claves:**
- PK: `id_asignacion`.
- El SQL no declara una clave candidata alternativa global.
- `uq_asignacion_incidente_usuario_activa` impone unicidad sobre `(id_incidente, id_usuario)` solo cuando `activo = TRUE` y `id_usuario IS NOT NULL`.
- `uq_asignacion_incidente_unidad_activa` impone unicidad sobre `(id_incidente, id_unidad)` solo cuando `activo = TRUE` y `id_unidad IS NOT NULL`.
- El CHECK `ck_asignacion_destinatario` exige exactamente un destinatario: usuario o unidad, nunca ambos ni ninguno. Las dos restricciones UNIQUE parciales impiden duplicar asignaciones vigentes al mismo destinatario, pero permiten conservar asignaciones retiradas y crear otras posteriores. No son claves candidatas de toda la relación.

**Dependencias funcionales relevantes:**
- `id_asignacion → id_incidente, id_usuario, id_unidad, fecha_inicio, fecha_fin, activo, observaciones`.
- Las parejas incidente-usuario e incidente-unidad son únicas únicamente dentro de sus respectivos subconjuntos de asignaciones activas. No se puede afirmar esa dependencia para el histórico completo.

**Justificación inicial:**
- **1FN:** todos los atributos contienen valores individuales. Las dos columnas de destinatario no forman una lista: el CHECK exige que exactamente una de ellas tenga valor en cada fila.
- **2FN:** la única clave candidata global identificada, `id_asignacion`, es simple. Las restricciones compuestas parciales no se toman como claves alternativas globales, por lo que no se derivan de ellas dependencias parciales para toda la tabla.
- **3FN:** no se identifica una dependencia funcional entre atributos no clave. Los datos del incidente, usuario y unidad no se duplican; la asignación conserva sus identificadores y los atributos propios del periodo y de su retirada.

**Reglas relacionadas:** el trigger `trg_validar_alta_asignacion` hace inmutables el incidente, el destinatario y la fecha de inicio. Una asignación activa solo puede retirarse registrando una fecha final posterior al inicio; una fila retirada es inmutable y no se elimina físicamente. El alta exige que el incidente esté activo. Si el destinatario es un usuario, debe estar activo y pertenecer a la organización del incidente en la fecha de inicio; si es una unidad, debe estar activa y pertenecer a esa organización. Estas reglas temporales y de pertenencia no crean claves candidatas adicionales.

### 3.18. DOCUMENTO_ASOCIADO

**Atributos del SQL:**

| Atributo | Tipo | Nulabilidad / observación |
|---|---|---|
| `id_documento` | BIGINT IDENTITY | PK, NOT NULL |
| `id_incidente` | BIGINT | FK a INCIDENTE, NULL permitido |
| `id_persona` | BIGINT | FK a PERSONA, NULL permitido |
| `id_antecedente` | BIGINT | FK a ANTECEDENTE, NULL permitido |
| `nombre` | VARCHAR(200) | NOT NULL |
| `tipo_documento` | VARCHAR(80) | NULL permitido |
| `descripcion` | TEXT | NULL permitido |
| `referencia_simulada` | VARCHAR(500) | NOT NULL |
| `activo` | BOOLEAN | NOT NULL, valor por defecto TRUE |
| `fecha_creacion` | TIMESTAMPTZ | NOT NULL, valor por defecto CURRENT_TIMESTAMP |

**Claves:**
- PK: `id_documento`.
- El SQL no declara claves candidatas alternativas ni índices UNIQUE adicionales.
- Las tres FK de destino no son únicas por separado ni conjuntamente. El CHECK `ck_documento_destino`, mediante `num_nonnulls(...)=1`, exige que cada documento esté asociado exactamente a un incidente, una persona o un antecedente.
- Los índices sobre las FK son no únicos y parciales para omitir valores NULL; facilitan búsquedas, pero no identifican un documento.

**Dependencias funcionales relevantes:**
- `id_documento → id_incidente, id_persona, id_antecedente, nombre, tipo_documento, descripcion, referencia_simulada, activo, fecha_creacion`.
- No se puede afirmar que el destino, el nombre o la referencia simulada identifiquen de forma única un documento, ya que el DDL no establece esa unicidad.

**Justificación inicial:**
- **1FN:** cada documento se representa en una fila. Los campos descriptivos y la referencia simulada almacenan valores individuales. El CHECK impide registrar más de un destino en la misma fila y también impide que el documento quede sin destino.
- **2FN:** la PK es simple y no se identifican claves candidatas compuestas; no hay dependencias parciales.
- **3FN:** no se identifica una dependencia entre atributos no clave. Los datos del incidente, persona o antecedente no se duplican en el documento; se conserva una sola FK de destino según el tipo de asociación.

**Reglas relacionadas:** el trigger `trg_proteger_documento_asociado` hace inmutables las FK de destino y la fecha de creación, prohíbe el borrado físico y exige que el destino exista y esté activo al dar de alta el documento. Un documento archivado es inmutable y el archivado no puede combinarse con cambios de nombre, tipo, descripción o referencia simulada. Son reglas de trazabilidad y ciclo de vida, no claves alternativas.

### 3.19. AVISO_SEGUIMIENTO

**Atributos del SQL:**

| Atributo | Tipo | Nulabilidad / observación |
|---|---|---|
| `id_aviso` | BIGINT IDENTITY | PK, NOT NULL |
| `id_incidente` | BIGINT | FK a INCIDENTE, NOT NULL |
| `id_usuario_gestion` | BIGINT | FK a USUARIO, NULL permitido |
| `origen` | VARCHAR(20) | NOT NULL; CHECK: AUTOMATICO o MANUAL |
| `clave_deduplicacion` | VARCHAR(120) | NULL permitido; obligatoria para avisos automáticos y ausente en manuales |
| `estado` | VARCHAR(20) | NOT NULL, por defecto PENDIENTE; CHECK con cuatro estados |
| `descripcion` | TEXT | NULL permitido |
| `fecha_creacion` | TIMESTAMPTZ | NOT NULL, valor por defecto CURRENT_TIMESTAMP |
| `fecha_gestion` | TIMESTAMPTZ | NULL permitido |
| `activo` | BOOLEAN | NOT NULL, valor por defecto TRUE |

**Claves:**
- PK: `id_aviso`.
- El SQL no declara una clave candidata alternativa global para todas las filas.
- El índice único parcial `uq_aviso_clave_deduplicacion` garantiza que `clave_deduplicacion` no se repita cuando no es NULL. Por el CHECK `ck_aviso_origen_deduplicacion`, los avisos automáticos tienen una clave no nula y los manuales la tienen a NULL. Por tanto, la clave de deduplicación identifica de forma única los avisos automáticos, pero no identifica los avisos manuales ni es una clave candidata de toda la relación.
- El índice `idx_aviso_incidente_estado` y el índice parcial de usuario gestor son no únicos.

**Dependencias funcionales relevantes:**
- `id_aviso → id_incidente, id_usuario_gestion, origen, clave_deduplicacion, estado, descripcion, fecha_creacion, fecha_gestion, activo`.
- En el subconjunto de avisos automáticos, `clave_deduplicacion` identifica un aviso y determina sus demás atributos. Esta dependencia está condicionada a que la clave no sea NULL y no se extiende a los avisos manuales.

**Justificación inicial:**
- **1FN:** todos los atributos contienen valores individuales. Los códigos de origen y estado son escalares y están limitados por CHECK; las fechas se almacenan como marcas temporales y la descripción es un único texto.
- **2FN:** la clave candidata global identificada, `id_aviso`, es simple. La clave de deduplicación es un identificador alternativo condicionado al subconjunto automático, no una clave candidata de la relación completa.
- **3FN:** no se identifica una dependencia funcional global entre atributos no clave. Los CHECK relacionan el estado con la presencia o ausencia de responsable y fecha de gestión, pero no hacen que el valor concreto de un usuario o de una fecha quede determinado por el estado. Los datos descriptivos del incidente y del usuario se obtienen mediante las FK.

**Reglas relacionadas:** un aviso nuevo debe comenzar activo, en estado `PENDIENTE` y sin responsable ni fecha de gestión, asociado a un incidente activo. El trigger `trg_validar_aviso_seguimiento` hace inmutables el incidente, el origen, la clave de deduplicación y la fecha de creación; impide el borrado físico y limita las transiciones a `PENDIENTE → EN_GESTION/CANCELADO` y `EN_GESTION → GESTIONADO/CANCELADO`. Al iniciar la gestión exige un usuario activo y genera la fecha. Solo se archivan avisos terminales (`GESTIONADO` o `CANCELADO`), sin alterar sus demás datos; un aviso archivado solo puede reactivarse conservando la información y si el incidente continúa activo. Estas reglas preservan trazabilidad, mientras que la unicidad de la clave de deduplicación evita duplicar avisos automáticos.

### 3.20. AUDITORIA

**Atributos del SQL:**

| Atributo | Tipo | Nulabilidad / observación |
|---|---|---|
| `id_auditoria` | BIGINT IDENTITY | PK, NOT NULL |
| `id_usuario` | BIGINT | FK a USUARIO, NULL permitido; depende del origen |
| `id_organizacion_contexto` | BIGINT | FK a ORGANIZACION, NULL permitido |
| `origen` | VARCHAR(20) | NOT NULL; CHECK: USUARIO o SISTEMA |
| `entidad` | VARCHAR(80) | NULL permitido |
| `id_registro` | BIGINT | NULL permitido; debe aparecer junto a entidad o ambos ser NULL |
| `accion` | VARCHAR(40) | NOT NULL; CHECK con el catálogo de acciones permitido |
| `valores_anteriores` | JSONB | NULL permitido; si existe, debe ser un objeto JSON |
| `valores_nuevos` | JSONB | NULL permitido; si existe, debe ser un objeto JSON |
| `detalle` | TEXT | NULL permitido |
| `fecha_evento` | TIMESTAMPTZ | NOT NULL, valor por defecto CURRENT_TIMESTAMP |

**Claves:**
- PK: `id_auditoria`.
- El SQL no declara claves candidatas alternativas ni índices UNIQUE.
- Las FK de usuario y organización, y los índices de consulta por usuario, entidad/registro, fecha y organización/fecha, no identifican un evento de auditoría.

**Dependencias funcionales relevantes:**
- `id_auditoria → id_usuario, id_organizacion_contexto, origen, entidad, id_registro, accion, valores_anteriores, valores_nuevos, detalle, fecha_evento`.
- Las restricciones CHECK relacionan la nulabilidad de `id_usuario` con `origen`, y la de `entidad` con `id_registro`; no hacen que esos atributos identifiquen de forma única una fila.

**Justificación inicial:**
- **1FN:** los identificadores, códigos, marcas temporales y detalle son valores escalares. Sin embargo, `valores_anteriores` y `valores_nuevos` son objetos JSONB con pares clave/valor internos, y el diseño consulta individualmente la clave `estado` para analizar cambios. Por ello, no se afirma que esos dos atributos sean atómicos en sentido relacional estricto. Su tratamiento queda sujeto al análisis específico del apartado 5.1; la restricción actual solo exige un objeto JSON de nivel superior.
- **2FN:** la única clave candidata identificada es la PK simple `id_auditoria`; no se aprecian dependencias parciales respecto a una clave compuesta.
- **3FN:** con las dependencias derivables del DDL, no se identifica una dependencia funcional entre atributos no clave que determine otros atributos descriptivos. Los datos del usuario y de la organización se mantienen referenciados por FK, sin duplicar sus descripciones en el evento. La conclusión de normalización completa queda condicionada por el tratamiento de los snapshots JSONB.

**Reglas relacionadas:** el trigger `trg_proteger_auditoria` impide actualizar o eliminar físicamente los eventos, conservándolos como registros inmutables. La restricción `ck_auditoria_snapshots_objeto` comprueba el tipo JSON de nivel superior, pero no limita las claves internas ni garantiza que cada valor interno sea escalar. Además, el SQL no genera automáticamente las inserciones de auditoría: el registro explícito de los eventos corresponde al backend, según la decisión documentada en `DATABASE_DESIGN.md`.

### 3.21. EJECUCION_PROCESO

**Atributos del SQL:**

| Atributo | Tipo | Nulabilidad / observación |
|---|---|---|
| `id_ejecucion` | BIGINT IDENTITY | PK, NOT NULL |
| `codigo_proceso` | VARCHAR(100) | NOT NULL; CHECK: no vacío ni compuesto solo por espacios |
| `identificador_ejecucion` | VARCHAR(150) | NULL permitido; si existe, no puede estar vacío |
| `estado` | VARCHAR(20) | NOT NULL; CHECK: EN_EJECUCION, COMPLETADA o FALLIDA |
| `numero_intento` | INTEGER | NOT NULL, por defecto 1; CHECK: mayor o igual que 1 |
| `fecha_inicio` | TIMESTAMPTZ | NOT NULL, valor por defecto CURRENT_TIMESTAMP |
| `fecha_fin` | TIMESTAMPTZ | NULL mientras está en curso; obligatoria al finalizar |
| `resultado` | JSONB | NULL permitido; el DDL no fija estructura ni tipo JSON interno |
| `detalle_error` | TEXT | NULL permitido salvo cuando el estado es FALLIDA |

**Claves:**
- PK: `id_ejecucion`.
- Índice único parcial `uq_ejecucion_idempotencia` sobre `(codigo_proceso, identificador_ejecucion)`, aplicable únicamente cuando `identificador_ejecucion IS NOT NULL`.
- La pareja código-identificador permite evitar duplicados de una misma ejecución lógica cuando se facilita el identificador, pero no es clave candidata global: existen ejecuciones sin identificador y el índice parcial no cubre esas filas.
- Los índices sobre proceso/fecha y estado son no únicos.

**Dependencias funcionales relevantes:**
- `id_ejecucion → codigo_proceso, identificador_ejecucion, estado, numero_intento, fecha_inicio, fecha_fin, resultado, detalle_error`.
- `(codigo_proceso, identificador_ejecucion)` identifica de forma única las filas que tienen identificador no nulo; esta dependencia se limita a ese subconjunto y no se extiende a todas las ejecuciones.

**Justificación inicial:**
- **1FN:** los códigos, estados, intentos, fechas y detalle de error son atributos escalares. No obstante, `resultado` es JSONB y el esquema no impone que sea un escalar, un objeto con claves cerradas ni una estructura concreta. No se puede acreditar su atomicidad con el DDL actual. El análisis y las alternativas quedan desarrollados en el apartado 5.1; no se considera resuelta la 1FN de esta relación.
- **2FN:** la única clave candidata global identificada es la PK simple `id_ejecucion`. La pareja de idempotencia es una unicidad condicionada y no se toma como clave candidata de la relación completa.
- **3FN:** no se identifica una dependencia funcional global entre atributos no clave. Los CHECK relacionan el estado con la presencia de fecha final y detalle de error, pero no determinan los valores concretos de esas columnas para las distintas ejecuciones. La conclusión final queda condicionada por la decisión sobre `resultado` JSONB.

**Reglas relacionadas:** el trigger `trg_validar_ejecucion_proceso` impide el borrado físico y hace inmutables el código, identificador, número de intento y fecha de inicio. Toda ejecución nueva comienza en `EN_EJECUCION` y sin fecha final; solo puede pasar a `COMPLETADA` o `FALLIDA`, y el trigger establece automáticamente `fecha_fin`. Una ejecución finalizada es inmutable. El CHECK exige un detalle de error no vacío para ejecuciones fallidas. Estas reglas controlan el ciclo de vida, pero no añaden claves candidatas diferentes de la unicidad parcial de idempotencia.

### 3.22. ALERTA_TECNICA

**Atributos del SQL:**

| Atributo | Tipo | Nulabilidad / observación |
|---|---|---|
| `id_alerta` | BIGINT IDENTITY | PK, NOT NULL |
| `id_usuario_responsable` | BIGINT | FK a USUARIO, NULL permitido |
| `id_alerta_anterior` | BIGINT | FK autorreferente a ALERTA_TECNICA, NULL permitido |
| `codigo` | VARCHAR(100) | NOT NULL, no vacío según CHECK |
| `origen` | VARCHAR(100) | NOT NULL, no vacío según CHECK |
| `recurso` | VARCHAR(200) | NULL permitido |
| `severidad` | VARCHAR(20) | NOT NULL; CHECK: INFO, WARNING, ERROR o CRITICAL |
| `estado` | VARCHAR(20) | NOT NULL, por defecto NUEVA; CHECK con cuatro estados |
| `descripcion` | TEXT | NOT NULL y no vacía |
| `observacion_final` | TEXT | NULL permitido; si existe, no puede estar vacía |
| `numero_ocurrencias` | INTEGER | NOT NULL, por defecto 1; CHECK: mayor o igual que 1 |
| `primera_ocurrencia` | TIMESTAMPTZ | NOT NULL, valor por defecto CURRENT_TIMESTAMP |
| `ultima_ocurrencia` | TIMESTAMPTZ | NOT NULL, valor por defecto CURRENT_TIMESTAMP |
| `fecha_resolucion` | TIMESTAMPTZ | NULL hasta resolver |
| `fecha_cierre` | TIMESTAMPTZ | NULL hasta cerrar |

**Claves:**
- PK: `id_alerta`.
- No existe una clave candidata alternativa global para todos los estados.
- El índice único parcial `uq_alerta_abierta_deduplicacion` se aplica a la expresión `(codigo, origen, COALESCE(recurso, ''))` solo cuando `estado IN ('NUEVA', 'EN_REVISION')`. Evita alertas abiertas duplicadas por ese conjunto de valores y trata `recurso NULL` como cadena vacía para la comparación.
- La expresión única solo identifica una alerta dentro del subconjunto abierto. Al pasar a `RESUELTA` o `CERRADA`, la fila deja de estar incluida en el índice; por tanto, no es una clave candidata global ni identifica alertas de todos los estados.
- Las FK de responsable y alerta anterior no son únicas.

**Dependencias funcionales relevantes:**
- `id_alerta → id_usuario_responsable, id_alerta_anterior, codigo, origen, recurso, severidad, estado, descripcion, observacion_final, numero_ocurrencias, primera_ocurrencia, ultima_ocurrencia, fecha_resolucion, fecha_cierre`.
- `(codigo, origen, COALESCE(recurso, ''))` determina una fila únicamente para las alertas cuyo estado es `NUEVA` o `EN_REVISION`. No se extiende al conjunto completo de alertas históricas.

**Justificación inicial:**
- **1FN:** cada columna almacena un valor individual: códigos, nivel de severidad, estado, contador, textos y fechas. No se definen colecciones ni atributos JSON en esta relación.
- **2FN:** la clave candidata global identificada, `id_alerta`, es simple. La expresión compuesta del índice parcial solo es única dentro del subconjunto abierto y no se usa como clave candidata de toda la relación.
- **3FN:** no se identifica una dependencia funcional global entre atributos no clave. El estado condiciona la obligatoriedad y cronología de determinadas fechas y de la observación final, pero no determina los valores concretos de esas fechas ni de los demás atributos. Los datos del usuario responsable y de la alerta anterior se referencian mediante FK, sin duplicar sus datos descriptivos.

**Reglas relacionadas:** el trigger `fn_validar_alerta_tecnica` impide el borrado físico. Una alerta nueva comienza en estado `NUEVA` y sin fechas de resolución o cierre; si se asigna responsable, debe estar activo. La identidad (código, origen, recurso, alerta anterior y primera ocurrencia) es inmutable; una alerta cerrada no puede modificarse. El contador y la última ocurrencia no pueden retroceder y el responsable no puede sustituirse ni retirarse. Las transiciones permitidas son `NUEVA → EN_REVISION/RESUELTA`, `EN_REVISION → RESUELTA` y `RESUELTA → CERRADA`. Resolver exige registrar una acción correctiva y una verificación; cerrar exige resolución previa y observación final. Estas reglas sostienen la trazabilidad; el índice parcial deduplica únicamente alertas abiertas.

### 3.23. ACTUACION_ALERTA

**Atributos del SQL:**

| Atributo | Tipo | Nulabilidad / observación |
|---|---|---|
| `id_actuacion` | BIGINT IDENTITY | PK, NOT NULL |
| `id_alerta` | BIGINT | FK a ALERTA_TECNICA, NOT NULL |
| `id_usuario` | BIGINT | FK a USUARIO, NULL permitido |
| `tipo_actuacion` | VARCHAR(40) | NOT NULL; CHECK con siete tipos de actuación |
| `descripcion` | TEXT | NOT NULL; CHECK: no vacía ni compuesta solo por espacios |
| `fecha_actuacion` | TIMESTAMPTZ | NOT NULL, valor por defecto CURRENT_TIMESTAMP |

**Claves:**
- PK: `id_actuacion`.
- El SQL no declara claves candidatas alternativas ni índices UNIQUE.
- El índice `idx_actuacion_alerta_fecha` sobre `(id_alerta, fecha_actuacion)` no es único: permite registrar varias actuaciones para una alerta, incluso con la misma marca temporal.

**Dependencias funcionales relevantes:**
- `id_actuacion → id_alerta, id_usuario, tipo_actuacion, descripcion, fecha_actuacion`.
- Ni la alerta y fecha, ni el usuario, tipo o descripción identifican de forma única una actuación conforme al DDL.

**Justificación inicial:**
- **1FN:** todos los atributos contienen valores individuales. El tipo es un código de un catálogo cerrado mediante CHECK y la descripción es un único texto obligatorio y no vacío.
- **2FN:** la única clave candidata identificada es la PK simple `id_actuacion`; no se aprecian dependencias parciales respecto a una clave compuesta.
- **3FN:** no se identifica una dependencia funcional entre atributos no clave. La descripción, tipo y fecha describen la actuación; los datos de la alerta y del usuario se obtienen mediante sus FK y no se duplican en la tabla.

**Reglas relacionadas:** el trigger `trg_proteger_actuacion_alerta` impide actualizar o eliminar físicamente las actuaciones. Por tanto, la relación funciona como un registro append-only de trazabilidad. El SQL no establece una unicidad por alerta, fecha o tipo; varias actuaciones del mismo tipo pueden registrarse para una alerta, lo que permite dejar constancia de acciones correctivas y verificaciones separadas.

### 3.24. CONFIGURACION_UMBRAL

**Atributos del SQL:**

| Atributo | Tipo | Nulabilidad / observación |
|---|---|---|
| `id_configuracion` | BIGINT IDENTITY | PK, NOT NULL |
| `codigo` | VARCHAR(100) | NOT NULL; CHECK: mayúsculas, sin espacios laterales y no vacío |
| `version` | INTEGER | NOT NULL; CHECK: mayor o igual que 1 |
| `valor` | NUMERIC(15,4) | NOT NULL; CHECK: mayor o igual que cero |
| `severidad` | VARCHAR(20) | NOT NULL; CHECK con INFO, WARNING, ERROR o CRITICAL |
| `condicion` | VARCHAR(250) | NOT NULL |
| `motivo` | TEXT | NOT NULL |
| `fecha_efectiva` | TIMESTAMPTZ | NOT NULL, valor por defecto CURRENT_TIMESTAMP |
| `vigente` | BOOLEAN | NOT NULL, valor por defecto TRUE |

**Claves:**
- PK: `id_configuracion`.
- Clave candidata alternativa compuesta: `(LOWER(BTRIM(codigo)), version)`, por el índice único no parcial `uq_umbral_codigo_version_normalizado`. Ambos componentes son obligatorios; el CHECK normaliza el código almacenado y exige una versión positiva.
- El índice único parcial `uq_umbral_vigente` sobre `LOWER(BTRIM(codigo))`, con `WHERE vigente = TRUE`, garantiza una sola versión vigente por código normalizado. Esta unicidad se limita a las filas vigentes y no es una clave candidata global, ya que el histórico conserva varias versiones del mismo código.
- `idx_umbral_codigo_fecha` es un índice no único para consultar por código y fecha efectiva.

**Dependencias funcionales relevantes:**
- `id_configuracion → codigo, version, valor, severidad, condicion, motivo, fecha_efectiva, vigente`.
- `(LOWER(BTRIM(codigo)), version) → valor, severidad, condicion, motivo, fecha_efectiva, vigente`, además de identificar el propio código y versión.
- El código normalizado por sí solo no determina todos los atributos de la relación porque puede tener varias versiones históricas. Solo identifica una fila dentro del subconjunto vigente gracias al índice parcial.

**Justificación inicial:**
- **1FN:** todos los campos son valores individuales: identificadores, código, número de versión, valor numérico, severidad, condición textual, motivo, fecha y estado de vigencia. El esquema no almacena la condición como una lista ni como un documento JSON.
- **2FN:** con la clave candidata compuesta código normalizado-versión, los atributos de configuración describen la versión concreta. No se identifica una dependencia parcial de los atributos descriptivos respecto al código por sí solo, porque un código puede tener varias versiones; tampoco la versión numérica aislada identifica una configuración.
- **3FN:** no se deriva del SQL una dependencia funcional entre atributos no clave. Severidad, valor, condición, motivo y fecha efectiva pertenecen a la versión identificada por código y versión; el modelo conserva cada versión como fila independiente, sin sobrescribir el contenido histórico.

**Reglas relacionadas:** el trigger `trg_proteger_version_umbral` impide eliminar versiones y hace inmutable su contenido (código, versión, valor, severidad, condición, fecha efectiva y motivo). Una versión nueva debe ser la siguiente en la secuencia del código y debe crearse vigente. Una versión histórica no puede reactivarse; la versión vigente puede pasar a no vigente. El bloqueo transaccional por código coordina las altas concurrentes y el índice parcial asegura que no haya dos versiones vigentes simultáneas. Estas reglas refuerzan la gestión de versiones y la integridad, pero no cambian la clave candidata compuesta global.

## 4. Primera observación sobre las formas normales

Con la inspección inicial del SQL:
- Las veinticuatro relaciones tienen atributos definidos como valores escalares en el DDL, salvo las columnas JSONB de AUDITORIA y EJECUCION_PROCESO que se mantienen como excepciones pendientes de resolver; en PERSONA se deja además como criterio de uso que los campos de contacto no se utilicen para concatenar varios valores.
- Las veinticuatro tienen una clave primaria simple.
- ORGANIZACION, PERFIL, PERSONA, TIPO_ANTECEDENTE, TIPO_INCIDENTE y UBICACION tienen claves candidatas alternativas sobre atributos o expresiones de nombre/código; PERSONA, TIPO_ANTECEDENTE, TIPO_INCIDENTE y UBICACION las implementan mediante expresiones normalizadas.
- ESTADO_INCIDENTE tiene la clave candidata alternativa `codigo`, declarada UNIQUE y NOT NULL.
- UNIDAD_ORGANIZATIVA tiene una clave candidata alternativa compuesta `(id_organizacion, nombre)`.
- USUARIO tiene dos índices únicos sobre expresiones normalizadas.
- TRANSICION_ESTADO_INCIDENTE tiene la clave candidata alternativa compuesta `(id_estado_origen, id_estado_destino)`.
- VINCULACION_PERSONA_INCIDENTE tiene un índice único parcial sobre `(id_persona, id_incidente, tipo_vinculacion)` para filas activas; no es una clave candidata global de toda la tabla.
- INCIDENTE y DOCUMENTO_ASOCIADO no declaran claves alternativas ni índices únicos adicionales; sus índices individuales son no únicos.
- ASIGNACION_INCIDENTE contiene dos índices únicos parciales para asignaciones activas de usuario o unidad; no son claves candidatas globales.
- AVISO_SEGUIMIENTO tiene una clave de deduplicación única para el subconjunto de avisos automáticos, pero no una clave alternativa global para toda la relación.
- EJECUCION_PROCESO tiene una clave de idempotencia compuesta única solo cuando se informa `identificador_ejecucion`; no es global para las filas sin identificador.
- ALERTA_TECNICA tiene un índice único parcial sobre una expresión para alertas abiertas (`NUEVA` o `EN_REVISION`); no es clave candidata global.
- CONFIGURACION_UMBRAL tiene una clave candidata alternativa compuesta por código normalizado y versión; además, un índice parcial limita a una la versión vigente por código.
- ACTUACION_ALERTA no declara clave candidata alternativa; su índice por alerta y fecha es no único y la tabla es append-only.
- Las tres tablas de historial tienen claves candidatas temporales implícitas derivadas de restricciones EXCLUDE.
- ANTECEDENTE no declara una clave alternativa; sus dos FK no deben considerarse una clave compuesta porque el SQL no impide repetir el par.

Las conclusiones de 1FN, 2FN y 3FN de las relaciones 1–24 son iniciales y se basan en las dependencias funcionales derivables del esquema y en las reglas documentadas. La revisión final debe contrastar también las reglas del dominio que no pueden deducirse únicamente del DDL.

### 4.1. Resultado de la revisión cruzada del esquema

Se ha hecho una segunda comprobación mecánica comparando las columnas de cada `CREATE TABLE` del SQL canónico con las fichas de esta matriz:

| Comprobación | Resultado |
|---|---|
| Relaciones del SQL frente a apartados de la matriz | 24 de 24 coinciden por nombre y orden. |
| Atributos documentados frente a columnas del DDL | 187 de 187 columnas documentadas; no se han detectado atributos omitidos ni añadidos. |
| Justificación de formas normales | Las 24 fichas contienen apartados separados de 1FN, 2FN y 3FN. |
| Restricciones de unicidad | Los 14 índices `CREATE UNIQUE INDEX` y las 5 restricciones `UNIQUE` están identificados en el análisis. |
| Restricciones temporales | Las 3 restricciones `EXCLUDE` están identificadas y relacionadas con las claves candidatas temporales. |

**Conclusión provisional de 1FN:**
- En 22 relaciones, el DDL almacena valores escalares por columna. En `PERSONA`, esto depende además de que el backend trate teléfono, email, domicilio y observaciones como valores individuales y no como listas concatenadas.
- En `AUDITORIA`, los snapshots JSONB almacenan objetos con varias propiedades; además, el diseño consulta internamente `estado`. No se considera acreditada la atomicidad estricta de esas dos columnas.
- En `EJECUCION_PROCESO`, el DDL permite cualquier tipo de valor JSONB y no define una estructura ni una regla de uso opaco. La 1FN no se puede acreditar con el diseño actual.

**Conclusión provisional de 2FN:**
- Las claves candidatas simples no presentan dependencias parciales.
- Se han revisado expresamente las claves candidatas compuestas de `UNIDAD_ORGANIZATIVA`, las tres tablas de historial, `TRANSICION_ESTADO_INCIDENTE` y `CONFIGURACION_UMBRAL`. Con las dependencias derivables del DDL y las reglas de dominio documentadas, no se ha identificado una dependencia parcial de atributos no clave respecto de una parte propia de esas claves.
- En `AUDITORIA` y `EJECUCION_PROCESO`, la conclusión de 2FN no se declara cerrada mientras no se resuelva primero la atomicidad de sus atributos JSONB.

**Conclusión provisional de 3FN:**
- No se ha identificado una dependencia funcional entre atributos no clave que introduzca una dependencia transitiva dentro de las otras 22 relaciones.
- Los datos descriptivos de entidades relacionadas se mantienen en sus tablas y se referencian mediante FK, en vez de repetirse en las relaciones dependientes.
- Esta conclusión se basa en el DDL y en las reglas de dominio que están documentadas. No sustituye la comprobación de reglas de negocio adicionales que pudieran aparecer durante la implementación.
- En `AUDITORIA` y `EJECUCION_PROCESO`, 3FN queda pendiente de la resolución de 1FN y de la revisión posterior de sus dependencias.

Esta revisión aumenta la confianza en la cobertura de la matriz, pero no equivale todavía a declarar todo el modelo en 3FN: siguen pendientes la decisión de diseño sobre JSONB y la validación final de las dependencias funcionales con el dominio completo.

## 5. Aspectos que requieren revisión específica en el resto del modelo

- En `AUDITORIA`, `valores_anteriores` y `valores_nuevos` son JSONB.
- En `EJECUCION_PROCESO`, `resultado` es JSONB.
- En las tablas de historial, las restricciones EXCLUDE regulan solapamientos temporales. En las tres revisadas también implican combinaciones candidatas con la fecha de inicio, pero deben describirse como claves derivadas de reglas temporales, no como restricciones UNIQUE convencionales.
- En `VINCULACION_PERSONA_INCIDENTE`, `ASIGNACION_INCIDENTE`, `AVISO_SEGUIMIENTO`, `ALERTA_TECNICA` y `CONFIGURACION_UMBRAL` hay índices únicos parciales o expresionales. Se debe distinguir la unicidad condicionada de una clave candidata de toda la relación.
- Las restricciones CHECK, triggers y reglas temporales pueden reforzar integridad, pero no sustituyen el análisis de dependencias funcionales.



### 5.1. Análisis inicial de atomicidad de los campos JSONB

El hecho de que PostgreSQL almacene un documento JSONB como un único valor de columna no demuestra, por sí solo, que ese atributo sea atómico desde el punto de vista semántico de la primera forma normal. Hay que comprobar qué representa el documento y si sus componentes internos tienen significado propio para el sistema.

**AUDITORIA.valores_anteriores y AUDITORIA.valores_nuevos**

- Ambos atributos son anulables y de tipo JSONB.
- La restricción `ck_auditoria_snapshots_objeto` exige que, cuando no sean NULL, el valor de nivel superior sea un objeto JSON.
- El diseño funcional prevé que cada snapshot contenga pares clave/valor de los campos afectados por una operación. Además, para los cambios de estado de una incidencia se ha definido la clave `estado` y la consulta de `valores_nuevos ->> 'estado'` para localizar el último cambio a `PENDIENTE`.
- Por tanto, estos documentos no se utilizan únicamente como un bloque opaco: contienen atributos internos con significado funcional y uno de ellos ya se consulta individualmente. El objeto puede representar varios valores de atributos dentro de una sola columna.
- La restricción actual solo valida que el nivel superior sea un objeto. No impide que sus propiedades contengan a su vez arrays u otros objetos, ni define un conjunto cerrado de claves o tipos escalares.

**Valoración inicial:** bajo una interpretación estricta de 1FN, los snapshots son estructuras compuestas y no puede afirmarse que `valores_anteriores` y `valores_nuevos` sean atómicos por el mero hecho de ser columnas JSONB. Constituyen un punto de excepción que debe resolverse o justificarse expresamente. La consulta de la clave `estado` refuerza que, al menos en ese uso, el contenido interno forma parte del modelo de información.

**EJECUCION_PROCESO.resultado**

- El atributo es anulable y de tipo JSONB.
- A diferencia de los snapshots de auditoría, la tabla no declara un CHECK que limite el valor a un objeto JSON. El DDL no establece una estructura, unas claves permitidas ni tipos de valor.
- Con la definición actual no se puede saber si se almacenará un escalar indivisible o un resultado compuesto por varias propiedades, listas u objetos anidados.

**Valoración inicial:** no hay información suficiente para demostrar que `resultado` cumpla 1FN. Solo podría tratarse como valor atómico si el dominio del proyecto lo define como un resultado opaco que se almacena y recupera como unidad, sin depender de sus componentes internos. Esa condición no está establecida en el esquema ni documentada como regla funcional; si el resultado contiene datos consultables por separado, la columna representa una estructura compuesta.

**Alternativas para resolverlo**

1. **Modelo relacional estricto:** trasladar cada dato interno relevante a relaciones dependientes, con una fila por atributo del snapshot o del resultado y valores escalares tipados. Para auditoría habría que distinguir el lado anterior/nuevo y el campo modificado; para procesos, definir el esquema de salida o relaciones específicas por tipo de proceso. Los valores compuestos o multivaluados también tendrían que modelarse sin volver a introducir listas u objetos anidados en una única celda.
2. **Excepción semiestructurada documentada:** mantener JSONB por la flexibilidad de los snapshots y resultados variables, pero reconocer que no se acredita la atomicidad estricta de esos atributos y explicar el motivo, sus límites y las operaciones permitidas. Esta decisión no permite afirmar sin matices que todas las relaciones cumplen 1FN.

**Decisión provisional:** no se cambia el SQL canónico durante esta revisión. Se registra la limitación para decidir, dentro del control de cambios y según el criterio docente, si se normalizan estos contenidos o se aceptan como excepciones semiestructuradas justificadas. Hasta resolverlo, no se considera cerrada la comprobación de 1FN para `AUDITORIA` y `EJECUCION_PROCESO`, ni el criterio de aceptación JSONB de SAPO-031.

### 5.2. Propuesta preferente para resolver las excepciones JSONB

La revisión del alcance funcional y del estado del código permite concretar una solución, en lugar de mantener abiertas indefinidamente las dos alternativas genéricas:

**A. Sustituir los snapshots de AUDITORIA por una relación hija**

Se propone retirar `AUDITORIA.valores_anteriores` y `AUDITORIA.valores_nuevos` y crear `AUDITORIA_CAMPO`, con una fila por cada campo modificado en un evento:

| Atributo propuesto | Función |
|---|---|
| `id_auditoria_campo` | PK de la línea de detalle |
| `id_auditoria` | FK NOT NULL a AUDITORIA |
| `nombre_campo` | Nombre del atributo modificado |
| `valor_anterior` | Valor anterior serializado como texto escalar |
| `valor_nuevo` | Valor nuevo serializado como texto escalar |
| `anterior_presente` | Booleano que distingue un valor anterior SQL NULL de la ausencia de valor anterior |
| `nuevo_presente` | Booleano equivalente para el valor nuevo |

Se impondría `UNIQUE (id_auditoria, nombre_campo)` para que un evento no repita la misma línea de campo. Cada fila representa un solo campo y sus dos valores; no contiene un objeto ni una lista dentro de una columna. Los indicadores de presencia permiten distinguir una columna cuyo valor era SQL NULL de un lado que no existía (por ejemplo, el lado anterior de un evento `INSERT`). Los valores se serializarían en un formato textual estable e independiente de la configuración regional (por ejemplo, fechas ISO 8601, números con punto decimal y booleanos `true/false`).

El evento de cambio de estado requerido por SAPO-018 se representaría con una fila `nombre_campo='estado'`, `valor_anterior='EN_GESTION'`, `valor_nuevo='PENDIENTE'`, ambos indicadores de presencia a `TRUE`. La consulta del proceso pasaría a unir AUDITORIA con AUDITORIA_CAMPO y filtrar por el campo `estado`, `nuevo_presente=TRUE` y el valor nuevo `PENDIENTE`. El evento seguiría insertándose en la misma transacción que la actualización de INCIDENTE.

La tabla de detalle también conserva los snapshots de los demás campos relevantes, excluyendo contraseñas, tokens, secretos y datos sensibles innecesarios, tal como establece la línea base.

**B. Retirar EJECUCION_PROCESO.resultado del incremento actual**

SAPO-019 exige registrar cada ejecución, su identificador idempotente y su estado; no exige conservar un documento dinámico de resultados. La tabla ya dispone de código de proceso, identificador, estado, número de intento, fechas y detalle de error. Se propone eliminar `resultado JSONB` del modelo del incremento, en vez de añadir una relación genérica de pares clave/valor sin un requisito que la justifique.

Si durante una evolución posterior aparece un requisito para guardar métricas o resultados, se definirán atributos escalares tipados o una relación hija con campos y dominios concretos, a partir de los datos que realmente deban consultarse. No se volverá a introducir un JSON de estructura abierta por comodidad.

**Estado de la propuesta:** esta solución es la recomendación de diseño derivada de SAPO-018, SAPO-019 y del requisito de normalización. Todavía no se ha aplicado al SQL canónico ni a la base activa. Antes de hacerlo se debe documentar el control de cambios, crear una migración versionada que preserve cualquier dato existente, actualizar las pruebas SQL y verificar el resultado en una copia aislada. También habrá que actualizar el contrato técnico de SAPO-018 para consultar AUDITORIA_CAMPO en vez de una propiedad JSON. No se debe ejecutar ningún cambio directamente sobre la base histórica ni sobre la base activa sin esa validación.

## 6. Pendiente de completar

1. Validar con el criterio de la asignatura la propuesta de sustitución de los snapshots JSONB por `AUDITORIA_CAMPO` y retirada de `EJECUCION_PROCESO.resultado` del incremento.
2. Si se adopta la propuesta, tramitar el control de cambios: actualizar SQL canónico, crear migración de preservación de datos, adaptar el contrato de SAPO-018 y las pruebas SQL, y validar en una copia aislada.
3. Repetir la revisión de 1FN sobre el esquema resultante y cerrar las justificaciones de 2FN y 3FN a partir de las dependencias definitivas.
4. Actualizar `DATABASE_DESIGN.md`, `PROJECT_BASELINE.md` y los criterios de aceptación de SAPO-031 cuando el cambio esté probado.
5. Mantener la historia abierta hasta disponer de las evidencias del SQL, la migración y las pruebas.


---

**Alcance de esta revisión:** se ha contrastado la matriz con las 24 relaciones y sus 187 columnas; los apartados de atributos, claves, dependencias y formas normales están presentes en las 24 fichas. Se han contrastado los 14 índices UNIQUE, las 5 restricciones UNIQUE y las 3 restricciones EXCLUDE. La primera pasada de 1FN–3FN queda documentada, pero AUDITORIA y EJECUCION_PROCESO mantienen una excepción pendiente por JSONB. Se propone una modificación controlada del modelo, aún no aplicada ni aprobada. No se han ejecutado sentencias de modificación ni migraciones sobre PostgreSQL.
