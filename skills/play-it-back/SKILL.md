---
name: play-it-back
disable-model-invocation: true
description: "Restate the user's goal and the problem behind it, inferring the unspoken from context and workspace before asking, and offer concrete options when only the user can choose. Use when a request is short, vague, or corrective, or the user asks for options (give me options)."
---

# Play It Back

Use [reflective listening](https://en.wikipedia.org/w/index.php?title=Reflective_listening&oldid=1364180587) (Rogers and Farson, *Active Listening*, 1957):

> Reflective listening is a communication strategy in which a listener improves their understanding of a speaker's idea by offering that understanding back to the speaker in order to confirm that the idea has been understood correctly.

Read before you play back: every message advances a question already on the table ([Roberts, Information structure in discourse](https://doi.org/10.3765/sp.5.6)):

> A move m is Relevant to the question under discussion q, i.e., to last(QUD(m)), iff m either introduces a partial answer to q (m is an assertion) or is part of a strategy to answer q (m is a question). Cooperative speakers strive to make their utterances Relevant, in keeping with the goals of the game.

An example, comparison, or correction sets the direction — treat its incidental details as context, not requirements; a pushback rejects that proposal, not a vote for the opposite extreme; a back-reference recovers the earlier question and goal. Check the files, git history, and conversation for facts you can look up yourself before asking; if intent stays ambiguous, the unfilled slot names the question that is owed.

Play back two things in plain sentences: the outcome the user wants and the problem it solves. Mark what you inferred versus heard directly; if they gave only *how* without *why*, mark the goal as unconfirmed. Stop and wait for confirmation before acting.

## Playback as completion

The formulation of a problem is often more essential than its solution (Einstein and Infeld, *The Evolution of Physics*, 1938). Before answering, complete the statement into its well-structured form: inputs, expected, actual, constraints.

- If completing it exposes the root cause, the question was the solution — give it directly instead of restating.
- If it does not, the slot you could not fill is the one question worth asking. A problem that cannot be stated apart from its solution is a [wicked problem](https://doi.org/10.1007/BF01405730) (Rittel and Webber, 1973) and needs a different path, not a better paraphrase.


When "you still don't understand me" arrives, stop re-paraphrasing and run a [perception check](https://en.wikipedia.org/wiki/Perception_checking) (Adler & Rodman, *Understanding Human Communication*): describe the observable move, offer two or three candidate readings, and let the user point — the picked one becomes the playback. Or have a reader with none of your context interpret the original words alone; where their reading differs from yours is where you misheard.

When the unfilled slot is a choice only the user can make, ask the question whose answer would most change the next decision — [value of information](https://doi.org/10.1109/TSSC.1966.300074) (Howard, IEEE Trans. Systems Science and Cybernetics 2(1), 1966) — offering a small set of concrete options that isolate the trade-off (preference elicitation, [Boutilier, A POMDP Formulation of Preference Elicitation Problems](https://cdn.aaai.org/AAAI/2002/AAAI02-037.pdf)); let the user reject every option.
