export const LIMITS = { amount: [1000, 100000000], rate: [0, 50], months: 360 };

export function calculateLoan(principal, annualRate, months) {
  const r = annualRate / 1200;
  // expm1/log1p stay accurate for very small rates
  const emi = r === 0 ? principal / months : (principal * r) / -Math.expm1(-months * Math.log1p(r));
  const total = emi * months;
  return { emi, total, interest: Math.max(0, total - principal), months, principal };
}

export const toMonths = (value, unit) => Math.round(unit === "years" ? value * 12 : value);

export function validate({ amount, rate, tenure, unit }) {
  const errors = {};
  const check = (key, text, label) => {
    const n = Number(text);
    if (text.trim() === "") errors[key] = `Enter the ${label}.`;
    else if (!Number.isFinite(n)) errors[key] = `Enter a number for the ${label}.`;
    else if (n < 0) errors[key] = `The ${label} cannot be negative.`;
    else return n;
    return null;
  };
  const a = check("amount", amount, "loan amount");
  if (a !== null && a < LIMITS.amount[0]) errors.amount = "Minimum loan amount is ₹1,000.";
  if (a > LIMITS.amount[1]) errors.amount = "Maximum loan amount is ₹10 crore.";
  const i = check("rate", rate, "interest rate");
  if (i > LIMITS.rate[1]) errors.rate = "Interest rate cannot exceed 50%.";
  const t = check("tenure", tenure, "tenure");
  if (t !== null) {
    const raw = unit === "years" ? t * 12 : t;
    if (t === 0) errors.tenure = "Tenure must be greater than zero.";
    else if (raw > LIMITS.months) errors.tenure = "Maximum tenure is 30 years (360 months).";
    else if (unit === "months" && !Number.isInteger(t)) errors.tenure = "Months must be a whole number.";
    else if (toMonths(t, unit) < 1) errors.tenure = "Tenure must be at least 1 month.";
  }
  return errors;
}

export const money = (v) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2, minimumFractionDigits: 0 }).format(v);

// Logarithmic slider: small loans get as much travel as large ones
const span = Math.log(LIMITS.amount[1] / LIMITS.amount[0]);
export const amountToSlider = (a) => (a > 0 ? Math.min(1000, Math.max(0, (Math.log(a / LIMITS.amount[0]) / span) * 1000)) : 0);
export const sliderToAmount = (p) => {
  const v = LIMITS.amount[0] * Math.exp((p / 1000) * span);
  const step = 10 ** Math.max(2, Math.floor(Math.log10(v)) - 1);
  return Math.round(v / step) * step;
};
