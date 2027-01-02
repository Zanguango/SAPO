# Informe técnico de cierre — Sprint 4 (S.A.P.O.)

**Periodo:** 20/12/2026–02/01/2027.  
**Revisión interna:** 01/01/2027.  
**Entrega académica:** 02/01/2027, confirmada por Ignacio; evaluación docente pendiente.  
**Planificación:** 16 h, comunicada con el Informe 03; sin aprobación docente específica confirmada.  
**Dedicación efectiva declarada al cierre de la revisión:** 18 h.  
**Repositorio:** [Zanguango/SAPO](https://github.com/Zanguango/SAPO) · [Tablero](https://github.com/users/Zanguango/projects/1).

Este documento registra la revisión interna y las evidencias técnicas. El informe PDF se conserva por separado. El [vídeo de cierre del Sprint 4](https://youtu.be/yLOob1_goa8) se publicó el 02/01/2027; informe entregado el 02/01/2027, según confirmación de Ignacio; evaluación docente pendiente.

## Objetivo e incremento

El Sprint 4 abordó el primer circuito de extremo a extremo desde el inicio de sesión hasta el alta, asociación y consulta de una incidencia ficticia y sus personas relacionadas. Se reutilizó el diseño de interfaces y la normalización del modelo del Sprint 3. La copia normalizada se adoptó como base activa sapo_db, y se desarrollaron la autenticación, las operaciones de personas e incidencias y la interfaz mínima conectada a la API REST.

## Revisión de historias y tareas

| Historia | Resultado de revisión |
|---|---|
| SAPO-004 [#4](https://github.com/Zanguango/SAPO/issues/4) | Cerrada internamente. Login, rechazo, hash, identidad, bloqueo y revocación acreditados. |
| SAPO-005 [#5](https://github.com/Zanguango/SAPO/issues/5) | División: matriz y middleware acreditados, parte realizada cerrada; la comprobación HTTP diferenciada se conserva como SAPO-033. |
| SAPO-006 [#6](https://github.com/Zanguango/SAPO/issues/6) | Cerrada. Alta ficticia y persistencia, validaciones y duplicado. |
| SAPO-007 [#7](https://github.com/Zanguango/SAPO/issues/7) | Cerrada. Listado, búsqueda exacta por DNI e ID, resultado vacío controlado. |
| SAPO-012 [#12](https://github.com/Zanguango/SAPO/issues/12) | Cerrada. Alta con catálogos y estado REGISTRADO; comprobación de referencias y persistencia. |
| SAPO-013 [#13](https://github.com/Zanguango/SAPO/issues/13) | Cerrada. Vinculación y duplicado, ficha y persistencia local; múltiples vínculos y archivo lógico positivo acreditados en aislamiento. |
| SAPO-014 [#14](https://github.com/Zanguango/SAPO/issues/14) | Cerrada. Listado, búsqueda exacta, detalle y errores controlados. |
| SAPO-016 [#16](https://github.com/Zanguango/SAPO/issues/16) | Cerrada. Ficha con y sin personas vinculadas, persistencia y navegación en Chrome local. |
| SAPO-033 [#57](https://github.com/Zanguango/SAPO/issues/57) | Abierta, asignada a Sprint 5, derivada de SAPO-005. Verificación HTTP de una operación exclusiva de ADMINISTRADOR con rechazo a AGENTE. |

T1: las cuentas de prueba y configuración segura se prepararon con dos perfiles y sin secretos versionados. T2: se implementó la interfaz web de mismo origen, validada en Chromium aislado y consulta de ficha en Chrome local. T3: se ejecutaron pruebas unitarias y de integración/transversales del circuito, incluidas las comprobaciones de permisos y persistencia descritas a continuación.

## Validación y Definition of Done

| Batería | Entorno | Resultado |
|---|---|---:|
| Backend, versión final | Windows y copia aislada | 29/29 |
| PERSONA | PostgreSQL 18.7 aislado | 27/27 |
| Alta de INCIDENCIA | PostgreSQL 18.7 aislado | 40/40 |
| Circuito integrado, incluida interfaz | PostgreSQL 18.7 aislado y Chromium | 56/56 |
| PERSONA | Windows, sapo_db | 16/16 |
| Alta de INCIDENCIA | Windows, sapo_db | 17/17 |
| Circuito integrado | Windows, sapo_db, commit bb9048d | 25/25 |

Se verificaron también la batería SQL de integridad, la migración JSONB positiva y los dos rechazos sin cambios, y el diagnóstico de catálogos tras dos cargas (10/10). Estas son baterías distintas, no una única ejecución acumulada. Se confirmó la última concesión de vinculación tras copia de seguridad; el índice del respaldo se comprobó sin efectuar una restauración final, que sigue pendiente en SAPO-029. La revisión final de código 11f3bb8 pasó 29/29 pruebas del backend en Windows. En Chrome local se comprobó la ficha integrada de incidencia ficticia ID 6, persona ID 3 y vínculo TESTIGO ID 3; la prueba positiva de archivo lógico se realizó en un entorno aislado para mantener el vínculo de demostración activo. La comprobación de autorización diferenciada SAPO-033 no se declara realizada.

## Esfuerzo y problemas

| Fecha | Horas declaradas |
|---|---:|
| 20/12 | 6 |
| 21–30/12 | 0 |
| 31/12 | 3 |
| 01/01 | 9 |
| Total | 18 |

Desviación de +2 h respecto a la estimación original de 16 h. No se dispone de reparto fiable por historia o tarea; las horas se recogen por jornada según el registro real declarado. Las concesiones de mínimo privilegio resolvieron el bloqueo de filas en alta y vinculación sin conceder UPDATE/DELETE general. La pausa y la desconexión del equipo se documentaron. La revisión final corrigió referencias obsoletas, enlaces internos y el tratamiento de caracteres nulos y peticiones JSON superiores a 10 KB.

## Avance y continuidad

Al cierre interno del Sprint 4 se contabilizaron **15 de 33 historias cerradas (45,5 %)**, frente a 7 de 32 (21,9 %) al cierre anterior. La variación de denominador corresponde a la división de SAPO-005 y no representa un aumento proporcional de funcionalidades. La evaluación docente continúa pendiente. La planificación del Sprint 5 se acordó inicialmente el 01/01 (22,5 h y 5,5 h de margen) y se revisó el 02/01 para incorporar los mínimos aclarados por el profesor. Se asignaron 16 historias y la tarea técnica #61 al siguiente sprint. La [planificación detallada](SPRINT_5_PLAN.md) establece 33,5 h de trabajo previsto y 5,5 h de margen, con revisión anticipada el 14/01 y convocatoria oficial el 03/02/2027. La revisión de cierre está incluida en las 18 h de dedicación declarada.

**Evidencias:** [Plan Sprint 4](SPRINT_4_PLAN.md) · [Worklog Sprint 4](SPRINT_4_WORKLOG.md) · [Registro técnico Sprint 4](SPRINT_4_TECHNICAL_LOG.md) · [Diseño de vinculación](INCIDENT_LINK_QUERY_DESIGN_SPRINT4.md) · [Product Backlog](PRODUCT_BACKLOG.md) · [Hoja de ruta](ROADMAP_SPRINTS_3_5.md).
