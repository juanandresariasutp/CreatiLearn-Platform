

````
# Plan técnico

## Información del documento

| Campo | Valor |
|---|---|
| Proyecto | Plataforma de cursos online |
| Documento | Plan técnico |
| Versión | 1.0 |
| Estado | Planeación |
| Autor | Juan Andrés Arias Tascón |

---

# 1. Objetivo

Este documento define las decisiones técnicas iniciales para desarrollar la plataforma de cursos online.

Su propósito es establecer:

- Tecnologías principales.
- Arquitectura general.
- Organización del repositorio.
- Comunicación entre frontend y backend.
- Estrategia de autenticación.
- Gestión de archivos.
- Convenciones de desarrollo.
- Testing.
- Despliegue.
- Flujo de trabajo con Git y Codex.

Este documento deberá ser consultado antes de realizar cambios importantes en la arquitectura o incorporar nuevas tecnologías.

---

# 2. Principios técnicos

El proyecto deberá seguir estos principios:

- Mantener una arquitectura clara y escalable.
- Separar responsabilidades.
- Evitar dependencias innecesarias.
- Usar TypeScript en frontend y backend.
- Mantener componentes y módulos reutilizables.
- Validar la información tanto en frontend como en backend.
- Proteger todas las acciones sensibles desde el servidor.
- Desarrollar primero el MVP.
- Realizar cambios pequeños y verificables.
- Mantener documentación actualizada.
- No implementar funcionalidades futuras antes de terminar el alcance principal.

---

# 3. Arquitectura general

La aplicación estará dividida inicialmente en dos partes principales:

```txt
course-platform/
├── docs/
├── frontend/
└── backend/
````

## **Frontend**

Será responsable de:

* Interfaz de usuario.  
* Navegación.  
* Formularios.  
* Validaciones visuales.  
* Consumo de la API.  
* Manejo del estado del cliente.  
* Experiencia responsive.  
* Renderizado de páginas públicas y privadas.

## **Backend**

Será responsable de:

* Reglas de negocio.  
* Autenticación.  
* Autorización.  
* Gestión de usuarios.  
* Gestión de cursos.  
* Acceso a la base de datos.  
* Validación de datos.  
* Gestión de archivos.  
* Generación de certificados.  
* Protección de recursos.  
* Respuestas de la API.

## **Base de datos**

PostgreSQL almacenará:

* Usuarios.  
* Cursos.  
* Módulos.  
* Lecciones.  
* Inscripciones.  
* Progreso.  
* Comentarios.  
* Valoraciones.  
* Certificados.  
* Información relacionada con el MVP.

## **Almacenamiento externo**

Los archivos grandes no se guardarán directamente en PostgreSQL.

Se utilizará almacenamiento externo para:

* Imágenes.  
* Videos.  
* PDFs.  
* Recursos descargables.  
* Certificados generados.

---

# **4\. Stack tecnológico**

## **4.1 Frontend**

Se utilizarán las siguientes tecnologías:

| Tecnología | Uso |
| ----- | ----- |
| Next.js | Framework principal del frontend |
| React | Construcción de interfaces |
| TypeScript | Tipado estático |
| Tailwind CSS | Estilos |
| shadcn/ui | Componentes base accesibles |
| TanStack Query | Manejo de datos del servidor |
| Zustand | Estado global del cliente |
| React Hook Form | Manejo de formularios |
| Zod | Validación de esquemas |
| Axios | Cliente HTTP |
| Lucide React | Iconos |
| Vitest | Pruebas unitarias |
| Testing Library | Pruebas de componentes |
| Playwright | Pruebas end-to-end |

---

## **4.2 Backend**

Se utilizarán:

| Tecnología | Uso |
| ----- | ----- |
| NestJS | Framework principal del backend |
| TypeScript | Tipado estático |
| PostgreSQL | Base de datos |
| Prisma ORM | Acceso y migraciones de base de datos |
| JWT | Autenticación |
| Passport | Estrategias de autenticación |
| Argon2 | Hash de contraseñas |
| class-validator | Validación de DTO |
| class-transformer | Transformación de datos |
| Swagger | Documentación de la API |
| Jest | Pruebas unitarias |
| Supertest | Pruebas de integración |

---

## **4.3 Herramientas generales**

| Herramienta | Uso |
| ----- | ----- |
| pnpm | Gestor de paquetes |
| Git | Control de versiones |
| GitHub | Repositorio remoto |
| VS Code | Editor principal |
| Codex | Agente de desarrollo |
| ESLint | Calidad del código |
| Prettier | Formato |
| Husky | Automatización de hooks |
| lint-staged | Validación antes de commits |
| Docker | Entorno local futuro |
| GitHub Actions | Integración continua |

---

# **5\. Decisiones tecnológicas**

## **5.1 Next.js para frontend**

Se utilizará Next.js porque permite:

* Crear interfaces con React.  
* Manejar rutas mediante App Router.  
* Mejorar el SEO de páginas públicas.  
* Crear layouts reutilizables.  
* Implementar carga de datos eficiente.  
* Optimizar imágenes.  
* Utilizar renderizado en servidor cuando sea necesario.  
* Desplegar fácilmente en Vercel.

Aunque Next.js puede incluir backend, en este proyecto se utilizará principalmente como frontend.

La lógica de negocio principal estará en NestJS.

---

## **5.2 NestJS para backend**

Se utilizará NestJS porque proporciona:

* Arquitectura modular.  
* Controladores.  
* Servicios.  
* Inyección de dependencias.  
* Guards.  
* Pipes.  
* Decoradores.  
* Integración con Passport.  
* Testing estructurado.  
* Escalabilidad.

NestJS permitirá profundizar en una forma profesional de construir aplicaciones backend con Node.js.

---

## **5.3 PostgreSQL**

PostgreSQL será la base de datos principal porque el proyecto tiene muchas relaciones:

* Usuarios y cursos.  
* Cursos y módulos.  
* Módulos y lecciones.  
* Estudiantes e inscripciones.  
* Inscripciones y progreso.  
* Cursos y valoraciones.

Una base de datos relacional es adecuada para mantener la integridad de estas relaciones.

---

## **5.4 Prisma ORM**

Se utilizará Prisma para:

* Definir el modelo de datos.  
* Generar migraciones.  
* Consultar PostgreSQL.  
* Mantener tipado.  
* Facilitar el desarrollo.  
* Crear datos iniciales.  
* Revisar información con Prisma Studio.

Las reglas de negocio no deberán depender completamente de Prisma. Prisma será la capa de acceso a datos.

---

## **5.5 pnpm**

Se utilizará pnpm porque:

* Consume menos espacio.  
* Instala dependencias de forma rápida.  
* Permite manejar varios proyectos.  
* Tiene soporte para workspaces.  
* Funciona bien con Next.js y NestJS.

---

# **6\. Organización del repositorio**

La estructura inicial será:

```
course-platform/
├── docs/
│   ├── 01-requirements.md
│   ├── 02-user-stories.md
│   ├── 03-database-model.md
│   ├── 04-technical-plan.md
│   ├── 05-tasks-checklist.md
│   └── 06-commit-rules.md
│
├── frontend/
├── backend/
│
├── .gitignore
├── README.md
└── pnpm-workspace.yaml
```

Se utilizará un único repositorio con frontend y backend separados.

Esto permitirá:

* Mantener documentación centralizada.  
* Revisar todo el proyecto desde un solo repositorio.  
* Compartir convenciones.  
* Hacer commits relacionados con una misma funcionalidad.  
* Facilitar el trabajo con Codex.  
* Configurar integración continua desde un solo lugar.

---

# **7\. Configuración del workspace**

El archivo `pnpm-workspace.yaml` podrá tener esta estructura:

```
packages:
 - "frontend"
 - "backend"
