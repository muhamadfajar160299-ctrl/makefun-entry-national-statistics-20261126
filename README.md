[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/muhamadfajar160299-ctrl/makefun-entry-national-statistics-20261126/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/muhamadfajar160299-ctrl/makefun-entry-national-statistics-20261126/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

# USAStat — U.S. National Statistics Portal

A static, seven-page portal that puts the official U.S. numbers in one
place: population, GDP, prices, labor, states — every figure traced to the
Census Bureau, the Bureau of Economic Analysis, the Bureau of Labor
Statistics or the National Center for Health Statistics. Nothing here is
estimated by USAStat; anything that could not be verified against an
official publication was left out.

## What is inside

- **Home** — a "Then vs Now 2015 → 2024" strip for all eight headline
  indicators, a 2020–2024 year picker that updates every card and chart
  highlight, real GDP growth and CPI charts, the true top 10 densest
  states, and 2024 highlights.
- **Population** — population and poverty trends 2020–2024, and the five
  largest states.
- **Economy** — real GDP growth with a bars/lines toggle, GDP by industry
  for all fifteen BEA industries (no catch-all aggregate — the shares sum
  to 100% of GDP), and 2024 international trade.
- **Prices** — CPI inflation 2015–2024 against the Fed's 2% PCE target,
  and why CPI and PCE are different measures.
- **Labor** — unemployment 2015–2024, the private/government employment
  split (85.1% / 14.9%) and labor force participation (62.5%).
- **States** — compare any two of the 18 largest states, the true top 10
  densest states, and a sortable table of all 18.
- **Sources** — every source, the vintages used, and how each derived
  figure (industry shares, state density, 2015 baselines) was computed.

## Run it

```sh
node main.ts
```

`main.ts` renders the seven pages plus `styles.css` into the directory
named by `MAKEFUN_OUTPUT_DIR`, or `/output` when that variable is not
set. Standard library only — no dependencies, no build step, no network
access at runtime. The output is deterministic: two runs produce
byte-identical files.

Open `index.html` from the output directory in any browser. All pages
work from local files; charts are hand-drawn inline SVG and the only
scripts are the small page interactions (year picker, chart toggle,
state comparison, table sorting).

## Data, verified

| Figure | Value | Source |
| --- | --- | --- |
| Population 2024 | 340.1M | Census Bureau, Vintage 2024 estimates |
| GDP 2024 | $29,381B | BEA (FRED GDPA) |
| GDP per capita 2024 | $86,387 | BEA / Census |
| Real GDP growth 2024 | 3.00% | BEA |
| CPI inflation 2024 | 2.90% | BLS |
| Unemployment 2024 | 4.00% | BLS |
| Poverty rate 2024 | 10.60% | Census Bureau |
| Life expectancy 2024 | 79.0 years | NCHS |
| Largest industry, 2024 | Finance, insurance, real estate, rental & leasing — 21.4% of GDP | BEA, via ERP 2026 Table B-8 |
| Densest state, 2024 | New Jersey — 1,291.8 people/sq mi | Census Bureau |

The full source list, including the 2015 baselines behind the
"Then vs Now" strip, is on the Sources page of the site.

## License

MIT — see [LICENSE](LICENSE).
