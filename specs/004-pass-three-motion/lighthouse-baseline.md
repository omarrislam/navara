# Pass-Three Lighthouse Baseline (SC-011)

**Target metric**: Mobile Lighthouse Performance score.
**Device profile**: Moto G4 / throttled 4G (Lighthouse default mobile profile).
**URL under test**: `http://localhost:5173/` (Home page, `npm run preview` preferred for production-parity).

## Pre-pass baseline

- **Date captured**: _TO BE CAPTURED_
- **Commit SHA at capture**: `db6315f` (Initial commit from Specify template — pre pass-three)
- **Performance score**: _TO BE CAPTURED_
- **Notes**: Capture this BEFORE pulling any pass-three code. Run against the Home route with any hero backdrop and services grid rendered in the pre-pass form.

## Post-pass score

- **Date captured**: _TO BE CAPTURED_
- **Commit SHA at capture**: _TO BE CAPTURED_
- **Performance score**: _TO BE CAPTURED_
- **Delta vs. baseline**: _TO BE CALCULATED_

## SC-011 gate

Regression must be **≤ 3 points**. If the delta exceeds this, halt the polish commit and investigate asset weights, motion complexity, or render-blocking waves.
