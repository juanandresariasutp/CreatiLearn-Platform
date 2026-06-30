# Historias de usuario

## Información del documento

| Campo | Valor |
|---|---|
| Proyecto | Plataforma de cursos online |
| Documento | Historias de usuario |
| Versión | 1.0 |
| Estado | Planeación |
| Autor | Juan Andrés Arias Tascón |

---

## 1. Objetivo

Este documento define las principales necesidades de los usuarios de la plataforma mediante historias de usuario.

Cada historia sigue la estructura:

> Como **[tipo de usuario]**, quiero **[acción o necesidad]**, para **[beneficio esperado]**.

Estas historias servirán como guía para diseñar las interfaces, definir la base de datos, construir la API y organizar las tareas del desarrollo.

---

## 2. Roles del sistema

La plataforma contará inicialmente con tres roles principales:

### Administrador

Usuario encargado de gestionar la plataforma, supervisar usuarios, cursos, categorías y contenido.

### Instructor

Usuario autorizado para crear, organizar, publicar y administrar cursos.

### Estudiante

Usuario que puede inscribirse en cursos, consumir el contenido, guardar su progreso y obtener certificados.

---

## 3. Convenciones

### Prioridades

| Prioridad | Descripción |
|---|---|
| Alta | Necesaria para que el MVP funcione |
| Media | Importante, pero puede desarrollarse después de las funciones principales |
| Baja | Mejora futura o funcionalidad complementaria |

### Estados

| Estado | Descripción |
|---|---|
| Pendiente | La historia todavía no se ha iniciado |
| En progreso | La historia se encuentra en desarrollo |
| Completada | La historia fue implementada y validada |

---

# 4. Historias de usuario generales

## HU-GEN-001 — Navegar por la plataforma

**Como** visitante,  
**quiero** navegar por las páginas públicas de la plataforma,  
**para** conocer los cursos, instructores y beneficios antes de registrarme.

**Prioridad:** Alta  
**Estado:** Pendiente

### Criterios de aceptación

- El visitante puede acceder a la página de inicio.
- El visitante puede consultar el catálogo de cursos.
- El visitante puede ver el detalle de un curso.
- El visitante puede consultar el perfil público de un instructor.
- Las páginas públicas funcionan sin iniciar sesión.
- La navegación debe funcionar en computador, tablet y celular.

---

## HU-GEN-002 — Buscar cursos

**Como** visitante o estudiante,  
**quiero** buscar cursos por nombre o palabra clave,  
**para** encontrar rápidamente contenido de mi interés.

**Prioridad:** Alta  
**Estado:** Pendiente

### Criterios de aceptación

- Existe un campo de búsqueda visible en el catálogo.
- La búsqueda permite consultar cursos por título.
- La búsqueda puede consultar palabras de la descripción.
- Se muestra un mensaje cuando no existen resultados.
- Los resultados se actualizan correctamente.

---

## HU-GEN-003 — Filtrar cursos

**Como** visitante o estudiante,  
**quiero** filtrar los cursos,  
**para** encontrar opciones que se adapten a mis intereses.

**Prioridad:** Media  
**Estado:** Pendiente

### Criterios de aceptación

- Los cursos pueden filtrarse por categoría.
- Los cursos pueden filtrarse por nivel.
- Los cursos pueden ordenarse por fecha o popularidad.
- Los filtros activos pueden limpiarse.
- Los filtros funcionan junto con la búsqueda.

---

## HU-GEN-004 — Visualizar el detalle de un curso

**Como** visitante o estudiante,  
**quiero** consultar toda la información de un curso,  
**para** decidir si deseo inscribirme.

**Prioridad:** Alta  
**Estado:** Pendiente

### Criterios de aceptación

