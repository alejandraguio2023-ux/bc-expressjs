// ============================================
// PROCESSOR — Filtra y calcula estadísticas
// ============================================

import type { Child, ChildSummary } from './types.js';

export function filterByCategory(
  children: Child[],
  categoryFilter: string | null
): Child[] {
  if (!categoryFilter) {
    return children;
  }

  const normalizedFilter = categoryFilter.trim().toLowerCase();
  const filtered = children.filter(
    (child) => child.category.toLowerCase() === normalizedFilter
  );

  if (filtered.length === 0) {
    const categories = [...new Set(children.map((child) => child.category))].sort();

    throw new Error(
      `La categoría "${categoryFilter}" no existe.\nCategorías disponibles: ${categories.join(', ')}`
    );
  }

  return filtered;
}

export function calculateSummary(children: Child[]): ChildSummary {
  const total = children.length;

  const active = children.filter((child) => child.active).length;
  const inactive = total - active;

  const totalPrice = children.reduce((sum, child) => sum + child.price, 0);

  const averagePrice = total === 0 ? 0 : Number((totalPrice / total).toFixed(2));

  const highestPriceItem =
    children.length === 0
      ? null
      : children.reduce((prev, current) =>
          current.price > prev.price ? current : prev
        );

  const lowestPriceItem =
    children.length === 0
      ? null
      : children.reduce((prev, current) =>
          current.price < prev.price ? current : prev
        );

  const categories = [...new Set(children.map((child) => child.category))].sort();

  return {
    total,
    active,
    inactive,
    averagePrice,
    highestPriceItem,
    lowestPriceItem,
    categories,
  };
}