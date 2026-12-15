# Matriz de normalización del modelo de datos — S.A.P.O.

**Proyecto:** S.A.P.O. — Sistema Avanzado Policial Operativo  
**Asignatura:** Proyecto de Ingeniería de Software (47GIIN) — VIU  
**Revisión inicial:** 15/12/2026  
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
| 8 | Personas y antecedentes | `PERSONA` | Pendiente |
| 9 | Personas y antecedentes | `TIPO_ANTECEDENTE` | Pendiente |
| 10 | Personas y antecedentes | `ANTECEDENTE` | Pendiente |
| 11 | Incidentes y catálogos | `TIPO_INCIDENTE` | Pendiente |
| 12 | Incidentes y catálogos | `ESTADO_INCIDENTE` | Pendiente |
| 13 | Incidentes y catálogos | `TRANSICION_ESTADO_INCIDENTE` | Pendiente |
| 14 | Incidentes y catálogos | `UBICACION` | Pendiente |
| 15 | Incidentes y catálogos | `INCIDENTE` | Pendiente |
| 16 | Incidentes y catálogos | `VINCULACION_PERSONA_INCIDENTE` | Pendiente |
| 17 | Operación y trazabilidad | `ASIGNACION_INCIDENTE` | Pendiente |
| 18 | Operación y trazabilidad | `DOCUMENTO_ASOCIADO` | Pendiente |
| 19 | Operación y trazabilidad | `AVISO_SEGUIMIENTO` | Pendiente |
| 20 | Operación y trazabilidad | `AUDITORIA` | Pendiente |
| 21 | Procesos y alertas técnicas | `EJECUCION_PROCESO` | Pendiente |
| 22 | Procesos y alertas técnicas | `ALERTA_TECNICA` | Pendiente |
| 23 | Procesos y alertas técnicas | `ACTUACION_ALERTA` | Pendiente |
| 24 | Procesos y alertas técnicas | `CONFIGURACION_UMBRAL` | Pendiente |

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
- Clave candidata alternativa: `nombre`, por la restricción UNIQUE y NOT NULL.

**Dependencias funcionales relevantes:**
- `id_organizacion → nombre, descripcion, activo, fecha_creacion`.
- `nombre → id_organizacion, descripcion, activo, fecha_creacion`.

**Observación inicial de normalización:** los atributos definidos son escalares en el esquema y cada fila representa una organización. No se aprecia una clave compuesta, por lo que no aparece una dependencia parcial respecto a la PK. La posible dependencia transitiva se revisará cuando se analicen las reglas del dominio; con el SQL actual no se identifica otra clave no primaria de la que dependan atributos descriptivos.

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
- Clave candidata alternativa: `(id_organizacion, nombre)`, por la restricción UNIQUE.
- El SQL también declara UNIQUE `(id_unidad, id_organizacion)`. No es una clave candidata mínima porque `id_unidad` ya identifica por sí sola cada fila; se conserva como restricción de unicidad compuesta para las referencias que la necesiten.

**Dependencia funcional relevante:**
- `id_unidad → id_organizacion, nombre, descripcion, activo, fecha_creacion`.
- `(id_organizacion, nombre) → id_unidad, descripcion, activo, fecha_creacion`.

**Observación inicial de normalización:** la clave primaria es simple. La relación contiene la FK `id_organizacion`, pero la descripción de la organización no se duplica en esta tabla: se obtiene mediante la relación. No se observa dependencia parcial con respecto a la PK. La dependencia basada en la clave alternativa compuesta se revisará en el análisis 3FN, comprobando si existen atributos no clave que dependan solo de una parte de esa clave.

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

**Observación inicial de normalización:** el código identifica un perfil y la restricción CHECK normaliza su formato a mayúsculas y sin espacios laterales. Los atributos son escalares y la PK es simple. No se aprecia dependencia parcial; se revisará si existe alguna regla externa que haga depender un atributo descriptivo de otro atributo no clave.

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

**Observación inicial de normalización:** los atributos están almacenados como valores escalares. La clave primaria es simple, por lo que no se aprecia dependencia parcial. Las claves alternativas se basan en expresiones funcionales; el análisis 3FN debe considerar esa normalización y comprobar que no haya atributos no clave que determinen otros atributos no clave.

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

## 4. Primera observación sobre las formas normales

Con la inspección inicial del SQL:
- Las siete relaciones revisadas tienen atributos definidos como tipos escalares de PostgreSQL.
- Las siete tienen una clave primaria simple generada por identidad.
- `ORGANIZACION.nombre` y `PERFIL.codigo` son claves candidatas alternativas declaradas directamente.
- `UNIDAD_ORGANIZATIVA` tiene una clave candidata alternativa compuesta `(id_organizacion, nombre)`.
- `USUARIO` tiene dos índices únicos sobre expresiones normalizadas, que se deben describir exactamente como tales.
- Las tres tablas de historial tienen claves candidatas temporales implícitas derivadas de restricciones EXCLUDE. No son restricciones `UNIQUE` convencionales, aunque sus reglas de no solapamiento impiden repetir la misma combinación de entidad y fecha de inicio.
- No se declara en estas siete relaciones ningún atributo JSON, array ni colección.

Esto recoge la justificación inicial de 1FN, 2FN y 3FN para las relaciones 1–7. Las conclusiones siguen sujetas a la revisión cruzada de las dependencias funcionales del dominio y de las reglas de negocio antes de cerrar SAPO-031.

## 5. Aspectos que requieren revisión específica en el resto del modelo

- En `AUDITORIA`, `valores_anteriores` y `valores_nuevos` son JSONB.
- En `EJECUCION_PROCESO`, `resultado` es JSONB.
- En las tablas de historial, las restricciones EXCLUDE regulan solapamientos temporales. En las tres revisadas también implican combinaciones candidatas con la fecha de inicio, pero deben describirse como claves derivadas de reglas temporales, no como restricciones UNIQUE convencionales.
- En `VINCULACION_PERSONA_INCIDENTE`, `ASIGNACION_INCIDENTE`, `AVISO_SEGUIMIENTO`, `ALERTA_TECNICA` y `CONFIGURACION_UMBRAL` hay índices únicos parciales o expresionales. Se debe distinguir la unicidad condicionada de una clave candidata de toda la relación.
- Las restricciones CHECK, triggers y reglas temporales pueden reforzar integridad, pero no sustituyen el análisis de dependencias funcionales.

## 6. Pendiente de completar

1. Revisar atributos, claves y dependencias de las relaciones 8–24.
2. Completar la justificación tabla por tabla de 1FN, 2FN y 3FN.
3. Analizar de forma expresa la atomicidad y el modelado JSONB.
4. Revisar si hay excepciones o descomposiciones justificadas.
5. Contrastar el documento final con el SQL canónico y actualizar la sección de normalización de `DATABASE_DESIGN.md` cuando el análisis esté cerrado.

---

**Alcance de esta revisión:** inventario de las 24 relaciones confirmado y análisis inicial documentado de las relaciones 1–7. Las conclusiones sobre historiales se apoyan en las restricciones EXCLUDE y en las reglas temporales del SQL canónico; deberán someterse a la revisión cruzada final. No se han ejecutado sentencias de modificación ni migraciones sobre PostgreSQL.
