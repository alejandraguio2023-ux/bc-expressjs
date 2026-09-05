import type { Item, CreateItemDto, UpdateItemDto } from './types.js';

// Store en memoria — simula una base de datos sin persistencia
const items: Item[] = [];
let nextId = 1;

// Obtener todos los niños
export function getAll(): Item[] {
  return items;
}

// Obtener un niño por ID
export function getById(id: number): Item | undefined {
  return items.find((item) => item.id === id);
}

// Crear un nuevo niño
export function create(data: CreateItemDto): Item {
  const newItem: Item = {
    id: nextId++,
    ...data,
  };

  items.push(newItem);

  return newItem;
}

// Actualizar un niño existente
export function update(id: number, data: UpdateItemDto): Item | undefined {
  const item = items.find((item) => item.id === id);

  if (!item) {
    return undefined;
  }

  Object.assign(item, data);

  return item;
}

// Eliminar un niño
export function remove(id: number): boolean {
  const index = items.findIndex((item) => item.id === id);

  if (index === -1) {
    return false;
  }

  items.splice(index, 1);

  return true;
}