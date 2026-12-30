---
name: for-the-audience
disable-model-invocation: true
description: "Turn a discussion into a standalone document and test it with a reader who lacks the original context."
---

# For the Audience

Identify who will read the document and what they need to decide or do. Write down the intended outcome separately so you can test the draft without giving away the answer.

## Write for someone outside the conversation

Lead with the outcome and any condition that would change it. Group scattered claims by the reader's questions. Explain unfamiliar terms where they first matter. Link to the specific source and include enough evidence to understand the decision even when the reader cannot open a private thread.

For a [decision record](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions), distinguish what was decided, the constraints behind it, the consequences, and what remains open. For a handoff, include the next action, its prerequisites, and how to recognize success or stop safely.

## Run a cleanroom review

When an independent reader or fresh context is available and authorized, give them only the draft, the intended reader's role, the task, and resources that audience can actually access. Withhold the source discussion, expected answer, and author hints. Respect access restrictions.

Ask the reader to make the decision or walk through the task using the draft. Have them point to the passage supporting each consequential choice and flag where they had to guess. Compare their result with the intended outcome and the source record. A correct guess can still expose a missing instruction.

For example, a handoff that says “deploy after approval” fails if the reader cannot tell which approval applies to this build. Link the approval record, identify the build, and say what to do if they differ.

Repair the first ambiguity that changed the result. Retest the revised draft with a fresh reader where practical. If only self-review is possible, trace the task from the draft alone and disclose that independent comprehension remains untested.
