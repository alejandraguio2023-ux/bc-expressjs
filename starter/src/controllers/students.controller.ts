// ============================================
// CONTROLLER — Interfaz HTTP
// Dominio: Jardín Infantil Privado
// ============================================

import {
  Request,
  Response,
  NextFunction,
} from 'express';

import * as service from '../services/students.service';

import { AppError } from '../types';

export async function getAll(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const page = Number(req.query.page ?? 1);
    const limit = Number(req.query.limit ?? 10);

    const result = await service.findAll({
      page,
      limit,
    });

    res.json(result);
  } catch (err) {
    next(err);
  }
}

export async function getById(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
      throw new AppError(400, 'id must be a positive integer');
    }

    const student = await service.findById(id);

    if (!student) {
      res.status(404).json({
        error: 'Not Found',
        message: `Student ${id} not found`,
      });

      return;
    }

    res.json({
      data: student,
    });
  } catch (err) {
    next(err);
  }
}

export async function create(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const student = await service.create(req.body);

    res.status(201).json({
      data: student,
    });
  } catch (err) {
    next(err);
  }
}

export async function update(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
      throw new AppError(400, 'id must be a positive integer');
    }

    const updated = await service.update(id, req.body);

    if (!updated) {
      res.status(404).json({
        error: 'Not Found',
        message: `Student ${id} not found`,
      });

      return;
    }

    res.json({
      data: updated,
    });
  } catch (err) {
    next(err);
  }
}

export async function remove(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
      throw new AppError(400, 'id must be a positive integer');
    }

    const removed = await service.remove(id);

    if (!removed) {
      res.status(404).json({
        error: 'Not Found',
        message: `Student ${id} not found`,
      });

      return;
    }

    res.status(204).send();
  } catch (err) {
    next(err);
  }
}