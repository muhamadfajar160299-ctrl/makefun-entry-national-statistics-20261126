// Hand-drawn SVG charts. No chart library is used: every bar, point and
// label below is computed from the data tables in data.ts, so the pictures
// can never drift away from the numbers.

export interface BarPoint {
  year: number;
  value: number;
}

export interface BarChartOptions {
  width: number;
  height: number;
  highlightYear: number;
  unit: string;
  barColor: string;
  negativeColor: string;
  highlightColor: string;
}

function fmt(value: number, decimals: number): string {
  return value.toFixed(decimals);
}

function niceTicks(min: number, max: number, count: number): number[] {
  const step = (max - min) / (count - 1);
  const out: number[] = [];
  for (let i = 0; i < count; i++) out.push(min + step * i);
  return out;
}

// Vertical bar chart with a zero line, used for real GDP growth.
export function barChart(
  points: BarPoint[],
  opts: BarChartOptions,
): string {
  const { width, height, highlightYear, barColor, negativeColor, highlightColor } = opts;
  const padL = 44;
  const padR = 10;
  const padT = 26;
  const padB = 26;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;

  let lo = 0;
  let hi = 0;
  for (const p of points) {
    if (p.value < lo) lo = p.value;
    if (p.value > hi) hi = p.value;
  }
  lo = Math.floor(lo - 0.5);
  hi = Math.ceil(hi + 0.5);
  const span = hi - lo;
  const yFor = (v: number): number => padT + ((hi - v) / span) * innerH;
  const zeroY = yFor(0);

  const slot = innerW / points.length;
  const barW = Math.min(34, slot * 0.62);

  const parts: string[] = [];
  parts.push(
    `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Bar chart, ${points[0].year} to ${points[points.length - 1].year}" xmlns="http://www.w3.org/2000/svg">`,
  );

  for (const t of niceTicks(lo, hi, 5)) {
    const y = yFor(t);
    parts.push(
      `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${width - padR}" y2="${y.toFixed(1)}" stroke="#e3ddd0" stroke-width="1"/>`,
    );
    parts.push(
      `<text x="${padL - 6}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#7a7568">${fmt(t, 1)}</text>`,
    );
  }
  parts.push(
    `<line x1="${padL}" y1="${zeroY.toFixed(1)}" x2="${width - padR}" y2="${zeroY.toFixed(1)}" stroke="#8a8474" stroke-width="1.2"/>`,
  );

  points.forEach((p, i) => {
    const cx = padL + slot * i + slot / 2;
    const y = yFor(p.value);
    const top = Math.min(y, zeroY);
    const h = Math.max(1, Math.abs(zeroY - y));
    const fill = p.year === highlightYear
      ? highlightColor
      : p.value < 0
        ? negativeColor
        : barColor;
    parts.push(
      `<rect class="chart-bar" data-year="${p.year}" data-negative="${p.value < 0 ? 1 : 0}" x="${(cx - barW / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${fill}"/>`,
    );
    const labelY = p.value >= 0 ? top - 6 : top + h + 14;
    parts.push(
      `<text x="${cx.toFixed(1)}" y="${labelY.toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#123f3f">${fmt(p.value, 1)}</text>`,
    );
    parts.push(
      `<text x="${cx.toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="#7a7568">${p.year}</text>`,
    );
  });

  parts.push("</svg>");
  return parts.join("\n");
}

export interface LineChartOptions {
  width: number;
  height: number;
  highlightYear: number;
  lineColor: string;
  fillColor: string;
  highlightColor: string;
  referenceLine?: { value: number; label: string };
}

// Line chart with an area fill, used for annual CPI inflation.
export function lineChart(
  points: BarPoint[],
  opts: LineChartOptions,
): string {
  const { width, height, highlightYear, lineColor, fillColor, highlightColor } = opts;
  const padL = 44;
  const padR = 14;
  const padT = 26;
  const padB = 26;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;

  let lo = 0;
  let hi = 0;
  for (const p of points) {
    if (p.value < lo) lo = p.value;
    if (p.value > hi) hi = p.value;
  }
  lo = Math.floor(lo - 1);
  hi = Math.ceil(hi + 1);
  const span = hi - lo;
  const xFor = (i: number): number =>
    padL + (i / (points.length - 1)) * innerW;
  const yFor = (v: number): number => padT + ((hi - v) / span) * innerH;

  const parts: string[] = [];
  parts.push(
    `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Line chart, ${points[0].year} to ${points[points.length - 1].year}" xmlns="http://www.w3.org/2000/svg">`,
  );

  for (const t of niceTicks(lo, hi, 5)) {
    const y = yFor(t);
    parts.push(
      `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${width - padR}" y2="${y.toFixed(1)}" stroke="#e3ddd0" stroke-width="1"/>`,
    );
    parts.push(
      `<text x="${padL - 6}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#7a7568">${fmt(t, 1)}</text>`,
    );
  }

  if (opts.referenceLine) {
    const y = yFor(opts.referenceLine.value);
    parts.push(
      `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${width - padR}" y2="${y.toFixed(1)}" stroke="#c77b21" stroke-width="1.4" stroke-dasharray="5 4"/>`,
    );
    parts.push(
      `<text x="${padL + 4}" y="${(y - 6).toFixed(1)}" font-size="11" fill="#c77b21">${opts.referenceLine.label}</text>`,
    );
  }

  const line = points
    .map((p, i) => `${i === 0 ? "M" : "L"}${xFor(i).toFixed(1)},${yFor(p.value).toFixed(1)}`)
    .join(" ");
  const area = `${line} L${xFor(points.length - 1).toFixed(1)},${(padT + innerH).toFixed(1)} L${padL},${(padT + innerH).toFixed(1)} Z`;
  parts.push(`<path d="${area}" fill="${fillColor}" stroke="none"/>`);
  parts.push(
    `<path d="${line}" fill="none" stroke="${lineColor}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>`,
  );

  points.forEach((p, i) => {
    const isHi = p.year === highlightYear;
    parts.push(
      `<circle class="chart-dot" data-year="${p.year}" cx="${xFor(i).toFixed(1)}" cy="${yFor(p.value).toFixed(1)}" r="${isHi ? 5 : 3}" fill="${isHi ? highlightColor : lineColor}" stroke="#fff" stroke-width="1.5"/>`,
    );
    parts.push(
      `<text x="${xFor(i).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="#7a7568">${p.year}</text>`,
    );
  });

  const last = points[points.length - 1];
  parts.push(
    `<text x="${xFor(points.length - 1).toFixed(1)}" y="${(yFor(last.value) - 10).toFixed(1)}" text-anchor="end" font-size="12" font-weight="700" fill="#123f3f">${fmt(last.value, 2)}%</text>`,
  );

  parts.push("</svg>");
  return parts.join("\n");
}

// Horizontal bar used for industry shares and state comparisons. The bar
// track is a fixed width; the fill is proportional to value / max.
export function hbar(
  value: number,
  max: number,
  color: string,
  label: string,
): string {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return `<div class="hbar" role="img" aria-label="${label}: ${value}"><span class="hbar-track"><span class="hbar-fill" style="width:${pct.toFixed(1)}%;background:${color}"></span></span><span class="hbar-value">${value}</span></div>`;
}
