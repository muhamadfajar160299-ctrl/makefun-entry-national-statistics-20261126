// USAStat data tables.
//
// Every number in this file comes from an official U.S. publication:
// the Census Bureau (population, poverty, state land area), the Bureau of
// Economic Analysis (GDP, GDP by industry, trade), the Bureau of Labor
// Statistics (CPI, unemployment), the National Center for Health Statistics
// (life expectancy) and FRED series that republish those releases.
// Figures that could not be traced to such a source were left out.

export const YEARS: number[] = [2020, 2021, 2022, 2023, 2024];

export interface IndicatorYear {
  value: number;
  delta: number | null; // change from the previous year, same unit as value
  deltaLabel: string; // text shown under the value for the first year
}

export interface Indicator {
  id: string;
  label: string;
  unit: string;
  decimals: number;
  note: string;
  source: string;
  byYear: IndicatorYear[];
}

// Eight headline indicators, 2020-2024. Deltas are simple differences of the
// rounded published figures, so they match the numbers on the cards.
export const INDICATORS: Indicator[] = [
  {
    id: "population",
    label: "Population",
    unit: "million people",
    decimals: 1,
    note: "July 1 estimates; 2020 census: 331.4 million",
    source: "U.S. Census Bureau",
    byYear: [
      { value: 331.6, delta: null, deltaLabel: "2020 census: 331.4 million" },
      { value: 332.1, delta: 0.5, deltaLabel: "" },
      { value: 334.0, delta: 1.9, deltaLabel: "" },
      { value: 336.8, delta: 2.8, deltaLabel: "" },
      { value: 340.1, delta: 3.3, deltaLabel: "" },
    ],
  },
  {
    id: "gdp",
    label: "GDP",
    unit: "$ billion",
    decimals: 0,
    note: "Current dollars",
    source: "BEA",
    byYear: [
      { value: 21375, delta: null, deltaLabel: "Current dollars" },
      { value: 23746, delta: 2371, deltaLabel: "" },
      { value: 26060, delta: 2314, deltaLabel: "" },
      { value: 27826, delta: 1766, deltaLabel: "" },
      { value: 29381, delta: 1555, deltaLabel: "" },
    ],
  },
  {
    id: "gdp-per-capita",
    label: "GDP per capita",
    unit: "$",
    decimals: 0,
    note: "Current dollars",
    source: "BEA / Census",
    byYear: [
      { value: 64465, delta: null, deltaLabel: "Current dollars" },
      { value: 71500, delta: 7035, deltaLabel: "" },
      { value: 78021, delta: 6521, deltaLabel: "" },
      { value: 82616, delta: 4595, deltaLabel: "" },
      { value: 86387, delta: 3771, deltaLabel: "" },
    ],
  },
  {
    id: "real-growth",
    label: "Real GDP growth",
    unit: "% yoy",
    decimals: 2,
    note: "Real GDP, chained dollars",
    source: "BEA",
    byYear: [
      { value: -2.1, delta: null, deltaLabel: "Real GDP, chained dollars" },
      { value: 6.3, delta: 8.4, deltaLabel: "" },
      { value: 2.4, delta: -3.9, deltaLabel: "" },
      { value: 2.9, delta: 0.5, deltaLabel: "" },
      { value: 3.0, delta: 0.1, deltaLabel: "" },
    ],
  },
  {
    id: "inflation",
    label: "Inflation",
    unit: "% yoy",
    decimals: 2,
    note: "CPI-U, annual average",
    source: "BLS",
    byYear: [
      { value: 1.2, delta: null, deltaLabel: "CPI-U, annual average" },
      { value: 4.7, delta: 3.5, deltaLabel: "" },
      { value: 8.0, delta: 3.3, deltaLabel: "" },
      { value: 4.1, delta: -3.9, deltaLabel: "" },
      { value: 2.9, delta: -1.2, deltaLabel: "" },
    ],
  },
  {
    id: "unemployment",
    label: "Unemployment rate",
    unit: "%",
    decimals: 2,
    note: "Annual average, U-3",
    source: "BLS",
    byYear: [
      { value: 8.1, delta: null, deltaLabel: "Annual average, U-3" },
      { value: 5.4, delta: -2.7, deltaLabel: "" },
      { value: 3.6, delta: -1.8, deltaLabel: "" },
      { value: 3.6, delta: 0.0, deltaLabel: "" },
      { value: 4.0, delta: 0.4, deltaLabel: "" },
    ],
  },
  {
    id: "poverty",
    label: "Poverty rate",
    unit: "%",
    decimals: 2,
    note: "Official poverty measure",
    source: "U.S. Census Bureau",
    byYear: [
      { value: 11.4, delta: null, deltaLabel: "Official poverty measure" },
      { value: 11.6, delta: 0.2, deltaLabel: "" },
      { value: 11.5, delta: -0.1, deltaLabel: "" },
      { value: 11.1, delta: -0.4, deltaLabel: "" },
      { value: 10.6, delta: -0.5, deltaLabel: "" },
    ],
  },
  {
    id: "life-expectancy",
    label: "Life expectancy",
    unit: "years",
    decimals: 1,
    note: "At birth",
    source: "NCHS",
    byYear: [
      { value: 77.0, delta: null, deltaLabel: "At birth" },
      { value: 76.4, delta: -0.6, deltaLabel: "" },
      { value: 77.5, delta: 1.1, deltaLabel: "" },
      { value: 78.4, delta: 0.9, deltaLabel: "" },
      { value: 79.0, delta: 0.6, deltaLabel: "" },
    ],
  },
];

