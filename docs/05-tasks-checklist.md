# Checklist de desarrollo

## Información del documento

| Campo | Valor |
|---|---|
| Proyecto | Creati Learn |
| Documento | Checklist de desarrollo |
| Versión | 1.0 |
| Estado | Planeación |
| Autor | Juan Andrés Arias Tascón |

---

# 1. Objetivo

Este documento divide el desarrollo de la plataforma en tareas pequeñas, ordenadas y verificables.

Su propósito es:

- Evitar implementar demasiadas funcionalidades al mismo tiempo.
- Mantener un avance claro.
- Facilitar el trabajo con Codex.
- Realizar commits pequeños y descriptivos.
- Reducir errores.
- Poder pausar y continuar el proyecto sin perder contexto.
- Mantener el MVP dentro del alcance definido.

Cada tarea deberá revisarse antes de marcarse como completada.

---

# 2. Estado actual del proyecto

| Campo | Valor |
|---|---|
| Fase actual | Fase 1 — Repositorio y configuración general |
| Tarea actual | SET-001 — Crear el repositorio en GitHub |
| Próxima tarea recomendada | SET-002 — Clonar el repositorio localmente |
| Última actualización | 2026-06-30 |
| Responsable de actualización | Juan Andrés Arias Tascón / Codex |

## Cómo actualizar este tracker

- Cambiar la casilla de cada tarea cuando su estado cambie.
- Actualizar la tabla de estado actual al iniciar o cerrar una tarea.
- Agregar una nota breve debajo de la tarea si aparece un bloqueo o decisión importante.
- No marcar una tarea como completada hasta cumplir la definición de terminado.
- Mantener las tareas futuras en la sección posterior al MVP.

---

# 3. Convenciones

## Estados

```txt
[ ] Pendiente
[-] En progreso
[x] Completada
[!] Bloqueada
```

## **Prioridades**

| Prioridad | Descripción |
| ----- | ----- |
| P0 | Bloqueante |
| P1 | Necesaria para el MVP |
| P2 | Importante, pero no bloqueante |
| P3 | Mejora posterior |

## **Tipos de tarea**

| Prefijo | Tipo |
| ----- | ----- |
| DOC | Documentación |
| SET | Configuración |
| DB | Base de datos |
| API | Backend/API |
| WEB | Frontend |
| AUTH | Autenticación |
| COURSE | Cursos |
| CONTENT | Módulos, lecciones y recursos |
| ENROLL | Inscripciones |
| PROGRESS | Progreso |
| COMMENT | Comentarios |
| REVIEW | Valoraciones |
| CERT | Certificados |
| ADMIN | Administración |
| TEST | Pruebas |
| DEPLOY | Despliegue |
| QA | Revisión de calidad |

---

# **4\. Reglas de uso**

Antes de empezar una tarea:

1. Leer el objetivo de la tarea.  
2. Revisar los documentos relacionados.  
3. Identificar los archivos que se modificarán.  
4. Confirmar que no se está implementando una tarea futura.  
5. Pedirle a Codex un plan antes de editar.  
6. Revisar los cambios con `git diff`.  
7. Ejecutar las verificaciones correspondientes.  
8. Realizar el commit únicamente después de aprobar los cambios.  
9. Marcar la tarea como completada.  
10. Actualizar la documentación cuando sea necesario.

---

# 5. Resumen por fases

| Fase | Enfoque | Estado |
|---|---|---|
| Fase 0 | Planificación inicial | Completada |
| Fase 1 | Repositorio y configuración general | Pendiente |
| Fase 2 | Configuración del frontend | Pendiente |
| Fase 3 | Configuración del backend | Pendiente |
| Fase 4 | PostgreSQL y Prisma | Pendiente |
| Fase 5 | Base común del backend | Pendiente |
| Fase 6 | Diseño y estructura visual principal | Pendiente |
| Fase 7 | Autenticación backend | Pendiente |
| Fase 8 | Autenticación frontend | Pendiente |
| Fase 9 | Perfiles de usuario | Pendiente |
| Fase 10 | Categorías | Pendiente |
| Fase 11 | Cursos backend | Pendiente |
| Fase 12 | Cursos frontend público | Pendiente |
| Fase 13 | Panel del instructor | Pendiente |
| Fase 14 | Módulos del curso | Pendiente |
| Fase 15 | Lecciones | Pendiente |
| Fase 16 | Recursos y archivos | Pendiente |
| Fase 17 | Inscripciones | Pendiente |
| Fase 18 | Panel del estudiante | Pendiente |
| Fase 19 | Reproductor del curso | Pendiente |
| Fase 20 | Progreso del estudiante | Pendiente |
| Fase 21 | Notas personales | Pendiente |
| Fase 22 | Comentarios | Pendiente |
| Fase 23 | Valoraciones | Pendiente |
| Fase 24 | Certificados | Pendiente |
| Fase 25 | Administración de usuarios | Pendiente |
| Fase 26 | Administración de cursos | Pendiente |
| Fase 27 | Estadísticas básicas | Pendiente |
| Fase 28 | Pruebas del frontend | Pendiente |
| Fase 29 | Accesibilidad | Pendiente |
| Fase 30 | Responsive y experiencia de usuario | Pendiente |
| Fase 31 | SEO | Pendiente |
| Fase 32 | Seguridad | Pendiente |
| Fase 33 | Integración continua | Pendiente |
| Fase 34 | Despliegue | Pendiente |
| Fase 35 | Revisión final del MVP | Pendiente |
| Fase 36 | README final | Pendiente |

---

# **6\. Fase 0 — Planificación inicial**

## **Documentación**

- [x] **DOC-001 — Crear documento de requerimientos**
  * Prioridad: P0  
  * Archivo: `docs/01-requirements.md`  
- [x] **DOC-002 — Crear historias de usuario**
  * Prioridad: P0  
  * Archivo: `docs/02-user-stories.md`  
- [x] **DOC-003 — Crear modelo de base de datos**
  * Prioridad: P0  
  * Archivo: `docs/03-database-model.md`  
- [x] **DOC-004 — Crear plan técnico**
  * Prioridad: P0  
  * Archivo: `docs/04-technical-plan.md`  
- [x] **DOC-005 — Crear checklist de desarrollo**
  * Prioridad: P0  
  * Archivo: `docs/05-tasks-checklist.md`  
- [x] **DOC-006 — Crear reglas de commits y flujo Git**
  * Prioridad: P0  
  * Archivo: `docs/06-commit-rules.md`  
- [x] **DOC-007 — Definir nombre provisional del proyecto**
  * Prioridad: P2  
  * Resultado esperado:  
    * Nombre interno definido: Creati Learn.  
    * Nombre usado en README y documentación.  
    * No es necesario que sea el nombre comercial definitivo.  
- [x] **DOC-008 — Crear README inicial**
  * Prioridad: P1  
  * Debe incluir:  
    * Descripción del proyecto.  
    * Objetivo.  
    * Stack.  
    * Estado actual.  
    * Estructura del repositorio.  
    * Instrucciones de instalación pendientes.  
    * Enlace a la carpeta `docs`.

### **Commit sugerido**

```
docs(project): add initial planning documents
```

---

# **7\. Fase 1 — Repositorio y configuración general**

## **Repositorio**

- [ ] **SET-001 — Crear el repositorio en GitHub**
  * Prioridad: P0  
  * Configuración:  
    * Repositorio público.  
    * README inicial.  
    * Licencia pendiente de decidir.  
    * No incluir secretos.  
- [ ] **SET-002 — Clonar el repositorio localmente**
  * Prioridad: P0  
- [ ] **SET-003 — Crear rama `develop`**
  * Prioridad: P0  
- [x] **SET-004 — Crear carpeta `docs`**
  * Prioridad: P0  
- [x] **SET-005 — Agregar los seis documentos de planificación**
  * Prioridad: P0  
- [ ] **SET-006 — Crear `.gitignore` raíz**
  * Prioridad: P0  
  * Debe ignorar:  
    * `node_modules`  
    * `.env`  
    * `.env.local`  
    * archivos de build  
    * logs  
    * archivos del sistema  
    * archivos de VS Code innecesarios  
- [ ] **SET-007 — Crear `pnpm-workspace.yaml`**
  * Prioridad: P0  
- [ ] **SET-008 — Crear `package.json` en la raíz**
  * Prioridad: P1  
  * Debe incluir:  
    * Nombre del workspace.  
    * Scripts generales.  
    * Versión privada.  
    * Gestor de paquetes.  
- [ ] **SET-009 — Configurar versión de Node**
  * Prioridad: P1  
  * Crear uno de los siguientes:  
    * `.nvmrc`  
    * `.node-version`  
- [ ] **SET-010 — Crear `.editorconfig`**
  * Prioridad: P2

### **Verificación**

```
git status
pnpm --version
node --version
```

### **Commit sugerido**

```
chore(project): initialize repository workspace
```

---

# **8\. Fase 2 — Configuración del frontend**

## **Creación del proyecto**

- [ ] **WEB-001 — Crear aplicación Next.js**
  * Prioridad: P0  
  * Carpeta: `frontend`  
  * Configuración:  
    * TypeScript.  
    * App Router.  
    * Tailwind CSS.  
    * ESLint.  
    * Carpeta `src`.  
    * Alias `@`.  
- [ ] **WEB-002 — Verificar ejecución local**
  * Prioridad: P0  
  * Resultado esperado:  
    * Aplicación disponible en `http://localhost:3000`.  
- [ ] **WEB-003 — Eliminar contenido inicial innecesario**
  * Prioridad: P1  
- [ ] **WEB-004 — Configurar metadata inicial**
  * Prioridad: P2  
  * Incluir:  
    * Título provisional.  
    * Descripción.  
    * Idioma.  
- [ ] **WEB-005 — Crear estructura principal de carpetas**
  * Prioridad: P1

```
frontend/src/
├── app/
├── components/
├── features/
├── hooks/
├── lib/
├── services/
├── stores/
├── schemas/
├── types/
└── config/
```

- [ ] **WEB-006 — Configurar Prettier**
  * Prioridad: P1  
- [ ] **WEB-007 — Integrar Prettier con ESLint**
  * Prioridad: P1  
- [ ] **WEB-008 — Crear scripts de validación**
  * Prioridad: P1  
  * Scripts:  
    * `dev`  
    * `build`  
    * `start`  
    * `lint`  
    * `typecheck`  
    * `format`  
    * `format:check`  
