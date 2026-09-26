# 🚀 Proyecto Semana 05 — API con PostgreSQL y Prisma ORM

## 🎯 Descripción

Este proyecto corresponde a la Semana 05 del bootcamp y consiste en migrar una API de almacenamiento en memoria a una base de datos **PostgreSQL**, utilizando **Prisma ORM**.

La API pertenece al dominio de un **Jardín Infantil Privado** y permite gestionar la información de los niños matriculados y sus padres o acudientes.

La aplicación implementa:

* PostgreSQL como sistema de base de datos.
* Prisma ORM para el acceso y gestión de datos.
* Migraciones versionadas.
* Seed con datos de prueba.
* API REST con operaciones CRUD.
* Validación de datos utilizando Zod.
* Paginación.
* Manejo de errores de Prisma.
* Arquitectura separada por rutas, controladores, servicios y repositorios.

---

## 🏫 Dominio: Jardín Infantil Privado

### Recursos principales

**Child (Niño)**

Representa a los niños registrados en el jardín infantil.

Campos principales:

* `id`
* `registrationCode`
* `name`
* `age`
* `classroom`
* `enrollmentStatus`
* `parentId`
* `createdAt`
* `updatedAt`

**Parent (Padre o acudiente)**

Representa al padre o acudiente responsable del niño.

Campos principales:

* `id`
* `name`
* `email`
* `phone`
* `createdAt`
* `updatedAt`

### Relación entre entidades

La relación implementada es:

```text
Parent 1 ─────────── N Child
```

Un padre o acudiente puede estar relacionado con varios niños, mientras que cada niño tiene un padre o acudiente asociado.

```text
Parent
├── id
├── name
├── email
├── phone
│
└── children[]
        │
        ├── Child
        ├── Child
        └── Child
```

---

## 🛠️ Tecnologías utilizadas

* Node.js
* TypeScript
* Express 5
* PostgreSQL 16
* Prisma ORM 6.8.2
* Zod
* Winston
* pnpm
* Docker / Docker Compose

---

## 📁 Estructura del proyecto

```text
starter/
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
├── .env.example
├── .gitignore
├── docker-compose.yml
│
├── prisma/
│   ├── schema.prisma
│   ├── seed.ts
│   └── migrations/
│       └── 20260926032644_init/
│           └── migration.sql
│
└── src/
    ├── lib/
    │   └── prisma.ts
    │
    ├── config/
    │   └── logger.ts
    │
    ├── errors/
    │   └── AppError.ts
    │
    ├── middlewares/
    │   ├── errorHandler.ts
    │   └── notFound.ts
    │
    ├── schemas/
    │   └── items.schema.ts
    │
    ├── repositories/
    │   └── items.repository.ts
    │
    ├── services/
    │   └── items.service.ts
    │
    ├── controllers/
    │   └── items.controller.ts
    │
    ├── routes/
    │   └── items.routes.ts
    │
    ├── app.ts
    └── server.ts
```

---

## 🗄️ Base de datos

El proyecto utiliza PostgreSQL ejecutándose mediante Docker.

### Configuración

El contenedor utiliza:

```text
Database: bootcamp_dev
User: bootcamp
Port: 5433
```

El puerto `5433` se utiliza para evitar conflictos con otra instancia de PostgreSQL que se encuentra utilizando el puerto `5432`.

La variable de conexión se configura mediante `DATABASE_URL`.

Ejemplo:

```env
DATABASE_URL="postgresql://bootcamp:bootcamp123@localhost:5433/bootcamp_dev"
PORT=3000
NODE_ENV=development
```

> El archivo `.env` contiene información de configuración local y no debe subirse al repositorio.

---

# 🔄 Migraciones

La estructura de la base de datos se administra mediante Prisma Migrate.

La primera migración creada para el proyecto es:

```text
20260926032644_init
```

Para ejecutar las migraciones:

```bash
pnpm prisma migrate dev
```

Para consultar el estado de las migraciones:

```bash
pnpm prisma migrate status
```

La carpeta `prisma/migrations/` debe permanecer versionada en el repositorio.

---

# 🌱 Seed

El proyecto incluye un archivo:

```text
prisma/seed.ts
```

Este archivo crea datos iniciales para las entidades `Parent` y `Child`.

El seed genera:

* 4 padres/acudientes.
* 5 niños.

Ejemplo de niños creados:

| Código  | Nombre             | Edad | Salón       | Estado |
| ------- | ------------------ | ---: | ----------- | ------ |
| JIP-001 | Sofía Rodríguez    |    4 | Prejardín A | active |
| JIP-002 | Mateo Gómez        |    5 | Jardín A    | active |
| JIP-003 | Valentina Martínez |    3 | Párvulos A  | active |
| JIP-004 | Samuel Pérez       |    5 | Jardín B    | active |
| JIP-005 | Isabella Gómez     |    4 | Prejardín A | active |

