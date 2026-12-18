# Guion del vídeo de cierre — Sprint 3 — S.A.P.O.

> **Estado: borrador de preparación a 18/12/2026.**  
> La grabación y su enlace deben quedar preparados para la entrega del Informe 03 el 19/12/2026, si el vídeo se presenta en el mismo envío. Duración objetivo: **4 min 50 s**; límite absoluto: **5 min**. No usarlo como evidencia de una actividad que todavía no se haya ejecutado.

## Datos de la grabación

| Campo | Valor |
|---|---|
| Iteración | Sprint 3 (periodo inicialmente aprobado: 15/12/2026–28/12/2026; cierre anticipado revisado: 19/12/2026) |
| Duración objetivo | 4 min 50 s |
| Duración máxima | 5 min |
| Repositorio | https://github.com/Zanguango/SAPO |
| Tablero | https://github.com/users/Zanguango/projects/1 |
| Issues principales | [#52 SAPO-031](https://github.com/Zanguango/SAPO/issues/52) · [#53 SAPO-032](https://github.com/Zanguango/SAPO/issues/53) |
| Vídeo | Enlace pendiente de grabación/publicación |

## Preparación antes de grabar

1. Abrir el README del repositorio y las páginas Markdown indicadas en el guion.
2. Tener abiertas las pestañas de GitHub Actions #36, issues #52 y #53 y GitHub Projects.
3. Preparar zoom suficiente para leer los encabezados, tablas y wireframes.
4. Cerrar pgAdmin, terminales y cualquier ventana con credenciales, variables de entorno, tokens o información que no deba mostrarse.
5. No ejecutar migraciones, SQL ni comandos durante la grabación. El resultado técnico se acreditará mostrando los artefactos versionados y la ejecución CI ya completada.
6. Comprobar audio, resolución, legibilidad y cronómetro. Si una sección se alarga, reducir lectura de tablas; nunca superar cinco minutos.

## Guion cronometrado y locución

### 0:00–0:25 | Presentación y objetivo del sprint

**Pantalla:** portada del README del repositorio Zanguango/SAPO.

**Locución:**

«Se presenta el cierre del Sprint 3 del proyecto S.A.P.O., desarrollado para la asignatura Proyecto de Ingeniería de Software, 47GIIN. El periodo inicialmente aprobado era del 15 al 28 de diciembre, pero, por la concentración intensiva del trabajo y la finalización anticipada de las dos historias comprometidas, se decidió excepcionalmente entregar el informe el día 19 y adelantar la siguiente iteración al día 20. El sprint operativo ha durado cinco días; no se plantea como duración habitual. Esta iteración se centró en justificar la normalización del modelo de datos y modelar la mitad de las interfaces del producto y sus salidas principales.»

### 0:25–1:45 | Parte técnica — normalización y validación de base de datos

**Pantallas, en este orden:**
1. docs/NORMALIZATION_MATRIX.md: mostrar el índice de las 25 fichas y una ficha representativa con 1FN, 2FN y 3FN.
2. docs/DATABASE_DESIGN.md: mostrar el apartado que enlaza la matriz y describe el cambio JSONB.
3. GitHub Actions [ejecución #36](https://github.com/Zanguango/SAPO/actions/runs/50314667182): mostrar el resultado success.
4. docs/MIGRACION_NORMALIZACION_JSONB_COPIA.md: mostrar el resumen del ensayo local y sus limitaciones.

**Locución:**

«En la parte técnica, la matriz documenta las 25 relaciones y sus 191 columnas, contrastadas con el SQL canónico. Cada relación dispone de una justificación diferenciada de primera, segunda y tercera forma normal, con sus claves y dependencias funcionales.

También se abordó el almacenamiento de auditoría en JSONB. Se incorporó una tabla por campo modificado, se limitaron los valores JSONB a escalares y se retiró un resultado JSONB genérico que no respondía a un requisito funcional.

La migración se versionó y se comprobó en integración continua. La ejecución número 36 terminó satisfactoriamente, incluidos los escenarios positivos, los rechazos de datos anidados y la comprobación de que un rechazo no deja cambios parciales.

Además, se realizó un ensayo en una copia restaurada. La base de desarrollo y la instancia histórica permanecieron sin modificar. Como la tabla de auditoría estaba vacía en el origen, la conservación de snapshots se verificó con datos ficticios de prueba en CI.»

### 1:45–3:20 | Parte funcional — interfaces y salidas para el usuario

**Pantallas, en este orden:**
1. docs/UI_SCREEN_INVENTORY.md: mostrar las 28 vistas y las 14 seleccionadas.
2. docs/UI_FLOWS_AND_FIELDS.md: mostrar el flujo general y la matriz de perfiles.
3. docs/UI_WIREFRAMES.md: mostrar el marco común y dos o tres vistas representativas (S01, S09 y S26/S28).
4. docs/UI_REPORT_OUTPUTS.md: mostrar las especificaciones de S26, S27 y S28.

**Locución:**

«Desde la perspectiva del usuario, se inventariaron 28 vistas para el producto completo y se seleccionaron 14 para modelado, lo que representa exactamente el 50 %. Para esas vistas se documentaron la navegación, los campos, las acciones, las validaciones y una propuesta de permisos por perfil.

Los 14 wireframes muestran la estructura y los controles principales. Se revisó su alineación y se ajustaron algunas interacciones: la búsqueda de incidencias, la asociación de personas a una incidencia y los detalles de los informes.

También se definieron las salidas de dos informes y una estadística: filtros, columnas, agrupaciones, detalle y totales. El segundo informe permite consultar personas vinculadas y seguimiento sin duplicar el recuento de incidencias.

Estos materiales son diseños de baja fidelidad. No significan que el login, los permisos, las pantallas ni los informes estén implementados; su construcción y validación funcional quedan para los siguientes sprints.»

### 3:20–4:05 | Seguimiento, esfuerzo y validación

**Pantallas:**
1. Issues [#52](https://github.com/Zanguango/SAPO/issues/52) y [#53](https://github.com/Zanguango/SAPO/issues/53).
2. docs/SPRINT_3_WORKLOG.md: mostrar el resumen de 18 h estimadas y al menos 14 h registradas aproximadamente.
3. README: mostrar el recuento global de 7/32 historias.

**Locución:**

«Las dos historias del sprint, SAPO-031 y SAPO-032, tienen sus criterios internos satisfechos y sus evidencias enlazadas. La planificación vigente es de 18 horas; el trabajo registrado hasta el 18 de diciembre alcanza al menos 14 horas aproximadas, separadas de las estimaciones. Las aproximaciones se identifican como retrospectivas y no como tiempos cronometrados.

En el conjunto del Product Backlog figuran cerradas siete de las 32 historias, un 21,9 % por recuento simple. Este indicador no representa el porcentaje de código implementado ni el grado de funcionalidad operativa.»

### 4:05–4:50 | Problemas, siguiente iteración y cierre

**Pantalla:** docs/ROADMAP_SPRINTS_3_5.md y GitHub Projects con las iteraciones configuradas.

**Locución:**

«Como limitaciones, la migración JSONB no se ha aplicado a la base activa, los perfiles de usuario siguen siendo una propuesta de diseño y las interfaces están modeladas, no implementadas. Sprint 4 comienza el 20/12/2026 con una propuesta de 16 h centrada en autenticación/permisos y un primer flujo funcional de personas e incidencias. La automatización, organización, informes y estadística se dejan como candidatas de Sprint 5.

Con esto concluye el resumen del Sprint 3. El repositorio conserva las evidencias técnicas, los diseños y el seguimiento de la iteración.»

## Control de veracidad antes de publicar

- [ ] El vídeo se grabó después de cerrar las actividades del sprint y refleja su estado real.
- [ ] Se sustituyeron las referencias a horas por el total actualizado del worklog.
- [ ] Se comprobó el resultado real y visible de CI #36 antes de mostrarlo.
- [ ] La base activa no se presenta como migrada.
- [ ] No se afirma que exista login, CRUD, permisos funcionales, frontend, automatización o reportes operativos si no se han implementado y probado.
- [ ] La propuesta de perfiles se identifica como diseño pendiente de confirmar en SAPO-005.
- [ ] Se muestra el 21,9 % como recuento simple de historias, no como porcentaje de funcionalidad.
- [ ] El vídeo dura menos de cinco minutos y el enlace funciona para el profesor.

**Criterio de veracidad:** el vídeo debe diferenciar siempre el diseño documentado, la validación técnica realizada y las funcionalidades que todavía están pendientes de implementación.