- [ ] **WEB-009 — Crear `.env.example`**
  * Prioridad: P1

```
NEXT_PUBLIC_API_URL=http://localhost:4000/api/v1
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

- [ ] **WEB-010 — Instalar y configurar shadcn/ui**
  * Prioridad: P1  
- [ ] **WEB-011 — Agregar componentes UI base**
  * Prioridad: P1  
  * Componentes iniciales:  
    * Button.  
    * Input.  
    * Label.  
    * Textarea.  
    * Card.  
    * Dialog.  
    * Dropdown Menu.  
    * Sheet.  
    * Avatar.  
    * Badge.  
    * Progress.  
    * Skeleton.  
    * Alert.  
    * Form.  
- [ ] **WEB-012 — Instalar Lucide React**
  * Prioridad: P2  
- [ ] **WEB-013 — Configurar fuente principal**
  * Prioridad: P2  
- [ ] **WEB-014 — Crear estilos globales iniciales**
  * Prioridad: P1  
- [ ] **WEB-015 — Crear variables visuales base**
  * Prioridad: P2  
  * Incluir:  
    * Colores.  
    * Bordes.  
    * Radios.  
    * Espaciados.  
    * Fondo.  
    * Texto.  
    * Estados.

### **Verificación**

```
pnpm --filter frontend lint
pnpm --filter frontend typecheck
pnpm --filter frontend build
```

### **Commits sugeridos**

```
chore(frontend): initialize nextjs application
chore(frontend): configure linting and formatting
feat(ui): add base interface components
```

---

# **9\. Fase 3 — Configuración del backend**

## **Creación del proyecto**

- [ ] **API-001 — Crear aplicación NestJS**
  * Prioridad: P0  
  * Carpeta: `backend`.  
- [ ] **API-002 — Verificar ejecución local**
  * Prioridad: P0  
  * Resultado esperado:  
    * API disponible en `http://localhost:4000`.  
- [ ] **API-003 — Cambiar puerto a 4000**
  * Prioridad: P1  
- [ ] **API-004 — Configurar prefijo global**
  * Prioridad: P1

```
/api/v1
```

- [ ] **API-005 — Crear estructura inicial de carpetas**
  * Prioridad: P1

```
backend/src/
├── common/
├── config/
├── database/
├── modules/
├── app.module.ts
└── main.ts
```

- [ ] **API-006 — Configurar variables de entorno**
  * Prioridad: P0  
  * Instalar y configurar `@nestjs/config`.  
- [ ] **API-007 — Crear `.env.example`**
  * Prioridad: P1  
- [ ] **API-008 — Crear validación de variables de entorno**
  * Prioridad: P1  
- [ ] **API-009 — Configurar ValidationPipe global**
  * Prioridad: P0  
  * Opciones:  
    * `whitelist`  
    * `forbidNonWhitelisted`  
    * `transform`  
- [ ] **API-010 — Configurar CORS**
  * Prioridad: P0  
  * Permitir:  
    * `http://localhost:3000`  
    * credenciales.  
- [ ] **API-011 — Configurar Helmet**
  * Prioridad: P1  
- [ ] **API-012 — Configurar rate limiting**
  * Prioridad: P2  
- [ ] **API-013 — Configurar Prettier y ESLint**
  * Prioridad: P1  
- [ ] **API-014 — Crear scripts de validación**
  * Prioridad: P1  
  * Scripts:  
    * `start:dev`  
    * `build`  
    * `lint`  
    * `typecheck`  
    * `test`  
    * `test:e2e`  
- [ ] **API-015 — Configurar Swagger**
  * Prioridad: P1  
  * Ruta:  
    * `/api/docs`  
- [ ] **API-016 — Crear endpoint de salud**
  * Prioridad: P1

```
GET /api/v1/health
```

### **Verificación**

```
pnpm --filter backend lint
pnpm --filter backend typecheck
pnpm --filter backend test
pnpm --filter backend build
```

### **Commits sugeridos**

```
chore(backend): initialize nestjs application
chore(backend): configure environment and validation
feat(api): add health endpoint and swagger
```

---

# **10\. Fase 4 — PostgreSQL y Prisma**

## **Configuración**

- [ ] **DB-001 — Definir proveedor local de PostgreSQL**
  * Prioridad: P0  
  * Opciones:  
    * Docker.  
    * PostgreSQL local.  
    * Railway.  
    * Neon.  
- [ ] **DB-002 — Crear base de datos de desarrollo**
  * Prioridad: P0  
- [ ] **DB-003 — Instalar Prisma**
  * Prioridad: P0  
- [ ] **DB-004 — Inicializar Prisma**
  * Prioridad: P0  
- [ ] **DB-005 — Configurar `DATABASE_URL`**
  * Prioridad: P0  
- [ ] **DB-006 — Crear PrismaService**
  * Prioridad: P0  
- [ ] **DB-007 — Crear PrismaModule**
  * Prioridad: P0  
- [ ] **DB-008 — Registrar PrismaModule**
  * Prioridad: P0

## **Enums**

- [ ] **DB-009 — Crear enum `UserRole`**
- [ ] **DB-010 — Crear enum `UserStatus`**
- [ ] **DB-011 — Crear enum `CourseStatus`**
- [ ] **DB-012 — Crear enum `CourseLevel`**
- [ ] **DB-013 — Crear enum `LessonType`**
- [ ] **DB-014 — Crear enum `ResourceType`**
- [ ] **DB-015 — Crear enum `EnrollmentStatus`**

## **Modelos principales**

- [ ] **DB-016 — Crear modelo `User`**
- [ ] **DB-017 — Crear modelo `UserSession`**
- [ ] **DB-018 — Crear modelo `PasswordResetToken`**
- [ ] **DB-019 — Crear modelo `Category`**
- [ ] **DB-020 — Crear modelo `Course`**
- [ ] **DB-021 — Crear modelo `CourseModule`**
- [ ] **DB-022 — Crear modelo `Lesson`**
- [ ] **DB-023 — Crear modelo `LessonResource`**
- [ ] **DB-024 — Crear modelo `Enrollment`**
- [ ] **DB-025 — Crear modelo `LessonProgress`**
- [ ] **DB-026 — Crear modelo `StudentNote`**
- [ ] **DB-027 — Crear modelo `LessonComment`**
- [ ] **DB-028 — Crear modelo `CourseReview`**
- [ ] **DB-029 — Crear modelo `Certificate`**

## **Migraciones**

- [ ] **DB-030 — Revisar relaciones del schema**
  * Prioridad: P0  
- [ ] **DB-031 — Ejecutar formato de Prisma**
  * Prioridad: P0

```
pnpm --filter backend prisma format
```

- [ ] **DB-032 — Validar schema**
  * Prioridad: P0

```
pnpm --filter backend prisma validate
```

- [ ] **DB-033 — Crear migración inicial**
  * Prioridad: P0  
- [ ] **DB-034 — Generar Prisma Client**
  * Prioridad: P0  
- [ ] **DB-035 — Abrir Prisma Studio**
  * Prioridad: P1  
- [ ] **DB-036 — Crear archivo seed**
  * Prioridad: P1  
- [ ] **DB-037 — Crear usuario administrador inicial**
  * Prioridad: P1  
  * La contraseña debe provenir de una variable de entorno.  
- [ ] **DB-038 — Crear categorías iniciales**
  * Prioridad: P1  
  * Fotografía.  
  * Marketing digital.  
  * Edición de video.  
  * Manualidades.  
  * Belleza.  
  * Cejas y pestañas.  
  * Diseño.  
  * Emprendimiento.  
- [ ] **DB-039 — Ejecutar seed**
  * Prioridad: P1

### **Verificación**

```
pnpm --filter backend prisma validate
pnpm --filter backend prisma generate
pnpm --filter backend prisma studio
```

### **Commits sugeridos**

```
feat(database): configure prisma and postgresql
feat(database): add initial platform schema
feat(database): add initial seed data
```

---

# **11\. Fase 5 — Base común del backend**

## **Utilidades generales**

- [ ] **API-017 — Crear decorador para usuario autenticado**
  * Prioridad: P1  
- [ ] **API-018 — Crear decorador de roles**
  * Prioridad: P1  
- [ ] **API-019 — Crear guard JWT**
  * Prioridad: P0  
- [ ] **API-020 — Crear guard de roles**
  * Prioridad: P0  
- [ ] **API-021 — Crear filtro global de excepciones**
  * Prioridad: P2  
- [ ] **API-022 — Definir formato estándar de respuestas**
  * Prioridad: P1  
- [ ] **API-023 — Crear utilidad de paginación**
  * Prioridad: P1  
- [ ] **API-024 — Crear DTO de paginación**
  * Prioridad: P1  
- [ ] **API-025 — Crear DTO de búsqueda básica**
  * Prioridad: P2  
- [ ] **API-026 — Crear constantes globales**
  * Prioridad: P2  
- [ ] **API-027 — Crear manejo básico de soft delete**
  * Prioridad: P1

### **Commit sugerido**

```
feat(api): add shared guards decorators and pagination
```

---

# **12\. Fase 6 — Diseño y estructura visual principal**

## **Layout público**

- [ ] **WEB-016 — Crear layout público**
  * Prioridad: P1  
- [ ] **WEB-017 — Crear navbar pública**
  * Prioridad: P1  
- [ ] **WEB-018 — Crear menú responsive**
  * Prioridad: P1  
- [ ] **WEB-019 — Crear footer**
  * Prioridad: P2  
- [ ] **WEB-020 — Crear contenedor reutilizable**
  * Prioridad: P1  
- [ ] **WEB-021 — Crear componente de título de sección**
  * Prioridad: P2  
- [ ] **WEB-022 — Crear componente de estado vacío**
  * Prioridad: P1  
- [ ] **WEB-023 — Crear componente de error**
  * Prioridad: P1  
- [ ] **WEB-024 — Crear componente de carga**
  * Prioridad: P1  
- [ ] **WEB-025 — Crear página 404**
  * Prioridad: P2  
- [ ] **WEB-026 — Crear página de error general**
  * Prioridad: P2

## **Landing inicial**

- [ ] **WEB-027 — Crear hero principal**
  * Prioridad: P1  
- [ ] **WEB-028 — Crear sección de categorías**
  * Prioridad: P1  
