import { useState } from "react";
import { Landmark, RotateCcw } from "lucide-react";
import Field from "./components/Field";
import Results from "./components/Results";
import { amountToSlider, calculateLoan, sliderToAmount, toMonths, validate } from "./utils/loan";

const DEFAULT = { amount: "500000", rate: "10.5", tenure: "5", unit: "years" };
const PRESETS = [
  { name: "Personal loan", amount: "300000", rate: "14", tenure: "3" },
  { name: "Car loan", amount: "800000", rate: "9.5", tenure: "5" },
  { name: "Home loan", amount: "5000000", rate: "8.5", tenure: "20" },
];

export default function App() {
  const [form, setForm] = useState(DEFAULT);
  const set = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));
  const { amount, rate, tenure, unit } = form;
  const errors = validate(form);
  const valid = Object.keys(errors).length === 0;
  const result = valid ? calculateLoan(+amount, +rate, toMonths(+tenure, unit)) : null;
  const years = unit === "years";

  const switchUnit = (next) => {
    if (next === unit) return;
    const n = Number(tenure);
    const converted = tenure === "" || !Number.isFinite(n) ? tenure
      : String(next === "months" ? Math.round(n * 12) : +(n / 12).toFixed(4));
    setForm((f) => ({ ...f, unit: next, tenure: converted }));
  };

  return (
    <>
      <header>
        <div className="wrap">
          <div className="brand"><Landmark size={22} /> Credit Samadhaan</div>
          <h1>Loan EMI Calculator</h1>
          <p>See what a loan will cost each month, and in total, before you borrow.</p>
        </div>
      </header>
      <main className="wrap">
        <section className="panel">
          <div className="presets" role="group" aria-label="Example loans">
            {PRESETS.map(({ name, ...values }) => (
              <button key={name} type="button" onClick={() => setForm({ ...values, unit: "years" })}
                aria-pressed={years && Object.entries(values).every(([k, v]) => form[k] === v)}>{name}</button>
            ))}
          </div>
          <Field id="amount" label="Loan amount" prefix="₹" group value={amount} onChange={set("amount")}
            error={errors.amount} hint="₹1,000 to ₹10 crore"
            slider={{ min: 0, max: 1000, step: 1, value: amountToSlider(+amount), onChange: (e) => set("amount")(String(sliderToAmount(+e.target.value))) }} />
          <Field id="rate" label="Interest rate (yearly)" suffix={<span>%</span>} value={rate} onChange={set("rate")}
            tip="Yearly rate on a reducing balance: interest is charged only on what you still owe."
            error={errors.rate} hint="0% to 50%"
            slider={{ min: 0, max: 50, step: 0.05, value: Math.min(50, Math.max(0, +rate || 0)), onChange: (e) => set("rate")(e.target.value) }} />
          <Field id="tenure" label="Loan tenure" value={tenure} onChange={set("tenure")}
            tip="EMI is the fixed amount you pay every month. A longer tenure lowers it but adds interest."
            error={errors.tenure}
            hint={valid && years ? `Equals ${result.months} months (rounded to the nearest month)` : "Up to 30 years"}
            suffix={
              <div className="units" role="group" aria-label="Tenure unit">
                {["years", "months"].map((u) => (
                  <button key={u} type="button" aria-pressed={unit === u} onClick={() => switchUnit(u)}>{u === "years" ? "Yr" : "Mo"}</button>
                ))}
              </div>
            }
            slider={{ min: years ? 0.5 : 1, max: years ? 30 : 360, step: years ? "any" : 1,
              value: Math.min(years ? 30 : 360, Math.max(years ? 0.5 : 1, +tenure || 0)),
              onChange: (e) => set("tenure")(String(years ? Math.round(e.target.value * 2) / 2 : e.target.value)) }} />
          <button type="button" className="reset" onClick={() => setForm(DEFAULT)}><RotateCcw size={15} /> Reset</button>
        </section>
        <Results result={result} />
      </main>
      <footer className="wrap">Estimates only. Lender fees, taxes and rounding can change your actual EMI. No data is stored or sent.</footer>
    </>
  );
}
