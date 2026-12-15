# Check a flat roof estimate

**Editorial draft · Technical review pending**
ID `quote-check` · Version 0.3 · Prepared for Krop Roof · Revised 2026-12-15

## Task and applicability

Check arithmetic and clarify scope in a supplied quotation. Example question: “Does this estimate add up?” Installation quality and suitability require a site assessment.

## Required inputs

Quote date, currency, each line's description, quantity, unit, rate and stated amount, plus discounts, taxes and the total if present. Ask whether each rate includes labour, delivery, removal, membrane and consumables. A partial quote permits a partial check.

Require finite non-negative prices and finite positive quantities. Keep credits and percentage discounts explicitly labelled. Ask for corrections to negative quantities, missing units or a reversed rate range. For a starting price, retain an open upper bound.

## Optional inputs

Use measured roof area, material quantities and the contractor's rounding policy if supplied. Otherwise calculate money to two decimal places and flag possible rounding differences for clarification. A rate comparison requires matching scope and a current source.

## Procedure

1. Calculate each line as quantity × unit rate, keeping intermediate precision. Verify matching units.
2. Compare calculated and written line amounts. Identify unexplained differences.
3. Sum payable lines, apply explicitly defined discounts and then the quoted tax basis in the stated order. If the order or tax inclusion is missing, ask before calculating a final total.
4. Check for overlapping inclusions. Flag a separate material charge when the field rate already includes the same material and scope. Ask the contractor to explain any extra work before excluding its charge.
5. Compare the reconstructed total with the quoted total. List arithmetic findings and scope questions separately.

## Worked and incomplete examples

30 m² × 800 UAH/m² turnkey = 24,000 UAH. If the quote also adds 3,300 UAH for the same included membrane, its written subtotal is 27,300 UAH. Flag the 3,300 UAH for clarification. With the overlap confirmed, the corrected total is 24,000 UAH.

For itemised work, 30 m² × 100 UAH/m² labour + 33 m² × 100 UAH/m² membrane = 6,300 UAH. These synthetic rates exercise the arithmetic. A quote containing only a total leaves quantities and inclusions unresolved. A tax percentage without a tax base leaves the final tax amount unresolved.

## Reporting and sources

Return the reconstructed amount for the supported lines, discrepancies, possible overlapping inclusions and questions to resolve. [Repair range](repair-range.md) gives matching-unit calculations and [price records](../../data/prices/README.md) give dated regional references. Technical reviewer and approval date are pending.

## Document record

ID quote-check · en · v0.3 · 2026-12-15

Draft; technical approval pending. Krop Roof reported practice; AI-assisted editorial preparation.

[EN](../en/quote-check.md) · [UK](../uk/quote-check.md) · [RU](../ru/quote-check.md)

[local-prices](https://krop-roof.com/prices)

## Input types and safe use

Measurements and rates are finite numbers in the stated units; counts of layers and packs are integers. Unknown means unknown and remains separate from zero. State the measurement or quote basis before calculating.

Stop owner-led physical diagnosis for unsafe or unconfirmed roof access, fragile surfaces, electrical exposure, structural movement or hot work. Arrange competent assessment. A chat calculation does not authorise roof entry or invasive testing. [HSE](https://www.hse.gov.uk/construction/safetytopics/roofwork.htm)
