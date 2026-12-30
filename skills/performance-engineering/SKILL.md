---
name: performance-engineering
disable-model-invocation: true
description: "Profile a representative workload and verify that an optimization improves it."
---

# Performance Engineering

Choose a workload and define what improvement would matter to its users. Test the claim under comparable conditions.

- **[Back-of-the-envelope calculation](https://www.cs.cornell.edu/projects/ladis2009/talks/dean-keynote-ladis2009.pdf)** (Dean). Define the caller’s unit of work, required observations and budget. Estimate the dominant costs with quantities and units. Separate single-call latency, batch throughput and endpoint-only queries when relevant.

- **[Profiling](https://go.dev/blog/pprof)** (Cox). Capture a representative baseline including setup, data conversion, allocations and external waits that the caller pays. Separate measured time from any part of the request the profiler could not observe.

- **[Amdahl’s law](https://research.cs.wisc.edu/multifacet/papers/ieeecomputer08_amdahl_multicore.pdf)** (Hill and Marty). For a non-overlapping share $p$ of baseline time accelerated by a factor $s$, estimate total speedup $1/(1-p+p/s)$. Rank by time saved after added overhead. Account for overlap and for costs left unchanged by the optimization.

- **[Optimizing software in C++](https://www.agner.org/optimize/optimizing_cpp.pdf)** (Fog). Try removing work, changing the algorithm or layout and reusing stable inputs before tuning instructions. Compare against the original on boundaries and a case that invalidates the shortcut. Preserve the required precision and fall back when the shortcut is invalid. Treat reduced observation requirements as a different workload.

- **[Measurement bias](https://users.cs.northwestern.edu/~robby/courses/322-2013-spring/mytkowicz-wrong-data.pdf)** (Mytkowicz et al.). Warm up, balance execution order and repeat under representative conditions. Randomize layout or environment where they can bias results. Report distributions, machine, build, excluded costs and correctness checks. Claim end-to-end improvement only for a measured caller path.
