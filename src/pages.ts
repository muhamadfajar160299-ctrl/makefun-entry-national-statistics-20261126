// Page rendering for USAStat. Each function below returns one complete,
// self-contained HTML page: shared header and navigation, the page body,
// and the small inline script that page needs. Charts are inline SVG
// produced by charts.ts from the tables in data.ts.

import {
  INDICATORS,
  THEN_VS_NOW,
  GROWTH_YEARS,
  REAL_GROWTH,
  CPI_YEARS,
  CPI_ANNUAL,
  UNEMPLOYMENT_YEARS,
  UNEMPLOYMENT_ANNUAL,
  INDUSTRIES_TOP,
  INDUSTRIES_REST,
  TRADE_2024,
  LABOR_2024,
  STATES_18,
  DENSEST_10,
  YEARS,
} from "./data.ts";
import { barChart, lineChart } from "./charts.ts";

const TEAL = "#14655f";
const TEAL_DARK = "#123f3f";
const ORANGE = "#e07b24";
const RED = "#a63a2e";

interface NavItem {
  slug: string;
  file: string;
  label: string;
}

const NAV: NavItem[] = [
  { slug: "home", file: "index.html", label: "Home" },
  { slug: "population", file: "population.html", label: "Population" },
  { slug: "economy", file: "economy.html", label: "Economy" },
  { slug: "prices", file: "prices.html", label: "Prices" },
  { slug: "labor", file: "labor.html", label: "Labor" },
  { slug: "states", file: "states.html", label: "States" },
  { slug: "sources", file: "sources.html", label: "Sources" },
];

