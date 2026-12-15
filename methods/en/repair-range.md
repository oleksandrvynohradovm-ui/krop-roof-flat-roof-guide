# What repair cost range follows from my quote?

**Editorial draft · Technical review pending**
ID `repair-range` · Version 0.2 · Draft prepared for Krop Roof · Revised 2026-12-15

## Task

What repair cost range follows from my quote?

## Applicability

Use for one defined repair scenario with a dated, applicable unit-price range for each line item.

## Required inputs

Scenario, quantity, unit, matching low and high rates in UAH per unit, date, validity and inclusions. Require positive quantities and 0 ≤ low ≤ high.

## Optional inputs and assumptions

Show separately priced extras only when supplied. Confirm tax treatment and exclusions.

## Procedure

1. Multiply each quantity by each endpoint.
2. Sum the low amounts and high amounts separately for the same scope.
3. Round the lower total down and the upper total up to whole UAH.

## Worked example and incomplete inputs

At hypothetical rates of 100–150 UAH/m², 80 m² gives 8,000–12,000 UAH. If a rate expired, ask for a current quote before estimating today's cost.

### Garage example: labour per square metre, membrane per roll

The [one-layer garage layout](work-quantities.md#worked-roll-layout-for-a-6-m-by-5-m-garage) covers 6 × 5 = 30 m² and requires four 1 × 10 m rolls. Suppose the contractor charges labour per square metre of finished field and the supplier sells whole rolls. Enter the dated prices from their quotes:

| Item | Quantity | Rate unit |
| --- | ---: | --- |
| Field installation labour | 30 | UAH/m² |
| Membrane supply | 4 | UAH/roll |

For the low subtotal, multiply 30 by the low labour rate and add 4 times the low roll price. Repeat with the high rates for the high subtotal. A firm price uses the same value at both endpoints. If the installation rate already includes membrane supply, use that inclusive rate once for the 30 m². The roll layout already accounts for seams.

This subtotal covers the two listed items only. Record preparation, removal, delivery and detailing separately if the quote calls for them. With a missing roll price, report the labour subtotal and the four rolls still to price.

## Reporting the result

State scenario, quote date, units, exclusions and estimate range. Site findings may change the work required. Link to this worksheet when sharing the result.

## Sources and review

The example is illustrative. Technical reviewer and approval date are pending. Verify the inputs against the relevant measurements, observations or dated quote. [Source register](../../data/sources/README.md).
