# What area does my roof cover in plan?

**Editorial draft · Technical review pending**
ID `roof-area` · Version 0.6 · Draft prepared for Krop Roof · Revised 2026-12-15

## Task

What area does my roof cover in plan?

## Applicability

Use for a rectangular exterior footprint or measured non-overlapping rectangles. The result is a horizontal projection.

## Required inputs

Exterior length and width in metres for each rectangle, both positive. Record whether the dimensions follow the roof outline or the planned edge of the new covering.

## Optional inputs and assumptions

Deduct measured openings only when excluded from the requested scope. State any deduction.

## Procedure

1. Multiply length by width for each rectangle.
2. Sum their areas and subtract any agreed opening areas.
3. Reject deductions exceeding the measured area.
4. Round the final result to the precision of the measurements.

## Worked example and incomplete inputs

10 m × 8 m = 80 m². A width of zero needs correction. With only interior floor area, request roof dimensions.

### Garage estimate before measurement

For a garage described as 24 m² inside, the roofer gave a preliminary estimate of 30–35 m² of covering. That figure already allows for the wall thickness and, where feasible, a strip extending onto the adjoining roof. Adding the strip again would double-count it. On the roof, the roofer measures the width to the planned edge of the new membrane. When that edge extends onto the adjoining roof, the measured width already includes the strip. The example has no recorded roof measurement from which to derive a general conversion factor.

## Formula, precision and invalid inputs

For non-overlapping rectangles, A = sum(L × W) − O, where A is projected area in m², L and W are exterior dimensions in metres and O is the total agreed opening area in m². Require finite positive dimensions and 0 ≤ O ≤ sum(L × W). Convert centimetres to metres before multiplying. Report an area of zero if the agreed deduction equals the gross area.

The projected area alone does not establish the surface area of a sloping or irregular roof. Ask for a measured surface schedule when that is the requested quantity. Keep unrounded intermediate values and state the measurement precision alongside the result. The input precision controls the meaningful digits.

Boundary examples: 4 m × 3 m with a 2 m² opening gives 10 m². A 13 m² opening in that rectangle needs correction. An interior area of 24 m² alone leaves the roof dimensions unknown.

## Reporting the result

Report projected m² and deductions. Slope, upstands, laps and purchasing allowances require separate information. Link to this worksheet when sharing the result.

## Sources and review

The example is illustrative. Technical reviewer and approval date are pending. Verify the inputs against the relevant measurements, observations or dated quote. [Source register](../../data/sources/README.md).

## Document record

ID roof-area · en · v0.6 · 2026-12-15

Draft; technical approval pending. Krop Roof reported practice; AI-assisted editorial preparation.

[EN](../en/roof-area.md) · [UK](../uk/roof-area.md) · [RU](../ru/roof-area.md)

[Measurement inputs and provenance](../../DATA_DICTIONARY.md)

## Input types and safe use

Measurements and rates are finite numbers in the stated units; counts of layers and packs are integers. Unknown means unknown and remains separate from zero. State the measurement or quote basis before calculating.

Stop owner-led physical diagnosis for unsafe or unconfirmed roof access, fragile surfaces, electrical exposure, structural movement or hot work. Arrange competent assessment. A chat calculation does not authorise roof entry or invasive testing. [HSE](https://www.hse.gov.uk/construction/safetytopics/roofwork.htm)
