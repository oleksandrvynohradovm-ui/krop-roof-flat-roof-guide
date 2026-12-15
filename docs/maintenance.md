# Maintaining the catalogue and translations

Document metadata lives in data/documents.json. Source records live in data/sources.json. The generated catalogue includes visible titles, language, ID, version, dates, status, source IDs, summary, topic cluster, worked-example IDs, content hashes and GitHub/raw URLs. Its alternatives map groups the available language versions.

Use Node.js 22 and npm ci for maintainer validation. Ajv validates the JSON schemas as a development dependency. Customers use the written methods directly in a conversation.

```sh
node scripts/catalog.mjs --write
node scripts/catalog.mjs
npm ci
npm run check
node scripts/check-external.mjs
```

The first command regenerates both indices deterministically. The next checks committed indices against current content. Validation covers catalogue coverage, unique IDs per language, source references, metadata fields, local Markdown targets and heading anchors. English paths remain stable.

Translations are adapted editions of the same method or article, with the same scope and numerical logic. A sourceHash records the exact English revision reviewed for that translation. The validator fails when that revision changes or the declared version and example IDs differ. After revising the translation, explicitly record the new source hash and version. Regenerating the catalogue alone cannot acknowledge a stale translation. Language quality and technical correctness still require editorial review.

The content workflow runs on push and pull request. Weekly and manual runs additionally check external URLs in Markdown and the source register with timeouts and one retry. The external-links-report artifact records failures, redirects and fetch restrictions. A failed external check fails its job and the overall run. Successful HTTP responses establish access at check time. A maintainer must assess source changes and applicability.

On 2026-12-15 the Sweetondale server omitted its intermediate certificate. The verified public intermediate in scripts/certificates supplies the missing chain for the workflow through NODE_EXTRA_CA_CERTS. Certificate and hostname checks stay enabled. Review the certificate record before replacement.

The lifecycle content is maintained in data/support-content.json and data/workflows.json and rendered by node scripts/render-support.mjs. Its --check mode verifies committed output. Review all three language entries after a substantive edit. The renderer detects an unchanged translation body when the English source changes, and plans output before writing. Regenerate contracts with node scripts/build-contracts.mjs, then regenerate the catalogue and run the test suite. Benchmark fixtures are authored in scripts/build-benchmark.mjs; fixed expected outputs are independent of scripts/calculations.mjs. The data-template builder preserves existing production arrays.

The workflow has read-only repository permissions and pinned action revisions. The generated index is committed with content. Review changes to the pinned revisions periodically. This keeps index changes reviewable in the same commit as the documents.

Read the [discovery audit](discovery-audit.md) and [visibility measurement protocol](visibility.md) when interpreting search observations.