Para ejecutar el seed:

```bash
pnpm prisma db seed
```

Resultado esperado:

```text
🌱 Iniciando seed...
✅ 4 padres creados
✅ 5 niños creados
🌱 Seed completado correctamente
```

El seed elimina previamente los datos existentes y vuelve a crear los datos de demostración, evitando duplicados al ejecutarlo nuevamente.

---

# 🚀 Instalación y ejecución

## 1. Levantar PostgreSQL

```bash
docker compose up -d
```

## 2. Instalar dependencias

```bash
pnpm install
```

## 3. Configurar variables de entorno

Crear el archivo `.env` tomando como referencia `.env.example`.

```env
DATABASE_URL="postgresql://bootcamp:bootcamp123@localhost:5433/bootcamp_dev"
PORT=3000
NODE_ENV=development
```

## 4. Generar Prisma Client

```bash
pnpm prisma generate
```

## 5. Ejecutar migraciones

```bash
pnpm prisma migrate dev
```

## 6. Cargar datos de prueba

```bash
pnpm prisma db seed
```

## 7. Iniciar el servidor

```bash
pnpm dev
```

La API estará disponible en:

```text
http://localhost:3000
```

---

# ❤️ Health Check

Para verificar que el servidor está funcionando:

```http
GET /health
```

Respuesta:

```json
{
  "status": "ok",
  "timestamp": "2026-09-26T..."
}
```

---

# 📡 API REST

La ruta base del recurso principal es:

```text
/api/v1/children
```

---

## 1. Listar niños

### GET

```http
GET /api/v1/children
```

También permite utilizar paginación:

```http
GET /api/v1/children?page=1&limit=2
```

### Respuesta

```json
{
  "data": [
    {
      "id": "uuid",
      "registrationCode": "JIP-001",
      "name": "Sofía Rodríguez",
      "age": 4,
      "classroom": "Prejardín A",
      "enrollmentStatus": "active",
      "parentId": "uuid",
      "createdAt": "2026-09-26T...",
      "updatedAt": "2026-09-26T...",
      "parent": {
        "id": "uuid",
        "name": "Carlos Rodríguez",
        "email": "carlos.rodriguez@example.com",
        "phone": "3012345678"
      }
    }
  ],
  "total": 5,
  "page": 1,
  "limit": 2
}
```

---

## 2. Consultar un niño

### GET

```http
GET /api/v1/children/:id
```

Ejemplo:

```http
GET /api/v1/children/00000000-0000-0000-0000-000000000001
```

La respuesta incluye la información del niño y su padre o acudiente relacionado.

### Niño no encontrado

Si el UUID no corresponde a un registro existente:

```json
{
  "status": "error",
  "message": "Recurso no encontrado"
}
```

Status:

```text
404 Not Found
```

---

# 3. Crear un niño

### POST

```http
POST /api/v1/children
```

### Body

```json
{
  "registrationCode": "JIP-006",
  "name": "Daniel Gómez",
  "age": 3,
  "classroom": "Párvulos B",
  "enrollmentStatus": "active",
  "parentId": "UUID_DEL_PADRE"
}
```

### Respuesta

Status:

```text
201 Created
```

La respuesta contiene el niño creado junto con la información del padre relacionado.

---

## Validación de datos

La información recibida se valida utilizando **Zod**.

Ejemplos de validaciones:

* `registrationCode` es obligatorio.
* `name` es obligatorio.
* `age` debe ser un número entero entre 1 y 6.
* `classroom` es obligatorio.
* `enrollmentStatus` solamente acepta `active` o `inactive`.
* `parentId` debe ser un UUID válido.

Cuando los datos no cumplen las reglas de validación:

```json
{
  "status": "error",
  "message": "Datos de entrada inválidos",
  "issues": []
}
```

Status:

```text
400 Bad Request
```

---

# 4. Actualizar un niño

### PUT

```http
PUT /api/v1/children/:id
```

### Body

```json
{
  "classroom": "Jardín B",
  "enrollmentStatus": "inactive"
}
```

### Respuesta

Status:

```text
200 OK
```

La respuesta contiene la información actualizada del niño.

Si el registro no existe:

```json
{
  "status": "error",
  "message": "Recurso no encontrado"
}
```

Status:

```text
404 Not Found
```

---

# 5. Eliminar un niño

### DELETE

```http
DELETE /api/v1/children/:id
```

Si el registro existe, la API responde:

```text
204 No Content
```

No se devuelve contenido en el cuerpo de la respuesta.

