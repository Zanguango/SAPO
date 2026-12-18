# Diseño de salidas de reportes y estadística — S.A.P.O.

**Proyecto:** S.A.P.O. — Sistema Avanzado Policial Operativo  
**Asignatura:** Proyecto de Ingeniería de Software (47GIIN) — VIU  
**Fecha:** 18/12/2026  
**Historia asociada:** SAPO-032 (#53)  
**Relacionado con:** [inventario de pantallas](UI_SCREEN_INVENTORY.md) · [flujos y validaciones](UI_FLOWS_AND_FIELDS.md) · [wireframes](UI_WIREFRAMES.md)

## 1. Objetivo

Definir las salidas de los dos reportes y de la estadística agregada comprometidos para el incremento práctico. El documento concreta los filtros, el origen de datos, las columnas, las agrupaciones, el detalle y los totales que deberá mostrar cada consulta.

La definición parte de SAPO-020, SAPO-021 y SAPO-022 del Product Backlog, así como de la aclaración de PROJECT_BASELINE.md: el segundo reporte se presenta agrupado por tipo de incidente y permite acceder al detalle de cada incidencia, sus personas vinculadas y los datos de seguimiento permitidos. No se crea un tercer reporte.

Los diseños describen el resultado esperado; no implican que las consultas o la interfaz estén implementadas.

## 2. Criterios comunes

- Los resultados se obtienen de datos persistidos en PostgreSQL, no de valores calculados solo en el navegador.
- Cada filtro se valida en backend y se aplica tanto a las filas como a sus totales.
- Los listados deben distinguir el caso sin resultados y mostrar un total igual a cero.
- Los identificadores se muestran para localizar el registro; no se exponen claves internas de idempotencia ni metadatos técnicos.
- Los reportes muestran solo los datos personales necesarios para el propósito de consulta. No muestran DNI, correo, teléfono, domicilio ni observaciones personales.
- Los reportes no ofrecen filtros avanzados, exportación, envío externo ni programación de distribución, porque no forman parte del alcance mínimo descrito en el Product Backlog.
- No se añaden indicadores ajenos a las historias de usuario.

## 3. Reporte 1 — Incidencias por periodo y estado (SAPO-020 / S26)

### 3.1. Objetivo

Mostrar las incidencias registradas dentro de un periodo y que se encuentran en uno o varios estados seleccionados. Permite revisar un listado operativo y conocer cuántos registros cumplen los filtros.

### 3.2. Filtros

| Filtro | Control | Obligatorio | Regla |
|---|---|---|---|
| Fecha desde | Selector de fecha | Sí | Debe ser una fecha válida. |
| Fecha hasta | Selector de fecha | Sí | Debe ser igual o posterior a la fecha desde. |
| Estado | Selección de uno o varios estados | Sí, al menos uno | Los valores deben existir en ESTADO_INCIDENTE; solo se admiten estados válidos. |

El periodo se aplica sobre INCIDENTE.fecha_incidente. Las dos fechas se consideran inclusivas. Si la fecha desde es posterior a la fecha hasta, la consulta no se ejecuta y se muestra validación junto a los filtros.

No se añade filtro por organización, persona, ubicación ni campos avanzados, para mantener el reporte dentro de los filtros básicos acordados.

### 3.3. Columnas de salida

| Columna | Origen | Descripción |
|---|---|---|
| Identificador | INCIDENTE.id_incidente | Identificador de la incidencia. |
| Fecha | INCIDENTE.fecha_incidente | Fecha y hora del hecho. |
| Título | INCIDENTE.titulo | Descripción breve del registro. |
| Tipo | TIPO_INCIDENTE.nombre | Tipo asociado a la incidencia. |
| Estado | ESTADO_INCIDENTE.codigo | Estado actual. |
| Acción | Navegación a S09 | Abre la ficha integrada de la incidencia. |

### 3.4. Orden y totales

- Orden principal: fecha del incidente descendente; como segundo criterio, identificador descendente para estabilizar el orden.
- Total general: número de incidencias que cumplen el periodo y los estados seleccionados.
- Resumen adicional por estado: número de incidencias de cada estado seleccionado. La suma de los subtotales por estado debe coincidir con el total general, dado que cada incidencia tiene un único estado actual.
- Si no hay filas, se muestra «No hay incidencias que cumplan los filtros» y total 0.

### 3.5. Esquema de salida

~~~text
REPORTE 1 — INCIDENCIAS POR PERIODO Y ESTADO
Periodo: 01/12/2026 — 18/12/2026
Estados: REGISTRADO, PENDIENTE

ID      Fecha       Título                   Tipo    Estado
501     10/12/26    Incidencia ficticia A    ROBO    REGISTRADO
502     11/12/26    Incidencia ficticia B    HURTO   PENDIENTE

Resumen por estado:
REGISTRADO: 1
PENDIENTE:  1

TOTAL DE INCIDENCIAS: 2
~~~

Los valores del ejemplo son ficticios y solo muestran la organización visual de la salida.

## 4. Reporte 2 — Actividad por tipo y detalle de incidencias (SAPO-021 / S27)

### 4.1. Objetivo

Agrupar la actividad por tipo de incidente y permitir consultar el detalle de las incidencias que componen cada grupo. El detalle permite acceder a la ficha integrada, con las personas vinculadas y los datos de seguimiento permitidos.

Este diseño reúne la agrupación y el detalle en un único reporte. No se crea un tercer reporte.

### 4.2. Filtros

| Filtro | Control | Obligatorio | Regla |
|---|---|---|---|
| Fecha desde | Selector de fecha | Sí | Fecha válida. |
| Fecha hasta | Selector de fecha | Sí | Igual o posterior a la fecha desde. |
| Tipo de incidente | Selección de uno o varios tipos | No | Si no se selecciona ninguno, se incluyen todos los tipos. Los valores deben existir en TIPO_INCIDENTE. |

El periodo se aplica sobre INCIDENTE.fecha_incidente y las fechas son inclusivas. No se añaden filtros avanzados de persona, estado, ubicación u organización.

### 4.3. Resumen agrupado

Cada grupo representa un registro de TIPO_INCIDENTE que tenga incidencias dentro del periodo y filtros seleccionados.

| Columna | Origen | Descripción |
|---|---|---|
| Tipo de incidente | TIPO_INCIDENTE.nombre | Nombre del grupo. |
| Número de incidencias | Conteo de INCIDENTE.id_incidente | Número de incidencias distintas del grupo. |
| Acción | Despliegue de detalle | Muestra las incidencias incluidas en el grupo. |

### 4.4. Detalle por incidencia

Al desplegar un tipo, se presenta una fila por incidencia:

| Campo | Origen | Descripción |
|---|---|---|
| Identificador | INCIDENTE.id_incidente | Identificador de la incidencia. |
| Fecha | INCIDENTE.fecha_incidente | Fecha del hecho. |
| Título | INCIDENTE.titulo | Título de la incidencia. |
| Estado | ESTADO_INCIDENTE.codigo | Estado actual. |
| Personas vinculadas | PERSONA.nombre, PERSONA.apellidos, VINCULACION_PERSONA_INCIDENTE.tipo_vinculacion | Nombre y tipo de vinculación de cada persona relacionada. |
| Seguimiento | Datos permitidos de AVISO_SEGUIMIENTO | Número de avisos y, al desplegar, origen, estado y fecha de creación/gestión. |
| Acción | Navegación a S09 | Abre la ficha integrada de esa incidencia. |

Las personas se muestran como elementos secundarios de cada incidencia, no como columnas repetidas que provoquen una fila por persona y alteren el recuento de incidencias. Si una incidencia no tiene personas vinculadas o avisos, se muestra «Sin personas vinculadas» o «Sin avisos» según corresponda.

No se muestran DNI, datos de contacto, domicilio, observaciones personales, hashes, identificadores de deduplicación, identificadores internos de ejecución ni detalles técnicos de proceso.

### 4.5. Totales y orden

- Los grupos se ordenan por número de incidencias descendente y, en caso de empate, por nombre del tipo.
- Dentro de cada grupo, las incidencias se ordenan por fecha descendente y después por identificador descendente.
- Cada grupo muestra su subtotal.
- El total general cuenta incidencias distintas, no filas resultantes de unir personas o avisos.
- El total general debe ser igual a la suma de los subtotales de todos los grupos devueltos.
- Si no hay resultados, se informa que no hay actividad para los filtros seleccionados y el total general es 0.

### 4.6. Esquema de salida

~~~text
REPORTE 2 — ACTIVIDAD POR TIPO DE INCIDENTE
Periodo: 01/12/2026 — 18/12/2026
Tipos: Todos

ROBO — 2 incidencias
  ID   Fecha       Título                   Estado       Personas / seguimiento
  501  10/12/26    Incidencia ficticia A    REGISTRADO   2 personas · 1 aviso
       Personas: Persona Ficticia Uno (TESTIGO)
                 Persona Ficticia Dos (AFECTADO)
       Aviso: AUTOMATICO · PENDIENTE · 15/12/26
       [Abrir ficha de incidencia]

  504  12/12/26    Incidencia ficticia D    EN_GESTION   Sin avisos
       Personas: Sin personas vinculadas
       [Abrir ficha de incidencia]

HURTO — 1 incidencia
  502  11/12/26    Incidencia ficticia B    PENDIENTE    1 persona · Sin avisos
       Personas: Persona Ficticia Tres (DENUNCIANTE)
       [Abrir ficha de incidencia]

TOTAL GENERAL: 3 incidencias
~~~

Los nombres y valores son ficticios y solo representan la estructura de la salida.

## 5. Estadística — Conteo agregado del circuito (SAPO-022 / S28)

### 5.1. Objetivo

Presentar una visión resumida del número de incidencias en un periodo, agrupadas por tipo o por estado. La estadística es agregada y no presenta datos personales.

### 5.2. Filtros y agrupación

| Elemento | Control | Regla |
|---|---|---|
| Fecha desde | Selector de fecha | Obligatoria y válida. |
| Fecha hasta | Selector de fecha | Obligatoria, igual o posterior a fecha desde. |
| Agrupar por | Selector: tipo / estado | Obligatorio; un valor. |

El periodo se aplica sobre INCIDENTE.fecha_incidente. El usuario selecciona una sola dimensión de agrupación por consulta: TIPO_INCIDENTE o ESTADO_INCIDENTE.

No se añade una segunda dimensión, cruce tipo-estado, desglose por personas ni filtros avanzados.

### 5.3. Salida

| Columna | Origen | Descripción |
|---|---|---|
| Grupo | Nombre del tipo o código de estado | Valor de la dimensión elegida. |
| Número de incidencias | Conteo de identificadores distintos | Incidencias pertenecientes al grupo. |
| Porcentaje del total | Conteo del grupo / total × 100 | Participación de cada grupo en el total, presentada con un decimal. |

El pie muestra el total de incidencias del periodo. Si el total es cero, el porcentaje se representa como 0,0 % y no se produce división por cero.

### 5.4. Representación

Se utiliza una tabla y un gráfico de barras sencillo con los mismos valores. El gráfico no aporta métricas adicionales: representa el número de incidencias de cada grupo.

~~~text
ESTADÍSTICA — INCIDENCIAS POR TIPO
Periodo: 01/12/2026 — 18/12/2026

Grupo              Incidencias      Porcentaje
ROBO                    4              57,1 %
HURTO                   2              28,6 %
DAÑOS                   1              14,3 %

TOTAL                   7             100,0 %

Gráfico de barras:
ROBO   ████  4
HURTO  ██    2
DAÑOS  █     1
~~~

El mismo diseño se reutiliza cuando el usuario elige agrupar por estado. El título, la etiqueta del grupo y los datos del gráfico cambian según la agrupación.

### 5.5. Fórmula y validación

- Conteo por grupo: número de id_incidente distintos dentro del periodo y la dimensión seleccionada.
- Total general: suma de los conteos de los grupos devueltos.
- Porcentaje: (conteo del grupo / total general) × 100.
- La suma de porcentajes puede diferir ligeramente de 100 % por el redondeo a un decimal.
- Los resultados deben contrastarse con un conjunto de prueba conocido, calculado de forma independiente.
- No se muestran identificadores, nombres, DNI ni datos de personas.

## 6. Reglas de consistencia entre las tres salidas

| Regla | Reporte 1 | Reporte 2 | Estadística |
|---|---|---|---|
| Fuente principal | INCIDENTE | INCIDENTE | INCIDENTE |
| Fecha para periodo | fecha_incidente | fecha_incidente | fecha_incidente |
| Filtro principal | Estado | Tipo (opcional) | Periodo |
| Agrupación | No requerida; subtotal por estado | Tipo de incidente | Tipo o estado |
| Detalle | Una fila por incidencia | Incidencia + personas + seguimiento permitido | No |
| Total general | Sí | Sí | Sí |
| Datos personales | No | Nombre y tipo de vínculo, sin identificadores personales | No |
| Acceso a ficha S09 | Sí | Sí | No |

Los tres cálculos deben contar incidencias distintas. En el reporte 2, la relación muchos-a-muchos con personas y la relación de una incidencia con varios avisos no pueden multiplicar el número de incidencias.

## 7. Validaciones y casos de prueba para la fase de implementación

1. Fecha desde posterior a fecha hasta: rechazar la consulta y señalar el filtro.
2. Estado o tipo inexistente: rechazar la consulta con un mensaje controlado.
3. Periodo sin incidencias: mostrar estado vacío y total cero.
4. Incidencia con varias personas: mostrar una sola incidencia en los totales y desplegar todas las personas sin multiplicar el conteo.
5. Incidencia con varios avisos: mantener una incidencia en el resumen y presentar sus avisos en el detalle.
6. Tipo sin incidencias en el periodo: no mostrar un grupo con datos ficticios; el total se basa en registros del conjunto de prueba.
7. Estadística con total cero: no dividir entre cero y mostrar porcentajes 0,0 % o ningún grupo, según haya grupos devueltos.
8. Acceso con perfil no autorizado: la API debe rechazar la petición aunque se intente acceder a la ruta directamente.

La implementación posterior deberá incorporar pruebas unitarias/de consulta y al menos un conjunto de prueba con resultados calculados de forma independiente.

## 8. Correspondencia con historias y wireframes

- SAPO-020: Reporte de incidencias por periodo y estado — S26.
- SAPO-021: Actividad por tipo con detalle — S27.
- SAPO-022: Estadística agregada por tipo o estado — S28.
- SAPO-016: la consulta del detalle en el segundo reporte reutiliza la ficha integrada S09.
- SAPO-019: el detalle del segundo reporte muestra los datos de seguimiento permitidos sin exponer claves de deduplicación ni detalles técnicos.
- [Wireframes de baja fidelidad](UI_WIREFRAMES.md): S26, S27 y S28.

---

**Estado a 18/12/2026:** diseño de las salidas de los dos reportes y la estadística documentado y contrastado con los wireframes finales. La revisión cruzada T5 verificó los filtros y campos con SAPO-020/021/022, las relaciones INCIDENTE–TIPO_INCIDENTE–ESTADO_INCIDENTE–PERSONA–VINCULACION_PERSONA_INCIDENTE–AVISO_SEGUIMIENTO y los límites de privacidad. El reporte 1 presenta total y subtotales por estado; el reporte 2 mantiene un conteo de incidencias distintas y despliega personas/seguimiento sin multiplicar registros; la estadística muestra conteos y porcentajes por tipo o estado. Las consultas y las pruebas de resultados pertenecen a la fase de implementación; este documento especifica el diseño.