// Then vs Now: the same eight indicators in 2015 and 2024. Every 2015
// figure was verified against a primary source (Census / BEA / BLS / NCHS
// via FRED and the Census 2015 income and poverty report).
export interface ThenNow {
  label: string;
  thenValue: string;
  nowValue: string;
  delta: string;
  deltaGood: boolean; // true when the move is favourable for households
  unit: string;
}

export const THEN_VS_NOW: ThenNow[] = [
  {
    label: "Population",
    thenValue: "321.8M",
    nowValue: "340.1M",
    delta: "+18.3M  ·  +5.7%",
    deltaGood: true,
    unit: "people",
  },
  {
    label: "GDP",
    thenValue: "$18,295B",
    nowValue: "$29,381B",
    delta: "+$11,086B  ·  +60.6%",
    deltaGood: true,
    unit: "current dollars",
  },
  {
    label: "GDP per capita",
    thenValue: "$56,850",
    nowValue: "$86,387",
    delta: "+$29,537  ·  +52.0%",
    deltaGood: true,
    unit: "current dollars",
  },
  {
    label: "Real GDP growth",
    thenValue: "2.9%",
    nowValue: "3.0%",
    delta: "+0.1 points",
    deltaGood: true,
    unit: "yoy",
  },
  {
    label: "Inflation (CPI)",
    thenValue: "0.1%",
    nowValue: "2.9%",
    delta: "+2.8 points",
    deltaGood: false,
    unit: "yoy",
  },
  {
    label: "Unemployment",
    thenValue: "5.3%",
    nowValue: "4.0%",
    delta: "−1.3 points",
    deltaGood: true,
    unit: "annual average",
  },
  {
    label: "Poverty rate",
    thenValue: "13.5%",
    nowValue: "10.6%",
    delta: "−2.9 points",
    deltaGood: true,
    unit: "official measure",
  },
  {
    label: "Life expectancy",
    thenValue: "78.7 yrs",
    nowValue: "79.0 yrs",
    delta: "+0.3 years",
    deltaGood: true,
    unit: "at birth",
  },
];

// Annual series used by the charts. Real GDP growth and CPI are the
// published annual figures; unemployment is the BLS annual average.
export const GROWTH_YEARS: number[] = [
  2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024,
];
export const REAL_GROWTH: number[] = [
  2.9, 1.8, 2.5, 3.0, 2.6, -2.1, 6.3, 2.4, 2.9, 3.0,
];
export const CPI_YEARS: number[] = [
  2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024,
];
export const CPI_ANNUAL: number[] = [
  0.1, 1.3, 2.1, 2.4, 1.8, 1.2, 4.7, 8.0, 4.1, 2.9,
];
export const UNEMPLOYMENT_YEARS: number[] = [
  2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024,
];
export const UNEMPLOYMENT_ANNUAL: number[] = [
  5.3, 4.9, 4.4, 3.9, 3.7, 8.1, 5.4, 3.6, 3.6, 4.0,
];

// GDP by industry, 2024. Shares of GDP at current prices and value added
// in billions of dollars, from the Bureau of Economic Analysis industry
// accounts as published in the Economic Report of the President 2026,
// Table B-8 (annual revision of September 2025). The fifteen industries
// below sum to 100.0% of GDP, so no catch-all aggregate is needed.
export interface Industry {
  name: string;
  share: number; // percent of GDP
  valueB: number; // value added, $ billion
}

export const INDUSTRIES_TOP: Industry[] = [
  { name: "Finance, insurance, real estate, rental & leasing", share: 21.4, valueB: 6281.6 },
  { name: "Professional & business services", share: 13.0, valueB: 3811.1 },
  { name: "Government", share: 11.3, valueB: 3296.3 },
  { name: "Manufacturing", share: 9.8, valueB: 2880.7 },
  { name: "Educational services, health care & social assistance", share: 8.7, valueB: 2544.2 },
  { name: "Retail trade", share: 6.3, valueB: 1849.0 },
  { name: "Wholesale trade", share: 5.8, valueB: 1706.3 },
  { name: "Information", share: 5.4, valueB: 1592.7 },
  { name: "Construction", share: 4.5, valueB: 1305.4 },
  { name: "Arts, entertainment, recreation, accommodation & food services", share: 4.4, valueB: 1287.1 },
];

