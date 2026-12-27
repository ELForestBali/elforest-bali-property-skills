---
name: bali-villa-cash-flow
description: Model editable villa leasehold cash flow, operating costs, break-even occupancy and finite-term cash flows without invented returns, market data or tax liabilities.
license: MIT
metadata:
  version: "1.0.0"
  reviewed: "2026-12-27"
---
# Scenario calculator
Use one currency and user-entered assumptions for premium, setup costs, closing costs, contingency, remaining lease years, rental mode, available annual nights or months, occupancy, rate per unit, booking fee share, management share, fixed annual costs (staff, utilities, pool/garden, repairs, reserve, insurance, permits), fixed annual estimated tax and/or gross tax share without double counting, and annual debt payment. Never insert market or property assumptions automatically. Blank is unknown, not zero.
Calculate using [standalone module](scripts/cash-flow.mjs). It performs no network calls and stores no personal data. Validate finite nonnegative values, occupancy and shares within [0,1], available units within 365 nights or 12 months.
- Capital = premium + setup + closing + contingency.
- Gross = available units × occupancy × unit rate.
- Fees = gross × (booking share + management share).
- NOI = gross − fees − fixed annual costs.
- Net cash = NOI − fixed tax − gross × tax share − debt payment.
- Gross yield = gross / capital; net cash yield = net cash / capital (undefined if capital zero). These are simple annual ratios, not IRR.
- Break-even occupancy = (fixed costs + fixed tax + debt payment) / (available units × rate × (1 − booking share − management share − gross tax share)); denominator <= 0 is undefined and result > 100% is unattainable.
- Simple payback = capital / net cash only if net cash positive and capital positive; flag if beyond remaining lease term.
- Constant annual cash flow through n years = n × net cash − capital. n must not exceed remaining lease term; model assumes zero end value, no renewal or resale. Do not present the capital investment as a permanent asset.
- Output all inputs and assumptions, distinguish cash from profit, and compare user-entered alternatives only. No guaranteed returns or investment advice.

Hypothetical IDR millions, NOT ElForest data: capital 2,300; 300 available nights at rate 1.5 with 60% occupancy. 20% fees, fixed costs 90, fixed tax 20, no debt. Gross 270; NOI 126; net cash 106; gross yield 11.74%; net cash yield 4.61%; break-even occupancy 30.56%; payback 21.70 years; with 20-year lease, cumulative cash −180 and no in-term payback.
Tax treatment requires an independent local tax professional: [PP34/2017](https://www.jdih.kemenkeu.go.id/dok/pp-34-tahun-2017) applies to defined land/building rental income, not a universal short-stay tax. No tax rate assumed.
