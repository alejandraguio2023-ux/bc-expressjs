import { z } from 'zod';

export const createChildSchema = z.object({
  name: z
    .string({ error: 'name es obligatorio' })
    .min(2, 'name debe tener al menos 2 caracteres')
    .trim(),

  age: z
    .number({ error: 'age es obligatorio y debe ser un número' })
    .int('age debe ser un número entero')
    .min(1, 'age debe ser mínimo 1')
    .max(6, 'age debe ser máximo 6'),

  parentId: z
    .number({ error: 'parentId es obligatorio y debe ser un número' })
    .int('parentId debe ser un número entero')
    .positive('parentId debe ser mayor a 0'),

  classroom: z
    .string({ error: 'classroom es obligatorio' })
    .min(1, 'classroom no puede estar vacío')
    .trim(),

  enrollmentStatus: z
    .enum(['active', 'inactive'], {
      error: 'enrollmentStatus debe ser active o inactive',
    })
    .default('active'),

  notes: z
    .string()
    .trim()
    .optional(),
});

export const updateChildSchema = createChildSchema.partial();

export type CreateChildDto = z.infer<typeof createChildSchema>;
export type UpdateChildDto = z.infer<typeof updateChildSchema>;