- Se muestra el título del curso.
- Se muestra la imagen de portada.
- Se muestra la descripción.
- Se muestran los objetivos de aprendizaje.
- Se muestra el nivel.
- Se muestra la duración estimada.
- Se muestra la categoría.
- Se muestra la información del instructor.
- Se muestran los módulos y lecciones.
- Las lecciones privadas no pueden reproducirse sin inscripción.
- Se muestra el promedio de valoraciones cuando existan.

---

# 5. Historias de autenticación

## HU-AUTH-001 — Registrar una cuenta

**Como** visitante,  
**quiero** crear una cuenta,  
**para** acceder a las funcionalidades de la plataforma.

**Prioridad:** Alta  
**Estado:** Pendiente

### Criterios de aceptación

- El formulario solicita nombre, correo y contraseña.
- El correo debe tener un formato válido.
- La contraseña debe cumplir las reglas mínimas de seguridad.
- No se permite registrar un correo que ya existe.
- Los mensajes de error son claros.
- Al completar el registro, la cuenta queda creada.
- El usuario inicia con el rol de estudiante.
- La contraseña nunca se almacena como texto plano.

---

## HU-AUTH-002 — Iniciar sesión

**Como** usuario registrado,  
**quiero** iniciar sesión con mi correo y contraseña,  
**para** acceder a mi cuenta.

**Prioridad:** Alta  
**Estado:** Pendiente

### Criterios de aceptación

- El usuario puede ingresar su correo y contraseña.
- El sistema valida las credenciales.
- Se muestra un error si las credenciales son incorrectas.
- El usuario es redirigido según su rol.
- La sesión permanece activa mientras sea válida.
- Las rutas privadas no son accesibles sin autenticación.

---

## HU-AUTH-003 — Cerrar sesión

**Como** usuario autenticado,  
**quiero** cerrar mi sesión,  
**para** proteger mi cuenta cuando termine de usar la plataforma.

**Prioridad:** Alta  
**Estado:** Pendiente

### Criterios de aceptación

- Existe una opción visible para cerrar sesión.
- La sesión del usuario se invalida.
- El usuario es redirigido a una página pública.
- Las rutas privadas dejan de estar disponibles.

---

## HU-AUTH-004 — Recuperar contraseña

**Como** usuario registrado,  
**quiero** recuperar el acceso a mi cuenta,  
**para** crear una nueva contraseña si olvidé la anterior.

**Prioridad:** Media  
**Estado:** Pendiente

### Criterios de aceptación

- El usuario puede solicitar la recuperación usando su correo.
- El sistema no revela si un correo está registrado o no.
- El enlace de recuperación tiene tiempo de expiración.
- El usuario puede establecer una nueva contraseña válida.
- El enlace no puede reutilizarse después del cambio.

---

# 6. Historias de perfil

## HU-PER-001 — Consultar mi perfil

**Como** usuario autenticado,  
**quiero** consultar la información de mi perfil,  
**para** revisar los datos asociados a mi cuenta.

**Prioridad:** Alta  
**Estado:** Pendiente

### Criterios de aceptación

- Se muestra el nombre.
- Se muestra el correo.
- Se muestra la foto de perfil cuando exista.
- Se muestra el rol del usuario.
- Se muestra la biografía cuando exista.

---

## HU-PER-002 — Editar mi perfil

**Como** usuario autenticado,  
**quiero** editar mi información personal,  
**para** mantener mi perfil actualizado.

**Prioridad:** Alta  
**Estado:** Pendiente

### Criterios de aceptación

- El usuario puede editar su nombre.
- El usuario puede editar su biografía.
- El usuario puede actualizar su foto.
- El correo no puede duplicar el de otra cuenta.
- Los cambios se guardan correctamente.
- Se muestra una confirmación al finalizar.

---

## HU-PER-003 — Cambiar mi contraseña

**Como** usuario autenticado,  
**quiero** cambiar mi contraseña,  
**para** mantener segura mi cuenta.

**Prioridad:** Media  
**Estado:** Pendiente

### Criterios de aceptación