```

Desde la raíz se podrán ejecutar comandos generales.

Ejemplo:

```
pnpm install
```

Para ejecutar comandos dentro de un proyecto:

```
pnpm --filter frontend dev
pnpm --filter backend start:dev
```

No será obligatorio crear paquetes compartidos durante el MVP.

Si más adelante se necesitan tipos o configuraciones compartidas, podrá agregarse:

```
packages/
├── shared-types/
├── eslint-config/
└── tsconfig/
```

---

# **8\. Arquitectura del frontend**

## **8.1 Estructura inicial**

```
frontend/
├── public/
├── src/
│   ├── app/
│   ├── components/
│   ├── features/
│   ├── hooks/
│   ├── lib/
│   ├── services/
│   ├── stores/
│   ├── types/
│   ├── schemas/
│   └── config/
├── .env.local
├── package.json
├── tsconfig.json
├── eslint.config.js
└── next.config.ts
```

---

## **8.2 Carpeta app**

Contendrá las rutas de Next.js usando App Router.

Ejemplo:

```
src/app/
├── (public)/
│   ├── page.tsx
│   ├── courses/
│   ├── instructors/
│   └── certificates/
│
├── (auth)/
│   ├── login/
│   ├── register/
│   └── forgot-password/
│
├── student/
│   ├── dashboard/
│   ├── courses/
│   ├── certificates/
│   └── profile/
│
├── instructor/
│   ├── dashboard/
│   ├── courses/
│   ├── students/
│   └── profile/
│
├── admin/
│   ├── dashboard/
│   ├── users/
│   ├── courses/
│   └── categories/
│
├── layout.tsx
├── loading.tsx
├── error.tsx
└── not-found.tsx
```

Los grupos de rutas entre paréntesis no formarán parte de la URL.

---

## **8.3 Carpeta components**

Contendrá componentes reutilizables y generales.

```
src/components/
├── ui/
├── layout/
├── navigation/
├── feedback/
└── shared/
```

Ejemplos:

```
Button
Input
Dialog
Modal
Navbar
Sidebar
Footer
LoadingSpinner
EmptyState
ErrorMessage
Pagination
```

Los componentes específicos de una funcionalidad deberán estar dentro de `features`.

---

## **8.4 Carpeta features**

Organizará el código por dominio funcional.

```
src/features/
├── auth/
├── courses/
├── lessons/
├── enrollments/
├── progress/
├── comments/
├── reviews/
├── certificates/
├── users/
└── categories/
```

Cada feature podrá contener:

```
courses/
├── components/
├── hooks/
├── services/
├── schemas/
├── types/
└── utils/
```

Esta estructura evita tener todos los componentes mezclados en una sola carpeta.

---

## **8.5 Carpeta services**

Contendrá configuración y funciones para comunicarse con la API.

Ejemplo:

```
src/services/
├── api-client.ts
├── auth-service.ts
└── storage-service.ts
```

Las llamadas específicas de una funcionalidad podrán permanecer dentro de su feature.

Ejemplo:

```
src/features/courses/services/course-service.ts
```

---

## **8.6 Carpeta stores**

Se utilizará Zustand solamente para estados globales del cliente.

Ejemplos:

* Estado visual del sidebar.  
* Preferencia de tema.  
* Información temporal del reproductor.  
* Datos globales que no provienen directamente de la API.

No se utilizará Zustand para duplicar todos los datos obtenidos con TanStack Query.

---

# **9\. Estado en el frontend**

Se diferenciarán tres tipos de estado.

## **Estado del servidor**

Será administrado con TanStack Query.

Ejemplos:

* Cursos.  
* Usuarios.  
* Categorías.  
* Inscripciones.  
* Comentarios.  
* Progreso.  
* Certificados.

## **Estado del formulario**

Será administrado con React Hook Form.

Ejemplos:

* Registro.  
* Login.  
* Crear curso.  
* Editar perfil.  
* Crear módulo.  
* Crear lección.

## **Estado global del cliente**

Será administrado con Zustand.

Ejemplos:

* Sidebar abierto o cerrado.  
* Tema visual.  
* Preferencias temporales.  
* Estado local del reproductor.

## **Estado local**

Se manejará con `useState` cuando solo sea necesario dentro de un componente.

---

# **10\. Formularios y validación**

Los formularios utilizarán:

* React Hook Form.  
* Zod.  
* Componentes de shadcn/ui.

Cada formulario deberá tener:

* Validación de campos obligatorios.  
* Mensajes de error claros.  
* Estado de carga.  
* Prevención de envíos duplicados.  
* Confirmación de éxito.  
* Manejo de errores del servidor.

Ejemplo conceptual:

```
Formulario
  ↓
