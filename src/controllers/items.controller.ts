
import { Request, Response, NextFunction } from 'express';

import * as service from '../services/items.service';
import {
  createItemSchema,
  updateItemSchema,
} from '../schemas/items.schema';

export async function getAll(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const page = Math.max(
      1,
      Number.parseInt(String(req.query.page ?? '1'), 10) || 1,
    );

    const limit = Math.min(
      100,
      Math.max(
        1,
        Number.parseInt(String(req.query.limit ?? '10'), 10) || 10,
      ),
    );

    const result = await service.listChildren(page, limit);

    res.json(result);
  } catch (error) {
    next(error);
  }
}

export async function getById(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const id = String(req.params.id);

    const child = await service.getChild(id);

    res.json(child);
  } catch (error) {
    next(error);
  }
}

export async function create(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const result = createItemSchema.safeParse(req.body);

    if (!result.success) {
      res.status(400).json({
        status: 'error',
        message: 'Datos de entrada inválidos',
        issues: result.error.issues,
      });
      return;
    }

    const child = await service.createChild(result.data);

    res.status(201).json(child);
  } catch (error) {
    next(error);
  }
}

export async function update(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const result = updateItemSchema.safeParse(req.body);

    if (!result.success) {
      res.status(400).json({
        status: 'error',
        message: 'Datos de entrada inválidos',
        issues: result.error.issues,
      });
      return;
    }

    const id = String(req.params.id);

    const child = await service.updateChild(id, result.data);

    res.json(child);
  } catch (error) {
    next(error);
  }
}

export async function remove(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const id = String(req.params.id);

    await service.deleteChild(id);

    res.status(204).send();
  } catch (error) {
    next(error);
  }
}
