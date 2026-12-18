# Guion de grabación paso a paso — Vídeo de cierre Sprint 3 — S.A.P.O.

> **Versión de grabación preparada el 18/12/2026. Duración objetivo: 4 min 55 s. Límite VIU: 5 min.**  
> La locución está escrita para leerse literalmente. Las instrucciones **PANTALLA**, **ACCIÓN** y **NO HACER** son indicaciones de grabación y no se leen.

## 1. Datos y criterio de la demostración

| Campo | Valor |
|---|---|
| Proyecto | S.A.P.O. — Sistema Avanzado Policial Operativo |
| Asignatura | Proyecto de Ingeniería de Software — 47GIIN — VIU |
| Iteración | Sprint 3 |
| Periodo inicialmente aprobado | 15/12/2026–28/12/2026 |
| Periodo operativo excepcional | 15/12/2026–19/12/2026 (5 días naturales) |
| Duración objetivo del vídeo | 4 min 55 s |
| Duración máxima | 5 min |
| Repositorio | https://github.com/Zanguango/SAPO |
| GitHub Projects | https://github.com/users/Zanguango/projects/1 |
| CI de base de datos | https://github.com/Zanguango/SAPO/actions/runs/50314667182 |
| Vídeo | Añadir el enlace real después de grabar y publicar/subir con permisos de lectura para el profesor. |

El profesor pide una parte técnica dirigida al Scrum Master y otra funcional explicada en lenguaje comprensible para el Product Owner. Este guion separa ambas partes. Se presentan evidencias y diseños; no se finge una demostración de funcionalidades que todavía no están implementadas.

## 2. Preparación antes de pulsar «Grabar» (no computa en los 4:55)

### 2.1. Ordena las ventanas y pestañas

Deja abiertas, en este orden, estas pestañas del navegador:

1. README del proyecto: https://github.com/Zanguango/SAPO
2. Matriz de normalización: https://github.com/Zanguango/SAPO/blob/main/docs/NORMALIZATION_MATRIX.md
3. SQL canónico: https://github.com/Zanguango/SAPO/blob/main/database/schema/SAPO_SCHEMA.sql
4. GitHub Actions #36: https://github.com/Zanguango/SAPO/actions/runs/50314667182
5. Informe del ensayo local: https://github.com/Zanguango/SAPO/blob/main/docs/MIGRACION_NORMALIZACION_JSONB_COPIA.md
6. Inventario de interfaces: https://github.com/Zanguango/SAPO/blob/main/docs/UI_SCREEN_INVENTORY.md
7. Flujos, campos y permisos: https://github.com/Zanguango/SAPO/blob/main/docs/UI_FLOWS_AND_FIELDS.md
8. Wireframes: https://github.com/Zanguango/SAPO/blob/main/docs/UI_WIREFRAMES.md
9. Salidas de informes y estadística: https://github.com/Zanguango/SAPO/blob/main/docs/UI_REPORT_OUTPUTS.md
10. Issues #52 y #53 y, al final, GitHub Projects.

Abre pgAdmin conectado a **sapo_db**. No abras la base de pruebas migrada para la consulta de recuentos. Coloca PowerShell y pgAdmin en ventanas preparadas para alternar con Alt+Tab.

### 2.2. Comprueba el repositorio (PowerShell)

Abre PowerShell y ejecuta estas líneas, una por una:

```powershell
Set-Location 'C:\NACHO\VIU\2026-2027\47GIIN\SAPO'
git status --short --branch
git log -1 --oneline
```

**Resultado esperado:** la rama `main` debe estar sincronizada con `origin/main` y `git status` no debe mostrar archivos modificados. El hash del último commit puede variar; no lo escribas en la locución.

Si aparece cualquier modificación local, no la ocultes ni la descartes. Averigua su procedencia y no grabes mostrando un estado limpio hasta resolverlo.

### 2.3. Prepara las consultas SQL de solo lectura (pgAdmin)

En pgAdmin, selecciona el servidor local y la base **sapo_db**. Abre `Tools > Query Tool`. Comprueba en el árbol de la izquierda que el Query Tool está conectado a `sapo_db` antes de ejecutar nada.

**Consulta 1 — base actual, tablas y columnas:**

```sql
SELECT
    current_database() AS base,
    COUNT(DISTINCT t.table_name) AS tablas,
    COUNT(c.column_name) AS columnas
FROM information_schema.tables AS t
LEFT JOIN information_schema.columns AS c
    ON c.table_schema = t.table_schema
   AND c.table_name = t.table_name
WHERE t.table_schema = 'public'
  AND t.table_type = 'BASE TABLE';
```

