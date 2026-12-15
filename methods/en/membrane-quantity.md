# Estimate euroruberoid usage in square metres

**Editorial draft · Technical review pending**
ID `membrane-quantity` · Version 0.4 · Prepared for Krop Roof · Revised 2026-12-15

## Task and applicability

Estimate laid bitumen-polymer membrane from a measured cutting layout. Example question: “How many square metres of euroruberoid does my garage need?” Use a separate layout for each field layer and detail. The estimate depends on the chosen assembly.

## Required inputs

Measured covering boundary, surface dimensions, sheet width, planned strips and cuts, layer count, and side and end laps from the matching system specification. Record openings and upstands separately. Require finite positive dimensions, a positive integer layer count, and 0 ≤ lap < corresponding sheet dimension. Zero lap needs explicit applicability in the selected detail.

## Optional inputs

Add measured detail pieces and documented cutting waste if supplied. State exclusions when their quantities are unknown. Use the actual surface schedule for sloping surfaces. An adjoining strip already within the boundary is counted once.

## Procedure and formula

1. Lay out strips for each layer using the specified overlaps and trim dimensions.
2. Calculate each cut's area as length × width in metres.
3. Sum cut areas over all layers. This sum counts the material in laps, including intersecting joints.
4. Report field area, laid membrane and known waste separately. Preserve intermediate precision and round the result upward to 0.1 m² for the estimate, stating input measurement precision.

For continuous parallel strips with only side seams, M = F + J × s, where F is field area in m², J is total seam length in metres and s is lap width in metres. For mixed side and end joints use the cut schedule. A layout that leaves gaps needs correction before summing.

## Worked and incomplete examples

For the illustrative 6 m by 5 m field, use six 1 m wide strips and a final 0.6 m strip, all 5 m long, with 0.10 m side laps. Their finished width is 6 + 0.6 − 6 × 0.10 = 6 m. Laid membrane is (6 × 1 + 0.6) × 5 = 33 m². Two layers with this same valid layout use 66 m². Detail pieces and cutting waste remain separate.

A field area of 30 m² alone leaves strip direction, seam lengths and consumption unresolved. A 1.0 m lap on a 1.0 m wide sheet is invalid. [Existing quantity example and diagram](work-quantities.md#worked-area-for-a-6-m-by-5-m-garage)

## Reporting and sources

State m² for each layer, total, assumptions, measurement precision and exclusions. Keep finished roof area available for the turnkey price calculation. The example uses a 100 mm side lap. The manufacturer detail lists 80–100 mm sides and at least 150 mm ends for its assembly. Confirm the relevant assembly on the job. [Manufacturer detail and applicability](../../data/sources/README.md#membrane-laps). Technical reviewer and approval date are pending.

## Document record

ID membrane-quantity · en · v0.4 · 2026-12-15

Draft; technical approval pending. Krop Roof reported practice; AI-assisted editorial preparation.

[EN](../en/membrane-quantity.md) · [UK](../uk/membrane-quantity.md) · [RU](../ru/membrane-quantity.md)

[membrane-laps](https://sweetondale.ua/wp-content/uploads/2026/04/12345zb.pdf)

## Input types and safe use

Measurements and rates are finite numbers in the stated units; counts of layers and packs are integers. Unknown means unknown and remains separate from zero. State the measurement or quote basis before calculating.

Stop owner-led physical diagnosis for unsafe or unconfirmed roof access, fragile surfaces, electrical exposure, structural movement or hot work. Arrange competent assessment. A chat calculation does not authorise roof entry or invasive testing. [HSE](https://www.hse.gov.uk/construction/safetytopics/roofwork.htm)
