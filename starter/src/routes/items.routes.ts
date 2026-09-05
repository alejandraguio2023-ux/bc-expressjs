import { Router } from 'express';
import * as store from '../store.js';
import type { CreateItemDto, UpdateItemDto } from '../types.js';

export const itemsRouter = Router();

// GET /items — Listar todos los recursos
itemsRouter.get('/', (_req, res) => {
  const items = store.getAll();
  res.status(200).json(items);
});

// GET /items/:id — Obtener recurso por ID
itemsRouter.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  const item = store.getById(id);

  if (!item) {
    return res.status(404).json({
      message: 'Niño no encontrado'
    });
  }

  res.status(200).json(item);
});

// POST /items — Crear nuevo recurso
itemsRouter.post('/', (req, res) => {
  const data: CreateItemDto = req.body;

  const newItem = store.create(data);

  res.status(201).json(newItem);
});

// PUT /items/:id — Actualizar recurso
itemsRouter.put('/:id', (req, res) => {
  const id = Number(req.params.id);
  const data: UpdateItemDto = req.body;

  const updatedItem = store.update(id, data);

  if (!updatedItem) {
    return res.status(404).json({
      message: 'Niño no encontrado'
    });
  }

  res.status(200).json(updatedItem);
});

// DELETE /items/:id — Eliminar recurso
itemsRouter.delete('/:id', (req, res) => {
  const id = Number(req.params.id);

  const removed = store.remove(id);

  if (!removed) {
    return res.status(404).json({
      message: 'Niño no encontrado'
    });
  }

  res.sendStatus(204);
});