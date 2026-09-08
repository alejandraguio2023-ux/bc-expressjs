# 🚀 Proyecto Semana 04: Validación, Errores y Logging

## 🎯 Objetivo

Implementar una API REST para un **Jardín Infantil Privado**, integrando:

* Validación de datos con **Zod**
* Manejo estructurado de errores con **AppError**
* Middleware para errores `404` y errores generales
* Logging profesional con **Winston + Morgan**
* Arquitectura en capas: **Rutas → Controladores → Servicios → Repositorios**

---

## 🏫 Dominio asignado

**Dominio:** Jardín Infantil Privado

**Recurso principal:** Niños (`children`)

La API permite administrar la información básica de los niños registrados en el jardín infantil, incluyendo sus datos personales, aula y estado de matrícula.

---

## 📋 Modelo de datos

El recurso `Child` utiliza los siguientes campos:

| Campo              | Tipo   | Descripción                 | Validación                         |
| ------------------ | ------ | --------------------------- | ---------------------------------- |
| `id`               | number | Identificador único         | Generado automáticamente           |
| `name`             | string | Nombre completo del niño    | Obligatorio, mínimo 2 caracteres   |
| `age`              | number | Edad del niño               | Obligatorio, entero y mayor que 0  |
| `parentId`         | number | Identificador del acudiente | Debe ser un número                 |
| `classroom`        | string | Aula o grado asignado       | Obligatorio, no puede estar vacío  |
| `enrollmentStatus` | string | Estado de matrícula         | Solo permite `active` o `inactive` |
| `notes`            | string | Observaciones adicionales   | Campo opcional                     |

### Ejemplo de registro

```json
{
  "id": 1,
  "name": "Camila Torres",
  "age": 5,
  "parentId": 4,
  "classroom": "Transición",
  "enrollmentStatus": "active",
  "notes": "Le gusta participar en actividades de música."
}
```

---

## 🧪 Validación con Zod

La API utiliza **Zod** para validar los datos recibidos en las operaciones de creación y actualización.

Se implementaron:

* Schema de creación.
* Schema de actualización utilizando `.partial()`.
* Tipos TypeScript inferidos mediante `z.infer<>`.
* Validación mediante `.safeParse()`.
* Respuestas `400 Bad Request` cuando los datos enviados no cumplen las reglas.
* Arreglo `issues[]` con el detalle de los errores de validación.

### Ejemplo de respuesta de validación

```json
{
  "error": "ValidationError",
  "message": "Datos inválidos",
  "issues": [
    {
      "path": ["name"],
      "message": "El nombre debe tener al menos 2 caracteres"
    }
  ]
}
```

---

## ⚠️ Manejo de errores

El proyecto implementa una estrategia estructurada para el manejo de errores.

### AppError

La clase `AppError` permite representar errores controlados de la aplicación mediante:

* `statusCode`
* `message`
* `isOperational`

Cuando un niño no existe, el servicio genera un error `404`.

### Ejemplo

Solicitud:

```http
GET /api/v1/children/999
```

Respuesta:

```json
{
  "error": "Application Error",
  "message": "Niño con id 999 no encontrado"
}
```

### Errores contemplados

| Situación                   | Código |
| --------------------------- | -----: |
| Datos inválidos             |  `400` |
| ID no válido                |  `400` |
| Niño no encontrado          |  `404` |
| Ruta inexistente            |  `404` |
| Error interno no controlado |  `500` |

El middleware `notFound` se registra antes del `errorHandler`, permitiendo que las rutas inexistentes también sean respondidas mediante JSON.

---

## 📝 Validación del parámetro `:id`

Los identificadores recibidos mediante las rutas se validan utilizando:

```ts
z.coerce.number().int().positive()
```

Esto permite rechazar valores que no representen un identificador numérico entero y positivo.

Por ejemplo:

```http
GET /api/v1/children/abc
```

devuelve una respuesta `400 Bad Request`.

---

## 📊 Endpoints

