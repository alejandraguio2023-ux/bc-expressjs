import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';

import { AppError } from '../errors/AppError';
import { logger } from '../config/logger';

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  // 1. Errores de validación de Zod
  if (err instanceof ZodError) {
    res.status(400).json({
      error: 'Validation Error',
      message: 'Los datos proporcionados no son válidos',
      issues: err.issues.map((issue) => ({
        field: issue.path.join('.'),
        message: issue.message,
      })),
    });

    return;
  }

  // 2. Errores operacionales de la aplicación
  if (err instanceof AppError) {
    logger.warn(err.message, {
      statusCode: err.statusCode,
      isOperational: err.isOperational,
    });

    res.status(err.statusCode).json({
      error: 'Application Error',
      message: err.message,
    });

    return;
  }

  // 3. Errores inesperados
  const isProduction = process.env['NODE_ENV'] === 'production';

  logger.error('Unhandled error', {
    error: err instanceof Error ? err.message : String(err),
    stack: err instanceof Error ? err.stack : undefined,
  });

  res.status(500).json({
    error: 'Internal Server Error',
    message: isProduction
      ? 'Ocurrió un error interno del servidor'
      : err instanceof Error
        ? err.message
        : 'Error desconocido',
    ...(isProduction
      ? {}
      : {
          stack: err instanceof Error ? err.stack : undefined,
        }),
  });
}