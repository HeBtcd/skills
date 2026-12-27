---
name: decouple
disable-model-invocation: true
description: "Restructure a system's modules and layers so each functional requirement answers to its own design parameter. Use when deciding where boundaries go, when an impossible goal might yield to one more level of indirection, when auditing hidden coupling in a dependency structure, or when judging whether a layer earns its place."
---

# Decouple

Audit boundaries in the order work meets them: license layers, qualify them, test the structure. Three moments.

1. **[Indirection: the license to add a layer](https://www2.dmst.aueb.gr/dds/pubs/inbook/beautiful_code/html/Spi07g.html)**: Apply David Wheeler's aphorism as Spinellis records it in Beautiful Code chapter 17 "Another Level of Indirection": before adding a layer, name the absurd goal it dissolves, the real problem it removes, and the new problem it creates; reject layers that trade a problem for itself. Passes when each added layer cites the removed problem and the newly introduced cost, with no problem traded for itself.
   > All problems in computer science can be solved by another level of indirection
   > But that usually will create another problem.
2. **[Different layer, different abstraction: the entrance exam](https://stanford.edu/~ouster/cgi-bin/aposd.php)**: Apply Ousterhout, A Philosophy of Software Design, chapter 7 "Different Layer, Different Abstraction": require each candidate layer to shift the abstraction compared with its adjacent layers. Merge or remove pass-through layers that merely forward calls without changing meaning; split a layer silently carrying two abstractions. Passes when every retained layer changes abstraction relative to its neighbors and no pass-through layer remains.
3. **[The design matrix: the structural test](https://www.axiomaticdesign.com/wp-content/uploads/icad2002_021.pdf)**: Apply Suh's independence axiom in The Independence Axiom (1990): list functional requirements, list design parameters, and fill `{FR} = [A]{DP}`. Classify diagonal as uncoupled, lower-triangular as decoupled, and full as coupled; only the first two pass. Use the pirate-ship diagnostic: if aiming a cannon means turning the whole hull, coupling remains; a rotating turret is decoupled. For failing cells, apply the first corollary, [decoupling of coupled design](https://www.axiomaticdesign.com/wp-content/uploads/icad2000_056.pdf): separate parts whose requirements have become interdependent. Among passing arrangements, apply the information axiom: choose least information content and highest probability of success. If the grid passes only after requirements or parts are deleted, delete first and rerun the matrix on what remains. Passes when matrix is complete, labeled diagonal/lower-triangular/full, no coupled cell lacks a separation or deletion action, and the winner records information content.
