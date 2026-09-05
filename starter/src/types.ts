// ============================================
// TYPES — Dominio: Jardín Infantil Privado
// ============================================

export interface Student {
  id: number;
  fullName: string;
  age: number;
  classroom: string;
  guardianName: string;
  active: boolean;
  createdAt: string;
}

// DTO para crear — sin campos auto-generados
export type CreateStudentDto = Omit<Student, 'id' | 'createdAt'>;

// DTO para actualizar — todos los campos opcionales
export type UpdateStudentDto = Partial<CreateStudentDto>;

// Contratos de respuesta
export interface SingleResponse<T> {
  data: T;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

export interface ErrorResponse {
  error: string;
  message: string;
}

export class AppError extends Error {
  constructor(
    public statusCode: number,
    message: string,
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export interface PaginationParams {
  page: number;
  limit: number;
}