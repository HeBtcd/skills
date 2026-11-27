---
name: roundtrip-harness
description: Non-invasive orthogonal verification harness for Figma-Unity Roundtrip using doghouse (lambda-ray, dog-fold, dog-play, fisher, okdiff, assay) alongside simulator and figma-headless. Use when auditing purity, running deterministic replay/fuzz stress, profiling multi-scale timing closure, running human-feel simulator stress, or assembling merged assay attestation gates without coupling harness code into Roundtrip repositories.
---

# roundtrip-harness

External verification and gating harness for Figma-Unity Roundtrip. Every probe, adapter, and gate lives outside Roundtrip; zero `doghouse` dependencies enter Roundtrip production code.

## Tier 1: Architectural Boundary & Preservation DAG

Strictly lower-triangular dependency DAG (lower layers never import, reference, or shell out to upper layers):

```text
L0: Roundtrip Production Surface
    ├── core/              (dependency-free Node ESM kernel, YAML/cell compiler)
    ├── unity/             (Editor shell, Apply/Land pipeline, Runtime uGUI layout)
    └── figma-adapter/     (Figma export plugin + binary/JSON translator)

L1: Outer Drivers & Independent Toolboxes
    ├── simulator/         (outer live-editor human-feel gesture driver & walk recorder)
    ├── stylus/            (standalone style/walk projection CLI & adapters/walk-to-stylus)
    └── figma-headless/    (standalone reverse-engineering, .fig/CDP & capture toolbox)

L2: Offline Verification Basis (doghouse: zero code coupling into L0/L1)
    ├── lambda-ray         (static AST effect & purity observer)
    ├── dog-fold           (NDJSON/TCP sim host & differential state-tree walk)
    ├── dog-play           (witness search, invariant fuzzing/shrinking, cascade, sweep)
    ├── fisher             (split-half noise floor & residual-closed timing profiler)
    └── okdiff             (SIMD Oklab/YIQ PNG delta measurement)

L3: Evidence Gate (assay)
    └── validate -> merge --prefix -> skeleton -> check / hook
```

### Preservation Rules

- **Zero code coupling**: NEVER add `doghouse` (`dog-core`, `dog-fold`, `dog-play`, `fisher`, `lambda-ray`, `okdiff`, `assay`) imports, packages, or runtime hooks inside Roundtrip (`core/`, `unity/`, `figma-adapter/`).
- **`simulator` stays outer driver**: Keep `simulator/` as the external human-feel UI Toolkit / IMGUI gesture driver and walk recorder; never replace it with `dog-fold`, and keep `walk-to-stylus` in `stylus/adapters/walk-to-stylus/` rather than inside `simulator/`.
- **`figma-headless` stays independent**: Keep `figma-headless/` as a standalone reverse-engineering and `.fig`/CDP inspection toolbox; never merge it into `core/` or `doghouse`.
- **Ignore unused side branches**: Exclude `pantograph/`, `tsx2y/`, `figma-layers-uitk/`, `render/`, and `live-graph/` from core Roundtrip verification gates unless explicitly requested.
- **Zero environment leaks**: Keep all harness commands, adapters, and artifacts free of local usernames, absolute user-home paths, or internal project/intranet names; pass explicit CLI paths and isolated temp directories at runtime.

---

## Tier 2: Orthogonal Verification Axes & Exact CLI Recipes

### Axis 1: Static Purity (`lambda-ray`)

Scan non-test JS/MJS production files (`core/**/*.mjs`, `figma-adapter/plugin/src/*.js`, `figma-adapter/translator/*.mjs`):

```sh
node <doghouse>/lambda-ray/src/js/ray.js <source-file> --json
```

- **Target**: `0` module-level writes in library modules, `0` empty/swallowed `catch {}`, `0` ambient `process.env` / `tmpdir()` reads in pure transforms, and `0` nondeterministic clock/PRNG calls (`Date.now`, `new Date()`, `Math.random`, `performance.now`).
- **C# host constraint**: `ray.js` on `.cs` builds `LambdaRay.Observe.dll` via `dotnet` and requires Unity managed assemblies (`UnityEngine`, `UnityEditor`, `UnityEngine.UIElements`). When `dotnet` SDK is unavailable on the host, record that physical absence and run deterministic static inspection across `unity/Editor/**/*.cs`, `unity/Runtime/*.cs`, and `simulator/Editor/**/*.cs` without fabricating C# AST output.

### Axis 2: Replay Determinism, Differential Walk & Fuzzing (`dog-fold` + `dog-play`)

Wrap `core/` + `resolveDesign` in an out-of-tree `dog.game` NDJSON stdio adapter (`init`, `step`, `hash`, `query`, `actions`, `asserts`), then run orthogonal checks:

