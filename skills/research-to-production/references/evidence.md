# Finding and checking evidence

Start with the missing capability. Substitute your own terms for the bracketed examples below.

| Decision | Look here first | Common pitfalls |
| --- | --- | --- |
| Engines, content creation tools, and character assets | Built-in examples for the target version, official plugin source, Fab, Blender Extensions, production talks, editable source assets | Prerendered footage cannot establish real-time quality. Successful import says little about editing, rigging, or redistribution rights. |
| Libraries and infrastructure | Project lockfiles, standard libraries, maintained upstream projects, usage examples, upgrade guides, deployment retrospectives | Identical package names can hide different maintainers. Current docs may describe features newer than the installed version. |
| Algorithms and models | Papers, author implementations, terms for weights and datasets, independent reproductions, failure cases | Several summaries of one paper count as one source. Code licenses may exclude weights and assets. |
| Commercial tools and services | Official support matrices, import and export paths, pricing, contract terms, shutdowns and migrations | A trial export may carry commercial restrictions or require an online service to reproduce. |

## Narrow the search

Discover options with "[desired output] [industry term] [production case study]". Find the shortest integration path with "[component] [version] [specific API] example". Look for counterexamples with "[format] [target version] regression / unsupported / migration". For leading candidates, trace at least one real consumer and verify which feature they use. If evidence is old, check what changed between versions.

Avoid collapsing every factor into a weighted score. Popularity cannot resolve incompatible distribution terms. If you rely mainly on an author's demo, specify the exact behavior to reproduce. When official examples cover a related task, identify the missing input or output and a test that exposes the difference.

## Assessing maturity

Account for ecosystem, project age, and audience. Check the original repository. A mirror, fork, or entire toolkit can obscure adoption of a specific component. Look for downstream users still on the relevant version, release and compatibility history, and maintainer responses to failures. Separate references from production candidates and explain the decisive evidence or gap.

- If comparable libraries have thousands of stars, keep a project with a handful of stars and only an author demo as a reference. A passing local example alone does not justify a production dependency.
- Reject an archived version that lacks target support, even if popular. Keep the same standard for less popular alternatives. Check native features, maintained upstream projects, or commercial tools.
- A niche official adapter with few stars can qualify when the same version has production use and passes project tests. Document the evidence. Official examples establish only the behavior they exercise.
- Mark unavailable star counts as unknown. For commercial products, standard libraries, and built-in plugins without GitHub repositories, use support timelines, real customers or downstream users, official maintenance, and direct tests. Missing data does not mean zero stars.

## Conflicting evidence

State the limits in one sentence. For example, “The vendor supports head-only fitting, but the installed example fits the head and body together. We still need to test whether this bust retains its eyelid contours.” Reading code can confirm an entry point exists. Output quality requires testing. Update the recommendation when new evidence changes the decision and retain the reason.
