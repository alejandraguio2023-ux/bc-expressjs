
import { z } from 'zod';

export const createItemSchema = z.object({
  registrationCode: z
    .string()
    .min(1, 'El código de matrícula es obligatorio')
    .max(50, 'El código de matrícula no puede superar 50 caracteres'),

  name: z
    .string()
    .min(1, 'El nombre es obligatorio')
    .max(100, 'El nombre no puede superar 100 caracteres'),

  age: z
    .number()
    .int('La edad debe ser un número entero')
    .min(1, 'La edad debe ser mayor que 0')
    .max(6, 'La edad no puede ser mayor que 6'),

  classroom: z
    .string()
    .min(1, 'El salón es obligatorio')
    .max(50, 'El salón no puede superar 50 caracteres'),

  enrollmentStatus: z.enum(['active', 'inactive']),

  parentId: z
    .string()
    .uuid('El parentId debe ser un UUID válido'),
});

export const updateItemSchema = createItemSchema.partial();

export type CreateItemDto = z.infer<typeof createItemSchema>;
export type UpdateItemDto = z.infer<typeof updateItemSchema>;