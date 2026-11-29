---
name: performance-engineering
description: "Estimate, profile, and verify performance cost. Use when something is too slow or allocation-heavy, when cost must be estimated before building, or when a claimed speedup needs evidence."
---

# Performance Engineering

Estimate it, measure it, bound it, rethink the algorithm, and stress-test the benchmark.

1. **[Back-of-the-envelope calculation](http://www.cs.cornell.edu/projects/ladis2009/talks/dean-keynote-ladis2009.pdf)** (Dean, LADIS 2009): price latency, IOPS, and memory bandwidth using standard hardware magnitudes (L1 ~0.5 ns, RAM ~100 ns, SSD/DC RT ~0.5 ms, disk seek ~10 ms) before writing code.
2. **[Profiling](https://go.dev/blog/pprof)** (Cox, Go Blog): capture CPU and allocation profiles under a representative workload; let measured samples identify the hot path.
   > Having a garbage-collected language doesn’t mean you can ignore memory allocation issues.
3. **[Amdahl's law](https://en.wikipedia.org/wiki/Amdahl%27s_law)**: rank optimizations by `(fraction of total time) x (attainable speedup)` rather than local micro-speedups.
4. **[Program optimization](https://en.wikipedia.org/wiki/Program_optimization)**: fix algorithms, data structures, redundant work, and allocations before tuning inner-loop syntax.
5. **[Measurement bias](https://users.cs.northwestern.edu/~robby/courses/322-2013-spring/mytkowicz-wrong-data.pdf)** (Mytkowicz et al., ASPLOS 2009): randomize experimental setup (env size, link order, layout) and report distributions across runs before claiming a speedup.
   > changing the size (in bytes) of an unused environment variable, can dramatically (frequently by about 33% and once by almost 300%) change the performance of our program