Validación Zod
  ↓
React Hook Form
  ↓
Servicio HTTP
  ↓
API NestJS
  ↓
Validación DTO
  ↓
Servicio
  ↓
Base de datos
```

La validación del frontend mejora la experiencia, pero nunca reemplaza la validación del backend.

---

# **11\. Arquitectura del backend**

## **11.1 Estructura inicial**

```
backend/
├── prisma/
│   ├── schema.prisma
│   ├── migrations/
│   └── seed.ts
│
├── src/
│   ├── common/
│   ├── config/
│   ├── database/
│   ├── modules/
│   ├── app.module.ts
│   └── main.ts
│
├── test/
├── .env
├── package.json
├── tsconfig.json
└── nest-cli.json
```

---

## **11.2 Módulos del backend**

```
src/modules/
├── auth/
├── users/
├── categories/
├── courses/
├── course-modules/
├── lessons/
├── lesson-resources/
├── enrollments/
├── progress/
├── notes/
├── comments/
├── reviews/
├── certificates/
└── uploads/
```

Cada módulo podrá contener:

```
courses/
├── dto/
├── entities/
├── guards/
├── courses.controller.ts
├── courses.service.ts
├── courses.module.ts
└── courses.repository.ts
```

El archivo `repository` podrá agregarse cuando sea útil para separar consultas complejas de Prisma.

No será obligatorio crear repositories vacíos desde el inicio.

---

## **11.3 Responsabilidades**

### **Controller**

Será responsable de:

* Recibir solicitudes.  
* Leer parámetros.  
* Ejecutar validaciones iniciales.  
* Llamar al servicio.  
* Retornar la respuesta HTTP.

### **Service**

Será responsable de:

* Aplicar reglas de negocio.  
* Verificar permisos.  
* Coordinar operaciones.  
* Llamar a Prisma o repositories.  
* Lanzar excepciones.

### **DTO**

Definirá:

* Datos permitidos.  
* Tipos.  
* Validaciones.  
* Campos obligatorios.

### **Guard**

Será responsable de:

* Verificar autenticación.  
* Verificar roles.  
* Proteger rutas.

### **Prisma**

Será responsable de:

* Consultar la base de datos.  
* Crear registros.  
* Actualizar registros.  
* Ejecutar transacciones.  
* Mantener relaciones.

---

# **12\. API REST**

El backend expondrá una API REST.

La URL base será:

```
/api/v1
```

Ejemplo local:

```
http://localhost:4000/api/v1
```

## **Recursos principales**

```
/auth
/users
/categories
/courses
/modules
/lessons
/enrollments
/progress
/notes
/comments
/reviews
/certificates
/uploads
```

---

# **13\. Convención de endpoints**

Se utilizarán nombres en plural.

Ejemplos:

```
GET /api/v1/courses
GET /api/v1/courses/:courseId
POST /api/v1/courses
PATCH /api/v1/courses/:courseId
DELETE /api/v1/courses/:courseId
```

Para relaciones:

```
GET /api/v1/courses/:courseId/modules
POST /api/v1/courses/:courseId/modules