| Método   | Ruta                   | Descripción                       |
| -------- | ---------------------- | --------------------------------- |
| `GET`    | `/api/v1/children`     | Listar niños con paginación       |
| `GET`    | `/api/v1/children/:id` | Obtener un niño por ID            |
| `POST`   | `/api/v1/children`     | Registrar un nuevo niño           |
| `PUT`    | `/api/v1/children/:id` | Actualizar información de un niño |
| `DELETE` | `/api/v1/children/:id` | Eliminar un niño                  |

### Paginación

El listado permite utilizar los parámetros:

```http
GET /api/v1/children?page=1&limit=10
```

* `page`: número de página.
* `limit`: cantidad de registros por página.

---

## 🪵 Logging

Para el registro de solicitudes y errores se utilizan:

* **Winston** como sistema principal de logging.
* **Morgan** para registrar las peticiones HTTP.

En desarrollo se utiliza un formato legible y colorizado para facilitar la visualización de los logs en consola.

Morgan se encuentra integrado con Winston mediante un `stream`, permitiendo centralizar los registros HTTP.

También se utiliza:

```ts
logger.info()
```

para informar el inicio del servidor.

Los errores controlados mediante `AppError` generan registros mediante:

```ts
logger.warn()
```

---

## 🏗️ Arquitectura

El proyecto utiliza una arquitectura por capas:

```text
Routes
   ↓
Controllers
   ↓
Services
   ↓
Repositories
```

### Routes

Define las rutas disponibles de la API.

### Controllers

Reciben las solicitudes HTTP, realizan la validación de entrada y delegan la lógica al servicio.

### Services

Contienen la lógica de negocio y manejan los errores relacionados con los recursos.

### Repositories

Se encargan del acceso y manipulación de los datos.

Esta separación permite mantener el código organizado y facilita su mantenimiento.

---

## 📁 Estructura principal

```text
src/
├── config/
│   └── logger.ts
├── errors/
│   └── AppError.ts
├── middlewares/
│   ├── errorHandler.ts
│   └── notFound.ts
├── schemas/
│   └── child.schema.ts
├── repositories/
│   └── children.repository.ts
├── services/
│   └── children.service.ts
├── controllers/
│   └── children.controller.ts
├── routes/
│   └── children.routes.ts
├── types.ts
├── app.ts
└── server.ts
```

---

## ▶️ Instalación y ejecución

### 1. Instalar dependencias

Desde la carpeta del proyecto:

```bash
pnpm install
```

### 2. Ejecutar en modo desarrollo

```bash
pnpm dev
```

El servidor estará disponible en:

```text
http://localhost:3000
```

---

## 🧪 Pruebas realizadas

Durante la validación de la API se comprobaron los siguientes escenarios:

### POST con datos inválidos

Se verificó que un body incorrecto devuelve:

```text
400 Bad Request
```

junto con un arreglo:

```json
"issues": []
```

que contiene los errores encontrados por Zod.

### GET con ID no numérico

Se comprobó la validación del parámetro:

```http
GET /api/v1/children/abc
```

Resultado esperado:

```text
400 Bad Request
```

### GET con recurso inexistente

Se comprobó:

```http
GET /api/v1/children/999
```

Resultado:

```text
404 Not Found
```

con una respuesta JSON indicando que el niño no fue encontrado.

### Ruta inexistente

También se verificó que una ruta que no existe devuelve:

```text
404 Not Found
```

en formato JSON y no una página HTML de Express.

### Logs

Se verificó la aparición de los registros HTTP y de aplicación directamente en la consola del servidor.

---

## 🛠️ Tecnologías utilizadas

* Node.js
* TypeScript
* Express
* Zod
* Winston
* Morgan
* pnpm

---

## 👩‍💻 Proyecto

**Bootcamp Backend — Semana 04**

**Tema:** Validación, Errores y Logging

**Dominio:** Jardín Infantil Privado

**Recurso:** Niños (`children`)