- El usuario debe ingresar su contraseña actual.
- La nueva contraseña debe cumplir las reglas de seguridad.
- Se debe confirmar la nueva contraseña.
- Se muestra un error cuando la contraseña actual es incorrecta.
- El cambio invalida sesiones antiguas cuando sea necesario.

---

# 7. Historias del estudiante

## HU-EST-001 — Consultar mi panel

**Como** estudiante,  
**quiero** visualizar un panel con mis cursos y actividad,  
**para** continuar fácilmente con mi aprendizaje.

**Prioridad:** Alta  
**Estado:** Pendiente

### Criterios de aceptación

- Se muestran los cursos inscritos.
- Se muestra el porcentaje de progreso de cada curso.
- Se muestra la actividad reciente.
- Se muestra una opción para continuar aprendiendo.
- Se muestran los cursos completados.
- Se muestran los certificados disponibles.

---

## HU-EST-002 — Inscribirme en un curso

**Como** estudiante,  
**quiero** inscribirme en un curso,  
**para** acceder a sus lecciones y recursos.

**Prioridad:** Alta  
**Estado:** Pendiente

### Criterios de aceptación

- El estudiante puede inscribirse desde el detalle del curso.
- El sistema evita inscripciones duplicadas.
- El curso aparece en el panel del estudiante.
- El estudiante obtiene acceso al contenido del curso.
- Se registra la fecha de inscripción.

> En el MVP, la inscripción podrá realizarse sin una pasarela de pago real. Los pagos serán implementados en una fase posterior.

---

## HU-EST-003 — Visualizar una lección

**Como** estudiante inscrito,  
**quiero** acceder a las lecciones de un curso,  
**para** consumir el contenido educativo.

**Prioridad:** Alta  
**Estado:** Pendiente

### Criterios de aceptación

- Solo los estudiantes inscritos pueden acceder al contenido privado.
- La lección muestra su título.
- La lección muestra el video o contenido principal.
- La lección muestra su descripción.
- La lección muestra los recursos disponibles.
- El estudiante puede navegar entre la lección anterior y la siguiente.

---

## HU-EST-004 — Continuar desde la última lección

**Como** estudiante,  
**quiero** continuar un curso desde donde lo dejé,  
**para** no tener que buscar manualmente mi última lección.

**Prioridad:** Alta  
**Estado:** Pendiente

### Criterios de aceptación

- El sistema identifica la última lección visitada.
- El panel muestra una acción para continuar el curso.
- Al seleccionar continuar, se abre la lección correspondiente.
- El progreso se mantiene entre sesiones.

---

## HU-EST-005 — Marcar una lección como completada

**Como** estudiante,  
**quiero** marcar una lección como completada,  
**para** llevar el control de mi avance.

**Prioridad:** Alta  
**Estado:** Pendiente

### Criterios de aceptación

- El estudiante puede marcar una lección como completada.
- El estudiante puede desmarcarla si fue un error.
- El progreso del curso se recalcula.
- La lección completada se diferencia visualmente.
- El estado se conserva al volver a iniciar sesión.

---

## HU-EST-006 — Consultar el progreso de un curso

**Como** estudiante,  
**quiero** visualizar mi porcentaje de progreso,  
**para** saber cuánto contenido he completado.

**Prioridad:** Alta  
**Estado:** Pendiente

### Criterios de aceptación

- El progreso se calcula con base en las lecciones completadas.
- El porcentaje se muestra en el panel.
- El porcentaje se muestra dentro del reproductor del curso.
- El progreso nunca puede ser menor que 0 % ni mayor que 100 %.

---

## HU-EST-007 — Descargar recursos

**Como** estudiante inscrito,  
**quiero** descargar los recursos de una lección,  
**para** complementar mi aprendizaje.

**Prioridad:** Media  
**Estado:** Pendiente

### Criterios de aceptación

- Se muestra el nombre del recurso.
- Se muestra el tipo de archivo.
- El estudiante puede descargarlo.
- Los recursos privados no son accesibles para usuarios no inscritos.
- Los enlaces de descarga funcionan correctamente.

