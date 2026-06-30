

````
# Modelo de base de datos

## Información del documento

| Campo | Valor |
|---|---|
| Proyecto | Plataforma de cursos online |
| Documento | Modelo de base de datos |
| Versión | 1.0 |
| Estado | Planeación |
| Autor | Juan Andrés Arias Tascón |
| Base de datos propuesta | PostgreSQL |

---

# 1. Objetivo

Este documento define el modelo inicial de datos para la plataforma de cursos online.

El modelo deberá soportar las funcionalidades principales del MVP:

- Registro e inicio de sesión.
- Gestión de usuarios y roles.
- Creación y publicación de cursos.
- Organización de cursos en módulos y lecciones.
- Inscripción de estudiantes.
- Seguimiento del progreso.
- Comentarios y respuestas.
- Valoraciones.
- Notas personales.
- Recursos descargables.
- Generación y validación de certificados.
- Administración de categorías.

El modelo está pensado para comenzar con un MVP, pero deberá permitir agregar en el futuro pagos, cupones, evaluaciones, academias personalizadas, notificaciones e inteligencia artificial.

---

# 2. Decisiones generales

## 2.1 Base de datos

Se utilizará PostgreSQL como base de datos relacional.

Se elige PostgreSQL porque ofrece:

- Buen manejo de relaciones.
- Integridad referencial.
- Restricciones y validaciones.
- Escalabilidad.
- Compatibilidad con ORM modernos.
- Buen soporte para consultas complejas.
- Tipos de datos avanzados.

---

## 2.2 Identificadores

Todas las tablas principales utilizarán identificadores UUID.

Ejemplo:

