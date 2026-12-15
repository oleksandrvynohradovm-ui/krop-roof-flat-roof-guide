# Data dictionary

Use stable lowercase, hyphenated IDs and paths relative to the repository root. Use metres (m), square metres (m²), Ukrainian hryvnias (UAH) and ISO dates (YYYY-MM-DD). State units beside every value.

## Question records

Each entry in [relationships.yaml](data/relationships.yaml) has a unique question ID, one method path, lists of guide paths, case IDs, source IDs and price IDs. An empty list means that no record is linked for that question. Case IDs resolve to cases/en/ID.md. Source IDs resolve to the source register and price IDs to the price table.

## Content records

Catalogue schema version 2 also includes methodContracts from data/method-contracts.json. These declare language-specific intents and paths, typed input descriptors, unknown handling, review state, source references and the common decision-result schema. Input descriptors provide types and units; cross-field validity and evidence gates are defined in the method text. workflows and decisions are additional document kinds.

The data/support-content.json and data/workflows.json records are the editorial source of generated lifecycle documents. The field-data schema validates observed datasets, while templates have an explicit template state. Benchmarks contain authored expected outcomes. External AI answer logs and local arithmetic results are separate evidence types.

The generated [catalogue](catalog.json) joins data/documents.json and data/sources.json. Each record has an ID, language, version, summary, cluster, source IDs, example IDs and publication status. Language code uk denotes Ukrainian. The alternatives map provides the available editions, and related lists document IDs linked from the visible content. SHA-256 records identify the exact indexed text. Translation sourceHash values identify the English revision that was reviewed. See [maintenance](docs/maintenance.md) for regeneration and checks.

Methods carry their ID, version, authorship, revision date and review status. Approval requires the named technical reviewer and date. Guide paths identify the homeowner explanations. Case records state the location at city or district level, reported problem, findings, work and documented outcome. Missing area, cost or follow-up stays explicitly unknown.

Source records give the issuing body, title, edition or version when available, relevant section, link, access date and applicability. A manufacturer's detail applies to its specified assembly. Case reports support the described job.

Price records give the scope, unit, currency, range or starting price, inclusions, source and check date. A missing upper endpoint means an open-ended starting price. A check date establishes when the source was read. The supplier confirms current validity, taxes and exclusions in the job quote.
