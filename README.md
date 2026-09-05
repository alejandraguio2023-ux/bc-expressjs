# 🏫 Proyecto Semana 02 — Servidor Express con CRUD completo

## 🎯 Objetivo

Construir una API REST utilizando **Node.js, Express 5 y TypeScript**, aplicando operaciones CRUD, middlewares personalizados, almacenamiento en memoria y manejo adecuado de códigos de estado HTTP.

El proyecto está adaptado al dominio de un **Jardín Infantil Privado**, permitiendo gestionar la información de los niños matriculados.

---

## 📋 Dominio

**Dominio:** Jardín Infantil Privado

**Recurso principal:** Niño

La API permite registrar, consultar, actualizar y eliminar información de los niños matriculados en el jardín infantil.

### Campos del recurso

| Campo        | Tipo    | Descripción                    |
| ------------ | ------- | ------------------------------ |
| `id`         | number  | Identificador único del niño   |
| `name`       | string  | Nombre completo del niño       |
| `age`        | number  | Edad del niño                  |
| `classroom`  | string  | Salón o grado al que pertenece |
| `monthlyFee` | number  | Valor de la mensualidad        |
| `active`     | boolean | Estado de la matrícula         |

---

## 🗂️ Estructura del proyecto

```text
starter/
├── package.json
├── tsconfig.json
├── .env.example
└── src/
    ├── app.ts
    ├── server.ts
    ├── types.ts
    ├── store.ts
    └── routes/
        └── items.routes.ts
```

### Descripción de los archivos

* **`app.ts`**: configuración de Express y registro de middlewares y rutas.
* **`server.ts`**: punto de entrada de la aplicación y arranque del servidor.
* **`types.ts`**: definición de los tipos e interfaces del recurso.
* **`store.ts`**: almacenamiento en memoria y operaciones CRUD.
* **`routes/items.routes.ts`**: definición de los endpoints de la API.

---

## 🔄 Operaciones CRUD

La API implementa las cinco operaciones requeridas:

| Método | Endpoint            | Descripción                          | Código                             |
| ------ | ------------------- | ------------------------------------ | ---------------------------------- |
| GET    | `/api/v1/items`     | Listar todos los niños               | `200 OK`                           |
| GET    | `/api/v1/items/:id` | Obtener un niño por ID               | `200 OK` / `404 Not Found`         |
| POST   | `/api/v1/items`     | Registrar un nuevo niño              | `201 Created`                      |
| PUT    | `/api/v1/items/:id` | Actualizar la información de un niño | `200 OK` / `404 Not Found`         |
| DELETE | `/api/v1/items/:id` | Eliminar un niño                     | `204 No Content` / `404 Not Found` |

> Se mantiene la ruta `/api/v1/items` proporcionada por la estructura inicial del proyecto, mientras que el modelo de datos fue adaptado al dominio de un Jardín Infantil Privado.

---

## 🧩 Middlewares

La aplicación implementa los siguientes middlewares:

### `express.json()`

Permite recibir y procesar información enviada en formato JSON en las solicitudes HTTP.

### Logger personalizado

Registra información de cada solicitud realizada al servidor:

* Método HTTP
* URL
* Código de respuesta
* Tiempo de ejecución

Ejemplo:

```text
GET /api/v1/items - 200 (27 ms)
```

### Handler 404

Gestiona las solicitudes realizadas a rutas que no existen dentro de la API.

### Error Handler Global

La aplicación cuenta con un middleware global para el manejo de errores, ubicado después de las rutas y del handler 404.

---

## 💾 Store en memoria

El proyecto utiliza un **array en memoria como almacenamiento temporal**, sin utilizar una base de datos.

El archivo `store.ts` implementa las siguientes operaciones:

* `getAll()` — obtiene todos los niños registrados.
* `getById(id)` — obtiene un niño por su identificador.
* `create(data)` — registra un nuevo niño.
* `update(id, data)` — actualiza la información de un niño.
* `remove(id)` — elimina un niño y retorna un valor booleano indicando el resultado.

Este enfoque se utiliza de acuerdo con los objetivos del ejercicio y permite practicar la implementación de operaciones CRUD antes de utilizar una base de datos.