GET /api/v1/modules/:moduleId/lessons
POST /api/v1/modules/:moduleId/lessons
```

Para acciones específicas:

```
PATCH /api/v1/courses/:courseId/publish
PATCH /api/v1/courses/:courseId/unpublish
POST /api/v1/courses/:courseId/enrollments
PATCH /api/v1/lessons/:lessonId/progress
```

No se crearán endpoints con verbos innecesarios como:

```
/createCourse
/getAllCourses
/deleteLesson
```

---

# **14\. Respuestas de la API**

Las respuestas exitosas deberán ser consistentes.

Ejemplo:

```
{
 "data": {
   "id": "uuid",
   "title": "Fotografía desde cero"
 },
 "message": "Curso creado correctamente"
}
```

Para listas paginadas:

```
{
 "data": [],
 "meta": {
   "page": 1,
   "limit": 12,
   "total": 50,
   "totalPages": 5
 }
}
```

Para errores:

```
{
 "statusCode": 400,
 "message": "Los datos enviados no son válidos",
 "errors": {
   "title": ["El título es obligatorio"]
 }
}
```

El formato final podrá ajustarse durante la implementación, pero deberá mantenerse consistente.

---

# **15\. Códigos HTTP**

Se utilizarán correctamente los códigos HTTP.

| Código | Uso |
| ----- | ----- |
| 200 | Consulta o actualización exitosa |
| 201 | Recurso creado |
| 204 | Operación exitosa sin contenido |
| 400 | Datos inválidos |
| 401 | Usuario no autenticado |
| 403 | Usuario sin permisos |
| 404 | Recurso no encontrado |
| 409 | Conflicto o registro duplicado |
| 422 | Regla de negocio no cumplida |
| 500 | Error interno |

---

# **16\. Autenticación**

La autenticación utilizará:

* Access token.  
* Refresh token.  
* JWT.  
* Cookies seguras.  
* Argon2 para contraseñas.

## **Access token**

Tendrá una duración corta.

Ejemplo:

```
15 minutos
```

## **Refresh token**

Tendrá una duración mayor.

Ejemplo:

```
7 días
```

El refresh token deberá almacenarse de forma segura y su hash podrá guardarse en `user_sessions`.

## **Cookies**

Los tokens deberán manejarse preferiblemente mediante cookies:

```
HttpOnly
Secure
SameSite
```

Esto reduce la exposición de tokens frente a scripts del navegador.

No se recomienda almacenar tokens sensibles en `localStorage`.

---

# **17\. Flujo de autenticación**

## **Registro**

```
Usuario envía formulario
       ↓
Frontend valida con Zod
       ↓
Backend valida DTO
       ↓
Se verifica correo único
       ↓
Se cifra la contraseña
       ↓
Se crea el usuario STUDENT
       ↓
Se crea la sesión
       ↓
Se retornan cookies seguras
```

## **Inicio de sesión**

```
Usuario envía correo y contraseña
       ↓
Se busca el usuario
       ↓
Se verifica el estado
       ↓
Se compara la contraseña
       ↓
Se generan tokens
       ↓
Se crea una sesión
       ↓
Se retornan cookies
```

## **Renovación**

```
Access token expirado
       ↓
Frontend solicita refresh
       ↓
Backend valida refresh token
       ↓
Backend valida sesión
       ↓
Se genera un nuevo access token
```

## **Cierre de sesión**

```
Usuario cierra sesión
       ↓
Se revoca la sesión
       ↓
Se eliminan cookies
       ↓
Se redirige a una página pública
```

---

# **18\. Autorización por roles**

Se implementarán guards para verificar roles.

Ejemplo conceptual:

```
@Roles('ADMIN')
@Get('users')
findAllUsers() {}
```

## **Permisos generales**

### **Administrador**

Puede:

* Gestionar usuarios.  
* Gestionar categorías.  
* Supervisar cursos.  
* Asignar instructores.  
* Moderar contenido.  
* Consultar estadísticas generales.

### **Instructor**

Puede:

* Crear cursos.  
* Administrar sus cursos.  
* Crear módulos.  
* Crear lecciones.  
* Consultar estudiantes de sus cursos.  
* Responder comentarios.  
* Consultar estadísticas propias.

### **Estudiante**

Puede:

* Inscribirse.  
* Acceder a cursos inscritos.  
* Guardar progreso.  
* Crear notas.  
* Comentar.  
* Valorar.  
* Descargar certificados.

La interfaz podrá ocultar opciones, pero los permisos siempre deberán comprobarse en el backend.

---

# **19\. Propiedad de recursos**

Además del rol, el backend deberá verificar la propiedad de los recursos.

Ejemplo:

Un instructor con rol válido no podrá editar cursos de otro instructor.

La validación deberá comprobar:

```
course.instructor_id === authenticatedUser.id
```

Un administrador podrá tener permisos especiales para gestionar cualquier recurso.

---

# **20\. Base de datos y Prisma**

El archivo principal será:

```
backend/prisma/schema.prisma
```

Las migraciones se crearán con:

```
pnpm prisma migrate dev
```

Prisma Client se generará con:

```
pnpm prisma generate
```

Prisma Studio podrá abrirse con:

```
pnpm prisma studio
```

Los datos iniciales se crearán mediante:

```
pnpm prisma db seed
```

No se modificarán migraciones que ya hayan sido utilizadas en producción.

Los cambios posteriores deberán generar nuevas migraciones.

---

# **21\. Transacciones**

Se utilizarán transacciones cuando una operación dependa de varios cambios.

Ejemplos:

* Inscribir un estudiante y registrar actividad.  
* Completar un curso y generar un certificado.  
* Reordenar varios módulos.  
* Reordenar varias lecciones.  
* Eliminar contenido relacionado.  
* Actualizar el progreso general.

Una operación compuesta deberá completarse completamente o revertirse.

---

# **22\. Gestión de archivos**

## **22.1 Propuesta inicial**

Para el MVP se propone:

* Cloudinary para imágenes.  
* Cloudflare R2 o AWS S3 para PDFs y recursos.  
* Mux, Vimeo o Cloudflare Stream para videos.

Para simplificar la primera versión, se podrá comenzar con:

```
Cloudinary:
- imágenes de perfil
- portadas de cursos

Cloudflare R2:
- PDFs
- recursos
- certificados

