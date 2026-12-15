# Search and retrieval audit

Baseline commit 4c57173, checked 2026-12-15. Scope is the public GitHub repository. Search visibility is an outcome to measure. Its public content, navigation and repository metadata are under the maintainer's control.

| Finding | Evidence at baseline | Priority | Implementation |
| --- | --- | --- | --- |
| Language gap | English documents and description only | High | Add Ukrainian (uk) and Russian (ru) customer methods and navigation. |
| No catalogue | relationships.yaml links questions, but lacks document URLs, content hashes and translation state | High | Maintain document metadata and generate a JSON catalogue and Markdown index. |
| No automated maintenance | No Actions workflows or scripts | High | Validate links, metadata, examples, catalogue freshness and translation source revisions. |
| Trust gap | All methods explicitly await named technical approval | High | Preserve status and distinguish primary-source claims, reported practice and synthetic examples. |
| Source scope | Lap detail comes from a particular manufacturer's assembly; mastic coverage from a named formulation | High | Keep each figure tied to that source and require a matching job specification. |
| Missing glossary | Terms are spread across homeowner guides | Medium | Add a source-linked terminology reference and route enquiries by task. |
| Discovery metadata | Four broad topics and English-only description | Medium | Use specific roofing, estimation and waterproofing topics and multilingual entry points. |
| Visibility baseline | No recorded comparable measurements | Medium | Store dated queries, source URLs, observed results and unmeasured channels explicitly. |

## Decisions supported by documentation

GitHub repository search uses name, description and topics by default. README content can be targeted with in:readme. Put the core tasks and region in the entry text and repository metadata. [GitHub search documentation](https://docs.github.com/en/search-github/searching-on-github/searching-for-repositories)

Google recommends useful original content and ordinary search accessibility. A repository catalogue serves navigation and data reuse. It provides no special eligibility or ranking entitlement. [Google AI search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)

OpenAI distinguishes search crawling from model training. Claude and Perplexity describe their own search agents. On github.com, host-level robots policies and HTML headers are controlled by GitHub. Record fetch problems and the URL variant used during measurement. [OpenAI crawler documentation](https://developers.openai.com/api/docs/bots), [Anthropic crawler documentation](https://privacy.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler), [Perplexity crawler documentation](https://docs.perplexity.ai/docs/resources/perplexity-crawlers)

Google distinguishes Search from other generative AI uses. Monitor Google Search and Gemini separately. [Google controls](https://developers.google.com/search/docs/fundamentals/gen-ai-controls)

## Thematic map and remaining content gaps

- Measurements and quantities. Roof plan area, field/upstand separation, membrane cuts, mastic consumption and units.
- Budget and procurement. Dated regional price basis, turnkey inclusions and estimate checking.
- Symptoms and diagnosis. Observation records, water entry routes and inspection boundaries.
- Assemblies and materials. Junctions, membrane designations and product-specific compatibility.
- Reported experience. Three source-linked cases with explicit gaps in area, cost and follow-up.

A generic design model for drainage capacity, structural loading, insulation or fire performance needs a defined roof assembly, applicable normative source and qualified review. These are research gaps. Existing examples alone cannot establish design requirements. Existing case reports have no documented follow-up measurements. No performance study or expert credential is inferred from them.

## Licensing and publication

LICENSE.md remains unchanged. Translation and source verification do not confer technical approval. The repository is useful for preparing questions and reproducing bounded estimates while site-specific design and final quotes require their stated inputs.
