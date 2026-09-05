# 🚀 Proyecto Semana 03 — API REST con Arquitectura en Capas

## 🎯 Objetivo

Construir una API REST para la gestión de estudiantes de un **Jardín Infantil Privado**, aplicando una arquitectura en 4 capas:

```text
Routes → Controllers → Services → Repositories
```

El proyecto está desarrollado con **Node.js, Express y TypeScript**, utilizando contratos de respuesta tipados.

---

## 🏫 Dominio

**Dominio:** Jardín Infantil Privado

**Recurso principal:** `students`

La API permite consultar, registrar, actualizar y eliminar estudiantes del jardín infantil.

---

## 🛠️ Tecnologías

* Node.js
* Express 5
* TypeScript
* pnpm
* tsx

---

## 📁 Estructura del proyecto

```text
starter/
├── package.json
├── tsconfig.json
├── .env.example
├── .env
└── src/
    ├── app.ts
    ├── server.ts
    ├── types.ts
    ├── routes/
    │   └── students.routes.ts
    ├── controllers/
    │   └── students.controller.ts
    ├── services/
    │   └── students.service.ts
    └── repositories/
        └── students.repository.ts
```

---

## 🧒 Modelo Student

Cada estudiante contiene los siguientes campos:

| Campo          | Tipo    | Descripción                         |
| -------------- | ------- | ----------------------------------- |
| `id`           | number  | Identificador único del estudiante  |
| `fullName`     | string  | Nombre completo del estudiante      |
| `age`          | number  | Edad del estudiante                 |
| `classroom`    | string  | Curso o salón asignado              |
| `guardianName` | string  | Nombre del acudiente                |
| `active`       | boolean | Indica si el estudiante está activo |
| `createdAt`    | string  | Fecha de creación del registro      |

### Ejemplo

```json
{
  "id": 1,
  "fullName": "Sofía Martínez",
  "age": 5,
  "classroom": "Transición A",
  "guardianName": "Laura Martínez",
  "active": true,
  "createdAt": "2026-09-04T00:00:00.000Z"
}
```

---

## 🌐 API

La API utiliza el prefijo:

```text
/api/v1/students
```

### Endpoints

| Método | Ruta                   | Status | Descripción                                |
| ------ | ---------------------- | -----: | ------------------------------------------ |
| GET    | `/api/v1/students`     |    200 | Lista todos los estudiantes con paginación |
| GET    | `/api/v1/students/:id` |    200 | Obtiene un estudiante por ID               |
| POST   | `/api/v1/students`     |    201 | Crea un nuevo estudiante                   |
| PUT    | `/api/v1/students/:id` |    200 | Actualiza un estudiante                    |
| DELETE | `/api/v1/students/:id` |    204 | Elimina un estudiante                      |

---

## 📄 GET — Listar estudiantes

```http
GET /api/v1/students
```

La respuesta utiliza paginación.

### Ejemplo

```http
GET /api/v1/students?page=1&limit=2
```

### Respuesta

```json
{
  "data": [
    {
      "id": 1,
      "fullName": "Sofía Martínez",
      "age": 5,
      "classroom": "Transición A",
      "guardianName": "Laura Martínez",
      "active": true,
      "createdAt": "2026-09-04T00:00:00.000Z"
    },
    {
      "id": 2,
      "fullName": "Mateo Rodríguez",
      "age": 4,
      "classroom": "Jardín A",
      "guardianName": "Carlos Rodríguez",
      "active": true,
      "createdAt": "2026-09-04T00:00:00.000Z"
    }
  ],
  "total": 4,
  "page": 1,
  "limit": 2
}
```

---

## 🔎 GET — Obtener estudiante por ID

```http
GET /api/v1/students/1
```

### Respuesta

```json
{
  "data": {
    "id": 1,
    "fullName": "Sofía Martínez",
    "age": 5,
    "classroom": "Transición A",
    "guardianName": "Laura Martínez",
    "active": true,
    "createdAt": "2026-09-04T00:00:00.000Z"
  }
}
```

### Estudiante no encontrado

```http
GET /api/v1/students/999
```

Respuesta:

```json
{
  "error": "Not Found",
  "message": "Student 999 not found"
}
```

Status:

```text
404 Not Found
```

---

## ➕ POST — Crear estudiante

```http
POST /api/v1/students
```

### Body

```json
{
  "fullName": "Isabella Torres",
  "age": 4,
  "classroom": "Jardín B",
  "guardianName": "Mariana Torres",
  "active": true
}
```