---

## HU-EST-008 — Escribir notas personales

**Como** estudiante,  
**quiero** guardar notas dentro de una lección,  
**para** recordar ideas importantes del contenido.

**Prioridad:** Media  
**Estado:** Pendiente

### Criterios de aceptación

- El estudiante puede crear notas.
- El estudiante puede editar sus notas.
- El estudiante puede eliminar sus notas.
- Las notas son privadas.
- Las notas permanecen asociadas a la lección.

---

## HU-EST-009 — Comentar una lección

**Como** estudiante inscrito,  
**quiero** publicar una pregunta o comentario en una lección,  
**para** interactuar con el instructor.

**Prioridad:** Media  
**Estado:** Pendiente

### Criterios de aceptación

- El estudiante puede publicar un comentario.
- El comentario muestra autor y fecha.
- El estudiante puede eliminar sus propios comentarios.
- No se permiten comentarios vacíos.
- El instructor puede responder.

---

## HU-EST-010 — Valorar un curso

**Como** estudiante,  
**quiero** valorar un curso que he realizado,  
**para** compartir mi experiencia con otros usuarios.

**Prioridad:** Media  
**Estado:** Pendiente

### Criterios de aceptación

- Solo los estudiantes inscritos pueden valorar el curso.
- La valoración utiliza una escala de 1 a 5.
- El estudiante puede escribir una reseña.
- El estudiante puede editar su valoración.
- Solo se permite una valoración por estudiante y curso.
- El promedio del curso se actualiza correctamente.

---

## HU-EST-011 — Completar un curso

**Como** estudiante,  
**quiero** completar todas las lecciones de un curso,  
**para** finalizar formalmente mi proceso de aprendizaje.

**Prioridad:** Alta  
**Estado:** Pendiente

### Criterios de aceptación

- El curso se considera completado al alcanzar el 100 %.
- Se registra la fecha de finalización.
- El curso aparece en la sección de completados.
- El sistema habilita el certificado cuando corresponda.

---

## HU-EST-012 — Descargar un certificado

**Como** estudiante que completó un curso,  
**quiero** descargar un certificado,  
**para** demostrar que finalicé la formación.

**Prioridad:** Alta  
**Estado:** Pendiente

### Criterios de aceptación

- Solo se genera cuando el curso está completado.
- El certificado contiene el nombre del estudiante.
- El certificado contiene el nombre del curso.
- El certificado contiene la fecha de finalización.
- El certificado contiene un código único.
- El certificado puede descargarse en PDF.
- El certificado puede validarse mediante su código.

---

# 8. Historias del instructor

## HU-INS-001 — Consultar mi panel de instructor

**Como** instructor,  
**quiero** visualizar un panel con información de mis cursos,  
**para** administrar mi contenido y revisar su desempeño.

**Prioridad:** Alta  
**Estado:** Pendiente

### Criterios de aceptación

- Se muestra la cantidad de cursos creados.
- Se muestra la cantidad de cursos publicados.
- Se muestra la cantidad de estudiantes inscritos.
- Se muestran los cursos más recientes.
- Se muestran datos básicos de progreso de los estudiantes.
- Solo se muestran datos pertenecientes al instructor.

---

## HU-INS-002 — Crear un curso

**Como** instructor,  
**quiero** crear un nuevo curso,  
**para** publicar contenido educativo en la plataforma.

**Prioridad:** Alta  
**Estado:** Pendiente

### Criterios de aceptación

- El instructor puede ingresar el título.
- El instructor puede ingresar una descripción.
- El instructor puede seleccionar una categoría.
- El instructor puede seleccionar el nivel.
- El instructor puede definir la duración estimada.
- El instructor puede cargar una imagen de portada.
- El curso se crea inicialmente como borrador.
- Los campos obligatorios son validados.

---

## HU-INS-003 — Editar un curso