---

## 🛠️ Tecnologías utilizadas

* **Node.js**
* **Express 5**
* **TypeScript**
* **PNPM**

---

## 📦 Instalación

Clonar o descargar el proyecto y acceder a la carpeta correspondiente.

Instalar las dependencias:

```bash
pnpm install
```

---

## ▶️ Ejecución

Para ejecutar el servidor en modo desarrollo:

```bash
pnpm dev
```

El servidor estará disponible en:

```text
http://localhost:3000
```

Para compilar el proyecto:

```bash
pnpm build
```

---

## 🧪 Pruebas de la API

Las operaciones CRUD fueron probadas utilizando **Thunder Client**.

### 1. Listar todos los niños

```http
GET /api/v1/items
```

Respuesta esperada:

```text
200 OK
```

---

### 2. Obtener un niño por ID

```http
GET /api/v1/items/1
```

Respuesta esperada:

```text
200 OK
```

Si el niño no existe:

```text
404 Not Found
```

---

### 3. Registrar un nuevo niño

```http
POST /api/v1/items
```

Ejemplo de cuerpo:

```json
{
  "name": "Juan Pérez",
  "age": 5,
  "classroom": "Prejardín",
  "monthlyFee": 850000,
  "active": true
}
```

Respuesta esperada:

```text
201 Created
```

---

### 4. Actualizar un niño

```http
PUT /api/v1/items/1
```

Ejemplo de cuerpo:

```json
{
  "name": "Juan Pérez",
  "age": 6,
  "classroom": "Transición",
  "monthlyFee": 900000,
  "active": true
}
```

Respuesta esperada:

```text
200 OK
```

Si el niño no existe:

```text
404 Not Found
```

---

### 5. Eliminar un niño

```http
DELETE /api/v1/items/1
```

Respuesta esperada:

```text
204 No Content
```

La respuesta no debe contener cuerpo.

Si el niño no existe:

```text
404 Not Found
```

---

## 💡 Decisiones de diseño

### Adaptación al dominio

El proyecto base fue adaptado al dominio de un **Jardín Infantil Privado**, utilizando el recurso `Item` para representar a los niños matriculados.

Los campos originales fueron reemplazados por información relacionada con el contexto del jardín infantil:

* Nombre del niño
* Edad
* Salón
* Mensualidad
* Estado de matrícula

### Almacenamiento

Se utiliza un array en memoria como almacenamiento temporal, sin conexión a una base de datos, debido a que el ejercicio está orientado al aprendizaje de las operaciones CRUD y del funcionamiento de una API REST.

### Identificación de recursos

Cada niño cuenta con un identificador numérico único (`id`), utilizado para realizar consultas, actualizaciones y eliminaciones específicas.

### Códigos HTTP

Se utilizan códigos de estado HTTP de acuerdo con el resultado de cada operación:

* `200 OK` para consultas y actualizaciones exitosas.
* `201 Created` para la creación de un nuevo recurso.
* `204 No Content` para eliminaciones exitosas.
* `404 Not Found` cuando el recurso solicitado no existe.

### Organización del proyecto

La aplicación se divide en archivos independientes para separar responsabilidades entre configuración del servidor, tipos, almacenamiento y rutas.

---

## 📸 Evidencias

Se realizaron pruebas de las cinco operaciones CRUD mediante **Thunder Client**:

1. GET — Listar niños.
2. GET — Obtener niño por ID.
3. POST — Crear niño.
4. PUT — Actualizar niño.
5. DELETE — Eliminar niño.

Las capturas de pantalla de estas pruebas hacen parte de los entregables del proyecto.

---

## 📦 Entregables

1. **Código fuente** de la API REST adaptado al dominio de Jardín Infantil Privado.
2. **Screenshots de Thunder Client** demostrando las cinco operaciones CRUD funcionando.
3. **README** con la descripción del dominio, recurso implementado y decisiones de diseño.

---

## 👩‍💻 Proyecto

**Semana 02 — Servidor Express con CRUD completo**

**Dominio:** Jardín Infantil Privado

**Tecnologías:** Node.js + Express 5 + TypeScript
