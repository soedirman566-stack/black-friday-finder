[![make.fun bounty](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/soedirman566-stack/black-friday-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/soedirman566-stack/black-friday-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

# TagDrop — Black Friday Deal Finder

TagDrop is a static Black Friday and Cyber Monday deal finder. Every deal on
the board was checked by hand on Friday 27 November 2026: each card names the
product, the store, a link to the product at that store, the sale price, the
usual price, the discount, the time the price was checked and where the price
was read — plus an honest verdict (new low, strong deal, routine sale or
inflated) with the evidence behind it.

## What is inside

- `app/` — the site itself: plain static files, no build step, no network
  loads. `app/deals.js` holds the deal data, `app/verdicts.js` the verdict
  labels and scoring, `app/filters.js` the search/filter/sort logic,
  `app/render.js` the card rendering, `app/main.js` the page wiring and
  `app/style.css` the design.
- `screenshots/` — real renders of the site, desktop and phone sizes.
- `main.ts` — the hand-in program (Node 22, standard library only): copies
  `app/` and `screenshots/` to the output directory and writes
  `dossier.json` with the vendored make.fun frontend library.
- `vendor/makefun-frontend.ts` — the make.fun kit's dossier library,
  unchanged.

## Run it locally

Serve `app/` with any static file server, for example:

```sh
cd app && python3 -m http.server 8080
```

then open http://localhost:8080. Search, category/store/discount filters and
sorting all run locally in the browser.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.
