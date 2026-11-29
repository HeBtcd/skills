---
name: decouple
description: "Restructure a system's modules and layers so each functional requirement answers to its own design parameter. Use when deciding where boundaries go, when an impossible goal might yield to one more level of indirection, when auditing hidden coupling in a dependency structure, or when judging whether a layer earns its place."
---

# Decouple

Structure work for a system's boundaries: licensing new layers, qualifying them, testing what results. Three moments, in the order the work meets them.

## Indirection: the license to add a layer

David Wheeler's aphorism as Spinellis records it in [Beautiful Code, chapter 17 "Another Level of Indirection"](https://www2.dmst.aueb.gr/dds/pubs/inbook/beautiful_code/html/Spi07g.html):

> All problems in computer science can be solved by another level of indirection

> But that usually will create another problem.

The absurd goal first asks whether a middle layer dissolves it; if one is not enough, add two. The completion is the counterexample budget: a layer that eliminates no real problem merely relocates one.

## Different layer, different abstraction: the entrance exam

Ousterhout, [A Philosophy of Software Design](https://stanford.edu/~ouster/cgi-bin/aposd.php), chapter 7 "Different Layer, Different Abstraction".

A candidate layer earns its place only by shifting the abstraction: adjacent layers must not carry the same one. A pass-through layer forwards calls without changing what they mean; it is interpretation living in code structure, itself the new problem Wheeler warns of. Merge adjacent layers that share one abstraction, split a layer that silently carries two.

## The design matrix: the structural test

Suh's independence axiom, [The Independence Axiom](https://www.axiomaticdesign.com/wp-content/uploads/icad2002_021.pdf) (1990):

> Maintain the independence of functional requirements.

List the functional requirements, list the design parameters, fill the grid `{FR} = [A]{DP}`: diagonal is uncoupled, lower-triangular is decoupled, full is coupled, and only the first two pass. The fully coupled system is the old pirate ship, cannons welded to the hull: aiming means turning the whole ship, while the rotating turret is what decoupling looks like. For cells that fail, the first corollary prescribes the fix, [decoupling of coupled design](https://www.axiomaticdesign.com/wp-content/uploads/icad2000_056.pdf): separate the parts whose requirements have become interdependent. Among arrangements that pass, the information axiom picks the winner: least information content, highest probability of success. When the grid only passes after requirements or parts are deleted, the deletion comes first and this test judges what remains.
