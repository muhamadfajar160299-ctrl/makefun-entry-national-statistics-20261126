/* USAStat — pages.js
 * One job: turn USA_DATA into the HTML of each page.
 * Every page is a function that returns an HTML string; app.js picks
 * the page for the current hash route and wires its controls.
 * Every figure shown carries its source and year in a caption.
 */

function sourceTag(source, year) {
  return '<span class="src">Source: ' + source + " · " + year + "</span>";
}

function sectionHead(kicker, title, intro, sourceLine, compact) {
  let html = '<div class="page-head' + (compact ? " compact" : "") + '"><p class="kicker">' + kicker + "</p><h1>"
    + title + "</h1>";
  if (intro) { html += '<p class="lede">' + intro + "</p>"; }
  if (sourceLine) { html += '<p class="src-line">' + sourceLine + "</p>"; }
  return html + "</div>";
}

function deltaText(current, previous, decimals, suffix) {
  if (previous == null) { return ""; }
  const d = current - previous;
  const arrow = d > 0 ? "▲" : (d < 0 ? "▼" : "—");
  const sign = d > 0 ? "+" : "";
  return '<span class="delta ' + (d > 0 ? "up" : (d < 0 ? "down" : "flat")) + '">'
    + arrow + " " + sign + formatId(d, decimals) + (suffix || "") + " from last year</span>";
}

function kpiCard(key, year) {
  const ind = NUSA_DATA.indicators[key];
  const value = ind.values[year];
  const prev = ind.values[year - 1];
  let valueHtml;
  if (value == null) {
    valueHtml = '<p class="kpi-value">—</p><p class="kpi-note">Latest figure 2024: '
      + formatId(ind.values[2024], key === "lifeExpectancy" ? 1 : 2) + " " + ind.unit + "</p>";
  } else {
    valueHtml = '<p class="kpi-value">' + formatId(value, ind.format === "thousands" ? 0 : (ind.format === "oneDecimal" ? 1 : 2))
      + ' <span class="kpi-unit">' + ind.unit + "</span></p>"
      + deltaText(value, prev, ind.format === "thousands" ? 0 : 2, ind.unit === "% yoy" || ind.unit === "%" ? " points" : "");
  }
  return '<article class="kpi"><h3>' + ind.label + "</h3>" + valueHtml
    + '<p class="kpi-meta">' + ind.note + "<br>" + sourceTag(ind.source, year) + "</p></article>";
}

/* ---------------- Beranda ---------------- */

