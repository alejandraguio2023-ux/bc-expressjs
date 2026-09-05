import express from 'express';
import type { Application, Request, Response, NextFunction } from 'express';
import { itemsRouter } from './routes/items.routes.js';

export function createApp(): Application {
  const app = express();

  // 1. Parsear JSON
  app.use(express.json());

  // 2. Logger personalizado
  app.use((req, res, next) => {
    const start = Date.now();

    res.on('finish', () => {
      const duration = Date.now() - start;

      console.log(
        `${req.method} ${req.originalUrl} - ${res.statusCode} (${duration} ms)`
      );
    });

    next();
  });

  // 3. Health Check
  app.get('/health', (_req, res) => {
    res.json({
      status: 'ok',
      message: 'Servidor del Jardín Infantil Privado funcionando'
    });
  });

  // 4. Rutas
  app.use('/api/v1/items', itemsRouter);

  // 5. 404 Handler
  app.use((_req, res) => {
    res.status(404).json({
      error: 'Ruta no encontrada'
    });
  });

  // 6. Error Handler Global
  app.use(
    (
      err: Error,
      _req: Request,
      res: Response,
      _next: NextFunction
    ) => {
      console.error(err);

      res.status(500).json({
        error: 'Error interno del servidor'
      });
    }
  );

  return app;
}