**Como** instructor,  
**quiero** editar la información de uno de mis cursos,  
**para** mantenerla actualizada.

**Prioridad:** Alta  
**Estado:** Pendiente

### Criterios de aceptación

- El instructor solo puede editar sus propios cursos.
- Puede modificar los datos principales.
- Los cambios se guardan correctamente.
- Se muestra una confirmación.
- La validación se aplica igual que durante la creación.

---

## HU-INS-004 — Eliminar un curso

**Como** instructor,  
**quiero** eliminar un curso que ya no necesito,  
**para** mantener organizado mi contenido.

**Prioridad:** Media  
**Estado:** Pendiente

### Criterios de aceptación

- El instructor solo puede eliminar sus propios cursos.
- El sistema solicita confirmación.
- No se elimina accidentalmente con un solo clic.
- Se define si la eliminación será lógica o permanente.
- Los cursos con estudiantes inscritos deben tener restricciones.

---

## HU-INS-005 — Crear módulos

**Como** instructor,  
**quiero** dividir un curso en módulos,  
**para** organizar el contenido por temas.

**Prioridad:** Alta  
**Estado:** Pendiente

### Criterios de aceptación

- El instructor puede crear un módulo.
- El módulo tiene título.
- El módulo puede tener descripción.
- El módulo queda asociado a un curso.
- El instructor puede crear varios módulos.

---

## HU-INS-006 — Editar módulos

**Como** instructor,  
**quiero** editar los módulos de un curso,  
**para** corregir o actualizar su organización.

**Prioridad:** Alta  
**Estado:** Pendiente

### Criterios de aceptación

- El instructor puede cambiar el título.
- El instructor puede cambiar la descripción.
- Solo puede editar módulos de sus propios cursos.
- Los cambios se reflejan inmediatamente.

---

## HU-INS-007 — Ordenar módulos

**Como** instructor,  
**quiero** modificar el orden de los módulos,  
**para** definir correctamente la secuencia del curso.

**Prioridad:** Alta  
**Estado:** Pendiente

### Criterios de aceptación

- El instructor puede cambiar la posición de los módulos.
- El nuevo orden se guarda.
- El estudiante visualiza los módulos en el orden definido.
- No se duplican posiciones.

---

## HU-INS-008 — Crear lecciones

**Como** instructor,  
**quiero** agregar lecciones dentro de un módulo,  
**para** construir el contenido del curso.

**Prioridad:** Alta  
**Estado:** Pendiente

### Criterios de aceptación

- La lección debe pertenecer a un módulo.
- La lección tiene título.
- La lección puede tener descripción.
- La lección puede incluir un video.
- La lección puede incluir recursos.
- La lección puede incluir duración estimada.
- La lección se crea correctamente.

---

## HU-INS-009 — Editar lecciones

**Como** instructor,  
**quiero** editar una lección,  
**para** corregir o actualizar su contenido.

**Prioridad:** Alta  
**Estado:** Pendiente

### Criterios de aceptación

- El instructor solo puede editar lecciones de sus cursos.
- Puede modificar título, descripción y duración.
- Puede reemplazar el video.
- Puede agregar o eliminar recursos.
- Los cambios se guardan correctamente.

---

## HU-INS-010 — Ordenar lecciones

**Como** instructor,  
**quiero** cambiar el orden de las lecciones,  
**para** definir la secuencia de aprendizaje.

**Prioridad:** Alta  
**Estado:** Pendiente

### Criterios de aceptación

- Las lecciones pueden ordenarse dentro de su módulo.
- El orden se guarda correctamente.
- El estudiante visualiza el nuevo orden.
- No se duplican posiciones.

---

## HU-INS-011 — Eliminar módulos o lecciones

**Como** instructor,  
**quiero** eliminar contenido que ya no necesito,  
**para** mantener actualizado mi curso.

**Prioridad:** Media  
**Estado:** Pendiente

### Criterios de aceptación

