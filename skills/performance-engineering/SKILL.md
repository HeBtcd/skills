---
name: performance-engineering
disable-model-invocation: true
description: "Estimate cost, profile a workload and validate a speedup. Use for latency, throughput, memory pressure, algorithm changes, batching, or performance claims."
---

# Performance Engineering

Turn a performance claim into a measured change in five decisions.

1. **[Back-of-the-envelope calculation](https://www.cs.cornell.edu/projects/ladis2009/talks/dean-keynote-ladis2009.pdf)** (Dean). Define the caller’s unit of work, required observations and budget. Estimate the dominant costs with quantities and units. Separate single-call latency, batch throughput and endpoint-only queries when relevant. Pass when each estimate names the output it buys.

2. **[Profiling](https://go.dev/blog/pprof)** (Cox). Capture a representative baseline including setup, data conversion, allocations and external waits that the caller pays. Pass when measured samples identify the bottleneck and its fraction of elapsed time, or flag an unmeasured fraction.

3. **[Amdahl’s law](https://research.cs.wisc.edu/multifacet/papers/ieeecomputer08_amdahl_multicore.pdf)** (Hill and Marty). For a non-overlapping share $p$ of baseline time accelerated by a factor $s$, estimate total speedup $1/(1-p+p/s)$. Rank by time saved after added overhead. Pass when each estimate names its assumptions about overlap, workload and unchanged costs.

4. **[Optimizing software in C++](https://www.agner.org/optimize/optimizing_cpp.pdf)** (Fog). Try removing work, changing the algorithm or layout and reusing stable inputs before tuning instructions. Compare against the original on boundaries and a case that invalidates the shortcut. Pass when guards, fallback and required precision hold. Label reduced observation requirements as a separate workload.

5. **[Measurement bias](https://users.cs.northwestern.edu/~robby/courses/322-2013-spring/mytkowicz-wrong-data.pdf)** (Mytkowicz et al.). Warm up, balance execution order and repeat under representative conditions. Randomize layout or environment where they can bias results. Report distributions, machine, build, excluded costs and correctness checks. Claim end-to-end improvement only for a measured caller path.
