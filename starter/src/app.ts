import express from 'express';

import { morganMiddleware } from './config/logger';
import childrenRouter from './routes/children.routes';

import { notFound } from './middlewares/notFound';
import { errorHandler } from './middlewares/errorHandler';

const app = express();

// Middlewares generales
app.use(express.json());
app.use(morganMiddleware);

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

// Rutas del dominio
app.use('/api/v1/children', childrenRouter);

// Middleware para rutas inexistentes
app.use(notFound);

// Middleware global de errores — debe ser el último
app.use(errorHandler);

export default app;