### Respuesta

Status:

```text
201 Created
```

```json
{
  "data": {
    "id": 5,
    "fullName": "Isabella Torres",
    "age": 4,
    "classroom": "Jardín B",
    "guardianName": "Mariana Torres",
    "active": true,
    "createdAt": "2026-09-04T00:00:00.000Z"
  }
}
```

El campo `id` es generado automáticamente por el repositorio y `createdAt` se asigna al momento de crear el estudiante.

---

## ✏️ PUT — Actualizar estudiante

```http
PUT /api/v1/students/5
```

### Body

```json
{
  "fullName": "Isabella Torres García",
  "age": 5,
  "classroom": "Transición A",
  "guardianName": "Mariana Torres",
  "active": true
}
```

### Respuesta

Status:

```text
200 OK
```

```json
{
  "data": {
    "id": 5,
    "fullName": "Isabella Torres García",
    "age": 5,
    "classroom": "Transición A",
    "guardianName": "Mariana Torres",
    "active": true,
    "createdAt": "2026-09-04T00:00:00.000Z"
  }
}
```

---

## 🗑️ DELETE — Eliminar estudiante

```http
DELETE /api/v1/students/5
```

### Respuesta

Status:

```text
204 No Content
```

El estudiante es eliminado del almacenamiento en memoria.

Si posteriormente se consulta el mismo ID:

```http
GET /api/v1/students/5
```

La API responde:

```json
{
  "error": "Not Found",
  "message": "Student 5 not found"
}
```

---

## 📌 Validaciones

La capa de servicios contiene las validaciones correspondientes al dominio.

### Nombre completo

Es obligatorio y no puede estar vacío.

### Edad

La edad debe ser un número entero entre **2 y 6 años**.

### Salón

El campo `classroom` es obligatorio.

### Acudiente

El campo `guardianName` es obligatorio.

Las validaciones se aplican tanto al crear como al actualizar estudiantes.

---

## 🏗️ Arquitectura en capas

### Routes

Se encarga únicamente de mapear las rutas HTTP hacia los controllers.

```text
GET     /
GET     /:id
POST    /
PUT     /:id
DELETE  /:id
```

### Controllers

Se encargan de:

1. Extraer los datos de la petición.
2. Llamar al service.
3. Construir la respuesta HTTP.

También manejan los errores mediante `next(err)`.

### Services

Contienen la lógica de negocio:

* Paginación.
* Validación de estudiantes.
* Comunicación con el repository.

Esta capa no depende de Express.

### Repositories

Es la única capa que interactúa directamente con el almacenamiento en memoria.

Implementa las operaciones:

* `findAll`
* `findById`
* `create`
* `update`
* `remove`

Los métodos son asíncronos y utilizan copias defensivas de los objetos.

---

## ▶️ Instalación

Instalar las dependencias:

```bash
pnpm install
```

Crear el archivo `.env` a partir del ejemplo:

```bash
Copy-Item .env.example .env
```

---

## 🚀 Ejecutar en desarrollo

```bash
pnpm dev
```

La API se ejecuta por defecto en:

```text
http://localhost:3000
```

### Health Check

```http
GET http://localhost:3000/health
```

Respuesta:

```json
{
  "status": "ok",
  "week": "03",
  "project": "api-arquitectura"
}
```

### API

```text
http://localhost:3000/api/v1/students
```

---

## 🔨 Compilar el proyecto

Para verificar que el código TypeScript no tenga errores:

```bash
pnpm build
```

El comando ejecuta:

```bash
tsc
```

y genera los archivos compilados en la carpeta de salida configurada por TypeScript.

---

## 📋 Pruebas realizadas

Se verificaron los siguientes endpoints:

* `GET /api/v1/students`
* `GET /api/v1/students?page=1&limit=2`
* `GET /api/v1/students/:id`
* `POST /api/v1/students`
* `PUT /api/v1/students/:id`
* `DELETE /api/v1/students/:id`
* Respuesta `404` para estudiantes inexistentes
* Health check `/health`
* Compilación mediante `pnpm build`

---

## 📦 Entregables

1. Código fuente adaptado al dominio **Jardín Infantil Privado**.
2. Capturas de Thunder Client con los endpoints funcionando.
3. Captura de `pnpm build` sin errores de TypeScript.
4. README actualizado con el dominio, campos, endpoints y ejemplos de uso.
