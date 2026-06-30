

````
# Reglas de commits y flujo Git

## Información del documento

| Campo | Valor |
|---|---|
| Proyecto | Plataforma de cursos online |
| Documento | Reglas de commits y flujo Git |
| Versión | 1.0 |
| Estado | Planeación |
| Autor | Juan Andrés Arias Tascón |

---

## 1. Objetivo

Este documento define cómo se utilizarán Git, las ramas y los commits durante el desarrollo.

El objetivo es mantener un historial claro, trabajar mediante cambios pequeños y evitar que Codex realice modificaciones o commits sin revisión.

---

## 2. Ramas principales

### `main`

Contendrá únicamente versiones estables y funcionales del proyecto.

No se deberá trabajar directamente en esta rama.

### `develop`

Será la rama principal de desarrollo.

Las nuevas funcionalidades se integrarán primero en `develop` y posteriormente pasarán a `main`.

---

## 3. Ramas de trabajo

Cada tarea deberá realizarse en una rama creada desde `develop`.

Formatos permitidos:

```txt
feature/nombre-funcionalidad
fix/nombre-correccion
docs/nombre-documentacion
refactor/nombre-cambio
test/nombre-prueba
chore/nombre-configuracion
````

Ejemplos:

```
feature/auth-register
feature/course-catalog
fix/login-validation
docs/project-planning
chore/frontend-setup
```

Las ramas deberán escribirse en minúsculas y separar las palabras con guiones.

---

## **4\. Flujo de trabajo**

Antes de comenzar una tarea:

```
git switch develop
git pull origin develop
git switch -c tipo/nombre-de-la-tarea
```

Durante el desarrollo:

```
git status
git diff
```

Después de revisar y aprobar los cambios:

```
git add .
git commit -m "tipo(alcance): descripción"
git push -u origin nombre-de-la-rama
```

Luego se creará un Pull Request hacia:

```
develop
```

No se deberá hacer merge directamente a `main`.

---

## **5\. Formato de commits**

Se utilizará el siguiente formato:

```
tipo(alcance): descripción
```

### **Tipos permitidos**

| Tipo | Uso |
| ----- | ----- |
| `feat` | Nueva funcionalidad |
| `fix` | Corrección de error |
| `docs` | Documentación |
| `chore` | Configuración o mantenimiento |
| `refactor` | Mejora interna sin cambiar funcionalidad |
| `test` | Creación o modificación de pruebas |
| `style` | Cambios visuales o de formato |
| `ci` | Integración continua |
| `perf` | Mejora de rendimiento |

### **Ejemplos**

```
docs(project): add initial requirements
chore(frontend): initialize nextjs application
feat(auth): add registration form
feat(courses): create course card component
fix(auth): handle invalid credentials
test(progress): add progress calculation tests
refactor(courses): extract course validation
```

---

## **6\. Reglas para los commits**

Cada commit deberá:

* Representar un cambio pequeño y concreto.  
* Tener un mensaje claro.  
* Mantener el proyecto funcionando cuando sea posible.  
* Incluir únicamente archivos relacionados con la tarea.  
* Realizarse después de revisar `git diff`.  
* Pasar las validaciones correspondientes.  
* Evitar mezclar frontend, backend y documentación sin necesidad.

No se utilizarán mensajes como:

```
changes
update
fix
avance
commit final
varias cosas
```

---

## **7\. Uso de Codex**

Codex puede:

* Crear o modificar código.  
* Explicar los cambios realizados.  
* Proponer pruebas.  
* Sugerir un mensaje de commit.  
* Indicar qué archivos fueron modificados.

Codex no puede:

* Hacer commits sin autorización.  
* Hacer push.  
* Crear o eliminar ramas sin autorización.  
* Cambiar el stack tecnológico.  
* Instalar dependencias sin explicar el motivo.  
* Trabajar en tareas adicionales.  
* Mezclar varias funcionalidades grandes.  
* Modificar migraciones existentes sin aprobación.

Antes de implementar, Codex deberá explicar:

1. Qué tarea realizará.  
2. Qué archivos modificará.  
3. Qué cambios planea hacer.  
4. Qué dependencias necesita.  
5. Qué riesgos o dudas encontró.

---

## **8\. Revisión antes del commit**

Antes de crear un commit se ejecutará:

```
git status
git diff
```

Cuando los archivos estén preparados:

```
git diff --staged
```

También se ejecutarán las validaciones relacionadas:

```
pnpm --filter frontend lint
pnpm --filter frontend typecheck
pnpm --filter frontend build
```

```
pnpm --filter backend lint
pnpm --filter backend typecheck
pnpm --filter backend test
pnpm --filter backend build
```

Solo será necesario ejecutar los comandos del proyecto afectado.

---

## **9\. Pull Requests**

Cada Pull Request deberá contener:

* Nombre de la tarea.  
* Resumen de los cambios.  
* Archivos o módulos principales modificados.  
* Pasos para probarlo.  
* Capturas cuando existan cambios visuales.  
* Errores o pendientes conocidos.

Antes de integrar el Pull Request se deberá comprobar que:

* El código compila.  
* Las pruebas pasan.  
* No existen errores de lint.  
* No hay secretos en el repositorio.  
* Los cambios corresponden únicamente a la tarea.  
* El código fue revisado y entendido.

---

## **10\. Regla principal**

Ningún código generado por Codex deberá confirmarse mediante un commit si no ha sido revisado y comprendido.

El agente ayuda a desarrollar, pero las decisiones y la aprobación final pertenecen al autor del proyecto.