```txt
id: UUID
````

Los UUID ayudan a evitar identificadores consecutivos predecibles y facilitan la integración entre distintos servicios.

---

## **2.3 Fechas**

Las tablas principales deberán incluir:

```
created_at
updated_at
```

Cuando sea necesario también se podrán utilizar:

```
deleted_at
published_at
completed_at
last_accessed_at
```

Las fechas deberán almacenarse en UTC.

---

## **2.4 Eliminación lógica**

Las entidades importantes no deberán eliminarse físicamente de inmediato.

Se recomienda utilizar eliminación lógica mediante:

```
deleted_at
```

Esto será especialmente importante para:

* Usuarios.  
* Cursos.  
* Módulos.  
* Lecciones.  
* Comentarios.  
* Categorías.

Un registro con `deleted_at` diferente de `null` se considerará eliminado.

---

## **2.5 Convenciones de nombres**

Se utilizará:

* `snake_case` para tablas y columnas.  
* Nombres de tablas en plural.  
* Claves primarias llamadas `id`.  
* Claves foráneas terminadas en `_id`.  
* Fechas terminadas en `_at`.

Ejemplos:

```
users
course_modules
lesson_progress
student_notes
created_at
course_id
```

---

# **3\. Enumeraciones**

## **3.1 Rol del usuario**

```
USER_ROLE
- ADMIN
- INSTRUCTOR
- STUDENT
```

Un usuario nuevo se registrará inicialmente con el rol:

```
STUDENT
```

El rol de instructor deberá ser asignado por un administrador.

---

## **3.2 Estado del usuario**

```
USER_STATUS
- ACTIVE
- INACTIVE
- SUSPENDED
```

---

## **3.3 Estado del curso**

```
COURSE_STATUS
- DRAFT
- PUBLISHED
- UNPUBLISHED
- ARCHIVED
```

---

## **3.4 Nivel del curso**

```
COURSE_LEVEL
- BEGINNER
- INTERMEDIATE
- ADVANCED
- ALL_LEVELS
```

---

## **3.5 Tipo de lección**

```
LESSON_TYPE
- VIDEO
- TEXT
- MIXED
```

---

## **3.6 Tipo de recurso**

```
RESOURCE_TYPE
- PDF
- IMAGE
- DOCUMENT
- SPREADSHEET
- PRESENTATION
- COMPRESSED_FILE
- LINK
- OTHER
```

---

## **3.7 Estado de inscripción**

```
ENROLLMENT_STATUS
- ACTIVE
- COMPLETED
- CANCELLED
```

---

# **4\. Entidades principales**

El MVP contará con las siguientes entidades:

1. `users`  
2. `user_sessions`  
3. `password_reset_tokens`  
4. `categories`  
5. `courses`  
6. `course_modules`  
7. `lessons`  
8. `lesson_resources`  
9. `enrollments`  
10. `lesson_progress`  
11. `student_notes`  
12. `lesson_comments`  
13. `course_reviews`  
14. `certificates`

---

# **5\. Tabla users**

Almacena la información principal de los usuarios.

## **Estructura**

| Campo | Tipo | Requerido | Descripción |
| ----- | ----- | ----- | ----- |
| `id` | UUID | Sí | Identificador único |
| `name` | VARCHAR(120) | Sí | Nombre completo |
| `email` | VARCHAR(180) | Sí | Correo electrónico |
| `password_hash` | VARCHAR(255) | Sí | Contraseña cifrada |
| `role` | USER\_ROLE | Sí | Rol del usuario |
| `status` | USER\_STATUS | Sí | Estado de la cuenta |
| `avatar_url` | TEXT | No | URL de la foto de perfil |
| `bio` | TEXT | No | Biografía del usuario |
| `phone` | VARCHAR(30) | No | Número de teléfono |
| `website_url` | TEXT | No | Sitio web personal |
| `instagram_url` | TEXT | No | Perfil de Instagram |
| `linkedin_url` | TEXT | No | Perfil de LinkedIn |
| `email_verified_at` | TIMESTAMP | No | Fecha de verificación del correo |
| `last_login_at` | TIMESTAMP | No | Último inicio de sesión |
| `created_at` | TIMESTAMP | Sí | Fecha de creación |
| `updated_at` | TIMESTAMP | Sí | Fecha de actualización |
| `deleted_at` | TIMESTAMP | No | Fecha de eliminación lógica |

## **Restricciones**

* `email` debe ser único.  
* `email` deberá almacenarse en minúsculas.  
* `password_hash` nunca deberá guardar la contraseña original.  
* `role` tendrá por defecto `STUDENT`.  
* `status` tendrá por defecto `ACTIVE`.  
* Un usuario eliminado no podrá iniciar sesión.  
* Un usuario suspendido no podrá acceder a rutas privadas.

## **Índices**

```
UNIQUE INDEX users_email_unique ON users(email)
INDEX users_role_index ON users(role)
INDEX users_status_index ON users(status)
```

---

# **6\. Tabla user\_sessions**

Almacena las sesiones activas o refresh tokens de los usuarios.

## **Estructura**

| Campo | Tipo | Requerido | Descripción |
| ----- | ----- | ----- | ----- |
| `id` | UUID | Sí | Identificador de la sesión |
| `user_id` | UUID | Sí | Usuario asociado |
| `token_hash` | VARCHAR(255) | Sí | Hash del refresh token |
| `device_name` | VARCHAR(150) | No | Nombre o información del dispositivo |
| `ip_address` | VARCHAR(45) | No | Dirección IP |
| `user_agent` | TEXT | No | Información del navegador |
| `expires_at` | TIMESTAMP | Sí | Fecha de expiración |
| `revoked_at` | TIMESTAMP | No | Fecha de revocación |
| `created_at` | TIMESTAMP | Sí | Fecha de creación |

## **Relaciones**

```
user_sessions.user_id → users.id
```

## **Reglas**

* Un usuario puede tener múltiples sesiones.  
* Un token revocado no podrá reutilizarse.  
* Las sesiones expiradas deberán considerarse inválidas.  
* Al cambiar la contraseña podrán revocarse todas las sesiones anteriores.

---

# **7\. Tabla password\_reset\_tokens**

Almacena los tokens utilizados para recuperar contraseñas.

## **Estructura**

| Campo | Tipo | Requerido | Descripción |
| ----- | ----- | ----- | ----- |
| `id` | UUID | Sí | Identificador |
| `user_id` | UUID | Sí | Usuario asociado |
| `token_hash` | VARCHAR(255) | Sí | Hash del token |
| `expires_at` | TIMESTAMP | Sí | Fecha de expiración |
| `used_at` | TIMESTAMP | No | Fecha en que fue utilizado |
| `created_at` | TIMESTAMP | Sí | Fecha de creación |

## **Relaciones**

```
password_reset_tokens.user_id → users.id
```

## **Reglas**

* El token deberá tener fecha de expiración.  
* Un token solo podrá utilizarse una vez.  
* No se deberá almacenar el token original.  
* Los tokens anteriores podrán invalidarse cuando se genere uno nuevo.

---

# **8\. Tabla categories**

Almacena las categorías disponibles para los cursos.

Ejemplos:

* Fotografía.  
* Marketing.  
* Edición de video.  
* Manualidades.  
* Belleza.  
* Cejas y pestañas.  
* Diseño.  
* Negocios.

## **Estructura**

| Campo | Tipo | Requerido | Descripción |
| ----- | ----- | ----- | ----- |
| `id` | UUID | Sí | Identificador único |
| `name` | VARCHAR(100) | Sí | Nombre de la categoría |
| `slug` | VARCHAR(120) | Sí | Identificador amigable para URL |
| `description` | TEXT | No | Descripción |
| `image_url` | TEXT | No | Imagen representativa |
| `is_active` | BOOLEAN | Sí | Define si está disponible |
| `created_at` | TIMESTAMP | Sí | Fecha de creación |
| `updated_at` | TIMESTAMP | Sí | Fecha de actualización |
| `deleted_at` | TIMESTAMP | No | Eliminación lógica |

## **Restricciones**

* `name` debe ser único.  
* `slug` debe ser único.  
* `is_active` tendrá por defecto `true`.  
* Una categoría desactivada no aparecerá en nuevos formularios.  
* Desactivar una categoría no eliminará sus cursos.

## **Índices**

```
UNIQUE INDEX categories_name_unique ON categories(name)
UNIQUE INDEX categories_slug_unique ON categories(slug)
INDEX categories_active_index ON categories(is_active)
```

---

# **9\. Tabla courses**

Almacena la información principal de cada curso.

## **Estructura**

| Campo | Tipo | Requerido | Descripción |
| ----- | ----- | ----- | ----- |
| `id` | UUID | Sí | Identificador único |
| `instructor_id` | UUID | Sí | Instructor propietario |
| `category_id` | UUID | Sí | Categoría del curso |
| `title` | VARCHAR(180) | Sí | Nombre del curso |
| `slug` | VARCHAR(220) | Sí | URL amigable |
| `short_description` | VARCHAR(300) | Sí | Resumen corto |
| `description` | TEXT | Sí | Descripción completa |
| `learning_objectives` | JSONB | No | Objetivos de aprendizaje |
| `requirements` | JSONB | No | Requisitos previos |
| `target_audience` | JSONB | No | Público objetivo |
| `level` | COURSE\_LEVEL | Sí | Nivel de dificultad |
| `status` | COURSE\_STATUS | Sí | Estado del curso |
| `cover_image_url` | TEXT | No | Imagen de portada |
| `promotional_video_url` | TEXT | No | Video promocional |
| `estimated_duration_minutes` | INTEGER | No | Duración estimada total |
| `is_featured` | BOOLEAN | Sí | Define si es destacado |
| `published_at` | TIMESTAMP | No | Fecha de publicación |
| `created_at` | TIMESTAMP | Sí | Fecha de creación |
| `updated_at` | TIMESTAMP | Sí | Fecha de actualización |
| `deleted_at` | TIMESTAMP | No | Eliminación lógica |

## **Relaciones**

```
courses.instructor_id → users.id
courses.category_id → categories.id
```

## **Restricciones**

* El propietario debe tener rol `INSTRUCTOR` o `ADMIN`.  
* `slug` debe ser único.  
* El estado inicial será `DRAFT`.  
* `estimated_duration_minutes` no puede ser negativo.  
* `is_featured` tendrá por defecto `false`.  
* Un curso solo podrá publicarse si tiene al menos un módulo y una lección.  
* Un curso eliminado lógicamente no aparecerá en el catálogo.

## **Índices**

```
UNIQUE INDEX courses_slug_unique ON courses(slug)
INDEX courses_instructor_index ON courses(instructor_id)
INDEX courses_category_index ON courses(category_id)
INDEX courses_status_index ON courses(status)
INDEX courses_level_index ON courses(level)
INDEX courses_featured_index ON courses(is_featured)
```

---

# **10\. Tabla course\_modules**

Almacena los módulos o secciones que componen un curso.

Ejemplo:

```
Curso: Fotografía básica