```sh
# 1. Witness search (convergent sync path)
node <doghouse>/dog-play/bin/dog-play.mjs walk \
  --game "node <tsx-cli> <adapter.ts>" --goal goal.sync_converged \
  --strategy go-explore --budget 500 --seed 1 --out walk.log.json --tree-out walk.tree.json

# 2. Invariant fuzzing + delta-debugging shrink
node <doghouse>/dog-play/bin/dog-play.mjs fuzz \
  --game "node <tsx-cli> <adapter.ts>" \
  --assert inv.yaml_roundtrip_lossless,inv.no_nested_prefab_leak,inv.rules_table_canonical,inv.no_unhandled_crash \
  --budget 500 --seed 42 --out fuzz.log.json --tree-out fuzz.tree.json

# 3. Tick ablation & parameter sweep
node <doghouse>/dog-play/bin/dog-play.mjs cascade \
  --game "node <tsx-cli> <adapter.ts>" --log walk.log.json --out cascade.json --tree-out cascade.tree.json

node <doghouse>/dog-play/bin/dog-play.mjs sweep \
  --game "node <tsx-cli> <adapter.ts>" --log walk.log.json \
  --param strictDefaultRules --values true,false --out sweep.json --tree-out sweep.tree.json

# 4. Differential state-tree walk across config overrides
node <doghouse>/dog-fold/serve/cli.mjs walk \
  --a "node <tsx-cli> <adapter.ts>" --b "node <tsx-cli> <adapter.ts>" \
  --log walk.log.json --data-b mutated.data.json --out fold-walk.tree.json
```

### Axis 3: Timing Closure & Human-Feel Stress (`fisher` + `simulator`)

1. **Multi-scale timing closure (`fisher`)**:
   ```sh
   # Establish split-half permutation noise floor first
   node <doghouse>/node_modules/tsx/dist/cli.mjs <doghouse>/fisher/src/cli.ts floor \
     --game "node <tsx-cli> <perf-adapter.ts>" --log bench-n20.log.json --repeat 4 --warmup 1

   # Record baselines at N=20 and N=1000, then diff and emit StateTree
   node <doghouse>/node_modules/tsx/dist/cli.mjs <doghouse>/fisher/src/cli.ts record \
     --game "node <tsx-cli> <perf-adapter.ts>" --log bench-n20.log.json --repeat 5 --warmup 1 --out n20.trace.json
   node <doghouse>/node_modules/tsx/dist/cli.mjs <doghouse>/fisher/src/cli.ts record \
     --game "node <tsx-cli> <perf-adapter.ts>" --log bench-n1000.log.json --repeat 4 --warmup 1 --out n1000.trace.json
   node <doghouse>/node_modules/tsx/dist/cli.mjs <doghouse>/fisher/src/cli.ts walk \
     --a n20.trace.json --b n1000.trace.json --ticks --out fisher.tree.json
   ```
   Require `residual_ns = total_ns - sum(parts)` closure (`closure_ratio < 0.01`).