- [ ] **WEB-029 — Crear sección de cursos destacados**
  * Prioridad: P1  
- [ ] **WEB-030 — Crear sección de beneficios**
  * Prioridad: P2  
- [ ] **WEB-031 — Crear sección para instructores**
  * Prioridad: P2  
- [ ] **WEB-032 — Crear sección de testimonios estáticos**
  * Prioridad: P3  
- [ ] **WEB-033 — Crear sección de preguntas frecuentes**
  * Prioridad: P2  
- [ ] **WEB-034 — Validar diseño responsive de la landing**
  * Prioridad: P1

### **Commits sugeridos**

```
feat(layout): add public navigation and footer
feat(home): add landing page hero and sections
fix(home): improve responsive landing layout
```

---

# **13\. Fase 7 — Autenticación backend**

## **Módulo de usuarios**

- [ ] **AUTH-001 — Crear módulo de usuarios**
  * Prioridad: P0  
- [ ] **AUTH-002 — Crear UsersService**
  * Prioridad: P0  
- [ ] **AUTH-003 — Crear búsqueda de usuario por correo**
  * Prioridad: P0  
- [ ] **AUTH-004 — Crear búsqueda de usuario por ID**
  * Prioridad: P0  
- [ ] **AUTH-005 — Excluir `password_hash` de respuestas**
  * Prioridad: P0

## **Registro**

- [ ] **AUTH-006 — Crear módulo de autenticación**
  * Prioridad: P0  
- [ ] **AUTH-007 — Instalar y configurar Argon2**
  * Prioridad: P0  
- [ ] **AUTH-008 — Crear DTO de registro**
  * Prioridad: P0  
- [ ] **AUTH-009 — Validar correo único**
  * Prioridad: P0  
- [ ] **AUTH-010 — Cifrar contraseña**
  * Prioridad: P0  
- [ ] **AUTH-011 — Crear usuario con rol estudiante**
  * Prioridad: P0  
- [ ] **AUTH-012 — Crear endpoint de registro**
  * Prioridad: P0

```
POST /api/v1/auth/register
```

## **Inicio de sesión**

- [ ] **AUTH-013 — Crear DTO de login**
  * Prioridad: P0  
- [ ] **AUTH-014 — Validar credenciales**
  * Prioridad: P0  
- [ ] **AUTH-015 — Validar estado del usuario**
  * Prioridad: P0  
- [ ] **AUTH-016 — Generar access token**
  * Prioridad: P0  
- [ ] **AUTH-017 — Generar refresh token**
  * Prioridad: P0  
- [ ] **AUTH-018 — Guardar hash de refresh token**
  * Prioridad: P0  
- [ ] **AUTH-019 — Configurar cookies**
  * Prioridad: P0  
- [ ] **AUTH-020 — Crear endpoint de login**
  * Prioridad: P0

```
POST /api/v1/auth/login
```

## **Sesión**

- [ ] **AUTH-021 — Crear endpoint de perfil autenticado**
  * Prioridad: P0

```
GET /api/v1/auth/me
```

- [ ] **AUTH-022 — Crear estrategia JWT**
  * Prioridad: P0  
- [ ] **AUTH-023 — Crear estrategia de refresh token**
  * Prioridad: P0  
- [ ] **AUTH-024 — Crear endpoint de renovación**
  * Prioridad: P0

```
POST /api/v1/auth/refresh
```

- [ ] **AUTH-025 — Crear endpoint de logout**
  * Prioridad: P0

```
POST /api/v1/auth/logout
```

- [ ] **AUTH-026 — Revocar sesión al cerrar sesión**
  * Prioridad: P0  
- [ ] **AUTH-027 — Eliminar cookies al cerrar sesión**
  * Prioridad: P0

## **Recuperación de contraseña**

- [ ] **AUTH-028 — Crear DTO de solicitud de recuperación**
  * Prioridad: P2  
- [ ] **AUTH-029 — Crear token seguro de recuperación**
  * Prioridad: P2  
- [ ] **AUTH-030 — Guardar hash del token**
  * Prioridad: P2  
- [ ] **AUTH-031 — Crear endpoint de solicitud**
  * Prioridad: P2  
- [ ] **AUTH-032 — Crear DTO de restablecimiento**
  * Prioridad: P2  
- [ ] **AUTH-033 — Validar expiración y uso del token**
  * Prioridad: P2  
- [ ] **AUTH-034 — Actualizar contraseña**
  * Prioridad: P2  
- [ ] **AUTH-035 — Revocar sesiones antiguas**
  * Prioridad: P2

### **Pruebas**

- [ ] **TEST-001 — Probar registro exitoso**
- [ ] **TEST-002 — Probar correo duplicado**
- [ ] **TEST-003 — Probar login correcto**
- [ ] **TEST-004 — Probar credenciales incorrectas**
- [ ] **TEST-005 — Probar usuario suspendido**
- [ ] **TEST-006 — Probar refresh token**
- [ ] **TEST-007 — Probar logout**

### **Commits sugeridos**

```
feat(auth): add user registration
feat(auth): add login and secure session cookies
feat(auth): add token refresh and logout
test(auth): add authentication service tests
```

---

# **14\. Fase 8 — Autenticación frontend**

## **Configuración**

- [ ] **WEB-035 — Instalar Axios**
  * Prioridad: P1  
- [ ] **WEB-036 — Crear cliente HTTP**
  * Prioridad: P0  
  * Debe incluir:  
    * URL base.  
    * Credenciales.  
    * Manejo básico de errores.  
- [ ] **WEB-037 — Configurar TanStack Query**
  * Prioridad: P0  
- [ ] **WEB-038 — Crear Query Provider**
  * Prioridad: P0  
- [ ] **WEB-039 — Crear servicio de autenticación**
  * Prioridad: P0

## **Registro**

- [ ] **WEB-040 — Crear esquema Zod de registro**
  * Prioridad: P0  
- [ ] **WEB-041 — Crear formulario de registro**
  * Prioridad: P0  
- [ ] **WEB-042 — Mostrar validaciones del formulario**
  * Prioridad: P0  
- [ ] **WEB-043 — Conectar formulario con la API**
  * Prioridad: P0  
- [ ] **WEB-044 — Manejar estado de carga**
  * Prioridad: P1  
- [ ] **WEB-045 — Manejar errores del servidor**
  * Prioridad: P0  
- [ ] **WEB-046 — Redirigir después del registro**
  * Prioridad: P0

## **Login**

- [ ] **WEB-047 — Crear esquema Zod de login**
  * Prioridad: P0  
- [ ] **WEB-048 — Crear formulario de login**
  * Prioridad: P0  
- [ ] **WEB-049 — Conectar login con la API**
  * Prioridad: P0  
- [ ] **WEB-050 — Obtener usuario autenticado**
  * Prioridad: P0  
- [ ] **WEB-051 — Crear hook `useCurrentUser`**
  * Prioridad: P0  
- [ ] **WEB-052 — Redirigir según rol**
  * Prioridad: P0  
- [ ] **WEB-053 — Crear acción de logout**
  * Prioridad: P0  
- [ ] **WEB-054 — Actualizar navbar según sesión**
  * Prioridad: P1  
- [ ] **WEB-055 — Crear menú de usuario**
  * Prioridad: P1

## **Protección de rutas**

- [ ] **WEB-056 — Proteger rutas de estudiante**
  * Prioridad: P0  
- [ ] **WEB-057 — Proteger rutas de instructor**
  * Prioridad: P0  
- [ ] **WEB-058 — Proteger rutas de administrador**
  * Prioridad: P0  
- [ ] **WEB-059 — Crear página de acceso denegado**
  * Prioridad: P1

### **Commits sugeridos**

```
feat(auth): add registration interface
feat(auth): add login and session handling
feat(auth): protect dashboard routes by role
```

---

# **15\. Fase 9 — Perfiles de usuario**

## **Backend**

- [ ] **API-028 — Crear DTO de actualización de perfil**
  * Prioridad: P1  
- [ ] **API-029 — Crear endpoint para actualizar perfil**
  * Prioridad: P1

```
PATCH /api/v1/users/me
```

- [ ] **API-030 — Crear endpoint para cambiar contraseña**
  * Prioridad: P2  
- [ ] **API-031 — Validar contraseña actual**
  * Prioridad: P2  
- [ ] **API-032 — Actualizar contraseña cifrada**
  * Prioridad: P2  
- [ ] **API-033 — Revocar sesiones anteriores**
  * Prioridad: P2

## **Frontend**

- [ ] **WEB-060 — Crear página de perfil**
  * Prioridad: P1  
- [ ] **WEB-061 — Mostrar datos del usuario**
  * Prioridad: P1  
- [ ] **WEB-062 — Crear formulario de edición**
  * Prioridad: P1  
- [ ] **WEB-063 — Crear carga de avatar provisional**
  * Prioridad: P2  
- [ ] **WEB-064 — Crear formulario de cambio de contraseña**
  * Prioridad: P2  
- [ ] **WEB-065 — Mostrar confirmaciones y errores**
  * Prioridad: P1

### **Commits sugeridos**

```
feat(profile): add user profile update
feat(profile): add password change flow
```

---

# **16\. Fase 10 — Categorías**

## **Backend**

- [ ] **ADMIN-001 — Crear módulo de categorías**
  * Prioridad: P1  
- [ ] **ADMIN-002 — Crear DTO para categoría**
  * Prioridad: P1  
- [ ] **ADMIN-003 — Crear categoría**
  * Prioridad: P1  
- [ ] **ADMIN-004 — Listar categorías públicas**
  * Prioridad: P1  
- [ ] **ADMIN-005 — Listar categorías para administrador**
  * Prioridad: P1  
- [ ] **ADMIN-006 — Actualizar categoría**
  * Prioridad: P1  
- [ ] **ADMIN-007 — Activar o desactivar categoría**
  * Prioridad: P1  
- [ ] **ADMIN-008 — Validar nombre y slug únicos**
  * Prioridad: P1  
- [ ] **ADMIN-009 — Proteger escritura con rol administrador**
  * Prioridad: P0

## **Frontend público**

- [ ] **WEB-066 — Consumir categorías desde la API**
  * Prioridad: P1  
- [ ] **WEB-067 — Mostrar categorías en la landing**
  * Prioridad: P1  
- [ ] **WEB-068 — Crear página por categoría**
  * Prioridad: P2

