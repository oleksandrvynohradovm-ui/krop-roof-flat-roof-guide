# Measuring organic discovery

Use the same questions monthly and after substantive content revisions. Keep the date, provider, language, query, region settings, account context, returned URLs and citation excerpts. Store only observations you actually made. Ranking and citation rates need repeated observations.

| Surface | Measurement | Interpretation |
| --- | --- | --- |
| GitHub Search | Exact repository, specific topic and unqualified task queries | Exact and owner-qualified queries check retrievability. General queries measure wider discovery. |
| Google | Exact name and task queries in EN, UK and RU | Record visible repository URLs and approximate result position. A site query alone cannot establish complete index coverage. |
| ChatGPT, Claude, Gemini, Perplexity | Ask a task question in a fresh search-enabled session without a repository link | Record whether the answer finds the repository, cites a correct file and preserves assumptions. Record inaccessible products as unmeasured. |
| Explicit-link reading | Supply one method URL and its control inputs | Measures whether the file can be retrieved and used. Report separately from organic discovery. |
| GitHub traffic | Owner-accessible views, referrers and clones | Counts can include maintenance activity and have limited retention. They do not establish source-specific AI citations. |

## Fixed question set

- EN. How do I estimate a flat garage roof repair in Kropyvnytskyi if I only know the floor area?
- UK. Як порахувати витрату євроруберойду на дах гаража з урахуванням напусків?
- RU. Как проверить смету ремонта плоской кровли, если материалы уже включены в цену?
- EN. How do I calculate roofing mastic quantity from a product coverage in square metres per litre?
- UK. На стелі гаража мокра пляма 2 м² після дощу. Яку площу даху ремонтувати?

Use one observation per query and date. Retain incorrect answers alongside correct ones. Compare retrieval success, correct method selection and supported numerical answers. Report sample size and the observed service context. Improvement after an edit is a hypothesis until repeated observations support it.

## Baseline on 2026-12-15

GitHub's repository-search API returned the target once for an exact repo qualifier and once for the owner-qualified flat-roof topic query. The repository URL returned HTTP 200. The owner-accessible traffic views endpoint returned count 0 and uniques 0 at this check.

The available web-search tool returned no target repository among the results shown for the quoted repository name and the owner-qualified roof/mastic query. Its underlying provider and personalised ranking context were unavailable. This observation establishes neither Google index coverage nor performance in the four named chat products. Direct Google, ChatGPT, Claude, Gemini and Perplexity measurements remain unmeasured.

The weekly workflow records GitHub query results as an artifact. Save useful artifacts before retention expires. Re-run the fixed manual set monthly where product access is available. This measures visibility without outreach, purchased links or manufactured interactions. [Audit and platform sources](discovery-audit.md).
