# Inventario de pantallas de S.A.P.O.

**Proyecto:** S.A.P.O. — Sistema Avanzado Policial Operativo  
**Asignatura:** Proyecto de Ingeniería de Software (47GIIN) — VIU  
**Fecha de revisión:** 18/12/2026  
**Historia asociada:** SAPO-032 (#53)  
**Fuentes:** `docs/PRODUCT_BACKLOG.md`, `docs/PROJECT_BASELINE.md`, `docs/ARCHITECTURE.md` y `docs/PROJECT_STRUCTURE.md`.

## 1. Objetivo

Identificar las vistas de usuario del producto completo, relacionarlas con las historias del Product Backlog y seleccionar un conjunto de pantallas para el modelado de interfaces del Sprint 3. El inventario distingue las vistas del incremento práctico comprometido, las condicionadas y las que pertenecen a la visión futura.

S.A.P.O. es un prototipo académico que utiliza datos exclusivamente ficticios. El inventario no implica que las pantallas o sus funcionalidades estén implementadas.

## 2. Criterio de recuento

Se considera pantalla una vista navegable con un objetivo funcional propio. Para mantener un recuento verificable:

- La lista, la ficha de detalle y el formulario se cuentan por separado cuando responden a tareas y vistas distintas.
- El formulario de alta y el de edición se consideran una sola pantalla cuando comparten estructura y validaciones.
- No se cuentan por separado modales, confirmaciones, mensajes de validación, pestañas internas, componentes comunes ni variantes de una misma vista por perfil.
- El panel principal se incluye como vista de entrada y navegación; no añade por sí mismo un módulo de negocio.
- El panel de avisos es una vista de consulta contextual. No amplía el alcance a comunicaciones externas ni a administración avanzada de avisos.
- No se añade una pantalla de administración de ejecuciones técnicas: SAPO-019 exige registrar cada ejecución, pero no define una interfaz de gestión de ese registro. La ejecución programada se trata como proceso de backend.

El recuento representa vistas funcionales, no el número de rutas HTTP, componentes frontend, entidades de base de datos ni operaciones CRUD.

## 3. Inventario completo

| ID | Área | Pantalla / vista | Historias relacionadas | Alcance del Product Backlog | Seleccionada para modelar |
|---|---|---|---|---|---|
| S01 | Acceso | Inicio de sesión | SAPO-004 | Incremento | Sí |
| S02 | Navegación | Panel principal y navegación | Soporte a SAPO-004/005 y flujos del incremento | Vista de soporte; no añade funcionalidad de negocio | Sí |
| S03 | Personas | Listado y búsqueda de personas | SAPO-007 | Incremento | Sí |
| S04 | Personas | Ficha de persona | SAPO-007; acceso a SAPO-010 si se activa | Incremento | Sí |
| S05 | Personas | Formulario de alta/edición de persona | SAPO-006, SAPO-008 | Incremento | Sí |
| S06 | Personas | Consulta de antecedentes de una persona | SAPO-010 | Incremento condicionado | No |
| S07 | Incidencias | Listado y búsqueda de incidencias | SAPO-014 | Incremento | Sí |
| S08 | Incidencias | Formulario de registro de incidencia | SAPO-012 | Incremento | Sí |
| S09 | Incidencias | Ficha integrada de incidencia | SAPO-013, SAPO-015, SAPO-016, SAPO-019 | Incremento | Sí |
| S10 | Organización | Listado/consulta de datos generales de organización | SAPO-017 | Incremento | Sí |
| S11 | Organización | Formulario de alta/edición de datos generales de organización | SAPO-017 | Incremento | Sí |
| S12 | Seguimiento | Panel de consulta de avisos vinculados | SAPO-019; acceso desde S09 y el reporte de actividad | Incremento, solo consulta contextual | Sí |
| S13 | Administración | Gestión de usuarios | SAPO-025 | Futuro | No |
| S14 | Administración | Gestión de perfiles y permisos | SAPO-005, SAPO-025 | Administración completa: Futuro. La comprobación de permisos básicos del incremento no requiere esta pantalla de administración | No |
| S15 | Organización | Gestión de unidades organizativas | Visión global de 15 CRUD | Futuro | No |
| S16 | Catálogos | Gestión de tipos de incidente | Visión global de 15 CRUD | Futuro | No |
| S17 | Catálogos | Gestión de estados y transiciones de incidente | Visión global de 15 CRUD | Futuro | No |
| S18 | Catálogos | Gestión de tipos de antecedente | Visión global de 15 CRUD | Futuro | No |
| S19 | Antecedentes | Gestión CRUD de antecedentes | SAPO-011 | Futuro | No |
| S20 | Ubicaciones | Gestión de ubicaciones simuladas | Visión global de 15 CRUD | Futuro | No |
| S21 | Documentación | Gestión de documentos asociados | Visión global de 15 CRUD | Futuro | No |
| S22 | Relaciones | Gestión independiente de vinculaciones persona–incidente | SAPO-013; CRUD completo de la visión global | El vínculo básico está integrado en S09 para el incremento; gestión independiente completa: Futuro | No |
| S23 | Operación | Gestión de asignaciones de incidentes | Visión global de 15 CRUD | Futuro | No |
| S24 | Búsqueda | Búsqueda avanzada y filtros avanzados | SAPO-026 | Futuro | No |
| S25 | Auditoría | Consulta del histórico completo de auditoría | SAPO-024 | Futuro. El registro mínimo de SAPO-023 es transversal y no requiere una pantalla de consulta completa | No |
| S26 | Informes | Reporte de incidencias por periodo y estado | SAPO-020 | Incremento | Sí |
| S27 | Informes | Reporte de actividad por tipo con acceso a detalle | SAPO-021, SAPO-016 | Incremento | Sí |
| S28 | Estadística | Vista de estadística agregada del circuito | SAPO-022 | Incremento | Sí |

## 4. Selección de pantallas para modelar en Sprint 3

Se seleccionan las vistas marcadas «Sí» en la tabla. La selección cubre el inicio de sesión y navegación, las operaciones de personas e incidencias, los datos generales de organización, la consulta contextual de avisos, los dos reportes y la estadística.

| Grupo | IDs seleccionados | Número |
|---|---|---:|
| Acceso y navegación | S01–S02 | 2 |
| Personas | S03–S05 | 3 |
| Incidencias | S07–S09 | 3 |
| Organización | S10–S11 | 2 |
| Seguimiento | S12 | 1 |
| Informes y estadística | S26–S28 | 3 |
| **Total seleccionado** |  | **14** |

```text
Pantallas del producto inventariadas: 28
Pantallas seleccionadas para modelado: 14
Cobertura prevista: 14 / 28 × 100 = 50,0 %
```

La selección alcanza el mínimo exigido. T2–T5 han completado la definición de navegación, perfiles, campos, acciones, validaciones, wireframes y salidas; los cuatro artefactos están enlazados en este inventario y desde README.md. La selección de una pantalla para modelado no significa que la funcionalidad correspondiente ya esté implementada.

## 5. Relación con el incremento práctico

Las pantallas seleccionadas se corresponden con la selección del 20 % del producto descrita en `docs/PROJECT_BASELINE.md`:

- **Autenticación y permisos:** S01 y S02. El incremento contempla dos perfiles de prueba y comprobaciones de permisos en backend; no incluye administración completa de usuarios/perfiles.
- **Personas:** S03, S04 y S05. Incluyen alta, listado, consulta por identificador y modificación de campos permitidos.
- **Incidencias:** S07, S08 y S09. La ficha integra las personas vinculadas, el cambio de estado y el seguimiento contextual; no se crea un CRUD independiente de vinculaciones.
- **Organización:** S10 y S11. Se limita a los datos generales de la organización utilizados en cabeceras e informes; las unidades organizativas completas quedan fuera.
- **Seguimiento:** S12 permite consultar avisos vinculados. La tarea programada permanece en backend y no envía comunicaciones externas.
- **Informes y estadística:** S26, S27 y S28 representan los dos reportes comprometidos y el conteo estadístico agregado.

S06 no se selecciona porque la consulta de antecedentes es condicional. S13–S25 describen módulos completos de la visión global, administración futura o funcionalidades auxiliares que no forman parte del incremento práctico mínimo.

## 6. Límites y decisiones de diseño

- El panel principal S02 se limita a navegación hacia las vistas autorizadas; no se le atribuyen indicadores, alertas ni métricas adicionales no exigidas.
- S12 es de consulta y se alimenta de avisos persistidos; no incorpora envío de mensajes, correo ni comunicaciones externas.
- S27 agrupa por tipo de incidente y permite acceder a la ficha S09, de modo que no se convierte en un tercer reporte.
- S25 no se confunde con la auditoría mínima: SAPO-023 exige registrar eventos relevantes; la consulta del histórico completo está clasificada como futura en SAPO-024.
- Las pantallas de administración de catálogos, unidades, usuarios, perfiles y módulos auxiliares se mantienen fuera del alcance implementable del incremento.

## 7. Artefactos y revisión

- [Definición de flujos, roles, campos, acciones y validaciones](UI_FLOWS_AND_FIELDS.md).
- [Wireframes de baja fidelidad de las 14 vistas seleccionadas](UI_WIREFRAMES.md).
- [Diseño de salidas de reportes y estadística](UI_REPORT_OUTPUTS.md).
- El registro horario y las decisiones de Sprint 3 se mantienen en [SPRINT_3_WORKLOG.md](SPRINT_3_WORKLOG.md).

La revisión cruzada de T5 comprobó que la selección de pantallas se corresponde con el Product Backlog y la línea base, que las funciones mostradas están dentro del incremento y que los módulos futuros o condicionados permanecen identificados como tales.
---

**Estado a 18/12/2026:** T1–T5 completadas documentalmente. Se inventariaron 28 vistas y se seleccionaron 14 para modelado (50,0 %). Los flujos, roles, campos y validaciones, los 14 wireframes y las salidas de S26–S28 están versionados y enlazados desde README.md. La revisión cruzada incluyó los ajustes finales de contenido y presentación. Ninguna de estas vistas se considera implementada por el hecho de estar modelada.
