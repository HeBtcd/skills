# Migrations

## Choose the reference

When several consumers already share a contract, try one unchanged against the destination before designing a new interface. Pick the version and behavior they actually depend on. Compare the cost of honoring that contract with the cost of changing its consumers.

Use an independent [conformance suite](https://source.android.com/docs/compatibility/cts) or a reference implementation to expose missing behavior. Keep unsupported cases and local requirements visible. Passing a suite covers what it exercises. A behavior callers rely on may even be an [undocumented quirk](https://www.hyrumslaw.com/).

## Recover a missing rule

Compare equivalent inputs and histories through the deployed paths. Look for the first difference that changes an outcome, including a failure or side effect. Vary inputs that distinguish competing explanations. Check the inferred rule against fresh observations independent of the translator.

If the same translation recurs, see what a shared definition can generate. Check the result with evidence outside that definition. Two generated sides can agree on the same mistake.

## Check the promised direction

For recovery, look for distinct originals that collapse into one result. For target coverage, find a source witness for each required outcome. Even a perfect round trip can swap two meanings in both directions. Check an independently labeled example.
