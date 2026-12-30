# Migrations

Recover the source rule and test the effect at the actual destination. Three decisions.

1. **[Compatibility](https://www.hyrumslaw.com/)** (Wright). Identify which promises and observed quirks consumers depend on. Verify the deployed backend, version and execution path. A capability on a sibling backend leaves this path untested.

2. **[Differential testing](https://github.com/csmith-project/csmith)** (Yang et al.). When a source operation is missing and you need to reproduce it, isolate the governing rule. Vary inputs that distinguish competing explanations, then combine them. Implement the inferred rule deterministically where the source permits. Reserve fresh source observations to challenge it. Compare consequences through a consumer independent of the translator. Distinguish matching behavior from knowing the original implementation.

3. **[Inverses](https://www.ucl.ac.uk/~ucahmto/0005_2021/Ch2.S10.html)** (UCL). When recovery matters, test each promised direction using the consumer's equality. Look for distinct sources collapsed to the same representation. A consistent encoder and decoder can both swap two meanings. Check against an independently labeled source example even when the round trip succeeds.