function renderHomePage(year) {
  const growthPoints = NUSA_DATA.growthSeries.map(function (p) {
    return { label: String(p.year), value: p.value, highlight: p.year === year };
  });
  const inflationPoints = NUSA_DATA.inflationAnnual.map(function (p) {
    return { label: String(p.year), value: p.value };
  });
  const densest = NUSA_DATA.provinces.slice()
    .sort(function (a, b) { return b.density - a.density; }).slice(0, 5);
  let rows = "";
  densest.forEach(function (prov, i) {
    rows += "<tr><td>" + (i + 1) + "</td><td>" + prov.name + "</td><td>"
      + formatId(prov.population, 1) + "</td><td>" + formatId(prov.density, 0) + "</td></tr>";
  });
  const yearOptions = NUSA_DATA.years.map(function (y) {
    return '<option value="' + y + '"' + (y === year ? " selected" : "") + ">" + y + "</option>";
  }).join("");
  return sectionHead("Home · United States",
    "The United States in numbers",
    "Eight headline indicators from official U.S. publications — pick a year.",
    "All figures from official U.S. sources unless noted · " + NUSA_DATA.updatedNote, true)
    + '<div class="toolbar"><label for="yearSelect">Data year</label>'
    + '<select id="yearSelect" aria-label="Choose a year">' + yearOptions + "</select>"
    + '<span class="toolbar-note">The year picker changes every card and highlight on this page.</span></div>'
    + '<div class="kpi-grid">'
    + kpiCard("population", year) + kpiCard("gdp", year)
    + kpiCard("gdpPerCapita", year) + kpiCard("growth", year)
    + kpiCard("inflation", year) + kpiCard("unemployment", year)
    + kpiCard("poverty", year) + kpiCard("lifeExpectancy", year)
    + "</div>"
    + '<div class="chart-grid">'
    + '<section class="card"><h2>Real GDP growth, 2015–' + year + "</h2>"
    + barChart(growthPoints.filter(function (p) { return Number(p.label) <= year; }), { decimals: 1, unit: "%" })
    + "<p>" + sourceTag("BEA", "2015–" + year) + " · Real GDP, % yoy. "
    + "The economy shrank 2.1% in 2020, then grew 6.3% in 2021 — the fastest in decades.</p></section>"
    + '<section class="card"><h2>Annual inflation, 2015–' + year + "</h2>"
    + lineChart(inflationPoints.filter(function (p) { return Number(p.label) <= year; }),
      { decimals: 2, unit: "%", floor: 0, ceiling: 6,
        target: { value: 2, label: "Fed target: 2% (PCE)" } })
    + "<p>" + sourceTag("BLS", "2015–" + year) + " · The dashed line is the Federal Reserve's 2% target for PCE inflation. "
    + "This chart shows CPI inflation, which ran at 2.9% in 2024.</p></section>"
    + "</div>"
    + '<div class="split">'
    + '<section class="card"><h2>Densest states</h2>'
    + '<table class="table"><thead><tr><th>#</th><th>State</th><th>Population (million)</th><th>People/sq mi</th></tr></thead>'
    + "<tbody>" + rows + "</tbody></table>"
    + "<p>" + sourceTag("U.S. Census Bureau", "2024") + " · Density is population divided by land area. "
    + "Among the 18 most populous states. "
    + '<a href="#/states">Compare all states →</a></p></section>'
    + '<section class="card highlight"><h2>2024 highlights</h2><ul class="facts">'
    + "<li><strong>$3.19 trillion</strong> — exports of goods and services, a record, with a $918.4 billion trade deficit. "
    + sourceTag("U.S. Census Bureau & BEA", "2024") + "</li>"
    + "<li><strong>13.2 million barrels a day</strong> — crude oil production, a record high. "
    + sourceTag("EIA", "2024") + "</li>"
    + "<li><strong>79.0 years</strong> — life expectancy at birth, a record high. "
    + sourceTag("NCHS", "2024") + "</li>"
    + "<li><strong>$86,387</strong> — GDP per capita. "
    + sourceTag("BEA", "2024") + "</li></ul></section>"
    + "</div>";
}

/* ---------------- Penduduk ---------------- */

