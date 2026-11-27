// Shared stylesheet for all seven USAStat pages. One file, linked from
// every page, so the whole portal keeps a single visual voice.

export const STYLES: string = `:root {
  --ink: #123f3f;
  --ink-soft: #2c5a58;
  --accent: #c77b21;
  --accent-soft: #e07b24;
  --paper: #f6f1e7;
  --card: #ffffff;
  --line: #e3ddd0;
  --muted: #7a7568;
  --teal: #14655f;
  --teal-dark: #0f3a3a;
  --teal-pale: #e6f0ee;
  --red: #a63a2e;
  --green: #14655f;
  --serif: Georgia, "Times New Roman", serif;
  --sans: -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
}
* { box-sizing: border-box; }
html { -webkit-text-size-adjust: 100%; }
body {
  margin: 0;
  background: var(--paper);
  color: #22291f;
  font-family: var(--sans);
  font-size: 16px;
  line-height: 1.55;
}
a { color: var(--teal); }
img, svg { max-width: 100%; }

/* ---- header ---- */
.site-header { background: var(--teal-dark); color: #fff; }
.site-header .wrap {
  max-width: 1120px; margin: 0 auto; padding: 18px 20px 0;
}
.brand { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 14px; }
.brand-name { font-family: var(--serif); font-size: 34px; font-weight: 700; letter-spacing: 0.2px; }
.brand-name .stat { color: var(--accent-soft); }
.brand-tag { color: #b9cfcb; font-size: 15px; }
.main-nav { display: flex; flex-wrap: wrap; gap: 2px; margin-top: 14px; }
.main-nav a {
  color: #d7e4e0; text-decoration: none; font-weight: 600;
  padding: 9px 14px; border-radius: 8px 8px 0 0; font-size: 15px;
}
.main-nav a:hover { color: #fff; background: rgba(255,255,255,0.08); }
.main-nav a.active { background: #fff; color: var(--ink); }
.header-rule { height: 4px; background: var(--accent-soft); }

/* ---- layout ---- */
.wrap { max-width: 1120px; margin: 0 auto; padding: 0 20px; }
main.wrap { padding-top: 26px; padding-bottom: 48px; }
.kicker {
  color: var(--accent); font-weight: 700; letter-spacing: 0.12em;
  text-transform: uppercase; font-size: 13px; margin: 0 0 6px;
}
h1 {
  font-family: var(--serif); color: var(--ink);
  font-size: 40px; line-height: 1.12; margin: 0 0 10px;
}
.lede { font-size: 18px; color: #3c463f; max-width: 720px; margin: 0 0 8px; }
.source-note { color: var(--muted); font-size: 14px; margin: 0 0 22px; }
h2 {
  font-family: var(--serif); color: var(--ink);
  font-size: 24px; margin: 0 0 12px;
}
h3 { color: var(--ink); font-size: 17px; margin: 0 0 8px; }
section { margin-bottom: 22px; }
.panel {
  background: var(--card); border: 1px solid var(--line);
  border-radius: 12px; padding: 22px;
  box-shadow: 0 1px 3px rgba(18,63,63,0.06);
}
.panel > p:last-child, .panel > ul:last-child { margin-bottom: 0; }

/* ---- then vs now strip ---- */
.then-now {
  background: var(--teal-dark); color: #fff;
  border-radius: 12px; padding: 18px 20px 14px; margin-bottom: 22px;
}
.then-now h2 { color: #fff; margin-bottom: 4px; }
.then-now .strip-sub { color: #b9cfcb; font-size: 14px; margin: 0 0 14px; }
.then-now-grid {
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px;
}
.then-now-cell {
  background: rgba(255,255,255,0.07);
  border: 1px solid rgba(255,255,255,0.14);
  border-radius: 10px; padding: 12px 14px;
}
.then-now-cell .tn-label {
  font-size: 12px; font-weight: 700; letter-spacing: 0.08em;
  text-transform: uppercase; color: #f2c184; margin-bottom: 6px;
}
.then-now-cell .tn-values { font-size: 15px; line-height: 1.5; display: flex; flex-wrap: wrap; align-items: baseline; column-gap: 4px; }
.then-now-cell .tn-values .tn-then { color: #b9cfcb; }
.then-now-cell .tn-values .tn-arrow { color: #8fb8b2; }
.then-now-cell .tn-values .tn-now { font-weight: 700; color: #fff; }
.then-now-cell .tn-delta { font-size: 13px; font-weight: 700; margin-top: 4px; }
.then-now-cell .tn-delta.good { color: #9fd8cb; }
.then-now-cell .tn-delta.bad { color: #f2a48f; }
.then-now-cell .tn-unit { font-size: 12px; color: #b9cfcb; }

/* ---- year picker ---- */
.picker-bar {
  display: flex; flex-wrap: wrap; align-items: center; gap: 8px 14px;
  background: var(--card); border: 1px solid var(--line);
  border-radius: 12px; padding: 14px 18px; margin-bottom: 22px;
}
.picker-bar label { font-weight: 700; color: var(--ink); }
.picker-bar select {
  font: inherit; padding: 7px 10px; border-radius: 8px;
  border: 1.5px solid var(--teal); background: #fff; color: var(--ink);
}
.picker-bar .picker-hint { color: var(--muted); font-size: 14px; }

/* ---- indicator cards ---- */
.cards {
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px;
  margin-bottom: 22px;
}
.card {
  background: var(--card); border: 1px solid var(--line);
  border-top: 4px solid var(--teal); border-radius: 12px;
  padding: 16px 18px 14px;
  box-shadow: 0 1px 3px rgba(18,63,63,0.06);
}
.card.alt { border-top-color: var(--accent-soft); }
.card-label {
  font-size: 12px; font-weight: 700; letter-spacing: 0.08em;
  text-transform: uppercase; color: var(--ink-soft); margin-bottom: 6px;
}
.card-value { font-family: var(--serif); font-size: 32px; font-weight: 700; color: var(--ink); line-height: 1.1; }
.card-value .card-unit { font-family: var(--sans); font-size: 14px; font-weight: 400; color: var(--muted); margin-left: 4px; }
.card-delta { font-size: 14px; font-weight: 700; margin-top: 6px; }
.card-delta.up { color: var(--green); }
.card-delta.down { color: var(--red); }
.card-delta.flat { color: var(--muted); }
.card-note { font-size: 13px; color: var(--muted); margin-top: 6px; line-height: 1.45; }
.card-source { font-size: 13px; color: var(--muted); margin-top: 2px; }

/* ---- two-column panels ---- */
.duo { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.duo .panel { margin-bottom: 0; }
.chart-caption { font-size: 14px; color: var(--muted); margin: 10px 0 0; }
.chart-toggle { display: flex; gap: 0; margin-bottom: 14px; }
.chart-toggle button {
  font: inherit; font-weight: 700; padding: 8px 18px; cursor: pointer;
  border: 1.5px solid var(--teal); background: #fff; color: var(--teal);
}
.chart-toggle button:first-child { border-radius: 999px 0 0 999px; }
.chart-toggle button:last-child { border-radius: 0 999px 999px 0; }
.chart-toggle button.on { background: var(--teal); color: #fff; }
.chart-toggle .toggle-hint { align-self: center; color: var(--muted); font-size: 14px; margin-left: 12px; }

/* ---- industry rows ---- */
.industry-row {
  display: grid; grid-template-columns: minmax(0, 1fr) 150px 64px;
  align-items: center; gap: 10px; padding: 7px 0;
  border-bottom: 1px solid #f0ebe0;
}
.industry-row:last-of-type { border-bottom: 0; }
.industry-name { font-size: 15px; }
.industry-share { font-weight: 700; color: var(--ink); text-align: right; font-variant-numeric: tabular-nums; }
.industry-value { color: var(--muted); font-size: 13px; text-align: right; font-variant-numeric: tabular-nums; }
.hbar { display: flex; align-items: center; gap: 8px; }
.hbar-track {
  flex: 1; height: 12px; background: #ece7db; border-radius: 999px; overflow: hidden;
}
.hbar-fill { display: block; height: 100%; border-radius: 999px; }
.hbar-value { font-weight: 700; color: var(--ink); min-width: 46px; text-align: right; font-variant-numeric: tabular-nums; }
.industry-bars { display: grid; grid-template-columns: minmax(0, 1fr) 220px; gap: 4px 14px; align-items: center; }
.industry-bars .industry-name { padding: 6px 0; }
.small-list { margin: 14px 0 0; padding: 12px 0 0; border-top: 1px dashed var(--line); }
.small-list li { margin: 3px 0; font-size: 15px; }
.small-list .pct { font-weight: 700; color: var(--ink); }

/* ---- tables ---- */
table { width: 100%; border-collapse: collapse; font-size: 15px; }
th, td { padding: 9px 10px; text-align: left; border-bottom: 1px solid #efeadd; }
th {
  background: var(--teal-pale); color: var(--ink); font-size: 14px;
  white-space: nowrap;
}
th.sortable { cursor: pointer; }
th.sortable:hover { background: #d5e5e1; }
td.num, th.num { text-align: right; font-variant-numeric: tabular-nums; }
tbody tr:hover { background: #faf7ef; }
.table-scroll { overflow-x: auto; }

/* ---- compare panel ---- */
.compare-controls { display: flex; flex-wrap: wrap; gap: 8px 22px; align-items: center; margin-bottom: 16px; }
.compare-controls label { font-weight: 700; color: var(--ink); }
.compare-controls select {
  font: inherit; padding: 7px 10px; border-radius: 8px;
  border: 1.5px solid var(--teal); background: #fff; color: var(--ink); margin-left: 8px;
}
.compare-metric { margin-bottom: 14px; }
.compare-metric h3 { margin-bottom: 8px; font-size: 15px; }
.compare-row { display: grid; grid-template-columns: 110px 1fr 64px; align-items: center; gap: 10px; margin: 5px 0; }
.compare-row .who { text-align: right; font-size: 14px; }
.compare-row .val { font-weight: 700; color: var(--ink); text-align: right; font-variant-numeric: tabular-nums; }

/* ---- highlights ---- */
.highlights { background: #fdf3e3; border: 1px solid #f0dcc0; }
.highlights ul { margin: 0; padding-left: 20px; }
.highlights li { margin: 8px 0; }
.highlights .big { font-family: var(--serif); font-weight: 700; color: var(--ink); font-size: 17px; }

/* ---- sources page ---- */
.source-list { margin: 0; padding-left: 20px; }
.source-list li { margin: 10px 0; }
.method { color: #3c463f; }
.method li { margin: 6px 0; }

/* ---- footer ---- */
.site-footer { background: var(--teal-dark); color: #b9cfcb; margin-top: 10px; }
.site-footer .wrap { padding-top: 22px; padding-bottom: 26px; font-size: 14px; }
.site-footer strong { color: #fff; }
.site-footer a { color: #f2c184; }

/* ---- responsive ---- */
@media (max-width: 900px) {
  .cards { grid-template-columns: repeat(2, 1fr); }
  .duo { grid-template-columns: 1fr; }
  .then-now-grid { grid-template-columns: repeat(2, 1fr); }
  h1 { font-size: 32px; }
}
@media (max-width: 480px) {
  .cards { grid-template-columns: repeat(2, 1fr); gap: 10px; }
  .card { padding: 12px 12px 10px; }
  .card-value { font-size: 25px; }
  .industry-row { grid-template-columns: minmax(0, 1fr) 96px 56px; }
  .industry-bars { grid-template-columns: minmax(0, 1fr) 130px; }
  .compare-row { grid-template-columns: 84px 1fr 56px; }
  .panel { padding: 16px; }
  .brand-name { font-size: 28px; }
  h1 { font-size: 28px; }
}
`;
