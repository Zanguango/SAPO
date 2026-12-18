# Diseño de la base de datos de S.A.P.O.

**Proyecto:** Sistema Avanzado Policial Operativo  
**Asignatura:** Proyecto de Ingeniería de Software (47GIIN)  
**Autor:** Ignacio Teruel Cuartero  
**Base de datos:** PostgreSQL 18.7  
**Base local:** `sapo_db` · esquema `public`

## 1. Finalidad del modelo

Este documento es la referencia documental única del diseño de la base de datos de S.A.P.O. El modelo relacional fue preparado antes del Sprint 1 para dar soporte al producto completo y relacionar personas, antecedentes, incidencias, usuarios, perfiles, organización, auditoría y procesos de seguimiento.

Durante el Sprint 1 no se creó ni se volvió a ejecutar el esquema: se revisó el modelo existente, se delimitó su aplicación al circuito práctico y se documentaron sus relaciones y dependencias. Para la implementación práctica, el circuito prioritario se centra en registrar y consultar incidencias ficticias asociadas a personas. El resto de entidades forman parte del modelo global y se incorporarán funcionalmente solo cuando correspondan al alcance aprobado.

La base utiliza claves primarias, claves foráneas, restricciones, índices y mecanismos de integridad para mantener la coherencia entre los registros. El esquema SQL canónico se conserva como [referencia versionada](../database/schema/SAPO_SCHEMA.sql). Se validó en PostgreSQL 18.7 desde una base vacía y superó la batería automatizada de estructura e integridad en [GitHub Actions, ejecución #6](https://github.com/Zanguango/SAPO/actions/runs/45885898980). Esa validación se realizó en una instancia CI desechable. Posteriormente, el script de migración incremental se aplicó a una restauración aislada de la base histórica, no mediante la ejecución completa del esquema canónico sobre dicha instancia. Tras las pruebas, la copia migrada se promovió a base activa `sapo_db`; la original se conserva con el nombre `sapo_db_original_20261128`.

## 2. Estructura general

La estructura implementada en el script de referencia contiene:

| Elemento | Cantidad |
|---|---:|
| Tablas | 24 |
| Claves foráneas | 31 |
| Índices | 38 |
| Triggers | 48 |
| Sentencias `CREATE OR REPLACE FUNCTION` | 41 |
| Nombres de función distintos en el script | 37 |

La base separa los datos principales, los catálogos, las relaciones entre entidades y los elementos de trazabilidad. Los identificadores se generan en la base de datos mediante `GENERATED ALWAYS AS IDENTITY` y las relaciones se protegen mediante claves y restricciones.

### Inventario de las 24 tablas

| Área | Tablas |
|---|---|
| Organización, unidades y acceso | `ORGANIZACION`, `UNIDAD_ORGANIZATIVA`, `PERFIL`, `USUARIO`, `HISTORIAL_PERTENENCIA_ORGANIZATIVA`, `HISTORIAL_UNIDAD_USUARIO`, `HISTORIAL_PERFIL_USUARIO` |
| Personas y antecedentes | `PERSONA`, `TIPO_ANTECEDENTE`, `ANTECEDENTE` |
| Incidentes y catálogos | `TIPO_INCIDENTE`, `ESTADO_INCIDENTE`, `TRANSICION_ESTADO_INCIDENTE`, `UBICACION`, `INCIDENTE`, `VINCULACION_PERSONA_INCIDENTE` |
| Operación y trazabilidad | `ASIGNACION_INCIDENTE`, `DOCUMENTO_ASOCIADO`, `AVISO_SEGUIMIENTO`, `AUDITORIA` |
| Procesos y alertas técnicas | `EJECUCION_PROCESO`, `ALERTA_TECNICA`, `ACTUACION_ALERTA`, `CONFIGURACION_UMBRAL` |

## 3. Entidades principales del circuito

| Entidad | Responsabilidad |
|---|---|
| `PERSONA` | Almacenar los datos de personas ficticias. |
| `INCIDENTE` | Registrar cada incidente ficticio, su tipo, estado, organización y ubicación opcional. |
| `VINCULACION_PERSONA_INCIDENTE` | Relacionar personas e incidentes e indicar el tipo de vinculación. |
| `ORGANIZACION` | Mantener los datos generales de la organización ficticia. |
| `TIPO_INCIDENTE` | Mantener los tipos o categorías de incidente. |
| `ESTADO_INCIDENTE` | Definir los estados válidos de los incidentes. |
| `TRANSICION_ESTADO_INCIDENTE` | Controlar las transiciones permitidas entre estados. |
| `UBICACION` | Mantener ubicaciones ficticias que pueden asociarse a incidentes. |

La relación entre personas e incidentes es de muchos a muchos y se resuelve mediante `VINCULACION_PERSONA_INCIDENTE`. El modelo permite asociar varias personas a un incidente y una persona a distintos incidentes, conservando el tipo de vinculación correspondiente. El esquema limita `tipo_vinculacion` a los códigos `VICTIMA`, `AFECTADO`, `PERJUDICADO`, `DENUNCIANTE`, `TESTIGO`, `INVESTIGADO`, `DETENIDO`, `PRESUNTO_AUTOR`, `REPRESENTANTE`, `SOLICITANTE`, `AGENTE_ACTUANTE` y `OTRO`.

## 4. Entidades de soporte y trazabilidad

El modelo completo incorpora también entidades para usuarios y perfiles, historial de asignación de perfiles, historial de pertenencia organizativa, antecedentes y sus tipos, documentos asociados, asignaciones, auditoría, ejecución de procesos, alertas y configuración de umbrales. El esquema incluye tres perfiles base protegidos: `ADMINISTRADOR`, `SUPERVISOR` y `AGENTE`. Esto no obliga a implementar la administración completa de perfiles en el incremento práctico.

Estas entidades amplían el producto global. Su presencia en el modelo de datos no significa que todas sus operaciones vayan a implementarse en el incremento práctico.

## 5. Relaciones y dependencias

Para registrar un incidente deben existir previamente:
- una organización;
- un tipo de incidente;
- un estado válido.

La ubicación es opcional. Para asociar una persona a un incidente deben existir ambos registros. Si se activa la consulta de antecedentes, el antecedente necesita una persona y un tipo de antecedente existentes.

Los tipos de vinculación de persona-incidente se validan mediante las restricciones definidas en el esquema. Las transiciones entre estados también se limitan mediante el catálogo de transiciones y las reglas asociadas.

Estas dependencias determinan el orden de preparación de los datos iniciales de prueba.

## 6. Integridad y reglas de negocio

En el diseño se utilizan:
- claves primarias para identificar cada registro;
- claves foráneas para mantener relaciones válidas;
- restricciones `NOT NULL`, `UNIQUE` y `CHECK` para limitar valores;
- índices para apoyar búsquedas y garantizar unicidad cuando corresponde;
- funciones y triggers PL/pgSQL para validar operaciones, proteger registros y controlar reglas de negocio;
- estados y transiciones para restringir la evolución de los incidentes.

Las operaciones de la futura API deberán respetar estas reglas y no sustituirlas por validaciones únicamente en la interfaz.

## 7. Relación con los requisitos de la asignatura

La revisión formal del modelo se desarrolla en [NORMALIZATION_MATRIX.md](NORMALIZATION_MATRIX.md), contrastando las 24 relaciones con el SQL canónico. A 18/12/2026 se ha completado una primera pasada por relación que registra atributos, claves candidatas, dependencias funcionales y justificación inicial de 1FN, 2FN y 3FN. En AUDITORIA y EJECUCION_PROCESO la 1FN sigue condicionada por el tratamiento de JSONB. Quedan pendientes la revisión cruzada definitiva y la decisión sobre esos campos; por tanto, todavía no se declara acreditada la normalización completa.


| Requisito | Cómo lo aborda el diseño |
|---|---|
| Persistencia SQL | El modelo se implementa en PostgreSQL. |
| Circuito operativo personas-incidentes | Las tablas principales y la tabla de vinculación permiten registrar y relacionar ambos tipos de registro. |
| Datos generales de organización | Existe la entidad `ORGANIZACION`, utilizada además como referencia obligatoria del incidente. |
| Usuarios y perfiles | El modelo contiene usuarios, perfiles e historial de asignación. |
| Auditoría y trazabilidad | Se contemplan entidades y reglas para registrar operaciones y procesos. |
| Integridad de datos | Se definen PK, FK, restricciones, índices, funciones y triggers. |
| Normalización | El modelo se estructura en entidades y catálogos separados. La justificación formal tabla por tabla de 1FN, 2FN y 3FN debe quedar documentada en la revisión de normalización del modelo completo. |

El SQL contiene cuatro redefiniciones de función mediante `CREATE OR REPLACE`: `fn_proteger_historial_organizativo`, `fn_validar_aviso_seguimiento`, `fn_validar_alerta_tecnica` y `fn_proteger_version_umbral`. Tras incorporar la función común de bloqueo del borrado físico, el esquema canónico contiene 41 sentencias de definición y 37 nombres de función distintos.

El requisito de normalización no se da por acreditado solo por contar tablas y relaciones. Sigue pendiente la justificación final de 1FN, 2FN y 3FN para las 24 tablas. En el análisis inicial de JSONB (18/12/2026), se ha comprobado que los snapshots de `AUDITORIA` son objetos con pares clave/valor y que el diseño consulta internamente la clave `estado`; por ello no se consideran automáticamente atómicos en sentido estricto. En `EJECUCION_PROCESO`, `resultado` no tiene una estructura validada y tampoco puede acreditarse su atomicidad con el DDL actual. La matriz recoge las alternativas de normalización o excepción semiestructurada; no se ha modificado el SQL ni se declara cerrada 1FN para esas relaciones. La tarea está registrada como [SAPO-031](https://github.com/Zanguango/SAPO/issues/52).

El modelo de datos no implica que la API, la interfaz, los CRUD, los informes, las estadísticas o el proceso automatizado estén ya implementados. La propuesta aprobada compromete un incremento mínimo que incluye el circuito personas–incidentes, autenticación/permisos, CRUD básico de datos generales de organización, automatización de seguimiento, dos reportes y una estadística. Su desarrollo se distribuye entre sprints posteriores al Sprint 1. El detalle del alcance está en [docs/PROJECT_BASELINE.md](PROJECT_BASELINE.md) y en el [Product Backlog](PRODUCT_BACKLOG.md).

## 8. Estado de la base local

Antes del Sprint 1 ya existía una instancia local denominada `sapo_db`, creada y ejecutada como trabajo previo. El 26/11/2026 se verificaron en ella PostgreSQL 18.7, esquema `public`, 24 tablas, 31 claves foráneas, una organización, siete tipos de incidente, cuatro estados y cinco transiciones. Estos datos constituyen el diagnóstico histórico anterior a la migración y no deben confundirse con la verificación posterior.

El 28/11/2026 se completó el ensayo de migración incremental sobre la restauración `sapo_db_migracion_prueba`. Una vez superadas la auditoría estructural, las comprobaciones de conservación y la batería de pruebas funcionales, esa copia se renombró como `sapo_db` y se habilitaron sus conexiones. La instancia histórica original se renombró como `sapo_db_original_20261128`, sin modificar sus datos, y permanece con las conexiones deshabilitadas.

La comprobación posterior al cambio de nombre, ejecutada desde pgAdmin 4 conectado a la nueva `sapo_db`, confirmó:

| Indicador | Resultado |
|---|---:|
| Tablas | 24 |
| Columnas | 187 |
| Claves foráneas | 31 |
| Índices de catálogo | 71 |
| Restricciones CHECK | 50 |
| Triggers no internos | 48 |
| Funciones propias `fn_*` | 37 |
| Organizaciones | 1 |
| Tipos de incidente | 7 |
| Perfiles | 3 |
| Estados de incidente | 4 |
| Transiciones permitidas | 5 |

Los resultados estructurales y los cinco recuentos de catálogo coinciden con los obtenidos en la copia migrada antes de su activación. La verificación no representa una comparación individual de todas las filas de todas las tablas ni una prueba integral del backend, que todavía no está implementado.

La comparación de compatibilidad previa y los detalles del ensayo se encuentran en [docs/MIGRACION_CONTROLADA_SAPO_DB.md](MIGRACION_CONTROLADA_SAPO_DB.md), asociado a la [tarea técnica #56](https://github.com/Zanguango/SAPO/issues/56).

## 9. Datos iniciales y reproducibilidad

El diseño del esquema y los datos de demostración se gestionan por separado. El esquema SQL canónico incluye los tres perfiles base, los cuatro estados de incidente y las cinco transiciones de estado. No incorpora registros iniciales de ORGANIZACION ni TIPO_INCIDENTE. La organización y los siete tipos de incidente existen en la base activa `sapo_db`; la recuperación de su procedencia y la definición de una carga reproducible se mantienen en la [tarea técnica #51](https://github.com/Zanguango/SAPO/issues/51). La comparación técnica de la tarea #56 confirmó la coincidencia inicial de las 24 tablas, 187 columnas, 31 claves foráneas y 71 índices, y documentó las diferencias en restricciones CHECK, triggers y funciones. La migración incremental se validó en una copia restaurada que posteriormente se activó como `sapo_db`. La instancia histórica no se modificó y se conserva como `sapo_db_original_20261128`.

Los registros existentes de organización y tipos de incidente no deben insertarse de nuevo ni debe recrearse la base hasta localizar su procedencia o preparar una carga equivalente que:
- use datos exclusivamente ficticios;
- respete claves y restricciones;
- no escriba manualmente identificadores de identidad;
- pueda repetirse sin duplicar registros;
- se pruebe primero en una base aislada.

La estrategia y la tarea pendiente están en [database/seeds/README.md](../database/seeds/README.md) y en la [tarea técnica #51](https://github.com/Zanguango/SAPO/issues/51). Las decisiones de alcance y continuidad se consolidan en [docs/PROJECT_BASELINE.md](PROJECT_BASELINE.md).

## 10. Revisión del diseño y contraste con la instancia local

El modelo relacional evolucionó desde una definición anterior hacia una revisión que incorporó cuatro ajustes de consistencia:

- Retirada de una cláusula `FOR UPDATE` situada dentro de un `EXISTS` de validación de transiciones, donde no era válida.
- Separación de las validaciones de alta y reactivación de las vinculaciones persona–incidente, comprobando que la persona y el incidente estén activos y que el incidente no se encuentre en un estado terminal.
- Protección de los documentos archivados frente a modificaciones.
- Ampliación de la validación de las ejecuciones de proceso para que también se compruebe su alta (`INSERT`).

La versión SQL revisada se conserva como [esquema canónico validado](../database/schema/SAPO_SCHEMA.sql). Su inventario validado contiene 24 tablas, 31 claves foráneas, 38 índices declarados mediante `CREATE INDEX`, 48 triggers y 41 sentencias `CREATE OR REPLACE FUNCTION`, que corresponden a 37 nombres de función distintos porque cuatro se redefinen.

### Resultado del primer contraste con `sapo_db` (26/11/2026)

Se ejecutó el diagnóstico de metadatos de solo lectura sobre `sapo_db`, PostgreSQL 18.7, esquema `public`. El CSV contiene 798 filas de metadatos y no consulta registros de personas ni de incidentes. El primer contraste, realizado antes de incorporar las reglas adicionales al SQL versionado, obtuvo:

| Elemento contrastado | SQL candidato inicial | Instancia local | Resultado |
|---|---:|---:|---|
| Tablas | 24 | 24 | Coinciden los nombres |
| Columnas | 187 | 187 | Coinciden los nombres |
| Claves foráneas | 31 | 31 | Coinciden los nombres y las relaciones |
| Índices declarados explícitamente | 38 | 38 presentes | Todos los nombres del script de contraste inicial aparecen en el catálogo |
| Índices del catálogo | — | 71 | Incluye índices asociados a claves primarias, restricciones `UNIQUE` y restricciones de exclusión |
| Triggers | 42 | 42 | Coinciden los nombres; difería un evento |
| Funciones propias (`fn_*`) | 36 nombres | 36 nombres | Coincidían los nombres; diferían tres implementaciones |

El catálogo de PostgreSQL informa de 248 rutinas en total, cifra que incluye funciones de PostgreSQL y de extensiones. Para la comparación del proyecto se aislaron las 36 funciones propias identificadas por el prefijo `fn_`. Las extensiones registradas son `btree_gist` 1.8 y `plpgsql` 1.0. La comparación de metadatos también encontró coincidencia en los nombres de columnas, su nulabilidad y las columnas declaradas como identidad `GENERATED ALWAYS`; el CSV no expone la longitud máxima de los tipos `VARCHAR`, por lo que ese detalle no se da por verificado. La consulta de diagnóstico se ha ampliado después para incluir longitudes máximas de caracteres/octetos, precisión y escala numérica, precisión temporal, dominios, collation, propiedades de identidad/generación y estado de triggers. La nueva versión se ejecutó correctamente en CI contra una base aislada PostgreSQL 18.7, ejecución [#10](https://github.com/Zanguango/SAPO/actions/runs/45886924060). Esta ejecución valida la consulta sobre el esquema canónico limpio. La exportación específica de metadatos de `sapo_db`, con las longitudes y precisiones correspondientes, se documenta en el apartado siguiente.

### CSV anterior y diagnóstico ampliado de `sapo_db` (26–27/11/2026)

El primer CSV recibido el 26/11/2026 pertenecía a una versión anterior del diagnóstico: contenía 798 filas, pero no exponía longitudes máximas ni precisión y contaba todas las rutinas públicas. Se conserva como evidencia histórica, no como resultado final de la tarea #56. Se sustituyó por una nueva exportación el 27/11/2026, obtenida mediante la versión ampliada de `database/diagnostics/AUDITAR_ESQUEMA_LOCAL_SOLO_LECTURA.sql`.

#### Resultado del CSV actualizado (27/11/2026)

La exportación contiene 586 filas de metadatos y confirma PostgreSQL 18.7, `btree_gist` 1.8 y `plpgsql` 1.0. El resumen registra 24 tablas, 187 columnas, 31 claves foráneas, 71 índices, 42 triggers y 36 funciones propias `fn_*`.

| Elemento | `sapo_db` | Esquema canónico | Resultado |
|---|---:|---:|---|
| Tablas | 24 | 24 | Coinciden |
| Columnas | 187 | 187 | Coinciden las 187 columnas |
| Tipos y longitudes | 187 | 187 | Coinciden tipo, longitud de texto, precisión/escala numérica y precisión temporal |
| Nulabilidad e identidad | 187 | 187 | Coinciden `NOT NULL` y `GENERATED ALWAYS AS IDENTITY` |
| Valores por defecto | Todos los campos con default | Mismos valores | Coinciden |
| Claves foráneas | 31 | 31 | Coinciden nombres y relaciones |
| Índices de catálogo | 71 | 71 | Coinciden; están presentes los 38 índices explícitos del SQL |
| Restricciones CHECK | 40 | 50 | Faltan 10 y otras 2 son menos restrictivas |
| Triggers | 42 | 48 | Faltan 6 y hay 2 definiciones con eventos distintos |
| Funciones propias `fn_*` | 36 | 37 | Falta `fn_bloquear_eliminacion_fisica` |

El cotejo columna por columna confirmó que no hay columnas extra ni ausentes y que coinciden los tipos, longitudes máximas, precisión numérica/temporal, nulabilidad e identidad. Los valores por defecto presentes en el CSV también coinciden con los declarados en el SQL canónico. Por tanto, no hace falta modificar las definiciones básicas de columnas para reconciliar los dos esquemas.

Los 38 índices explícitos del SQL están presentes en `sapo_db` con las mismas expresiones y filtros. Los 33 restantes hasta los 71 índices del catálogo proceden de las 24 claves primarias, seis restricciones UNIQUE y tres restricciones EXCLUDE.

#### Diferencias de restricciones

Las diez restricciones CHECK que faltan por completo en `sapo_db` son:

- `ck_aviso_fecha_gestion`
- `ck_auditoria_snapshots_objeto`
- `ck_ejecucion_codigo`
- `ck_ejecucion_identificador`
- `ck_ejecucion_error_fallida`
- `ck_alerta_texto`
- `ck_alerta_ocurrencia_cronologia`
- `ck_alerta_estado_fechas`
- `ck_alerta_observacion_final`
- `ck_actuacion_descripcion`

Además, dos CHECK existentes son menos restrictivas que en el modelo canónico:

- `ck_alerta_fechas`: la definición local comprueba que, si existe fecha de cierre, exista fecha de resolución, pero no exige que `fecha_cierre >= fecha_resolucion`.
- `ck_aviso_origen_deduplicacion`: para un aviso automático, la definición local exige que `clave_deduplicacion` no sea NULL, pero no rechaza una cadena vacía o compuesta por espacios; el canon añade `BTRIM(clave_deduplicacion) <> ''`.

#### Diferencias de triggers y funciones

Los seis triggers que faltan son los bloqueos de borrado físico de `ORGANIZACION`, `USUARIO`, `PERSONA`, `INCIDENTE`, `ANTECEDENTE` y `UBICACION`:

- `trg_bloquear_delete_organizacion`
- `trg_bloquear_delete_usuario`
- `trg_bloquear_delete_persona`
- `trg_bloquear_delete_incidente`
- `trg_bloquear_delete_antecedente`
- `trg_bloquear_delete_ubicacion`

También hay dos diferencias en eventos de triggers existentes:

- `trg_proteger_archivado_persona`: localmente se activa solo en `UPDATE OF activo`; el canon lo ejecuta en cualquier `UPDATE`, para proteger también las modificaciones ordinarias de una persona ya archivada.
- `trg_validar_aviso_seguimiento`: localmente se ejecuta en `INSERT OR UPDATE`; el canon incluye también `DELETE`.

La función `fn_bloquear_eliminacion_fisica()` es la única función propia que falta respecto al inventario de 37 nombres canónicos. Se han verificado además diferencias de comportamiento relevantes en estas funciones locales:

- `fn_proteger_archivado_persona`: no implementa la inmutabilidad completa de la persona archivada, la reactivación limitada a `activo` ni la prohibición de archivar una persona combinando el cambio de estado con cambios de sus datos.
- `fn_proteger_incidente_archivado`: no impide combinar el archivado de un incidente con cambios de sus datos operativos en la misma operación.
- `fn_proteger_documento_asociado`: no impide combinar el archivado de un documento con cambios de su contenido.
- `fn_validar_aviso_seguimiento`: no contiene la rama que rechaza el borrado físico.
- `fn_validar_alerta_tecnica`: no limita una alerta `RESUELTA` al cierre formal ni restringe el cambio de `observacion_final` exclusivamente a ese cierre.
- `fn_validar_actuacion_alerta`: no comprueba que la fecha de actuación sea igual o posterior a la primera ocurrencia de la alerta.
- `fn_validar_alta_incidente`: usa `FOR KEY SHARE` para los catálogos referenciados; el canon usa `FOR SHARE` para impedir que se desactive concurrentemente una organización, tipo o ubicación después de comprobarla.
- `fn_validar_transicion_incidente`: localmente consulta los estados antes de comprobar la transición mediante `EXISTS`, sin bloquear la fila de transición. El canon bloquea primero la transición del catálogo y después los estados, para mantener un orden de bloqueo coherente ante operaciones concurrentes.

La definición local de `fn_validar_ejecucion_proceso` coincide con la función canónica. También se comprobó que las definiciones instaladas de `fn_proteger_historial_organizativo` y `fn_proteger_version_umbral` corresponden a las versiones finales del SQL canónico.

#### Conclusión técnica y resultado del ensayo

La comparación estructural confirmó que la instancia local conserva la misma estructura principal que el esquema canónico: 24 tablas, 187 columnas, 31 claves foráneas y 71 índices de catálogo. Las diferencias se concentraban en las restricciones CHECK, los triggers y las funciones de integridad, archivo y concurrencia.

La compatibilidad de datos se comprobó sobre `sapo_db` mediante [`VERIFICAR_COMPATIBILIDAD_DATOS_PRE_MIGRACION_SOLO_LECTURA.sql`](../database/diagnostics/VERIFICAR_COMPATIBILIDAD_DATOS_PRE_MIGRACION_SOLO_LECTURA.sql): las doce reglas consultadas devolvieron `OK` y cero filas incompatibles. Este resultado cubre las condiciones incluidas en el diagnóstico, no todos los comportamientos del sistema.

El ensayo incremental se completó el 28/11/2026 sobre la copia restaurada `sapo_db_migracion_prueba`. La migración terminó con `COMMIT`; la verificación posterior confirmó 50 CHECK, 48 triggers y 37 funciones propias. La auditoría estructural registró 24 tablas, 187 columnas, 31 claves foráneas y 71 índices. La batería funcional finalizó correctamente con `ROLLBACK`, y las comprobaciones posteriores de recuentos y catálogos coincidieron con la línea base anterior a las pruebas.

Los resultados, evidencias y limitaciones están desarrollados en el [informe técnico del ensayo](MIGRACION_CONTROLADA_SAPO_DB.md). La comparación de recuentos y catálogos no equivale a una comparación individual de todas las filas de negocio. **El ensayo se considera satisfactorio en la copia restaurada, que posteriormente se activó como base de desarrollo `sapo_db`; la instancia histórica no se modificó y se conserva como `sapo_db_original_20261128`.** No se ejecutó el esquema canónico completo sobre la instancia histórica. La tarea técnica [#56](https://github.com/Zanguango/SAPO/issues/56) quedó cerrada tras documentar el ensayo.
 
### Reglas adicionales aceptadas para el modelo definitivo

Las diferencias de comportamiento detectadas en la instancia local se consideran coherentes con los objetivos de integridad, trazabilidad y conservación del histórico de S.A.P.O. Se adoptan como reglas del modelo global y ya se han incorporado al SQL versionado:

**ALERTA_TECNICA y ACTUACION_ALERTA**

- No se permite el borrado físico de alertas técnicas.
- Una alerta nueva comienza en estado `NUEVA`, sin fechas de resolución ni cierre; si se asigna responsable en el alta, debe ser un usuario activo.
- La identidad de la alerta es inmutable; una alerta cerrada no puede modificarse.
- El contador de ocurrencias y la fecha de última ocurrencia no pueden retroceder.
- Una vez asignado, el responsable no se puede sustituir ni retirar.
- Las fechas de resolución y cierre solo pueden establecerse mediante las transiciones correspondientes. Para resolver una alerta deben constar una acción correctiva y una verificación; el cierre exige resolución previa y observación final.

**AVISO_SEGUIMIENTO**

- Un aviso nuevo debe comenzar activo, en estado `PENDIENTE`, sin responsable ni fecha de gestión, y asociado a un incidente activo.
- La identidad del aviso, incluida su fecha de creación, es inmutable.
- Solo se pueden archivar avisos en estado terminal (`GESTIONADO` o `CANCELADO`) y sin alterar simultáneamente sus demás datos.
- Un aviso archivado permanece inmutable; solo puede reactivarse si estaba en estado terminal, se conservan sus datos y el incidente asociado continúa activo.
- No se permite el borrado físico de avisos; su retirada se representa mediante archivo.
- El inicio de la gestión requiere un usuario activo y la fecha de gestión se genera automáticamente.

**EJECUCION_PROCESO**

- No se permite eliminar ejecuciones.
- Toda ejecución comienza en `EN_EJECUCION` y sin `fecha_fin`.
- La identidad de la ejecución es inmutable.
- Solo se permiten las transiciones definidas hacia `COMPLETADA` o `FALLIDA`; al finalizar, `fecha_fin` se genera automáticamente.
- Una ejecución finalizada es inmutable.
- Una ejecución fallida debe conservar un detalle de error no vacío; los códigos de proceso y los identificadores, cuando se proporcionen, no pueden ser cadenas en blanco.

**Restricciones transversales añadidas**

- Las actuaciones de una alerta son append-only, deben tener una descripción no vacía y no pueden fecharse antes de la primera ocurrencia de la alerta.
- La última ocurrencia de una alerta no puede ser anterior a la primera. La fecha de resolución no puede ser anterior a la primera ocurrencia y la fecha de cierre no puede preceder a la resolución.
- Las fechas obligatorias de una alerta dependen de su estado: `NUEVA` y `EN_REVISION` no tienen fechas de resolución/cierre; `RESUELTA` tiene fecha de resolución y aún no de cierre; `CERRADA` tiene ambas.
- Una alerta resuelta solo admite el cierre formal y la observación final; no puede seguir cambiando su descripción, severidad, responsable ni contador de ocurrencias. La observación final solo se registra en el cierre.
- La fecha de gestión de un aviso no puede ser anterior a su creación. Las claves de deduplicación automáticas deben tener contenido no vacío y seguir siendo únicas.
- Los snapshots JSONB de auditoría, cuando existan, deben ser objetos JSON, coherentes con el uso de pares clave/valor para representar los campos modificados.
- Una persona archivada es inmutable; el cambio a estado archivado no puede combinarse con modificaciones de sus datos. Se permite la reactivación controlada cambiando únicamente `activo` y conservando todos los datos.
- Organización, usuario, persona, incidente, antecedente y ubicación se conservan mediante archivo lógico: el SQL impide su borrado físico. Las tablas de historial, catálogos protegidos, vinculaciones, asignaciones, documentos, avisos, ejecuciones, actuaciones y auditoría también cuentan con sus propias protecciones contra eliminación física.
- Un incidente o documento no puede combinar el archivo con cambios de sus datos operativos o contenido.
- La validación de altas de incidentes bloquea en modo compartido los catálogos cuya vigencia consulta. El cambio de estado bloquea primero la transición del catálogo y después los estados implicados, para evitar carreras con desactivaciones concurrentes.

Estas reglas pertenecen al modelo global de datos. Su aceptación no amplía por sí sola el alcance práctico comprometido para el Sprint 1 ni obliga a implementar ahora los módulos completos de alertas técnicas o gestión de procesos; se aplicarán cuando corresponda desarrollar esas partes del producto.

### Estado de la reconciliación

Las cuatro diferencias de comportamiento identificadas en el primer contraste ya se han incorporado al esquema canónico. Además, se ha adoptado una política coherente de conservación histórica que bloquea el borrado físico de organización, usuario, persona, incidente, antecedente y ubicación mediante una función común y seis triggers adicionales. El esquema canónico contiene 24 tablas, 31 claves foráneas, 38 índices, 48 triggers, 41 sentencias de definición y 37 nombres de función distintos.

El esquema canónico se ha creado desde cero en PostgreSQL 18.7 mediante GitHub Actions y ha superado la batería reproducible [`database/tests/TEST_REGLAS_INTEGRIDAD.sql`](../database/tests/TEST_REGLAS_INTEGRIDAD.sql), documentada en [`database/tests/README.md`](../database/tests/README.md). La ejecución [#6](https://github.com/Zanguango/SAPO/actions/runs/45885898980) terminó con éxito: el flujo usó la ruta definitiva `database/schema/SAPO_SCHEMA.sql`, instaló el esquema y todas las pruebas finalizaron con el aviso esperado y `ROLLBACK`. Esta validación cubre la creación limpia y los casos automatizados, no todos los caminos posibles del backend ni la equivalencia exacta con la instancia histórica. Posteriormente, la tarea técnica [#56](https://github.com/Zanguango/SAPO/issues/56) documentó el contraste con la instancia original y el ensayo satisfactorio de migración incremental en una copia restaurada. Esa copia fue promovida a base activa `sapo_db`; la instancia histórica no se modificó y se conserva como `sapo_db_original_20261128`.

El CSV contiene metadatos del esquema, no filas de las tablas de catálogo. Por tanto, no permite identificar la procedencia ni comprobar el contenido de la organización y de los siete tipos de incidente que ya existen localmente; ese trabajo continúa en la [tarea #51](https://github.com/Zanguango/SAPO/issues/51).

### Datos iniciales que aporta el script

El script incluye tres bloques de inserción: los perfiles base, los estados de incidente y las transiciones permitidas. No incluye altas iniciales de `ORGANIZACION` ni de `TIPO_INCIDENTE`; tampoco incluye personas ni incidentes de demostración. La creación de los registros locales conocidos (una organización y siete tipos de incidente) debe resolverse mediante la [tarea #51](https://github.com/Zanguango/SAPO/issues/51). Las semillas deben usar claves de negocio/códigos, ser idempotentes y probarse en una base aislada.

### Auditoría y temporización del proceso automático

La tabla `AUDITORIA` almacena usuario/origen, entidad, identificador del registro, acción, valores anteriores/nuevos en JSONB y `fecha_evento`. El trigger definido para esta tabla protege la inmutabilidad de eventos ya insertados frente a `UPDATE` y `DELETE`; el SQL no crea automáticamente eventos de auditoría ni contiene sentencias `INSERT INTO AUDITORIA`. Por tanto, el backend debe registrar explícitamente las acciones relevantes.

Para que SAPO-018 y SAPO-019 determinen cuánto tiempo lleva una incidencia en estado `PENDIENTE`, el backend debe insertar un evento `STATE_CHANGE` cada vez que cambia su estado, dentro de la misma transacción que actualiza `INCIDENTE`. El evento debe identificar `entidad='INCIDENTE'` e `id_registro`. Se acuerda usar la clave JSON `estado` en ambos snapshots: `valores_anteriores = {"estado":"EN_GESTION"}` y `valores_nuevos = {"estado":"PENDIENTE"}` (los códigos concretos dependerán del estado de origen). El campo `fecha_evento` será la marca temporal. La consulta del proceso tomará el último evento cuyo `valores_nuevos ->> 'estado'` sea `PENDIENTE`, siempre que el estado actual de la incidencia siga siendo pendiente. No debe utilizar `fecha_modificacion` general como sustituto, porque puede cambiar por otras ediciones.

El esquema ya dispone de:
- `CONFIGURACION_UMBRAL` para almacenar los valores/versiones de umbral;
- `AVISO_SEGUIMIENTO.clave_deduplicacion` con índice único parcial para impedir avisos duplicados;
- `EJECUCION_PROCESO.identificador_ejecucion` con índice único parcial para evitar duplicar la misma ejecución.

Estas capacidades de persistencia no implementan por sí solas el scheduler: la planificación periódica, la consulta del último cambio de estado, la creación idempotente del aviso y el cierre del registro de ejecución corresponden al backend.

### Propuesta de normalización de JSONB — SAPO-031 (18/12/2026)

La matriz de normalización identifica que los snapshots JSONB de `AUDITORIA` contienen varios campos dentro de un objeto y que el proceso necesita consultar el campo `estado` de forma independiente. También identifica que `EJECUCION_PROCESO.resultado` no tiene un contrato de estructura definido.

La revisión del repositorio confirma que la API implementada hasta ahora solo expone las rutas de salud y conexión con PostgreSQL; todavía no existen controladores ni rutas funcionales que consuman esos campos. Por ello, es preferible resolver la estructura antes de implementar los módulos de auditoría y ejecución.

**Propuesta de diseño (pendiente de control de cambios):**

1. Retirar `valores_anteriores` y `valores_nuevos` de `AUDITORIA` y añadir la relación hija `AUDITORIA_CAMPO`, con una fila por campo modificado: `id_auditoria_campo` (PK), `id_auditoria` (FK), `nombre_campo`, `valor_anterior` y `valor_nuevo` como texto escalar, e indicadores booleanos `anterior_presente` y `nuevo_presente` para distinguir el SQL NULL de la ausencia de valor. Se impondrá `UNIQUE (id_auditoria, nombre_campo)`. Los valores se serializarán con formato estable e independiente de la configuración regional. Los eventos `STATE_CHANGE` conservarán el campo `estado` y sus valores anterior/nuevo; la consulta del proceso unirá AUDITORIA con AUDITORIA_CAMPO y filtrará `nuevo_presente=TRUE` y `valor_nuevo='PENDIENTE'`, en vez de leer una propiedad JSON.
2. Retirar `EJECUCION_PROCESO.resultado` del alcance actual. SAPO-019 exige registrar la ejecución, el estado y el identificador idempotente, no conservar un documento dinámico de resultados. La tabla ya dispone de los campos necesarios para ese registro y del detalle de error. Cualquier métrica adicional deberá definirse con atributos escalares o una relación específica cuando exista un requisito concreto.

La propuesta evita mantener objetos JSONB compuestos dentro de una columna y no introduce una tabla genérica de resultados sin necesidad funcional. **No se ha aplicado al SQL canónico ni a la base activa.** Para adoptarla se requiere una migración versionada que preserve los snapshots existentes, adaptación del contrato técnico de SAPO-018, actualización de pruebas y validación en una copia aislada. Hasta completar esos pasos, la 1FN de AUDITORIA y EJECUCION_PROCESO no se considera acreditada y SAPO-031 sigue abierta.

## 11. Evolución del modelo

Este esquema constituye la base de datos de partida del proyecto. Las nuevas necesidades funcionales y las correcciones que puedan surgir durante los siguientes sprints se tramitarán mediante el procedimiento de control de cambios de la asignatura. Cualquier ampliación o modificación del esquema deberá relacionarse con un requisito, una historia o una incidencia concreta.