function renderPopulationPage() {
  const ageSlices = NUSA_DATA.ageStructure.map(function (a, i) {
    const colors = [CHART_COLORS.teal, CHART_COLORS.amber, CHART_COLORS.tealLight];
    return { label: a.group, value: a.share, color: colors[i] };
  });
  const popPoints = NUSA_DATA.years.map(function (y) {
    return { label: String(y), value: NUSA_DATA.indicators.population.values[y] };
  });
  const regionRows = [
    { label: "Northeast", value: 357, note: "about 357 people per sq mi" },
    { label: "South", value: 153, note: "about 153 people per sq mi" },
    { label: "National", value: 96, note: "96 people per sq mi" },
    { label: "Midwest", value: 93, note: "about 93 people per sq mi" },
    { label: "West", value: 46, note: "about 46 people per sq mi" }
  ];
  return sectionHead("Population",
    "340.1 million people, and still growing",
    "The United States is the world's third-most-populous country. The three panels below answer the questions people search for most: how old is the population, how fast is it growing, and where do people live?",
    sourceTag("U.S. Census Bureau", "2024"))
    + '<div class="tabs" role="tablist" aria-label="Population topics">'
    + '<button class="tab active" data-tab="age" role="tab" aria-selected="true">Age structure</button>'
    + '<button class="tab" data-tab="growth" role="tab" aria-selected="false">Growth</button>'
    + '<button class="tab" data-tab="density" role="tab" aria-selected="false">Density</button></div>'
    + '<section class="tab-panel" data-panel="age"><div class="split">'
    + '<div class="card"><h2>Age structure, 2024</h2>'
    + donutChart(ageSlices) + "<p>" + sourceTag("U.S. Census Bureau", "2024")
    + " · About two in three Americans are of working age (18–64). "
    + "The dependency ratio: about 65 dependants for every 100 people of working age.</p></div>"
    + '<div class="card"><h2>What it means</h2><ul class="facts">'
    + "<li><strong>A large workforce.</strong> The working-age share of 60.5% is still large, but the 65-and-over share has reached 18.0%.</li>"
    + "<li><strong>An aging population.</strong> The 65-and-over share rises every year — health care and retirement matter more each year.</li>"
    + "<li><strong>Children 21.5%.</strong> About one in five Americans is under 18; schools and child care stay in demand.</li>"
    + "</ul><p>" + sourceTag("U.S. Census Bureau", "2024") + "</p></div></div></section>"
    + '<section class="tab-panel" data-panel="growth" hidden><div class="split">'
    + '<div class="card"><h2>Population 2020–2024</h2>'
    + barChart(popPoints, { decimals: 1, unit: " m" }) + "<p>" + sourceTag("U.S. Census Bureau", "2020–2024")
    + " · 2020 from the decennial census; later years are July 1 estimates.</p></div>"
    + '<div class="card"><h2>How fast?</h2><ul class="facts">'
    + "<li><strong>About 0.6% a year on average</strong> in 2020–2024 — roughly 2.1 million more people each year.</li>"
    + "<li><strong>331.6 million (2020) → 340.1 million (2024).</strong> In four years the population grew by 8.5 million people.</li>"
    + "<li><strong>Growth has slowed.</strong> The 2024 increase of 0.98% was the fastest since 2001 — and still far below the post-war boom years.</li>"
    + "</ul><p>" + sourceTag("U.S. Census Bureau", "2020–2024") + "</p></div></div></section>"
    + '<section class="tab-panel" data-panel="density" hidden><div class="split">'
    + '<div class="card"><h2>Density by region</h2>'
    + hbarChart(regionRows, { decimals: 0, unit: " people/sq mi" }) + "<p>" + sourceTag("U.S. Census Bureau", "2024")
    + " · The Northeast holds 357 people per square mile — about 8 times the West's 46.</p></div>"
    + '<div class="card"><h2>Packed in the East</h2><ul class="facts">'
    + "<li><strong>More than three in five Americans</strong> live in the South and West, the two largest regions by land.</li>"
    + "<li><strong>New Jersey 1,292 people per sq mi</strong> — the densest state, followed by Massachusetts (915) and Maryland (645).</li>"
    + "<li><strong>Alaska and the Mountain West are wide open.</strong> Alaska has about 1 person per square mile.</li>"
    + "</ul><p>" + sourceTag("U.S. Census Bureau", "2024") + "</p></div></div></section>";
}

/* ---------------- Ekonomi ---------------- */

