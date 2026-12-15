# Estimate roofing mastic quantity

**Editorial draft · Technical review pending**
ID `mastic-quantity` · Version 0.4 · Prepared for Krop Roof · Revised 2026-12-15

## Task and applicability

Estimate material for a measured treatment area or joint using the selected product's data sheet. Example question: “How much mastic should I buy?” Product choice and treatment suitability need confirmation before using the quantity.

## Required inputs

Treatment dimensions, product data sheet and edition, compatible substrate, intended use and consumption unit. Establish whether the consumption covers one coat or the complete specified build-up. Require finite positive dimensions and consumption. A coat count is a positive integer when the rate is per coat.

## Optional inputs

Use pack size in the same unit to estimate packs. Add a loss allowance only when explicitly supplied and label it. If converting litres and kilograms, require the matching product density in kg/L. Keep quantity and purchase price separate.

## Procedure and formula

1. Match the measured area or length to the product's consumption unit and specified thickness or joint dimensions.
2. For r kg/m² over area A, Q = A × r kg. For r L/m² use the same formula in litres. For coverage c m²/L, Q = A ÷ c litres. A linear rate in kg/m uses measured joint length instead of area.
3. Multiply by coat count only when the stated rate is per coat. A total-system rate is applied once.
4. If a supplied allowance is p percent, estimate Q × (1 + p/100). Require p ≥ 0.
5. Keep intermediate precision. Display quantity rounded upward to 0.1 kg or 0.1 L. For packs, use ceiling(unrounded required quantity ÷ pack size).

## Worked and incomplete examples

Synthetic input: 4 m² at 1.5 kg/m² per coat, two coats. Q = 4 × 1.5 × 2 = 12 kg. In 5 kg packs, ceiling(12/5) = 3 packs. If 1.5 kg/m² describes the entire build-up, Q = 6 kg and two 5 kg packs suffice.

One manufacturer lists 0.5 m²/L for its roofing mastic at 2 mm wet thickness. At that stated coverage, a 2 m² treatment requires 2/0.5 = 4 L. Confirm the complete product specification before applying this example to a purchase. [Manufacturer coverage entry](https://gbr.sika.com/en/distribution/roofing/bitumen/sika-black-jack-903bitumentrowelmastic.html)

An unknown product leaves consumption unresolved. A zero coverage is invalid. A ceiling stain alone leaves the treatment area unknown. Litres cannot be priced by kilograms without matching density.

## Reporting and sources

State product reference, rate basis, treatment dimensions, quantity unit, coats, allowance and optional pack count. The pack estimate excludes undocumented losses. [Compatibility source and limitations](../../data/sources/README.md#mastic-compatibility). Technical reviewer and approval date are pending.

## Document record

ID mastic-quantity · en · v0.4 · 2026-12-15

Draft; technical approval pending. Krop Roof reported practice; AI-assisted editorial preparation.

[EN](../en/mastic-quantity.md) · [UK](../uk/mastic-quantity.md) · [RU](../ru/mastic-quantity.md)

[mastic-compatibility](https://gbr.sika.com/dms/getdocument.get/03133954-33c2-49e0-897d-90092851879d/sika-black-jack-903bitumentrowelmastic.pdf) · [mastic-coverage](https://gbr.sika.com/en/distribution/roofing/bitumen/sika-black-jack-903bitumentrowelmastic.html)

## Input types and safe use

Measurements and rates are finite numbers in the stated units; counts of layers and packs are integers. Unknown means unknown and remains separate from zero. State the measurement or quote basis before calculating.

Stop owner-led physical diagnosis for unsafe or unconfirmed roof access, fragile surfaces, electrical exposure, structural movement or hot work. Arrange competent assessment. A chat calculation does not authorise roof entry or invasive testing. [HSE](https://www.hse.gov.uk/construction/safetytopics/roofwork.htm)
