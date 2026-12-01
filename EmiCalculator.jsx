import React, { useMemo, useState } from "react";
import { calculateEmi, validateField, LIMITS } from "./emi.js";

const inr = (n) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

const FIELDS = [
  { name: "amount", label: "Loan amount (₹)", step: 1000, hint: "₹10,000 to ₹10 crore" },
  { name: "rate", label: "Interest rate (% per year)", step: 0.1, hint: "1% to 40%" },
  { name: "tenure", label: "Tenure (months)", step: 1, hint: "1 to 360 months" },
];

export default function EmiCalculator() {
  const [values, setValues] = useState({ amount: "500000", rate: "10.5", tenure: "36" });
  const [touched, setTouched] = useState({});

  const errors = useMemo(
    () => Object.fromEntries(Object.keys(LIMITS).map((k) => [k, validateField(k, values[k])])),
    [values]
  );
  const isValid = Object.values(errors).every((e) => !e);

  const result = useMemo(
    () => (isValid ? calculateEmi(+values.amount, +values.rate, +values.tenure) : null),
    [values, isValid]
  );

  const onChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
  const onBlur = (e) => setTouched((t) => ({ ...t, [e.target.name]: true }));

  return (
    <section className="emi" aria-labelledby="emi-title">
      <h1 id="emi-title">Loan EMI calculator</h1>

      <div className="emi-grid">
        <div className="emi-inputs">
          {FIELDS.map(({ name, label, step, hint }) => {
            const showError = touched[name] && errors[name];
            return (
              <div className="field" key={name}>
                <label htmlFor={name}>{label}</label>
                <input
                  id={name}
                  name={name}
                  type="number"
                  inputMode="decimal"
                  step={step}
                  value={values[name]}
                  onChange={onChange}
                  onBlur={onBlur}
                  aria-invalid={showError ? "true" : "false"}
                  aria-describedby={`${name}-msg`}
                />
                <p id={`${name}-msg`} className={showError ? "msg error" : "msg"} role={showError ? "alert" : undefined}>
                  {showError ? errors[name] : hint}
                </p>
              </div>
            );
          })}
        </div>

        <div className="emi-result" aria-live="polite">
          {result ? (
            <>
              <p className="result-label">Monthly EMI</p>
              <p className="result-main">{inr(result.emi)}</p>
              <dl>
                <div>
                  <dt>Total interest</dt>
                  <dd>{inr(result.totalInterest)}</dd>
                </div>
                <div>
                  <dt>Total payment</dt>
                  <dd>{inr(result.totalPayment)}</dd>
                </div>
              </dl>
            </>
          ) : (
            <p className="empty">Fix the highlighted fields to see your EMI.</p>
          )}
        </div>
      </div>
    </section>
  );
}
