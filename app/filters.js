// Filtering and sorting for TagDrop. Pure functions over the deal list so
// the search box, the three filters and the sort order all compose.

import { dealScore, discountPercent, verdictOf } from './verdicts.js';

export function categoriesOf(deals) {
  return [...new Set(deals.map((d) => d.category))].sort();
}

export function storesOf(deals) {
  return [...new Set(deals.map((d) => d.store))].sort();
}

export function filterDeals(deals, state) {
  const query = state.query.trim().toLowerCase();
  return deals.filter((deal) => {
    if (query) {
      const haystack = `${deal.product} ${deal.store} ${deal.category}`.toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    if (state.category !== 'all' && deal.category !== state.category) return false;
    if (state.store !== 'all' && deal.store !== state.store) return false;
    if (state.minDiscount > 0 && discountPercent(deal) < state.minDiscount) return false;
    if (state.onlyReal && verdictOf(deal).rank > 1) return false;
    return true;
  });
}

const SORTERS = {
  score: (a, b) => dealScore(b) - dealScore(a),
  discount: (a, b) => discountPercent(b) - discountPercent(a),
  savings: (a, b) => b.usual - b.sale - (a.usual - a.sale),
  'price-low': (a, b) => a.sale - b.sale,
  'price-high': (a, b) => b.sale - a.sale,
};

export function sortDeals(deals, sortKey) {
  const sorter = SORTERS[sortKey] ?? SORTERS.score;
  return [...deals].sort(sorter);
}

// Cheapest offer per product group, so cross-store pairs can be flagged.
export function bestPriceByGroup(deals) {
  const best = new Map();
  for (const deal of deals) {
    const current = best.get(deal.group);
    if (!current || deal.sale < current.sale) best.set(deal.group, deal);
  }
  return best;
}
