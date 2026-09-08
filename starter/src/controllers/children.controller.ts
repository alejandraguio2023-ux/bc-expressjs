import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';

import * as service from '../services/children.service';
import {
  createChildSchema,
  updateChildSchema,
} from '../schemas/child.schema';

const paginationSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(10),
});

export async function findAll(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const parsed = paginationSchema.safeParse({
      page: req.query.page,
      limit: req.query.limit,
    });

    if (!parsed.success) {
      return res.status(400).json({
        error: 'ValidationError',
        message: 'Los parámetros de paginación no son válidos',
        issues: parsed.error.issues,
      });
    }

    const result = await service.list(parsed.data.page, parsed.data.limit);

    res.json(result);
  } catch (err) {
    next(err);
  }
}

export async function findById(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const idSchema = z.coerce.number().int().positive();
    const parsed = idSchema.safeParse(req.params.id);

    if (!parsed.success) {
      return res.status(400).json({
        error: 'ValidationError',
        message: 'El id debe ser un número entero positivo',
        issues: parsed.error.issues,
      });
    }

    const child = await service.getById(parsed.data);

    res.json({ data: child });
  } catch (err) {
    next(err);
  }
}

export async function create(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const parsed = createChildSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        error: 'ValidationError',
        message: 'Datos inválidos',
        issues: parsed.error.issues,
      });
    }

    const child = await service.create(parsed.data);

    res.status(201).json({ data: child });
  } catch (err) {
    next(err);
  }
}

export async function update(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const idSchema = z.coerce.number().int().positive();
    const parsedId = idSchema.safeParse(req.params.id);

    if (!parsedId.success) {
      return res.status(400).json({
        error: 'ValidationError',
        message: 'El id debe ser un número entero positivo',
        issues: parsedId.error.issues,
      });
    }

    const parsedBody = updateChildSchema.safeParse(req.body);

    if (!parsedBody.success) {
      return res.status(400).json({
        error: 'ValidationError',
        message: 'Datos inválidos',
        issues: parsedBody.error.issues,
      });
    }

    const child = await service.update(parsedId.data, parsedBody.data);

    res.json({ data: child });
  } catch (err) {
    next(err);
  }
}

export async function remove(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const idSchema = z.coerce.number().int().positive();
    const parsed = idSchema.safeParse(req.params.id);

    if (!parsed.success) {
      return res.status(400).json({
        error: 'ValidationError',
        message: 'El id debe ser un número entero positivo',
        issues: parsed.error.issues,
      });
    }

    await service.remove(parsed.data);

    res.status(204).send();
  } catch (err) {
    next(err);
  }
}