Videos:
- URL externa controlada
```

La carga directa de videos podrá dejarse para una fase posterior si incrementa demasiado la complejidad.

---

## **22.2 Restricciones**

El backend deberá validar:

* Tipo MIME.  
* Extensión.  
* Tamaño.  
* Usuario autorizado.  
* Recurso relacionado.  
* Nombre seguro.  
* Resultado de la carga.

Ejemplos iniciales:

| Archivo | Tamaño máximo sugerido |
| ----- | ----- |
| Avatar | 5 MB |
| Portada | 8 MB |
| PDF | 25 MB |
| Recurso ZIP | 50 MB |

Estos valores podrán ajustarse.

---

## **22.3 Subidas firmadas**

Cuando el proveedor lo permita, se utilizarán URLs firmadas.

Flujo:

```
Frontend solicita permiso
       ↓
Backend valida usuario
       ↓
Backend genera URL firmada
       ↓
Frontend sube el archivo
       ↓
Frontend informa el resultado
       ↓
Backend guarda la URL
```

Esto evita que archivos grandes pasen directamente por el servidor de NestJS.

---

# **23\. Videos**

Los videos representan uno de los puntos más sensibles del proyecto.

Durante el MVP se podrá usar una de estas estrategias:

## **Opción inicial recomendada**

Guardar una URL de video externa.

Ejemplos:

* Vimeo.  
* Mux.  
* Cloudflare Stream.  
* YouTube no listado durante desarrollo.

## **Fase posterior**

Implementar carga directa con:

* Procesamiento.  
* Streaming.  
* Calidad adaptable.  
* Protección de reproducción.  
* Miniaturas.  
* Duración automática.

No se recomienda almacenar archivos de video directamente en PostgreSQL.

---

# **24\. Certificados**

Los certificados deberán generarse al completar un curso.

Flujo:

```
Estudiante alcanza 100 %
       ↓
Backend valida inscripción
       ↓
Backend crea código único
       ↓
Backend registra certificado
       ↓
Se genera PDF
       ↓
Se sube al almacenamiento
       ↓
Se guarda pdf_url
```

El certificado deberá contener:

* Nombre del estudiante.  
* Nombre del curso.  
* Nombre del instructor.  
* Fecha de finalización.  
* Código único.  
* URL o QR de validación.

Ruta pública de validación:

```
/certificates/verify/:certificateCode
```

---

# **25\. Búsqueda y filtros**

Para el MVP se utilizarán consultas de PostgreSQL.

La búsqueda podrá considerar:

* Título.  
* Descripción corta.  
* Categoría.  
* Instructor.

Los filtros incluirán:

* Categoría.  
* Nivel.  
* Estado.  
* Instructor.  
* Curso destacado.

La paginación se realizará desde el backend.

Ejemplo:

```
GET /api/v1/courses?page=1&limit=12&search=fotografia&level=BEGINNER
```

No se integrará un motor como Elasticsearch en el MVP.

---

# **26\. Paginación**

Las listas grandes deberán paginarse.

Ejemplos:

* Catálogo.  
* Usuarios.  
* Cursos del administrador.  
* Estudiantes inscritos.  
* Comentarios.  
* Valoraciones.

Parámetros:

```
page
limit
```

Valores sugeridos:

```
page = 1
limit = 12
```

El backend deberá definir un límite máximo para evitar consultas demasiado grandes.

---

# **27\. Variables de entorno**

No se deberán subir secretos al repositorio.

## **Frontend**

Archivo:

```
frontend/.env.local
```

Ejemplo:

```
NEXT_PUBLIC_API_URL=http://localhost:4000/api/v1
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## **Backend**

Archivo:

```
backend/.env
```

Ejemplo:

```
NODE_ENV=development
PORT=4000

DATABASE_URL=postgresql://user:password@localhost:5432/course_platform

JWT_ACCESS_SECRET=change-me
JWT_REFRESH_SECRET=change-me
JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

FRONTEND_URL=http://localhost:3000
```

Los archivos reales deberán incluirse en `.gitignore`.

Se crearán plantillas:

```
frontend/.env.example
backend/.env.example
```

Las plantillas no deberán contener secretos reales.

---

# **28\. Seguridad**

El proyecto deberá aplicar como mínimo:

* Contraseñas cifradas.  
* Tokens con expiración.  
* Refresh tokens revocables.  
* Cookies seguras.  
* CORS restringido.  
* Validación de datos.  
* Autorización por rol.  
* Verificación de propiedad.  
* Rate limiting.  
* Protección de headers.  
* Límite de tamaño de solicitudes.  
* Validación de archivos.  
* Sanitización de entradas cuando corresponda.  
* Evitar información sensible en logs.  
* Manejo seguro de errores.

En NestJS podrán utilizarse:

* Helmet.  
* Throttler.  
* ValidationPipe.  
* Guards.  
* Exception filters.

---

# **29\. CORS**

El backend solo permitirá solicitudes desde orígenes autorizados.

Durante desarrollo:

```
http://localhost:3000
```

En producción:

```
URL oficial del frontend
```

No se utilizará:

```
origin: *
```

cuando se envíen cookies o credenciales.

---

# **30\. Manejo de errores**

## **Backend**

Se utilizarán excepciones de NestJS.

Ejemplos:

```
BadRequestException
UnauthorizedException
ForbiddenException
NotFoundException
ConflictException
UnprocessableEntityException
```

Los errores internos no deberán exponer:

* Stack traces.  
* Consultas SQL.  
* Secretos.  
* Tokens.  
* Información sensible.

