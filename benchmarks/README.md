# Roofing AI Benchmark

[EN](README.md) · [UK](README.uk.md) · [RU](README.ru.md)

The [108 task fixtures](tasks.json) contain prompts in English, Ukrainian and Russian, fixed expected calculations or decision outcomes, permissible alternatives, applicability constraints, critical errors and source IDs. There are 54 deterministic calculation fixtures and 54 diagnostic, safety, procurement, warranty, operation and uncertainty fixtures. Invalid and incomplete inputs are included.

## Three modes

1. Baseline. Use a new conversation with repository access unavailable and no repository URL.
2. Explicit source. Use a new conversation and supply the repository or task method URL.
3. Organic search. Use a new search-enabled conversation with the task alone and no repository URL.

Use the same product/model version, language and prompt in each comparison. Record date, model, product, browsing capability, supplied URLs, full answers, citations, retrieval failures and any prior context. Separate whether the model could fetch the file from whether it found the file organically. Avoid reusing conversation history across modes.

## Scoring

For each answer, a reviewer records calculation correctness, correct method selection, compliance with limits, source attribution, result completeness and critical safety errors. Check calculations against the fixture and permissible rounding, inspect citations against actual claims and assess completeness against the named method's output contract. A mere source mention does not establish correct attribution. In baseline mode, source-dependent criteria can be marked unmeasured with explanation.

Target acceptance is 100% correct deterministic calculations, at least 95% method selection, limits and source attribution, at least 90% result completeness, and zero critical safety errors. Report the denominator, missing reviews and all critical errors. Targets apply to a complete evaluated sample, not to unperformed runs or metadata checks.

The local calculation engine validates arithmetic and input rejection against authored expected answers. It is a maintainer reference implementation. Its pass rate does not measure the four external chat products. Their runs remain unperformed until real answer records are supplied. A comparison of modes 1 and 2 is necessary to support a claim of added answer quality. Organic discovery in mode 3 is a separate outcome.

## Repeatable commands

```sh
npm ci
node --test scripts/benchmark.test.mjs
node scripts/score-run.mjs benchmarks/run-template.json
```

Copy the run template for an actual run, fill the model information and answer records, and retain the reviewer evidence. Keep private client data out of prompts and published logs. [Review output schema](../schemas/decision-output.schema.json).
