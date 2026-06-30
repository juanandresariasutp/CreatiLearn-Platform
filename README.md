# Creati Learn

Creati Learn es una plataforma web de cursos online orientada a creadores, instructores y estudiantes.

El objetivo del proyecto es construir una plataforma moderna donde los instructores puedan publicar cursos digitales y los estudiantes puedan registrarse, inscribirse, consumir contenido, guardar progreso y obtener certificados de finalización.

## Estado actual

El proyecto se encuentra en fase de planificación inicial.

La documentación base del MVP ya está definida en la carpeta `docs`. La siguiente etapa es iniciar la configuración del repositorio y del workspace.

## Stack previsto

### Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- TanStack Query
- Zustand
- React Hook Form
- Zod
- Axios
- Vitest
- Testing Library
- Playwright

### Backend

- NestJS
- TypeScript
- PostgreSQL
- Prisma ORM
- JWT
- Passport
- Argon2
- Swagger
- Jest
- Supertest

### Herramientas generales

- pnpm
- Git
- GitHub
- ESLint
- Prettier
- Docker
- GitHub Actions

## Estructura esperada

```txt
course-platform/
├── docs/
├── frontend/
├── backend/
├── README.md
└── pnpm-workspace.yaml
```

## Documentación

- `docs/01-requirements.md`: requerimientos del producto.
- `docs/02-user-stories.md`: historias de usuario.
- `docs/03-database-model.md`: modelo de base de datos.
- `docs/04-technical-plan.md`: plan técnico.
- `docs/05-tasks-checklist.md`: checklist de desarrollo.
- `docs/06-commit-rules.md`: reglas de commits y flujo Git.

## Instalación

Las instrucciones de instalación quedan pendientes hasta completar la configuración del workspace, frontend y backend.

Cuando la base del proyecto esté creada, este README deberá incluir:

- Requisitos locales.
- Variables de entorno.
- Instalación de dependencias.
- Comandos para ejecutar frontend y backend.
- Comandos de validación.

## Alcance inicial del MVP

El MVP incluirá:

- Registro e inicio de sesión.
- Roles de administrador, instructor y estudiante.
- Gestión de cursos, módulos y lecciones.
- Inscripciones.
- Progreso del estudiante.
- Comentarios y valoraciones.
- Certificados.
- Paneles para estudiante, instructor y administrador.

Las funcionalidades como pagos, cupones, IA, academias personalizadas y clases en vivo quedan fuera del MVP inicial.
