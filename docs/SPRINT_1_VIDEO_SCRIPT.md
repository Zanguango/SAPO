# Guion del vídeo de cierre — Sprint 1

**Proyecto:** S.A.P.O. — Sistema Avanzado Policial Operativo  
**Duración objetivo:** 4 minutos y 50 segundos (máximo permitido: 5 minutos)  
**Estado del vídeo:** grabado y publicado; enlace incorporado al informe de cierre.  
**Repositorio:** https://github.com/Zanguango/SAPO  
**Tablero:** https://github.com/users/Zanguango/projects/1

## Preparación antes de grabar

1. Cerrar cualquier archivo `.env`, gestor de contraseñas o ventana que pueda mostrar credenciales. No mostrar contraseñas, tokens, nombres de usuario sensibles ni valores privados.
2. Tener abiertas las pestañas del repositorio, el tablero GitHub Projects y pgAdmin conectado a la base activa `sapo_db`.
3. Preparar las páginas del repositorio: README, arquitectura, diseño de datos, entorno, checklist de seguridad y registro del Sprint 1.
4. En pgAdmin mostrar únicamente consultas de recuentos estructurales y de catálogos. No abrir filas de personas o incidencias ni mostrar datos reales.
5. Tener preparada la carpeta `SAPO_BACKUPS` para mostrar el archivo `sapo_db_post_migracion_20261128.backup` (168 KB).
6. Antes de grabar se alinearon los campos Prioridad/Alcance con el Product Backlog y se retiró Sprint 1 de #51 y #54–56. #51 quedó propuesta para Sprint 2; #54–56, sin iteración. La creación formal de Sprint 2 y la asignación de #2/#51 quedaron condicionadas a la aprobación del profesor.
7. Grabar pantalla completa o ventana del navegador con el cursor visible. Usar zoom suficiente para que los nombres de archivos y tablas se lean.

## Guion cronometrado

### 0:00–0:25 — Presentación y objetivo

**Pantalla:** portada del README del repositorio `Zanguango/SAPO`.

**Locución:**

«Se presenta el cierre de la primera iteración del proyecto S.A.P.O., desarrollado para la asignatura Proyecto de Ingeniería de Software, 47GIIN. El objetivo del Sprint 1 fue preparar los cimientos documentales y técnicos del prototipo: estructura del repositorio, arquitectura, modelo de persistencia, entorno y criterios de seguridad. Esta iteración no contemplaba todavía una aplicación funcional ni la implementación del backend.»

### 0:25–1:05 — Repositorio y arquitectura

**Acción en pantalla:** recorrer la estructura del repositorio y abrir `docs/ARCHITECTURE.md` y `docs/PROJECT_STRUCTURE.md`. Señalar carpetas `backend`, `frontend`, `database`, `docs` y `tests`.

**Locución:**

«El repositorio dispone de una estructura inicial para separar documentación, backend, frontend, persistencia y pruebas. La arquitectura define una solución cliente-servidor por capas: interfaz web, API REST, middleware de autenticación y autorización, controladores, servicios, repositorios y PostgreSQL. La separación está documentada, pero las capas funcionales todavía no están implementadas. La estructura sirve como base para las siguientes iteraciones.»

### 1:05–1:55 — Modelo de datos y dependencias

**Acción en pantalla:** abrir `docs/DATABASE_DESIGN.md` y mostrar la relación Persona–Incidente, los catálogos y la tabla `VINCULACION_PERSONA_INCIDENTE`. Mostrar el inventario de 24 tablas del esquema.

**Locución:**

«El modelo de persistencia se documenta en un único documento de referencia. El esquema canónico contiene 24 tablas y modela personas, incidencias, vinculaciones, organización, catálogos, usuarios y perfiles, auditoría y procesos auxiliares. La relación entre personas e incidencias es de muchos a muchos y permite registrar el tipo de vinculación de cada persona. También se identificaron las dependencias de datos previos: para registrar incidencias deben existir organización, tipo y estado; para vincular personas deben existir ambos registros. La carga reproducible de organización y tipos sigue pendiente y se abordará en la siguiente iteración.»

### 1:55–2:40 — Entorno y comprobación de PostgreSQL

**Acción en pantalla:** abrir `docs/ENVIRONMENT.md`; después, en pgAdmin, mostrar que la conexión superior corresponde a `sapo_db` y ejecutar o mostrar la consulta estructural ya validada. Mantener el panel de resultados visible.

**Locución:**

