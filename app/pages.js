/* NusaStat — pages.js
 * One job: turn NUSA_DATA into the HTML of each page.
 * Every page is a function that returns an HTML string; app.js picks
 * the page for the current hash route and wires its controls.
 * Every figure shown carries its source and year in a caption.
 */

function sourceTag(source, year) {
  return '<span class="src">Sumber: ' + source + " · " + year + "</span>";
}

function sectionHead(kicker, title, intro, sourceLine) {
  let html = '<div class="page-head"><p class="kicker">' + kicker + "</p><h1>"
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
    + arrow + " " + sign + formatId(d, decimals) + (suffix || "") + " dari tahun lalu</span>";
}

function kpiCard(key, year) {
  const ind = NUSA_DATA.indicators[key];
  const value = ind.values[year];
  const prev = ind.values[year - 1];
  let valueHtml;
  if (value == null) {
    valueHtml = '<p class="kpi-value">—</p><p class="kpi-note">Angka terbaru 2024: '
      + formatId(ind.values[2024], key === "lifeExpectancy" ? 1 : 2) + " " + ind.unit + "</p>";
  } else {
    valueHtml = '<p class="kpi-value">' + formatId(value, ind.format === "thousands" ? 0 : (ind.format === "oneDecimal" ? 1 : 2))
      + ' <span class="kpi-unit">' + ind.unit + "</span></p>"
      + deltaText(value, prev, ind.format === "thousands" ? 0 : 2, ind.unit === "% yoy" || ind.unit === "%" ? " poin" : "");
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
  return sectionHead("Beranda · Indonesia",
    "Indonesia dalam angka",
    "Delapan indikator utama, diperbarui dari publikasi resmi. Pilih tahun untuk melihat angka tahun itu — setiap angka mencantumkan sumbernya.",
    "Semua angka: BPS, kecuali disebutkan lain · " + NUSA_DATA.updatedNote)
    + '<div class="toolbar"><label for="yearSelect">Tahun data</label>'
    + '<select id="yearSelect" aria-label="Pilih tahun">' + yearOptions + "</select>"
    + '<span class="toolbar-note">Pemilih tahun mengubah semua kartu dan sorotan di halaman ini.</span></div>'
    + '<div class="kpi-grid">'
    + kpiCard("population", year) + kpiCard("gdp", year)
    + kpiCard("gdpPerCapita", year) + kpiCard("growth", year)
    + kpiCard("inflation", year) + kpiCard("unemployment", year)
    + kpiCard("poverty", year) + kpiCard("lifeExpectancy", year)
    + "</div>"
    + '<div class="chart-grid">'
    + '<section class="card"><h2>Pertumbuhan ekonomi, 2015–' + year + "</h2>"
    + barChart(growthPoints.filter(function (p) { return Number(p.label) <= year; }), { decimals: 1, unit: "%" })
    + "<p>" + sourceTag("BPS", "2015–" + year) + " · PDB harga konstan, % yoy. "
    + "Ekonomi sempat minus 2,07% pada 2020, lalu tumbuh di atas 5% tiga tahun beruntun.</p></section>"
    + '<section class="card"><h2>Inflasi tahunan, 2015–' + year + "</h2>"
    + lineChart(inflationPoints.filter(function (p) { return Number(p.label) <= year; }),
      { decimals: 2, unit: "%", floor: 0, ceiling: 6,
        band: { low: 1.5, high: 3.5, label: "Sasaran BI 2,5% ±1%" } })
    + "<p>" + sourceTag("BPS", "2015–" + year) + " · Pita kuning adalah sasaran inflasi Bank Indonesia 2024. "
    + "Inflasi 2024 sebesar 1,57% — di bawah batas bawah sasaran.</p></section>"
    + "</div>"
    + '<div class="split">'
    + '<section class="card"><h2>Provinsi terpadat</h2>'
    + '<table class="table"><thead><tr><th>#</th><th>Provinsi</th><th>Penduduk (juta)</th><th>Jiwa/km²</th></tr></thead>'
    + "<tbody>" + rows + "</tbody></table>"
    + "<p>" + sourceTag("BPS", "2024") + " · Kepadatan dihitung dari penduduk dibagi luas wilayah. "
    + '<a href="#/daerah">Bandingkan semua provinsi →</a></p></section>'
    + '<section class="card highlight"><h2>Sorotan 2024</h2><ul class="facts">'
    + "<li><strong>US$264,7 miliar</strong> — nilai ekspor, dengan surplus perdagangan US$31,0 miliar. "
    + sourceTag("BPS", "2024") + "</li>"
    + "<li><strong>59,2%</strong> — pekerja berada di sektor informal. "
    + sourceTag("BPS", "Agustus 2024") + "</li>"
    + "<li><strong>836 juta ton</strong> — produksi batu bara, rekor tertinggi. "
    + sourceTag("Kementerian ESDM", "2024") + "</li>"
    + "<li><strong>US$4.940</strong> — pendapatan nasional bruto per kapita (metode Atlas). "
    + sourceTag("Bank Dunia", "2024") + "</li></ul></section>"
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
  const islandRows = [
    { label: "Jawa", value: 1190, note: "sekitar 1.190 jiwa/km²" },
    { label: "Nasional", value: 148, note: "148 jiwa/km²" },
    { label: "Sumatera", value: 128, note: "sekitar 128 jiwa/km²" },
    { label: "Kalimantan", value: 32, note: "sekitar 32 jiwa/km²" },
    { label: "Papua", value: 10, note: "sekitar 10 jiwa/km²" }
  ];
  return sectionHead("Penduduk",
    "281,6 juta jiwa, dan terus bertambah",
    "Indonesia adalah negara berpenduduk terbesar keempat di dunia. Tiga panel di bawah ini menjawab pertanyaan yang paling sering dicari: berapa komposisi umurnya, seberapa cepat bertambah, dan di mana penduduk menumpuk.",
    sourceTag("BPS", "2024"))
    + '<div class="tabs" role="tablist" aria-label="Topik kependudukan">'
    + '<button class="tab active" data-tab="age" role="tab" aria-selected="true">Struktur umur</button>'
    + '<button class="tab" data-tab="growth" role="tab" aria-selected="false">Pertumbuhan</button>'
    + '<button class="tab" data-tab="density" role="tab" aria-selected="false">Kepadatan</button></div>'
    + '<section class="tab-panel" data-panel="age"><div class="split">'
    + '<div class="card"><h2>Komposisi umur, 2024</h2>'
    + donutChart(ageSlices) + "<p>" + sourceTag("BPS", "2024")
    + " · Hampir tujuh dari sepuluh penduduk berada di usia produktif (15–64 tahun). "
    + "Rasio ketergantungan: setiap 100 penduduk produktif menanggung sekitar 45 penduduk non-produktif.</p></div>"
    + '<div class="card"><h2>Apa artinya</h2><ul class="facts">'
    + "<li><strong>Bonus demografi.</strong> Porsi usia produktif 68,8% adalah jendela peluang: angkatan kerja besar bila lapangan kerja tersedia.</li>"
    + "<li><strong>Penuaan mulai berjalan.</strong> Lansia 6,4% pada 2024 dan naik setiap tahun — layanan kesehatan dan pensiun akan makin penting.</li>"
    + "<li><strong>Anak 24,8%.</strong> Satu dari empat penduduk masih anak-anak; kebutuhan sekolah dan gizi tetap besar.</li>"
    + "</ul><p>" + sourceTag("BPS", "2024") + "</p></div></div></section>"
    + '<section class="tab-panel" data-panel="growth" hidden><div class="split">'
    + '<div class="card"><h2>Penduduk 2020–2024</h2>'
    + barChart(popPoints, { decimals: 1, unit: " jt" }) + "<p>" + sourceTag("BPS", "2020–2024")
    + " · 2020 dari Sensus Penduduk; tahun berikutnya proyeksi pertengahan tahun.</p></div>"
    + '<div class="card"><h2>Seberapa cepat?</h2><ul class="facts">'
    + "<li><strong>Rata-rata 1,0% per tahun</strong> pada 2020–2024 — bertambah sekitar 2,9 juta jiwa setiap tahun.</li>"
    + "<li><strong>270,2 juta (2020) → 281,6 juta (2024).</strong> Dalam empat tahun penduduk bertambah 11,4 juta jiwa.</li>"
    + "<li><strong>Laju melambat.</strong> Pada 1970-an pertumbuhan di atas 2% per tahun; kini sekitar separuhnya.</li>"
    + "</ul><p>" + sourceTag("BPS", "2020–2024") + "</p></div></div></section>"
    + '<section class="tab-panel" data-panel="density" hidden><div class="split">'
    + '<div class="card"><h2>Kepadatan menurut pulau</h2>'
    + hbarChart(islandRows, { decimals: 0, unit: " jiwa/km²" }) + "<p>" + sourceTag("BPS", "2024")
    + " · Jawa dihuni 1.190 jiwa per km² — sekitar 120 kali lebih padat daripada Papua.</p></div>"
    + '<div class="card"><h2>Menumpuk di Jawa</h2><ul class="facts">'
    + "<li><strong>Lebih dari separuh penduduk</strong> tinggal di Pulau Jawa, yang luasnya hanya sekitar 7% wilayah Indonesia.</li>"
    + "<li><strong>DKI Jakarta 15.900 jiwa/km²</strong> — provinsi terpadat, diikuti Jawa Barat (1.413) dan Banten (1.287).</li>"
    + "<li><strong>Kalimantan dan Papua longgar.</strong> Kepadatan di bawah 35 jiwa/km² di sebagian besar wilayah timur.</li>"
    + "</ul><p>" + sourceTag("BPS", "2024") + "</p></div></div></section>";
}

/* ---------------- Ekonomi ---------------- */

function renderEconomyPage() {
  const growthPoints = NUSA_DATA.growthSeries.map(function (p) {
    return { label: String(p.year), value: p.value };
  });
  const sectorRows = NUSA_DATA.sectors.map(function (s, i) {
    return { label: s.name, value: s.share, color: i === 0 ? CHART_COLORS.teal : (i === 5 ? CHART_COLORS.amberLight : CHART_COLORS.tealLight) };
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
  return sectionHead("Ekonomi",
    "Ekonomi Rp22.139 triliun",
    "PDB 2024 tumbuh 5,03%. Industri pengolahan adalah lapangan usaha terbesar, dan perdagangan luar negeri mencatat surplus lima tahun beruntun.",
    sourceTag("BPS", "2024"))
    + '<div class="toolbar"><span class="toolbar-label">Jenis diagram pertumbuhan:</span>'
    + '<div class="toggle" role="group" aria-label="Jenis diagram">'
    + '<button class="toggle-btn active" data-chart="bar">Batang</button>'
    + '<button class="toggle-btn" data-chart="line">Garis</button></div>'
    + '<span class="toolbar-note">Beralih antara batang dan garis tanpa memuat ulang halaman.</span></div>'
    + '<div class="chart-grid"><section class="card"><h2>Pertumbuhan PDB, 2015–2024</h2>'
    + '<div id="growthChart">' + barChart(growthPoints, { decimals: 1, unit: "%" }) + "</div>"
    + "<p>" + sourceTag("BPS", "2015–2024") + " · % yoy, harga konstan. Tahun 2020 adalah satu-satunya kontraksi dalam satu dekade.</p></section>"
    + '<section class="card"><h2>PDB menurut lapangan usaha, 2024</h2>'
    + hbarChart(sectorRows, { decimals: 1, unit: "%" })
    + "<p>" + sourceTag("BPS", "2024") + " · Pangsa PDB harga berlaku. Lima lapangan usaha terbesar mencakup 63,9% perekonomian.</p></section></div>"
    + '<section class="card"><h2>Perdagangan luar negeri</h2><div class="split">'
    + "<div><p class=\"big-stat\">Ekspor 2024: <strong>US$"
    + formatId(trade.exports, 1) + " miliar</strong> · Impor: <strong>US$"
    + formatId(trade.imports, 1) + " miliar</strong> · Surplus: <strong>US$"
    + formatId(trade.exports - trade.imports, 1) + " miliar</strong></p>"
    + '<table class="table"><thead><tr><th>Tahun</th><th>Ekspor (US$ miliar)</th><th>Impor (US$ miliar)</th><th>Surplus (US$ miliar)</th></tr></thead>'
    + "<tbody>" + tradeRows + "</tbody></table>"
    + "<p>" + sourceTag("BPS", "2020–2024") + "</p></div>"
    + '<div><h3>Pendapatan per kapita</h3><p>PDB per kapita 2024 sebesar <strong>Rp78,6 juta</strong>. '
    + "Menurut Bank Dunia, pendapatan nasional bruto per kapita (metode Atlas) mencapai <strong>US$4.940</strong> pada 2024 — "
    + "di atas ambang negara berpendapatan menengah-atas.</p><p>"
    + sourceTag("BPS", "2024") + " · " + sourceTag("Bank Dunia", "2024") + "</p></div>"
    + "</div></section>"
    + '<h2 class="subhead">Komoditas utama, 2024</h2><div class="kpi-grid">' + commodityCards + "</div>";
}

/* ---------------- Harga ---------------- */

function renderPricesPage() {
  const annualPoints = NUSA_DATA.inflationAnnual.map(function (p) {
    return { label: String(p.year), value: p.value };
  });
  const monthlyPoints = NUSA_DATA.inflationMonthly2024.map(function (p) {
    return { label: p.month, value: p.value };
  });
  return sectionHead("Harga",
    "Inflasi 1,57% pada 2024",
    "Inflasi tahunan turun dari 5,51% pada 2022 ke 1,57% pada 2024 — di bawah sasaran Bank Indonesia. Panel di bawah ini menunjukkan tren sepuluh tahun dan perjalanan bulanan selama 2024.",
    sourceTag("BPS", "2024"))
    + '<div class="tabs" role="tablist" aria-label="Periode inflasi">'
    + '<button class="tab active" data-tab="annual" role="tab" aria-selected="true">Tahunan 2015–2024</button>'
    + '<button class="tab" data-tab="monthly" role="tab" aria-selected="false">Bulanan 2024</button></div>'
    + '<section class="tab-panel" data-panel="annual"><div class="card"><h2>Inflasi tahunan</h2>'
    + lineChart(annualPoints, { decimals: 2, unit: "%", floor: 0, ceiling: 6,
      band: { low: 1.5, high: 3.5, label: "Sasaran BI 2,5% ±1%" } })
    + "<p>" + sourceTag("BPS", "2015–2024") + " · IHK, Desember ke Desember. Puncak 5,51% pada 2022 terjadi saat harga energi global melonjak; "
    + "setelah itu inflasi turun tiga tahun beruntun.</p></div></section>"
    + '<section class="tab-panel" data-panel="monthly" hidden><div class="card"><h2>Inflasi bulanan 2024 (yoy)</h2>'
    + lineChart(monthlyPoints, { decimals: 2, unit: "%", floor: 0, ceiling: 4 })
    + "<p>" + sourceTag("BPS", "2024") + " · Inflasi memuncak 3,05% pada Maret — saat Ramadan dan Idulfitri — "
    + "lalu melandai ke 1,55% pada November sebelum menutup tahun di 1,57%.</p></div></section>"
    + '<div class="split"><section class="card"><h2>Sasaran Bank Indonesia</h2>'
    + '<p class="big-stat">Sasaran 2024: <strong>2,5% ±1%</strong></p>'
    + "<p>Bank Indonesia menetapkan sasaran inflasi 2,5% dengan rentang 1,5%–3,5%. Realisasi 1,57% berada sedikit di bawah batas bawah — "
    + "artinya harga-harga naik lebih lambat dari yang ditargetkan, tetapi tidak sampai deflasi tahunan.</p><p>"
    + sourceTag("Bank Indonesia", "2024") + "</p></section>"
    + '<section class="card highlight"><h2>Harga pangan yang dipantau</h2>'
    + '<p class="big-stat">' + NUSA_DATA.foodPrice.item + ": <strong>" + NUSA_DATA.foodPrice.price + " "
    + NUSA_DATA.foodPrice.unit + "</strong></p><p>" + NUSA_DATA.foodPrice.note + ", "
    + NUSA_DATA.foodPrice.period + ". Beras adalah bahan pangan dengan bobot terbesar dalam keranjang inflasi, "
    + "sehingga harganya paling memengaruhi angka inflasi kelompok makanan.</p><p>"
    + sourceTag(NUSA_DATA.foodPrice.source, NUSA_DATA.foodPrice.period) + "</p></section></div>";
}

/* ---------------- Tenaga kerja ---------------- */

function renderLabourPage() {
  const tptPoints = NUSA_DATA.unemploymentSeries.map(function (p) {
    return { label: String(p.year), value: p.value };
  });
  const formalSlices = [
    { label: "Informal", value: NUSA_DATA.labour.informalShare.value, color: CHART_COLORS.amber },
    { label: "Formal", value: NUSA_DATA.labour.formalShare.value, color: CHART_COLORS.teal }
  ];
  const sectorRows = NUSA_DATA.labour.byBroadSector.map(function (s) {
    return { label: s.name, value: s.share, color: CHART_COLORS.teal };
  });
  return sectionHead("Tenaga kerja",
    "152,1 juta orang angkatan kerja",
    "Pengangguran terbuka turun ke 4,91% pada Agustus 2024 — terendah sejak pandemi. Namun hampir enam dari sepuluh pekerja masih berada di sektor informal.",
    sourceTag("BPS, Sakernas", "Agustus 2024"))
    + '<div class="kpi-grid">'
    + '<article class="kpi"><h3>Angkatan kerja</h3><p class="kpi-value">152,1 <span class="kpi-unit">juta orang</span></p><p class="kpi-meta">'
    + sourceTag("BPS", "Agustus 2024") + "</p></article>"
    + '<article class="kpi"><h3>Bekerja</h3><p class="kpi-value">144,6 <span class="kpi-unit">juta orang</span></p><p class="kpi-meta">'
    + sourceTag("BPS", "Agustus 2024") + "</p></article>"
    + '<article class="kpi"><h3>Menganggur</h3><p class="kpi-value">7,5 <span class="kpi-unit">juta orang</span></p><p class="kpi-meta">'
    + sourceTag("BPS", "Agustus 2024") + "</p></article>"
    + '<article class="kpi"><h3>Pengangguran usia muda (15–24)</h3><p class="kpi-value">~16 <span class="kpi-unit">%</span></p><p class="kpi-meta">Sekitar tiga kali lipat angka nasional<br>'
    + sourceTag("BPS", "Agustus 2024") + "</p></article></div>"
    + '<div class="tabs" role="tablist" aria-label="Topik ketenagakerjaan">'
    + '<button class="tab active" data-tab="trend" role="tab" aria-selected="true">Tren pengangguran</button>'
    + '<button class="tab" data-tab="structure" role="tab" aria-selected="false">Struktur pekerjaan</button></div>'
    + '<section class="tab-panel" data-panel="trend"><div class="card"><h2>Tingkat pengangguran terbuka, Agustus 2020–2024</h2>'
    + lineChart(tptPoints, { decimals: 2, unit: "%", floor: 0, ceiling: 8 })
    + "<p>" + sourceTag("BPS", "2020–2024") + " · Pandemi mendorong TPT ke 7,07% pada Agustus 2020; "
    + "sejak itu turun setiap tahun hingga 4,91% pada 2024.</p></div></section>"
    + '<section class="tab-panel" data-panel="structure" hidden><div class="split">'
    + '<div class="card"><h2>Formal vs informal</h2>' + donutChart(formalSlices)
    + "<p>" + sourceTag("BPS", "Agustus 2024") + " · Pekerja informal — tanpa kontrak tetap, jaminan sosial, atau perlindungan kerja — "
    + "masih mayoritas. Inilah tantangan terbesar pasar kerja Indonesia.</p></div>"
    + '<div class="card"><h2>Bekerja menurut sektor luas</h2>'
    + hbarChart(sectorRows, { decimals: 0, unit: "%" })
    + "<p>" + sourceTag("BPS", "Agustus 2024") + " · Angka dibulatkan. Pertanian masih menyerap 28% pekerja meski pangsanya di PDB hanya 12,5% — "
    + "tanda produktivitas pertanian masih rendah.</p></div></div></section>";
}

/* ---------------- Daerah ---------------- */

function regionTableRows(list) {
  return list.map(function (prov) {
    return "<tr><td>" + prov.name + "</td><td>" + prov.island + "</td><td>"
      + formatId(prov.population, 1) + "</td><td>" + formatId(prov.density, 0) + "</td><td>"
      + formatId(prov.poverty, 1) + "</td></tr>";
  }).join("");
}

function renderRegionsPage() {
  const options = NUSA_DATA.provinces.map(function (prov) {
    return '<option value="' + prov.name + '">' + prov.name + "</option>";
  }).join("");
  return sectionHead("Daerah",
    "Bandingkan 18 provinsi",
    "Pilih dua provinsi untuk membandingkan penduduk, kepadatan dan kemiskinan — atau klik judul kolom pada tabel untuk mengurutkan semua provinsi.",
    sourceTag("BPS", "2024"))
    + '<section class="card"><h2>Bandingkan dua provinsi</h2><div class="compare-pickers">'
    + '<label>Provinsi A <select id="compareA" aria-label="Provinsi A">' + options + "</select></label>"
    + '<label>Provinsi B <select id="compareB" aria-label="Provinsi B">' + options + "</select></label>"
    + "</div><div id=\"compareResult\"></div></section>"
    + '<section class="card"><h2>Semua provinsi</h2>'
    + '<p class="table-hint">Klik judul kolom untuk mengurutkan. Klik lagi untuk membalik urutan.</p>'
    + '<div class="table-wrap"><table class="table sortable"><thead><tr>'
    + '<th data-sort="name" scope="col">Provinsi ↕</th>'
    + '<th data-sort="island" scope="col">Pulau ↕</th>'
    + '<th data-sort="population" scope="col">Penduduk 2024 (juta) ↕</th>'
    + '<th data-sort="density" scope="col">Kepadatan (jiwa/km²) ↕</th>'
    + '<th data-sort="poverty" scope="col">Kemiskinan Mar 2024 (%) ↕</th>'
    + "</tr></thead><tbody id=\"provinceBody\">" + regionTableRows(NUSA_DATA.provinces) + "</tbody></table></div>"
    + "<p>" + sourceTag("BPS", "2024") + " · Penduduk pertengahan tahun; kemiskinan Maret 2024 dibulatkan ke satu desimal; "
    + "kepadatan dihitung dari penduduk dibagi luas wilayah.</p></section>";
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
  return '<div class="compare-grid"><div>' + pair("Penduduk 2024 (juta jiwa)", "population", 1, "")
    + "</div><div>" + pair("Kepadatan (jiwa/km²)", "density", 0, "")
    + "</div><div>" + pair("Kemiskinan, Mar 2024 (%)", "poverty", 1, "%") + "</div></div>"
    + "<p>" + sourceTag("BPS", "2024") + "</p>";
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
  return sectionHead("Sumber & metodologi",
    "Dari mana setiap angka berasal",
    "Setiap angka di situs ini dapat dilacak ke publikasi resminya. Tabel di bawah mencantumkan sumber tiap kelompok angka; metodologi menjelaskan cara angka dihitung dan dibulatkan.",
    "Diperbarui untuk data 2024")
    + '<section class="card"><h2>Daftar sumber</h2><div class="table-wrap">'
    + '<table class="table"><thead><tr><th>Angka</th><th>Penerbit</th><th>Tahun</th></tr></thead>'
    + "<tbody>" + rows + "</tbody></table></div></section>"
    + '<section class="card"><h2>Metodologi</h2><ol class="methods">' + methods + "</ol>"
    + "<p>Pertanyaan atau koreksi? Angka di sini mengikuti publikasi resmi; bila sebuah publikasi direvisi, angka di situs ini mengikuti revisi tersebut pada pembaruan berikutnya.</p></section>";
}
