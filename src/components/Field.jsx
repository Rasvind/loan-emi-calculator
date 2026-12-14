import { useState } from "react";
import { flushSync } from "react-dom";
import { Info } from "lucide-react";

export default function Field({ id, label, tip, value, onChange, prefix, suffix, error, hint, slider, group }) {
  const [focused, setFocused] = useState(false);
  const shown = group && !focused && value !== "" && Number.isFinite(+value) ? (+value).toLocaleString("en-IN") : value;
  const type = (e) => {
    const next = e.target.value.replace(/,/g, "");
    if (/^-?\d*\.?\d*$/.test(next)) onChange(next);
  };
  return (
    <div className="field">
      <div className="label-row">
        <label htmlFor={id}>{label}</label>
        {tip && <span className="tip" tabIndex="0" aria-label={tip} data-tip={tip}><Info size={14} /></span>}
        <div className={`box ${error ? "invalid" : ""}`}>
          {prefix && <span>{prefix}</span>}
          <input id={id} type="text" inputMode="decimal" autoComplete="off" value={shown} onChange={type}
            onFocus={(e) => { flushSync(() => setFocused(true)); e.target.select(); }} onBlur={() => setFocused(false)}
            aria-invalid={!!error} aria-describedby={`${id}-msg`} />
          {suffix}
        </div>
      </div>
      <input type="range" aria-label={`${label} slider`} {...slider}
        style={{ "--fill": `${((slider.value - slider.min) / (slider.max - slider.min)) * 100}%` }} />
      <p id={`${id}-msg`} className={error ? "msg error" : "msg"} role={error ? "alert" : undefined}>{error || hint}</p>
    </div>
  );
}