Si el registro no existe:

```json
{
  "status": "error",
  "message": "Recurso no encontrado"
}
```

Status:

```text
404 Not Found
```

---

# ⚠️ Manejo de errores Prisma

El repositorio transforma errores específicos de Prisma en errores de aplicación mediante `AppError`.

## P2025 — Registro no encontrado

Cuando Prisma genera el error `P2025`, se transforma en:

```text
404 Not Found
```

```json
{
  "status": "error",
  "message": "Recurso no encontrado"
}
```

## P2002 — Registro duplicado

Cuando se intenta crear un registro con un valor único ya existente, Prisma genera `P2002`.

La API responde:

```text
409 Conflict
```

```json
{
  "status": "error",
  "message": "Ya existe un registro con ese valor"
}
```

Por ejemplo, `registrationCode` es un campo único. Si se intenta registrar nuevamente:

```text
JIP-001
```

la API devuelve `409 Conflict`.

Todos los errores pasan por el middleware:

```text
src/middlewares/errorHandler.ts
```

---

# 🔢 Paginación

El endpoint de listado permite controlar la cantidad de registros mediante los parámetros:

```text
page
limit
```

Ejemplo:

```http
GET /api/v1/children?page=1&limit=2
```

La respuesta mantiene la estructura:

```json
{
  "data": [],
  "total": 5,
  "page": 1,
  "limit": 2
}
```

El límite máximo permitido por la API es de 100 registros por página.

---

# 🔐 Identificadores

Los identificadores de las entidades utilizan UUID.

Ejemplo:

```text
2a0c5fe8-3677-46c4-a6b7-5f2ff3504e16
```

Los campos `id` y las claves foráneas utilizan UUID en PostgreSQL y Prisma.

---

# 🧪 Pruebas realizadas

Durante la validación de la API se probaron los siguientes casos mediante Thunder Client:

| #  | Prueba                     | Resultado       |
| -- | -------------------------- | --------------- |
| 1  | GET listado de niños       | 200 OK          |
| 2  | GET listado con paginación | 200 OK          |
| 3  | GET niño existente         | 200 OK          |
| 4  | GET niño inexistente       | 404 Not Found   |
| 5  | POST niño válido           | 201 Created     |
| 6  | POST datos inválidos       | 400 Bad Request |
| 7  | POST código duplicado      | 409 Conflict    |
| 8  | PUT niño existente         | 200 OK          |
| 9  | PUT niño inexistente       | 404 Not Found   |
| 10 | DELETE niño existente      | 204 No Content  |
| 11 | DELETE niño inexistente    | 404 Not Found   |

---

# 📸 Evidencias

Las siguientes evidencias corresponden a las pruebas realizadas mediante Thunder Client:

### 1. GET — Listado de niños

> **Insertar aquí captura de Thunder Client**

```text
GET /api/v1/children
```

### 2. GET — Paginación

> **Insertar aquí captura de Thunder Client**

```text
GET /api/v1/children?page=1&limit=2
```

### 3. GET — Detalle

> **Insertar aquí captura de Thunder Client**

```text
GET /api/v1/children/:id
```

### 4. POST — Crear niño

> **Insertar aquí captura de Thunder Client**

```text
POST /api/v1/children
```

### 5. PUT — Actualizar niño

> **Insertar aquí captura de Thunder Client**

```text
PUT /api/v1/children/:id
```

### 6. DELETE — Eliminar niño

> **Insertar aquí captura de Thunder Client**

```text
DELETE /api/v1/children/:id
```

---

# 🌱 Evidencia del Seed

Resultado de la ejecución:

```text
🌱 Iniciando seed...
✅ 4 padres creados
✅ 5 niños creados
🌱 Seed completado correctamente
```

> **Insertar aquí captura de la terminal mostrando la ejecución de `pnpm prisma db seed`.**

---

# 📌 Entregables

El proyecto incluye:

* [x] API REST con Express.
* [x] PostgreSQL.
* [x] Prisma ORM.
* [x] Dos modelos relacionados.
* [x] Migración de base de datos.
* [x] Seed de datos.
* [x] CRUD completo.
* [x] Validación con Zod.
* [x] Manejo de errores Prisma.
* [x] Paginación.
* [x] Manejo centralizado de errores.
* [x] README con documentación del proyecto.
* [ ] Screenshots finales de Thunder Client.
* [ ] Screenshot del seed.

---

# 👩‍💻 Proyecto

**Bootcamp — Semana 05**

**Dominio:** Jardín Infantil Privado

**Recurso principal:** Child

**Recurso relacionado:** Parent

**Tecnologías:** Node.js + TypeScript + Express + PostgreSQL + Prisma ORM
