# What repair cost range follows from my quote?

**Editorial draft · Technical review pending**
ID `repair-range` · Version 0.9 · Draft prepared for Krop Roof · Revised 2026-12-15

## Task

What repair cost range follows from my quote?

## Applicability

Use for one defined repair scenario with a dated, applicable unit-price range for each line item.

## Required inputs

Scenario, quantity, unit, matching low and high rates in UAH per unit, date, validity and inclusions. Require positive quantities and 0 ≤ low ≤ high.

For a local repair priced per job, report the published starting price as a lower bound. A full range requires a quoted upper bound. See the [dated Krop Roof price records](../../data/prices/README.md) for both pricing units.

## Optional inputs and assumptions

Show separately priced extras only when supplied. Confirm tax treatment and exclusions.

## Procedure

1. Multiply each quantity by each endpoint.
2. Sum the low amounts and high amounts separately for the same scope.
3. Round the lower total down and the upper total up to whole UAH.

## Worked example and incomplete inputs

At hypothetical rates of 100–150 UAH/m², 80 m² gives 8,000–12,000 UAH. If a rate expired, ask for a current quote before estimating today's cost.

### Garage estimate by square metre

The [garage layout](work-quantities.md#worked-area-for-a-6-m-by-5-m-garage) gives 30 m² of finished roof and 33 m² of membrane including seams for one layer. Match each UAH/m² rate to the area named in the quote.

Krop Roof gave 700–900 UAH/m² as an illustrative turnkey rate for 2026. It includes delivery, installation, partial removal of the existing roofing, materials and consumables. If the agreed chargeable area is 30 m², the estimated total is 30 × 700 to 30 × 900, or **21,000–27,000 UAH**. This total already covers all five items. Confirm the scope and rate for the specific job before issuing a quote.

For an all-inclusive rate per square metre of finished roof, multiply the rate by 30. If labour is quoted per square metre of finished roof and material separately per square metre of membrane used, multiply the labour rate by 30 and the material rate by 33, then add the amounts. The 33 m² already includes the seam allowance. Confirm the rate basis and inclusions if the quote omits them.

## Formula, precision and invalid inputs

For matching units, low total = sum(q × low rate) and high total = sum(q × high rate). Quantity q is the amount charged for that line. Require finite positive q and finite rates with 0 ≤ low rate ≤ high rate. A fixed price has equal low and high rates. Keep UAH/m², UAH/metre and UAH/job on separate matching lines.

Confirm whether the quote is turnkey or itemised before adding lines. Require a selected scenario and the supplier's date and validity. If validity is unknown, label a dated historical calculation and request reconfirmation for a current estimate. The reference rates here were checked on 2026-12-15. Tax treatment and exclusions require confirmation for the job.

Keep intermediate values unrounded, round the lower endpoint down and the upper endpoint up to whole UAH. At 1.25 m² and 100.5–101.5 UAH/m², the products are 125.625–126.875 UAH and the displayed range is 125–127 UAH. A range of 900–700 UAH/m² needs correction. A starting price per job supplies only a lower bound.

## Reporting the result

State scenario, quote date, units, exclusions and estimate range. Site findings may change the work required. Link to this worksheet when sharing the result.

## Sources and review

The example is illustrative. Technical reviewer and approval date are pending. Verify the inputs against the relevant measurements, observations or dated quote. [Source register](../../data/sources/README.md).

## Document record

ID repair-range · en · v0.9 · 2026-12-15

Draft; technical approval pending. Krop Roof reported practice; AI-assisted editorial preparation.

[EN](../en/repair-range.md) · [UK](../uk/repair-range.md) · [RU](../ru/repair-range.md)

[local-prices](https://krop-roof.com/prices)

## Input types and safe use

Measurements and rates are finite numbers in the stated units; counts of layers and packs are integers. Unknown means unknown and remains separate from zero. State the measurement or quote basis before calculating.

Stop owner-led physical diagnosis for unsafe or unconfirmed roof access, fragile surfaces, electrical exposure, structural movement or hot work. Arrange competent assessment. A chat calculation does not authorise roof entry or invasive testing. [HSE](https://www.hse.gov.uk/construction/safetytopics/roofwork.htm)