function renderEconomyPage() {
  const growthPoints = NUSA_DATA.growthSeries.map(function (p) {
    return { label: String(p.year), value: p.value };
  });
  const sectorRows = NUSA_DATA.sectors.map(function (s) {
    return { label: s.name, value: s.share, color: CHART_COLORS.teal };
  });
  const trade = NUSA_DATA.trade[NUSA_DATA.trade.length - 1];
  const tradeRows = NUSA_DATA.trade.map(function (t) {
    return "<tr><td>" + t.year + "</td><td>" + formatId(t.exports, 1) + "</td><td>"
      + formatId(t.imports, 1) + "</td><td>" + formatId(t.exports - t.imports, 1) + "</td></tr>";
  }).join("");
  const commodityCards = NUSA_DATA.commodities.map(function (c) {
    return '<article class="kpi"><h3>' + c.name + '</h3><p class="kpi-value">' + c.figure
      + ' <span class="kpi-unit">' + c.unit + '</span></p><p class="kpi-meta">' + c.note
      + "<br>" + sourceTag(c.source.split(", ")[0], c.source.split(", ")[1]) + "</p></article>";
  }).join("");
  return sectionHead("Economy",
    "$29.4 trillion economy",
    "GDP grew 3.0% in real terms in 2024. Finance, insurance and real estate is the largest industry, and the trade deficit reached a record $918.4 billion.",
    sourceTag("BEA", "2024"))
    + '<div class="toolbar"><span class="toolbar-label">Growth chart type:</span>'
    + '<div class="toggle" role="group" aria-label="Chart type">'
    + '<button class="toggle-btn active" data-chart="bar">Bars</button>'
    + '<button class="toggle-btn" data-chart="line">Line</button></div>'
    + '<span class="toolbar-note">Switch between bars and lines without reloading the page.</span></div>'
    + '<div class="chart-grid"><section class="card"><h2>Real GDP growth, 2015–2024</h2>'
    + '<div id="growthChart">' + barChart(growthPoints, { decimals: 1, unit: "%" }) + "</div>"
    + "<p>" + sourceTag("BEA", "2015–2024") + " · % yoy, real GDP. 2020 is the only contraction in a decade.</p></section>"
    + '<section class="card"><h2>GDP by industry, 2024</h2>'
    + hbarChart(sectorRows, { decimals: 1, unit: "%", wideLabels: true })
    + "<p>" + sourceTag("BEA", "2024") + " · Shares of GDP at current prices. All bars use one colour: no industry is singled out. "
    + "The four named industries are the largest in the BEA value-added data and cover 47.8% of the economy; "
    + "“all other industries” covers government, health care, retail, wholesale and the rest.</p></section></div>"
    + '<section class="card"><h2>International trade</h2><div class="split">'
    + "<div><p class=\"big-stat\">Exports 2024: <strong>$"
    + formatId(trade.exports, 1) + " billion</strong> · Imports: <strong>$"
    + formatId(trade.imports, 1) + " billion</strong> · Deficit: <strong>$"
    + formatId(trade.imports - trade.exports, 1) + " billion</strong></p>"
    + '<table class="table"><thead><tr><th>Year</th><th>Exports ($ billion)</th><th>Imports ($ billion)</th><th>Balance ($ billion)</th></tr></thead>'
    + "<tbody>" + tradeRows + "</tbody></table>"
    + "<p>" + sourceTag("U.S. Census Bureau & BEA", "2020–2024") + "</p></div>"
    + '<div><h3>Income per person</h3><p>GDP per capita in 2024 was <strong>$86,387</strong>. '
    + "The trade deficit was <strong>$918.4 billion — 3.1% of GDP</strong>, the largest on record; "
    + "exports of $3.19 trillion were also a record.</p><p>"
    + sourceTag("BEA", "2024") + " · " + sourceTag("U.S. Census Bureau & BEA", "2024") + "</p></div>"
    + "</div></section>"
    + '<h2 class="subhead">Leading commodities, 2024</h2><div class="kpi-grid">' + commodityCards + "</div>";
}

/* ---------------- Harga ---------------- */

function renderPricesPage() {
  const annualPoints = NUSA_DATA.inflationAnnual.map(function (p) {
    return { label: String(p.year), value: p.value };
  });
  const monthlyPoints = NUSA_DATA.inflationMonthly2024.map(function (p) {
    return { label: p.month, value: p.value };
  });
  return sectionHead("Prices",
    "Inflation 2.9% in 2024",
    "Annual inflation fell from 8.0% in 2022 to 2.9% in 2024 — close to the Federal Reserve's 2% target. The panels below show the ten-year trend and the monthly path through 2024.",
    sourceTag("BLS", "2024"))
    + '<div class="tabs" role="tablist" aria-label="Inflation period">'
    + '<button class="tab active" data-tab="annual" role="tab" aria-selected="true">Annual 2015–2024</button>'
    + '<button class="tab" data-tab="monthly" role="tab" aria-selected="false">Monthly 2024</button></div>'
    + '<section class="tab-panel" data-panel="annual"><div class="card"><h2>Annual inflation</h2>'
    + lineChart(annualPoints, { decimals: 2, unit: "%", floor: 0, ceiling: 6,
      target: { value: 2, label: "Fed target: 2% (PCE)" } })
    + "<p>" + sourceTag("BLS", "2015–2024") + " · CPI-U, annual average. The 8.0% peak in 2022 came as global energy prices surged; "
    + "inflation has fallen for two straight years since.</p></div></section>"
    + '<section class="tab-panel" data-panel="monthly" hidden><div class="card"><h2>Monthly inflation 2024 (yoy)</h2>'
    + lineChart(monthlyPoints, { decimals: 2, unit: "%", floor: 0, ceiling: 4 })
    + "<p>" + sourceTag("BLS", "2024") + " · Inflation peaked at 3.5% in March, "
    + "then eased to 2.4% in September before closing the year at 2.9%.</p></div></section>"
    + '<div class="split"><section class="card"><h2>The Federal Reserve\'s target</h2>'
    + '<p class="big-stat">Target: <strong>2%</strong></p>'
    + "<p>The Federal Reserve targets 2% annual inflation as measured by the PCE price index. The CPI, shown in the charts above, "
    + "usually runs a little higher than PCE — CPI inflation of 2.9% in 2024 was close to, but above, the target.</p><p>"
    + sourceTag("Federal Reserve", "2024") + "</p></section>"
    + '<section class="card highlight"><h2>A price to watch</h2>'
    + '<p class="big-stat">' + NUSA_DATA.foodPrice.item + ": <strong>" + NUSA_DATA.foodPrice.price + " "
    + NUSA_DATA.foodPrice.unit + "</strong></p><p>" + NUSA_DATA.foodPrice.note + ", "
    + NUSA_DATA.foodPrice.period + ". Egg prices jumped in 2024 as bird flu cut supply — the December price was 65% above a year earlier. "
    + "Eggs are a small part of the inflation basket, but a sharp move in a staple gets noticed.</p><p>"
    + sourceTag(NUSA_DATA.foodPrice.source, NUSA_DATA.foodPrice.period) + "</p></section></div>";
}

