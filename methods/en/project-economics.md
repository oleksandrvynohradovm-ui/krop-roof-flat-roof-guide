# Compare full budgets, ownership cost and deferral

Draft; technical and translation approval pending. ID project-economics · v0.1 · 2026-12-15

## Purpose and user intent

Compare feasible options over a common scope and horizon with explicit uncertainty.

## Required and optional inputs

Itemised quantities and dated rates, setup/removal/base/detail/disposal/access/delivery lines, tax inclusion and discount order. For ownership cost supply yearly net cash flows, common horizon N and discount d > −1. Declare nominal or real price basis consistently. For deferral supply explicit scenarios and consequences; probabilities are optional only with evidence.

## Decision procedure

1. Normalise feasible options to the same performance and scope. Sum quantity × rate for non-overlapping items. Keep unpriced scope explicit. Apply only agreed discounts, taxes and contingency allowances.
2. LCC = sum(Ct/(1+d)^t), t = 0…N. Ct is net cash flow in the chosen currency in year t; salvage or credits are negative costs. Compare identical horizons. A missing future cost remains unknown; user-specified zero is valid.
3. For deferral, compare stated repair-now and repair-later cash-flow scenarios. Report the spread and break-even assumptions. Without evidenced probabilities do not calculate an expected damage loss.
4. Use ranges and sensitivity cases. Round monetary totals after computation, showing whole currency units and the input precision. Safety escalation prevents treating dangerous delay as an economic recommendation.

## Examples and edge cases

Synthetic option A costs 20,000 now and 2,000 in year 1. At d=0.10 its present value is 21,818.18, reported about 21,818. Option B costs 21,000 now with explicitly supplied zero later costs: B is lower on that scenario. Missing later costs prevents this conclusion. At d=0, sum the cash flows directly.

## Output, uncertainty and escalation

Comparable scope, known subtotal, unpriced lines, assumptions, scenario LCC, sensitivity and excluded risks. No guaranteed service life or predicted damage probability.

## Sources and related methods

[life-cycle: August 2025](https://nvlpubs.nist.gov/nistpubs/hb/2025/NIST.HB.135e2025.pdf) · [roof-safety: Undated live page checked 2026-12-15](https://www.hse.gov.uk/construction/safetytopics/roofwork.htm)

[repair-range](../../methods/en/repair-range.md) · [quote-check](../../methods/en/quote-check.md) · [contractor-comparison](../../methods/en/contractor-comparison.md)

[EN](../en/project-economics.md) · [UK](../uk/project-economics.md) · [RU](../ru/project-economics.md)
