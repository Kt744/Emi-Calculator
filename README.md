# Loan EMI Calculator

A small React component that calculates the monthly EMI and total interest for a loan.

## Features
- Inputs: loan amount, annual interest rate, tenure (months)
- Validation: required, numeric, min/max ranges, whole-number tenure. Errors show after a field is touched; results are hidden until all inputs are valid
- Outputs: monthly EMI, total interest, total payment (updates live)
- Accessible: labels, `aria-invalid`, `aria-describedby`, `aria-live` result region, visible focus
- Responsive layout

## Run locally
```bash
npm install
npm run dev
```

## Formula
`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`
where `P` = principal, `r` = annual rate ÷ 12 ÷ 100, `n` = months.
Total interest = `EMI × n − P`. A 0% rate is handled separately (`EMI = P / n`).

## Structure
- `emi.js` – pure calculation and validation logic (easy to unit test)
- `EmiCalculator.jsx` – the component (state, validation display, output)
- `styles.css` – styling

## Decisions and trade-offs
- Calculation logic is kept out of the component so it can be tested on its own.
- Values are derived with `useMemo` instead of being stored in state, to avoid sync bugs.
- Amounts are formatted for INR (en-IN). Change `Intl.NumberFormat` in the component for other currencies.
- Limits live in one `LIMITS` object, so they are easy to change.

## Possible next steps
- Unit tests for `calculateEmi` and `validateField`
- Amortization schedule table and principal vs interest chart
- Slider inputs alongside the number fields
