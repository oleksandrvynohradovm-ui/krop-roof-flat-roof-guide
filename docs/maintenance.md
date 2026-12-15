# Maintaining the catalogue and translations

Document metadata lives in data/documents.json. Source records live in data/sources.json. The generated catalogue includes visible titles, language, ID, version, dates, status, source IDs, summary, topic cluster, worked-example IDs, content hashes and GitHub/raw URLs. Its alternatives map groups the available language versions.

Use Node.js 22 to run the maintenance commands. There are no package dependencies.

```sh
node scripts/catalog.mjs --write
node scripts/catalog.mjs
node --test scripts/catalog.test.mjs
node scripts/check-external.mjs
```

The first command regenerates both indices deterministically. The next checks committed indices against current content. Validation covers catalogue coverage, unique IDs per language, source references, metadata fields, local Markdown targets and heading anchors. English paths remain stable.

Translations are adapted editions of the same method or article, with the same scope and numerical logic. A sourceHash records the exact English revision reviewed for that translation. The validator fails when that revision changes or the declared version and example IDs differ. After revising the translation, explicitly record the new source hash and version. Regenerating the catalogue alone cannot acknowledge a stale translation. Language quality and technical correctness still require editorial review.

The content workflow runs on push and pull request. Weekly and manual runs additionally check external URLs in Markdown and the source register with timeouts and one retry. The external-links-report artifact records failures, redirects and fetch restrictions. A failed external check produces a workflow warning and a report for review. Local content validation remains a required failing check. Successful HTTP responses establish access at check time. A maintainer must assess source changes and applicability.

On 2026-12-15 the current Sweetondale PDF returned HTTP 200 under Windows certificate verification, while the Linux runner could not verify the server certificate chain. The report preserves that TLS error. TLS verification stays enabled. This is an accessibility limitation for clients with different trust stores.

The workflow has read-only repository permissions and pinned action revisions. The generated index is committed with content. Review changes to the pinned revisions periodically. This keeps index changes reviewable in the same commit as the documents.

Read the [discovery audit](discovery-audit.md) and [visibility measurement protocol](visibility.md) when interpreting search observations.
