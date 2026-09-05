// ============================================
// TYPES: Interfaz del recurso principal
// Dominio: Jardín Infantil Privado
// ============================================

export interface Item {
  id: number;
  name: string;
  age: number;
  classroom: string;
  monthlyFee: number;
  active: boolean;
}

// DTO usado para crear un nuevo niño (sin id)
export type CreateItemDto = Omit<Item, 'id'>;

// DTO para actualización
export type UpdateItemDto = Partial<CreateItemDto>;