Pulsa `F5` (Execute) y muestra solo la cuadrícula del resultado. El resultado registrado para `sapo_db` es 24 tablas y 187 columnas. Si la consulta devuelve otros valores o una base distinta, **no afirmes 24/187**: detén esa parte y comprueba la conexión y el estado actualizado de la base.

**Consulta 2 — número de eventos de auditoría en el origen:**

```sql
SELECT COUNT(*) AS eventos_auditoria
FROM public.auditoria;
```

Pulsa `F5`. El ensayo documentado partió de una tabla `AUDITORIA` vacía. Si ahora devuelve un número distinto de cero, no leas en pantalla ni muestres filas: conserva el dato y adapta la explicación para no afirmar que sigue vacía.

Estas consultas son `SELECT`: no crean, actualizan ni borran datos ni objetos.

### 2.4. Seguridad y encuadre

- Cierra `.env`, gestores de contraseñas, terminales con secretos y cualquier ventana con credenciales, tokens, cadenas de conexión o datos privados.
- No abras registros de personas ni incidencias. Solo se muestran recuentos estructurales y datos ficticios de los wireframes.
- Pon el navegador al 110–125 % para que el texto sea legible.
- Desactiva notificaciones de Windows y cierra aplicaciones que puedan mostrar mensajes privados.
- Ten el cronómetro a mano. Haz un ensayo de locución y elimina pausas largas.
- No ejecutes ninguna migración SQL ni la batería de pruebas sobre `sapo_db`.

## 3. Guion cronometrado: qué mostrar, qué hacer y qué leer

### 0:00–0:25 — Presentación y motivo del cierre anticipado

**PANTALLA:** README del repositorio, con el nombre S.A.P.O. visible.

**ACCIÓN:** inicia la grabación con el README quieto. Señala brevemente el título del proyecto.

**LEE:**

«Presento el cierre del Sprint 3 de S.A.P.O., de la asignatura Proyecto de Ingeniería de Software. El trabajo se concentró intensivamente, completamos las dos historias comprometidas y adelantamos el siguiente incremento. Por eso el cierre operativo se fija excepcionalmente el 19 de diciembre, sin cambiar la cadencia habitual de los próximos sprints.»

### 0:25–1:45 — Parte técnica para el Scrum Master

#### 0:25–0:38 — Estado del repositorio

**PANTALLA:** PowerShell.

**ACCIÓN:** si no lo ejecutaste antes de grabar, pega y ejecuta:

```powershell
Set-Location 'C:\NACHO\VIU\2026-2027\47GIIN\SAPO'
git status --short --branch
git log -1 --oneline
```

Muestra la salida durante unos segundos. No leas el hash del commit.

**LEE:**

«El repositorio conserva los artefactos versionados y las evidencias reproducibles de ambas historias.»

#### 0:38–0:54 — Matriz de normalización

**PANTALLA:** pestaña `NORMALIZATION_MATRIX.md`.

**ACCIÓN:** pulsa `Ctrl+Home` para mostrar el comienzo. Después usa `Ctrl+f` y busca `### 3.25` o una relación representativa, por ejemplo `PERSONA`. Enseña una ficha donde se vean las justificaciones 1FN, 2FN y 3FN.

**LEE:**

«La matriz documenta las 25 relaciones y 191 columnas del esquema canónico. Cada relación tiene una justificación específica de primera, segunda y tercera forma normal, contrastada con el SQL.»

#### 0:54–1:07 — Cambio de auditoría JSONB en el SQL canónico

**PANTALLA:** pestaña `SAPO_SCHEMA.sql`.

**ACCIÓN:** pulsa `Ctrl+f` y busca `CREATE TABLE AUDITORIA_CAMPO`. Desplázate hasta las restricciones `ck_auditoria_campo_valor_anterior` y `ck_auditoria_campo_valor_nuevo`. Solo enseña el código; no lo ejecutes.

Fragmento que debes localizar:

```sql
jsonb_typeof(valor_anterior) NOT IN ('object', 'array')
jsonb_typeof(valor_nuevo) NOT IN ('object', 'array')
```

**LEE:**

«La auditoría se descompone en una fila por campo. Las restricciones rechazan objetos y arrays, y las banderas distinguen JSON null de un campo ausente.»

#### 1:07–1:25 — Integración continua

**PANTALLA:** GitHub Actions #36.

**ACCIÓN:** abre https://github.com/Zanguango/SAPO/actions/runs/50314667182. Espera a que se vea el estado `success`. Despliega el job `PostgreSQL 18.7 — schema, tests and diagnostics` y muestra brevemente los pasos verdes de migración positiva, preservación de snapshots y rechazos de datos no admitidos.

