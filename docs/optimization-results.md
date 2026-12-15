# Repository discovery implementation results

Completed on 2026-12-15. Baseline was commit 4c57173. The changes are recorded in logical commits for the audit, catalogue and automation, multilingual content, discovery entry points, and monitoring.

## What changed

The README routes six customer tasks and groups the information into measurements, budget, diagnosis, assemblies and reported experience. Description and twelve repository topics describe the actual subject and region. The repository now has 54 catalogued documents: eight methods, six guides, three case reports and one terminology reference, each available in English, Ukrainian and Russian. Existing English URLs are preserved.

The machine-readable catalogue joins document records and primary-source records. It contains summaries, review status, versions, dates, source references, worked-example IDs, related-document IDs, language alternatives, SHA-256 content hashes and direct/raw URLs. A generated Markdown catalogue exposes the same collection to readers. Visible document records give language navigation and provenance inside each article.

The Ukrainian and Russian editions are adapted to the same inputs, scope and calculation logic. Automated source-hash checks detect an English revision requiring translation review. Version and declared example IDs must match. These checks establish revision consistency. Editorial language review remains necessary.

## Verification

Seven local regression checks passed: six-task catalogue coverage, bad heading targets, duplicate document records, stale translation revisions, missing sources, missing language editions and control arithmetic. All local Markdown targets and heading fragments passed. The generated catalogue matched the committed metadata and document content.

Control calculations retained 33 m² of membrane for a 30 m² garage with the specified six side laps, 12 kg of mastic for the two-coat synthetic example, three 5 kg packs, 4 L at 0.5 m²/L, 24,000 UAH for 30 m² at 800 UAH/m², and outward rounding of 125.625–126.875 UAH to 125–127 UAH. The mastic coverage example explicitly states its manufacturer's 2 mm wet-thickness condition.

External checking found the previous Sweetondale PDF URL had moved. The current address was obtained from the manufacturer's instruction index. The updated primary addresses returned successful responses locally using the available TLS trust stores. The Linux runner reported an unverified certificate chain for Sweetondale. The monitoring report preserves the error and produces a warning. Access checks cannot establish unchanged technical content or source applicability.

The [complete manual GitHub Actions run](https://github.com/oleksandrvynohradovm-ui/krop-roof-flat-roof-guide/actions/runs/49625279992) completed successfully. It checked 17 distinct external addresses; 16 returned successful responses and the Sweetondale TLS limitation was recorded as a warning. The [stored Linux report](measurements/external-linux-2026-12-15.json) preserves the actual outcomes.

GitHub Actions performs local validation on push and pull request. Manual and weekly runs check external links and collect GitHub search observations. The actions are pinned to verified commit revisions and use read-only repository permissions. See the [maintenance instructions](maintenance.md) for commands and interpretation.

## Search observations

The [stored GitHub baseline](measurements/github-2026-12-15.json) includes the exact query, HTTP outcome, sample size and observed position. At this observation the target was first among nine results for roofing mastic in:readme and first among one result for euroruberoid in:readme. These queries predate the final publication of this optimisation and do not establish a causal improvement.

The available web-search tool returned no target among the results shown for the tested exact-name and owner-qualified queries. Direct measurements in Google, ChatGPT, Claude, Gemini and Perplexity remain unmeasured. The [fixed query protocol](visibility.md) describes how to add comparable observations. No visibility or citation guarantee is inferred from catalogue structure.

## Remaining limits

The methods retain draft status and the cases remain source-reported. A named roofer's approval, production measurements and post-repair follow-up were never inferred. Source-specific installation values require the matching assembly. National-code design checks for structural loads, drainage, fire performance or thermal design remain outside the existing worksheets. They need defined project inputs, applicable normative documents and qualified review before a design method is published.

GitHub controls host robots policies, response headers and rendered HTML. Catalogue metadata supports extraction and navigation. Search eligibility and citation decisions remain with the external providers. Translation hashes cannot establish linguistic or technical accuracy.

LICENSE.md is byte-for-byte unchanged from the baseline in Git. Existing reuse restrictions continue to apply. The repository contains source-linked case summaries and an original schematic. Photograph reuse permissions remain unconfirmed. Search Console ownership, analytics and paid search services were not required for these repository changes.
