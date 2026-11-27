// Verdict logic for TagDrop: how a deal's honest signal is labelled, scored
// and explained. The verdict itself is researched per deal (see deals.js);
// this module turns it into something a shopper can sort and scan by.

export const VERDICT_META = {
  'new-low': {
    label: 'New low',
    rank: 0,
    blurb: 'Cheapest this has ever been, as far as our checks can tell.',
  },
  strong: {
    label: 'Strong deal',
    rank: 1,
    blurb: 'A real cut against the price this actually sells for.',
  },
  routine: {
    label: 'Routine sale',
    rank: 2,
    blurb: 'Fine if you were buying anyway; not worth rushing for.',
  },
  inflated: {
    label: 'Inflated',
    rank: 3,
    blurb: 'The percentage flatters it: the usual price is not the real price.',
  },
};

export function discountPercent(deal) {
  if (!deal.usual || deal.usual <= 0) return 0;
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

export function money(amount) {
  return amount.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function verdictOf(deal) {
  return VERDICT_META[deal.verdict] ?? VERDICT_META.routine;
}

// A single 0-100 score so "best first" sorting mixes verdict strength with
// the size of the saving instead of ranking on percentage alone.
export function dealScore(deal) {
  const verdictBonus = { 'new-low': 40, strong: 30, routine: 12, inflated: 0 };
  return (verdictBonus[deal.verdict] ?? 0) + discountPercent(deal);
}
