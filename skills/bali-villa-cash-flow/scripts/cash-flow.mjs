// Original, pure educational calculation. No telemetry, I/O, prices or defaults.
export function calculate(x) {
  if (!x || typeof x !== "object") throw new TypeError("assumptions required");
  if (!["night", "month"].includes(x.mode)) throw new TypeError("mode must be night or month");
  const numbers = ["premium","setup","closing","contingency","leaseYears","years","available","occupancy","rate","bookingShare","managementShare","fixedCosts","fixedTax","grossTaxShare","debt"];
  for (const key of numbers) {
    if (typeof x[key] !== "number" || !Number.isFinite(x[key]) || x[key] < 0) throw new RangeError(key + " must be a finite nonnegative number; missing is not zero");
  }
  if (x.available > (x.mode === "night" ? 365 : 12)) throw new RangeError("available units exceed annual maximum");
  if (x.years > x.leaseYears) throw new RangeError("years exceed remaining lease term");
  for (const key of ["occupancy","bookingShare","managementShare","grossTaxShare"]) if (x[key] > 1) throw new RangeError(key + " must be between 0 and 1");
  const capital = x.premium+x.setup+x.closing+x.contingency;
  const gross = x.available*x.occupancy*x.rate;
  const fees = gross*(x.bookingShare+x.managementShare);
  const noi = gross-fees-x.fixedCosts;
  const tax = x.fixedTax+gross*x.grossTaxShare;
  const netCash = noi-tax-x.debt;
  const denominator = x.available*x.rate*(1-x.bookingShare-x.managementShare-x.grossTaxShare);
  const breakevenOccupancy = denominator>0 ? (x.fixedCosts+x.fixedTax+x.debt)/denominator : null;
  const simplePayback = netCash>0&&capital>0 ? capital/netCash : null;
  const result = {capital,gross,fees,noi,tax,netCash,
    grossYield:capital>0?gross/capital:null,
    netCashYield:capital>0?netCash/capital:null,
    breakevenOccupancy,
    breakevenAttainable:breakevenOccupancy!==null&&breakevenOccupancy<=1,
    simplePayback,
    paybackWithinLease:simplePayback!==null&&simplePayback<=x.leaseYears,
    cumulativeNetCash:x.years*netCash-capital};
  for (const [key,value] of Object.entries(result)) if (typeof value==="number"&&!Number.isFinite(value)) throw new RangeError("numeric overflow: "+key);
  return Object.freeze(result);
}
