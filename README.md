# USAStat — U.S. National Statistics Portal

[![Make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/muhamadfajar160299-ctrl/makefun-entry-national-statistics-20261126/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/muhamadfajar160299-ctrl/makefun-entry-national-statistics-20261126/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

A national statistics site for the United States, built as plain static files under `app/` — no build step, no network request, works on desktop and on a phone.

## What it covers

- **Home** — headline indicators (population, GDP, GDP per capita, growth, inflation, unemployment, poverty, life expectancy) with a year selector for 2020–2024, growth and inflation charts, densest states and 2024 highlights.
- **Population** — age structure, population growth and density, with tabbed panels.
- **Economy** — real GDP growth (bar/line toggle), GDP by industry, trade 2020–2024 and leading commodities.
- **Prices** — annual inflation 2015–2024 and monthly 2024, the Federal Reserve's 2% target, and a food price to watch.
- **Labor** — labor force, unemployment trend, private vs government jobs and employment by broad sector.
- **States** — a state comparison picker (any two of the 18 most populous states) and a sortable table of population, density and population change.
- **Sources** — every figure's source and year, plus the methodology.

Every figure is a real published figure from the U.S. Census Bureau, the Bureau of Economic Analysis, the Bureau of Labor Statistics, the National Center for Health Statistics, the Energy Information Administration or the U.S. Department of Agriculture, and each one carries its source and year on the page. Rounded figures are labelled "about".

## Structure

- `app/index.html` — the shell: header, navigation, footer
- `app/data.js` — every figure, with source and year
- `app/charts.js` — hand-written SVG charts (bar, line, donut, horizontal bars)
- `app/pages.js` — one render function per page
- `app/app.js` — hash routing and all controls
- `app/styles.css` — the whole look
- `main.ts` — hands the site in: copies `app/` and `screenshots/` to the output directory and writes `dossier.json`

## Run it

Serve `app/` with any static server, for example:

```sh
python3 -m http.server 8080 --directory app
```

Then open http://localhost:8080 — no network requests are made.

## License

MIT — see [LICENSE](LICENSE).
