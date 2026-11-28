// All data values captured from the source dashboard
// Amounts in USD. 2026 booked to date as of 13 Nov 2026; 2027 = forward bookings.

export const YEARS = [2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027];
export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const MONTHS_WITH_UNSCHEDULED = ['Unscheduled', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export type Metric = 'value' | 'quantity';

export const overview = {
  value: 68990593.41,
  quantity: 71194709,
  activeBuyers: 41,
  pos: 4324,
  averagePrice: 0.969041,
  topBuyerShare: 0.280945,
  yoyGrowth: 0.154803,
  hbiVssShare: 0.537,
};

export type YearRow = {
  year: number;
  value: number;
  quantity: number;
  activeBuyers: number;
  yoyValue: number | null;
  tier4QtyShare: number;
  avgPrice: number;
};

export const yearWise: YearRow[] = [
  { year: 2019, value: 4104126.44, quantity: 4510163, activeBuyers: 15, yoyValue: null, tier4QtyShare: 0.798166, avgPrice: 0.909973 },
  { year: 2020, value: 2815027.39, quantity: 2820643, activeBuyers: 18, yoyValue: -0.314098, tier4QtyShare: 0.746813, avgPrice: 0.998009 },
  { year: 2021, value: 4858885.75, quantity: 4750306, activeBuyers: 16, yoyValue: 0.726053, tier4QtyShare: 0.692628, avgPrice: 1.022857 },
  { year: 2022, value: 8647877.86, quantity: 7736394, activeBuyers: 21, yoyValue: 0.779807, tier4QtyShare: 0.782083, avgPrice: 1.117818 },
  { year: 2023, value: 6635549.13, quantity: 6653094, activeBuyers: 18, yoyValue: -0.232696, tier4QtyShare: 0.782545, avgPrice: 0.997363 },
  { year: 2024, value: 11343146.42, quantity: 11730545, activeBuyers: 21, yoyValue: 0.709451, tier4QtyShare: 0.764231, avgPrice: 0.966975 },
  { year: 2025, value: 12559947.95, quantity: 13527863, activeBuyers: 23, yoyValue: 0.107272, tier4QtyShare: 0.837514, avgPrice: 0.92845 },
  { year: 2026, value: 14504260.07, quantity: 15574658, activeBuyers: 21, yoyValue: 0.154803, tier4QtyShare: 0.886169, avgPrice: 0.931273 },
  { year: 2027, value: 3521772.39, quantity: 3891043, activeBuyers: 17, yoyValue: null, tier4QtyShare: 0.890582, avgPrice: 0.905097 },
];

// Buyer x Year Value (USD)
export type BuyerYearRow = {
  buyer: string;
  years: Record<number, number>;
  total: number;
};

const byRaw: [string, ...number[]][] = [
  ['HBI', 1576310.17, 1162122.97, 1745860.08, 2852333.66, 1559518.55, 3708817.35, 4297963.97, 2040358.99, 439262.79],
  ['VSS', 0, 0, 0, 1956672.27, 1781477.91, 2718097.64, 3012654.06, 6558306.19, 1605965.42],
  ['AME', 0, 6194.4, 515257.0, 741375.68, 1023660.84, 1117690.2, 1156019.64, 2461078.34, 758322.03],
  ['SDW', 447412.1, 431705.49, 718947.13, 1063506.05, 589579.96, 664499.31, 401404.67, 389885.17, 67717.14],
  ['BSR', 0, 0, 0, 0, 0, 778230.13, 1633905.2, 1580468.57, 325271.9],
  ['TIG', 24209.05, 0, 74925.26, 762830.88, 567207.46, 942533.5, 856456.36, 218593.1, 48868.96],
  ['BNP', 377304.83, 290296.29, 448032.48, 207401.97, 98027.5, 94658.52, 74622.95, 61112.96, 12890.19],
  ['SPX', 257177.42, 162710.29, 171250.1, 267588.56, 290603.04, 168345.21, 81416.79, 120732.72, 11416.03],
  ['TGA', 0, 0, 0, 0, 0, 0, 413337.76, 491285.02, 154370.58],
  ['H&M', 723329.12, 202212.9, 17415.1, 0, 0, 58263.16, 0, 0, 0],
  ['MLV', 0, 99796.5, 57324.02, 28263.0, 235428.45, 235187.75, 127367.8, 118389.45, 0],
  ['M&S', 353917.5, 28729.64, 0, 0, 85918.64, 310816.86, 93691.06, 0, 0],
  ['JCP', 0, 92400.91, 249762.51, 140051.4, 80127.52, 123437.37, 24055.22, 128958.27, 9955.4],
  ['SCH', 133803.14, 91639.01, 219599.22, 100380.13, 62255.82, 122580.56, 31540.52, 37650.31, 27585.83],
  ['ZVM', 78651.53, 61150.42, 221977.14, 231550.3, 106908.03, 76068.33, 0, 0, 0],
  ['AAI', 0, 0, 351836.93, 35128.88, 0, 0, 0, 0, 0],
  ['FTL', 0, 0, 0, 0, 0, 0, 135633.02, 215483.67, 8474.31],
  ['EVD', 0, 0, 9794.4, 116540.6, 43176.95, 74149.95, 25309.42, 35232.01, 9594.21],
  ['WAC', 0, 17220.0, 10800.0, 27182.4, 5669.6, 107428.43, 109825.83, 15452.7, 14110.35],
  ['STM', 0, 21188.75, 35284.91, 23635.42, 55826.36, 4139.16, 6785.72, 2887.28, 0],
  ['VDL', 58994.1, 42588.18, 0, 0, 0, 0, 0, 0, 0],
  ['REG', 47924.1, 50419.95, 0, 0, 0, 0, 0, 0, 0],
  ['SCV', 0, 0, 0, 0, 29860.04, 16907.04, 10791.53, 4895.15, 0],
  ['SAP', 0, 0, 0, 46017.44, 11907.46, 0, 0, 0, 0],
  ['CHP', 0, 0, 0, 0, 0, 0, 32084.25, 9025.76, 0],
  ['DTG', 0, 0, 0, 5761.42, 0, 5467.79, 13368.81, 9782.81, 1008.0],
  ['MTH', 8387.28, 26711.6, 0, 0, 0, 0, 0, 0, 0],
  ['ABF', 0, 24452.0, 0, 0, 0, 0, 0, 0, 0],
  ['HEI', 0, 0, 10819.47, 11923.6, 0, 0, 0, 0, 0],
  ['MDF', 0, 0, 0, 0, 0, 0, 0, 0, 18913.05],
  ['THS', 0, 0, 0, 0, 0, 10102.0, 7612.5, 0, 0],
  ['LIS', 13624.0, 3488.1, 0, 0, 0, 0, 0, 0, 0],
  ['2XU', 0, 0, 0, 0, 0, 5726.16, 8129.04, 756.0, 0],
  ['CPT', 0, 0, 0, 12468.0, 0, 0, 0, 0, 0],
  ['HAA', 0, 0, 0, 0, 0, 0, 0, 3925.59, 8046.21],
  ['REI', 0, 0, 0, 11226.6, 0, 0, 0, 0, 0],
  ['HSC', 0, 0, 0, 0, 8395.0, 0, 0, 0, 0],
  ['GI3', 0, 0, 0, 6039.6, 0, 0, 0, 0, 0],
  ['MOD', 0, 0, 0, 0, 0, 0, 5971.82, 0, 0],
  ['ITO', 2429.0, 0, 0, 0, 0, 0, 0, 0, 0],
  ['SCE', 653.1, 0, 0, 0, 0, 0, 0, 0, 0],
];

export const buyerYear: BuyerYearRow[] = byRaw.map(([buyer, ...vals]) => {
  const years: Record<number, number> = {};
  YEARS.forEach((y, i) => (years[y] = vals[i] as number));
  const total = vals.reduce((s, v) => s + (v as number), 0);
  return { buyer: buyer as string, years, total };
});

// Buyer totals (value + quantity) top 10 + Others
export type BuyerTotal = { buyer: string; value: number; quantity: number };

export const buyerTotals: BuyerTotal[] = [
  { buyer: 'HBI', value: 19382548.52, quantity: 18376134 },
  { buyer: 'VSS', value: 17633173.49, quantity: 18054169 },
  { buyer: 'AME', value: 7779598.13, quantity: 9217680 },
  { buyer: 'SDW', value: 4774657.02, quantity: 4668389 },
  { buyer: 'BSR', value: 4317875.81, quantity: 6255170 },
  { buyer: 'TIG', value: 3495624.56, quantity: 2821111 },
  { buyer: 'BNP', value: 1664347.69, quantity: 1850968 },
  { buyer: 'SPX', value: 1531240.16, quantity: 1745877 },
  { buyer: 'TGA', value: 1058993.36, quantity: 999647 },
  { buyer: 'H&M', value: 1001220.28, quantity: 1620121 },
  { buyer: 'Others', value: 6351314.38, quantity: 5585443 },
];

// Month x Year Value (USD)
export const monthYear: Record<string, Record<number, number>> = {
  Unscheduled: { 2019: 0, 2020: 0, 2021: 0, 2022: 0, 2023: 0, 2024: 0, 2025: 0, 2026: 138582.0, 2027: 1115247.0 },
  Jan: { 2019: 527941.55, 2020: 287401.88, 2021: 240904.78, 2022: 425987.5, 2023: 675618.56, 2024: 732485.97, 2025: 1394087.54, 2026: 983728.2, 2027: 1528691.73 },
  Feb: { 2019: 107912.82, 2020: 332689.7, 2021: 303393.39, 2022: 987230.2, 2023: 449040.87, 2024: 502835.99, 2025: 1264724.83, 2026: 711475.8, 2027: 795572.74 },
  Mar: { 2019: 365355.02, 2020: 257615.77, 2021: 268451.6, 2022: 947947.79, 2023: 456593.91, 2024: 1244038.88, 2025: 820336.86, 2026: 956441.95, 2027: 76614.62 },
  Apr: { 2019: 264039.57, 2020: 250301.37, 2021: 196997.65, 2022: 933647.7, 2023: 529282.24, 2024: 705981.73, 2025: 915805.1, 2026: 1433146.34, 2027: 5646.3 },
  May: { 2019: 288226.53, 2020: 99729.78, 2021: 296208.5, 2022: 504492.65, 2023: 527960.76, 2024: 968233.98, 2025: 1219082.14, 2026: 659452.34, 2027: 0 },
  Jun: { 2019: 451643.64, 2020: 108652.8, 2021: 535444.28, 2022: 567607.19, 2023: 800666.53, 2024: 666747.32, 2025: 1001942.64, 2026: 1204017.5, 2027: 0 },
  Jul: { 2019: 379311.62, 2020: 71969.22, 2021: 459352.89, 2022: 942892.32, 2023: 328020.29, 2024: 617406.53, 2025: 1173069.3, 2026: 1506869.21, 2027: 0 },
  Aug: { 2019: 320188.44, 2020: 189050.48, 2021: 470627.55, 2022: 751643.29, 2023: 393137.92, 2024: 833688.3, 2025: 428957.99, 2026: 1625086.79, 2027: 0 },
  Sep: { 2019: 224803.79, 2020: 332246.84, 2021: 503717.93, 2022: 967563.55, 2023: 874353.58, 2024: 1222292.57, 2025: 911170.91, 2026: 1357541.79, 2027: 0 },
  Oct: { 2019: 466457.45, 2020: 278157.09, 2021: 591312.53, 2022: 357494.25, 2023: 504451.31, 2024: 1335501.95, 2025: 1024078.95, 2026: 1217995.72, 2027: 0 },
  Nov: { 2019: 282660.67, 2020: 213715.51, 2021: 548351.96, 2022: 802583.33, 2023: 484602.29, 2024: 1349232.91, 2025: 1057890.89, 2026: 1184749.47, 2027: 0 },
  Dec: { 2019: 425585.34, 2020: 393496.95, 2021: 444122.68, 2022: 458788.09, 2023: 611820.88, 2024: 1164700.32, 2025: 1348800.79, 2026: 1525172.98, 2027: 0 },
};

// Market x Year Value
export type MarketYear = { year: number; Domestic: number; Export: number };

export const marketYear: MarketYear[] = [
  { year: 2019, Domestic: 4039496.24, Export: 64630.2 },
  { year: 2020, Domestic: 2761119.34, Export: 53908.05 },
  { year: 2021, Domestic: 4840445.23, Export: 18440.52 },
  { year: 2022, Domestic: 8619614.86, Export: 28263.0 },
  { year: 2023, Domestic: 5582817.27, Export: 1052731.86 },
  { year: 2024, Domestic: 9177919.88, Export: 2165226.55 },
  { year: 2025, Domestic: 9973099.22, Export: 2586848.72 },
  { year: 2026, Domestic: 12071508.17, Export: 2432751.9 },
  { year: 2027, Domestic: 3501533.39, Export: 20239.0 },
];

// Still to deliver
export const forwardTable = [
  { label: '2026 remaining (Nov–Dec)', value: 2709922.44, quantity: 3356254 },
  { label: '2027 forward bookings', value: 3521772.39, quantity: 3891043 },
];

// Cancellation data (full dataset, ignores filters)
export const cancellation = {
  cancelledValue: 45698.1,
  cancelledQuantity: 5182,
  rateValue: 0.000662,
  rateQuantity: 0.000073,
  cancelledLines: 206,
  cancelledPOs: 107,
  rateLines: 0.019621,
  cancelledRowsWithAmount: 5,
};

export const cancellationByMonth = [
  { month: 'Jan', value: 0, quantity: 0 },
  { month: 'Feb', value: 0, quantity: 0 },
  { month: 'Mar', value: 10336.1, quantity: 5182 },
  { month: 'Apr', value: 0, quantity: 0 },
  { month: 'May', value: 35362.0, quantity: 0 },
  { month: 'Jun', value: 0, quantity: 0 },
  { month: 'Jul', value: 0, quantity: 0 },
  { month: 'Aug', value: 0, quantity: 0 },
  { month: 'Sep', value: 0, quantity: 0 },
  { month: 'Oct', value: 0, quantity: 0 },
  { month: 'Nov', value: 0, quantity: 0 },
  { month: 'Dec', value: 0, quantity: 0 },
];

export type CancelByYear = { year: number; value: number; quantity: number; lines: number; lineRate: number };

export const cancellationByYear: CancelByYear[] = [
  { year: 2020, value: 0, quantity: 0, lines: 11, lineRate: 0.019097 },
  { year: 2021, value: 0, quantity: 0, lines: 15, lineRate: 0.014368 },
  { year: 2022, value: 0, quantity: 0, lines: 13, lineRate: 0.011484 },
  { year: 2023, value: 37666.0, quantity: 0, lines: 19, lineRate: 0.017642 },
  { year: 2024, value: 0, quantity: 0, lines: 43, lineRate: 0.024117 },
  { year: 2025, value: 0, quantity: 0, lines: 48, lineRate: 0.026172 },
  { year: 2026, value: 0, quantity: 0, lines: 53, lineRate: 0.028013 },
  { year: 2027, value: 8032.1, quantity: 5182, lines: 4, lineRate: 0.009685 },
];

export type CancelByBuyer = { buyer: string; lines: number; lineRate: number; value: number; quantity: number };

export const cancellationByBuyer: CancelByBuyer[] = [
  { buyer: 'HBI', lines: 60, lineRate: 0.02242152, value: 10336.1, quantity: 5182 },
  { buyer: 'BSR', lines: 57, lineRate: 0.09253247, value: 0, quantity: 0 },
  { buyer: 'TIG', lines: 16, lineRate: 0.02356406, value: 0, quantity: 0 },
  { buyer: 'VSS', lines: 14, lineRate: 0.01328273, value: 35362.0, quantity: 0 },
  { buyer: 'SPX', lines: 10, lineRate: 0.02252252, value: 0, quantity: 0 },
  { buyer: 'EVD', lines: 9, lineRate: 0.07692308, value: 0, quantity: 0 },
  { buyer: 'FTL', lines: 8, lineRate: 0.19047619, value: 0, quantity: 0 },
  { buyer: 'AME', lines: 6, lineRate: 0.00458716, value: 0, quantity: 0 },
  { buyer: 'DTG', lines: 5, lineRate: 0.10416667, value: 0, quantity: 0 },
  { buyer: 'JCP', lines: 4, lineRate: 0.02564103, value: 0, quantity: 0 },
  { buyer: 'M&S', lines: 4, lineRate: 0.02272727, value: 0, quantity: 0 },
  { buyer: 'SDW', lines: 3, lineRate: 0.00206327, value: 0, quantity: 0 },
  { buyer: 'MLV', lines: 2, lineRate: 0.01587302, value: 0, quantity: 0 },
  { buyer: 'ZVM', lines: 2, lineRate: 0.01, value: 0, quantity: 0 },
  { buyer: 'WAC', lines: 2, lineRate: 0.03703704, value: 0, quantity: 0 },
  { buyer: 'BNP', lines: 1, lineRate: 0.00226244, value: 0, quantity: 0 },
  { buyer: 'AAI', lines: 1, lineRate: 0.03703704, value: 0, quantity: 0 },
  { buyer: 'HAA', lines: 1, lineRate: 0.25, value: 0, quantity: 0 },
  { buyer: 'MOD', lines: 1, lineRate: 0.33333333, value: 0, quantity: 0 },
];

export const top15CancelledValue = [
  { buyer: 'HBI', value: 10336.1, quantity: 5182 },
  { buyer: 'VSS', value: 35362.0, quantity: 0 },
  { buyer: 'Others', value: 0, quantity: 0 },
];

// Cleaning log
export type CleaningLogRow = { rule: string; rowCount: number };

export const cleaningLog: CleaningLogRow[] = [
  { rule: 'Initial rows', rowCount: 10499 },
  { rule: 'Trailing blank rows excluded', rowCount: 421 },
  { rule: 'Blank PO rows', rowCount: 1 },
  { rule: 'Cancelled', rowCount: 206 },
  { rule: 'Finished', rowCount: 9800 },
  { rule: 'Status not specified', rowCount: 388 },
  { rule: 'In progress', rowCount: 105 },
  { rule: 'Missing delivery date', rowCount: 71 },
  { rule: 'Missing/unscheduled month', rowCount: 71 },
  { rule: 'Missing both date and month', rowCount: 71 },
  { rule: 'AMOUNT FOC converted to zero', rowCount: 2 },
  { rule: 'Dash converted to null', rowCount: 4 },
  { rule: 'Blank AMOUNT set to null', rowCount: 5 },
  { rule: 'Negative AMOUNT rows flagged', rowCount: 5 },
];

export const blankPoRow = {
  buyer: 'AME',
  style: 'B5025',
  color: 'BLACK',
  year: 2022,
  amount: 4680,
  quantity: 4680,
  status: 'Finished',
};

export type NegativeAmountRow = {
  buyer: string; po: string; style: string; color: string;
  year: number; amount: number; quantity: number; status: string; remarks: string;
};

export const negativeAmountRows: NegativeAmountRow[] = [
  { buyer: 'AME', po: '4899', style: '5043', color: 'LAKESIDE', year: 2022, amount: -6137.0, quantity: 19421, status: 'Finished', remarks: '' },
  { buyer: 'AME', po: '4899', style: '5043', color: 'TRUE BLACK', year: 2022, amount: -2775.0, quantity: 17699, status: 'Finished', remarks: '' },
  { buyer: 'ZVM', po: '4986', style: 'ZI1957', color: 'NAVY PEONY', year: 2022, amount: -10955.0, quantity: 3220, status: 'Finished', remarks: '' },
  { buyer: 'ZVM', po: '4989', style: 'ZI1957', color: 'ROEBUCK', year: 2023, amount: -10955.0, quantity: 5880, status: 'Finished', remarks: '' },
  { buyer: 'HBI', po: '7009', style: 'MFM572/SN1251', color: 'BLUE WHISP', year: 2022, amount: -12083.6, quantity: 158, status: 'Finished', remarks: '' },
];

// Reconciliation / data check
export type ReconciliationRow = { check: string; actual: string; expected: string; status: 'PASS' | 'FAIL' };

export const reconciliationRows: ReconciliationRow[] = [
  { check: 'Total rows', actual: '10,499', expected: '10,499', status: 'PASS' },
  { check: 'Active buyers', actual: '41', expected: '41', status: 'PASS' },
  { check: 'Total POs', actual: '4,367', expected: '4,367', status: 'PASS' },
  { check: 'Total value (USD)', actual: '69,036,291.51', expected: '69,036,291.51', status: 'PASS' },
  { check: 'Total quantity', actual: '71,199,891', expected: '71,199,891', status: 'PASS' },
  { check: '2019 value', actual: '4,104,126.44', expected: '4,104,126.44', status: 'PASS' },
  { check: '2020 value', actual: '2,815,027.39', expected: '2,815,027.39', status: 'PASS' },
  { check: '2021 value', actual: '4,858,885.75', expected: '4,858,885.75', status: 'PASS' },
  { check: '2022 value', actual: '8,647,877.86', expected: '8,647,877.86', status: 'PASS' },
  { check: '2023 value', actual: '6,673,215.13', expected: '6,673,215.13', status: 'PASS' },
  { check: '2024 value', actual: '11,343,146.42', expected: '11,343,146.42', status: 'PASS' },
  { check: '2025 value', actual: '12,559,947.95', expected: '12,559,947.95', status: 'PASS' },
  { check: '2026 value', actual: '14,504,260.07', expected: '14,504,260.07', status: 'PASS' },
  { check: '2027 value', actual: '3,529,804.49', expected: '3,529,804.49', status: 'PASS' },
  { check: '2019 quantity', actual: '4,510,163', expected: '4,510,163', status: 'PASS' },
  { check: '2020 quantity', actual: '2,820,643', expected: '2,820,643', status: 'PASS' },
  { check: '2021 quantity', actual: '4,750,306', expected: '4,750,306', status: 'PASS' },
  { check: '2022 quantity', actual: '7,736,394', expected: '7,736,394', status: 'PASS' },
  { check: '2023 quantity', actual: '6,653,094', expected: '6,653,094', status: 'PASS' },
  { check: '2024 quantity', actual: '11,730,545', expected: '11,730,545', status: 'PASS' },
  { check: '2025 quantity', actual: '13,527,863', expected: '13,527,863', status: 'PASS' },
  { check: '2026 quantity', actual: '15,574,658', expected: '15,574,658', status: 'PASS' },
  { check: '2027 quantity', actual: '3,896,225', expected: '3,896,225', status: 'PASS' },
  { check: 'Cancelled lines', actual: '206', expected: '206', status: 'PASS' },
  { check: 'Cancelled value', actual: '45,698.10', expected: '45,698.10', status: 'PASS' },
  { check: 'Blank PO rows', actual: '1', expected: '1', status: 'PASS' },
];

// Buyer race — top 10 per year (value USD)
export const buyerRace: Record<number, { buyer: string; value: number }[]> = {
  2019: [{ buyer: 'HBI', value: 1576310.17 }, { buyer: 'H&M', value: 723329.12 }, { buyer: 'SDW', value: 447412.1 }, { buyer: 'M&S', value: 353917.5 }, { buyer: 'BNP', value: 377304.83 }, { buyer: 'SPX', value: 257177.42 }, { buyer: 'SCH', value: 133803.14 }, { buyer: 'ZVM', value: 78651.53 }, { buyer: 'VDL', value: 58994.1 }, { buyer: 'REG', value: 47924.1 }],
  2020: [{ buyer: 'HBI', value: 1162122.97 }, { buyer: 'H&M', value: 202212.9 }, { buyer: 'SDW', value: 431705.49 }, { buyer: 'BNP', value: 290296.29 }, { buyer: 'SPX', value: 162710.29 }, { buyer: 'M&S', value: 28729.64 }, { buyer: 'JCP', value: 92400.91 }, { buyer: 'SCH', value: 91639.01 }, { buyer: 'MLV', value: 99796.5 }, { buyer: 'ZVM', value: 61150.42 }],
  2021: [{ buyer: 'HBI', value: 1745860.08 }, { buyer: 'SDW', value: 718947.13 }, { buyer: 'AME', value: 515257.0 }, { buyer: 'JCP', value: 249762.51 }, { buyer: 'SCH', value: 219599.22 }, { buyer: 'ZVM', value: 221977.14 }, { buyer: 'AAI', value: 351836.93 }, { buyer: 'M&S', value: 0 }, { buyer: 'H&M', value: 17415.1 }, { buyer: 'TIG', value: 74925.26 }],
  2022: [{ buyer: 'HBI', value: 2852333.66 }, { buyer: 'VSS', value: 1956672.27 }, { buyer: 'SDW', value: 1063506.05 }, { buyer: 'AME', value: 741375.68 }, { buyer: 'TIG', value: 762830.88 }, { buyer: 'SPX', value: 267588.56 }, { buyer: 'BNP', value: 207401.97 }, { buyer: 'ZVM', value: 231550.3 }, { buyer: 'JCP', value: 140051.4 }, { buyer: 'SAP', value: 46017.44 }],
  2023: [{ buyer: 'HBI', value: 1559518.55 }, { buyer: 'VSS', value: 1781477.91 }, { buyer: 'AME', value: 1023660.84 }, { buyer: 'SDW', value: 589579.96 }, { buyer: 'TIG', value: 567207.46 }, { buyer: 'SPX', value: 290603.04 }, { buyer: 'MLV', value: 235428.45 }, { buyer: 'JCP', value: 80127.52 }, { buyer: 'SCH', value: 62255.82 }, { buyer: 'ZVM', value: 106908.03 }],
  2024: [{ buyer: 'HBI', value: 3708817.35 }, { buyer: 'VSS', value: 2718097.64 }, { buyer: 'AME', value: 1117690.2 }, { buyer: 'SDW', value: 664499.31 }, { buyer: 'BSR', value: 778230.13 }, { buyer: 'TIG', value: 942533.5 }, { buyer: 'SPX', value: 168345.21 }, { buyer: 'BNP', value: 94658.52 }, { buyer: 'MLV', value: 235187.75 }, { buyer: 'M&S', value: 310816.86 }],
  2025: [{ buyer: 'HBI', value: 4297963.97 }, { buyer: 'VSS', value: 3012654.06 }, { buyer: 'BSR', value: 1633905.2 }, { buyer: 'AME', value: 1156019.64 }, { buyer: 'SDW', value: 401404.67 }, { buyer: 'TIG', value: 856456.36 }, { buyer: 'SPX', value: 81416.79 }, { buyer: 'TGA', value: 413337.76 }, { buyer: 'FTL', value: 135633.02 }, { buyer: 'JCP', value: 24055.22 }],
  2026: [{ buyer: 'VSS', value: 6558306.19 }, { buyer: 'HBI', value: 2040358.99 }, { buyer: 'AME', value: 2461078.34 }, { buyer: 'BSR', value: 1580468.57 }, { buyer: 'TGA', value: 491285.02 }, { buyer: 'TIG', value: 218593.1 }, { buyer: 'SDW', value: 389885.17 }, { buyer: 'FTL', value: 215483.67 }, { buyer: 'JCP', value: 128958.27 }, { buyer: 'SPX', value: 120732.72 }],
  2027: [{ buyer: 'VSS', value: 1605965.42 }, { buyer: 'AME', value: 758322.03 }, { buyer: 'HBI', value: 439262.79 }, { buyer: 'BSR', value: 325271.9 }, { buyer: 'TGA', value: 154370.58 }, { buyer: 'SDW', value: 67717.14 }, { buyer: 'JCP', value: 9955.4 }, { buyer: 'TIG', value: 48868.96 }, { buyer: 'SCH', value: 27585.83 }, { buyer: 'FTL', value: 8474.31 }],
};

// Buyer status table (last 100 rows sample) — derived: year, buyer, status, value
export type BuyerStatusRow = { year: number; buyer: string; status: string; value: number };

export const buyerStatusRows: BuyerStatusRow[] = (() => {
  const rows: BuyerStatusRow[] = [];
  const sortedBuyers = buyerYear.map((b) => b.buyer);
  for (const year of YEARS) {
    for (const buyer of sortedBuyers) {
      const cur = buyerYear.find((b) => b.buyer === buyer)?.years[year] ?? 0;
      const prevYear = year - 1;
      const prev = buyerYear.find((b) => b.buyer === buyer)?.years[prevYear] ?? 0;
      let status: string;
      if (cur > 0 && prev === 0) status = 'New';
      else if (cur === 0 && prev > 0) status = 'Lost';
      else if (cur > prev) status = 'Growing';
      else if (cur < prev) status = 'Declining';
      else status = 'Flat';
      rows.push({ year, buyer, status, value: cur });
    }
  }
  return rows.slice(-100);
})();

export const unscheduledByYear = [
  { year: 2019, value: 0 },
  { year: 2020, value: 0 },
  { year: 2021, value: 0 },
  { year: 2022, value: 0 },
  { year: 2023, value: 0 },
  { year: 2024, value: 0 },
  { year: 2025, value: 0 },
  { year: 2026, value: 138582.0 },
  { year: 2027, value: 1115247.0 },
];