## **Frontend**

El frontend deberá mostrar:

* Mensajes claros.  
* Estados de error.  
* Botones para reintentar.  
* Páginas de error.  
* Estados vacíos.  
* Notificaciones de éxito o fallo.

---

# **31\. Logs**

El backend deberá registrar:

* Inicio de la aplicación.  
* Errores importantes.  
* Intentos fallidos relevantes.  
* Acciones administrativas críticas.  
* Fallos en servicios externos.

No se deberán registrar:

* Contraseñas.  
* Tokens completos.  
* Datos financieros sensibles.  
* Información privada innecesaria.

Durante el MVP podrá utilizarse el logger de NestJS.

Posteriormente podrá integrarse:

* Pino.  
* Sentry.  
* Better Stack.  
* OpenTelemetry.

---

# **32\. Documentación de la API**

Se utilizará Swagger.

Ruta propuesta:

```
/api/docs
```

La documentación deberá mostrar:

* Endpoints.  
* Parámetros.  
* DTO.  
* Respuestas.  
* Autenticación.  
* Códigos de error.  
* Ejemplos básicos.

Swagger deberá protegerse o desactivarse en producción si se considera necesario.

---

# **33\. Testing**

## **33.1 Frontend**

Se utilizarán:

* Vitest.  
* React Testing Library.  
* Playwright.

Se probarán principalmente:

* Formularios.  
* Validaciones.  
* Componentes importantes.  
* Estados de carga y error.  
* Navegación principal.  
* Flujos críticos.

## **33.2 Backend**

Se utilizarán:

* Jest.  
* Supertest.

Se probarán:

* Servicios.  
* Guards.  
* Validaciones.  
* Reglas de negocio.  
* Controladores.  
* Endpoints críticos.  
* Autenticación.  
* Permisos.  
* Progreso.  
* Certificados.

---

# **34\. Estrategia de pruebas**

No será obligatorio alcanzar una cobertura del 100 %.

Se priorizarán los flujos críticos:

1. Registro.  
2. Inicio de sesión.  
3. Creación de curso.  
4. Publicación de curso.  
5. Inscripción.  
6. Acceso a lecciones.  
7. Actualización de progreso.  
8. Finalización de curso.  
9. Generación de certificado.  
10. Protección por roles.

Cada error corregido deberá considerar una prueba que evite su repetición.

---

# **35\. Calidad del código**

Todo el código deberá cumplir:

* TypeScript estricto.  
* ESLint sin errores.  
* Prettier aplicado.  
* Nombres descriptivos.  
* Funciones pequeñas.  
* Componentes enfocados.  
* Sin código muerto.  
* Sin variables innecesarias.  
* Sin uso indiscriminado de `any`.  
* Sin lógica de negocio compleja dentro de componentes.  
* Sin consultas directas a la base de datos desde controladores.  
* Sin secretos escritos en el código.

---

# **36\. Convenciones de nombres**

## **Archivos frontend**

```
course-card.tsx
course-form.tsx
use-courses.ts
course-service.ts
course-schema.ts
course.types.ts
```

## **Archivos backend**

```
courses.controller.ts
courses.service.ts
courses.module.ts
create-course.dto.ts
update-course.dto.ts
courses.repository.ts
```

## **Componentes React**

```
CourseCard
CourseForm
StudentDashboard
InstructorSidebar
```

## **Funciones y variables**

```
getCourseById
createEnrollment
calculateProgress
isCoursePublished
```

## **Constantes**

```
MAX_FILE_SIZE
DEFAULT_PAGE_SIZE
ACCESS_TOKEN_COOKIE
```

---

# **37\. Importaciones**

Se utilizarán alias para evitar rutas extensas.

Frontend:

```
import { Button } from '@/components/ui/button';
import { CourseCard } from '@/features/courses/components/course-card';
```

Backend:

```
import { PrismaService } from '@/database/prisma.service';
```

Se evitarán importaciones como:

```
../../../../components/button
```

---

# **38\. Diseño responsive**

La interfaz deberá diseñarse con enfoque mobile-first.

Tamaños principales:

* Mobile.  
* Tablet.  
* Desktop.  
* Pantallas grandes.

Las funciones principales deberán poder utilizarse desde celular:

* Registro.  
* Login.  
* Catálogo.  
* Reproductor.  
* Progreso.  
* Perfil.  
* Panel del estudiante.

Los paneles administrativos podrán priorizar escritorio, pero deberán seguir siendo utilizables en tablet y móvil.

---

# **39\. Accesibilidad**

Se deberá considerar:

* HTML semántico.  
* Contraste adecuado.  
* Navegación por teclado.  
* Labels en formularios.  
* Estados de foco.  
* Textos alternativos.  
* Botones accesibles.  
* Mensajes de error asociados.  
* Uso correcto de encabezados.  
* Componentes de shadcn/ui y Radix.

El objetivo inicial será acercarse al estándar WCAG 2.1 nivel AA.

---

# **40\. SEO**

El SEO se aplicará principalmente en páginas públicas:

* Inicio.  
* Catálogo.  
* Detalle del curso.  
* Perfil del instructor.  
* Validación del certificado.

Se configurarán:

* Títulos.  
* Descripciones.  
* Open Graph.  
* URLs amigables.  
* Slugs.  
* Sitemap.  
* Robots.  
* Datos estructurados cuando corresponda.

Los dashboards privados no necesitarán indexación.

---

# **41\. Rendimiento**