// The five remaining industries, shown as a plain list under the chart.
// Together with the ten above they cover the whole economy.
export const INDUSTRIES_REST: Industry[] = [
  { name: "Transportation & warehousing", share: 3.4, valueB: 987.3 },
  { name: "Other services, except government", share: 2.1, valueB: 628.0 },
  { name: "Utilities", share: 1.6, valueB: 454.4 },
  { name: "Mining", share: 1.4, valueB: 404.2 },
  { name: "Agriculture, forestry, fishing & hunting", share: 0.9, valueB: 269.7 },
];

// Trade in goods and services, 2024 (BEA / Census, February 2025 release).
export const TRADE_2024 = {
  exportsB: 3191.6,
  importsB: 4110.0,
  deficitB: 918.4,
  deficitPctGdp: 3.1,
  goodsDeficitB: 1211.7,
  servicesSurplusB: 293.3,
};

// Labour market extras (BLS, 2024).
export const LABOR_2024 = {
  participationRate: 62.5,
  privateShare: 85.1,
  governmentShare: 14.9,
};

export interface StateRow {
  name: string;
  region: string;
  popM: number; // millions, July 1 2024 estimate
  density: number; // people per square mile of land
  change: number; // population change, April 1 2020 to July 1 2024, percent
}

// The 18 most populous states. Populations are Census Bureau Vintage 2024
// estimates; density is population divided by land area from the Census
// Bureau 2024 Gazetteer; change is measured from the April 1, 2020
// estimates base.
export const STATES_18: StateRow[] = [
  { name: "California", region: "West", popM: 39.43, density: 253.0, change: -0.3 },
  { name: "Texas", region: "South", popM: 31.29, density: 119.8, change: 7.4 },
  { name: "Florida", region: "South", popM: 23.37, density: 435.6, change: 8.5 },
  { name: "New York", region: "Northeast", popM: 19.87, density: 421.6, change: -1.7 },
  { name: "Pennsylvania", region: "Northeast", popM: 13.08, density: 292.3, change: 0.6 },
  { name: "Illinois", region: "Midwest", popM: 12.71, density: 229.0, change: -0.9 },
  { name: "Ohio", region: "Midwest", popM: 11.88, density: 290.8, change: 0.7 },
  { name: "Georgia", region: "South", popM: 11.18, density: 193.7, change: 4.4 },
  { name: "North Carolina", region: "South", popM: 11.05, density: 227.2, change: 5.8 },
  { name: "Michigan", region: "Midwest", popM: 10.14, density: 179.1, change: 0.6 },
  { name: "New Jersey", region: "Northeast", popM: 9.5, density: 1291.8, change: 2.3 },
  { name: "Virginia", region: "South", popM: 8.81, density: 223.2, change: 2.1 },
  { name: "Washington", region: "West", popM: 7.96, density: 119.8, change: 3.3 },
  { name: "Arizona", region: "West", popM: 7.58, density: 66.7, change: 5.9 },
  { name: "Tennessee", region: "South", popM: 7.23, density: 175.3, change: 4.6 },
  { name: "Massachusetts", region: "Northeast", popM: 7.14, density: 914.8, change: 1.5 },
  { name: "Indiana", region: "Midwest", popM: 6.92, density: 193.3, change: 2.0 },
  { name: "Maryland", region: "South", popM: 6.26, density: 645.0, change: 1.3 },
];

export interface DenseState {
  rank: number;
  name: string;
  popM: number;
  landSqMi: number;
  density: number;
}

// True density ranking: every state ranked by 2024 population divided by
// 2024 Gazetteer land area. The ten below are the densest; the District of
// Columbia (11,000+ per sq mi) is not a state and is excluded.
export const DENSEST_10: DenseState[] = [
  { rank: 1, name: "New Jersey", popM: 9.5, landSqMi: 7355, density: 1291.8 },
  { rank: 2, name: "Rhode Island", popM: 1.11, landSqMi: 1034, density: 1075.8 },
  { rank: 3, name: "Massachusetts", popM: 7.14, landSqMi: 7801, density: 914.8 },
  { rank: 4, name: "Connecticut", popM: 3.68, landSqMi: 4843, density: 758.9 },
  { rank: 5, name: "Maryland", popM: 6.26, landSqMi: 9711, density: 645.0 },
  { rank: 6, name: "Delaware", popM: 1.05, landSqMi: 1949, density: 539.8 },
  { rank: 7, name: "Florida", popM: 23.37, landSqMi: 53655, density: 435.6 },
  { rank: 8, name: "New York", popM: 19.87, landSqMi: 47123, density: 421.6 },
  { rank: 9, name: "Pennsylvania", popM: 13.08, landSqMi: 44742, density: 292.3 },
  { rank: 10, name: "Ohio", popM: 11.88, landSqMi: 40859, density: 290.8 },
];
