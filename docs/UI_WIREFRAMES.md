# Wireframes de baja fidelidad — S.A.P.O.

**Proyecto:** S.A.P.O. — Sistema Avanzado Policial Operativo  
**Asignatura:** Proyecto de Ingeniería de Software (47GIIN) — VIU  
**Fecha:** 18/12/2026  
**Historia asociada:** SAPO-032 (#53)  
**Relacionado con:** [inventario de pantallas](UI_SCREEN_INVENTORY.md) · [flujos, roles, campos y validaciones](UI_FLOWS_AND_FIELDS.md)

## 1. Objetivo y alcance

Este documento recoge wireframes de baja fidelidad para las 14 vistas seleccionadas en SAPO-032. Se utilizan para comprobar la distribución de los elementos, la navegación y la presencia de los campos y acciones principales antes de implementar la interfaz.

Son esquemas funcionales, no diseños gráficos definitivos ni pantallas implementadas. Los datos representados son ejemplos de campos, no registros reales. S.A.P.O. utiliza exclusivamente datos ficticios.

## 2. Criterios visuales comunes

- Aplicación web de escritorio con cabecera superior, navegación lateral y zona central de contenido.
- Cabecera con nombre del prototipo, perfil activo y acción de cierre de sesión.
- Navegación con enlaces solo a las vistas permitidas al perfil.
- Títulos de página claros, acciones principales agrupadas en la zona superior derecha y contenido en tablas o formularios.
- Los formularios muestran etiquetas, obligatoriedad y ayuda de validación junto al campo.
- Los mensajes de error, confirmación y ausencia de resultados se muestran dentro del área de contenido y no se consideran pantallas adicionales.
- En tamaños estrechos, la navegación lateral pasa a un menú desplegable; las tablas deben permitir desplazamiento horizontal o una presentación resumida.
- Los permisos se aplican en backend. La ocultación de acciones en el wireframe es solo una ayuda de navegación.

## 3. Marco general de navegación

El mismo marco se reutiliza en las pantallas autenticadas S02–S28. Las entradas del menú se muestran en función del perfil.

```text
┌────────────────────────────────────────────────────────────────────────────────────────┐
│ S.A.P.O.                                      Perfil: ADMINISTRADOR   [Cerrar sesión]  │
├───────────────────┬────────────────────────────────────────────────────────────────────┤
│ MENÚ              │ Zona de contenido                                                  │
│                   │                                                                    │
│ ▸ Inicio          │ Título de la vista                         [Acción principal]      │
│ ▸ Personas        │ Subtítulo o contexto                                               │
│ ▸ Incidencias     │                                                                    │
│ ▸ Organización*   │ ┌─────────────────────────────────────────────────────────────┐    │
│ ▸ Informes*       │ │ Filtros / formulario / resumen                              │    │
│ ▸ Estadística*    │ └─────────────────────────────────────────────────────────────┘    │
│                   │                                                                    │
│                   │ ┌─────────────────────────────────────────────────────────────┐    │
│                   │ │ Tabla / ficha / resultado                                   │    │
│                   │ └─────────────────────────────────────────────────────────────┘    │
│                   │                                                                    │
├───────────────────┴────────────────────────────────────────────────────────────────────┤
│ * Organización: lectura para AGENTE; edición solo ADMINISTRADOR.                       │
│ * Informes y estadística: ADMINISTRADOR en la propuesta de permisos del incremento.    │
└────────────────────────────────────────────────────────────────────────────────────────┘
```

El panel no introduce KPI adicionales ni un nuevo módulo de negocio. Su función principal es facilitar el acceso a las vistas ya comprometidas.

## 4. Wireframes por pantalla

### S01 — Inicio de sesión

```text
┌────────────────────────────────────────────────────────────────┐
│                         S.A.P.O.                               │
│              Sistema de registro de incidencias                │
│                                                                │
│                  ┌─────────────────────────┐                   │
│                  │ Iniciar sesión          │                   │
│                  │                         │                   │
│                  │ Usuario o correo        │                   │
│                  │ [____________________]  │                   │
│                  │                         │                   │
│                  │ Contraseña              │                   │
│                  │ [____________________]  │                   │
│                  │                         │                   │
│                  │ [      Entrar       ]   │                   │
│                  │                         │                   │
│                  │ Error genérico aquí     │                   │
│                  └─────────────────────────┘                   │
│                                                                │
│               Prototipo académico · Datos ficticios            │
└────────────────────────────────────────────────────────────────┘
```

**Comportamiento:** campos obligatorios; error genérico para credenciales inválidas; no indicar si el usuario existe. La contraseña nunca se muestra ni se devuelve.

### S02 — Panel principal y navegación

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ S.A.P.O.                                  Perfil: AGENTE   [Cerrar sesión]   │
├───────────────────┬──────────────────────────────────────────────────────────┤
│ MENÚ              │ Inicio                                                   │
│                   │ Bienvenido/a al prototipo                                │
│ ▸ Inicio          │                                                          │
│ ▸ Personas        │ Selecciona una opción para continuar:                    │
│ ▸ Incidencias     │                                                          │
│ ▸ Organización    │ ┌────────────────────┐  ┌────────────────────┐           │
│                   │ │ Personas           │  │ Incidencias        │           │
│                   │ │ [Abrir listado]    │  │ [Abrir listado]    │           │
│                   │ └────────────────────┘  └────────────────────┘           │
│                   │                                                          │
│                   │ ┌────────────────────┐                                   │
│                   │ │ Organización       │                                   │
│                   │ │ [Consultar]        │                                   │
│                   │ └────────────────────┘                                   │
└───────────────────┴──────────────────────────────────────────────────────────┘
```

**Variante ADMINISTRADOR:** además muestra accesos a edición de organización, reportes y estadística. **Variante AGENTE:** consulta de organización, sin edición ni accesos a informes/estadística. No se muestran métricas inventadas.

### S03 — Listado y búsqueda de personas

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Personas                                               [+ Nueva persona]     │
│ Buscar por DNI: [____________________] [Buscar] [Limpiar]                    │
├──────────────────────────────────────────────────────────────────────────────┤
│ ID     DNI          Nombre y apellidos                   Estado   Acción     │
│ 101    X0000001A    Persona Ficticia Uno                 Activa   [Ver]      │
│ 102    X0000002B    Persona Ficticia Dos                 Activa   [Ver]      │
│ 103    X0000003C    Persona Ficticia Tres                Activa   [Ver]      │
│                                                                              │
│ 3 resultados                                                   [Anterior][>] │
└──────────────────────────────────────────────────────────────────────────────┘
```

**Comportamiento:** el botón «Nueva persona» abre S05 en modo alta; «Ver» abre S04. Los nombres son marcadores ficticios del wireframe. Si no hay coincidencias, se conserva la cabecera y se muestra «No se encontraron personas».

### S04 — Ficha de persona

```text
┌───────────────────────────────────────────────────────────────────────────────┐
│ Personas / Ficha de persona                       [Editar] [Volver al listado]│
├───────────────────────────────────────────────────────────────────────────────┤
│ Identificador: 101                      Estado: Activa                        │
│                                                                               │
│ DNI:                 X0000001A          Fecha nacimiento: 01/01/1990          │
│ Nombre:              Persona Ficticia Uno                                     │
│ Apellidos:           Apellido Ejemplo                                         │
│ Teléfono:            —                   Email: —                             │
│ Domicilio:           —                                                        │
│ Observaciones:       —                                                        │
│                                                                               │
│ [Antecedentes no incluidos en este incremento salvo justificación SAPO-010]   │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Comportamiento:** «Editar» abre S05 en modo edición. No se añade una pestaña de antecedentes porque SAPO-010 es condicional.

### S05 — Formulario de alta/edición de persona

```text
┌───────────────────────────────────────────────────────────────────────────────┐
│ Personas / Nueva persona                                                      │
├───────────────────────────────────────────────────────────────────────────────┤
│ DNI *                    [________________________]                           │
│ Nombre *                 [________________________]                           │
│ Apellidos *              [________________________]                           │
│ Fecha de nacimiento      [____/____/________]                                 │
│ Teléfono                 [________________________]                           │
│ Email                    [________________________]                           │
│ Domicilio                [____________________________________________]       │
│ Observaciones            [____________________________________________]       │
│                          [____________________________________________]       │
│                                                                               │
│ * Campo obligatorio                                                           │
│ Mensajes de validación aparecen junto al campo correspondiente.               │
│                                                                               │
│ [Cancelar]                                                [Guardar persona]   │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Modo edición:** DNI se muestra bloqueado/no editable. No se incluye acción de archivo en este incremento.

### S07 — Listado y consulta de incidencias

```text
┌────────────────────────────────────────────────────────────────────────────────┐
│Incidencias                                      [+ Nueva incidencia]           │
│Buscar por identificador: [__________] [Buscar] [Limpiar]                       │
│ID     Título                  Fecha        Tipo       Estado       Acción      │
│501    Incidencia ficticia A   10/12/2026   ROBO       REGISTRADO   [Ver]       │
│502    Incidencia ficticia B   11/12/2026   HURTO      PENDIENTE    [Ver]       │
│503    Incidencia ficticia C   12/12/2026   DAÑOS      RESUELTO     [Ver]       │
│                                                                                │
│3 resultados                                                                    │
└────────────────────────────────────────────────────────────────────────────────┘
```

**Comportamiento:** «Nueva incidencia» abre S08; la búsqueda se realiza por identificador y «Ver» abre S09. No se incluyen filtros avanzados.

### S08 — Formulario de registro de incidencia

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Incidencias / Nueva incidencia                                               │
├──────────────────────────────────────────────────────────────────────────────┤
│ Título *                 [____________________________________________]      │
│ Descripción *            [____________________________________________]      │
│                          [____________________________________________]      │
│ Fecha del incidente *    [____/____/________] [__:__]                        │
│ Organización *           [Seleccionar organización              v]           │
│ Tipo de incidente *      [Seleccionar tipo                      v]           │
│ Ubicación (opcional)     [Seleccionar ubicación                 v]           │
│                                                                              │
│ Estado inicial: REGISTRADO (asignado por el sistema)                         │
│                                                                              │
│ [Cancelar]                                              [Guardar incidencia] │
└──────────────────────────────────────────────────────────────────────────────┘
```

**Comportamiento:** organización y tipo deben existir y estar activos; ubicación solo se valida si se informa. El cliente no puede seleccionar el estado ni asignar el identificador.

### S09 — Ficha integrada de incidencia

```text
┌────────────────────────────────────────────────────────────────────────────────┐
│Incidencias / Ficha #501                         [Volver al listado]            │
│Incidencia ficticia A                         Estado: REGISTRADO                │
│Fecha: 10/12/2026   Tipo: ROBO   Organización: Organización ficticia            │
│Ubicación: —                                                                    │
│Descripción: Descripción ficticia de ejemplo.                                   │
│                                                                                │
│PERSONAS VINCULADAS                                                             │
│Persona               Tipo de vinculación                 Acción                │
│Persona Ficticia Uno  TESTIGO                             [Consultar]           │
│Persona Ficticia Dos  AFECTADO                            [Consultar]           │
│                                                                                │
│ASOCIAR PERSONA (panel desplegable en esta misma vista)                         │
│Persona activa:       [Seleccionar persona existente          v]                │
│Tipo de vinculación:  [Seleccionar tipo                        v]               │
│                                            [Asociar] [Cancelar]                │
│                                                                                │
│CAMBIAR ESTADO                                                                  │
│Nuevo estado: [EN_GESTION                           v] [Aplicar transición]     │
│                                                                                │
│SEGUIMIENTO                                                                     │
│Avisos asociados: 1                                      [Consultar avisos]     │
└────────────────────────────────────────────────────────────────────────────────┘
```

**Comportamiento:** la lista de estados se limita a transiciones válidas desde el estado actual. El panel desplegable de asociación permite seleccionar una persona existente/activa y un tipo de vinculación; es un estado de interacción de S09, no una pantalla adicional. Se evita duplicar una vinculación activa. El cambio de estado y el evento de auditoría se realizan en una transacción.

### S10 — Consulta de datos generales de organización

```text
┌───────────────────────────────────────────────────────────────────────────────┐
│ Organización                                                                  │
├───────────────────────────────────────────────────────────────────────────────┤
│ Nombre:       Organización Demo S.A.P.O.                                      │
│ Descripción:  Organización ficticia para pruebas académicas.                  │
│ Estado:       Activa                                                          │
│                                                                               │
│ [Consulta de solo lectura para AGENTE]                                        │
│ [Editar datos] (solo visible para ADMINISTRADOR)                              │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Comportamiento:** vista de consulta para ambos perfiles; la acción de edición solo se presenta a ADMINISTRADOR. Si todavía no existe el registro, ADMINISTRADOR puede iniciar el alta desde esta vista; AGENTE solo ve el estado vacío. No se muestran unidades como módulo gestionable.

### S11 — Formulario de datos generales de organización

```text
┌───────────────────────────────────────────────────────────────────────────────┐
│ Organización / Editar datos                                                   │
├───────────────────────────────────────────────────────────────────────────────┤
│ Nombre *        [Organización Demo S.A.P.O.________________________]          │
│ Descripción     [_______________________________________________]             │
│                 [_______________________________________________]             │
│ Activa          [x]                                                           │
│                                                                               │
│ Aviso de validación o bloqueo de archivado aquí.                              │
│                                                                               │
│ [Cancelar]                                     [Guardar cambios]              │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Acceso:** ADMINISTRADOR. El mismo formulario se reutiliza en modo alta y edición: crea el registro si aún no existe y guarda cambios cuando ya existe. El nombre es obligatorio y único. La desactivación solo se permite cuando se cumplen las reglas de integridad; no hay borrado físico.

### S12 — Panel de avisos vinculados

```text
┌───────────────────────────────────────────────────────────────────────────────┐
│ Incidencias / Ficha #501 / Avisos                         [Volver a ficha]    │
├───────────────────────────────────────────────────────────────────────────────┤
│ Avisos de seguimiento asociados a la incidencia                               │
│                                                                               │
│ ID    Origen       Estado       Creación             Gestión                  │
│ 801   AUTOMATICO   PENDIENTE    15/12/2026 09:00      —                       │
│                                                                               │
│ Descripción: Aviso ficticio de seguimiento.                                   │
│                                                                               │
│ Vista de consulta. No permite enviar comunicaciones ni editar el aviso.       │
└───────────────────────────────────────────────────────────────────────────────┘
```

### S26 — Reporte de incidencias por periodo y estado

```text
┌────────────────────────────────────────────────────────────────────────────────┐
│Reportes / Incidencias por periodo y estado                                     │
│Desde *       [____/____/________]      Hasta * [____/____/________]            │
│Estado(s) *   [Seleccionar uno o varios estados                 v]              │
│                                   [Limpiar] [Generar reporte]                  │
│RESULTADOS                                                                      │
│ID     Título              Fecha       Tipo       Estado       Acción           │
│501    Incidencia A        10/12/26    ROBO       REGISTRADO   [Ver]            │
│502    Incidencia B        11/12/26    HURTO      PENDIENTE    [Ver]            │
│                                                                                │
│Resumen por estado:                                                             │
│REGISTRADO: 1                                                                   │
│PENDIENTE:  1                                                                   │
│TOTAL: 2 incidencias                                                            │
└────────────────────────────────────────────────────────────────────────────────┘
```

**Comportamiento:** fecha inicial ≤ fecha final; se selecciona al menos un estado válido del catálogo; el total y los subtotales usan los mismos filtros que las filas; el caso vacío presenta total cero.

### S27 — Reporte de actividad por tipo de incidente

```text
┌────────────────────────────────────────────────────────────────────────────────┐
│Reportes / Actividad por tipo                                                   │
│Desde *       [____/____/________]      Hasta * [____/____/________]            │
│Tipo(s)       [Seleccionar tipos                             v]                 │
│                                   [Limpiar] [Generar reporte]                  │
│ROBO — 2 incidencias                                                            │
│ID     Fecha       Título                   Estado       Acción                 │
│501    10/12/26    Incidencia ficticia A    REGISTRADO   [Ver S09]              │
│  Personas: Persona Ficticia Uno (TESTIGO), Persona Ficticia Dos (AFECTADO)     │
│  Seguimiento: AUTOMATICO · PENDIENTE · 15/12/26                                │
│                                                                                │
│HURTO — 1 incidencia                                                            │
│502    11/12/26    Incidencia ficticia B    PENDIENTE    [Ver S09]              │
│  Personas: Persona Ficticia Tres (DENUNCIANTE)                                 │
│  Seguimiento: Sin avisos                                                       │
│                                                                                │
│TOTAL GENERAL: 3 incidencias                                                    │
└────────────────────────────────────────────────────────────────────────────────┘
```

**Comportamiento:** el detalle muestra, sin multiplicar el recuento, las personas vinculadas y el seguimiento permitido de cada incidencia; la acción abre su ficha S09. Es un único reporte agrupado por tipo; no se añade un tercer informe.

### S28 — Estadística agregada del circuito

```text
┌────────────────────────────────────────────────────────────────────────────────┐
│Estadística / Incidencias agregadas                                             │
│Periodo desde * [____/____/________] hasta * [____/____/________]               │
│Agrupar por: [Tipo de incidente / Estado                 v] [Actualizar]        │
│RESULTADO AGREGADO                                                              │
│                                                                                │
│Grupo              Incidencias       Porcentaje                                 │
│ROBO                    4              57,1 %                                   │
│HURTO                   2              28,6 %                                   │
│DAÑOS                   1              14,3 %                                   │
│                                                                                │
│TOTAL                   7             100,0 %                                   │
│                                                                                │
│[Gráfico de barras con los mismos valores de la tabla]                          │
└────────────────────────────────────────────────────────────────────────────────┘
```

**Comportamiento:** el conteo y el porcentaje se calculan a partir de INCIDENTE según periodo y agrupación seleccionada (tipo o estado). El gráfico reutiliza los mismos conteos. Se muestran únicamente datos agregados, sin información personal.

## 5. Estados comunes que deben representarse en la revisión

Cada wireframe deberá contemplar, durante la revisión de T3, los estados de interacción que apliquen:

- **Inicial:** campos vacíos o contenido cargado.
- **Cargando:** consulta en curso, sin duplicar operaciones.
- **Correcto:** confirmación de alta/cambio/consulta.
- **Vacío:** no existen registros que mostrar para la consulta.
- **Validación:** campo obligatorio, formato o valor no admitido.
- **Permiso denegado:** el perfil no puede realizar la operación.
- **Error controlado:** fallo de comunicación o del servidor sin exponer detalles internos.

Estos son estados dentro de la misma vista, no pantallas adicionales para el cálculo del 50 %.

## 6. Revisión de coherencia

Los wireframes se han elaborado conforme a:
- [Inventario de pantallas](UI_SCREEN_INVENTORY.md): 14 de 28 vistas seleccionadas.
- [Flujos, roles, campos y validaciones](UI_FLOWS_AND_FIELDS.md): navegación, propuesta ADMINISTRADOR/AGENTE y reglas por vista.
- [Product Backlog](PRODUCT_BACKLOG.md) y [línea base](PROJECT_BASELINE.md): alcance del 20 % del producto.
- [Diseño de datos](DATABASE_DESIGN.md): campos, relaciones y catálogos del SQL canónico.

La definición mantiene las siguientes exclusiones: no incorpora consulta de antecedentes no justificada, CRUD completo de antecedentes, gestión de usuarios/perfiles, administración de unidades y catálogos, búsqueda avanzada ni consulta del histórico completo de auditoría.

---

**Estado a 18/12/2026:** se han documentado 14 wireframes de baja fidelidad para las 14 vistas seleccionadas. T5 ha contrastado su contenido con los flujos, el Product Backlog, la línea base y los campos del modelo de datos. La revisión visual corrigió la alineación de los 15 bloques (marco común y 14 vistas); la revisión de contenido ajustó S07, S09, S11 y las salidas de S26–S28 para reflejar los flujos y reglas definidos. Se verificó una anchura uniforme por bloque y se confirmó visualmente la corrección. Se mantienen como esquemas de baja fidelidad; no son interfaz gráfica implementada ni sustituyen las pruebas de interacción que se realizarán durante el desarrollo.
