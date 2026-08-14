# 🏫 Procesador de Datos - Jardín Infantil Privado

## Descripción

Este proyecto consiste en una aplicación de línea de comandos (CLI) desarrollada con **Node.js** y **TypeScript**, cuya finalidad es procesar la información de un **Jardín Infantil Privado**.

La aplicación lee la información desde un archivo JSON, permite filtrar los datos por salón, calcula estadísticas generales y genera un reporte en formato JSON.

---

## Dominio

El dominio seleccionado es **Jardín Infantil Privado**.

El recurso principal representa los niños matriculados en el jardín.

### Campos del recurso

| Campo | Descripción |
|--------|-------------|
| id | Identificador del niño |
| name | Nombre completo del niño |
| category | Salón al que pertenece |
| price | Valor de la mensualidad |
| stock | Edad del niño |
| active | Estado de la matrícula (Activa/Inactiva) |

---

## Funcionalidades

- Leer la información desde un archivo JSON.
- Filtrar niños por salón.
- Calcular estadísticas generales.
- Generar un reporte en formato JSON.
- Manejar errores cuando el archivo o la categoría no existen.

---

## Estructura del proyecto

```text
starter
│
├── data
│   └── children.json
│
├── output
│   └── report.json
│
├── src
│   ├── index.ts
│   ├── processor.ts
│   ├── reader.ts
│   ├── writer.ts
│   └── types.ts
```

---

## Instalación

Instalar las dependencias:

```bash
pnpm install
```

Compilar el proyecto:

```bash
pnpm build
```

Ejecutar la aplicación:

```bash
pnpm dev
```

---

## Ejemplo de uso

Filtrar por salón:

```bash
pnpm dev -- --category "Pre-Kínder"
```

---

## Tecnologías utilizadas

- Node.js
- TypeScript
- PNPM
- fs/promises
- Async/Await

---

## Reporte generado

Al ejecutar la aplicación, se genera automáticamente el archivo:

```text
output/report.json
```