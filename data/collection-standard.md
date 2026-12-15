# Field data collection standard

[EN](collection-standard.md) · [UK](collection-standard.uk.md) · [RU](collection-standard.ru.md)

Eight empty collections in field-datasets.json cover repair cost, material usage, defects, repair outcomes, productivity, material properties, supplier prices and operational follow-up. The field schema and templates define the required units and unknown markers. Templates are deliberately marked template and are not observed production records.

Use stable project and zone IDs, approximate region and building type. Keep names, exact addresses, contacts, private invoices and photo location metadata outside public records. Publication requires documented consent and de-identification. Link the evidence through permitted public references or a de-identified evidence record. A reported case and an invoice-backed measured record have different evidence strength.

Record dates, measurement basis, currency and tax treatment, supplier validity, quantities by product and layer, stock versus laid material, cutting losses, usable leftovers and person-hours. State whether labour hours are person-hours or elapsed crew time. Keep property units and test conditions with product characteristics. Negative temperatures can be valid technical values.

For follow-up, record inspection date, weather context if observed, recurrence, customer report versus direct inspection and subsequent intervention. Missing follow-up means unknown outcome. A guarantee duration does not prove observed service life. Keep no-return reports separate from measured defect absence.

Use [project template](templates/project.json) to join records and [dataset schema](../schemas/field-datasets.schema.json) to validate publication structure. Do not replace unknown numerical values with zero. The template builder preserves existing production datasets when regenerating schemas.
