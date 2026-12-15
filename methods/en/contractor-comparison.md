# Compare contractor proposals on an equal scope

Draft; technical and translation approval pending. ID contractor-comparison · v0.1 · 2026-12-15

## Purpose and user intent

Expose scope and evidence differences before choosing the lowest comparable offer.

## Required and optional inputs

At least two dated proposals with measured area, system specification, product documents, layer count, preparation/removal, details, access, disposal, tax and warranty terms. Missing items remain unpriced or unverified.

## Decision procedure

1. Check each quote's arithmetic and identify exclusions. Build one scope row per work item and one column per offer.
2. Match declared product, reinforcement, designated layer, thickness and performance to the actual data sheet and proposed assembly. A generic material name or warranty duration alone cannot establish equivalence.
3. For missing work request a priced clarification. Compare complete equal-scope totals; retain unknown totals when additions are unpriced. Avoid an invented weighted score.
4. Choose on supported trade-offs and the client's priorities. Another contractor or a smaller repair may be the preferable option. Flag conditions requiring specialist verification before award.

## Examples and edge cases

A is 24,000 including delivery. B is 22,000 plus confirmed 3,000 delivery: B totals 25,000 for the same scope. If B's disposal remains unpriced, the final comparison stays open. Different layer systems need a technical equivalence check first.

## Output, uncertainty and escalation

Scope matrix, verified comparable totals, document gaps, conditions and client-facing trade-offs. Escalate legal disputes or system suitability to the appropriate specialist.

## Sources and related methods

[roof-survey: Undated live page checked 2026-12-15](https://gbr.sika.com/content/gb/main/en/37761/70470/73038/refurbishment-roofs.html) · [ua-roof-code: 2017; registry status checked 2026-12-15](https://e-construction.gov.ua/laws_detail/3884024299362714724?doc_type=2)

[quote-check](../../methods/en/quote-check.md) · [repair-strategy](../../decisions/en/repair-strategy.md) · [warranty-review](../../methods/en/warranty-review.md)

[EN](../en/contractor-comparison.md) · [UK](../uk/contractor-comparison.md) · [RU](../ru/contractor-comparison.md)