**LEE:**

«CI número 36, sobre PostgreSQL 18.7 y bases temporales, validó el esquema, la migración positiva y los rechazos sin cambios parciales.»

#### 1:25–1:45 — Comprobación de la base activa

**PANTALLA:** pgAdmin Query Tool conectado a `sapo_db`.

**ACCIÓN:** pega y ejecuta la Consulta 1 preparada en el apartado 2.3 con `F5`. Muestra `base`, `tablas` y `columnas`. Si queda tiempo, ejecuta la Consulta 2 y enseña solo el recuento de auditoría.

**LEE:**

«En pgAdmin mostramos sapo_db: conserva 24 tablas y 187 columnas. La migración no se aplicó a la base activa ni a la histórica; AUDITORIA estaba vacía en el origen y los snapshots se probaron con fixtures de CI.»

### 1:45–3:20 — Parte funcional para el Product Owner

#### 1:45–2:02 — Cobertura de pantallas

**PANTALLA:** `UI_SCREEN_INVENTORY.md`.

**ACCIÓN:** muestra la tabla de inventario. Señala el total de 28 vistas y las 14 seleccionadas para modelado.

**LEE:**

«Identificamos 28 vistas del producto y modelamos 14, exactamente el 50 %. Así definimos la organización de las pantallas antes de construirlas.»

#### 2:02–2:18 — Navegación, roles y validaciones

**PANTALLA:** `UI_FLOWS_AND_FIELDS.md`.

**ACCIÓN:** busca `Matriz de permisos` o `ADMINISTRADOR`. Enseña la matriz y un flujo de navegación. No afirmes que esos permisos ya funcionen en la aplicación.

**LEE:**

«Documentamos la navegación, los campos, las acciones y las validaciones. También propusimos permisos para administrador y agente, que se confirmarán al implementar el control de acceso.»

#### 2:18–2:52 — Wireframes

**PANTALLA:** `UI_WIREFRAMES.md`.

**ACCIÓN:** con `Ctrl+f`, busca y enseña, en este orden:
1. `S01 — Inicio de sesión`: muestra usuario, contraseña y botón de entrada.
2. `S09 — Ficha integrada de incidencia`: muestra personas vinculadas y panel de asociación.
3. `S26 — Reporte de incidencias por periodo y estado`: muestra filtros y resumen.
4. Si queda tiempo, `S28 — Estadística agregada del circuito`: muestra agrupación y porcentajes.

No intentes recorrer los 14 wireframes uno a uno; mantén cada vista representativa en pantalla solo unos segundos.

**LEE:**

«Los wireframes representan el acceso, la consulta y ficha de incidencias, la relación de personas y los resultados. Revisamos su alineación y ajustamos búsqueda y asociación. Son prototipos de baja fidelidad, no pantallas funcionales.»

#### 2:52–3:20 — Salidas de informes y estadística

**PANTALLA:** `UI_REPORT_OUTPUTS.md`.

**ACCIÓN:** busca los apartados de S26, S27 y S28. Enseña los filtros del primer informe, el detalle de personas y seguimiento del segundo, y el agrupamiento por tipo o estado de la estadística.

**LEE:**

«Definimos dos informes y una estadística con filtros, columnas, totales y agrupaciones. El segundo informe muestra las personas vinculadas y su seguimiento sin duplicar el recuento de incidencias. Son diseños para la implementación posterior.»

### 3:20–4:05 — Historias, esfuerzo y avance global

**PANTALLA:** primero issue #52, después issue #53; a continuación `SPRINT_3_WORKLOG.md` y el resumen del README.

**ACCIÓN:**
1. Abre https://github.com/Zanguango/SAPO/issues/52 y muestra el estado cerrado y las evidencias.
2. Abre https://github.com/Zanguango/SAPO/issues/53 y muestra el estado cerrado y las evidencias.
3. En `SPRINT_3_WORKLOG.md`, enseña el resumen de 18 h estimadas y al menos 14 h aproximadas registradas a 18/12.
4. En README, enseña el cálculo de 7/32.

**LEE:**

«SAPO-031 y SAPO-032 tienen sus criterios internos satisfechos y evidencias enlazadas. La estimación es de 18 horas y hasta el 18 de diciembre constan al menos 14 horas aproximadas, diferenciadas del tiempo estimado.

En el Product Backlog figuran cerradas siete de 32 historias, un 21,9 por ciento por recuento simple. No representa código ni funcionalidad implementada.»

### 4:05–4:55 — Próxima iteración y cierre

**PANTALLA:** `SPRINT_4_PLAN.md` y GitHub Projects, vista Tabla.

