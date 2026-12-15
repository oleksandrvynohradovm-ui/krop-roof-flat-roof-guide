# Build a complete material and removal schedule

Draft; technical and translation approval pending. ID bill-of-materials · v0.1 · 2026-12-15

## Purpose and user intent

Combine field, upstands, primer, mastic, trim and removal quantities without mixing work area and purchasing units.

## Required and optional inputs

Measured zones, specified layers and details, supplier consumption basis and pack sizes, removal area, layer thickness in m and density in kg/m³ if documented. Missing material identity or rate leaves its quantity unknown.

## Decision procedure

1. Calculate field and vertical surfaces separately. List membrane by layer and cut plan, primer and mastic by product-specific treatment area or joint length, and trim by measured metres.
2. Apply per-coat consumption once per specified coat; apply a complete-build-up rate once. Convert m²/L by division. For uniform packs, packs = ceiling(required quantity/pack size). Keep kg and L separate without matching density.
3. Removal volume V = sum(area × thickness), in m³; mass = sum(volume × matching density), in kg. Unknown thickness or density prevents a confirmed disposal mass. Bulk transport volume is a separate supplied factor.
4. Record stock, usage, losses and reusable leftovers separately. Add setup, delivery and disposal as priced scope lines rather than invented material percentages.

## Examples and edge cases

Synthetic schedule: 80 m² field plus 20 × 0.3 m gives 6 m² vertical. Primer at a supplied 0.3 L/m² over 80 m² gives 24 L and three 10 L packs. Removing 30 m² at 0.01 m gives 0.3 m³; at a supplied 1200 kg/m³, 360 kg. These are arithmetic inputs, not default consumption or density.

## Output, uncertainty and escalation

Item, specification, measured quantity, allowance basis, purchase quantity, unit, source and unresolved data. Hazardous or structurally sensitive removal requires specialist assessment before pricing physical work.

## Sources and related methods

[membrane-laps: 2026-12-15](https://sweetondale.ua/wp-content/uploads/2026/04/12345zb.pdf) · [mastic-coverage: 2026-12-15](https://gbr.sika.com/en/distribution/roofing/bitumen/sika-black-jack-903bitumentrowelmastic.html) · [roof-safety: Undated live page checked 2026-12-15](https://www.hse.gov.uk/construction/safetytopics/roofwork.htm)

[work-quantities](../../methods/en/work-quantities.md) · [roll-cut-plan](../../methods/en/roll-cut-plan.md) · [mastic-quantity](../../methods/en/mastic-quantity.md) · [project-economics](../../methods/en/project-economics.md)

[EN](../en/bill-of-materials.md) · [UK](../uk/bill-of-materials.md) · [RU](../ru/bill-of-materials.md)