## **Frontend administrador**

- [ ] **ADMIN-010 — Crear tabla de categorías**
  * Prioridad: P1  
- [ ] **ADMIN-011 — Crear formulario de categoría**
  * Prioridad: P1  
- [ ] **ADMIN-012 — Crear edición de categoría**
  * Prioridad: P1  
- [ ] **ADMIN-013 — Crear acción de activación**
  * Prioridad: P1  
- [ ] **ADMIN-014 — Crear acción de desactivación**
  * Prioridad: P1

### **Commits sugeridos**

```
feat(categories): add category management API
feat(categories): display public course categories
feat(admin): add category management interface
```

---

# **17\. Fase 11 — Cursos backend**

## **Módulo**

- [ ] **COURSE-001 — Crear módulo de cursos**
  * Prioridad: P0  
- [ ] **COURSE-002 — Crear DTO para crear curso**
  * Prioridad: P0  
- [ ] **COURSE-003 — Crear DTO para actualizar curso**
  * Prioridad: P0  
- [ ] **COURSE-004 — Crear DTO de filtros**
  * Prioridad: P1

## **Creación y edición**

- [ ] **COURSE-005 — Crear curso como borrador**
  * Prioridad: P0  
- [ ] **COURSE-006 — Validar rol de instructor**
  * Prioridad: P0  
- [ ] **COURSE-007 — Validar categoría activa**
  * Prioridad: P0  
- [ ] **COURSE-008 — Generar slug único**
  * Prioridad: P1  
- [ ] **COURSE-009 — Editar curso propio**
  * Prioridad: P0  
- [ ] **COURSE-010 — Verificar propiedad del curso**
  * Prioridad: P0  
- [ ] **COURSE-011 — Implementar eliminación lógica**
  * Prioridad: P1

## **Consulta pública**

- [ ] **COURSE-012 — Listar cursos publicados**
  * Prioridad: P0  
- [ ] **COURSE-013 — Implementar paginación**
  * Prioridad: P1  
- [ ] **COURSE-014 — Implementar búsqueda**
  * Prioridad: P1  
- [ ] **COURSE-015 — Implementar filtro por categoría**
  * Prioridad: P1  
- [ ] **COURSE-016 — Implementar filtro por nivel**
  * Prioridad: P1  
- [ ] **COURSE-017 — Implementar ordenamiento**
  * Prioridad: P2  
- [ ] **COURSE-018 — Obtener curso público por slug**
  * Prioridad: P0

## **Consulta privada**

- [ ] **COURSE-019 — Listar cursos del instructor**
  * Prioridad: P0  
- [ ] **COURSE-020 — Obtener curso propio por ID**
  * Prioridad: P0  
- [ ] **COURSE-021 — Listar todos los cursos para administrador**
  * Prioridad: P1

## **Publicación**

- [ ] **COURSE-022 — Crear validación para publicar**
  * Prioridad: P0  
  * Debe comprobar:  
    * Título.  
    * Descripción.  
    * Categoría.  
    * Portada.  
    * Al menos un módulo.  
    * Al menos una lección.  
- [ ] **COURSE-023 — Crear endpoint para publicar**
  * Prioridad: P0  
- [ ] **COURSE-024 — Registrar fecha de publicación**
  * Prioridad: P0  
- [ ] **COURSE-025 — Crear endpoint para despublicar**
  * Prioridad: P1

### **Pruebas**

- [ ] **TEST-008 — Probar creación de curso**
- [ ] **TEST-009 — Probar propiedad de curso**
- [ ] **TEST-010 — Probar listado público**
- [ ] **TEST-011 — Probar filtros**
- [ ] **TEST-012 — Probar publicación inválida**
- [ ] **TEST-013 — Probar publicación válida**

### **Commits sugeridos**

```
feat(courses): add course creation and editing
feat(courses): add public catalog queries
feat(courses): add publish and unpublish actions
test(courses): add course service tests
```

---

# **18\. Fase 12 — Cursos frontend público**

## **Catálogo**

- [ ] **WEB-069 — Crear tipos de curso**
  * Prioridad: P1  
- [ ] **WEB-070 — Crear servicio de cursos**
  * Prioridad: P0  
- [ ] **WEB-071 — Crear hook de catálogo**
  * Prioridad: P0  
- [ ] **WEB-072 — Crear componente CourseCard**
  * Prioridad: P0  
- [ ] **WEB-073 — Crear grid de cursos**
  * Prioridad: P0  
- [ ] **WEB-074 — Crear skeleton de CourseCard**
  * Prioridad: P1  
- [ ] **WEB-075 — Crear página de catálogo**
  * Prioridad: P0  
- [ ] **WEB-076 — Crear buscador**
  * Prioridad: P1  
- [ ] **WEB-077 — Crear filtro de categoría**
  * Prioridad: P1  
- [ ] **WEB-078 — Crear filtro de nivel**
  * Prioridad: P1  
- [ ] **WEB-079 — Crear ordenamiento**
  * Prioridad: P2  
- [ ] **WEB-080 — Crear paginación**
  * Prioridad: P1  
- [ ] **WEB-081 — Sincronizar filtros con URL**
  * Prioridad: P2  
- [ ] **WEB-082 — Crear estado sin resultados**
  * Prioridad: P1

## **Detalle**

- [ ] **WEB-083 — Crear página de detalle por slug**
  * Prioridad: P0  
- [ ] **WEB-084 — Mostrar portada**
  * Prioridad: P0  
- [ ] **WEB-085 — Mostrar descripción**
  * Prioridad: P0  
- [ ] **WEB-086 — Mostrar objetivos**
  * Prioridad: P1  
- [ ] **WEB-087 — Mostrar requisitos**
  * Prioridad: P1  
- [ ] **WEB-088 — Mostrar público objetivo**
  * Prioridad: P2  
- [ ] **WEB-089 — Mostrar información del instructor**
  * Prioridad: P1  
- [ ] **WEB-090 — Mostrar contenido del curso**
  * Prioridad: P0  
- [ ] **WEB-091 — Bloquear lecciones privadas**
  * Prioridad: P0  
- [ ] **WEB-092 — Mostrar lecciones de vista previa**
  * Prioridad: P2  
- [ ] **WEB-093 — Crear CTA de inscripción**
  * Prioridad: P0  
- [ ] **WEB-094 — Validar detalle responsive**
  * Prioridad: P1

### **Commits sugeridos**

```
feat(catalog): add course listing and filters
feat(courses): add public course detail page
fix(courses): improve responsive course detail
```

---

# **19\. Fase 13 — Panel del instructor**

## **Layout**

- [ ] **WEB-095 — Crear layout de instructor**
  * Prioridad: P0  
- [ ] **WEB-096 — Crear sidebar de instructor**
  * Prioridad: P0  
- [ ] **WEB-097 — Crear header del dashboard**
  * Prioridad: P1  
- [ ] **WEB-098 — Crear navegación responsive**
  * Prioridad: P1

## **Dashboard**

- [ ] **WEB-099 — Crear página principal del instructor**
  * Prioridad: P1  
- [ ] **WEB-100 — Mostrar cantidad de cursos**
  * Prioridad: P2  
- [ ] **WEB-101 — Mostrar cantidad de estudiantes**
  * Prioridad: P2  
- [ ] **WEB-102 — Mostrar cursos recientes**
  * Prioridad: P1

## **Gestión de cursos**

- [ ] **WEB-103 — Crear lista de cursos del instructor**
  * Prioridad: P0  
- [ ] **WEB-104 — Mostrar estado de cada curso**
  * Prioridad: P0  
- [ ] **WEB-105 — Crear menú de acciones**
  * Prioridad: P1  
- [ ] **WEB-106 — Crear esquema de curso**
  * Prioridad: P0  
- [ ] **WEB-107 — Crear formulario de curso**
  * Prioridad: P0  
- [ ] **WEB-108 — Crear página de nuevo curso**
  * Prioridad: P0  
- [ ] **WEB-109 — Conectar creación con la API**
  * Prioridad: P0  
- [ ] **WEB-110 — Crear página de edición**
  * Prioridad: P0  
- [ ] **WEB-111 — Precargar datos del curso**
  * Prioridad: P0  
- [ ] **WEB-112 — Conectar actualización con la API**
  * Prioridad: P0  
- [ ] **WEB-113 — Crear acción de eliminar**
  * Prioridad: P1  
- [ ] **WEB-114 — Crear diálogo de confirmación**
  * Prioridad: P1  
- [ ] **WEB-115 — Crear acción de publicar**
  * Prioridad: P0  
- [ ] **WEB-116 — Mostrar errores de publicación**
  * Prioridad: P0  
- [ ] **WEB-117 — Crear acción de despublicar**
  * Prioridad: P1

### **Commits sugeridos**

```
feat(instructor): add instructor dashboard layout
feat(instructor): add course management list
feat(instructor): add course creation form
feat(instructor): add course editing and publishing
```

---

# **20\. Fase 14 — Módulos del curso**

## **Backend**

- [ ] **CONTENT-001 — Crear módulo de secciones del curso**
  * Prioridad: P0  
- [ ] **CONTENT-002 — Crear DTO para módulo**
  * Prioridad: P0  
- [ ] **CONTENT-003 — Crear módulo en un curso**
  * Prioridad: P0  
- [ ] **CONTENT-004 — Listar módulos de un curso**
  * Prioridad: P0  
- [ ] **CONTENT-005 — Editar módulo**
  * Prioridad: P0  
- [ ] **CONTENT-006 — Eliminar módulo lógicamente**
  * Prioridad: P1  
- [ ] **CONTENT-007 — Validar propiedad**
  * Prioridad: P0  
- [ ] **CONTENT-008 — Asignar posición automáticamente**
  * Prioridad: P1  
- [ ] **CONTENT-009 — Reordenar módulos**
  * Prioridad: P1  
- [ ] **CONTENT-010 — Usar transacción al reordenar**
  * Prioridad: P1

## **Frontend**

- [ ] **WEB-118 — Crear editor de contenido del curso**
  * Prioridad: P0  
- [ ] **WEB-119 — Mostrar lista de módulos**
  * Prioridad: P0  
- [ ] **WEB-120 — Crear formulario de módulo**
  * Prioridad: P0  
- [ ] **WEB-121 — Crear módulo**
  * Prioridad: P0  
