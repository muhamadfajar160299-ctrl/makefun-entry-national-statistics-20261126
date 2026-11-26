# NusaStat — Portal Statistik Indonesia

[![Make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/muhamadfajar160299-ctrl/makefun-entry-national-statistics-20261126/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/muhamadfajar160299-ctrl/makefun-entry-national-statistics-20261126/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

A national statistics site for Indonesia, built as plain static files under `app/` — no build step, no network request, works on desktop and on a phone.

## What it covers

- **Beranda** — headline indicators (population, GDP, GDP per capita, growth, inflation, unemployment, poverty, life expectancy) with a year selector for 2020–2024, growth and inflation charts, densest provinces and 2024 highlights.
- **Penduduk** — age structure, population growth and density, with tabbed panels.
- **Ekonomi** — GDP growth (bar/line toggle), GDP by sector, trade 2020–2024 and key commodities.
- **Harga** — annual inflation 2015–2024 and monthly 2024, the Bank Indonesia target band, and a monitored food price.
- **Tenaga Kerja** — labour force, unemployment trend, formal vs informal work and employment by broad sector.
- **Daerah** — a province comparison picker (any two of 18 provinces) and a sortable table of population, density and poverty.
- **Sumber** — every figure's source and year, plus the methodology.

Every figure is a real published figure from BPS, Bank Indonesia, Kementerian ESDM, GAPKI, USGS or the World Bank, and each one carries its source and year on the page. Rounded figures are labelled "sekitar".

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
