// ============================================
// WRITER — Escribe el reporte en output/report.json
// ============================================

import { writeFile, mkdir } from 'fs/promises';
import { resolve } from 'path';
import type { Report } from './types.js';

export async function writeReport(report: Report): Promise<void> {
  const outputDir = resolve(process.cwd(), 'output');
  const outputFile = resolve(outputDir, 'report.json');

  try {
    // Crear la carpeta output si no existe
    await mkdir(outputDir, { recursive: true });

    // Escribir el reporte con formato legible
    await writeFile(
      outputFile,
      JSON.stringify(report, null, 2),
      'utf-8'
    );

    console.log(`✅ Reporte generado correctamente en: ${outputFile}`);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Error desconocido';

    throw new Error(`No fue posible escribir el reporte: ${message}`);
  }
}