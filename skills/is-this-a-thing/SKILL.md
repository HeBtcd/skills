---
name: is-this-a-thing
disable-model-invocation: true
description: "Find the established name and original source of a concept, rule, or practice. Use when an idea may already exist under a standard name, including before writing a new Skill or building an unfamiliar capability from scratch."
---

# Is This a Thing?

State what the mechanism does in plain words, then search the fields likely to have studied it and match those properties against primary sources — the same check before building something unfamiliar ([Fogel, "look around", *Producing Open Source Software*](https://producingoss.com/)).

Classify the fit as the weakest class the evidence supports — never the most flattering: exact match, special case, partial overlap, loose analogy, or multi-concept synthesis with no single name. If search finds nothing, report "not found", never "brand new." Return the established name, its primary source, and how the user's version differs.

The examiner's vocabulary is [prior art](https://www.law.cornell.edu/uscode/text/35/102): the corpus that can defeat a novelty claim, searched before claiming new. The fit classes map onto patent judgment — exact match is anticipation (35 U.S.C. §102: "patented, described in a printed publication, or in public use, on sale, or otherwise available to the public"), and combinations that would have been obvious to a practitioner with ordinary skill are obviousness ([§103](https://www.law.cornell.edu/uscode/text/35/103): "obvious...to a person having ordinary skill in the art").
