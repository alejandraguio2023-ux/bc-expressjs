import { createApp } from './app.js';

const PORT = Number(process.env.PORT ?? 3000);
const app = createApp();

// Iniciar servidor
const server = app.listen(PORT, () => {
  console.log(`🚀 Servidor ejecutándose en http://localhost:${PORT}`);
});

// Función para cerrar el servidor correctamente
function gracefulShutdown(signal: string): void {
  console.log(`\n📴 Señal ${signal} recibida. Cerrando servidor...`);

  server.close(() => {
    console.log('✅ Servidor detenido correctamente.');
    process.exit(0);
  });
}

// Escuchar señales del sistema
process.on('SIGINT', () => gracefulShutdown('SIGINT'));
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));