/* ---------------- Tenaga kerja ---------------- */

function renderLabourPage() {
  const tptPoints = NUSA_DATA.unemploymentSeries.map(function (p) {
    return { label: String(p.year), value: p.value };
  });
  const formalSlices = [
    { label: "Private sector", value: NUSA_DATA.labour.privateShare.value, color: CHART_COLORS.teal },
    { label: "Government", value: NUSA_DATA.labour.governmentShare.value, color: CHART_COLORS.amber }
  ];
  const sectorRows = NUSA_DATA.labour.byBroadSector.map(function (s) {
    return { label: s.name, value: s.share, color: CHART_COLORS.teal };
  });
  return sectionHead("Labor",
    "168.5 million people in the labor force",
    "Unemployment averaged 4.0% in 2024 — up from 3.6% in 2023, but still low by historical standards. Most jobs are in private services.",
    sourceTag("BLS", "December 2024"))
    + '<div class="kpi-grid">'
    + '<article class="kpi"><h3>Labor force</h3><p class="kpi-value">168.5 <span class="kpi-unit">million people</span></p><p class="kpi-meta">'
    + sourceTag("BLS", "December 2024") + "</p></article>"
    + '<article class="kpi"><h3>Employed</h3><p class="kpi-value">161.7 <span class="kpi-unit">million people</span></p><p class="kpi-meta">'
    + sourceTag("BLS", "December 2024") + "</p></article>"
    + '<article class="kpi"><h3>Unemployed</h3><p class="kpi-value">6.9 <span class="kpi-unit">million people</span></p><p class="kpi-meta">'
    + sourceTag("BLS", "December 2024") + "</p></article>"
    + '<article class="kpi"><h3>Labor force participation</h3><p class="kpi-value">62.5 <span class="kpi-unit">%</span></p><p class="kpi-meta">About three in five adults are in the labor force<br>'
    + sourceTag("BLS", "December 2024") + "</p></article></div>"
    + '<div class="tabs" role="tablist" aria-label="Labor topics">'
    + '<button class="tab active" data-tab="trend" role="tab" aria-selected="true">Unemployment trend</button>'
    + '<button class="tab" data-tab="structure" role="tab" aria-selected="false">Job structure</button></div>'
    + '<section class="tab-panel" data-panel="trend"><div class="card"><h2>Unemployment rate, annual average 2020–2024</h2>'
    + lineChart(tptPoints, { decimals: 2, unit: "%", floor: 0, ceiling: 8 })
    + "<p>" + sourceTag("BLS", "2020–2024") + " · The pandemic pushed unemployment to 8.1% in 2020; "
    + "it fell to 3.6% by 2022 and has edged up since.</p></div></section>"
    + '<section class="tab-panel" data-panel="structure" hidden><div class="split">'
    + '<div class="card"><h2>Private vs government</h2>' + donutChart(formalSlices)
    + "<p>" + sourceTag("BLS", "December 2024") + " · Private-sector jobs are the large majority. "
    + "Government is about one job in seven — the rest is private employment.</p></div>"
    + '<div class="card"><h2>Jobs by broad sector</h2>'
    + hbarChart(sectorRows, { decimals: 1, unit: "%" })
    + "<p>" + sourceTag("BLS", "December 2024") + " · Shares of payroll jobs, December 2024. Private services employ 71.5% of workers "
    + "even though goods-producing industries get more attention — a sign of how service-based the economy is.</p></div></div></section>";
}

