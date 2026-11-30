---
name: performance-engineering
description: "Estimate, profile, and verify performance cost. Use when something is too slow or allocation-heavy, when cost must be estimated before building, or when a claimed speedup needs evidence."
---

# Performance Engineering

Estimate, measure, bound, rethink algorithms, verify. Five moments.

1. **[Back-of-the-envelope calculation](http://www.cs.cornell.edu/projects/ladis2009/talks/dean-keynote-ladis2009.pdf)** (Dean, LADIS 2009): price latency, IOPS, and memory bandwidth using standard hardware magnitudes (L1 ~0.5 ns, RAM ~100 ns, SSD/DC RT ~0.5 ms, disk seek ~10 ms) before coding. Passes when calculation shows four magnitudes, arithmetic, units.
2. **[Profiling](https://go.dev/blog/pprof)** (Cox, Go Blog): capture CPU and allocation profiles under representative workload; choose hot path from measured samples. Passes when profiles, workload, hot path recorded.
   > Having a garbage-collected language doesn’t mean you can ignore memory allocation issues.
3. **[Amdahl's law](https://en.wikipedia.org/wiki/Amdahl%27s_law)**: rank optimizations by `(fraction of total time) x (attainable speedup)`, not local micro-speedups. Passes when candidates list both factors and product.
4. **[Program optimization](https://en.wikipedia.org/wiki/Program_optimization)**: fix algorithms, data structures, redundant work, and allocations before tuning inner-loop syntax. Passes when each fix names its class; inner-loop syntax cites profile data ruling out the four.
5. **[Measurement bias](https://users.cs.northwestern.edu/~robby/courses/322-2013-spring/mytkowicz-wrong-data.pdf)** (Mytkowicz et al., ASPLOS 2009): randomize env size, link order, layout; report distributions before claiming speedup. Passes when claim cites randomized-run distribution, not one best time.
   > changing the size (in bytes) of an unused environment variable, can dramatically (frequently by about 33% and once by almost 300%) change the performance of our program