- Se solicita confirmación antes de eliminar.
- Solo el propietario del curso puede realizar la acción.
- El sistema informa cuando existen datos relacionados.
- La eliminación no debe dejar relaciones inválidas.
- El contenido desaparece de la vista del estudiante.

---

## HU-INS-012 — Publicar un curso

**Como** instructor,  
**quiero** publicar un curso terminado,  
**para** que esté disponible para los estudiantes.

**Prioridad:** Alta  
**Estado:** Pendiente

### Criterios de aceptación

- El curso debe cumplir los campos obligatorios.
- Debe tener al menos un módulo.
- Debe tener al menos una lección.
- El instructor puede cambiar el estado de borrador a publicado.
- Un curso publicado aparece en el catálogo.
- Se muestra un error si falta información necesaria.

---

## HU-INS-013 — Despublicar un curso

**Como** instructor,  
**quiero** retirar temporalmente un curso del catálogo,  
**para** realizar cambios sin eliminarlo.

**Prioridad:** Media  
**Estado:** Pendiente

### Criterios de aceptación

- El curso deja de aparecer en el catálogo público.
- Los datos del curso no se eliminan.
- Los estudiantes previamente inscritos conservan el acceso, salvo decisión administrativa.
- El instructor puede volver a publicarlo.

---

## HU-INS-014 — Consultar estudiantes inscritos

**Como** instructor,  
**quiero** consultar los estudiantes de mis cursos,  
**para** conocer quiénes están consumiendo el contenido.

**Prioridad:** Media  
**Estado:** Pendiente

### Criterios de aceptación

- Se muestra el nombre del estudiante.
- Se muestra el curso.
- Se muestra la fecha de inscripción.
- Se muestra el porcentaje de progreso.
- El instructor solo puede consultar estudiantes de sus cursos.

---

## HU-INS-015 — Responder comentarios

**Como** instructor,  
**quiero** responder preguntas de los estudiantes,  
**para** acompañar su proceso de aprendizaje.

**Prioridad:** Media  
**Estado:** Pendiente

### Criterios de aceptación

- El instructor puede responder comentarios de sus cursos.
- La respuesta queda asociada al comentario original.
- Se muestra el nombre del instructor.
- El instructor puede eliminar sus propias respuestas.
- El estudiante puede visualizar la respuesta.

---

## HU-INS-016 — Consultar estadísticas básicas

**Como** instructor,  
**quiero** consultar estadísticas de mis cursos,  
**para** conocer su desempeño.

**Prioridad:** Media  
**Estado:** Pendiente

### Criterios de aceptación

- Se muestra la cantidad de estudiantes inscritos.
- Se muestra el promedio de valoración.
- Se muestra la cantidad de estudiantes que completaron el curso.
- Se muestra el progreso promedio.
- Solo se muestran datos del instructor autenticado.

---

# 9. Historias del administrador

## HU-ADM-001 — Consultar el panel administrativo

**Como** administrador,  
**quiero** visualizar un resumen general de la plataforma,  
**para** supervisar su actividad.

**Prioridad:** Alta  
**Estado:** Pendiente

### Criterios de aceptación

- Se muestra la cantidad total de usuarios.
- Se muestra la cantidad de estudiantes.
- Se muestra la cantidad de instructores.
- Se muestra la cantidad de cursos.
- Se muestra la cantidad de cursos publicados.
- Se muestran datos básicos de actividad reciente.

---

## HU-ADM-002 — Gestionar usuarios

**Como** administrador,  
**quiero** consultar y gestionar usuarios,  
**para** mantener el control de la plataforma.

**Prioridad:** Alta  
**Estado:** Pendiente

### Criterios de aceptación

- Se muestra una lista de usuarios.
- Se puede buscar por nombre o correo.
- Se puede filtrar por rol.
- Se puede consultar el estado de la cuenta.
- El administrador puede activar o desactivar cuentas.
- Las acciones requieren confirmación cuando sean sensibles.

---

