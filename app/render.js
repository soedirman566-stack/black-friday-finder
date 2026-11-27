// Rendering for TagDrop: turns deal objects into cards. All text is built
// with textContent so deal data can never inject markup into the page.

import { CHECKED_LABEL } from './deals.js';
import { discountPercent, money, verdictOf } from './verdicts.js';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export function dealCard(deal, cheapest) {
  const pct = discountPercent(deal);
  const verdict = verdictOf(deal);
  const card = el('article', 'card');
  card.dataset.verdict = deal.verdict;

  const top = el('div', 'card-top');
  top.append(el('span', 'store', deal.store), el('span', 'discount', `-${pct}%`));
  card.append(top);

  card.append(el('h3', 'product', deal.product));
  card.append(el('p', 'category', deal.category));

  const prices = el('div', 'prices');
  prices.append(el('span', 'sale', money(deal.sale)), el('span', 'usual', money(deal.usual)));
  card.append(prices);
  card.append(el('p', 'saves', `You save ${money(deal.usual - deal.sale)}`));

  const badge = el('p', `verdict verdict-${deal.verdict}`, verdict.label);
  card.append(badge);
  card.append(el('p', 'evidence', deal.evidence));
  if (deal.note) card.append(el('p', 'note', deal.note));
  if (cheapest && cheapest.id !== deal.id) {
    card.append(el('p', 'cheaper', `Cheaper at ${cheapest.store}: ${money(cheapest.sale)}`));
  } else if (cheapest && cheapest.id === deal.id) {
    card.append(el('p', 'cheaper best', 'Lowest price across the stores we checked'));
  }

  const foot = el('div', 'card-foot');
  const link = el('a', 'buy', 'See it at ' + deal.store);
  link.href = deal.url;
  link.rel = 'noopener';
  foot.append(link);
  foot.append(el('span', 'checked', `Checked ${CHECKED_LABEL} · ${deal.checkedAt}`));
  card.append(foot);
  card.append(el('p', 'source', `Price read at: ${deal.source}`));
  return card;
}

export function renderDeals(container, deals, bestByGroup) {
  container.replaceChildren();
  if (deals.length === 0) {
    container.append(el('p', 'empty', 'No deals match that search. Loosen a filter and try again.'));
    return;
  }
  for (const deal of deals) {
    container.append(dealCard(deal, bestByGroup.get(deal.group)));
  }
}