function esc(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function fmtNum(value: number, decimals: number): string {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function signed(value: number, decimals: number): string {
  const sign = value > 0 ? "+" : value < 0 ? "−" : "";
  return sign + fmtNum(Math.abs(value), decimals);
}

function layout(
  active: string,
  title: string,
  kicker: string,
  heading: string,
  lede: string,
  sourceNote: string,
  body: string,
  script: string,
): string {
  const nav = NAV.map((item) =>
    `<a href="${item.file}"${item.slug === active ? ' class="active" aria-current="page"' : ""}>${item.label}</a>`
  ).join("\n        ");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} · USAStat</title>
<meta name="description" content="USAStat — U.S. National Statistics Portal. Official figures from the Census Bureau, BEA, BLS and NCHS, in one place.">
<link rel="stylesheet" href="styles.css">
</head>
<body>
<header class="site-header">
  <div class="wrap">
    <div class="brand">
      <span class="brand-name">USA<span class="stat">Stat</span></span>
      <span class="brand-tag">U.S. National Statistics Portal — official figures, one place</span>
    </div>
    <nav class="main-nav" aria-label="Sections">
        ${nav}
    </nav>
  </div>
  <div class="header-rule"></div>
</header>
<main class="wrap">
  <p class="kicker">${esc(kicker)}</p>
  <h1>${esc(heading)}</h1>
  <p class="lede">${esc(lede)}</p>
  <p class="source-note">${esc(sourceNote)}</p>
${body}</main>
<footer class="site-footer">
  <div class="wrap">
    <strong>USAStat</strong> — U.S. National Statistics Portal. Every figure on this
    site comes from an official U.S. publication: the Census Bureau, the Bureau of
    Economic Analysis, the Bureau of Labor Statistics and the National Center for
    Health Statistics. See the <a href="sources.html">Sources</a> page for the full
    list, vintages and methods. Figures are shown as published; nothing here is
    estimated by USAStat.
  </div>
</footer>
${script ? `<script>\n${script}\n</script>` : ""}
</body>
</html>
`;
}

// ---------- Home ----------

function thenNowStrip(): string {
  const cells = THEN_VS_NOW.map((row) => {
    const cls = row.deltaGood ? "good" : "bad";
    return `<div class="then-now-cell">
      <div class="tn-label">${esc(row.label)}</div>
      <div class="tn-values"><span class="tn-then">${esc(row.thenValue)}</span><span class="tn-arrow">→</span><span class="tn-now">${esc(row.nowValue)}</span></div>
      <div class="tn-delta ${cls}">${esc(row.delta)}</div>
      <div class="tn-unit">${esc(row.unit)}</div>
    </div>`;
  }).join("\n      ");
  return `<section class="then-now" aria-label="Then versus now">
  <h2>Then vs Now: 2015 → 2024</h2>
  <p class="strip-sub">Nine years of change in the eight headline indicators. 2015 figures are the published values for that year, from the same official sources as the 2024 figures.</p>
  <div class="then-now-grid">
      ${cells}
  </div>
</section>`;
}

function yearPicker(): string {
  const options = YEARS.map((y) =>
    `<option value="${y}"${y === 2024 ? " selected" : ""}>${y}</option>`
  ).join("\n        ");
  return `<div class="picker-bar">
  <label for="year-select">Data year</label>
  <select id="year-select">
        ${options}
  </select>
  <span class="picker-hint">The year picker changes every card and highlight on this page.</span>
</div>`;
}

function indicatorCards(): string {
  const cards = INDICATORS.map((ind, idx) => {
    const last = ind.byYear[ind.byYear.length - 1];
    const delta = last.delta === null
      ? `<div class="card-delta flat">${esc(last.deltaLabel)}</div>`
      : `<div class="card-delta ${last.delta > 0 ? "up" : last.delta < 0 ? "down" : "flat"}">${last.delta > 0 ? "▲" : last.delta < 0 ? "▼" : "■"} ${signed(last.delta, ind.decimals)}${ind.id === "real-growth" || ind.id === "inflation" || ind.id === "unemployment" || ind.id === "poverty" ? " points" : ""} from last year</div>`;
    return `<article class="card${idx % 2 === 1 ? " alt" : ""}" id="card-${ind.id}">
  <div class="card-label">${esc(ind.label)}</div>
  <div class="card-value"><span class="card-num">${fmtNum(last.value, ind.decimals)}</span><span class="card-unit">${esc(ind.unit)}</span></div>
  ${delta}
  <div class="card-note">${esc(ind.note)}</div>
  <div class="card-source">Source: ${esc(ind.source)} · <span class="card-year">2024</span></div>
</article>`;
  }).join("\n  ");
  return `<section class="cards" aria-label="Headline indicators">
  ${cards}
</section>`;
}

function growthPoints(): { year: number; value: number }[] {
  return GROWTH_YEARS.map((year, i) => ({ year, value: REAL_GROWTH[i] }));
}

function cpiPoints(): { year: number; value: number }[] {
  return CPI_YEARS.map((year, i) => ({ year, value: CPI_ANNUAL[i] }));
}

function homeScript(): string {
  const dataJson = JSON.stringify(
    INDICATORS.map((ind) => ({
      id: ind.id,
      decimals: ind.decimals,
      unit: ind.unit,
      points: ind.id === "real-growth" || ind.id === "inflation" || ind.id === "unemployment" || ind.id === "poverty"
        ? "points"
        : "",
      byYear: ind.byYear.map((y) => ({
        value: y.value,
        delta: y.delta,
        deltaLabel: y.deltaLabel,
      })),
    })),
  );
  return `var YEAR_DATA = ${dataJson};
var YEARS = ${JSON.stringify(YEARS)};
function fmt(n, d) {
  return n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
}
function signed(n, d) {
  if (n === 0) return "0." + "0".repeat(d);
  return (n > 0 ? "+" : "−") + fmt(Math.abs(n), d);
}
function paintYear(year) {
  document.querySelectorAll(".chart-bar").forEach(function (el) {
    var y = Number(el.getAttribute("data-year"));
    var neg = el.getAttribute("data-negative") === "1";
    el.setAttribute("fill", y === year ? "${ORANGE}" : neg ? "${RED}" : "${TEAL}");
  });
  document.querySelectorAll(".chart-dot").forEach(function (el) {
    var y = Number(el.getAttribute("data-year"));
    var on = y === year;
    el.setAttribute("fill", on ? "${ORANGE}" : "${TEAL}");
    el.setAttribute("r", on ? "5" : "3");
  });
}
function applyYear(year) {
  var idx = YEARS.indexOf(year);
  YEAR_DATA.forEach(function (ind) {
    var card = document.getElementById("card-" + ind.id);
    if (!card) return;
    var row = ind.byYear[idx];
    card.querySelector(".card-num").textContent = fmt(row.value, ind.decimals);
    var delta = card.querySelector(".card-delta");
    if (row.delta === null) {
      delta.className = "card-delta flat";
      delta.textContent = row.deltaLabel;
    } else {
      delta.className = "card-delta " + (row.delta > 0 ? "up" : row.delta < 0 ? "down" : "flat");
      var arrow = row.delta > 0 ? "▲" : row.delta < 0 ? "▼" : "■";
      delta.textContent = arrow + " " + signed(row.delta, ind.decimals) + ind.points + " from last year";
    }
    card.querySelector(".card-year").textContent = String(year);
  });
  paintYear(year);
}
document.getElementById("year-select").addEventListener("change", function (e) {
  applyYear(Number(e.target.value));
});
paintYear(2024);`;
}

function densestTable(): string {
  const rows = DENSEST_10.map((s) =>
    `<tr><td class="num">${s.rank}</td><td>${esc(s.name)}</td><td class="num">${fmtNum(s.popM, 2)}</td><td class="num">${fmtNum(s.landSqMi, 0)}</td><td class="num">${fmtNum(s.density, 1)}</td></tr>`
  ).join("\n        ");
  return `<section class="panel">
  <h2>Densest states</h2>
  <p>Every state ranked by the same rule — July 1, 2024 population divided by
  land area — and these are the ten densest. Rhode Island and Connecticut are
  here on merit; a list of the most populous states would miss them both.</p>
  <div class="table-scroll"><table>
    <thead><tr><th class="num">#</th><th>State</th><th class="num">Population (million)</th><th class="num">Land area (sq mi)</th><th class="num">People/sq mi</th></tr></thead>
    <tbody>
        ${rows}
    </tbody>
  </table></div>
  <p class="chart-caption">Source: U.S. Census Bureau · 2024. Population: Vintage 2024 estimates.
  Land area: 2024 Gazetteer. The District of Columbia is not a state and is excluded.</p>
  <p class="chart-caption"><a href="states.html">Compare states and see all 18 largest →</a></p>
</section>`;
}

function highlightsPanel(): string {
  return `<section class="panel highlights">
  <h2>2024 highlights</h2>
  <ul>
    <li><span class="big">$3.19 trillion</span> — exports of goods and services, a record, with a goods and services deficit of $918.4 billion (3.1% of GDP).</li>
    <li><span class="big">79.0 years</span> — life expectancy at birth, the highest ever recorded, up 0.6 years from 2023.</li>
    <li><span class="big">3.0% real growth</span> — GDP grew 3.0% in real terms in 2024, after 2.9% in 2023.</li>
    <li><span class="big">10.6% poverty</span> — the official poverty rate fell to 10.6%, down from 13.5% in 2015.</li>
  </ul>
  <p class="chart-caption">Sources: BEA · NCHS · U.S. Census Bureau · 2024.</p>
</section>`;
}

function renderHome(): string {
  const growthSvg = barChart(growthPoints(), {
    width: 520,
    height: 300,
    highlightYear: 2024,
    unit: "%",
    barColor: TEAL,
    negativeColor: RED,
    highlightColor: ORANGE,
  });
  const cpiSvg = lineChart(cpiPoints(), {
    width: 520,
    height: 300,
    highlightYear: 2024,
    lineColor: TEAL,
    fillColor: "rgba(20,101,95,0.10)",
    highlightColor: ORANGE,
    referenceLine: { value: 2, label: "Fed target: 2% (PCE)" },
  });
  const body = `${thenNowStrip()}
${yearPicker()}
${indicatorCards()}
<section class="duo">
  <div class="panel">
    <h2>Real GDP growth, 2015–2024</h2>
    ${growthSvg}
    <p class="chart-caption">Source: BEA · 2015–2024 · Real GDP, % yoy. The economy shrank 2.1% in 2020, then grew 6.3% in 2021 — the fastest in decades.</p>
  </div>
  <div class="panel">
    <h2>Annual inflation, 2015–2024</h2>
    ${cpiSvg}
    <p class="chart-caption">Source: BLS · 2015–2024 · The dashed line is the Federal Reserve's 2% target for PCE inflation. This chart shows CPI inflation, which ran at 2.9% in 2024.</p>
  </div>
</section>
<section class="duo" style="margin-top:16px">
  ${densestTable()}
  ${highlightsPanel()}
</section>`;
  return layout(
    "home",
    "The United States in numbers",
    "Home · United States",
    "The United States in numbers",
    "Eight headline indicators from official U.S. publications — pick a year.",
    "All figures from official U.S. sources unless noted · Latest figures: 2024, unless noted otherwise",
    body,
    homeScript(),
  );
}

// ---------- Population ----------

function renderPopulation(): string {
  const popPoints = YEARS.map((y, i) => ({
    year: y,
    value: INDICATORS[0].byYear[i].value,
  }));
  const povPoints = YEARS.map((y, i) => ({
    year: y,
    value: INDICATORS[6].byYear[i].value,
  }));
  const popSvg = lineChart(popPoints, {
    width: 520,
    height: 300,
    highlightYear: 2024,
    lineColor: TEAL,
    fillColor: "rgba(20,101,95,0.10)",
    highlightColor: ORANGE,
  });
  const povSvg = lineChart(povPoints, {
    width: 520,
    height: 300,
    highlightYear: 2024,
    lineColor: TEAL,
    fillColor: "rgba(20,101,95,0.10)",
    highlightColor: ORANGE,
  });
  const topRows = STATES_18.slice(0, 5).map((s) =>
    `<tr><td>${esc(s.name)}</td><td class="num">${fmtNum(s.popM, 2)}</td><td class="num">${fmtNum(s.density, 1)}</td><td class="num">${signed(s.change, 1)}%</td></tr>`
  ).join("\n        ");
  const body = `<section class="duo">
  <div class="panel">
    <h2>Population, 2020–2024</h2>
    ${popSvg}
    <p class="chart-caption">Source: U.S. Census Bureau · July 1 estimates. The population grew by 3.3 million in 2024, the largest annual gain in the series.</p>
  </div>
  <div class="panel">
    <h2>Poverty rate, 2020–2024</h2>
    ${povSvg}
    <p class="chart-caption">Source: U.S. Census Bureau · Official poverty measure. The rate fell from 11.4% in 2020 to 10.6% in 2024 — and from 13.5% in 2015.</p>
  </div>
</section>
<section class="panel">
  <h2>A bigger country than in 2015</h2>
  <p>The United States had <strong>321.8 million</strong> people in 2015 and
  <strong>340.1 million</strong> in 2024 — 18.3 million more, a 5.7% increase.
  Growth slowed in 2020 and 2021, then picked up: 2024 added 3.3 million people,
  the fastest year in the decade. The 2020 census counted 331.4 million people;
  the July 1, 2020 estimate used through this site is 331.6 million.</p>
  <p>Growth is uneven. Texas added 7.4% between the 2020 census and 2024 and
  Florida 8.5%, while California shrank 0.3% and New York 1.7% over the same
  period. The five largest states hold more than a third of the country:</p>
  <div class="table-scroll"><table>
    <thead><tr><th>State</th><th class="num">Population 2024 (million)</th><th class="num">People/sq mi</th><th class="num">Change 2020–2024</th></tr></thead>
    <tbody>
        ${topRows}
    </tbody>
  </table></div>
  <p class="chart-caption">Source: U.S. Census Bureau · 2024. Change is measured from the April 1, 2020 estimates base. <a href="states.html">See all 18 largest states →</a></p>
</section>`;
  return layout(
    "population",
    "Population",
    "Population",
    "340.1 million people",
    "The U.S. population passed 340 million in 2024. Poverty fell to 10.6% — the lowest in the 2020–2024 series.",
    "Source: U.S. Census Bureau · 2024",
    body,
    "",
  );
}

// ---------- Economy ----------

function renderEconomy(): string {
  const bars = barChart(growthPoints(), {
    width: 520,
    height: 300,
    highlightYear: 2024,
    unit: "%",
    barColor: TEAL,
    negativeColor: RED,
    highlightColor: ORANGE,
  });
  const line = lineChart(growthPoints(), {
    width: 520,
    height: 300,
    highlightYear: 2024,
    lineColor: TEAL,
    fillColor: "rgba(20,101,95,0.10)",
    highlightColor: ORANGE,
  });
  const industryRows = INDUSTRIES_TOP.map((ind) => {
    const pct = (ind.share / 21.4) * 100;
    return `<div class="industry-bars">
      <span class="industry-name">${esc(ind.name)} <span style="color:var(--muted);font-size:13px">$${fmtNum(ind.valueB, 1)}B</span></span>
      <span class="hbar"><span class="hbar-track"><span class="hbar-fill" style="width:${pct.toFixed(1)}%;background:${TEAL}"></span></span><span class="hbar-value">${fmtNum(ind.share, 1)}%</span></span>
    </div>`;
  }).join("\n      ");
  const restItems = INDUSTRIES_REST.map((ind) =>
    `<li>${esc(ind.name)} — <span class="pct">${fmtNum(ind.share, 1)}%</span> ($${fmtNum(ind.valueB, 1)}B)</li>`
  ).join("\n      ");
  const body = `<section class="panel">
  <div class="chart-toggle" role="group" aria-label="Growth chart type">
    <button id="btn-bars" class="on" type="button">Bars</button>
    <button id="btn-line" type="button">Line</button>
    <span class="toggle-hint">Switch between bars and lines without reloading the page.</span>
  </div>
  <div class="duo">
    <div>
      <h2>Real GDP growth, 2015–2024</h2>
      <div id="chart-bars">${bars}</div>
      <div id="chart-line" hidden>${line}</div>
      <p class="chart-caption">Source: BEA · 2015–2024 · % yoy, real GDP. 2020 is the only contraction in a decade.</p>
    </div>
    <div>
      <h2>GDP by industry, 2024</h2>
      ${industryRows}
      <ul class="small-list">
      ${restItems}
      </ul>
      <p class="chart-caption">Source: BEA · 2024 · Shares of GDP at current prices. All fifteen industries are listed — they sum to 100.0% of GDP, so there is no catch-all “other” bar. The ten bars above cover 90.6% of the economy; the five smaller industries below them cover the remaining 9.4%.</p>
    </div>
  </div>
</section>
<section class="panel">
  <h2>International trade</h2>
  <p>In 2024 the United States exported <strong>$${fmtNum(TRADE_2024.exportsB, 1)} billion</strong> of
  goods and services — the highest on record — and imported
  <strong>$${fmtNum(TRADE_2024.importsB, 1)} billion</strong>. The goods and services deficit was
  <strong>$${fmtNum(TRADE_2024.deficitB, 1)} billion</strong>, or
  <strong>${fmtNum(TRADE_2024.deficitPctGdp, 1)}% of GDP</strong>. Behind that total sits a goods deficit of
  $${fmtNum(TRADE_2024.goodsDeficitB, 1)} billion, partly offset by a services surplus of
  $${fmtNum(TRADE_2024.servicesSurplusB, 1)} billion.</p>
  <p class="chart-caption">Source: BEA / U.S. Census Bureau · U.S. International Trade in Goods and Services, December and Annual 2024 (February 2025).</p>
</section>`;
  const script = `var b = document.getElementById("btn-bars");
var l = document.getElementById("btn-line");
var cb = document.getElementById("chart-bars");
var cl = document.getElementById("chart-line");
b.addEventListener("click", function () {
  b.classList.add("on"); l.classList.remove("on");
  cb.hidden = false; cl.hidden = true;
});
l.addEventListener("click", function () {
  l.classList.add("on"); b.classList.remove("on");
  cl.hidden = false; cb.hidden = true;
});`;
  return layout(
    "economy",
    "Economy",
    "Economy",
    "$29.4 trillion economy",
    "GDP grew 3.0% in real terms in 2024. Finance, insurance and real estate is the largest industry, and the trade deficit reached a record $918.4 billion.",
    "Source: BEA · 2024",
    body,
    script,
  );
}

// ---------- Prices ----------

function renderPrices(): string {
  const cpiSvg = lineChart(cpiPoints(), {
    width: 560,
    height: 320,
    highlightYear: 2024,
    lineColor: TEAL,
    fillColor: "rgba(20,101,95,0.10)",
    highlightColor: ORANGE,
    referenceLine: { value: 2, label: "Fed target: 2% (PCE)" },
  });
  const rows = CPI_YEARS.map((y, i) =>
    `<tr><td>${y}</td><td class="num">${fmtNum(CPI_ANNUAL[i], 1)}%</td></tr>`
  ).join("\n        ");
  const body = `<section class="duo">
  <div class="panel">
    <h2>Annual inflation, 2015–2024</h2>
    ${cpiSvg}
    <p class="chart-caption">Source: BLS · CPI-U, annual average. Inflation peaked at 8.0% in 2022, then fell to 4.1% in 2023 and 2.9% in 2024.</p>
  </div>
  <div class="panel">
    <h2>CPI is not the Fed's target</h2>
    <p>The Federal Reserve targets <strong>2% PCE inflation</strong>, not CPI.
    The two measures differ: PCE covers a wider basket, weights spending
    differently and lets consumers substitute between goods. CPI ran hotter
    than PCE through the 2021–2022 surge, so a 2.9% CPI reading does not mean
    the Fed's target was missed by 0.9 points — it means the two gauges are
    telling slightly different stories, as they always do.</p>
    <p>The 2022 peak of 8.0% was the highest annual CPI inflation since 1981.
    By 2024 it had fallen by more than five points, the fastest two-year
    disinflation in four decades — without a recession.</p>
    <div class="table-scroll"><table>
      <thead><tr><th>Year</th><th class="num">CPI inflation</th></tr></thead>
      <tbody>
        ${rows}
      </tbody>
    </table></div>
  </div>
</section>`;
  return layout(
    "prices",
    "Prices",
    "Prices",
    "Inflation: 2.9% in 2024",
    "CPI inflation fell from 8.0% in 2022 to 2.9% in 2024. The Fed's 2% target applies to PCE inflation, a different measure.",
    "Source: BLS · 2024",
    body,
    "",
  );
}

// ---------- Labor ----------

function renderLabor(): string {
  const unSvg = lineChart(
    UNEMPLOYMENT_YEARS.map((y, i) => ({ year: y, value: UNEMPLOYMENT_ANNUAL[i] })),
    {
      width: 560,
      height: 320,
      highlightYear: 2024,
      lineColor: TEAL,
      fillColor: "rgba(20,101,95,0.10)",
      highlightColor: ORANGE,
    },
  );
  const rows = UNEMPLOYMENT_YEARS.map((y, i) =>
    `<tr><td>${y}</td><td class="num">${fmtNum(UNEMPLOYMENT_ANNUAL[i], 1)}%</td></tr>`
  ).join("\n        ");
  const body = `<section class="duo">
  <div class="panel">
    <h2>Unemployment, 2015–2024</h2>
    ${unSvg}
    <p class="chart-caption">Source: BLS · Annual average, U-3. Unemployment spiked to 8.1% in 2020, fell to 3.6% by 2022, and stood at 4.0% in 2024.</p>
  </div>
  <div class="panel">
    <h2>Who employs America</h2>
    <p><strong>${fmtNum(LABOR_2024.privateShare, 1)}%</strong> of jobs are in the
    private sector and <strong>${fmtNum(LABOR_2024.governmentShare, 1)}%</strong> in government.</p>
    <div class="hbar"><span class="hbar-track"><span class="hbar-fill" style="width:${LABOR_2024.privateShare}%;background:${TEAL}"></span></span><span class="hbar-value">${fmtNum(LABOR_2024.privateShare, 1)}%</span></div>
    <p class="chart-caption">Private employment</p>
    <div class="hbar"><span class="hbar-track"><span class="hbar-fill" style="width:${LABOR_2024.governmentShare}%;background:${ORANGE}"></span></span><span class="hbar-value">${fmtNum(LABOR_2024.governmentShare, 1)}%</span></div>
    <p class="chart-caption">Government employment</p>
    <p>The labor force participation rate was <strong>${fmtNum(LABOR_2024.participationRate, 1)}%</strong>
    in 2024 — still below its pre-pandemic level, as the population ages and
    fewer working-age adults are in the labor force.</p>
    <div class="table-scroll"><table>
      <thead><tr><th>Year</th><th class="num">Unemployment rate</th></tr></thead>
      <tbody>
        ${rows}
      </tbody>
    </table></div>
  </div>
</section>`;
  return layout(
    "labor",
    "Labor",
    "Labor",
    "Unemployment: 4.0% in 2024",
    "The labor market cooled gently in 2024: unemployment rose from 3.6% to 4.0% while participation held at 62.5%.",
    "Source: BLS · 2024",
    body,
    "",
  );
}

// ---------- States ----------

function renderStates(): string {
  const options = STATES_18.map((s) =>
    `<option value="${esc(s.name)}">${esc(s.name)}</option>`
  ).join("\n        ");
  const denseRows = DENSEST_10.map((s) =>
    `<tr><td class="num">${s.rank}</td><td>${esc(s.name)}</td><td class="num">${fmtNum(s.popM, 2)}</td><td class="num">${fmtNum(s.landSqMi, 0)}</td><td class="num">${fmtNum(s.density, 1)}</td></tr>`
  ).join("\n        ");
  const stateRows = STATES_18.map((s) =>
    `<tr><td>${esc(s.name)}</td><td>${esc(s.region)}</td><td class="num">${fmtNum(s.popM, 2)}</td><td class="num">${fmtNum(s.density, 1)}</td><td class="num">${signed(s.change, 1)}</td></tr>`
  ).join("\n        ");
  const body = `<section class="panel">
  <h2>Compare two states</h2>
  <div class="compare-controls">
    <label>State A <select id="state-a">${options}</select></label>
    <label>State B <select id="state-b">${options}</select></label>
  </div>
  <div id="compare-out"></div>
  <p class="chart-caption">Source: U.S. Census Bureau · 2024</p>
</section>
<section class="panel">
  <h2>Densest states — the true top 10</h2>
  <p>Density is population divided by land area, computed for all 50 states.
  The Northeast corridor dominates: New Jersey packs in 1,291.8 people per
  square mile, more than five times California's 253.0. Rhode Island,
  Connecticut and Delaware make this list even though none of them is among
  the 18 most populous states.</p>
  <div class="table-scroll"><table>
    <thead><tr><th class="num">#</th><th>State</th><th class="num">Population (million)</th><th class="num">Land area (sq mi)</th><th class="num">People/sq mi</th></tr></thead>
    <tbody>
        ${denseRows}
    </tbody>
  </table></div>
  <p class="chart-caption">Source: U.S. Census Bureau · 2024. Population: Vintage 2024 estimates. Land area: 2024 Gazetteer. The District of Columbia is not a state and is excluded.</p>
</section>
<section class="panel">
  <h2>All states</h2>
  <p>Click a column heading to sort. Click again to reverse the order.</p>
  <div class="table-scroll"><table id="states-table">
    <thead><tr>
      <th class="sortable" data-key="name">State ↕</th>
      <th class="sortable" data-key="region">Region ↕</th>
      <th class="sortable num" data-key="popM">Population 2024 (million) ↕</th>
      <th class="sortable num" data-key="density">Density (people/sq mi) ↕</th>
      <th class="sortable num" data-key="change">Population change 2020–2024 (%) ↕</th>
    </tr></thead>
    <tbody>
        ${stateRows}
    </tbody>
  </table></div>
  <p class="chart-caption">Source: U.S. Census Bureau · 2024. Change is measured from the April 1, 2020 estimates base.</p>
</section>`;
  const script = `var STATES = ${JSON.stringify(STATES_18)};
var A = document.getElementById("state-a");
var B = document.getElementById("state-b");
A.value = "California"; B.value = "Texas";
function fmt(n, d) { return n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d }); }
function signed(n, d) { return (n > 0 ? "+" : n < 0 ? "−" : "") + fmt(Math.abs(n), d); }
function metric(title, a, b, aVal, bVal, fmtFn) {
  var max = Math.max(Math.abs(aVal), Math.abs(bVal), 0.001);
  function row(name, val, color) {
    var w = Math.max(1.5, (Math.abs(val) / max) * 100);
    return '<div class="compare-row"><span class="who">' + name + '</span>' +
      '<span class="hbar"><span class="hbar-track"><span class="hbar-fill" style="width:' + w.toFixed(1) + '%;background:' + color + '"></span></span></span>' +
      '<span class="val">' + fmtFn(val) + '</span></div>';
  }
  return '<div class="compare-metric"><h3>' + title + '</h3>' +
    row(a, aVal, "${TEAL}") + row(b, bVal, "${ORANGE}") + '</div>';
}
function renderCompare() {
  var a = STATES.find(function (s) { return s.name === A.value; });
  var b = STATES.find(function (s) { return s.name === B.value; });
  document.getElementById("compare-out").innerHTML =
    metric("Population 2024 (millions)", a.name, b.name, a.popM, b.popM, function (v) { return fmt(v, 1); }) +
    metric("Density (people/sq mi)", a.name, b.name, a.density, b.density, function (v) { return fmt(v, 0); }) +
    metric("Population change, 2020–2024 (%)", a.name, b.name, a.change, b.change, function (v) { return signed(v, 1) + "%"; });
}
A.addEventListener("change", renderCompare);
B.addEventListener("change", renderCompare);
renderCompare();
var table = document.getElementById("states-table");
var sortKey = null, sortAsc = true;
table.querySelectorAll("th.sortable").forEach(function (th) {
  th.addEventListener("click", function () {
    var key = th.getAttribute("data-key");
    sortAsc = key === sortKey ? !sortAsc : true;
    sortKey = key;
    var rows = Array.prototype.slice.call(table.querySelector("tbody").rows);
    rows.sort(function (r1, r2) {
      var i = Array.prototype.indexOf.call(th.parentNode.children, th);
      var v1 = r1.cells[i].textContent.trim().replace(/−/g, "-");
      var v2 = r2.cells[i].textContent.trim().replace(/−/g, "-");
      var n1 = parseFloat(v1.replace(/[^0-9.\\-]/g, ""));
      var n2 = parseFloat(v2.replace(/[^0-9.\\-]/g, ""));
      var cmp = isNaN(n1) || isNaN(n2) ? v1.localeCompare(v2) : n1 - n2;
      return sortAsc ? cmp : -cmp;
    });
    var body = table.querySelector("tbody");
    rows.forEach(function (r) { body.appendChild(r); });
  });
});`;
  return layout(
    "states",
    "States",
    "States",
    "Compare 18 states",
    "Pick two states to compare population, density and population change — or click a column heading in the table to sort all states.",
    "Source: U.S. Census Bureau · 2024",
    body,
    script,
  );
}

// ---------- Sources ----------

function renderSources(): string {
  const body = `<section class="panel">
  <h2>Where every number comes from</h2>
  <ul class="source-list">
    <li><strong>U.S. Census Bureau</strong> — <a href="https://www.census.gov">census.gov</a> — population estimates (Vintage 2024, July 1 estimates and the April 1, 2020 estimates base), state land area (2024 Gazetteer), and the official poverty rate (Income and Poverty in the United States: 2015 and 2024).</li>
    <li><strong>Bureau of Economic Analysis (BEA)</strong> — <a href="https://www.bea.gov">bea.gov</a> — GDP in current dollars, real GDP growth, GDP by industry (value added), and international trade in goods and services.</li>
    <li><strong>Bureau of Labor Statistics (BLS)</strong> — <a href="https://www.bls.gov">bls.gov</a> — CPI-U annual averages and the unemployment rate (U-3, annual average).</li>
    <li><strong>National Center for Health Statistics (NCHS)</strong> — <a href="https://www.cdc.gov/nchs">cdc.gov/nchs</a> — life expectancy at birth, from the U.S. Life Tables and Mortality in the United States, 2024.</li>
    <li><strong>FRED, Federal Reserve Bank of St. Louis</strong> — <a href="https://fred.stlouisfed.org">fred.stlouisfed.org</a> — republication of the BEA, BLS and Census series above (GDPA, CPIAUCSL, UNRATE), used to cross-check the figures.</li>
  </ul>
