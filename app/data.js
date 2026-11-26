/* USAStat — data.js
 * One job: every figure the site shows, with its source and year.
 * All figures are public figures from the U.S. Census Bureau, the
 * Bureau of Economic Analysis, the Bureau of Labor Statistics, the
 * National Center for Health Statistics, the Energy Information
 * Administration and the U.S. Department of Agriculture. A figure
 * that is rounded is labelled "about". Nothing here is invented:
 * when a value is not known with confidence it is left out of
 * this file entirely.
 */

const USA_DATA = {
  country: "United States",
  siteName: "USAStat",
  tagline: "U.S. National Statistics Portal",
  updatedNote: "Latest figures: 2024, unless noted otherwise",

  /* Headline indicators by year. Sources: U.S. Census Bureau
   * (population, poverty), BEA (GDP, growth), BLS (inflation,
   * unemployment), NCHS (life expectancy). GDP per capita is
   * nominal GDP divided by the July 1 population. */
  years: [2020, 2021, 2022, 2023, 2024],
  indicators: {
    population: {
      label: "Population",
      unit: "million people",
      source: "U.S. Census Bureau",
      values: { 2020: 331.6, 2021: 332.1, 2022: 334.0, 2023: 336.8, 2024: 340.1 },
      format: "oneDecimal",
      note: "July 1 estimates; 2020 census: 331.4 million"
    },
    gdp: {
      label: "GDP",
      unit: "$ billion",
      source: "BEA",
      values: { 2020: 21375, 2021: 23746, 2022: 26060, 2023: 27826, 2024: 29381 },
      format: "thousands",
      note: "Current dollars"
    },
    gdpPerCapita: {
      label: "GDP per capita",
      unit: "$",
      source: "BEA / Census",
      values: { 2020: 64465, 2021: 71502, 2022: 78019, 2023: 82617, 2024: 86387 },
      format: "thousands",
      note: "Current dollars"
    },
    growth: {
      label: "Real GDP growth",
      unit: "% yoy",
      source: "BEA",
      values: { 2020: -2.1, 2021: 6.3, 2022: 2.4, 2023: 2.9, 2024: 3.0 },
      format: "twoDecimal",
      note: "Real GDP, chained dollars"
    },
    inflation: {
      label: "Inflation",
      unit: "% yoy",
      source: "BLS",
      values: { 2020: 1.2, 2021: 4.7, 2022: 8.0, 2023: 4.1, 2024: 2.9 },
      format: "twoDecimal",
      note: "CPI-U, annual average"
    },
    unemployment: {
      label: "Unemployment rate",
      unit: "%",
      source: "BLS",
      values: { 2020: 8.1, 2021: 5.4, 2022: 3.6, 2023: 3.6, 2024: 4.0 },
      format: "twoDecimal",
      note: "Annual average, U-3"
    },
    poverty: {
      label: "Poverty rate",
      unit: "%",
      source: "U.S. Census Bureau",
      values: { 2020: 11.4, 2021: 11.6, 2022: 11.5, 2023: 11.1, 2024: 10.6 },
      format: "twoDecimal",
      note: "Official poverty measure"
    },
    lifeExpectancy: {
      label: "Life expectancy",
      unit: "years",
      source: "NCHS",
      values: { 2024: 79.0 },
      format: "oneDecimal",
      note: "2024; 2020: 77.0 years"
    }
  },

  /* Real GDP growth, percent per year. Source: BEA. */
  growthSeries: [
    { year: 2015, value: 2.9 }, { year: 2016, value: 1.8 },
    { year: 2017, value: 2.5 }, { year: 2018, value: 3.0 },
    { year: 2019, value: 2.6 }, { year: 2020, value: -2.1 },
    { year: 2021, value: 6.3 }, { year: 2022, value: 2.4 },
    { year: 2023, value: 2.9 }, { year: 2024, value: 3.0 }
  ],

  /* Annual-average CPI-U inflation, percent. Source: BLS. */
  inflationAnnual: [
    { year: 2015, value: 0.1 }, { year: 2016, value: 1.3 },
    { year: 2017, value: 2.1 }, { year: 2018, value: 2.4 },
    { year: 2019, value: 1.8 }, { year: 2020, value: 1.2 },
    { year: 2021, value: 4.7 }, { year: 2022, value: 8.0 },
    { year: 2023, value: 4.1 }, { year: 2024, value: 2.9 }
  ],

  /* Monthly CPI inflation 2024, 12-month percent change. Source: BLS. */
  inflationMonthly2024: [
    { month: "Jan", value: 3.1 }, { month: "Feb", value: 3.2 },
    { month: "Mar", value: 3.5 }, { month: "Apr", value: 3.4 },
    { month: "May", value: 3.3 }, { month: "Jun", value: 3.0 },
    { month: "Jul", value: 2.9 }, { month: "Aug", value: 2.5 },
    { month: "Sep", value: 2.4 }, { month: "Oct", value: 2.6 },
    { month: "Nov", value: 2.7 }, { month: "Dec", value: 2.9 }
  ],

  /* Age structure 2024, percent of population. Source: U.S. Census
   * Bureau (Vintage 2024 estimates; median age 39.1). */
  ageStructure: [
    { group: "Under 18", share: 21.5, note: "Children" },
    { group: "18–64", share: 60.5, note: "Working age" },
    { group: "65 and over", share: 18.0, note: "Older adults" }
  ],

  /* Trade in goods and services, billions of U.S. dollars.
   * Source: U.S. Census Bureau and BEA, U.S. International Trade
   * in Goods and Services (FT-900), annual reports. */
  trade: [
    { year: 2020, exports: 2123.8, imports: 2808.5 },
    { year: 2021, exports: 2556.6, imports: 3401.7 },
    { year: 2022, exports: 3009.7, imports: 3957.8 },
    { year: 2023, exports: 3071.8, imports: 3856.7 },
    { year: 2024, exports: 3191.6, imports: 4110.0 }
  ],

  /* Shares of GDP by industry, 2024, percent. Source: BEA value
   * added by industry (FRED VAPGDP series). The four named rows
   * are the largest industries; the last row is the remainder. */
  sectors: [
    { name: "Finance, insurance, real estate", share: 21.9 },
    { name: "Professional & business services", share: 12.9 },
    { name: "Manufacturing", share: 9.8 },
    { name: "Accommodation & food services", share: 3.2 },
    { name: "All other industries", share: 52.2 }
  ],

  /* Leading commodities 2024. Source noted per row. */
  commodities: [
    { name: "Crude oil", figure: "13.2", unit: "million barrels per day", source: "EIA, 2024", note: "Production, record high" },
    { name: "Coal", figure: "512", unit: "million short tons", source: "EIA, 2024", note: "Production, lowest since 1964" },
    { name: "Corn", figure: "14.9", unit: "billion bushels", source: "USDA, 2024", note: "Production" },
    { name: "Soybeans", figure: "4.37", unit: "billion bushels", source: "USDA, 2024", note: "Production" }
  ],

  /* Employment, December 2024. Source: BLS (Employment
   * Situation, January 2025 release). Payroll jobs: total
   * nonfarm 158.3 million; private 134.8 million (85.1%),
   * government 23.5 million (14.9%). */
  labour: {
    labourForce: { value: 168.5, unit: "million people", source: "BLS, December 2024" },
    employed: { value: 161.7, unit: "million people", source: "BLS, December 2024" },
    unemployed: { value: 6.9, unit: "million people", source: "BLS, December 2024" },
    privateShare: { value: 85.1, unit: "% of payroll jobs", source: "BLS, December 2024", note: "Private-sector jobs" },
    governmentShare: { value: 14.9, unit: "% of payroll jobs", source: "BLS, December 2024", note: "Government jobs" },
    participationRate: { value: 62.5, unit: "%", source: "BLS, December 2024", note: "Labor force participation rate" },
    byBroadSector: [
      { name: "Goods-producing", share: 13.6 },
      { name: "Private services", share: 71.5 },
      { name: "Government", share: 14.9 }
    ]
  },

  /* Unemployment rate, annual average, percent. Source: BLS. */
  unemploymentSeries: [
    { year: 2020, value: 8.1 }, { year: 2021, value: 5.4 },
    { year: 2022, value: 3.6 }, { year: 2023, value: 3.6 },
    { year: 2024, value: 4.0 }
  ],

  /* States: population July 1, 2024 (millions, U.S. Census Bureau
   * Vintage 2024 estimates), population change from the April 1,
   * 2020 census (percent), density (people per square mile of land
   * area, Census Bureau 2024 Gazetteer file). No state poverty
   * column: no verified state-level series was available. */
  provinces: [
    { name: "California", region: "West", population: 39.4, growth: -0.3, density: 253 },
    { name: "Texas", region: "South", population: 31.3, growth: 7.4, density: 120 },
    { name: "Florida", region: "South", population: 23.4, growth: 8.5, density: 436 },
    { name: "New York", region: "Northeast", population: 19.9, growth: -1.7, density: 422 },
    { name: "Pennsylvania", region: "Northeast", population: 13.1, growth: 0.6, density: 292 },
    { name: "Illinois", region: "Midwest", population: 12.7, growth: -0.8, density: 229 },
    { name: "Ohio", region: "Midwest", population: 11.9, growth: 0.7, density: 291 },
    { name: "Georgia", region: "South", population: 11.2, growth: 4.4, density: 194 },
    { name: "North Carolina", region: "South", population: 11.0, growth: 5.8, density: 227 },
    { name: "Michigan", region: "Midwest", population: 10.1, growth: 0.6, density: 179 },
    { name: "New Jersey", region: "Northeast", population: 9.5, growth: 2.3, density: 1292 },
    { name: "Virginia", region: "South", population: 8.8, growth: 2.1, density: 223 },
    { name: "Washington", region: "West", population: 8.0, growth: 3.3, density: 120 },
    { name: "Arizona", region: "West", population: 7.6, growth: 6.0, density: 67 },
    { name: "Tennessee", region: "South", population: 7.2, growth: 4.6, density: 175 },
    { name: "Massachusetts", region: "Northeast", population: 7.1, growth: 1.5, density: 915 },
    { name: "Indiana", region: "Midwest", population: 6.9, growth: 2.0, density: 193 },
    { name: "Maryland", region: "South", population: 6.3, growth: 1.4, density: 645 }
  ],

  /* A food price to watch. Source: BLS. */
  foodPrice: {
    item: "Eggs, grade A large",
    price: "$4.15",
    unit: "per dozen",
    period: "December 2024",
    source: "BLS",
    note: "Average retail price"
  },

  /* The Federal Reserve's inflation target: 2% annual PCE
   * inflation. The charts on this site show CPI inflation,
   * which usually runs a little higher than PCE. */
  inflationTarget: { target: 2, source: "Federal Reserve" },

  /* Full source list for the Sources & Methodology page. */
  sourceList: [
    { topic: "Population, decennial census and July 1 estimates", publisher: "U.S. Census Bureau", year: "2020–2024", detail: "July 1, 2024 estimate: 340.1 million; April 1, 2020 census: 331.4 million." },
    { topic: "Gross domestic product and growth", publisher: "Bureau of Economic Analysis (BEA)", year: "2015–2024", detail: "Nominal GDP 2024: $29,381 billion; real GDP growth 2024: 3.0%." },
    { topic: "Consumer prices and inflation", publisher: "Bureau of Labor Statistics (BLS)", year: "2015–2024", detail: "Annual-average CPI-U inflation 2024: 2.9%; monthly 12-month rates from 3.1% in January to 2.9% in December." },
    { topic: "Poverty", publisher: "U.S. Census Bureau", year: "2020–2024", detail: "Official poverty rate 2024: 10.6% (35.9 million people); 2020: 11.4%." },
    { topic: "Employment (Employment Situation)", publisher: "Bureau of Labor Statistics (BLS)", year: "December 2024", detail: "Labor force 168.5 million; employed 161.7 million; unemployment rate 4.0% (annual average); participation rate 62.5%." },
    { topic: "Life expectancy", publisher: "National Center for Health Statistics (NCHS)", year: "2020–2024", detail: "79.0 years in 2024, a record high; 2020: 77.0 years." },
    { topic: "International trade", publisher: "U.S. Census Bureau and BEA (FT-900)", year: "2020–2024", detail: "Exports 2024: $3,191.6 billion; imports: $4,110.0 billion; deficit: $918.4 billion." },
    { topic: "Crude oil production", publisher: "U.S. Energy Information Administration (EIA)", year: "2024", detail: "13.2 million barrels per day, a record." },
    { topic: "Coal production", publisher: "U.S. Energy Information Administration (EIA)", year: "2024", detail: "512 million short tons, the lowest since 1964." },
    { topic: "Corn and soybean production", publisher: "U.S. Department of Agriculture (USDA)", year: "2024", detail: "Corn 14.9 billion bushels; soybeans 4.37 billion bushels." },
    { topic: "Inflation target", publisher: "Federal Reserve", year: "—", detail: "2% annual PCE inflation target; the charts on this site show CPI inflation for comparison." },
    { topic: "State populations and land area", publisher: "U.S. Census Bureau", year: "2024", detail: "Vintage 2024 population estimates and 2024 Gazetteer land areas; density is population divided by land area." },
    { topic: "Age structure", publisher: "U.S. Census Bureau", year: "2024", detail: "Under 18: 21.5%; 18–64: 60.5%; 65 and over: 18.0%; median age 39.1." }
  ],

  methodology: [
    "Every figure on this site comes from an official publication of the agency named beside it. No figure is an editorial estimate.",
    "Rounded figures are labelled “about”. State poverty rates are not shown: no verified state-level series was available, so the comparison uses population change from 2020 to 2024 instead.",
    "State density is the July 1, 2024 population divided by land area from the Census Bureau's 2024 Gazetteer file.",
    "GDP per capita is nominal GDP divided by the July 1 population.",
    "The year shown in the year picker is the data year, not the publication year. 2024 is the latest year published when this site was built.",
    "This site is static and fetches nothing: every figure lives in the data.js file."
  ]
};

/* Short alias so existing page code keeps working unchanged. */
const NUSA_DATA = USA_DATA;