Módulo 1: Fundamentos de fotografía
Módulo 2: Configuración de cámara
Módulo 3: Composición
Módulo 4: Iluminación
```

## **Estructura**

| Campo | Tipo | Requerido | Descripción |
| ----- | ----- | ----- | ----- |
| `id` | UUID | Sí | Identificador único |
| `course_id` | UUID | Sí | Curso al que pertenece |
| `title` | VARCHAR(180) | Sí | Título del módulo |
| `description` | TEXT | No | Descripción |
| `position` | INTEGER | Sí | Orden dentro del curso |
| `created_at` | TIMESTAMP | Sí | Fecha de creación |
| `updated_at` | TIMESTAMP | Sí | Fecha de actualización |
| `deleted_at` | TIMESTAMP | No | Eliminación lógica |

## **Relaciones**

```
course_modules.course_id → courses.id
```

## **Restricciones**

* `position` debe ser mayor o igual a 1\.  
* Dos módulos activos del mismo curso no deben tener la misma posición.  
* Un módulo debe pertenecer a un único curso.  
* Solo el instructor propietario o un administrador podrá modificarlo.

## **Índices**

```
INDEX course_modules_course_index ON course_modules(course_id)
UNIQUE INDEX course_modules_position_unique
ON course_modules(course_id, position)
WHERE deleted_at IS NULL
```

---

# **11\. Tabla lessons**

Almacena las lecciones de cada módulo.

## **Estructura**

| Campo | Tipo | Requerido | Descripción |
| ----- | ----- | ----- | ----- |
| `id` | UUID | Sí | Identificador único |
| `module_id` | UUID | Sí | Módulo al que pertenece |
| `title` | VARCHAR(180) | Sí | Título de la lección |
| `description` | TEXT | No | Descripción |
| `lesson_type` | LESSON\_TYPE | Sí | Tipo de lección |
| `video_url` | TEXT | No | URL del video |
| `text_content` | TEXT | No | Contenido escrito |
| `duration_seconds` | INTEGER | No | Duración del video |
| `position` | INTEGER | Sí | Orden dentro del módulo |
| `is_preview` | BOOLEAN | Sí | Permite acceso sin inscripción |
| `created_at` | TIMESTAMP | Sí | Fecha de creación |
| `updated_at` | TIMESTAMP | Sí | Fecha de actualización |
| `deleted_at` | TIMESTAMP | No | Eliminación lógica |

## **Relaciones**

```
lessons.module_id → course_modules.id
```

## **Restricciones**

* `position` debe ser mayor o igual a 1\.  
* `duration_seconds` no puede ser negativo.  
* `is_preview` tendrá por defecto `false`.  
* Una lección de tipo `VIDEO` deberá tener `video_url`.  
* Una lección de tipo `TEXT` deberá tener `text_content`.  
* Dos lecciones activas del mismo módulo no deberán compartir posición.

## **Índices**

```
INDEX lessons_module_index ON lessons(module_id)
UNIQUE INDEX lessons_position_unique
ON lessons(module_id, position)
WHERE deleted_at IS NULL
```

---

# **12\. Tabla lesson\_resources**

Almacena los archivos y enlaces complementarios de cada lección.

Ejemplos:

* PDF.  
* Guía.  
* Plantilla.  
* Imagen.  
* Archivo ZIP.  
* Enlace externo.

## **Estructura**

| Campo | Tipo | Requerido | Descripción |
| ----- | ----- | ----- | ----- |
| `id` | UUID | Sí | Identificador único |
| `lesson_id` | UUID | Sí | Lección asociada |
| `name` | VARCHAR(180) | Sí | Nombre visible |
| `resource_type` | RESOURCE\_TYPE | Sí | Tipo de recurso |
| `file_url` | TEXT | No | URL del archivo |
| `external_url` | TEXT | No | Enlace externo |
| `mime_type` | VARCHAR(120) | No | Tipo MIME |
| `file_size_bytes` | BIGINT | No | Tamaño del archivo |
| `is_downloadable` | BOOLEAN | Sí | Define si puede descargarse |
| `created_at` | TIMESTAMP | Sí | Fecha de creación |
| `updated_at` | TIMESTAMP | Sí | Fecha de actualización |
| `deleted_at` | TIMESTAMP | No | Eliminación lógica |

## **Relaciones**

```
lesson_resources.lesson_id → lessons.id
```

## **Restricciones**

* Debe existir `file_url` o `external_url`.  
* `file_size_bytes` no puede ser negativo.  
* `is_downloadable` tendrá por defecto `true`.  
* El acceso deberá validarse según la inscripción del estudiante.

---

# **13\. Tabla enrollments**

Representa la inscripción de un estudiante en un curso.

## **Estructura**

| Campo | Tipo | Requerido | Descripción |
| ----- | ----- | ----- | ----- |
| `id` | UUID | Sí | Identificador único |
| `student_id` | UUID | Sí | Estudiante inscrito |
| `course_id` | UUID | Sí | Curso |
| `status` | ENROLLMENT\_STATUS | Sí | Estado de la inscripción |
| `progress_percentage` | DECIMAL(5,2) | Sí | Porcentaje total |
| `last_lesson_id` | UUID | No | Última lección visitada |
| `enrolled_at` | TIMESTAMP | Sí | Fecha de inscripción |
| `last_accessed_at` | TIMESTAMP | No | Último acceso |
| `completed_at` | TIMESTAMP | No | Fecha de finalización |
| `created_at` | TIMESTAMP | Sí | Fecha de creación |
| `updated_at` | TIMESTAMP | Sí | Fecha de actualización |

## **Relaciones**

```
enrollments.student_id → users.id
enrollments.course_id → courses.id
enrollments.last_lesson_id → lessons.id
```

## **Restricciones**

* Un estudiante solo puede tener una inscripción activa por curso.  
* El usuario inscrito debe tener rol `STUDENT`.  
* `progress_percentage` deberá estar entre 0 y 100\.  
* El progreso inicial será 0\.  
* El estado inicial será `ACTIVE`.  
* Cuando el progreso alcance 100:  
  * El estado podrá cambiar a `COMPLETED`.  
  * Se deberá registrar `completed_at`.

## **Índices**

```
UNIQUE INDEX enrollments_student_course_unique
ON enrollments(student_id, course_id)

