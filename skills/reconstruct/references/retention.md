# Retention

Decide which facts must survive before information is lost. Three decisions.

1. **[Data processing inequality](https://people.lids.mit.edu/yp/homepage/data/simple-ima.pdf)** (Polyanskiy and Wu). Trace a required distinction from its first observable point to the future reader. Include sampling gaps, ordering, expiry and independent side information. Identify the last opportunity to preserve it before an irreversible operation.

2. **[View determinacy](https://dbucsd.github.io/paperpdfs/2005_7.pdf)** (Segoufin and Vianu). Try to construct two legal histories agreeing on everything the reader will retain but requiring different answers. For example, one submission and a duplicate may end on identical screens. If they collide, preserve the distinguishing evidence when authorized. For a recovery guarantee, derive the answer from surviving inputs over the promised domain.

3. **[Cache invalidation](https://raw.githubusercontent.com/munificent/game-programming-patterns/master/book/dirty-flag.markdown)** (Nystrom). Separate unique evidence from derived views. Before replacing either, try recovery with only the resources available after replacement. Change a dependency and verify the reader sees the correct revision. Limit claims about unknown future questions to distinctions the retained representation preserves.
