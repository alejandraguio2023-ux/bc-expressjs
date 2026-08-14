// ============================================
// READER — Lee el archivo de datos JSON
// ============================================

import { readFile } from 'fs/promises';
import { resolve } from 'path';
import type { Child } from './types.js';

export async function readChildren(): Promise<Child[]> {
  const filePath = resolve(process.cwd(), 'data', 'children.json');

  try {
    const raw = await readFile(filePath, 'utf-8');
    const parsed = JSON.parse(raw) as unknown;

    if (!Array.isArray(parsed)) {
      throw new Error('El contenido del archivo debe ser un arreglo de niños');
    }

    return parsed as Child[];
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Error desconocido';

    throw new Error(`No fue posible leer el archivo children.json: ${message}`);
  }
}