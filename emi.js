// Pure calculation + validation logic, kept separate from the UI so it is easy to test.

export const LIMITS = {
  amount: { min: 10000, max: 100000000, label: "Loan amount" },
  rate: { min: 1, max: 40, label: "Interest rate" },
  tenure: { min: 1, max: 360, label: "Tenure" }, // months
};

/** Returns an error message string, or "" if the value is valid. */
export function validateField(name, raw) {
  const { min, max, label } = LIMITS[name];
  if (raw === "" || raw === null || raw === undefined) return `${label} is required.`;
  const n = Number(raw);
  if (!Number.isFinite(n)) return `${label} must be a number.`;
  if (n < min) return `${label} must be at least ${min.toLocaleString("en-IN")}${name === "rate" ? "%" : name === "tenure" ? " months" : ""}.`;
  if (n > max) return `${label} cannot be more than ${max.toLocaleString("en-IN")}${name === "rate" ? "%" : name === "tenure" ? " months" : ""}.`;
  if (name === "tenure" && !Number.isInteger(n)) return "Tenure must be a whole number of months.";
  return "";
}

/**
 * EMI = P * r * (1 + r)^n / ((1 + r)^n - 1)
 * P = principal, r = monthly rate (annual / 12 / 100), n = months.
 * Handles the 0% edge case (r = 0) separately to avoid dividing by zero.
 */
export function calculateEmi(principal, annualRate, months) {
  const r = annualRate / 12 / 100;
  const emi =
    r === 0
      ? principal / months
      : (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
  const totalPayment = emi * months;
  return { emi, totalPayment, totalInterest: totalPayment - principal };
}