- [ ] **WEB-122 — Editar módulo**
  * Prioridad: P0  
- [ ] **WEB-123 — Eliminar módulo**
  * Prioridad: P1  
- [ ] **WEB-124 — Agregar confirmación de eliminación**
  * Prioridad: P1  
- [ ] **WEB-125 — Implementar ordenamiento**
  * Prioridad: P1  
- [ ] **WEB-126 — Mostrar estado vacío**
  * Prioridad: P1

### **Commits sugeridos**

```
feat(content): add course module API
feat(instructor): add course module editor
feat(content): add module reordering
```

---

# **21\. Fase 15 — Lecciones**

## **Backend**

- [ ] **CONTENT-011 — Crear módulo de lecciones**
  * Prioridad: P0  
- [ ] **CONTENT-012 — Crear DTO de lección**
  * Prioridad: P0  
- [ ] **CONTENT-013 — Crear lección**
  * Prioridad: P0  
- [ ] **CONTENT-014 — Listar lecciones por módulo**
  * Prioridad: P0  
- [ ] **CONTENT-015 — Editar lección**
  * Prioridad: P0  
- [ ] **CONTENT-016 — Eliminar lección lógicamente**
  * Prioridad: P1  
- [ ] **CONTENT-017 — Validar tipo de lección**
  * Prioridad: P0  
- [ ] **CONTENT-018 — Validar video para tipo VIDEO**
  * Prioridad: P0  
- [ ] **CONTENT-019 — Validar texto para tipo TEXT**
  * Prioridad: P0  
- [ ] **CONTENT-020 — Asignar posición automáticamente**
  * Prioridad: P1  
- [ ] **CONTENT-021 — Reordenar lecciones**
  * Prioridad: P1  
- [ ] **CONTENT-022 — Marcar lección como vista previa**
  * Prioridad: P2

## **Frontend**

- [ ] **WEB-127 — Mostrar lecciones dentro del módulo**
  * Prioridad: P0  
- [ ] **WEB-128 — Crear formulario de lección**
  * Prioridad: P0  
- [ ] **WEB-129 — Permitir seleccionar tipo**
  * Prioridad: P0  
- [ ] **WEB-130 — Mostrar campos según tipo**
  * Prioridad: P0  
- [ ] **WEB-131 — Crear lección**
  * Prioridad: P0  
- [ ] **WEB-132 — Editar lección**
  * Prioridad: P0  
- [ ] **WEB-133 — Eliminar lección**
  * Prioridad: P1  
- [ ] **WEB-134 — Reordenar lecciones**
  * Prioridad: P1  
- [ ] **WEB-135 — Configurar vista previa**
  * Prioridad: P2

### **Commits sugeridos**

```
feat(lessons): add lesson management API
feat(instructor): add lesson editor
feat(lessons): add lesson ordering and preview
```

---

# **22\. Fase 16 — Recursos y archivos**

## **Decisión técnica**

- [ ] **CONTENT-023 — Elegir proveedor de imágenes**
  * Prioridad: P1  
- [ ] **CONTENT-024 — Elegir proveedor de recursos**
  * Prioridad: P1  
- [ ] **CONTENT-025 — Definir estrategia inicial para videos**
  * Prioridad: P0

## **Backend**

- [ ] **CONTENT-026 — Crear módulo de uploads**
  * Prioridad: P1  
- [ ] **CONTENT-027 — Validar tipos de imagen**
  * Prioridad: P1  
- [ ] **CONTENT-028 — Validar tamaños**
  * Prioridad: P1  
- [ ] **CONTENT-029 — Crear carga de portada**
  * Prioridad: P1  
- [ ] **CONTENT-030 — Crear carga de avatar**
  * Prioridad: P2  
- [ ] **CONTENT-031 — Crear módulo de recursos**
  * Prioridad: P1  
- [ ] **CONTENT-032 — Crear recurso de lección**
  * Prioridad: P1  
- [ ] **CONTENT-033 — Eliminar recurso**
  * Prioridad: P1  
- [ ] **CONTENT-034 — Verificar acceso privado**
  * Prioridad: P0

## **Frontend**

- [ ] **WEB-136 — Crear componente de carga de imagen**
  * Prioridad: P1  
- [ ] **WEB-137 — Integrar portada del curso**
  * Prioridad: P1  
- [ ] **WEB-138 — Crear formulario de recurso**
  * Prioridad: P1  
- [ ] **WEB-139 — Mostrar recursos de la lección**
  * Prioridad: P1  
- [ ] **WEB-140 — Crear acción de eliminar recurso**
  * Prioridad: P1  
- [ ] **WEB-141 — Mostrar progreso de subida**
  * Prioridad: P2

### **Commits sugeridos**

```
feat(uploads): add course cover upload
feat(resources): add lesson resource management
```

---

# **23\. Fase 17 — Inscripciones**

## **Backend**

- [ ] **ENROLL-001 — Crear módulo de inscripciones**
  * Prioridad: P0  
- [ ] **ENROLL-002 — Crear inscripción gratuita**
  * Prioridad: P0  
- [ ] **ENROLL-003 — Evitar inscripción duplicada**
  * Prioridad: P0  
- [ ] **ENROLL-004 — Validar curso publicado**
  * Prioridad: P0  
- [ ] **ENROLL-005 — Listar inscripciones del estudiante**
  * Prioridad: P0  
- [ ] **ENROLL-006 — Obtener inscripción por curso**
  * Prioridad: P0  
- [ ] **ENROLL-007 — Listar estudiantes del curso**
  * Prioridad: P1  
- [ ] **ENROLL-008 — Validar propiedad del instructor**
  * Prioridad: P0

## **Frontend**

- [ ] **WEB-142 — Conectar CTA de inscripción**
  * Prioridad: P0  
- [ ] **WEB-143 — Pedir login cuando sea necesario**
  * Prioridad: P0  
- [ ] **WEB-144 — Mostrar confirmación de inscripción**
  * Prioridad: P0  
- [ ] **WEB-145 — Cambiar CTA cuando ya está inscrito**
  * Prioridad: P0  
- [ ] **WEB-146 — Redirigir al contenido**
  * Prioridad: P0

### **Pruebas**

- [ ] **TEST-014 — Probar inscripción exitosa**
- [ ] **TEST-015 — Probar inscripción duplicada**
- [ ] **TEST-016 — Probar curso no publicado**
- [ ] **TEST-017 — Probar listado del estudiante**

### **Commits sugeridos**

```
feat(enrollments): add free course enrollment
feat(courses): connect enrollment call to action
test(enrollments): add enrollment service tests
```

---

# **24\. Fase 18 — Panel del estudiante**

## **Layout**

- [ ] **WEB-147 — Crear layout de estudiante**
  * Prioridad: P0  
- [ ] **WEB-148 — Crear navegación del estudiante**
  * Prioridad: P0  
- [ ] **WEB-149 — Crear versión responsive**
  * Prioridad: P1

## **Dashboard**

- [ ] **WEB-150 — Crear dashboard del estudiante**
  * Prioridad: P0  
- [ ] **WEB-151 — Mostrar cursos inscritos**
  * Prioridad: P0  
- [ ] **WEB-152 — Mostrar porcentaje de progreso**
  * Prioridad: P0  
- [ ] **WEB-153 — Crear acción de continuar curso**
  * Prioridad: P0  
- [ ] **WEB-154 — Mostrar cursos terminados**
  * Prioridad: P1  
- [ ] **WEB-155 — Mostrar certificados**
  * Prioridad: P1  
- [ ] **WEB-156 — Crear estados vacíos**
  * Prioridad: P1

### **Commits sugeridos**

```
feat(student): add student dashboard layout
feat(student): display enrolled courses and progress
```

---

# **25\. Fase 19 — Reproductor del curso**

## **Backend**

- [ ] **CONTENT-035 — Crear endpoint de contenido inscrito**
  * Prioridad: P0  
- [ ] **CONTENT-036 — Validar inscripción**
  * Prioridad: P0  
- [ ] **CONTENT-037 — Permitir acceso a vista previa**
  * Prioridad: P2  
- [ ] **CONTENT-038 — Ocultar contenido privado al visitante**
  * Prioridad: P0

## **Frontend**

- [ ] **WEB-157 — Crear layout del reproductor**
  * Prioridad: P0  
- [ ] **WEB-158 — Crear sidebar de módulos**
  * Prioridad: P0  
- [ ] **WEB-159 — Mostrar lecciones por módulo**
  * Prioridad: P0  
- [ ] **WEB-160 — Resaltar lección actual**
  * Prioridad: P0  
- [ ] **WEB-161 — Crear área principal de contenido**
  * Prioridad: P0  
- [ ] **WEB-162 — Mostrar video**
  * Prioridad: P0  
- [ ] **WEB-163 — Mostrar contenido de texto**
  * Prioridad: P1  
- [ ] **WEB-164 — Mostrar descripción**
  * Prioridad: P1  
- [ ] **WEB-165 — Mostrar recursos**
  * Prioridad: P1  
- [ ] **WEB-166 — Crear navegación anterior**
  * Prioridad: P1  
- [ ] **WEB-167 — Crear navegación siguiente**
  * Prioridad: P1  
- [ ] **WEB-168 — Adaptar reproductor a móvil**
  * Prioridad: P0

### **Commits sugeridos**

```
feat(learning): add enrolled course content endpoint
feat(learning): add course player interface
fix(learning): improve mobile course player
```

---

# **26\. Fase 20 — Progreso del estudiante**

## **Backend**

- [ ] **PROGRESS-001 — Crear módulo de progreso**
  * Prioridad: P0  
- [ ] **PROGRESS-002 — Crear registro de progreso**
  * Prioridad: P0  
- [ ] **PROGRESS-003 — Marcar lección como completada**
  * Prioridad: P0  
- [ ] **PROGRESS-004 — Desmarcar lección**
  * Prioridad: P1  
- [ ] **PROGRESS-005 — Guardar última lección**
  * Prioridad: P0  
- [ ] **PROGRESS-006 — Guardar última posición del video**
  * Prioridad: P2  
- [ ] **PROGRESS-007 — Calcular porcentaje**
  * Prioridad: P0  
- [ ] **PROGRESS-008 — Actualizar inscripción**
  * Prioridad: P0  
- [ ] **PROGRESS-009 — Marcar curso completado**
  * Prioridad: P0  
