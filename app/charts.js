/* USAStat — charts.js
 * One job: draw charts as inline SVG, with no library and no network.
 * Every function takes plain data and returns an SVG string. Colours
 * come from the site palette so charts and layout always agree.
 */

const CHART_COLORS = {
  teal: "#0f766e",
  tealDark: "#0a5c56",
  tealLight: "#99d5cf",
  amber: "#d97706",
  amberLight: "#f6c453",
  ink: "#0b2b33",
  grid: "#dfe6e3",
  muted: "#5a6b6e",
  negative: "#b3402a",
  barAlt: "#2a9d8f"
};

function chartEscape(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/* Vertical bar chart. points: [{label, value}]. Negative values draw
 * below the zero line. Options: width, height, unit, decimals. */
function barChart(points, options) {
  const opts = options || {};
  const width = opts.width || 560;
  const height = opts.height || 260;
  const padL = 44, padR = 10, padT = 14, padB = 30;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const values = points.map(function (p) { return p.value; });
  const max = Math.max.apply(null, values.concat([0]));
  const min = Math.min.apply(null, values.concat([0]));
  const span = (max - min) || 1;
  const zeroY = padT + (max / span) * plotH;
  const slot = plotW / points.length;
  const barW = Math.min(34, slot * 0.62);
  let svg = '<svg viewBox="0 0 ' + width + ' ' + height + '" role="img" '
    + 'aria-label="Diagram batang">';
  const ticks = 4;
  for (let i = 0; i <= ticks; i++) {
    const v = min + (span * i) / ticks;
    const y = padT + plotH - ((v - min) / span) * plotH;
    svg += '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (width - padR)
      + '" y2="' + y.toFixed(1) + '" stroke="' + CHART_COLORS.grid + '" stroke-width="1"/>';
    svg += '<text x="' + (padL - 6) + '" y="' + (y + 4).toFixed(1)
      + '" text-anchor="end" font-size="11" fill="' + CHART_COLORS.muted + '">'
      + formatChartNumber(v, opts.decimals || 0) + "</text>";
  }
  svg += '<line x1="' + padL + '" y1="' + zeroY.toFixed(1) + '" x2="' + (width - padR)
    + '" y2="' + zeroY.toFixed(1) + '" stroke="' + CHART_COLORS.ink + '" stroke-width="1.2"/>';
  points.forEach(function (p, i) {
    const cx = padL + slot * i + slot / 2;
    const yTop = padT + ((max - Math.max(p.value, 0)) / span) * plotH;
    const yBot = padT + ((max - Math.min(p.value, 0)) / span) * plotH;
    const fill = p.value < 0 ? CHART_COLORS.negative
      : (p.highlight ? CHART_COLORS.amber : CHART_COLORS.teal);
    svg += '<rect x="' + (cx - barW / 2).toFixed(1) + '" y="' + yTop.toFixed(1)
      + '" width="' + barW.toFixed(1) + '" height="' + Math.max(1, yBot - yTop).toFixed(1)
      + '" rx="3" fill="' + fill + '"><title>' + chartEscape(p.label) + ": "
      + formatChartNumber(p.value, opts.decimals == null ? 2 : opts.decimals)
      + (opts.unit || "") + "</title></rect>";
    svg += '<text x="' + cx.toFixed(1) + '" y="' + (yTop - 5).toFixed(1)
      + '" text-anchor="middle" font-size="11" font-weight="600" fill="' + CHART_COLORS.ink + '">'
      + formatChartNumber(p.value, opts.decimals == null ? 1 : opts.decimals) + "</text>";
    svg += '<text x="' + cx.toFixed(1) + '" y="' + (height - 10)
      + '" text-anchor="middle" font-size="11" fill="' + CHART_COLORS.muted + '">'
      + chartEscape(p.label) + "</text>";
  });
  return svg + "</svg>";
}

/* Line chart with dots and area fill. points: [{label, value}]. */
function lineChart(points, options) {
  const opts = options || {};
  const width = opts.width || 560;
  const height = opts.height || 260;
  const padL = 44, padR = 14, padT = 16, padB = 30;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const values = points.map(function (p) { return p.value; });
  let max = Math.max.apply(null, values);
  let min = Math.min.apply(null, values);
  if (opts.floor != null) { min = Math.min(min, opts.floor); }
  if (opts.ceiling != null) { max = Math.max(max, opts.ceiling); }
  const pad = (max - min) * 0.12 || 1;
  max += pad; min -= pad;
  const span = max - min;
  function x(i) { return padL + (plotW * i) / (points.length - 1); }
  function y(v) { return padT + plotH - ((v - min) / span) * plotH; }
  let svg = '<svg viewBox="0 0 ' + width + ' ' + height + '" role="img" '
    + 'aria-label="Diagram garis">';
  const ticks = 4;
  for (let i = 0; i <= ticks; i++) {
    const v = min + (span * i) / ticks;
    const yy = y(v);
    svg += '<line x1="' + padL + '" y1="' + yy.toFixed(1) + '" x2="' + (width - padR)
      + '" y2="' + yy.toFixed(1) + '" stroke="' + CHART_COLORS.grid + '" stroke-width="1"/>';
    svg += '<text x="' + (padL - 6) + '" y="' + (yy + 4).toFixed(1)
      + '" text-anchor="end" font-size="11" fill="' + CHART_COLORS.muted + '">'
      + formatChartNumber(v, Math.min(opts.decimals || 0, 1)) + "</text>";
  }
  if (opts.target) {
    const yT = y(opts.target.value);
    svg += '<line x1="' + padL + '" y1="' + yT.toFixed(1) + '" x2="' + (width - padR)
      + '" y2="' + yT.toFixed(1) + '" stroke="' + CHART_COLORS.amber + '" stroke-width="1.5" stroke-dasharray="6 4"/>';
    svg += '<text x="' + (padL + 4) + '" y="12" font-size="10" fill="' + CHART_COLORS.muted + '">'
      + chartEscape(opts.target.label) + "</text>";
  }
  let area = "M" + x(0).toFixed(1) + "," + (padT + plotH).toFixed(1);
  let line = "M" + x(0).toFixed(1) + "," + y(points[0].value).toFixed(1);
  points.forEach(function (p, i) {
    area += " L" + x(i).toFixed(1) + "," + y(p.value).toFixed(1);
    if (i > 0) { line += " L" + x(i).toFixed(1) + "," + y(p.value).toFixed(1); }
  });
  area += " L" + x(points.length - 1).toFixed(1) + "," + (padT + plotH).toFixed(1) + " Z";
  svg += '<path d="' + area + '" fill="' + CHART_COLORS.teal + '" opacity="0.10"/>';
  svg += '<path d="' + line + '" fill="none" stroke="' + CHART_COLORS.teal
    + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>';
  points.forEach(function (p, i) {
    const isLast = i === points.length - 1;
    svg += '<circle cx="' + x(i).toFixed(1) + '" cy="' + y(p.value).toFixed(1)
      + '" r="' + (isLast ? 5 : 3.5) + '" fill="' + (isLast ? CHART_COLORS.amber : CHART_COLORS.teal)
      + '" stroke="#fff" stroke-width="1.5"><title>' + chartEscape(p.label) + ": "
      + formatChartNumber(p.value, opts.decimals == null ? 2 : opts.decimals)
      + (opts.unit || "") + "</title></circle>";
    svg += '<text x="' + x(i).toFixed(1) + '" y="' + (height - 10)
      + '" text-anchor="middle" font-size="11" fill="' + CHART_COLORS.muted + '">'
      + chartEscape(p.label) + "</text>";
  });
  const last = points[points.length - 1];
  const lastY = y(last.value);
  const labelY = lastY + 30 > height - 24 ? lastY - 10 : lastY + 30;
  svg += '<text x="' + x(points.length - 1).toFixed(1) + '" y="' + labelY.toFixed(1)
    + '" text-anchor="end" font-size="12" font-weight="700" fill="' + CHART_COLORS.ink + '">'
    + formatChartNumber(last.value, opts.decimals == null ? 2 : opts.decimals)
    + (opts.unit || "") + "</text>";
  return svg + "</svg>";
}

/* Donut chart. slices: [{label, value, color}]. Centre shows the
 * biggest slice. Returns SVG plus a legend list. */
function donutChart(slices, options) {
  const opts = options || {};
  const size = opts.size || 220;
  const thick = opts.thickness || 34;
  const r = size / 2 - 6;
  const cx = size / 2, cy = size / 2;
  const total = slices.reduce(function (s, sl) { return s + sl.value; }, 0) || 1;
  let angle = -Math.PI / 2;
  let svg = '<svg viewBox="0 0 ' + size + ' ' + size + '" role="img" '
    + 'aria-label="Diagram donat">';
  slices.forEach(function (sl) {
    const frac = sl.value / total;
    const a0 = angle;
    const a1 = angle + frac * Math.PI * 2;
    angle = a1;
    const large = (a1 - a0) > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi0 = cx + (r - thick) * Math.cos(a0), yi0 = cy + (r - thick) * Math.sin(a0);
    const xi1 = cx + (r - thick) * Math.cos(a1), yi1 = cy + (r - thick) * Math.sin(a1);
    if (frac >= 0.999) {
      svg += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r
        + '" fill="none" stroke="' + sl.color + '" stroke-width="' + thick + '"/>';
    } else {
      svg += '<path d="M' + x0.toFixed(1) + "," + y0.toFixed(1)
        + " A" + r + "," + r + " 0 " + large + " 1 " + x1.toFixed(1) + "," + y1.toFixed(1)
        + " L" + xi1.toFixed(1) + "," + yi1.toFixed(1)
        + " A" + (r - thick) + "," + (r - thick) + " 0 " + large + " 0 " + xi0.toFixed(1) + "," + yi0.toFixed(1)
        + ' Z" fill="' + sl.color + '"><title>' + chartEscape(sl.label) + ": "
        + formatChartNumber(sl.value, 1) + "%</title></path>";
    }
  });
  const biggest = slices.slice().sort(function (a, b) { return b.value - a.value; })[0];
  svg += '<text x="' + cx + '" y="' + (cy - 4) + '" text-anchor="middle" font-size="26" font-weight="700" fill="' + CHART_COLORS.ink + '">'
    + formatChartNumber(biggest.value, 1) + '%</text>';
  svg += '<text x="' + cx + '" y="' + (cy + 16) + '" text-anchor="middle" font-size="11" fill="' + CHART_COLORS.muted + '">'
    + chartEscape(biggest.label) + "</text>";
  svg += "</svg>";
  let legend = '<ul class="legend">';
  slices.forEach(function (sl) {
    legend += '<li><span class="swatch" style="background:' + sl.color + '"></span>'
      + chartEscape(sl.label) + " — <strong>" + formatChartNumber(sl.value, 1)
      + "%</strong></li>";
  });
  return svg + legend + "</ul>";
}

/* Horizontal comparison bars: rows of label + bar + value. Used for
 * province comparison and sector shares. */
function hbarChart(rows, options) {
  const opts = options || {};
  const max = opts.max || Math.max.apply(null, rows.map(function (r) { return r.value; }).concat([1]));
  let html = '<div class="hbars">';
  rows.forEach(function (row) {
    const pct = Math.max(1.5, (row.value / max) * 100);
    html += '<div class="hbar-row' + (opts.wideLabels ? " hbar-wide" : "")
      + '"><span class="hbar-label">' + chartEscape(row.label)
      + '</span><span class="hbar-track"><span class="hbar-fill" style="width:'
      + pct.toFixed(1) + "%;background:" + (row.color || CHART_COLORS.teal)
      + '"></span></span><span class="hbar-value">'
      + formatChartNumber(row.value, opts.decimals == null ? 1 : opts.decimals)
      + (opts.unit || "") + "</span></div>";
  });
  return html + "</div>";
}

/* U.S.-style number formatting without any locale dependency
 * surprises: comma for thousands, dot for decimals. */
function formatChartNumber(value, decimals) {
  const dec = decimals == null ? 0 : decimals;
  const fixed = Number(value).toFixed(dec);
  const parts = fixed.split(".");
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return dec > 0 ? parts[0] + "." + parts[1] : parts[0];
}

/* Same formatter for text values, exported for page templates. */
function formatId(value, decimals) {
  return formatChartNumber(value, decimals);
}
