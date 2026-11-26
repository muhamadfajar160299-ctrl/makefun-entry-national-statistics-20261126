/* NusaStat — data.js
 * One job: every figure the site shows, with its source and year.
 * All figures are public figures from BPS, Bank Indonesia, Kementerian
 * ESDM, GAPKI, USGS and the World Bank. A figure that is rounded is
 * labelled "sekitar". Nothing here is invented: when a value is not
 * known with confidence it is left out of this file entirely.
 */

const NUSA_DATA = {
  country: "Indonesia",
  siteName: "NusaStat",
  tagline: "Portal Statistik Indonesia",
  updatedNote: "Angka terbaru: 2024, kecuali disebutkan lain",

  /* Headline indicators by year. Sources: BPS (penduduk, PDB, inflasi,
   * pengangguran, kemiskinan, harapan hidup). PDB per kapita dihitung
   * dari PDB dibagi penduduk pertengahan tahun. */
  years: [2020, 2021, 2022, 2023, 2024],
  indicators: {
    population: {
      label: "Penduduk",
      unit: "juta jiwa",
      source: "BPS",
      values: { 2020: 270.2, 2021: 273.0, 2022: 275.8, 2023: 278.7, 2024: 281.6 },
      format: "oneDecimal",
      note: "Pertengahan tahun; 2020 dari Sensus Penduduk"
    },
    gdp: {
      label: "PDB",
      unit: "Rp triliun",
      source: "BPS",
      values: { 2020: 15434, 2021: 16977, 2022: 19588, 2023: 20892, 2024: 22139 },
      format: "thousands",
      note: "Harga berlaku"
    },
    gdpPerCapita: {
      label: "PDB per kapita",
      unit: "Rp juta",
      source: "BPS",
      values: { 2020: 57.1, 2021: 62.2, 2022: 71.0, 2023: 75.0, 2024: 78.6 },
      format: "oneDecimal",
      note: "Harga berlaku"
    },
    growth: {
      label: "Pertumbuhan ekonomi",
      unit: "% yoy",
      source: "BPS",
      values: { 2020: -2.07, 2021: 3.7, 2022: 5.31, 2023: 5.05, 2024: 5.03 },
      format: "twoDecimal",
      note: "PDB harga konstan"
    },
    inflation: {
      label: "Inflasi",
      unit: "% yoy",
      source: "BPS",
      values: { 2020: 1.68, 2021: 1.87, 2022: 5.51, 2023: 2.61, 2024: 1.57 },
      format: "twoDecimal",
      note: "IHK, Desember ke Desember"
    },
    unemployment: {
      label: "Pengangguran terbuka",
      unit: "%",
      source: "BPS",
      values: { 2020: 7.07, 2021: 6.49, 2022: 5.86, 2023: 5.32, 2024: 4.91 },
      format: "twoDecimal",
      note: "Sakernas, Agustus"
    },
    poverty: {
      label: "Kemiskinan",
      unit: "%",
      source: "BPS",
      values: { 2020: 9.78, 2021: 10.14, 2022: 9.54, 2023: 9.36, 2024: 9.03 },
      format: "twoDecimal",
      note: "Maret; terbaru September 2024: 8,57%"
    },
    lifeExpectancy: {
      label: "Harapan hidup",
      unit: "tahun",
      source: "BPS",
      values: { 2024: 73.9 },
      format: "oneDecimal",
      note: "2024; 2020: 71,9 tahun"
    }
  },

  /* Pertumbuhan PDB tahunan, persen. Sumber: BPS. */
  growthSeries: [
    { year: 2015, value: 4.88 }, { year: 2016, value: 5.03 },
    { year: 2017, value: 5.07 }, { year: 2018, value: 5.17 },
    { year: 2019, value: 5.02 }, { year: 2020, value: -2.07 },
    { year: 2021, value: 3.7 }, { year: 2022, value: 5.31 },
    { year: 2023, value: 5.05 }, { year: 2024, value: 5.03 }
  ],

  /* Inflasi tahunan, persen. Sumber: BPS. */
  inflationAnnual: [
    { year: 2015, value: 3.35 }, { year: 2016, value: 3.02 },
    { year: 2017, value: 3.61 }, { year: 2018, value: 3.13 },
    { year: 2019, value: 2.72 }, { year: 2020, value: 1.68 },
    { year: 2021, value: 1.87 }, { year: 2022, value: 5.51 },
    { year: 2023, value: 2.61 }, { year: 2024, value: 1.57 }
  ],

  /* Inflasi bulanan 2024, persen yoy. Sumber: BPS. */
  inflationMonthly2024: [
    { month: "Jan", value: 2.57 }, { month: "Feb", value: 2.75 },
    { month: "Mar", value: 3.05 }, { month: "Apr", value: 3.0 },
    { month: "Mei", value: 2.84 }, { month: "Jun", value: 2.51 },
    { month: "Jul", value: 2.13 }, { month: "Agu", value: 2.12 },
    { month: "Sep", value: 1.84 }, { month: "Okt", value: 1.71 },
    { month: "Nov", value: 1.55 }, { month: "Des", value: 1.57 }
  ],

  /* Struktur umur 2024, persen penduduk. Sumber: BPS. */
  ageStructure: [
    { group: "0–14 tahun", share: 24.8, note: "Anak" },
    { group: "15–64 tahun", share: 68.8, note: "Usia produktif" },
    { group: "65+ tahun", share: 6.4, note: "Lansia" }
  ],

  /* Neraca perdagangan, miliar dolar AS. Sumber: BPS. */
  trade: [
    { year: 2020, exports: 163.2, imports: 141.6 },
    { year: 2021, exports: 231.6, imports: 196.2 },
    { year: 2022, exports: 291.9, imports: 237.4 },
    { year: 2023, exports: 258.8, imports: 221.9 },
    { year: 2024, exports: 264.7, imports: 233.7 }
  ],

  /* Pangsa PDB menurut lapangan usaha, 2024, persen. Sumber: BPS. */
  sectors: [
    { name: "Industri pengolahan", share: 18.7 },
    { name: "Perdagangan", share: 12.9 },
    { name: "Pertanian, kehutanan, perikanan", share: 12.5 },
    { name: "Konstruksi", share: 9.8 },
    { name: "Pertambangan dan penggalian", share: 9.0 },
    { name: "Jasa dan sektor lainnya", share: 36.1 }
  ],

  /* Komoditas utama 2024. Sumber dicantumkan per baris. */
  commodities: [
    { name: "Batu bara", figure: "836", unit: "juta ton", source: "Kementerian ESDM, 2024", note: "Produksi, rekor tertinggi" },
    { name: "Minyak sawit mentah (CPO)", figure: "46,8", unit: "juta ton", source: "GAPKI, 2024", note: "Produksi" },
    { name: "Nikel (kandungan logam)", figure: "2,2", unit: "juta ton", source: "USGS, 2024", note: "Produksi tambang, terbesar di dunia" },
    { name: "Padi (GKG)", figure: "30,3", unit: "juta ton", source: "BPS, 2024", note: "Produksi" }
  ],

  /* Ketenagakerjaan, Agustus 2024. Sumber: BPS (Sakernas). */
  labour: {
    labourForce: { value: 152.1, unit: "juta orang", source: "BPS, Agustus 2024" },
    employed: { value: 144.6, unit: "juta orang", source: "BPS, Agustus 2024" },
    unemployed: { value: 7.5, unit: "juta orang", source: "BPS, Agustus 2024" },
    informalShare: { value: 59.2, unit: "% pekerja", source: "BPS, Agustus 2024", note: "Pekerja informal" },
    formalShare: { value: 40.8, unit: "% pekerja", source: "BPS, Agustus 2024", note: "Pekerja formal" },
    youthUnemployment: { value: 16, unit: "%", source: "BPS, Agustus 2024", note: "Pengangguran usia 15–24 tahun, sekitar" },
    byBroadSector: [
      { name: "Pertanian", share: 28 },
      { name: "Industri", share: 19 },
      { name: "Jasa-jasa", share: 53 }
    ]
  },

  /* TPT Agustus, persen. Sumber: BPS. */
  unemploymentSeries: [
    { year: 2020, value: 7.07 }, { year: 2021, value: 6.49 },
    { year: 2022, value: 5.86 }, { year: 2023, value: 5.32 },
    { year: 2024, value: 4.91 }
  ],

  /* Provinsi: penduduk 2024 (juta, BPS), kemiskinan Maret 2024
   * (persen, BPS, dibulatkan ke 1 desimal), kepadatan (jiwa/km2,
   * dihitung dari penduduk dibagi luas wilayah, dibulatkan). */
  provinces: [
    { name: "Jawa Barat", island: "Jawa", population: 50.0, poverty: 7.5, density: 1413 },
    { name: "Jawa Timur", island: "Jawa", population: 41.8, poverty: 10.4, density: 874 },
    { name: "Jawa Tengah", island: "Jawa", population: 37.9, poverty: 10.5, density: 1155 },
    { name: "Sumatera Utara", island: "Sumatera", population: 15.6, poverty: 8.0, density: 214 },
    { name: "Banten", island: "Jawa", population: 12.4, poverty: 5.3, density: 1287 },
    { name: "DKI Jakarta", island: "Jawa", population: 10.6, poverty: 4.4, density: 15900 },
    { name: "Sulawesi Selatan", island: "Sulawesi", population: 9.5, poverty: 8.2, density: 202 },
    { name: "Lampung", island: "Sumatera", population: 9.4, poverty: 11.0, density: 270 },
    { name: "Sumatera Selatan", island: "Sumatera", population: 9.0, poverty: 11.4, density: 99 },
    { name: "Riau", island: "Sumatera", population: 7.0, poverty: 6.3, density: 78 },
    { name: "Sumatera Barat", island: "Sumatera", population: 6.0, poverty: 5.8, density: 143 },
    { name: "Kalimantan Barat", island: "Kalimantan", population: 5.8, poverty: 6.1, density: 40 },
    { name: "Nusa Tenggara Barat", island: "Nusa Tenggara", population: 5.7, poverty: 12.7, density: 285 },
    { name: "Aceh", island: "Sumatera", population: 5.6, poverty: 14.0, density: 96 },
    { name: "Bali", island: "Bali", population: 4.4, poverty: 4.0, density: 761 },
    { name: "Kalimantan Selatan", island: "Kalimantan", population: 4.3, poverty: 4.3, density: 114 },
    { name: "Kalimantan Timur", island: "Kalimantan", population: 4.0, poverty: 5.1, density: 32 },
    { name: "DI Yogyakarta", island: "Jawa", population: 3.8, poverty: 11.1, density: 1222 }
  ],

  /* Harga pangan yang dipantau. Sumber: BPS. */
  foodPrice: {
    item: "Beras medium",
    price: "Rp13.932",
    unit: "per kg",
    period: "Desember 2024",
    source: "BPS",
    note: "Rata-rata eceran nasional"
  },

  /* Sasaran inflasi Bank Indonesia 2024. */
  inflationTarget: { target: 2.5, band: 1.0, source: "Bank Indonesia, 2024" },

  /* Pendapatan nasional bruto per kapita, metode Atlas. */
  gniPerCapita: { value: 4940, unit: "dolar AS", source: "Bank Dunia, 2024" },

  /* Daftar sumber lengkap untuk halaman Sumber & Metodologi. */
  sourceList: [
    { topic: "Penduduk, Sensus 2020 dan proyeksi 2024", publisher: "Badan Pusat Statistik (BPS)", year: "2020–2024", detail: "Sensus Penduduk 2020: 270,2 juta jiwa; proyeksi pertengahan tahun 2024: 281,6 juta jiwa." },
    { topic: "Produk Domestik Bruto dan pertumbuhan", publisher: "Badan Pusat Statistik (BPS)", year: "2015–2024", detail: "PDB harga berlaku 2024 Rp22.139 triliun; pertumbuhan 2024 sebesar 5,03%." },
    { topic: "Indeks Harga Konsumen dan inflasi", publisher: "Badan Pusat Statistik (BPS)", year: "2015–2024", detail: "Inflasi tahunan 2024 sebesar 1,57%; inflasi bulanan 2024 (yoy) dari 2,57% pada Januari ke 1,57% pada Desember." },
    { topic: "Kemiskinan", publisher: "Badan Pusat Statistik (BPS)", year: "2020–2024", detail: "Tingkat kemiskinan Maret 2024 sebesar 9,03%; September 2024 sebesar 8,57%." },
    { topic: "Ketenagakerjaan (Sakernas)", publisher: "Badan Pusat Statistik (BPS)", year: "Agustus 2024", detail: "Angkatan kerja 152,1 juta; bekerja 144,6 juta; TPT 4,91%; pekerja informal 59,2%." },
    { topic: "Angka harapan hidup", publisher: "Badan Pusat Statistik (BPS)", year: "2024", detail: "73,9 tahun; 2020: 71,9 tahun." },
    { topic: "Perdagangan luar negeri", publisher: "Badan Pusat Statistik (BPS)", year: "2020–2024", detail: "Ekspor 2024 US$264,7 miliar; impor US$233,7 miliar; surplus US$31,0 miliar." },
    { topic: "Produksi batu bara", publisher: "Kementerian ESDM", year: "2024", detail: "836 juta ton." },
    { topic: "Produksi minyak sawit mentah", publisher: "GAPKI", year: "2024", detail: "46,8 juta ton CPO." },
    { topic: "Produksi nikel", publisher: "USGS Mineral Commodity Summaries", year: "2024", detail: "2,2 juta ton kandungan logam, produksi tambang terbesar di dunia." },
    { topic: "Sasaran inflasi", publisher: "Bank Indonesia", year: "2024", detail: "2,5% dengan rentang ±1%." },
    { topic: "Pendapatan nasional bruto per kapita (Atlas)", publisher: "Bank Dunia", year: "2024", detail: "US$4.940." }
  ],

  methodology: [
    "Semua angka di situs ini berasal dari publikasi resmi lembaga yang tercantum di samping tiap angka. Tidak ada angka perkiraan dari redaksi.",
    "Angka yang dibulatkan ditandai dengan kata “sekitar”. Persentase provinsi dibulatkan ke satu desimal.",
    "Kepadatan penduduk provinsi dihitung dari penduduk pertengahan tahun 2024 dibagi luas wilayah provinsi.",
    "PDB per kapita dihitung dari PDB harga berlaku dibagi penduduk pertengahan tahun.",
    "Tahun yang ditampilkan pada pemilih tahun adalah tahun data, bukan tahun publikasi. Angka 2024 adalah angka terakhir yang diterbitkan saat situs ini dibuat.",
    "Situs ini statis dan tidak mengambil data dari mana pun: seluruh angka tersimpan di berkas data.js."
  ]
};
