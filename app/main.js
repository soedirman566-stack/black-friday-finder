// TagDrop page wiring: reads the controls, keeps the filter state and
// re-renders the grid whenever a shopper changes anything.

import { CHECKED_LABEL, DEALS } from './deals.js';
import { bestPriceByGroup, categoriesOf, filterDeals, sortDeals, storesOf } from './filters.js';
import { renderDeals } from './render.js';

const state = { query: '', category: 'all', store: 'all', minDiscount: 0, onlyReal: false, sort: 'score' };

const grid = document.querySelector('#grid');
const count = document.querySelector('#count');
const search = document.querySelector('#search');
const categorySelect = document.querySelector('#category');
const storeSelect = document.querySelector('#store');
const discountSelect = document.querySelector('#discount');
const sortSelect = document.querySelector('#sort');
const onlyReal = document.querySelector('#only-real');

function fillSelect(select, values, allLabel) {
  const all = document.createElement('option');
  all.value = 'all';
  all.textContent = allLabel;
  select.append(all);
  for (const value of values) {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = value;
    select.append(option);
  }
}

fillSelect(categorySelect, categoriesOf(DEALS), 'All categories');
fillSelect(storeSelect, storesOf(DEALS), 'All stores');

// Shareable views: a link like index.html#category=Audio&q=oled opens the
// finder with those controls already set, so a filtered board can be linked.
function applyHash() {
  const params = new URLSearchParams(location.hash.slice(1));
  if (params.has('q')) {
    state.query = params.get('q');
    search.value = state.query;
  }
  if (params.has('category')) {
    state.category = params.get('category');
    categorySelect.value = state.category;
  }
  if (params.has('store')) {
    state.store = params.get('store');
    storeSelect.value = state.store;
  }
  if (params.has('discount')) {
    state.minDiscount = Number(params.get('discount'));
    discountSelect.value = String(state.minDiscount);
  }
  if (params.has('sort')) {
    state.sort = params.get('sort');
    sortSelect.value = state.sort;
  }
}
applyHash();

const bestByGroup = bestPriceByGroup(DEALS);
const newLows = DEALS.filter((d) => d.verdict === 'new-low').length;
document.querySelector('#summary').textContent =
  `${DEALS.length} deals checked ${CHECKED_LABEL} · ${newLows} all-time lows · every price read at the store named`;

function update() {
  const visible = sortDeals(filterDeals(DEALS, state), state.sort);
  renderDeals(grid, visible, bestByGroup);
  count.textContent = `Showing ${visible.length} of ${DEALS.length} deals`;
}

search.addEventListener('input', () => {
  state.query = search.value;
  update();
});
categorySelect.addEventListener('change', () => {
  state.category = categorySelect.value;
  update();
});
storeSelect.addEventListener('change', () => {
  state.store = storeSelect.value;
  update();
});
discountSelect.addEventListener('change', () => {
  state.minDiscount = Number(discountSelect.value);
  update();
});
sortSelect.addEventListener('change', () => {
  state.sort = sortSelect.value;
  update();
});
onlyReal.addEventListener('change', () => {
  state.onlyReal = onlyReal.checked;
  update();
});

update();
