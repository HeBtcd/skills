---
name: write-the-docs
disable-model-invocation: true
description: "Write or re-cut a project document in its established form: README, design doc, decision record (ADR), changelog, or standalone writeup from scattered threads. Use when a project needs a document drafted, an existing one synced with reality, or messy discussion distilled for outside readers."
---

# Write the Docs

A project document is a promise to a reader who was not in the room. Match the job, load only the matching branch format, and edit for concision and standalone clarity.

1. **[Diátaxis](https://diataxis.fr/)**: name the reader's need first (`tutorial`, `how-to`, `reference`, or `explanation`) to fix scope and link everything else out.
2. **Branch format** (read only the one matching file):
   - Front page of a repo: `references/readme.md`
   - Architecture trade-offs before code: `references/design-doc.md`
   - Single decision and its forces: `references/adr.md`
   - Curated version history: `references/changelog.md`
   - Scattered threads/notes distilled for outside readers: `references/writeup.md`
3. **[Omit needless words](https://www.gutenberg.org/files/37134/37134-h/37134-h.htm)** (Strunk, rule 13): make definite positive assertions in active voice; cut words that do no work.
   > Vigorous writing is concise. A sentence should contain no unnecessary words, a paragraph no unnecessary sentences, for the same reason that a drawing should have no unnecessary lines and a machine no unnecessary parts.
4. **[Every Page is Page One](https://www.everypageispageone.com/2011/08/09/every-page-is-page-one-topics-are-everywhere/)** (Baker): verify the finished page establishes its own context, stays on one level, and stands alone for a reader landing on it cold.