- [ ] **PROGRESS-010 — Registrar fecha de finalización**
  * Prioridad: P0  
- [ ] **PROGRESS-011 — Recalcular al cambiar lecciones**
  * Prioridad: P1

## **Frontend**

- [ ] **WEB-169 — Mostrar lecciones completadas**
  * Prioridad: P0  
- [ ] **WEB-170 — Crear botón de completar lección**
  * Prioridad: P0  
- [ ] **WEB-171 — Conectar actualización de progreso**
  * Prioridad: P0  
- [ ] **WEB-172 — Actualizar barra de progreso**
  * Prioridad: P0  
- [ ] **WEB-173 — Crear acción continuar curso**
  * Prioridad: P0  
- [ ] **WEB-174 — Abrir última lección visitada**
  * Prioridad: P0  
- [ ] **WEB-175 — Mostrar mensaje al completar curso**
  * Prioridad: P1

### **Pruebas**

- [ ] **TEST-018 — Probar progreso inicial**
- [ ] **TEST-019 — Probar completar lección**
- [ ] **TEST-020 — Probar porcentaje**
- [ ] **TEST-021 — Probar completar curso**
- [ ] **TEST-022 — Probar lección ajena al curso**

### **Commits sugeridos**

```
feat(progress): add lesson completion tracking
feat(progress): add course percentage calculation
feat(learning): connect course progress interface
test(progress): add progress calculation tests
```

---

# **27\. Fase 21 — Notas personales**

## **Backend**

- [ ] **PROGRESS-012 — Crear módulo de notas**
  * Prioridad: P2  
- [ ] **PROGRESS-013 — Crear nota**
  * Prioridad: P2  
- [ ] **PROGRESS-014 — Listar notas por lección**
  * Prioridad: P2  
- [ ] **PROGRESS-015 — Editar nota propia**
  * Prioridad: P2  
- [ ] **PROGRESS-016 — Eliminar nota propia**
  * Prioridad: P2  
- [ ] **PROGRESS-017 — Validar inscripción**
  * Prioridad: P1

## **Frontend**

- [ ] **WEB-176 — Crear panel de notas**
  * Prioridad: P2  
- [ ] **WEB-177 — Crear formulario de nota**
  * Prioridad: P2  
- [ ] **WEB-178 — Editar nota**
  * Prioridad: P2  
- [ ] **WEB-179 — Eliminar nota**
  * Prioridad: P2  
- [ ] **WEB-180 — Mostrar notas privadas**
  * Prioridad: P2

### **Commit sugerido**

```
feat(notes): add private lesson notes
```

---

# **28\. Fase 22 — Comentarios**

## **Backend**

- [ ] **COMMENT-001 — Crear módulo de comentarios**
  * Prioridad: P2  
- [ ] **COMMENT-002 — Crear comentario**
  * Prioridad: P2  
- [ ] **COMMENT-003 — Listar comentarios por lección**
  * Prioridad: P2  
- [ ] **COMMENT-004 — Responder comentario**
  * Prioridad: P2  
- [ ] **COMMENT-005 — Limitar respuestas a un nivel**
  * Prioridad: P2  
- [ ] **COMMENT-006 — Eliminar comentario propio**
  * Prioridad: P2  
- [ ] **COMMENT-007 — Permitir moderación administrativa**
  * Prioridad: P3  
- [ ] **COMMENT-008 — Validar inscripción**
  * Prioridad: P1  
- [ ] **COMMENT-009 — Validar propiedad del curso al responder**
  * Prioridad: P1

## **Frontend**

- [ ] **WEB-181 — Crear sección de comentarios**
  * Prioridad: P2  
- [ ] **WEB-182 — Crear formulario de comentario**
  * Prioridad: P2  
- [ ] **WEB-183 — Mostrar comentarios**
  * Prioridad: P2  
- [ ] **WEB-184 — Mostrar respuestas**
  * Prioridad: P2  
- [ ] **WEB-185 — Crear formulario de respuesta**
  * Prioridad: P2  
- [ ] **WEB-186 — Eliminar comentario propio**
  * Prioridad: P2

### **Commit sugerido**

```
feat(comments): add lesson questions and replies
```

---

# **29\. Fase 23 — Valoraciones**

## **Backend**

- [ ] **REVIEW-001 — Crear módulo de valoraciones**
  * Prioridad: P2  
- [ ] **REVIEW-002 — Crear valoración**
  * Prioridad: P2  
- [ ] **REVIEW-003 — Validar inscripción**
  * Prioridad: P1  
- [ ] **REVIEW-004 — Evitar duplicados**
  * Prioridad: P1  
- [ ] **REVIEW-005 — Editar valoración**
  * Prioridad: P2  
- [ ] **REVIEW-006 — Eliminar valoración propia**
  * Prioridad: P2  
- [ ] **REVIEW-007 — Calcular promedio**
  * Prioridad: P2  
- [ ] **REVIEW-008 — Listar valoraciones**
  * Prioridad: P2

## **Frontend**

- [ ] **WEB-187 — Crear componente de estrellas**
  * Prioridad: P2  
- [ ] **WEB-188 — Crear formulario de valoración**
  * Prioridad: P2  
- [ ] **WEB-189 — Mostrar promedio**
  * Prioridad: P2  
- [ ] **WEB-190 — Mostrar lista de reseñas**
  * Prioridad: P2  
- [ ] **WEB-191 — Editar reseña propia**
  * Prioridad: P2

### **Commit sugerido**

```
feat(reviews): add course ratings and reviews
```

---

# **30\. Fase 24 — Certificados**

## **Backend**

- [ ] **CERT-001 — Crear módulo de certificados**
  * Prioridad: P1  
- [ ] **CERT-002 — Generar código único**
  * Prioridad: P1  
- [ ] **CERT-003 — Validar curso completado**
  * Prioridad: P0  
- [ ] **CERT-004 — Evitar certificado duplicado**
  * Prioridad: P0  
- [ ] **CERT-005 — Crear registro del certificado**
  * Prioridad: P0  
- [ ] **CERT-006 — Elegir librería para PDF**
  * Prioridad: P1  
- [ ] **CERT-007 — Diseñar plantilla básica**
  * Prioridad: P1  
- [ ] **CERT-008 — Generar PDF**
  * Prioridad: P1  
- [ ] **CERT-009 — Subir PDF al almacenamiento**
  * Prioridad: P1  
- [ ] **CERT-010 — Guardar URL**
  * Prioridad: P1  
- [ ] **CERT-011 — Crear endpoint de descarga**
  * Prioridad: P1  
- [ ] **CERT-012 — Crear endpoint de validación pública**
  * Prioridad: P1

```
GET /api/v1/certificates/verify/:code
```

- [ ] **CERT-013 — Permitir invalidar certificado**
  * Prioridad: P3

## **Frontend**

- [ ] **WEB-192 — Crear sección de certificados**
  * Prioridad: P1  
- [ ] **WEB-193 — Mostrar certificado disponible**
  * Prioridad: P1  
- [ ] **WEB-194 — Crear acción de descarga**
  * Prioridad: P1  
- [ ] **WEB-195 — Crear página pública de validación**
  * Prioridad: P1  
- [ ] **WEB-196 — Mostrar certificado válido**
  * Prioridad: P1  
- [ ] **WEB-197 — Mostrar certificado inválido**
  * Prioridad: P1

### **Pruebas**

- [ ] **TEST-023 — Probar generación al completar**
- [ ] **TEST-024 — Probar duplicado**
- [ ] **TEST-025 — Probar código único**
- [ ] **TEST-026 — Probar validación pública**

### **Commits sugeridos**

```
feat(certificates): add certificate generation
feat(certificates): add public certificate verification
test(certificates): add certificate service tests
```

---

# **31\. Fase 25 — Administración de usuarios**

## **Backend**

- [ ] **ADMIN-015 — Crear listado paginado de usuarios**
  * Prioridad: P1  
- [ ] **ADMIN-016 — Buscar por nombre o correo**
  * Prioridad: P1  
- [ ] **ADMIN-017 — Filtrar por rol**
  * Prioridad: P1  
- [ ] **ADMIN-018 — Filtrar por estado**
  * Prioridad: P1  
- [ ] **ADMIN-019 — Cambiar rol a instructor**
  * Prioridad: P0  
- [ ] **ADMIN-020 — Activar usuario**
  * Prioridad: P1  
- [ ] **ADMIN-021 — Desactivar usuario**
  * Prioridad: P1  
- [ ] **ADMIN-022 — Suspender usuario**
  * Prioridad: P1  
- [ ] **ADMIN-023 — Evitar que el administrador se suspenda a sí mismo**
  * Prioridad: P1  
- [ ] **ADMIN-024 — Registrar acción administrativa**
  * Prioridad: P3

## **Frontend**

- [ ] **ADMIN-025 — Crear layout de administrador**
  * Prioridad: P0  
- [ ] **ADMIN-026 — Crear sidebar administrativo**
  * Prioridad: P0  
- [ ] **ADMIN-027 — Crear tabla de usuarios**
  * Prioridad: P1  
- [ ] **ADMIN-028 — Crear buscador**
  * Prioridad: P1  
- [ ] **ADMIN-029 — Crear filtros**
  * Prioridad: P1  
- [ ] **ADMIN-030 — Crear cambio de rol**
  * Prioridad: P0  
- [ ] **ADMIN-031 — Crear cambio de estado**
  * Prioridad: P1  
- [ ] **ADMIN-032 — Agregar confirmaciones**
  * Prioridad: P1

### **Commits sugeridos**

```
feat(admin): add user management API
feat(admin): add user management interface
```

---

# **32\. Fase 26 — Administración de cursos**

## **Backend**

- [ ] **ADMIN-033 — Listar todos los cursos**
  * Prioridad: P1  
- [ ] **ADMIN-034 — Filtrar por estado**
  * Prioridad: P1  
- [ ] **ADMIN-035 — Filtrar por instructor**
  * Prioridad: P1  
- [ ] **ADMIN-036 — Desactivar curso**
  * Prioridad: P1  
- [ ] **ADMIN-037 — Reactivar curso**
  * Prioridad: P2  
- [ ] **ADMIN-038 — Marcar curso destacado**
  * Prioridad: P2

## **Frontend**

- [ ] **ADMIN-039 — Crear tabla de cursos**
  * Prioridad: P1  
