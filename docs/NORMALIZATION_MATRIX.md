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
| 1 | Organización, unidades y acceso | `ORGANIZACION` | Iniciada |
| 2 | Organización, unidades y acceso | `UNIDAD_ORGANIZATIVA` | Iniciada |
| 3 | Organización, unidades y acceso | `PERFIL` | Iniciada |
| 4 | Organización, unidades y acceso | `USUARIO` | Iniciada |
| 5 | Organización, unidades y acceso | `HISTORIAL_PERTENENCIA_ORGANIZATIVA` | Pendiente |
| 6 | Organización, unidades y acceso | `HISTORIAL_UNIDAD_USUARIO` | Pendiente |
| 7 | Organización, unidades y acceso | `HISTORIAL_PERFIL_USUARIO` | Pendiente |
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

## 4. Primera observación sobre las formas normales

Con la inspección inicial del SQL:
- Las cuatro relaciones anteriores tienen atributos definidos como tipos escalares de PostgreSQL.
- Las cuatro tienen clave primaria simple.
- `ORGANIZACION.nombre` y `PERFIL.codigo` son claves candidatas alternativas declaradas directamente.
- `UNIDAD_ORGANIZATIVA` tiene una clave candidata alternativa compuesta `(id_organizacion, nombre)`.
- `USUARIO` tiene dos índices únicos sobre expresiones normalizadas, que se deben describir exactamente como tales.
- No se declara en estas cuatro relaciones ningún atributo JSON, array ni colección.

Esto todavía no es la conclusión formal de 1FN, 2FN y 3FN de las cuatro tablas. Para cerrar cada tabla hay que comprobar las dependencias del dominio y las claves candidatas, no solo leer el DDL.

## 5. Aspectos que requieren revisión específica en el resto del modelo

- En `AUDITORIA`, `valores_anteriores` y `valores_nuevos` son JSONB.
- En `EJECUCION_PROCESO`, `resultado` es JSONB.
- En las tablas de historial, las restricciones EXCLUDE regulan solapamientos temporales; no deben confundirse con claves candidatas UNIQUE.
- En `VINCULACION_PERSONA_INCIDENTE`, `ASIGNACION_INCIDENTE`, `AVISO_SEGUIMIENTO`, `ALERTA_TECNICA` y `CONFIGURACION_UMBRAL` hay índices únicos parciales o expresionales. Se debe distinguir la unicidad condicionada de una clave candidata de toda la relación.
- Las restricciones CHECK, triggers y reglas temporales pueden reforzar integridad, pero no sustituyen el análisis de dependencias funcionales.

## 6. Pendiente de completar

1. Revisar atributos, claves y dependencias de las relaciones 5–24.
2. Completar la justificación tabla por tabla de 1FN, 2FN y 3FN.
3. Analizar de forma expresa la atomicidad y el modelado JSONB.
4. Revisar si hay excepciones o descomposiciones justificadas.
5. Contrastar el documento final con el SQL canónico y actualizar la sección de normalización de `DATABASE_DESIGN.md` cuando el análisis esté cerrado.

---

**Alcance de esta revisión:** inventario de las 24 relaciones confirmado y análisis inicial de las cuatro primeras relaciones. No se han ejecutado sentencias de modificación ni migraciones sobre PostgreSQL.
