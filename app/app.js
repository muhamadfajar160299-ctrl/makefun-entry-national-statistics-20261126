/* NusaStat — app.js
 * One job: routing and controls. It picks the page for the current
 * hash route, renders it into #view, and wires every control on it:
 * the year selector, the tab groups, the chart-type toggle, the
 * province comparison pickers and the sortable table.
 */

const ROUTES = {
  "": { render: renderHomePage, title: "Beranda" },
  "/": { render: renderHomePage, title: "Beranda" },
  "/penduduk": { render: renderPopulationPage, title: "Penduduk" },
  "/ekonomi": { render: renderEconomyPage, title: "Ekonomi" },
  "/harga": { render: renderPricesPage, title: "Harga" },
  "/tenaga-kerja": { render: renderLabourPage, title: "Tenaga kerja" },
  "/daerah": { render: renderRegionsPage, title: "Daerah" },
  "/sumber": { render: renderSourcesPage, title: "Sumber & metodologi" }
};

let currentYear = 2024;
let sortKey = "population";
let sortDir = -1;

function currentRoute() {
  const hash = window.location.hash || "#/";
  const path = hash.slice(1);
  return ROUTES[path] ? path : "/";
}

function render() {
  const path = currentRoute();
  const route = ROUTES[path];
  const view = document.getElementById("view");
  if (path === "" || path === "/") {
    view.innerHTML = route.render(currentYear);
  } else {
    view.innerHTML = route.render();
  }
  document.title = "NusaStat — " + route.title + " · Statistik Indonesia";
  markActiveNav(path);
  wireControls(path);
  window.scrollTo(0, 0);
}

function markActiveNav(path) {
  const links = document.querySelectorAll(".nav a");
  links.forEach(function (a) {
    const href = a.getAttribute("href");
    const linkPath = href.slice(1);
    a.classList.toggle("active", linkPath === path || (path === "" && linkPath === "/"));
    if (a.classList.contains("active")) {
      a.setAttribute("aria-current", "page");
    } else {
      a.removeAttribute("aria-current");
    }
  });
}

function wireControls(path) {
  wireTabs();
  if (path === "" || path === "/") { wireYearSelect(); }
  if (path === "/ekonomi") { wireChartToggle(); }
  if (path === "/daerah") { wireRegions(); }
}

/* Year selector on the home dashboard. Re-renders the page so every
 * KPI card, chart and note follows the chosen year. */
function wireYearSelect() {
  const select = document.getElementById("yearSelect");
  if (!select) { return; }
  select.addEventListener("change", function () {
    currentYear = Number(select.value);
    render();
  });
}

/* Tab groups: one handler for every .tabs block on the page. Clicking
 * a tab shows its panel and hides the others in the same group. */
function wireTabs() {
  const groups = document.querySelectorAll(".tabs");
  groups.forEach(function (group) {
    const tabs = group.querySelectorAll(".tab");
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        tabs.forEach(function (t) {
          t.classList.remove("active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");
        const wanted = tab.getAttribute("data-tab");
        const scope = group.parentElement;
        const panels = scope.querySelectorAll(".tab-panel");
        panels.forEach(function (panel) {
          panel.hidden = panel.getAttribute("data-panel") !== wanted;
        });
      });
    });
  });
}

/* Economy page: switch the GDP-growth chart between bars and lines. */
function wireChartToggle() {
  const buttons = document.querySelectorAll(".toggle-btn");
  const holder = document.getElementById("growthChart");
  if (!holder || buttons.length === 0) { return; }
  const points = NUSA_DATA.growthSeries.map(function (p) {
    return { label: String(p.year), value: p.value };
  });
  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      buttons.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      if (btn.getAttribute("data-chart") === "line") {
        holder.innerHTML = lineChart(points, { decimals: 1, unit: "%", floor: -3, ceiling: 6 });
      } else {
        holder.innerHTML = barChart(points, { decimals: 1, unit: "%" });
      }
    });
  });
}

/* Regions page: comparison pickers and the sortable table. */
function wireRegions() {
  const selectA = document.getElementById("compareA");
  const selectB = document.getElementById("compareB");
  const result = document.getElementById("compareResult");
  if (!selectA || !selectB || !result) { return; }
  selectA.value = "DKI Jakarta";
  selectB.value = "Jawa Barat";
  function updateCompare() {
    if (selectA.value === selectB.value) {
      result.innerHTML = "<p class=\"table-hint\">Pilih dua provinsi yang berbeda untuk membandingkannya.</p>";
      return;
    }
    result.innerHTML = renderCompare(selectA.value, selectB.value);
  }
  selectA.addEventListener("change", updateCompare);
  selectB.addEventListener("change", updateCompare);
  updateCompare();

  const body = document.getElementById("provinceBody");
  const headers = document.querySelectorAll("th[data-sort]");
  headers.forEach(function (th) {
    th.addEventListener("click", function () {
      const key = th.getAttribute("data-sort");
      if (sortKey === key) {
        sortDir = -sortDir;
      } else {
        sortKey = key;
        sortDir = (key === "name" || key === "island") ? 1 : -1;
      }
      const sorted = NUSA_DATA.provinces.slice().sort(function (a, b) {
        const va = a[key], vb = b[key];
        if (typeof va === "string") {
          return sortDir * va.localeCompare(vb, "id");
        }
        return sortDir * (va - vb);
      });
      body.innerHTML = regionTableRows(sorted);
      headers.forEach(function (h) {
        h.textContent = h.textContent.replace(/ [▲▼↕]$/, "") + " ↕";
      });
      th.textContent = th.textContent.replace(/ [▲▼↕]$/, "")
        + (sortDir === 1 ? " ▲" : " ▼");
    });
  });
}

window.addEventListener("hashchange", render);
document.addEventListener("DOMContentLoaded", render);