- [ ] **ADMIN-040 — Crear filtros**
  * Prioridad: P1  
- [ ] **ADMIN-041 — Mostrar instructor**
  * Prioridad: P1  
- [ ] **ADMIN-042 — Mostrar estado**
  * Prioridad: P1  
- [ ] **ADMIN-043 — Crear acciones administrativas**
  * Prioridad: P1  
- [ ] **ADMIN-044 — Crear confirmaciones**
  * Prioridad: P1

### **Commit sugerido**

```
feat(admin): add course supervision
```

---

# **33\. Fase 27 — Estadísticas básicas**

## **Backend**

- [ ] **ADMIN-045 — Crear resumen administrativo**
  * Prioridad: P2  
  * Datos:  
    * Total usuarios.  
    * Total estudiantes.  
    * Total instructores.  
    * Total cursos.  
    * Cursos publicados.  
    * Inscripciones.  
    * Cursos completados.  
- [ ] **COURSE-026 — Crear resumen de instructor**
  * Prioridad: P2  
  * Datos:  
    * Cursos.  
    * Estudiantes.  
    * Promedio de valoración.  
    * Finalizaciones.

## **Frontend**

- [ ] **ADMIN-046 — Mostrar tarjetas administrativas**
  * Prioridad: P2  
- [ ] **ADMIN-047 — Crear gráfica básica**
  * Prioridad: P3  
- [ ] **WEB-198 — Mostrar métricas del instructor**
  * Prioridad: P2  
- [ ] **WEB-199 — Mostrar estudiantes por curso**
  * Prioridad: P2

### **Commit sugerido**

```
feat(analytics): add basic admin and instructor metrics
```

---

# **34\. Fase 28 — Pruebas del frontend**

## **Configuración**

- [ ] **TEST-027 — Configurar Vitest**
  * Prioridad: P1  
- [ ] **TEST-028 — Configurar Testing Library**
  * Prioridad: P1  
- [ ] **TEST-029 — Crear setup de pruebas**
  * Prioridad: P1  
- [ ] **TEST-030 — Configurar Playwright**
  * Prioridad: P1

## **Pruebas unitarias y de componentes**

- [ ] **TEST-031 — Probar formulario de registro**
- [ ] **TEST-032 — Probar formulario de login**
- [ ] **TEST-033 — Probar CourseCard**
- [ ] **TEST-034 — Probar filtros**
- [ ] **TEST-035 — Probar formulario de curso**
- [ ] **TEST-036 — Probar progreso**
- [ ] **TEST-037 — Probar estados vacíos**
- [ ] **TEST-038 — Probar errores**

## **Pruebas end-to-end**

- [ ] **TEST-039 — Probar registro y login**
- [ ] **TEST-040 — Probar creación de curso**
- [ ] **TEST-041 — Probar creación de contenido**
- [ ] **TEST-042 — Probar publicación**
- [ ] **TEST-043 — Probar inscripción**
- [ ] **TEST-044 — Probar completar lección**
- [ ] **TEST-045 — Probar completar curso**
- [ ] **TEST-046 — Probar descarga de certificado**

### **Commit sugerido**

```
test(frontend): add critical user flow tests
```

---

# **35\. Fase 29 — Accesibilidad**

- [ ] **QA-001 — Revisar HTML semántico**
  * Prioridad: P1  
- [ ] **QA-002 — Revisar labels**
  * Prioridad: P1  
- [ ] **QA-003 — Revisar navegación por teclado**
  * Prioridad: P1  
- [ ] **QA-004 — Revisar estados de foco**
  * Prioridad: P1  
- [ ] **QA-005 — Revisar contraste**
  * Prioridad: P1  
- [ ] **QA-006 — Revisar textos alternativos**
  * Prioridad: P1  
- [ ] **QA-007 — Revisar jerarquía de encabezados**
  * Prioridad: P2  
- [ ] **QA-008 — Revisar mensajes de error**
  * Prioridad: P1  
- [ ] **QA-009 — Ejecutar auditoría con Lighthouse**
  * Prioridad: P2

### **Commit sugerido**

```
fix(accessibility): improve keyboard navigation and semantics
```

---

# **36\. Fase 30 — Responsive y experiencia de usuario**

- [ ] **QA-010 — Revisar landing en móvil**
- [ ] **QA-011 — Revisar catálogo en móvil**
- [ ] **QA-012 — Revisar detalle del curso en móvil**
- [ ] **QA-013 — Revisar formularios en móvil**
- [ ] **QA-014 — Revisar dashboard del estudiante**
- [ ] **QA-015 — Revisar dashboard del instructor**
- [ ] **QA-016 — Revisar dashboard administrativo**
- [ ] **QA-017 — Revisar reproductor en móvil**
- [ ] **QA-018 — Revisar tablas en pantallas pequeñas**
- [ ] **QA-019 — Revisar diálogos**
- [ ] **QA-020 — Revisar textos largos**
- [ ] **QA-021 — Revisar estados de carga**
- [ ] **QA-022 — Revisar estados vacíos**
- [ ] **QA-023 — Revisar errores de red**
- [ ] **QA-024 — Revisar envíos duplicados**

### **Commit sugerido**

```
fix(responsive): improve mobile layouts across platform
```

---

# **37\. Fase 31 — SEO**

- [ ] **WEB-200 — Configurar metadata general**
  * Prioridad: P2  
- [ ] **WEB-201 — Configurar metadata dinámica de cursos**
  * Prioridad: P2  
- [ ] **WEB-202 — Agregar Open Graph**
  * Prioridad: P2  
- [ ] **WEB-203 — Crear sitemap**
  * Prioridad: P2  
- [ ] **WEB-204 — Crear robots.txt**
  * Prioridad: P2  
- [ ] **WEB-205 — Evitar indexación de dashboards**
  * Prioridad: P1  
- [ ] **WEB-206 — Revisar slugs**
  * Prioridad: P1

### **Commit sugerido**

```
feat(seo): add metadata and public sitemap
```

---

# **38\. Fase 32 — Seguridad**

- [ ] **QA-025 — Revisar almacenamiento de contraseñas**
  * Prioridad: P0  
- [ ] **QA-026 — Revisar cookies**
  * Prioridad: P0  
- [ ] **QA-027 — Revisar expiración de tokens**
  * Prioridad: P0  
- [ ] **QA-028 — Revisar revocación de sesiones**
  * Prioridad: P0  
- [ ] **QA-029 — Revisar autorización por roles**
  * Prioridad: P0  
- [ ] **QA-030 — Revisar propiedad de recursos**
  * Prioridad: P0  
- [ ] **QA-031 — Revisar rutas privadas**
  * Prioridad: P0  
- [ ] **QA-032 — Revisar CORS**
  * Prioridad: P0  
- [ ] **QA-033 — Revisar rate limiting**
  * Prioridad: P1  
- [ ] **QA-034 — Revisar validación de archivos**
  * Prioridad: P1  
- [ ] **QA-035 — Revisar exposición de errores**
  * Prioridad: P0  
- [ ] **QA-036 — Revisar secretos en Git**
  * Prioridad: P0  
- [ ] **QA-037 — Ejecutar auditoría de dependencias**
  * Prioridad: P1

```
pnpm audit
```

### **Commit sugerido**

```
fix(security): harden authentication and resource access
```

---

# **39\. Fase 33 — Integración continua**

- [ ] **SET-011 — Crear workflow de frontend**
  * Prioridad: P2  
- [ ] **SET-012 — Ejecutar lint del frontend**
  * Prioridad: P2  
- [ ] **SET-013 — Ejecutar typecheck del frontend**
  * Prioridad: P2  
- [ ] **SET-014 — Ejecutar pruebas del frontend**
  * Prioridad: P2  
- [ ] **SET-015 — Ejecutar build del frontend**
  * Prioridad: P2  
- [ ] **SET-016 — Crear workflow del backend**
  * Prioridad: P2  
- [ ] **SET-017 — Ejecutar lint del backend**
  * Prioridad: P2  
- [ ] **SET-018 — Ejecutar typecheck del backend**
  * Prioridad: P2  
- [ ] **SET-019 — Ejecutar pruebas del backend**
  * Prioridad: P2  
- [ ] **SET-020 — Ejecutar build del backend**
  * Prioridad: P2  
- [ ] **SET-021 — Bloquear integración cuando fallen verificaciones**
  * Prioridad: P2

### **Commit sugerido**

```
ci(project): add frontend and backend validation workflows
```

---

# **40\. Fase 34 — Despliegue**

## **Base de datos**

- [ ] **DEPLOY-001 — Crear PostgreSQL de producción**
  * Prioridad: P0  
- [ ] **DEPLOY-002 — Configurar `DATABASE_URL`**
  * Prioridad: P0  
- [ ] **DEPLOY-003 — Ejecutar migraciones de producción**
  * Prioridad: P0  
- [ ] **DEPLOY-004 — Ejecutar seed necesario**
  * Prioridad: P1

## **Backend**

- [ ] **DEPLOY-005 — Crear servicio backend**
  * Prioridad: P0  
- [ ] **DEPLOY-006 — Configurar variables**
  * Prioridad: P0  
- [ ] **DEPLOY-007 — Configurar build**
  * Prioridad: P0  
- [ ] **DEPLOY-008 — Configurar comando de inicio**
  * Prioridad: P0  
- [ ] **DEPLOY-009 — Probar endpoint de salud**
  * Prioridad: P0  
- [ ] **DEPLOY-010 — Configurar CORS de producción**
  * Prioridad: P0

## **Frontend**

- [ ] **DEPLOY-011 — Crear proyecto en Vercel**
  * Prioridad: P0  
- [ ] **DEPLOY-012 — Configurar variables**
  * Prioridad: P0  
- [ ] **DEPLOY-013 — Configurar URL de API**
  * Prioridad: P0  
- [ ] **DEPLOY-014 — Ejecutar despliegue**
  * Prioridad: P0  
- [ ] **DEPLOY-015 — Probar navegación**
  * Prioridad: P0  
- [ ] **DEPLOY-016 — Probar autenticación**
  * Prioridad: P0  
- [ ] **DEPLOY-017 — Probar cookies entre dominios**
  * Prioridad: P0

## **Archivos**

- [ ] **DEPLOY-018 — Configurar proveedor de imágenes**
  * Prioridad: P1  
- [ ] **DEPLOY-019 — Configurar proveedor de recursos**
  * Prioridad: P1  
