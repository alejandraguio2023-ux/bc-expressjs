// ============================================
// TIPOS — Registro de niños del Jardín Infantil Privado
// ============================================

export interface Child {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  active: boolean;
}

// Resumen que el procesador debe calcular
export interface ChildSummary {
  total: number;
  active: number;
  inactive: number;
  averagePrice: number;
  highestPriceItem: Child | null;
  lowestPriceItem: Child | null;
  categories: string[];
}

// Reporte final que se escribirá en output/report.json
export interface Report {
  generatedAt: string;
  appliedFilter: string | null;
  summary: ChildSummary;
  children: Child[];
}