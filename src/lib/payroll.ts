/** Yearly PAYE bands from the Nigeria Tax Act 2025: [upper limit, rate]. */
const BANDS: [number, number][] = [
  [800_000, 0],
  [3_000_000, 0.15],
  [12_000_000, 0.18],
  [25_000_000, 0.21],
  [50_000_000, 0.23],
  [Infinity, 0.25],
];

/** CentaHR's standard salary structure, as shares of gross pay. */
const BASIC = 0.5;
const PENSIONABLE = 0.85; // basic 50%, housing 25%, transport 10%
const PENSION_RATE = 0.08;
const NHF_RATE = 0.025;

export function yearlyPaye(taxable: number) {
  let tax = 0;
  let floor = 0;
  for (const [ceiling, rate] of BANDS) {
    if (taxable <= floor) break;
    tax += (Math.min(taxable, ceiling) - floor) * rate;
    floor = ceiling;
  }
  return tax;
}

/** One month's payslip for a gross salary, with no rent relief. */
export function payslip(gross: number) {
  const pension = gross * PENSIONABLE * PENSION_RATE;
  const nhf = gross * BASIC * NHF_RATE;
  const paye = yearlyPaye(Math.max(0, (gross - pension - nhf) * 12)) / 12;
  return { gross, paye, pension, nhf, net: gross - paye - pension - nhf };
}