- [ ] **DEPLOY-020 — Probar carga y descarga**
  * Prioridad: P1

### **Commit sugerido**

```
chore(deploy): configure production environments
```

---

# **41\. Fase 35 — Revisión final del MVP**

## **Flujo del visitante**

- [ ] **QA-038 — Visitar landing**
- [ ] **QA-039 — Consultar categorías**
- [ ] **QA-040 — Consultar catálogo**
- [ ] **QA-041 — Buscar cursos**
- [ ] **QA-042 — Filtrar cursos**
- [ ] **QA-043 — Consultar detalle**

## **Flujo del estudiante**

- [ ] **QA-044 — Registrarse**
- [ ] **QA-045 — Iniciar sesión**
- [ ] **QA-046 — Editar perfil**
- [ ] **QA-047 — Inscribirse**
- [ ] **QA-048 — Acceder al curso**
- [ ] **QA-049 — Navegar lecciones**
- [ ] **QA-050 — Completar lecciones**
- [ ] **QA-051 — Continuar curso**
- [ ] **QA-052 — Completar curso**
- [ ] **QA-053 — Descargar certificado**
- [ ] **QA-054 — Validar certificado**

## **Flujo del instructor**

- [ ] **QA-055 — Acceder al panel**
- [ ] **QA-056 — Crear curso**
- [ ] **QA-057 — Editar curso**
- [ ] **QA-058 — Crear módulos**
- [ ] **QA-059 — Crear lecciones**
- [ ] **QA-060 — Agregar recursos**
- [ ] **QA-061 — Reordenar contenido**
- [ ] **QA-062 — Publicar curso**
- [ ] **QA-063 — Consultar estudiantes**
- [ ] **QA-064 — Responder comentarios**

## **Flujo del administrador**

- [ ] **QA-065 — Acceder al panel**
- [ ] **QA-066 — Gestionar categorías**
- [ ] **QA-067 — Gestionar usuarios**
- [ ] **QA-068 — Asignar instructor**
- [ ] **QA-069 — Supervisar cursos**
- [ ] **QA-070 — Consultar estadísticas**

## **Calidad**

- [ ] **QA-071 — Ejecutar lint del frontend**
- [ ] **QA-072 — Ejecutar typecheck del frontend**
- [ ] **QA-073 — Ejecutar pruebas del frontend**
- [ ] **QA-074 — Ejecutar build del frontend**
- [ ] **QA-075 — Ejecutar lint del backend**
- [ ] **QA-076 — Ejecutar typecheck del backend**
- [ ] **QA-077 — Ejecutar pruebas del backend**
- [ ] **QA-078 — Ejecutar build del backend**
- [ ] **QA-079 — Revisar consola del navegador**
- [ ] **QA-080 — Revisar logs del servidor**
- [ ] **QA-081 — Revisar base de datos**
- [ ] **QA-082 — Revisar documentación**

---

# **42\. Fase 36 — README final**

- [ ] **DOC-009 — Actualizar descripción**
  * Prioridad: P1  
- [ ] **DOC-010 — Agregar capturas**
  * Prioridad: P1  
- [ ] **DOC-011 — Agregar demo**
  * Prioridad: P1  
- [ ] **DOC-012 — Documentar stack**
  * Prioridad: P1  
- [ ] **DOC-013 — Documentar instalación**
  * Prioridad: P1  
- [ ] **DOC-014 — Documentar variables**
  * Prioridad: P1  
- [ ] **DOC-015 — Documentar scripts**
  * Prioridad: P1  
- [ ] **DOC-016 — Documentar estructura**
  * Prioridad: P1  
- [ ] **DOC-017 — Documentar funcionalidades**
  * Prioridad: P1  
- [ ] **DOC-018 — Documentar roles**
  * Prioridad: P1  
- [ ] **DOC-019 — Agregar decisiones técnicas**
  * Prioridad: P2  
- [ ] **DOC-020 — Agregar aprendizajes**
  * Prioridad: P2  
- [ ] **DOC-021 — Agregar próximas funciones**
  * Prioridad: P2

### **Commit sugerido**

```
docs(readme): document mvp setup and features
```

---

# **43\. Funcionalidades posteriores al MVP**

No deben iniciarse hasta completar la revisión final.

## **Pagos**

- [ ] **FUT-001 — Diseñar órdenes**
- [ ] **FUT-002 — Elegir pasarela**
- [ ] **FUT-003 — Crear checkout**
- [ ] **FUT-004 — Procesar webhooks**
- [ ] **FUT-005 — Activar inscripción tras pago**
- [ ] **FUT-006 — Crear historial de compras**

## **Cupones**

- [ ] **FUT-007 — Crear cupones**
- [ ] **FUT-008 — Aplicar descuentos**
- [ ] **FUT-009 — Controlar vigencia**
- [ ] **FUT-010 — Controlar cantidad de usos**

## **Evaluaciones**

- [ ] **FUT-011 — Crear cuestionarios**
- [ ] **FUT-012 — Crear preguntas**
- [ ] **FUT-013 — Crear opciones**
- [ ] **FUT-014 — Registrar intentos**
- [ ] **FUT-015 — Calcular resultados**

## **Notificaciones**

- [ ] **FUT-016 — Crear notificaciones internas**
- [ ] **FUT-017 — Crear correos**
- [ ] **FUT-018 — Configurar preferencias**

## **Inteligencia artificial**

- [ ] **FUT-019 — Generar resúmenes**
- [ ] **FUT-020 — Generar preguntas**
- [ ] **FUT-021 — Crear asistente del curso**
- [ ] **FUT-022 — Limitar información disponible**
- [ ] **FUT-023 — Proteger contra prompt injection**

## **Academias personalizadas**

- [ ] **FUT-024 — Crear academias**
- [ ] **FUT-025 — Crear branding**
- [ ] **FUT-026 — Crear miembros**
- [ ] **FUT-027 — Asociar cursos**
- [ ] **FUT-028 — Crear dominio personalizado**

---

# **44\. Plantilla para ejecutar una tarea con Codex**

```
Lee estos documentos antes de realizar cambios:

- docs/01-requirements.md
- docs/02-user-stories.md
- docs/03-database-model.md
- docs/04-technical-plan.md
- docs/05-tasks-checklist.md
- docs/06-commit-rules.md

Trabajaremos únicamente en la tarea [ID Y NOMBRE].

Antes de escribir código:

1. Explica qué entendiste de la tarea.
2. Indica qué archivos necesitas crear o modificar.
3. Explica el plan de implementación.
4. Identifica dependencias necesarias.
5. Señala posibles riesgos o contradicciones.
6. Espera mi aprobación.

Durante la implementación:

- No trabajes en tareas posteriores.
- No modifiques archivos sin necesidad.
- No cambies el stack.
- No instales dependencias sin autorización.
- No realices commits.
- No hagas push.
- Mantén TypeScript estricto.
- Respeta la arquitectura definida.
- Actualiza únicamente la documentación relacionada.

Al terminar:

1. Resume los cambios.
2. Enumera los archivos modificados.
3. Indica los comandos de verificación.
4. Informa errores o tareas pendientes.
5. Propón un mensaje de commit.
6. Espera mi revisión.
```

---

# **45\. Plantilla para revisar una tarea**

```
Revisa únicamente los cambios de la tarea [ID].

Comprueba:

1. Que cumple los criterios definidos.
2. Que no implementa funcionalidades adicionales.
3. Que respeta el plan técnico.
4. Que no hay código duplicado.
5. Que no se usa `any` innecesariamente.
6. Que las validaciones existen en frontend y backend.
7. Que los permisos se verifican en el servidor.
8. Que no hay secretos.
9. Que las pruebas necesarias existen.
10. Que el proyecto compila.

No modifiques código todavía.

Primero entrega una lista de observaciones clasificadas en:

- Bloqueantes.
- Importantes.
- Mejoras opcionales.
```

---

# **46\. Definición de tarea terminada**

Una tarea se podrá marcar como completada cuando:

* Cumpla el objetivo definido.  
* No implemente funcionalidades fuera de alcance.  
* El código sea entendible.  
* Haya sido revisada manualmente.  
* No tenga errores de TypeScript.  
* No tenga errores de ESLint.  
* Las pruebas relacionadas pasen.  
* El proyecto compile.  
* La interfaz sea responsive cuando aplique.  
* Los permisos se validen en el backend.  
* La documentación relacionada esté actualizada.  
* El usuario haya aprobado los cambios.  
* Se haya creado un commit pequeño y descriptivo.

---

# **47\. Comandos de revisión**

## **Revisión de Git**

```
git status
git diff
git diff --staged
```

## **Frontend**

```
pnpm --filter frontend lint
pnpm --filter frontend typecheck
pnpm --filter frontend test
pnpm --filter frontend build
```

## **Backend**

```
pnpm --filter backend lint
pnpm --filter backend typecheck
pnpm --filter backend test
pnpm --filter backend build
```

## **Prisma**

```
pnpm --filter backend prisma format
pnpm --filter backend prisma validate
pnpm --filter backend prisma generate
```

---

# **48\. Orden recomendado de ejecución**

El orden principal será:

```
1. Documentación
2. Repositorio
3. Frontend base
4. Backend base
5. PostgreSQL y Prisma
6. Autenticación
7. Perfiles
8. Categorías
9. Cursos
10. Módulos
11. Lecciones
12. Archivos
13. Inscripciones
14. Panel del estudiante
15. Reproductor
16. Progreso
17. Notas
18. Comentarios
19. Valoraciones
20. Certificados
21. Administración
22. Estadísticas
23. Pruebas
24. Accesibilidad
25. Seguridad
26. Despliegue
27. Revisión final
28. README
```

No se deberá saltar directamente a funcionalidades como pagos, inteligencia artificial o academias personalizadas antes de completar el MVP.

---

# **49\. Primeras tareas recomendadas**

Cuando los seis documentos estén terminados, las primeras tareas serán:

```
SET-001 — Crear repositorio
SET-002 — Clonar repositorio
SET-003 — Crear rama develop
SET-004 — Crear carpeta docs
SET-005 — Agregar documentos
SET-006 — Crear .gitignore
SET-007 — Crear pnpm-workspace.yaml
SET-008 — Crear package.json raíz
WEB-001 — Crear aplicación Next.js
API-001 — Crear aplicación NestJS
```
