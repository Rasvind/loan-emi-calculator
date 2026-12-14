# Loan EMI Calculator

A frontend-only React app built for the Credit Samadhaan technical assessment. It shows monthly EMI, total interest and total repayment as you type.

## Features
- Amount, rate and tenure (years or months) with synchronised sliders
- Principal vs interest donut chart, Indian number formatting
- Example loans, reset, tooltips, inline validation, responsive layout

## Stack
React 18, JavaScript, Vite 6, plain CSS, Lucide icons, Node's built-in test runner.

## Run locally (Node.js 18+)
```bash
npm install
npm run dev      # http://localhost:5173
npm test
npm run build && npm run preview
```

## Formula
`EMI = P × R × (1+R)^N / ((1+R)^N − 1)`, with R = annual rate / 1200 and N = months. At 0%, `EMI = P / N`.
Total repayment = EMI × N. Total interest = total repayment − P.

**Sample:** ₹5,00,000 at 10.5% for 5 years: EMI ≈ ₹10,746.95 over 60 months.

## Validation
| Field | Rule |
|---|---|
| Amount | ₹1,000 to ₹10 crore |
| Rate | 0% to 50%, decimals allowed |
| Tenure | above 0, up to 30 years; at least 1 month; months must be whole |

Decimal years are rounded to the nearest month. Invalid input hides the results.

## Structure
```
src/
  components/Field.jsx    input + slider
  components/Results.jsx  summary + chart
  utils/loan.js           maths, validation, formatting
  App.jsx  main.jsx  styles.css
tests/loan.test.js
index.html  vite.config.js  package.json
```

## Testing scenarios
Automated: EMI checked against a month-by-month repayment, 0% interest, minimum and maximum values, decimals, and empty, negative, zero and out-of-range input.
Browser (Chromium): over-limit message, reset, sliders, years/months toggle, preset, no horizontal overflow at 320, 390, 768 and 1280px.

## Limitations
- Excludes fees and taxes; lenders may round differently. Displayed values are rounded to paise, so EMI × months can differ slightly from the shown total.
- Not tested on Safari, Firefox or physical devices.
- The web font loads from Google Fonts, with a system fallback.