**ACCIÓN:**
1. En `SPRINT_4_PLAN.md`, enseña el objetivo, las 16 horas y las ocho historias: #4, #5, #6, #7, #12, #13, #14 y #16.
2. Cambia a GitHub Projects y muestra esas ocho filas con el campo `Sprint 4`.
3. Enseña las fechas de Sprint 4 y Sprint 5 en la configuración del campo Iteration si el campo y las fechas ya están guardados. No abras la configuración si no está accesible o si hay errores de carga.

**LEE:**

«El siguiente incremento comienza el 20 de diciembre. Sprint 4 se centra en autenticación, permisos y un primer flujo de personas e incidencias, con 16 horas planificadas. La automatización, los informes y la estadística quedan como candidatas de Sprint 5. Con esto termina el resumen del Sprint 3.»

## 4. Comandos y SQL: resumen para copiar y pegar

### PowerShell — comprobación de Git

```powershell
Set-Location 'C:\NACHO\VIU\2026-2027\47GIIN\SAPO'
git status --short --branch
git log -1 --oneline
```

Ambos comandos son de consulta; no modifican archivos ni el repositorio.

### pgAdmin — Consulta 1, recuento de esquema activo

```sql
SELECT
    current_database() AS base,
    COUNT(DISTINCT t.table_name) AS tablas,
    COUNT(c.column_name) AS columnas
FROM information_schema.tables AS t
LEFT JOIN information_schema.columns AS c
    ON c.table_schema = t.table_schema
   AND c.table_name = t.table_name
WHERE t.table_schema = 'public'
  AND t.table_type = 'BASE TABLE';
```

Resultado esperado según el último diagnóstico: `sapo_db` · 24 tablas · 187 columnas.

### pgAdmin — Consulta 2, recuento de auditoría

```sql
SELECT COUNT(*) AS eventos_auditoria
FROM public.auditoria;
```

Resultado de origen documentado: 0. Si el resultado cambia, adapta la locución y no muestres filas.

**NO EJECUTAR durante la grabación ni en `sapo_db`:**

```text
database/schema/SAPO_SCHEMA.sql
database/migrations/20261218_normalizar_jsonb_auditoria.sql
database/tests/TEST_REGLAS_INTEGRIDAD.sql
```

Estos archivos se muestran en GitHub como evidencias. La migración solo se validó en bases temporales de CI y en una copia restaurada aislada. El esquema canónico y la batería de pruebas no deben ejecutarse sobre `sapo_db` ni `sapo_db_original_20261128`.

## 5. Lista de comprobación justo antes de grabar

- [ ] Las consultas SQL están preparadas en pgAdmin y la conexión visible es `sapo_db`.
- [ ] La Consulta 1 devuelve la base y los recuentos esperados; si no, se adapta la locución.
- [ ] La Consulta 2 se utiliza solo para confirmar si `AUDITORIA` sigue vacía.
- [ ] PowerShell muestra el repositorio correcto, la rama y el último commit.
- [ ] GitHub Actions #36 está accesible y muestra `success`.
- [ ] No se muestran filas de personas/incidencias, contraseñas, tokens ni ficheros `.env`.
- [ ] No se ejecutan migraciones ni scripts de pruebas en la base activa.
- [ ] Se ve con claridad que las interfaces son diseños, no funcionalidades implementadas.
- [ ] La parte técnica se dirige al Scrum Master y la funcional se explica en lenguaje de usuario.
- [ ] El vídeo termina antes de 5:00; objetivo 4:55.
- [ ] El enlace del vídeo permite el acceso al profesor y se incorpora al texto de entrega.

## 6. Contingencias durante la grabación

- **La consulta SQL devuelve otros recuentos:** no afirmes 24/187. Muestra únicamente el nombre de la base y explica que la cifra se verificará antes de cerrar el informe.
- **`AUDITORIA` ya contiene eventos:** no digas que estaba vacía a fecha de grabación. Mantén la limitación en términos históricos: el origen utilizado en el ensayo documentado estaba vacío.
- **GitHub Actions no carga:** no simules el resultado. Muestra el informe de pruebas versionado y omite la frase «todos los pasos en verde».
- **GitHub Projects no muestra las iteraciones:** muestra el plan Sprint 4 y las ocho historias ya asignadas; no afirmes que has enseñado la configuración de fechas.
- **Falta tiempo:** elimina el paso opcional de la Consulta 2 y reduce el número de wireframes mostrados. No aceleres tanto la voz que resulte ininteligible.

**Regla final:** mostrar únicamente acciones ejecutadas y resultados observados. No presentar el diseño como implementación ni una prueba sobre una base temporal como si se hubiera realizado sobre la base activa.