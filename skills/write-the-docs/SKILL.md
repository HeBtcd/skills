---
name: write-the-docs
disable-model-invocation: true
description: "Write or edit project documentation. Use when writing a README, design doc, or module doc."
---

# Write the Docs

## Voice and structure

Lead with what the reader needs to decide. Follow the [Google developer documentation style guide’s highlights](https://developers.google.com/style/highlights): second person ("you") and active voice, conditions before instructions, sentence-case headings, numbered lists for sequences, description lists for key-value pairs, unambiguous dates, and no pre-announced unshipped features. Introduce each noun before its pronoun and keep them adjacent — long documents strain pronoun reference ([Google Technical Writing One](https://developers.google.com/tech-writing/one)). Defer spelling, punctuation, and contractions to the repo's convention.

## Module docs and records

From the [Google timeless documentation page](https://developers.google.com/style/timeless-documentation) and [Nygard, Documenting Architecture Decisions](https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions), Decision:

> In contrast, timeless documentation focuses on how the product works right now—not on how it has changed from previous versions, and not how it might change in the future.

> If a decision is reversed, we will keep the old one around, but mark it as superseded.

Keep rollout stages and future plans in task or issue trackers, not module docs; append new decision or task entries rather than rewriting history, and leave decision records to their owners. When the material or audience the document needs is missing or conflicting, name the gap and sync with the user instead of guessing.