2. **Outer human-feel simulator stress (`simulator` + `stylus`)**:
   - Compile `simulator/Editor/Core/*.cs` standalone (via `dotnet` SDK or Unity's bundled Roslyn `csc.dll` + `NetCoreRuntime`) and torture `GateMath`, `CanonicalJson`, `Protocol`, `ElementAddress`, and `ChannelLog`.
   - Run `<stylus>/adapters/walk-to-stylus` projection tests (`node --test`).

### Axis 4: Visual Frame Measurement (`okdiff`)

```sh
<doghouse>/okdiff/zig-out/bin/okdiff.exe <base.png> <comp.png> <diff.png> --json
```

- Requires `okdiff.exe` built via `zig build -Doptimize=ReleaseFast`. If `zig` and `okdiff.exe` are missing on the host, report the missing toolchain factually and omit `okdiff` trees rather than synthesizing visual claims.

### Gate Assembly (`assay`)

```sh
assay validate <tree1.json> <tree2.json> ...
assay merge --prefix <tree1.json> <tree2.json> ... > merged.tree.json
assay validate merged.tree.json
assay skeleton merged.tree.json > attest.skeleton.json
# Fill attest.json with gate expectations + observed factual records, then:
assay check attest.json merged.tree.json
```

---

## Tier 3: Hashimoto Failure Guards (Fixed Regressions & Ongoing CI Invariants)

Distilled directly from verified purity, fuzzing, and stress runs against Roundtrip:

1. **YAML Block-Sequence, Escaped Flow Quotes & Booleans (`core/compiler/yaml.mjs`)**:
   - *Fixed regression*: `parseSeq()` previously passed `ind + 2` as `parentInd`, dropping `- \n  key: val` items (`m_Component`, `m_Modifications`); `split()` ignored `\"`/`''` escapes in flow maps; `parseMap()` skipped multi-line quoted scalars; `scalar()` left `"true"`/`"false"` as strings.
   - *CI invariant*: Run `dog-play fuzz --assert inv.yaml_roundtrip_lossless` (`play/failed: false`) and `node --test core/*.test.mjs`.

2. **Structural Counterpart Path Erasure & Depth Cap (`core/kernel.mjs`)**:
   - *Fixed regression*: `structuralIn()` previously discarded intermediate path segments, mis-binding duplicate leaf names across branches, and cut traversal at `d > 12`. It now walks `childrenOf` step-by-step (`name` + `ord`) without a depth cap.
   - *CI invariant*: Test duplicate sibling leaf names under distinct branches and >= 25-level deep hierarchies under `inv.no_nested_prefab_leak`.

3. **Array Conflict Splice Shift (`core/compiler/cells.mjs`)**:
   - *Fixed regression*: `assign()` previously cleared conflicted array slots via `Array.splice()`, shifting surviving `[1]` into `[0]`. It now clears via `delete a[s]`.
   - *CI invariant*: Assert slot `[0]` annihilation leaves slot `[1]` index-stable (`inv.rules_table_canonical`).

4. **Closed-Enum Throw & Signed FileID Reject (`core/value.mjs`, `core/unityfile.mjs`)**:
   - *Fixed regression*: `closed()` previously threw an unhandled `Error` on unknown enum values instead of returning `miss(...)`; `GID` regex rejected negative Unity `fileID`s accepted by `yaml.mjs` `HEADER` (`-?\d+`).
   - *CI invariant*: Fuzz invalid enum strings and signed `fileID`s under `inv.no_unhandled_crash`.

5. **Swallowed Catches, Module Singletons & Ambient Env Coupling (`core/`, `unity/`, `figma-adapter/`)**:
   - *Fixed regression in `core/`*: Eliminated all 5 empty `catch {}` blocks (`core/session.mjs:stampWrite`, `core/view.mjs:rootsOf/viewOf`) with explicit `fs.existsSync` guards and narrow `ENOENT`/`SyntaxError` handling (`lambda-ray` reports `0` empty catches and `0` library module writes across all 15 non-test `core/**/*.mjs` files).
   - *Ongoing CI invariant*: Keep `core/` at `0` empty catches (`purity-core:counts/empty_swallowed_catches === 0`); audit and burn down remaining purity debt outside `core/` catches: `docMemo`/`viewMemo` (`core/model.mjs`), bare catches and static singletons in `unity/Editor/` (`Apply.cs`, `UnityTargetPane.cs`, `Kernel.cs`, `RoundtripWindow.cs`, `SketchView.cs`, `Simulator/Host.cs`), import-time `tmpdir()` + subprocesses (`figma-adapter/translator/rescale-table.mjs`, `style-table.mjs`), and nondeterministic timestamps (`figma-adapter/plugin/src/app.js`).

6. **Simulator Session & Boundary Contracts (`simulator/Editor/Core/`)**:
   - *Fixed regression*: `GateMath.CheckSession` previously omitted `RequestOp.RecordSettle` from its exempt switch (`Find`, `Items`, `Repaint`, `Snapshot`, `RecordStart`, `RecordStop`, `Release`), refusing `record.settle` with `session_active` during active sessions.
   - *CI invariant*: Run `SimStress` (`sim-stress/summary/failed_cases: 0` across all 8 suites including `gate_session_conflicts`), enforcing `VisibilityAncestor.IsHidden` (`opacity <= 0f || NaN`), `CanonicalJson` (`MaxDepth = 128`), and `ElementAddress.TryParse`.

7. **YAML Scale Superlinearity & `assay` Prefix Collisions (`fisher` + `assay`)**:
   - *Watch item*: `core_unity_yaml` grows superlinearly (`6.49x` for `5x` nodes from `N=200` to `N=1000`, `57.89x` across `50x`) under large YAML parsing + GC; keep `fisher` `closure_ratio < 0.01` and part scaling under CI watch.
   - *Gate invariant*: Multiple `dog-play` runs emit `"source": "dog-play"` with identical leaf IDs (`play/failed`, `play/ticks`), so always stage unique `"source"` prefixes before `assay merge --prefix`. Never weaken expected claims in `attest.json` (`play/failed: false`, `empty_swallowed_catches: 0`, `failed_cases: 0`) to mask regressions; an honest `ok: false` (exit `1`) with `0` unvisited/invalid claims proves the gate catches real bugs, and a green gate must exit `0` with `ok: true` and `contradicted: 0`.