INDEX enrollments_student_index ON enrollments(student_id)
INDEX enrollments_course_index ON enrollments(course_id)
INDEX enrollments_status_index ON enrollments(status)
```

---

# **14\. Tabla lesson\_progress**

Registra el progreso individual del estudiante en cada lección.

## **Estructura**

| Campo | Tipo | Requerido | Descripción |
| ----- | ----- | ----- | ----- |
| `id` | UUID | Sí | Identificador único |
| `enrollment_id` | UUID | Sí | Inscripción asociada |
| `lesson_id` | UUID | Sí | Lección |
| `is_completed` | BOOLEAN | Sí | Estado de finalización |
| `watched_seconds` | INTEGER | Sí | Segundos vistos |
| `last_position_seconds` | INTEGER | Sí | Posición del video |
| `started_at` | TIMESTAMP | No | Primer acceso |
| `completed_at` | TIMESTAMP | No | Fecha de finalización |
| `last_accessed_at` | TIMESTAMP | No | Último acceso |
| `created_at` | TIMESTAMP | Sí | Fecha de creación |
| `updated_at` | TIMESTAMP | Sí | Fecha de actualización |

## **Relaciones**

```
lesson_progress.enrollment_id → enrollments.id
lesson_progress.lesson_id → lessons.id
```

## **Restricciones**

* Solo puede existir un registro por inscripción y lección.  
* `watched_seconds` no puede ser negativo.  
* `last_position_seconds` no puede ser negativo.  
* `is_completed` tendrá por defecto `false`.  
* Al completar una lección deberá registrarse `completed_at`.  
* La lección debe pertenecer al curso de la inscripción.

## **Índices**

```
UNIQUE INDEX lesson_progress_enrollment_lesson_unique
ON lesson_progress(enrollment_id, lesson_id)