</section>
<section class="panel">
  <h2>How the figures were checked</h2>
  <ul class="method">
    <li><strong>Industry shares.</strong> The fifteen industries on the Economy page are the BEA value-added industries from the Economic Report of the President 2026, Table B-8 (annual revision of September 2025). Their shares sum to 100.0% of GDP, so no “all other” aggregate is shown.</li>
    <li><strong>State density.</strong> Density is always population divided by land area, computed for all 50 states from the same two Census files. The “densest states” table is the true top 10 by that rule — not the ten most populous states.</li>
    <li><strong>Then vs Now.</strong> The 2015 values in the strip are the published 2015 values from the same sources as the 2024 values: population 321.8 million (Census), GDP $18,295 billion (BEA), GDP per capita $56,850 (BEA/Census), real growth 2.9% (BEA), CPI inflation 0.1% (BLS), unemployment 5.3% (BLS), poverty 13.5% (Census), life expectancy 78.7 years (NCHS).</li>
    <li><strong>Vintages.</strong> GDP is the BEA current vintage ($29,381 billion for 2024). Population is the Vintage 2024 estimates (340.1 million at July 1, 2024). Where a later revision changes a figure, the Sources page — not the headline — is where the vintage is recorded.</li>
    <li><strong>What is not here.</strong> Any figure that could not be traced to an official publication was left out rather than estimated.</li>
  </ul>
</section>`;
  return layout(
    "sources",
    "Sources",
    "Sources",
    "Sources & methods",
    "Every figure on USAStat traces to an official U.S. publication. This page lists them, and how each derived figure was computed.",
    "Last reviewed: November 2026 · Figures are for 2024 unless noted",
    body,
    "",
  );
}

// ---------- dispatcher ----------

export const PAGE_FILES: string[] = [
  "index.html",
  "population.html",
  "economy.html",
  "prices.html",
  "labor.html",
  "states.html",
  "sources.html",
];

export function renderPage(file: string): string {
  switch (file) {
    case "index.html":
      return renderHome();
    case "population.html":
      return renderPopulation();
    case "economy.html":
      return renderEconomy();
    case "prices.html":
      return renderPrices();
    case "labor.html":
      return renderLabor();
    case "states.html":
      return renderStates();
    case "sources.html":
      return renderSources();
    default:
      throw new Error("Unknown page: " + file);
  }
}
