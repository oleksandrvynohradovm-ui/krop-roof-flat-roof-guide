# Editing this knowledge base

Read the applicable method, its document record and cited source before editing. Preserve the named-product exclusion requested by the owner. Use euroruberoid or bitumen-polymer membrane for the installed material. Roofing mastic is also part of the crew's practice.

Keep draft, source-reported case and hypothetical example statements explicit. Technical approval requires a recorded reviewer and date. Preserve stable document IDs and paths. Keep LICENSE.md unchanged without owner agreement.

For a content change, update version, date, summary, sources and examples in data/documents.json. Review every existing translation against the revised English document. After reviewing, update each translation's version and sourceHash using the SHA-256 of the English UTF-8 content with CRLF normalised to LF. Preserve its complete scope, inputs and numerical logic. Hash agreement checks revision tracking. A language reviewer checks the wording.

Run node scripts/catalog.mjs --write, node scripts/catalog.mjs and node --test scripts/catalog.test.mjs. Commit generated catalog.json and CATALOG.md with the edited documents. External source checks run separately and record HTTP results for review. Use primary references to verify technical claims and record the applicable assembly or formulation.
