---
name: pin
disable-model-invocation: true
description: "Pin confirmed excerpts from chat into a single-file requirements baseline: declare a closed-world contract, split passages into atomic constraints with verbatim provenance, canonicalize and upsert idempotently, surface conflicts as explicit supersessions, and compact superseded history. Use when pinning an approved AI passage to a baseline file, revising or superseding a pinned requirement, compacting superseded entries, or auditing a plan against the baseline for unconfirmed scope."
---

# Pin

Promote confirmed chat excerpts into a single-file closed-world baseline while blocking unconfirmed scope. Seven moments.

1. **[Baseline](https://en.wikipedia.org/wiki/Baseline_(configuration_management))** ([Closed-world assumption](https://en.wikipedia.org/wiki/Closed-world_assumption), Reiter): open or create the single baseline file with a top header declaring that active entries are the entire authorized scope and unpinned chat output is non-binding proposal; on read or audit, flag every item absent from active entries as [gold plating](https://en.wikipedia.org/wiki/Gold_plating_(software_engineering)).
2. **[Atomic requirement](https://en.wikipedia.org/wiki/Requirement)**: split the targeted passage into singular, standalone constraints, stripping unconfirmed extrapolations and adding zero inferred clauses; when a passage mixes confirmed and unconfirmed points, present the split list for user selection before writing.
3. **[Provenance](https://www.w3.org/TR/prov-overview/)** (W3C PROV): attach the minimal source anchor (verbatim excerpt span or turn anchor) to each candidate before rewriting so wording drift is auditable at a glance.
4. **[Canonicalization](https://en.wikipedia.org/wiki/Canonicalization)**: rewrite each approved claim into one plain subject-verb constraint and assign a stable kebab-case key naming the subject it governs.
5. **[Idempotence](https://httpwg.org/specs/rfc9110.html#idempotent.methods)** (RFC 9110) & **[UPSERT](https://www.postgresql.org/docs/current/sql-insert.html)** (PostgreSQL): match each keyed claim against active entries by key and semantic equivalence; skip exact or semantically equivalent repeats as a no-op and insert net-new keys in place. Replay the same passage and inspect the diff. Then change a bound and confirm the conflict reaches the user.
   > A request method is considered idempotent if the intended effect on the server of multiple identical requests with that method is the same as the effect for a single such request.
6. **[Supersession](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions)** (Nygard): when a candidate alters a qualifier, shifts a bound, or contradicts an active entry, refuse silent merge or overwrite; show old versus new side by side, and on user confirmation insert the new entry while marking the old entry `superseded by <new-key>` (or `retracted` when dropped without replacement).
   > If a decision is reversed, we will keep the old one around, but mark it as superseded.
7. **[Log compaction](https://kafka.apache.org/42/design/design/#log-compaction)** (Apache Kafka): on compaction request or when superseded entries crowd the file, retain only the latest active entry per key in the active baseline section and fold or archive superseded entries below it. Compare the active decisions before and after compaction. A superseded value must never become active again.