INDEX lesson_progress_enrollment_index
ON lesson_progress(enrollment_id)

INDEX lesson_progress_lesson_index
ON lesson_progress(lesson_id)
```

---

# **15\. Cálculo del progreso**

El progreso de un curso se calculará con la siguiente fórmula:

```
progreso =
(lecciones completadas / total de lecciones activas del curso) × 100
```

Ejemplo:

```
Lecciones del curso: 20
Lecciones completadas: 8

Progreso = (8 / 20) × 100
Progreso = 40 %
```

El valor calculado podrá almacenarse en:

```
enrollments.progress_percentage
```

Aunque el progreso se pueda calcular desde `lesson_progress`, se almacena también en `enrollments` para facilitar consultas frecuentes del dashboard.

Cuando se agreguen o eliminen lecciones, el sistema deberá recalcular el progreso de las inscripciones afectadas.

---

# **16\. Tabla student\_notes**

Almacena las notas privadas que escribe un estudiante dentro de una lección.

## **Estructura**

| Campo | Tipo | Requerido | Descripción |
| ----- | ----- | ----- | ----- |
| `id` | UUID | Sí | Identificador único |
| `student_id` | UUID | Sí | Propietario de la nota |
| `lesson_id` | UUID | Sí | Lección asociada |
| `content` | TEXT | Sí | Contenido |
| `video_timestamp_seconds` | INTEGER | No | Momento específico del video |
| `created_at` | TIMESTAMP | Sí | Fecha de creación |
| `updated_at` | TIMESTAMP | Sí | Fecha de actualización |
| `deleted_at` | TIMESTAMP | No | Eliminación lógica |

## **Relaciones**

```
student_notes.student_id → users.id
student_notes.lesson_id → lessons.id
```

## **Reglas**

* Las notas son privadas.  
* Solo el estudiante propietario puede consultarlas.  
* El contenido no puede estar vacío.  
* `video_timestamp_seconds` no puede ser negativo.  
* Un estudiante puede crear varias notas por lección.  
* El estudiante debe estar inscrito en el curso.

## **Índices**

```
INDEX student_notes_student_index ON student_notes(student_id)
INDEX student_notes_lesson_index ON student_notes(lesson_id)
```

---

# **17\. Tabla lesson\_comments**

Almacena comentarios y respuestas dentro de las lecciones.

La misma tabla manejará comentarios principales y respuestas.

## **Estructura**

| Campo | Tipo | Requerido | Descripción |
| ----- | ----- | ----- | ----- |
| `id` | UUID | Sí | Identificador único |
| `lesson_id` | UUID | Sí | Lección asociada |
| `author_id` | UUID | Sí | Autor |
| `parent_comment_id` | UUID | No | Comentario padre |
| `content` | TEXT | Sí | Contenido |
| `is_hidden` | BOOLEAN | Sí | Indica si fue moderado |
| `created_at` | TIMESTAMP | Sí | Fecha de creación |
| `updated_at` | TIMESTAMP | Sí | Fecha de actualización |
| `deleted_at` | TIMESTAMP | No | Eliminación lógica |

## **Relaciones**

```
lesson_comments.lesson_id → lessons.id
lesson_comments.author_id → users.id
lesson_comments.parent_comment_id → lesson_comments.id
```

## **Reglas**

* `content` no puede estar vacío.  
* Un estudiante solo puede comentar si está inscrito.  
* Un instructor puede responder comentarios de sus propios cursos.  
* Un usuario puede eliminar sus propios comentarios.  
* Un administrador puede ocultar o eliminar comentarios.  
* `is_hidden` tendrá por defecto `false`.  
* Para el MVP se recomienda permitir un solo nivel de respuestas.

## **Índices**

```
INDEX lesson_comments_lesson_index ON lesson_comments(lesson_id)
INDEX lesson_comments_author_index ON lesson_comments(author_id)
INDEX lesson_comments_parent_index ON lesson_comments(parent_comment_id)
```

---

# **18\. Tabla course\_reviews**

Almacena las valoraciones realizadas por estudiantes.

## **Estructura**

| Campo | Tipo | Requerido | Descripción |
| ----- | ----- | ----- | ----- |
| `id` | UUID | Sí | Identificador único |
| `course_id` | UUID | Sí | Curso valorado |
| `student_id` | UUID | Sí | Autor de la valoración |
| `rating` | SMALLINT | Sí | Calificación de 1 a 5 |
| `comment` | TEXT | No | Reseña |
| `is_visible` | BOOLEAN | Sí | Control de moderación |
| `created_at` | TIMESTAMP | Sí | Fecha de creación |
| `updated_at` | TIMESTAMP | Sí | Fecha de actualización |
| `deleted_at` | TIMESTAMP | No | Eliminación lógica |

## **Relaciones**

```
course_reviews.course_id → courses.id
course_reviews.student_id → users.id
```

## **Restricciones**

* `rating` deberá estar entre 1 y 5\.  
* Solo se permite una valoración activa por estudiante y curso.  
* El estudiante deberá estar inscrito en el curso.  
* `is_visible` tendrá por defecto `true`.  
* El estudiante puede editar su valoración.

## **Índices**

```
UNIQUE INDEX course_reviews_student_course_unique
ON course_reviews(student_id, course_id)
WHERE deleted_at IS NULL

