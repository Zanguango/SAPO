# Datos iniciales ficticios de S.A.P.O.

## 1. Objetivo

Este documento describe la preparación de los registros de entidades vinculadas necesarios para ejecutar el circuito de personas e incidencias. El esquema SQL y los datos iniciales se gestionan por separado para permitir la creación y validación controladas de la base. El diseño global y las dependencias entre entidades se describen en [docs/DATABASE_DESIGN.md](../../docs/DATABASE_DESIGN.md), único documento de referencia del modelo. Las reglas de alcance y continuidad se recogen en [docs/PROJECT_BASELINE.md](../../docs/PROJECT_BASELINE.md).

## 2. Reglas de preparación

- Utilizar exclusivamente registros ficticios.
- Respetar las claves foráneas y el orden de dependencias.
- No escribir manualmente IDs de identidad; resolver registros mediante códigos o claves de negocio.
- Preparar cargas idempotentes para que puedan ejecutarse más de una vez sin duplicar registros.
- Mantener separados los datos de catálogo y los registros creados mediante operaciones de la aplicación.
- No incluir contraseñas en texto plano ni credenciales reales.
- Validar cualquier nueva carga en una base aislada antes de utilizarla en la base local de desarrollo.

## 3. Orden de preparación previsto

| Orden | Tabla o conjunto | Dependencia |
|---:|---|---|
| 1 | `PERFIL` | Catálogo de perfiles de usuario. |
| 2 | `ESTADO_INCIDENTE` | Catálogo de estados válidos. |
| 3 | `TRANSICION_ESTADO_INCIDENTE` | Requiere los estados de origen y destino. |
| 4 | `ORGANIZACION` | Requerida para registrar incidencias y para determinadas relaciones organizativas. |
| 5 | `TIPO_INCIDENTE` | Requerido para clasificar una incidencia. |
| 6 | `UBICACION` | Opcional; solo se prepara si se utiliza en los datos de prueba. |
| 7 | `PERSONA` | Debe existir antes de asociarse con una incidencia. |
| 8 | `TIPO_ANTECEDENTE` | Solo si se habilita la consulta de antecedentes. |
| 9 | `USUARIO` | Necesario para probar autenticación; requiere un hash seguro de contraseña. |
| 10 | `HISTORIAL_PERFIL_USUARIO` | Requiere un usuario y un perfil ya existentes. |
| 11 | `INCIDENTE` | Requiere organización, tipo de incidente y estado; ubicación opcional. |
| 12 | `VINCULACION_PERSONA_INCIDENTE` | Requiere una persona y una incidencia ya existentes. |
| 13 | `ANTECEDENTE` | Solo si se activa el módulo condicionado; requiere persona y tipo de antecedente. |

Este orden es una guía de dependencias, no una indicación para volver a insertar registros que ya existen.

## 4. Estado histórico de los datos en la instancia original — 26/11/2026

La consulta realizada en pgAdmin sobre la instancia histórica `sapo_db` el 26/11/2026 devolvió los siguientes recuentos:

| Tabla | Registros |
|---|---:|
| ORGANIZACION | 1 |
| TIPO_INCIDENTE | 7 |
| ESTADO_INCIDENTE | 4 |
| TRANSICION_ESTADO_INCIDENTE | 5 |
| PERSONA | 0 |
| INCIDENTE | 0 |

Los siete tipos de incidente visibles en pgAdmin son:

1. ROBO
2. HURTO
3. DANOS
4. AMENAZAS
5. AGRESION
6. DESAPARICION
7. OTROS

La columna `fecha_creacion` de estos siete registros muestra el 17/11/2026 alrededor de las 18:48:43, antes del inicio del Sprint 1. La organización ya existía según el recuento, aunque no se ha recuperado el detalle ni el origen de su alta.

Este apartado describe la instancia histórica con el nombre que tenía en la comprobación del 26/11/2026. Tras la migración se conserva como `sapo_db_original_20261128`, con las conexiones deshabilitadas. No se modificaron ni duplicaron sus registros durante el ensayo.

## 5. Estado de la base activa tras la migración — 28/11/2026

El 28/11/2026 la copia restaurada y migrada quedó activada con el nombre `sapo_db`. La instancia histórica se conserva como `sapo_db_original_20261128`, sin conexiones habilitadas. La comprobación posterior al cambio de nombre confirmó los recuentos de referencia siguientes:

| Tabla o catálogo | Registros comprobados |
|---|---:|
| `ORGANIZACION` | 1 |
| `TIPO_INCIDENTE` | 7 |
| `PERFIL` | 3 |
| `ESTADO_INCIDENTE` | 4 |
| `TRANSICION_ESTADO_INCIDENTE` | 5 |

Los recuentos acreditan la presencia de registros vinculados de catálogo en la base activa, pero no identifican por sí mismos su procedencia ni sustituyen una comparación individual de todas las filas. El script reproducible de `ORGANIZACION` y `TIPO_INCIDENTE` no existe todavía; continúa pendiente en la [tarea técnica #51](https://github.com/Zanguango/SAPO/issues/51). La futura carga deberá ser idempotente y se probará en una base aislada antes de cualquier uso en `sapo_db`.

## 6. Datos iniciales del esquema

El esquema de referencia contempla los registros iniciales de perfiles, estados y transiciones. La organización y los siete tipos de incidente existentes en la instancia histórica deben conservarse y poder reproducirse mediante una carga específica. Su procedencia se debe contrastar con el Query History de pgAdmin y con los scripts de preparación disponibles.

## 7. Carga reproducible

Una vez identificada la procedencia de los registros, el mecanismo de carga correspondiente se incorporará a este directorio. Si no se localiza el script original, se preparará una carga equivalente tras verificar las columnas, restricciones y reglas de negocio.

Antes de su utilización, la carga deberá:
1. ejecutarse en una base de pruebas;
2. demostrar que no duplica registros al repetirse;
3. respetar las claves foráneas y los valores únicos;
4. permitir la comparación de recuentos antes y después;
5. dejar documentados los resultados y el commit asociado a la tarea técnica.

## 8. Tarea de seguimiento

La investigación está registrada en la [tarea técnica #51](https://github.com/Zanguango/SAPO/issues/51), relacionada con SAPO-003. Durante esta investigación no deben volver a insertarse los siete tipos ni la organización en la base local, ya que esos registros ya están presentes.
