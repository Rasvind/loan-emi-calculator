import { money } from "../utils/loan";

export default function Results({ result }) {
  if (!result) return (
    <section className="results" aria-live="polite">
      <h2>Your estimate</h2>
      <p>Correct the highlighted fields to see your monthly EMI.</p>
    </section>
  );
  const { emi, total, interest, principal, months } = result;
  const share = (principal / total) * 100;
  const rows = [["Principal amount", principal, "teal"], ["Total interest", interest, "amber"], ["Total repayment", total]];
  return (
    <section className="results" aria-live="polite">
      <h2>Monthly EMI</h2>
      <output className="emi">{money(emi)}</output>
      <p>for {months} monthly instalment{months > 1 ? "s" : ""}</p>
      <div className="chart">
        <svg viewBox="0 0 42 42" role="img" aria-label={`Principal ${share.toFixed(1)}%, interest ${(100 - share).toFixed(1)}%`}>
          <circle cx="21" cy="21" r="15.915" className="ring-interest" />
          <circle cx="21" cy="21" r="15.915" className="ring-principal" strokeDasharray={`${share} ${100 - share}`} strokeDashoffset="25" />
        </svg>
        <ul>
          <li><i className="teal" />Principal <b>{share.toFixed(1)}%</b></li>
          <li><i className="amber" />Interest <b>{(100 - share).toFixed(1)}%</b></li>
        </ul>
      </div>
      <dl>
        {rows.map(([name, value, dot]) => (
          <div key={name}><dt>{dot && <i className={dot} />}{name}</dt><dd>{money(value)}</dd></div>
        ))}
      </dl>
    </section>
  );
}