INDEX course_reviews_course_index ON course_reviews(course_id)
INDEX course_reviews_rating_index ON course_reviews(rating)
```

---

# **19\. Promedio de valoraciones**

El promedio de un curso se calculará utilizando únicamente valoraciones:

* Visibles.  
* No eliminadas.  
* Con una calificación válida entre 1 y 5\.

Consulta conceptual:

```
SELECT
 AVG(rating) AS average_rating,
 COUNT(*) AS total_reviews
FROM course_reviews
WHERE course_id = :course_id
 AND is_visible = true
 AND deleted_at IS NULL;
```

Inicialmente no será obligatorio almacenar el promedio dentro de `courses`.

Si las consultas se vuelven muy frecuentes, podrán agregarse los campos:

```
average_rating
total_reviews
```

---

# **20\. Tabla certificates**

Almacena los certificados generados cuando un estudiante completa un curso.

## **Estructura**

| Campo | Tipo | Requerido | Descripción |
| ----- | ----- | ----- | ----- |
| `id` | UUID | Sí | Identificador único |
| `enrollment_id` | UUID | Sí | Inscripción completada |
| `certificate_code` | VARCHAR(80) | Sí | Código público único |
| `student_name` | VARCHAR(120) | Sí | Nombre impreso |
| `course_title` | VARCHAR(180) | Sí | Nombre del curso |
| `instructor_name` | VARCHAR(120) | No | Nombre del instructor |
| `issued_at` | TIMESTAMP | Sí | Fecha de emisión |
| `pdf_url` | TEXT | No | URL del PDF generado |
| `is_valid` | BOOLEAN | Sí | Estado del certificado |
| `created_at` | TIMESTAMP | Sí | Fecha de creación |
| `updated_at` | TIMESTAMP | Sí | Fecha de actualización |

## **Relaciones**

```
certificates.enrollment_id → enrollments.id
```

## **Restricciones**

* Una inscripción solo puede tener un certificado.  
* `certificate_code` debe ser único.  
* Solo puede generarse si la inscripción está completada.  
* `is_valid` tendrá por defecto `true`.  
* El certificado deberá conservar los nombres originales aunque después cambien.  
* Un certificado invalidado no se eliminará.

## **Índices**

```
UNIQUE INDEX certificates_enrollment_unique
ON certificates(enrollment_id)

UNIQUE INDEX certificates_code_unique
ON certificates(certificate_code)
```

---

# **21\. Relaciones principales**

## **Usuarios y cursos**

```
Un instructor puede crear muchos cursos.
Un curso pertenece a un solo instructor.

users 1 ─── N courses
```

---

## **Categorías y cursos**

```
Una categoría puede contener muchos cursos.
Un curso pertenece inicialmente a una sola categoría.

