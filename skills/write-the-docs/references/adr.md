# Branch: Architecture Decision Record (ADR)

Michael Nygard, [Documenting Architecture Decisions](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions):

> Each record describes a set of forces and a single decision in response to those forces.

> If a decision is reversed, we will keep the old one around, but mark it as superseded. (It's still relevant to know that it *was* the decision, but is *no longer* the decision.)

Keep 1 to 2 pages per significant decision under `doc/arch/adr-NNN.md`:
1. **Title**: short noun phrase.
2. **Status**: `proposed`, `accepted`, `deprecated`, or `superseded` (never silently edit reversed decisions).
3. **Context**: value-neutral technological, political, social, and local forces in tension.
4. **Decision**: active voice (`"We will ..."`).
5. **Consequences**: all resulting context, positive and negative.