## HU-ADM-003 — Asignar el rol de instructor

**Como** administrador,  
**quiero** asignar el rol de instructor a un usuario,  
**para** permitirle crear y administrar cursos.

**Prioridad:** Alta  
**Estado:** Pendiente

### Criterios de aceptación

- El administrador puede seleccionar un usuario.
- Puede cambiar su rol a instructor.
- El usuario obtiene acceso al panel de instructor.
- El cambio queda registrado.
- Solo un administrador puede realizar esta acción.

---

## HU-ADM-004 — Gestionar categorías

**Como** administrador,  
**quiero** crear, editar y desactivar categorías,  
**para** organizar correctamente los cursos.

**Prioridad:** Alta  
**Estado:** Pendiente

### Criterios de aceptación

- Se puede crear una categoría.
- La categoría tiene nombre.
- Puede tener descripción e imagen.
- No se permiten nombres duplicados.
- Se puede editar una categoría.
- Se puede desactivar sin eliminar cursos existentes.

---

## HU-ADM-005 — Supervisar cursos

**Como** administrador,  
**quiero** consultar todos los cursos,  
**para** revisar el contenido publicado en la plataforma.

**Prioridad:** Alta  
**Estado:** Pendiente

### Criterios de aceptación

- Se muestra una lista de cursos.
- Se puede buscar por título.
- Se puede filtrar por estado.
- Se puede filtrar por instructor.
- Se puede consultar el detalle.
- Se puede desactivar un curso cuando sea necesario.

---

## HU-ADM-006 — Moderar comentarios y valoraciones

**Como** administrador,  
**quiero** moderar contenido publicado por los usuarios,  
**para** mantener una comunidad adecuada.

**Prioridad:** Baja  
**Estado:** Pendiente

### Criterios de aceptación

- El administrador puede consultar comentarios reportados.
- Puede ocultar contenido inapropiado.
- Puede eliminar contenido cuando corresponda.
- La acción queda registrada.
- El contenido eliminado deja de aparecer públicamente.

---

## HU-ADM-007 — Consultar estadísticas generales

**Como** administrador,  
**quiero** revisar estadísticas de la plataforma,  
**para** comprender su crecimiento y actividad.

**Prioridad:** Media  
**Estado:** Pendiente

### Criterios de aceptación

- Se muestran usuarios registrados.
- Se muestran cursos publicados.
- Se muestran inscripciones.
- Se muestran cursos completados.
- Se muestran categorías con más cursos.
- Los datos corresponden a información real del sistema.

---

# 10. Historias del sistema

## HU-SYS-001 — Proteger las rutas privadas

**Como** propietario de la plataforma,  
**quiero** proteger las rutas según el rol del usuario,  
**para** evitar accesos no autorizados.

**Prioridad:** Alta  
**Estado:** Pendiente

### Criterios de aceptación

- Un visitante no puede acceder a paneles privados.
- Un estudiante no puede acceder al panel administrativo.
- Un estudiante no puede crear cursos.
- Un instructor no puede administrar usuarios.
- El servidor valida permisos, no solo la interfaz.
- Los accesos inválidos reciben una respuesta adecuada.

---

## HU-SYS-002 — Validar la información enviada

**Como** propietario de la plataforma,  
**quiero** validar los datos recibidos,  
**para** evitar errores e información inválida.

**Prioridad:** Alta  
**Estado:** Pendiente

### Criterios de aceptación

- Los formularios validan los campos en el frontend.
- La API vuelve a validar la información.
- Los errores se muestran de forma comprensible.
- Los campos obligatorios no aceptan valores vacíos.
- Los datos cumplen los tipos definidos.

---

## HU-SYS-003 — Gestionar archivos de forma segura

**Como** propietario de la plataforma,  
**quiero** controlar la carga de imágenes, videos y documentos,  
**para** proteger el sistema y administrar el almacenamiento.

**Prioridad:** Alta  
**Estado:** Pendiente

