// ============================================
// ENTRY POINT — Orquesta todo el flujo
// ============================================

import { readChildren } from './reader.js';
import { filterByCategory, calculateSummary } from './processor.js';
import { writeReport } from './writer.js';
import type { Report } from './types.js';

function parseCategoryFilter(args: string[]): string | null {
  const categoryIndex = args.indexOf('--category');

  if (categoryIndex === -1) {
    return null;
  }

  return args[categoryIndex + 1] ?? null;
}

async function main(): Promise<void> {
  try {
    const categoryFilter = parseCategoryFilter(process.argv.slice(2));
    const children = await readChildren();

    let filteredChildren = children;
    let appliedFilter: string | null = null;

    if (categoryFilter) {
      try {
        filteredChildren = filterByCategory(children, categoryFilter);
        appliedFilter = categoryFilter;
      } catch (error) {
        const message =
          error instanceof Error ? error.message : 'Error desconocido';

        console.warn(`⚠️ ${message}`);
      }
    }

    const summary = calculateSummary(filteredChildren);

    const report: Report = {
      generatedAt: new Date().toISOString(),
      appliedFilter,
      summary,
      children: filteredChildren,
    };

    console.log('\n🏫 Resumen del Jardín Infantil Privado\n');
    console.log(`👦 Total de niños registrados: ${summary.total}`);
    console.log(
      `✅ Matrículas activas: ${summary.active} | ❌ Inactivas: ${summary.inactive}`
    );
    console.log(
      `💰 Mensualidad promedio: $${summary.averagePrice.toFixed(2)}`
    );

    console.log(
      `📈 Mensualidad más alta: ${summary.highestPriceItem?.name ?? 'N/A'} ($${summary.highestPriceItem?.price.toFixed(2) ?? '0.00'})`
    );

    console.log(
      `📉 Mensualidad más baja: ${summary.lowestPriceItem?.name ?? 'N/A'} ($${summary.lowestPriceItem?.price.toFixed(2) ?? '0.00'})`
    );

    console.log(
      `🏫 Salones disponibles: ${summary.categories.join(', ') || 'N/A'}`
    );

    await writeReport(report);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Error desconocido';

    console.error(`❌ ${message}`);
    process.exit(1);
  }
}

void main();