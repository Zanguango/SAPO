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

La estructura implementada en el esquema SQL canónico actualizado el 18/12/2026 contiene:

| Elemento | Cantidad |
|---|---:|
| Tablas | 25 |
| Claves foráneas | 32 |
| Índices | 38 |
| Triggers | 49 |
| Restricciones CHECK | 53 |
| Sentencias `CREATE OR REPLACE FUNCTION` | 41 |
| Nombres de función distintos en el script | 37 |

La base separa los datos principales, los catálogos, las relaciones entre entidades y los elementos de trazabilidad. Los identificadores se generan en la base de datos mediante `GENERATED ALWAYS AS IDENTITY` y las relaciones se protegen mediante claves y restricciones.

### Inventario de las 25 tablas

| Área | Tablas |
|---|---|
| Organización, unidades y acceso | `ORGANIZACION`, `UNIDAD_ORGANIZATIVA`, `PERFIL`, `USUARIO`, `HISTORIAL_PERTENENCIA_ORGANIZATIVA`, `HISTORIAL_UNIDAD_USUARIO`, `HISTORIAL_PERFIL_USUARIO` |
| Personas y antecedentes | `PERSONA`, `TIPO_ANTECEDENTE`, `ANTECEDENTE` |
| Incidentes y catálogos | `TIPO_INCIDENTE`, `ESTADO_INCIDENTE`, `TRANSICION_ESTADO_INCIDENTE`, `UBICACION`, `INCIDENTE`, `VINCULACION_PERSONA_INCIDENTE` |
| Operación y trazabilidad | `ASIGNACION_INCIDENTE`, `DOCUMENTO_ASOCIADO`, `AVISO_SEGUIMIENTO`, `AUDITORIA`, `AUDITORIA_CAMPO` |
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

La revisión formal del modelo se desarrolla en [NORMALIZATION_MATRIX.md](NORMALIZATION_MATRIX.md), contrastando las 25 relaciones y sus 191 columnas con el SQL canónico. Cada relación documenta atributos, claves candidatas, dependencias funcionales y justificación separada de 1FN, 2FN y 3FN. La revisión cruzada de claves compuestas, unicidades parciales y dependencias funcionales se completó el 18/12/2026. En la actualización del esquema se añadió `AUDITORIA_CAMPO` y se retiraron los snapshots JSONB compuestos de `AUDITORIA` y el atributo `EJECUCION_PROCESO.resultado`. Los valores JSONB restantes están limitados a escalares por CHECK. La validación automatizada y el ensayo local en una copia restaurada están documentados; sus resultados y límites se detallan en `MIGRACION_NORMALIZACION_JSONB_COPIA.md`.


| Requisito | Cómo lo aborda el diseño |
|---|---|
| Persistencia SQL | El modelo se implementa en PostgreSQL. |
| Circuito operativo personas-incidentes | Las tablas principales y la tabla de vinculación permiten registrar y relacionar ambos tipos de registro. |
| Datos generales de organización | Existe la entidad `ORGANIZACION`, utilizada además como referencia obligatoria del incidente. |
| Usuarios y perfiles | El modelo contiene usuarios, perfiles e historial de asignación. |
| Auditoría y trazabilidad | Se contemplan entidades y reglas para registrar operaciones y procesos. |
| Integridad de datos | Se definen PK, FK, restricciones, índices, funciones y triggers. |
| Normalización | Las 25 relaciones cuentan con justificación documentada de 1FN, 2FN y 3FN en `NORMALIZATION_MATRIX.md`, contrastada con el SQL canónico y las dependencias funcionales identificadas. |

El SQL contiene cuatro redefiniciones de función mediante `CREATE OR REPLACE`: `fn_proteger_historial_organizativo`, `fn_validar_aviso_seguimiento`, `fn_validar_alerta_tecnica` y `fn_proteger_version_umbral`. Tras incorporar la función común de bloqueo del borrado físico, el esquema canónico contiene 41 sentencias de definición y 37 nombres de función distintos.

El requisito de normalización no se da por acreditado solo por contar tablas y relaciones. El SQL canónico actual contiene 25 relaciones y la matriz justifica 1FN, 2FN y 3FN para todas ellas. Los snapshots JSONB de `AUDITORIA` se sustituyeron por `AUDITORIA_CAMPO`, una fila por campo modificado, con valores JSONB escalares y restricciones que rechazan objetos y arrays. `EJECUCION_PROCESO.resultado` se retiró porque no forma parte de los criterios de SAPO-019. La migración versionada preserva los valores escalares y aborta si encuentra datos compuestos o resultados no nulos. La ejecución de CI #36 y el ensayo local del 18/12/2026 en una copia restaurada constituyen evidencias de validación. El ensayo local confirmó la estructura, la batería de integridad y la conservación de recuentos y catálogos. La tabla `AUDITORIA` estaba vacía en el origen, por lo que la conversión de snapshots reales se verificó mediante las fixtures de CI. Los resultados detallados figuran en `MIGRACION_NORMALIZACION_JSONB_COPIA.md`.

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

