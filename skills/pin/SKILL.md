---
name: pin
disable-model-invocation: true
description: "Maintain a traceable baseline of approved requirements without silently changing scope."
---

# Pin

Keep approved requirements in one baseline file. State that active entries define the authorized scope for the work. Treat other suggestions as proposals. During an audit, flag work outside that scope.

## Apply a decision

Split the selected passage into independently testable constraints. Preserve qualifiers, units and exceptions. Attach the shortest useful source excerpt or turn reference to each. If approval covers only part of a passage, pin the confirmed part and resolve any ambiguity before adding more.

Match each constraint by meaning and a stable kebab-case key. Insert new requirements once. Reapplying the same decision, even when rephrased, should leave the file unchanged.

## Handle a change

Compare conflicting values side by side. If the user already approved the replacement, apply it. Otherwise resolve the conflict before changing the active value. Give the replacement a distinct revision identifier and mark the old entry as superseded by that revision, or retracted if dropped.

When history crowds the active baseline or the user requests compaction, move inactive revisions into a history section. Compare active requirements before and after. Check that a changed bound survives and that replaying an old passage cannot silently restore a superseded value.