categories 1 ─── N courses
```

---

## **Cursos y módulos**

```
Un curso puede tener muchos módulos.
Un módulo pertenece a un solo curso.

courses 1 ─── N course_modules
```

---

## **Módulos y lecciones**

```
Un módulo puede tener muchas lecciones.
Una lección pertenece a un solo módulo.

course_modules 1 ─── N lessons
```

---

## **Lecciones y recursos**

```
Una lección puede tener muchos recursos.
Un recurso pertenece a una sola lección.

lessons 1 ─── N lesson_resources
```

---

## **Estudiantes y cursos**

La relación entre estudiantes y cursos es de muchos a muchos y se resuelve mediante `enrollments`.

```
Un estudiante puede inscribirse en muchos cursos.
Un curso puede tener muchos estudiantes.

users N ─── N courses
      mediante enrollments
```

---

## **Inscripciones y progreso**

```
Una inscripción puede tener muchos registros de progreso.
Cada registro corresponde a una lección.

enrollments 1 ─── N lesson_progress
lessons 1 ─── N lesson_progress
```

---

## **Lecciones y comentarios**

```
Una lección puede tener muchos comentarios.
Un usuario puede escribir muchos comentarios.

lessons 1 ─── N lesson_comments
users 1 ─── N lesson_comments
```

---

## **Cursos y valoraciones**

```
Un curso puede tener muchas valoraciones.
Un estudiante puede valorar muchos cursos.

courses 1 ─── N course_reviews
users 1 ─── N course_reviews
```

---

## **Inscripciones y certificados**

```
Una inscripción completada puede generar un certificado.
Un certificado pertenece a una sola inscripción.

enrollments 1 ─── 0..1 certificates
```

---

# **22\. Diagrama conceptual**

```
users
├── courses
├── enrollments
├── student_notes
├── lesson_comments
├── course_reviews
├── user_sessions
└── password_reset_tokens

categories
└── courses

courses
├── course_modules
├── enrollments
└── course_reviews

course_modules
└── lessons

lessons
├── lesson_resources
├── lesson_progress
├── student_notes
└── lesson_comments

