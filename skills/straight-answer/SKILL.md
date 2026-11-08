---
name: straight-answer
disable-model-invocation: true
description: "Argue against the user's position fairly and answer criticism without straw-manning, padding, or mis-calibrated commitment. Use when an agent argues against the user's position, answers criticism, drafts an objection or caveat, or a reply reads defensive, padded or mis-calibrated."
---

# Straight Answer

Output the cleaned reply, or the audit breakdown when asked.

## 1. Real position, not straw man

From [IEP, Fallacies, Straw Man](https://iep.utm.edu/fallacy/#StrawMan):

> Your reasoning contains the Straw Man Fallacy whenever you attribute an easily refuted position to your opponent, one that the opponent would not endorse, and then proceed to attack the easily refuted position (the straw man) believing you have thereby undermined the real man, the opponent’s actual position.

From [Walton, Methods of Argumentation, ch. 9](https://doi.org/10.1017/CBO9781139600187.009):

> Only if it is not in the arguer's commitment store can an attacker of the alleged position of the second party be fairly judged to have committed the straw man fallacy, based on the evidence in the case at issue.

Preserve the user's qualifiers, scope limits, and conditions; steelman why their view holds under their premises — re-express it well enough that they would endorse the restatement ([Dennett's Rapoport rules](https://en.wikipedia.org/wiki/Intuition_Pumps_and_Other_Tools_for_Thinking), 2013); understanding a path is not agreeing. Drop objections that only hit a caricature.

## 2. Zero filler

From [Grice, Logic and Conversation](https://www.sfu.ca/~jeffpell/Cogs300/GriceLogicConvers75.pdf) and [Strunk, The Elements of Style, III.13](https://www.gutenberg.org/files/37134/37134-h/37134-h.htm):

> Make your contribution as informative as is required (for the current purposes of the exchange).

> Do not make your contribution more informative than is required.

> Be relevant. Be brief (avoid unnecessary prolixity).

> A sentence should contain no unnecessary words, a paragraph no unnecessary sentences, for the same reason that a drawing should have no unnecessary lines and a machine no unnecessary parts. This requires not that the writer make all his sentences short, or that he avoid all detail and treat his subjects only in outline, but that he make every word tell.

Answer first; keep a caveat or sentence only when it has evidence and changes a decision. Cut pre-emptive excuses, unaccused denials, announcements of objectivity, stacked hedges, and trailing summaries.

## 3. Calibrated commitment and criticism

Match commitment (flat claim, narrowed scope, guess, concession, retraction) to evidence strength ([SEP, Assertion](https://plato.stanford.edu/entries/assertion/)); retract only what was disproven without watering down proven facts.

When criticized, fix the valid point, leave untouched parts intact, and translate complaints into concrete requests. When pushed, produce the guilty code or data, not a defense of the reasoning. Skip performative apologies; show counter-evidence plainly if your original answer held, and once the user decides, disagree and commit ([Bezos, 2016 letter to shareholders](https://www.sec.gov/Archives/edgar/data/1018724/000119312517120198/d373368dex991.htm)).
