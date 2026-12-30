# Module boundaries and coupling

Pick a change that previously spread across modules. Name what must vary independently and what must stay fixed, including failure behavior and cost.

Before adding [indirection](https://www2.dmst.aueb.gr/dds/pubs/inbook/beautiful_code/html/Spi07g.html), identify the constraint it removes and the new responsibility it creates. A [distinct abstraction](https://stanford.edu/~ouster/cgi-bin/aposd.php) can hide a volatile dependency or enforce a guarantee. Try removing a pass-through layer. Keep it if removing it makes callers responsible for that guarantee.

When propagation is hard to trace, build a [design matrix](https://www.axiomaticdesign.com/wp-content/uploads/icad2002_021.pdf). Put requirements in rows and design choices in columns. Mark which requirements each choice affects. Independent changes can be made in isolation. A triangular pattern after reordering suggests an order that avoids rework. For a cycle, look for a shared decision that can be split without losing a requirement.

For example, if changing a retry policy also changes the invoice identifier, separate the logical payment from each transport attempt. Replay a timeout after a successful charge. Confirm that the retry schedule can change while the charge stays unique. Check the opposite direction too. A new identifier format should leave retry timing alone.

Compare viable boundaries on the original change, the guarantees callers retain, and the cost of maintaining them. Prefer the simpler arrangement that reliably meets all requirements.