### Criterios de aceptación

- Se validan los tipos de archivo permitidos.
- Se valida el tamaño máximo.
- Los archivos tienen nombres o identificadores seguros.
- Los recursos privados requieren autorización.
- Los errores de carga se informan al usuario.
- Las URLs almacenadas son válidas.

---

## HU-SYS-004 — Mantener trazabilidad de fechas

**Como** propietario de la plataforma,  
**quiero** registrar las fechas principales de cada entidad,  
**para** conocer cuándo fue creada o modificada.

**Prioridad:** Media  
**Estado:** Pendiente

### Criterios de aceptación

- Los usuarios registran fecha de creación.
- Los cursos registran fecha de creación y actualización.
- Las inscripciones registran su fecha.
- Los progresos registran su última actualización.
- Los certificados registran su fecha de emisión.

---

# 11. Historias fuera del MVP

Las siguientes historias no deberán implementarse durante la primera versión, salvo que se modifique formalmente el alcance.

## HU-FUT-001 — Comprar cursos con una pasarela de pago

**Como** estudiante,  
**quiero** pagar un curso en línea,  
**para** obtener acceso después de completar la compra.

**Prioridad:** Futura

---

## HU-FUT-002 — Crear cupones de descuento

**Como** instructor,  
**quiero** crear cupones,  
**para** ofrecer promociones a mis estudiantes.

**Prioridad:** Futura

---

## HU-FUT-003 — Recibir notificaciones

**Como** usuario,  
**quiero** recibir notificaciones,  
**para** conocer respuestas, nuevos cursos y cambios importantes.

**Prioridad:** Futura

---

## HU-FUT-004 — Presentar evaluaciones

**Como** estudiante,  
**quiero** responder cuestionarios,  
**para** comprobar mis conocimientos.

**Prioridad:** Futura

---

## HU-FUT-005 — Generar contenido con inteligencia artificial

**Como** instructor,  
**quiero** utilizar inteligencia artificial para generar resúmenes o cuestionarios,  
**para** acelerar la creación de contenido.

**Prioridad:** Futura

---

## HU-FUT-006 — Crear academias personalizadas

**Como** creador de contenido,  
**quiero** tener una academia con mi propia marca,  
**para** vender cursos bajo mi identidad visual.

**Prioridad:** Futura

---

## HU-FUT-007 — Participar en una comunidad

**Como** estudiante,  
**quiero** participar en foros y grupos,  
**para** interactuar con otros estudiantes.

**Prioridad:** Futura

---

# 12. Resumen del MVP

El MVP deberá permitir completar el siguiente flujo principal:

1. Un visitante entra a la plataforma.
2. Consulta el catálogo.
3. Revisa el detalle de un curso.
4. Crea una cuenta.
5. Inicia sesión como estudiante.
6. Se inscribe en un curso.
7. Accede a sus módulos y lecciones.
8. Marca lecciones como completadas.
9. Consulta su progreso.
10. Completa el curso.
11. Descarga su certificado.

También deberá permitir este flujo para instructores:

1. Un administrador asigna el rol de instructor.
2. El instructor accede a su panel.
3. Crea un curso.
4. Crea módulos.
5. Crea lecciones.
6. Agrega videos y recursos.
7. Ordena el contenido.
8. Publica el curso.
9. Consulta estudiantes y estadísticas básicas.
10. Responde comentarios.

---

# 13. Definición de terminado

Una historia de usuario podrá marcarse como completada cuando:

- Cumpla todos sus criterios de aceptación.
- Funcione correctamente en frontend y backend.
- Tenga validaciones adecuadas.
- Respete los permisos por rol.
- Funcione de manera responsive cuando incluya interfaz.
- No genere errores de TypeScript.
- No genere errores de ESLint.
- Haya sido probada manualmente.
- Incluya pruebas automatizadas cuando corresponda.
- Su documentación haya sido actualizada.
- Haya sido revisada antes de realizar el commit final.