El diseño del esquema y los datos de demostración se gestionan por separado. El esquema SQL canónico incluye los tres perfiles base, los cuatro estados de incidente y las cinco transiciones de estado. No incorpora registros iniciales de ORGANIZACION ni TIPO_INCIDENTE. La base activa `sapo_db` contiene una organización ficticia y siete tipos de incidente. La tarea técnica [#51](https://github.com/Zanguango/SAPO/issues/51) se cerró el 14/12/2026 tras incorporar una carga reproducible e idempotente para esos catálogos y validarla en copias aisladas, tanto con datos como con solo estructura. La procedencia histórica original no pudo recuperarse; la reproducción equivalente, sus precondiciones y los resultados de validación están documentados en [docs/SEEDS_CATALOGOS_VALIDATION.md](SEEDS_CATALOGOS_VALIDATION.md) y [database/seeds/README.md](../database/seeds/README.md). No volver a insertar manualmente esos registros ni recrear la base activa para reconstruirlos.

La carga versionada utiliza exclusivamente datos ficticios, resuelve los registros por claves de negocio/códigos, respeta las claves y restricciones, no fija manualmente identificadores identity y puede repetirse sin duplicar registros. Su validación se realizó primero en bases aisladas. La comparación técnica de la tarea #56 confirmó la línea base inicial de 24 tablas, 187 columnas, 31 claves foráneas y 71 índices, y documentó las diferencias en restricciones CHECK, triggers y funciones. La migración incremental se validó en una copia restaurada que posteriormente se activó como `sapo_db`; la instancia histórica no se modificó y se conserva como `sapo_db_original_20261128`.

Las decisiones de alcance y continuidad se consolidan en [docs/PROJECT_BASELINE.md](PROJECT_BASELINE.md).

## 10. Revisión del diseño y contraste con la instancia local

El modelo relacional evolucionó desde una definición anterior hacia una revisión que incorporó cuatro ajustes de consistencia:

- Retirada de una cláusula `FOR UPDATE` situada dentro de un `EXISTS` de validación de transiciones, donde no era válida.
- Separación de las validaciones de alta y reactivación de las vinculaciones persona–incidente, comprobando que la persona y el incidente estén activos y que el incidente no se encuentre en un estado terminal.
- Protección de los documentos archivados frente a modificaciones.
- Ampliación de la validación de las ejecuciones de proceso para que también se compruebe su alta (`INSERT`).

La versión SQL revisada se conserva como [esquema canónico versionado](../database/schema/SAPO_SCHEMA.sql). Tras el cambio controlado del 18/12/2026, su inventario contiene 25 tablas, 32 claves foráneas, 38 índices explícitos, 53 restricciones CHECK, 49 triggers y 41 sentencias `CREATE OR REPLACE FUNCTION`, que corresponden a 37 nombres de función distintos.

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
- El detalle de auditoría se almacena en AUDITORIA_CAMPO, una fila por campo modificado. Los valores JSONB de cada línea son escalares; objetos y arrays se rechazan. La presencia se distingue mediante anterior_presente/nuevo_presente.
- Una persona archivada es inmutable; el cambio a estado archivado no puede combinarse con modificaciones de sus datos. Se permite la reactivación controlada cambiando únicamente `activo` y conservando todos los datos.
- Organización, usuario, persona, incidente, antecedente y ubicación se conservan mediante archivo lógico: el SQL impide su borrado físico. Las tablas de historial, catálogos protegidos, vinculaciones, asignaciones, documentos, avisos, ejecuciones, actuaciones y auditoría también cuentan con sus propias protecciones contra eliminación física.
- Un incidente o documento no puede combinar el archivo con cambios de sus datos operativos o contenido.
- La validación de altas de incidentes bloquea en modo compartido los catálogos cuya vigencia consulta. El cambio de estado bloquea primero la transición del catálogo y después los estados implicados, para evitar carreras con desactivaciones concurrentes.

Estas reglas pertenecen al modelo global de datos. Su aceptación no amplía por sí sola el alcance práctico comprometido para el Sprint 1 ni obliga a implementar ahora los módulos completos de alertas técnicas o gestión de procesos; se aplicarán cuando corresponda desarrollar esas partes del producto.

### Estado de la reconciliación

Las diferencias de comportamiento identificadas en el primer contraste se han incorporado al esquema canónico. Además, se ha adoptado una política de conservación histórica que bloquea el borrado físico de organización, usuario, persona, incidente, antecedente y ubicación mediante una función común. La revisión de normalización añade `AUDITORIA_CAMPO` y un trigger de inmutabilidad que reutiliza esa función. El esquema canónico actualizado contiene 25 tablas, 32 claves foráneas, 38 índices explícitos, 53 restricciones CHECK, 49 triggers, 41 sentencias de definición y 37 nombres de función distintos.

El esquema canónico se ha creado desde cero en PostgreSQL 18.7 mediante GitHub Actions y ha superado la batería reproducible [`database/tests/TEST_REGLAS_INTEGRIDAD.sql`](../database/tests/TEST_REGLAS_INTEGRIDAD.sql), documentada en [`database/tests/README.md`](../database/tests/README.md). La ejecución [#6](https://github.com/Zanguango/SAPO/actions/runs/45885898980) terminó con éxito: el flujo usó la ruta definitiva `database/schema/SAPO_SCHEMA.sql`, instaló el esquema y todas las pruebas finalizaron con el aviso esperado y `ROLLBACK`. Esta validación cubre la creación limpia y los casos automatizados, no todos los caminos posibles del backend ni la equivalencia exacta con la instancia histórica. Posteriormente, la tarea técnica [#56](https://github.com/Zanguango/SAPO/issues/56) documentó el contraste con la instancia original y el ensayo satisfactorio de migración incremental en una copia restaurada. Esa copia fue promovida a base activa `sapo_db`; la instancia histórica no se modificó y se conserva como `sapo_db_original_20261128`.

El CSV contiene metadatos del esquema, no filas de los catálogos. La procedencia histórica no pudo determinarse a partir de esa evidencia; la [tarea #51](https://github.com/Zanguango/SAPO/issues/51) se completó el 14/12 con una carga equivalente reproducible y validada.

### Datos iniciales que aporta el script

El script incluye tres bloques de inserción: los perfiles base, los estados de incidente y las transiciones permitidas. No incluye altas iniciales de `ORGANIZACION` ni de `TIPO_INCIDENTE`; tampoco incluye personas ni incidentes de demostración. La [tarea #51](https://github.com/Zanguango/SAPO/issues/51) incorporó posteriormente una carga separada e idempotente para una organización y siete tipos de incidente, validada en bases aisladas mediante claves de negocio.

### Auditoría y temporización del proceso automático

La cabecera de auditoría se almacena en `AUDITORIA` y cada campo modificado se guarda como una fila en `AUDITORIA_CAMPO`. La cabecera conserva usuario/origen, entidad, identificador del registro, acción y `fecha_evento`; el detalle conserva `nombre_campo`, indicadores de presencia y los valores anterior/nuevo como JSONB escalar. Los CHECK rechazan objetos y arrays, y el trigger `trg_proteger_auditoria_campo` impide actualizar o eliminar el detalle.

El SQL no crea automáticamente eventos de auditoría. El backend debe insertar explícitamente la cabecera y sus líneas de detalle en la misma transacción que la operación auditada, excluyendo contraseñas, tokens, secretos y datos sensibles innecesarios. Para un cambio de estado se inserta una línea con `nombre_campo='estado'`, `anterior_presente=TRUE`, el valor anterior, `nuevo_presente=TRUE` y el nuevo valor.

Para que SAPO-018 y SAPO-019 determinen cuánto tiempo lleva una incidencia en estado `PENDIENTE`, cada cambio de estado debe insertar un evento `STATE_CHANGE` con `entidad='INCIDENTE'` e `id_registro`. La consulta del proceso obtiene el último evento cuyo detalle tenga `nombre_campo='estado'`, `nuevo_presente=TRUE` y `valor_nuevo=to_jsonb('PENDIENTE'::TEXT)`, siempre que la incidencia continúe en ese estado. La marca temporal es `AUDITORIA.fecha_evento`; no debe utilizarse `fecha_modificacion` general, porque puede cambiar por otras ediciones.

Consulta orientativa:

```sql
SELECT a.fecha_evento
FROM AUDITORIA AS a
JOIN AUDITORIA_CAMPO AS ac
  ON ac.id_auditoria = a.id_auditoria
WHERE a.entidad = 'INCIDENTE'
  AND a.id_registro = $1
  AND a.accion = 'STATE_CHANGE'
  AND ac.nombre_campo = 'estado'
  AND ac.nuevo_presente = TRUE
  AND ac.valor_nuevo = to_jsonb('PENDIENTE'::TEXT)
ORDER BY a.fecha_evento DESC
LIMIT 1;
```

El esquema dispone de `CONFIGURACION_UMBRAL` para los valores/versiones de umbral, `AVISO_SEGUIMIENTO.clave_deduplicacion` para impedir avisos duplicados y `EJECUCION_PROCESO.identificador_ejecucion` para evitar repetir la misma ejecución lógica. La tabla de ejecución ya no almacena `resultado JSONB`: los criterios de SAPO-019 solo requieren el registro de ejecución, identificador, estado, fechas y detalle de error.

Estas capacidades de persistencia no implementan por sí solas el scheduler: la planificación periódica, la consulta del último cambio de estado, la creación idempotente del aviso y el cierre del registro de ejecución corresponden al backend.

### Normalización relacional aplicada a JSONB — SAPO-031 (18/12/2026)

El SQL canónico actualizado añade `AUDITORIA_CAMPO` como tabla hija de `AUDITORIA`, con una fila por campo modificado y clave alternativa `(id_auditoria, nombre_campo)`. Los campos `valor_anterior` y `valor_nuevo` conservan JSONB para preservar los tipos de los datos, pero sus restricciones permiten únicamente escalares JSON y rechazan objetos y arrays. Los indicadores `anterior_presente` y `nuevo_presente` distinguen el valor JSON null de un lado ausente.

Se ha retirado `EJECUCION_PROCESO.resultado` porque SAPO-019 no define un resultado dinámico que deba persistirse. Si se necesita almacenar métricas en una evolución futura, se definirán atributos escalares o relaciones específicas mediante un requisito concreto.

La migración `database/migrations/20261218_normalizar_jsonb_auditoria.sql` comprueba el esquema de origen, traslada los pares de cada snapshot a filas hijas, verifica el recuento y compara exactamente cada valor/indicador de presencia con el snapshot original antes de eliminar las columnas antiguas. Aborta si encuentra objetos/arrays anidados, claves vacías o resultados no nulos en ejecuciones. Todo el cambio es transaccional. La batería de CI incluye casos positivos y pruebas de rechazo que verifican que un fallo no deja cambios parciales.

**Estado:** el SQL canónico, la migración y las pruebas están versionados. GitHub Actions [#36](https://github.com/Zanguango/SAPO/actions/runs/50314667182) ha validado la creación del esquema, la batería de integridad, la migración sobre una fixture antigua, la conservación exacta de los valores por campo y los escenarios de rechazo. El ensayo local del 18/12/2026 sobre `sapo_db_jsonb_prueba_20261218` también se completó: diagnóstico previo sin violaciones, `COMMIT` de la migración, auditoría estructural, batería funcional con `ROLLBACK` y comparación de las 24 tablas compartidas y 20 registros de catálogo. Como `AUDITORIA` estaba vacía en `sapo_db`, el ensayo local no convirtió snapshots reales; la conservación exacta se probó con fixtures en CI. En el momento del ensayo del 18/12, `sapo_db` permanecía en 24 tablas/187 columnas. El 20/12 se adoptó la copia normalizada como base activa `sapo_db`; la base previa a la normalización se conservó como `sapo_db_pre_jsonb_20261220` y la histórica como `sapo_db_original_20261128`. Los resultados completos constan en `MIGRACION_NORMALIZACION_JSONB_COPIA.md`.

## 11. Evolución del modelo

Este esquema constituye la base de datos de partida del proyecto. Las nuevas necesidades funcionales y las correcciones que puedan surgir durante los siguientes sprints se tramitarán mediante el procedimiento de control de cambios de la asignatura. Cualquier ampliación o modificación del esquema deberá relacionarse con un requisito, una historia o una incidencia concreta.

### Estado de la persistencia a 01/01/2027

Además del esquema canónico y las migraciones, se versionan por separado las concesiones específicas del rol de aplicación, dentro de `database/security`. Se verificaron localmente los permisos de autenticación, PERSONA y alta de INCIDENCIA. La vinculación y el archivo lógico requieren una concesión adicional, ensayada en PostgreSQL aislado. Esta conserva las restricciones y los bloqueos del modelo mediante un rol de validación sin login y funciones acotadas; no otorga a `sapo_app` un permiso general de actualización o borrado. La aplicación local de esa última concesión se verificó el 01/01 tras comprobar el respaldo: las funciones de validación y archivo tienen propietario NOLOGIN, SECURITY DEFINER y search_path acotado. El usuario de aplicación no pertenece al rol validador ni puede actualizar o borrar directamente PERSONA, INCIDENTE o sus vinculaciones. Las cuentas, los secretos y los datos privados se mantienen fuera del repositorio.

La normalización y el esquema relacional no cambian por estas concesiones. Las transiciones auditadas, la consulta temporal para avisos y los eventos mínimos de auditoría se mantienen como contratos de persistencia pendientes de implementación funcional. Véanse el [diseño del alta de incidencias](INCIDENT_API_DESIGN_SPRINT4.md) y el [diseño de vinculación](INCIDENT_LINK_QUERY_DESIGN_SPRINT4.md).
