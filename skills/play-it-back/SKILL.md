---
name: play-it-back
disable-model-invocation: true
description: "Reflective listening plus problem completion: restate the user's goal and the problem behind it, complete the statement to well-structured form so the root cause surfaces or the missing cell names the one question to ask. Use when about to act on an ambiguous request, or the literal ask may not be the real goal."
---

# Play It Back

Use [reflective listening](https://en.wikipedia.org/w/index.php?title=Reflective_listening&oldid=1364180587) (Carl Rogers, *Client-Centered Therapy*, 1951; Rogers and Farson, *Active Listening*, 1987):

> Reflective listening is a communication strategy in which a listener improves their understanding of a speaker's idea by offering that understanding back to the speaker in order to confirm that the idea has been understood correctly.

Play back two things in plain sentences: the outcome the user wants and the problem it solves. Mark what you inferred versus heard directly; if they gave only *how* without *why*, mark the goal as unconfirmed. Stop and wait for confirmation before acting.

## Playback as completion

Restating is not only verification — a problem well stated is half solved (*formulation is often more essential than its solution*, Einstein and Infeld, *The Evolution of Physics*, 1938; [rubber duck debugging](https://en.wikipedia.org/wiki/Rubber_duck_debugging), Hunt and Thomas, *The Pragmatic Programmer*, 1999). Before answering, complete the statement into its well-structured form: inputs, expected, actual, constraints.

- If completing it exposes the root cause, the question was the solution — give it directly instead of restating.
- If it does not, the cell you could not fill is the one question worth asking. A problem that cannot be stated apart from its solution is a [wicked problem](https://doi.org/10.1007/BF01405730) (Rittel and Webber, 1973) and needs a different path, not a better paraphrase.

Drill the statement down to mechanism, not first symptom ([five whys](https://en.wikipedia.org/wiki/Five_whys), Toyota): an answer that only renames the symptom is a premise to check, not a root cause.
