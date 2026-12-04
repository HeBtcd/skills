---
name: write-the-docs
disable-model-invocation: true
description: "Write or re-cut a project document in its established form: README, design doc, decision record (ADR), changelog, or standalone writeup from scattered threads. Use when a project needs a document drafted, an existing one synced with reality, or messy discussion distilled for outside readers."
---

# Write the Docs

Work the four moments: match the reader's job, load only the matching branch format, and edit for concise standalone clarity.

1. **[Diátaxis](https://diataxis.fr/)**: name the reader's need first (`tutorial`, `how-to`, `reference`, or `explanation`); scope to it and link the rest out. Passes when one type is recorded before drafting and out-of-scope material is linked.
2. **Branch format** (read only the one matching file): choose the matching branch, read it, and draft in that shape. Passes when exactly one branch file is opened and the rest stay unread.
   - Front page of a repo: `references/readme.md`
   - Architecture trade-offs before code: `references/design-doc.md`
   - Single decision and its forces: `references/adr.md`
   - Curated version history: `references/changelog.md`
   - Scattered threads/notes distilled for outside readers: `references/writeup.md`
3. **[Omit needless words](https://www.gutenberg.org/files/37134/37134-h/37134-h.htm)** (Strunk, rule 13): make definite positive assertions in active voice; cut words that do no work. Passes when passive constructions you can rewrite name their actor and every sentence is tagged in review as fact, instruction, or decision; untagged sentences are cut.
4. **[Every Page is Page One](https://www.everypageispageone.com/2011/08/09/every-page-is-page-one-topics-are-everywhere/)** (Baker): verify the page establishes context, stays on one level, and stands alone for a reader landing on it cold. Passes when the opening states audience, purpose, scope; detail stays level; missing context is included or linked.
