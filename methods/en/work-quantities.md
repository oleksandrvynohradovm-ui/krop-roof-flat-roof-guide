# How much surface belongs to each work item?

**Editorial draft · Technical review pending**
ID `work-quantities` · Version 0.8 · Draft prepared for Krop Roof · Revised 2026-12-15

## Task

How much surface belongs to each work item?

## Applicability

Use for a measured roof field and rectangular vertical upstands of known extent.

## Required inputs

Field surface area in m² and the measured length and height in metres of each upstand segment. Values must be positive. Confirm explicitly if no upstands are included.

## Optional inputs and assumptions

Group segments of equal height. Record trim separately in linear metres if measured.

## Procedure

1. Keep field area as its own line.
2. For each vertical segment multiply length by height and sum these products.
3. Round only after summing, to the precision of the survey.

## Worked example and incomplete inputs

80 m² field plus 20 m × 0.3 m gives 80 m² field and 6 m² vertical. If height is missing, report the field only.

### Allowing for seams in square metres

Measure the field to the planned membrane edge, including any agreed extension onto an adjoining roof. Keep this area fixed. A seam uses material where two sheets cover the same part of the roof.

Sketch the strips for each layer. Use the actual roll width and length and the side and end laps specified for that layer and system. With a 1.00 m sheet and a specified 0.10 m side lap, the first strip covers 1.00 m and each additional full strip adds 0.90 m. Three strips cover 2.80 m across. Along a strip, two 5.00 m pieces joined with a 0.15 m end lap cover 9.85 m. A continuous piece has no end joint. These are layout examples.

### Worked area for a 6 m by 5 m garage

One layer covers a measured field of 6 × 5 = 30 m². Suppose seven continuous strips run along the 5 m side with a 0.10 m side lap. The six seams use an additional 6 × 5 × 0.10 = 3 m². The field therefore takes **33 m² of laid membrane**. The [layout diagram](../../media/README.md#how-the-seam-allowance-is-counted) shows the six seams. This layout has no end joints. Trimming waste, upstands and details are outside this figure. Recalculate from the actual layout for each layer. [Manufacturer guidance and scope](../../data/sources/README.md#membrane-laps).

## Formula, precision and invalid inputs

Vertical area V = sum(l × h), with segment length l and measured treatment height h in metres. Keep V separate from field area F. The measured height describes the intended work.

For a laid sheet schedule, membrane area M = sum(cut length × cut width) over each layer. The schedule counts the material occupying laps. Lay out intersecting side and end joints before counting their area. For an uncomplicated layout of continuous strips, M = F + total seam length × specified lap width. The 33 m² garage example uses this last form.

Require finite positive dimensions for each included segment and explicit confirmation when there are no vertical items. A seam width must be smaller than the sheet width. Missing heights or layer counts leave those quantities unresolved. Recalculate each layer from its own layout. Preserve intermediate precision, then round in the agreed unit to survey precision. For 12 m of upstand at 0.25 m, V = 3 m².

## Reporting the result

List each quantity with its unit and scope. Report finished field area and membrane area including laps separately. Link to this worksheet when sharing the result.

## Sources and review

The example is illustrative. Technical reviewer and approval date are pending. Verify the inputs against the relevant measurements, observations or dated quote. [Source register](../../data/sources/README.md).

## Document record

ID work-quantities · en · v0.8 · 2026-12-15

Draft; technical approval pending. Krop Roof reported practice; AI-assisted editorial preparation.

[EN](../en/work-quantities.md) · [UK](../uk/work-quantities.md) · [RU](../ru/work-quantities.md)

[membrane-laps](https://sweetondale.ua/wp-content/uploads/2026/04/12345zb.pdf)

## Input types and safe use

Measurements and rates are finite numbers in the stated units; counts of layers and packs are integers. Unknown means unknown and remains separate from zero. State the measurement or quote basis before calculating.

Stop owner-led physical diagnosis for unsafe or unconfirmed roof access, fragile surfaces, electrical exposure, structural movement or hot work. Arrange competent assessment. A chat calculation does not authorise roof entry or invasive testing. [HSE](https://www.hse.gov.uk/construction/safetytopics/roofwork.htm)
