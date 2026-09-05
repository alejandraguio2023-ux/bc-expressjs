// ============================================
// ROUTES — Mapeo de URLs a controllers
// Dominio: Jardín Infantil Privado
// ============================================

import { Router } from 'express';

import * as controller from '../controllers/students.controller';

export const studentsRouter = Router();

studentsRouter.get('/', controller.getAll);

studentsRouter.get('/:id', controller.getById);

studentsRouter.post('/', controller.create);

studentsRouter.put('/:id', controller.update);

studentsRouter.delete('/:id', controller.remove);