«El entorno utiliza PostgreSQL 18.7 y pgAdmin 4 versión 9.19. Tras el ensayo de migración incremental en una copia restaurada, esa copia quedó activada como base de desarrollo `sapo_db`; la instancia histórica se conserva con el nombre `sapo_db_original_20261128` y con las conexiones deshabilitadas. La comprobación posterior confirmó 24 tablas, 187 columnas, 31 claves foráneas, 71 índices, 50 restricciones CHECK, 48 triggers y 37 funciones propias. Los catálogos comprobados contienen una organización, siete tipos de incidente, tres perfiles, cuatro estados y cinco transiciones. Esta verificación no equivale a una comparación de todas las filas de negocio.»

### 2:40–3:15 — Seguridad, privacidad y estado real de implementación

**Acción en pantalla:** abrir `docs/SECURITY_CHECKLIST.md` y señalar las casillas de criterios documentados frente a las que requieren implementación. Evitar abrir `.env`.

**Locución:**

«La checklist fija el uso exclusivo de datos ficticios, la prohibición de conectar con sistemas institucionales reales, la protección de credenciales y la necesidad de comprobar autenticación y permisos en el backend. Las medidas que requieren código permanecen pendientes. También se identificó que Node.js, npm, Git y el cliente psql no estaban disponibles como comandos en CMD en la comprobación del 26 de noviembre; su instalación o configuración de rutas es una dependencia para el siguiente sprint.»

### 3:15–3:45 — Trabajo técnico complementario y backup

**Acción en pantalla:** abrir el informe `docs/MIGRACION_CONTROLADA_SAPO_DB.md`; luego mostrar en el Explorador el archivo `sapo_db_post_migracion_20261128.backup` y su tamaño 168 KB. No mostrar el resto de rutas privadas del equipo.

**Locución:**

«Como actividad técnica complementaria, separada del Sprint Backlog aprobado, se completó el diagnóstico y el ensayo de migración incremental sobre una restauración aislada. La batería de pruebas terminó correctamente y la copia migrada quedó activada como base de desarrollo. Se conserva además una copia de seguridad posterior a la migración y a las pruebas, de 168 kilobytes. La restauración de prueba exigida como verificación específica sigue pendiente; por eso no se presenta el backup por sí solo como cumplimiento de esa actividad.»

### 3:45–4:20 — Historias cerradas y asuntos pendientes

**Acción en pantalla:** abrir GitHub Projects con las cuatro historias Sprint1 filtradas; mostrar SAPO-001, SAPO-003, SAPO-028 y SAPO-030 en estado Finalizado/Done. Después mostrar #52, #53 y #51 como abiertas.

**Locución:**

«Las cuatro historias comprometidas en la planificación aprobada están cerradas: SAPO-001, SAPO-003, SAPO-028 y SAPO-030, con una estimación conjunta de 14 horas. Las tareas técnicas #54, #55 y #56 se han registrado aparte, fuera del Sprint Backlog aprobado. Permanecen abiertos el análisis formal de normalización 1FN, 2FN y 3FN, el modelado de interfaces del 50 por ciento del producto y la preparación reproducible de catálogos. No se han implementado todavía CRUD, login ni frontend, porque no formaban parte del Sprint 1.»

### 4:20–4:50 — Sprint 2 y cierre

**Acción en pantalla:** abrir `docs/SPRINT_2_PLAN.md` y mostrar periodo, objetivo y Sprint Backlog. Si la aprobación del profesor está pendiente, mantener la indicación «propuesta para aprobación».

**Locución:**

«La propuesta de Sprint 2 plantea el periodo del 1 al 14 de diciembre, con 14 horas estimadas. Se centra en conectar el backend Node.js/Express con PostgreSQL y en preparar una carga idempotente de los catálogos, probada sobre una base aislada. La propuesta queda pendiente de aprobación del profesor. Con ello concluye el Sprint 1, dejando documentados sus resultados, las limitaciones y el siguiente paso del proyecto. Muchas gracias.»

## Comprobación final del vídeo

- [ ] Duración final inferior o igual a 5:00.
- [ ] Audio inteligible y locución acompasada con las pantallas.
- [ ] Se muestran las cuatro historias cerradas y el contenido del repositorio.
- [ ] Se distinguen las tareas completadas de las que siguen pendientes.
- [ ] No aparecen datos personales reales, credenciales, tokens ni secretos.
- [ ] No se afirma que exista una aplicación funcional, CRUD, login o conexión backend operativa.
- [ ] Se denomina Sprint 2 «propuesta» si aún no hay aprobación del profesor.
- [x] El vídeo se ha publicado y el enlace se ha incorporado al informe PDF: https://youtu.be/2A_PbxtvO3E

## Enlace de publicación

**URL del vídeo publicado:** https://youtu.be/2A_PbxtvO3E

El enlace ha sido facilitado por el responsable y su publicación ha sido comprobada por este.