enrollments
├── lesson_progress
└── certificates
```

---

# **23\. Diagrama entidad-relación simplificado**

---

# **24\. Reglas de integridad**

## **Usuarios**

* No pueden existir dos usuarios con el mismo correo.  
* Un usuario suspendido no puede iniciar sesión.  
* Un usuario eliminado no puede acceder al sistema.

## **Cursos**

* Un curso debe pertenecer a un instructor.  
* Un curso debe pertenecer a una categoría.  
* Un curso publicado debe tener contenido.  
* Un instructor solo puede modificar sus propios cursos.  
* Un administrador puede gestionar cualquier curso.

## **Módulos y lecciones**

* El orden debe ser único dentro de su entidad padre.  
* Una lección siempre debe pertenecer a un módulo.  
* Un módulo siempre debe pertenecer a un curso.  
* No deben quedar registros huérfanos.

## **Inscripciones**

* Un estudiante no puede inscribirse dos veces en el mismo curso.  
* El progreso solo puede registrarse si existe una inscripción.  
* El estudiante solo puede acceder al contenido privado de cursos inscritos.

## **Valoraciones**

* Solo un estudiante inscrito puede valorar.  
* Cada estudiante solo puede dejar una valoración por curso.  
* La calificación debe estar entre 1 y 5\.

## **Certificados**

* Solo se generan al completar el curso.  
* El código debe ser único.  
* Un certificado puede invalidarse, pero no debe eliminarse.

---

# **25\. Estrategias de eliminación**

## **RESTRICT**

Se utilizará cuando eliminar un registro pueda causar pérdida importante de información.

Ejemplos:

* No eliminar físicamente un curso con estudiantes inscritos.  
* No eliminar físicamente una inscripción con certificado.

---

## **CASCADE**

Se podrá utilizar en datos secundarios que no tienen sentido sin la entidad padre.

Ejemplos posibles:

* Sesiones de un usuario eliminado permanentemente.  
* Tokens de recuperación.  
* Recursos asociados a una lección eliminada permanentemente.

Debe usarse con cuidado.

---

## **SET NULL**

Se utilizará cuando la relación pueda desaparecer sin eliminar el registro.

Ejemplo:

```
enrollments.last_lesson_id
```

Si la última lección es eliminada, el campo podrá quedar en `null`.

---

## **Eliminación lógica recomendada**

Para el MVP se recomienda eliminación lógica en:

```
users
categories
courses
course_modules
lessons
lesson_resources
student_notes
lesson_comments
course_reviews
```

---

# **26\. Datos iniciales**

La base de datos podrá incluir datos iniciales o seeds.

## **Usuario administrador**

```
name: Administrador
role: ADMIN
status: ACTIVE
```

La contraseña no deberá estar escrita directamente en el repositorio.

---

## **Categorías iniciales**

```
Fotografía
Marketing digital
Edición de video
Manualidades
Belleza
Cejas y pestañas
Diseño
Emprendimiento
```

---

## **Niveles**

```
Principiante
Intermedio
Avanzado
Todos los niveles
```

---

# **27\. Información que no debe almacenarse directamente**

No deberán almacenarse:

* Contraseñas en texto plano.  
* Tokens originales de sesión.  
* Tokens originales de recuperación.  
* Datos completos de tarjetas bancarias.  
* Archivos binarios grandes dentro de PostgreSQL.  
* Información sensible innecesaria.  
* Secretos de servicios externos.

Los videos, imágenes y documentos deberán almacenarse en servicios externos, guardando únicamente su URL y metadatos.

---

# **28\. Almacenamiento de archivos**

La base de datos no almacenará directamente:

* Videos.  
* Imágenes.  
* PDFs.  
* Archivos ZIP.  
* Certificados PDF.

Se guardarán campos como:

```
file_url
video_url
cover_image_url
pdf_url
mime_type
file_size_bytes
```

Los archivos podrán almacenarse en servicios como:

* Cloudinary.  
* AWS S3.  
* Supabase Storage.  
* Cloudflare R2.  
* Vimeo.  
* Mux.

La decisión final se definirá en `04-technical-plan.md`.

---

# **29\. Seguridad del modelo**

La aplicación deberá validar:

* Propiedad de los recursos.  
* Roles.  
* Estado de los usuarios.  
* Inscripciones.  
* Tipos y tamaños de archivos.  
* Valores máximos y mínimos.  
* Acceso a contenido privado.  
* Datos recibidos desde el frontend.

Nunca se deberá confiar únicamente en las validaciones del frontend.

Todas las autorizaciones importantes deberán verificarse en el backend.

---

# **30\. Entidades futuras**

Las siguientes tablas no hacen parte del MVP inicial, pero podrán agregarse posteriormente.

## **Pagos**

```
payments
orders
order_items
transactions
refunds
```

## **Cupones**

```
coupons
course_coupons
coupon_redemptions
```

## **Evaluaciones**

```
quizzes
questions
question_options
quiz_attempts
quiz_answers
```

## **Notificaciones**

```
notifications
notification_preferences
```

## **Academias personalizadas**

```
academies
academy_members
academy_courses
academy_settings
```

## **Afiliados**

```
affiliates
affiliate_links
affiliate_commissions
```

## **Comunidad**

```
forums
forum_topics
forum_posts
```

## **Clases en vivo**

```
live_sessions
live_session_attendees
```

---

# **31\. Posibles cambios futuros**

El modelo inicial usa una sola categoría por curso.

En el futuro, si un curso necesita pertenecer a varias categorías, podrá reemplazarse `courses.category_id` por una tabla intermedia:

```
course_categories

id
course_id
category_id
created_at
```

También será posible separar los roles en tablas de permisos más avanzadas:

```
roles
permissions
role_permissions
user_roles
```

Esto será útil si en el futuro un usuario puede tener varios roles simultáneamente.

---

# **32\. Alcance del modelo para el MVP**

El modelo del MVP deberá permitir completar los siguientes flujos:

## **Flujo del estudiante**

1. Registrarse.  
2. Iniciar sesión.  
3. Consultar cursos.  
4. Inscribirse.  
5. Acceder a lecciones.  
6. Guardar progreso.  
7. Escribir notas.  
8. Comentar.  
9. Valorar.  
10. Completar un curso.  
11. Obtener un certificado.

## **Flujo del instructor**

1. Acceder con rol de instructor.  
2. Crear un curso.  
3. Crear módulos.  
4. Crear lecciones.  
5. Agregar videos y recursos.  
6. Ordenar el contenido.  
7. Publicar el curso.  
8. Consultar estudiantes.  
9. Responder comentarios.  
10. Consultar estadísticas básicas.

## **Flujo del administrador**

1. Gestionar usuarios.  
2. Asignar instructores.  
3. Gestionar categorías.  
4. Supervisar cursos.  
5. Moderar contenido.  
6. Consultar estadísticas generales.

---

# **33\. Definición de terminado del modelo**

El modelo de base de datos podrá considerarse listo para implementación cuando:

* Todas las entidades del MVP estén definidas.  
* Todas las relaciones estén documentadas.  
* Las claves primarias y foráneas estén claras.  
* Las restricciones principales estén definidas.  
* Las reglas de eliminación estén acordadas.  
* Los nombres de tablas y campos sean consistentes.  
* El modelo soporte las historias de usuario del MVP.  
* Se haya revisado el modelo antes de crear las migraciones.  
* Las decisiones técnicas se documenten en el plan técnico.