Se aplicarán:

* Carga diferida.  
* Optimización de imágenes.  
* Paginación.  
* Caché con TanStack Query.  
* Evitar solicitudes duplicadas.  
* División de componentes.  
* Importaciones dinámicas cuando sean necesarias.  
* Consultas eficientes.  
* Índices en PostgreSQL.  
* Evitar cargar relaciones innecesarias.

No se realizarán optimizaciones prematuras sin medir primero.

---

# **42\. Despliegue**

## **Frontend**

Se propone desplegar en:

```
Vercel
```

## **Backend**

Opciones:

```
Railway
Render
Fly.io
DigitalOcean
AWS
```

Para el MVP se propone:

```
Railway
```

## **Base de datos**

Se propone:

```
PostgreSQL en Railway
```

También podrán evaluarse:

* Neon.  
* Supabase.  
* Render PostgreSQL.

## **Archivos**

Se utilizará el servicio elegido durante la implementación:

* Cloudinary.  
* Cloudflare R2.  
* AWS S3.  
* Mux.

---

# **43\. Ambientes**

El proyecto contará inicialmente con:

## **Desarrollo**

```
development
```

Usado localmente.

## **Producción**

```
production
```

Usado en el despliegue público.

En una fase posterior podrá agregarse:

```
staging
```

Para probar cambios antes de producción.

Cada ambiente deberá tener sus propias variables y base de datos.

---

# **44\. Integración continua**

GitHub Actions podrá ejecutar en cada Pull Request:

```
Instalar dependencias
       ↓
Ejecutar lint
       ↓
Verificar TypeScript
       ↓
Ejecutar pruebas
       ↓
Construir frontend
       ↓
Construir backend
```

Ningún Pull Request deberá integrarse si falla una verificación crítica.

La integración continua podrá implementarse después de la configuración inicial del proyecto.

---

# **45\. Flujo de Git**

Se utilizarán inicialmente las ramas:

```
main
develop
feature/*
fix/*
docs/*
refactor/*
test/*
```

## **main**

Contendrá versiones estables.

## **develop**

Contendrá la integración del trabajo en desarrollo.

## **feature**

Se utilizará para nuevas funcionalidades.

Ejemplo:

```
feature/auth-register
feature/course-catalog
feature/student-progress
```

## **fix**

Se utilizará para corregir errores.

Ejemplo:

```
fix/login-validation
```

## **docs**

Se utilizará para documentación.

Ejemplo:

```
docs/technical-plan
```

El flujo completo se definirá con más detalle en:

```
docs/06-commit-rules.md
```

---

# **46\. Commits**

Los commits deberán:

* Representar cambios pequeños.  
* Tener un propósito claro.  
* No mezclar funcionalidades diferentes.  
* No incluir archivos innecesarios.  
* Realizarse después de revisar los cambios.  
* Mantener el proyecto funcional siempre que sea posible.

Formato propuesto:

```
tipo(alcance): descripción
```

Ejemplos:

```
docs(database): add initial data model
feat(auth): add registration form
feat(courses): create course card component
fix(auth): handle expired refresh token
test(progress): add progress calculation tests
refactor(courses): extract course validation
```

Las reglas completas quedarán en el documento 06\.

---

# **47\. Flujo de trabajo con Codex**

Codex deberá tratarse como un colaborador técnico, no como el responsable completo de la arquitectura.

Antes de implementar una tarea deberá leer:

```
docs/01-requirements.md
docs/02-user-stories.md
docs/03-database-model.md
docs/04-technical-plan.md
docs/05-tasks-checklist.md
docs/06-commit-rules.md
```

## **Instrucción inicial recomendada**

```
Lee todos los documentos de la carpeta docs antes de realizar cambios.

No escribas código todavía.

Primero:
1. Resume lo que entendiste.
2. Identifica la tarea exacta del checklist.
3. Explica qué archivos planeas crear o modificar.
4. Señala cualquier contradicción o decisión pendiente.
5. Espera mi aprobación antes de implementar.
```

## **Instrucción para una tarea**

```
Implementa únicamente la tarea [ID de la tarea] definida en
docs/05-tasks-checklist.md.

Respeta el plan técnico y las reglas de commits.

Antes de editar:
1. Revisa los archivos relacionados.
2. Explica brevemente el plan.
3. No cambies archivos que no sean necesarios.
4. No implementes tareas posteriores.
5. No realices commits hasta que yo revise los cambios.
```

---

# **48\. Restricciones para Codex**

Codex no deberá:

* Implementar varias funcionalidades grandes al mismo tiempo.  
* Cambiar el stack tecnológico sin autorización.  
* Instalar dependencias sin explicar su necesidad.  
* Modificar documentación sin indicarlo.  
* Realizar commits automáticamente.  
* Hacer push.  
* Eliminar archivos importantes.  
* Cambiar migraciones existentes sin aprobación.  
* Implementar funcionalidades fuera del MVP.  
* Crear abstracciones innecesarias.  
* Ignorar errores de TypeScript o ESLint.  
* Utilizar `any` como solución rápida.  
* Guardar secretos en el repositorio.

---

# **49\. Revisión de cambios generados por IA**

Antes de aceptar cambios de Codex se deberá revisar:

```
git status
git diff
```

También se deberán ejecutar los comandos correspondientes.

Frontend:

```
pnpm --filter frontend lint
pnpm --filter frontend typecheck
pnpm --filter frontend test
pnpm --filter frontend build
```

Backend:

```
pnpm --filter backend lint
pnpm --filter backend test
pnpm --filter backend build
```

Los nombres exactos de los scripts se definirán durante la configuración.

No se deberá hacer commit de código que no se entiende.

---

# **50\. Dependencias**

Antes de instalar una dependencia se deberá responder:

1. ¿Qué problema resuelve?  
2. ¿Ya existe una herramienta instalada que haga lo mismo?  
3. ¿Está mantenida?  
4. ¿Es necesaria para el MVP?  
5. ¿Aumenta demasiado la complejidad?  
6. ¿Tiene riesgos de seguridad?  
7. ¿Puede resolverse con código sencillo?

Las dependencias deberán instalarse en el proyecto correcto.

Ejemplo:

```
pnpm --filter frontend add axios
pnpm --filter backend add @nestjs/passport
```

---

# **51\. Decisiones pendientes**

Algunas decisiones se resolverán durante el desarrollo.

## **Nombre de la plataforma**

Creati Learn.

## **Identidad visual**

Pendiente.

## **Servicio definitivo para videos**

Pendiente.

## **Servicio definitivo para PDFs y recursos**

Pendiente.

## **Servicio de correo**

Pendiente.

## **Proveedor definitivo de base de datos**

Propuesta inicial: Railway.

## **Diseño exacto del certificado**

Pendiente.

## **Dominio**

Pendiente.

Estas decisiones no deberán bloquear la documentación inicial.

---

# **52\. Alcance técnico del MVP**

El MVP incluirá técnicamente:

## **Configuración**

* Repositorio.  
* Workspace.  
* Frontend.  
* Backend.  
* PostgreSQL.  
* Prisma.  
* Variables de entorno.  
* Lint.  
* Formato.  
* Testing base.

## **Autenticación**

* Registro.  
* Login.  
* Refresh token.  
* Logout.  
* Recuperación de contraseña.  
* Roles.  
* Protección de rutas.

## **Cursos**

* Crear.  
* Editar.  
* Publicar.  
* Despublicar.  
* Consultar.  
* Filtrar.  
* Buscar.

## **Contenido**

* Módulos.  
* Lecciones.  
* Recursos.  
* Ordenamiento.  
* Videos mediante URL o proveedor definido.

## **Estudiantes**

* Inscripción sin pago real.  
* Acceso a lecciones.  
* Progreso.  
* Continuar curso.  
* Notas.  
* Comentarios.  
* Valoraciones.

## **Certificados**

* Generación.  
* Descarga.  
* Código único.  
* Validación pública.

## **Administración**

* Usuarios.  
* Roles.  
* Categorías.  
* Cursos.  
* Estadísticas básicas.

---

# **53\. Funcionalidades excluidas del MVP**

No se implementarán inicialmente:

* Pagos reales.  
* Cupones.  
* Afiliados.  
* Chat en tiempo real.  
* Notificaciones push.  
* Aplicación móvil.  
* Inteligencia artificial.  
* Evaluaciones avanzadas.  
* Clases en vivo.  
* Multiacademia.  
* Marca blanca.  
* Dominios personalizados.  
* Traducción automática.  
* Streaming propio de videos.  
* Microservicios.  
* Kubernetes.  
* Elasticsearch.  
* Arquitectura event-driven.

Estas funciones podrán agregarse después de completar y probar el MVP.

---

# **54\. Criterios técnicos de finalización**

El MVP podrá considerarse técnicamente terminado cuando:

* Frontend y backend estén desplegados.  
* La base de datos de producción funcione.  
* El registro y el login sean seguros.  
* Los roles estén protegidos.  
* Un instructor pueda crear y publicar un curso.  
* Un estudiante pueda inscribirse.  
* Un estudiante pueda consumir lecciones.  
* El progreso se guarde correctamente.  
* Un curso pueda marcarse como completado.  
* Se pueda generar y validar un certificado.  
* Un administrador pueda gestionar usuarios y categorías.  
* Las páginas principales sean responsive.  
* Los flujos críticos tengan pruebas.  
* No existan errores críticos de TypeScript o ESLint.  
* La documentación esté actualizada.  
* El README explique cómo ejecutar el proyecto.  
* Los secretos no estén en el repositorio.

---

# **55\. Cambios al plan técnico**

Cualquier cambio importante deberá documentarse.

Ejemplos:

* Cambiar NestJS por otro framework.  
* Cambiar Prisma por otro ORM.  
* Cambiar PostgreSQL.  
* Cambiar el sistema de autenticación.  
* Separar el proyecto en varios repositorios.  
* Introducir microservicios.  
* Cambiar el proveedor de videos.  
* Agregar pagos.

El cambio deberá incluir:

```
Decisión
Motivo
Alternativas consideradas
Impacto
Fecha
```

No se deberá modificar la arquitectura únicamente porque Codex sugiera una tecnología diferente.

---

# **56\. Definición de terminado del plan técnico**

Este documento podrá considerarse aprobado cuando:

* El stack principal esté definido.  
* La arquitectura general esté clara.  
* La estructura del repositorio esté definida.  
* Las responsabilidades de frontend y backend estén separadas.  
* La estrategia de autenticación esté documentada.  
* La comunicación mediante API esté definida.  
* La gestión de archivos tenga una estrategia inicial.  
* El testing esté planificado.  
* El despliegue tenga opciones definidas.  
* El flujo de Git esté establecido.  
* Las reglas para trabajar con Codex estén claras.  
* No existan contradicciones importantes con los documentos anteriores.
