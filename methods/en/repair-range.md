# What repair cost range follows from my quote?

**Editorial draft · Technical review pending**
ID `repair-range` · Version 0.6 · Draft prepared for Krop Roof · Revised 2026-12-15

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

## Reporting the result

State scenario, quote date, units, exclusions and estimate range. Site findings may change the work required. Link to this worksheet when sharing the result.

## Sources and review

The example is illustrative. Technical reviewer and approval date are pending. Verify the inputs against the relevant measurements, observations or dated quote. [Source register](../../data/sources/README.md).
