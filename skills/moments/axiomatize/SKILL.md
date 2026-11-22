---
name: axiomatize
disable-model-invocation: true
description: "Axiomatize a system: lay its use cases out as coordinates, derive the fewest axioms that decide every cell, and compile each axiom into an invariant. Use when founding a project's principles, when a requirement or use case arrives that the principles must decide, or when an axiom set needs auditing for holes, overlaps, contradictions, or axioms nothing checks."
---

# Axiomatize

An axiom set is the smallest set of chosen statements from which every behavior of the system is derived and checked. Eight moments, in the order the work meets them.

## Axiomatization: the body of knowledge comes first

The axioms are worked backwards from what the system must do ([Axiomatic system](https://en.wikipedia.org/wiki/Axiomatic_system), Wikipedia):

> In mathematics, axiomatization is the process of taking a body of knowledge and working backwards towards its axioms. [...] Thereafter, the proof of any proposition should be, in principle, traceable back to these axioms.

[First principle](https://en.wikipedia.org/wiki/First_principle), Wikipedia:

> "First principles thinking" consists of decomposing things down to the fundamental axioms in the given arena, before reasoning up by asking which ones are relevant to the question at hand, then cross-referencing conclusions based on chosen axioms and making sure conclusions do not violate any fundamental laws.

Collect the body first: each use case as the input a person brings and the outcome they expect. Keep the body beside the axioms as what they must derive.

## Coordinates: the outcome is a function of the grid

[Equivalence partitioning](https://en.wikipedia.org/wiki/Equivalence_partitioning) cuts each input into the values that change the outcome:

> The equivalence partitions are usually derived from the requirements specification for input attributes that influence the processing of the test object.

[All-pairs testing](https://en.wikipedia.org/wiki/All-pairs_testing), Wikipedia:

> In most cases, a single input parameter or an interaction between two parameters is what causes a program's bugs.

A [deterministic algorithm](https://en.wikipedia.org/wiki/Deterministic_algorithm) is one whose outcome the input alone decides:

> Formally, a deterministic algorithm computes a mathematical function; a function has a unique value for any input in its domain, and the algorithm is a process that produces this particular value as output.

> * If it uses an external state other than the input, such as user input, a global variable, a hardware timer value, a random value, or stored disk data.
> * If it operates in a way that is timing-sensitive, for example, if it has multiple processors writing to the same data at the same time. In this case, the precise order in which each processor writes its data will affect the result.

Name every input the outcome reads, the clock, the order of events and the state an earlier run left behind included, as a dimension; partition each; place every use case at one coordinate and cover every pair of dimensions. A cell seen with two outcomes is missing a dimension: add it, or cut the outcome's dependence on it.

## Single source of truth: one owner per fact

[Single source of truth](https://en.wikipedia.org/wiki/Single_source_of_truth), Wikipedia:

> [...] is the practice of structuring information models and associated data schemas such that every data element is mastered (or edited) in only one place [...]

> The master data is copied and the copies are updated; this needs a reconciliation mechanism when there are concurrent updates.

A stored judgment of a fact is a second copy of it, with the anomaly [Database normalization](https://en.wikipedia.org/wiki/Database_normalization) names:

> The same information can be expressed on multiple rows; therefore updates to the relation may result in logical inconsistencies.

List every place each fact lives: tables mirrored across a boundary, statuses, messages, summaries and comments computed from it. Keep the one place it is mastered, compute the rest where they are read, and put the choice of owner to the user.

## Totality: every cell gets exactly one outcome

[Total functional programming](https://en.wikipedia.org/wiki/Total_functional_programming), Wikipedia:

> Every function must be a total (as opposed to partial) function. That is, it must have a definition for everything inside its domain.

> There are several possible ways to extend commonly used partial functions such as division to be total: choosing an arbitrary result for inputs on which the function is normally undefined [...]; adding another argument to specify the result for those inputs; or excluding them by use of type system features such as refinement types.

King, [Parse, don't validate](https://lexi-lambda.github.io/blog/2019/11/05/parse-don-t-validate/), on where the exclusion happens:

> Push the burden of proof upward as far as possible, but no further. Get your data into the most precise representation you need as quickly as you can. Ideally, this should happen at the boundary of your system, before any of the data is acted upon.

> Use a data structure that makes illegal states unrepresentable.

Walk the grid and give each cell one outcome by one of the three ways: choose the result, take the input that decides it, or exclude the cell at the boundary. A warning, an "unknown", or a new state that carries an undecided cell onward hands the hole to every reader; trace it back to the assumption that made the cell reachable and decide it there.

## Independence: each axiom earns its place

[First principle](https://en.wikipedia.org/wiki/First_principle), Wikipedia:

> A first principle is an axiom that cannot be deduced from any other within that system.

The test, [Axiomatic system](https://en.wikipedia.org/wiki/Axiomatic_system), Wikipedia:

> Models can also be used to show the independence of an axiom in the system. By constructing a model for a subsystem (without a specific axiom) shows that the omitted axiom is independent if its correctness does not necessarily follow from the subsystem.

Remove each axiom in turn and re-derive the grid. Every cell unchanged: the axiom is a theorem, so demote it. Some cell changed: record that cell beside the axiom as its witness.

## Consistency: no cell gets two outcomes

[Axiomatic system](https://en.wikipedia.org/wiki/Axiomatic_system), Wikipedia:

> An axiomatic system is said to be consistent if it lacks contradiction. That is, it is impossible to derive both a statement and its negation from the system's axioms.

Derive each cell from every axiom that reaches it. Where two disagree, settle the cell by its fact's owner and restate the other axiom so it stops reaching that cell.

## Completeness: every requirement is decided by the axioms

[Axiomatic system](https://en.wikipedia.org/wiki/Axiomatic_system), Wikipedia:

> An axiomatic system is called complete if for every statement, either itself or its negation is derivable from the system's axioms, i.e. every statement can be proven true or false by using the axioms.

Run each incoming requirement through the axioms before designing for it. Derived: it is already promised; place it on the grid and check it. Negation derived: refuse it, or name the axiom that would change and put that change to the user. Undecided: it opens a new dimension or a new owner; extend grid and axioms together and run independence and consistency again.

## Invariants: every axiom compiles to a check

An axiom is chosen; its [invariant](https://en.wikipedia.org/wiki/Invariant_(mathematics)#Invariants_in_computer_science) is what the implementation must keep true of every state it reaches:

> In computer science, an invariant is a logical assertion that is always held to be true during a certain phase of execution of a computer program.

[Class invariant](https://en.wikipedia.org/wiki/Class_invariant), Wikipedia:

> Class invariants are established during construction and constantly maintained between calls to public methods.

[Test oracle](https://en.wikipedia.org/wiki/Test_oracle), Wikipedia:

> In software testing, a test oracle (or just oracle) is a provider of information that describes correct output based on the input of a test case.

Where no independent oracle exists, as in a format migration, [Differential testing](https://en.wikipedia.org/wiki/Differential_testing):

> Differential testing finds semantic bugs by using different implementations of the same functionality as cross-referencing oracles, pinpointing differences in their outputs over the same input: any discrepancy between the program behaviors on the same input is marked as a potential bug.

Write each axiom's invariant as an assertion over state, check it at construction and after every transition, and give each grid cell the check that pins its outcome. A failing invariant is a bug in the implementation; a failing axiom is a change to the system, and it goes to the user. The checks are the axioms' only restatement.