/* ---------------- Daerah ---------------- */

function regionTableRows(list) {
  return list.map(function (prov) {
    return "<tr><td>" + prov.name + "</td><td>" + prov.region + "</td><td>"
      + formatId(prov.population, 1) + "</td><td>" + formatId(prov.density, 0) + "</td><td>"
      + formatId(prov.growth, 1) + "</td></tr>";
  }).join("");
}

function renderRegionsPage() {
  const options = NUSA_DATA.provinces.map(function (prov) {
    return '<option value="' + prov.name + '">' + prov.name + "</option>";
  }).join("");
  return sectionHead("States",
    "Compare 18 states",
    "Pick two states to compare population, density and population change — or click a column heading in the table to sort all states.",
    sourceTag("U.S. Census Bureau", "2024"))
    + '<section class="card"><h2>Compare two states</h2><div class="compare-pickers">'
    + '<label>State A <select id="compareA" aria-label="State A">' + options + "</select></label>"
    + '<label>State B <select id="compareB" aria-label="State B">' + options + "</select></label>"
    + "</div><div id=\"compareResult\"></div></section>"
    + '<section class="card"><h2>All states</h2>'
    + '<p class="table-hint">Click a column heading to sort. Click again to reverse the order.</p>'
    + '<div class="table-wrap"><table class="table sortable"><thead><tr>'
    + '<th data-sort="name" scope="col">State ↕</th>'
    + '<th data-sort="region" scope="col">Region ↕</th>'
    + '<th data-sort="population" scope="col">Population 2024 (million) ↕</th>'
    + '<th data-sort="density" scope="col">Density (people/sq mi) ↕</th>'
    + '<th data-sort="growth" scope="col">Population change 2020–2024 (%) ↕</th>'
    + "</tr></thead><tbody id=\"provinceBody\">" + regionTableRows(NUSA_DATA.provinces) + "</tbody></table></div>"
    + "<p>" + sourceTag("U.S. Census Bureau", "2024") + " · July 1, 2024 population; change measured from the April 1, 2020 census; "
    + "density is population divided by land area (Census Gazetteer, 2024).</p></section>";
}

function renderCompare(aName, bName) {
  const a = NUSA_DATA.provinces.find(function (p) { return p.name === aName; });
  const b = NUSA_DATA.provinces.find(function (p) { return p.name === bName; });
  if (!a || !b) { return ""; }
  function pair(label, key, decimals, unit) {
    return "<h3>" + label + "</h3>" + hbarChart([
      { label: a.name, value: a[key], color: CHART_COLORS.teal },
      { label: b.name, value: b[key], color: CHART_COLORS.amber }
    ], { decimals: decimals, unit: unit });
  }
  return '<div class="compare-grid"><div>' + pair("Population 2024 (millions)", "population", 1, "")
    + "</div><div>" + pair("Density (people/sq mi)", "density", 0, "")
    + "</div><div>" + pair("Population change, 2020–2024 (%)", "growth", 1, "%") + "</div></div>"
    + "<p>" + sourceTag("U.S. Census Bureau", "2024") + "</p>";
}

/* ---------------- Sumber & metodologi ---------------- */

function renderSourcesPage() {
  const rows = NUSA_DATA.sourceList.map(function (s) {
    return "<tr><td><strong>" + s.topic + "</strong><br>" + s.detail + "</td><td>"
      + s.publisher + "</td><td>" + s.year + "</td></tr>";
  }).join("");
  const methods = NUSA_DATA.methodology.map(function (m) {
    return "<li>" + m + "</li>";
  }).join("");
  return sectionHead("Sources & methodology",
    "Where every figure comes from",
    "Every figure on this site can be traced to its official publication. The table below lists the source for each group of figures; the methodology notes explain how figures were computed and rounded.",
    "Updated for 2024 data")
    + '<section class="card"><h2>Source list</h2><div class="table-wrap">'
    + '<table class="table"><thead><tr><th>Figures</th><th>Publisher</th><th>Years</th></tr></thead>'
    + "<tbody>" + rows + "</tbody></table></div></section>"
    + '<section class="card"><h2>Methodology</h2><ol class="methods">' + methods + "</ol>"
    + "<p>Questions or corrections? The figures here follow the official publications; when a publication is revised, the figures on this site follow that revision in the next update.</p></section>";
}
