// ============================================
// APP — Configuración Express
// ============================================

import express from 'express';

import { studentsRouter } from './routes/students.routes';

import { AppError, ErrorResponse } from './types';

const app = express();

app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    week: '03',
    project: 'api-arquitectura',
  });
});

app.use('/api/v1/students', studentsRouter);

// Error handler — no modificar

app.use(
  (
    err: Error,
    _req: express.Request,
    res: express.Response,
    _next: express.NextFunction,
  ) => {
    console.error(err.message);

    const response: ErrorResponse = {
      error: 'Internal Server Error',
      message: err.message,
    };

    const statusCode = getStatusCode(err);
    const error = statusCode === 400 ? 'Bad Request' : 'Internal Server Error';

    res.status(statusCode).json({
      ...response,
      error,
    });
  },
);

function getStatusCode(err: Error): number {
  if (err instanceof AppError) {
    return err.statusCode;
  }

  const errorWithStatus = err as Error & {
    statusCode?: unknown;
  };

  return typeof errorWithStatus.statusCode === 'number'
    ? errorWithStatus.statusCode
    : 500;
}

export default app;