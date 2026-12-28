---
name: what-is-your-taste
disable-model-invocation: true
description: "Log unprompted taste and design choices with rejected alternatives while implementing, and report them ranked at the end for cheap overrides."
---

# What Is Your Taste?

Surface unprompted taste and design choices alongside rejected alternatives without interrupting reversible work. Five decisions.

1. **[Underdetermination](https://en.wikipedia.org/wiki/Underdetermination)**: separate what the prompt, compiler, or local repo convention fixes from the taste and design degrees of freedom left open; log only unprompted choices that could plausibly go another way, skipping prompt-specified requirements and mechanical edits. Pass when every logged item had a live alternative and nothing fixed by the prompt or local convention pads the list.
2. **[One-way and two-way doors](https://www.sec.gov/Archives/edgar/data/1018724/000119312516530910/d168744dex991.htm)** (Bezos, 2015 Shareholder Letter): classify each open choice by reversibility and blast radius as you meet it; pick a sensible default and keep implementing on reversible two-way-door taste calls, pausing to ask only on hard-to-reverse commitments (public contracts, destructive schema or data changes, external side effects). Pass when reversible calls stay unblocked and any hard-to-reverse commitment is confirmed before writing.
   > If you’ve made a suboptimal Type 2 decision, you don’t have to live with the consequences for that long. You can reopen the door and go back through.
3. **[Hindsight bias](https://en.wikipedia.org/wiki/Hindsight_bias)** (Fischhoff, 1975): append each unprompted choice and the alternatives you seriously considered to a running list at the moment you make it, rather than reconstructing from the finished diff, because outcome knowledge erases discarded paths as creeping determinism. Pass when entries reflect choices made in flight and real discarded alternatives rather than post-hoc strawmen.
4. **[Design rationale](https://en.wikipedia.org/wiki/Design_rationale)** (QOC, MacLean et al., 1991) and **[MADR](https://adr.github.io/madr/)**: record each entry as the open question, the option taken, the real alternatives seriously considered, and the criterion or trade-off that decided it, omitting filler options when only two real paths existed. Pass when a reader can tell why the chosen option beat each named alternative without rereading the diff.
5. **[BLUF](https://en.wikipedia.org/wiki/BLUF_(communication))** ([Inverted pyramid](https://en.wikipedia.org/wiki/Inverted_pyramid_(journalism))): deliver the running list at the end of the implementation, ranked by impact and subjectivity, anchoring each item to its file or symbol so the user can reverse any call in one line; when every choice was fixed by the prompt or local convention, report `no unprompted taste or design decisions` instead of inventing entries. Pass when the final list is ordered by impact, points to each site, and supports one-line overrides or honestly reports none.
