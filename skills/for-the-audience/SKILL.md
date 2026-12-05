---
name: for-the-audience
disable-model-invocation: true
description: "Write up scattered discussion as a self-contained document for readers who were not in the room. Use when turning threads, notes, and review back-and-forth into a decision record, postmortem, proposal, or summary that must stand alone for outside or future readers."
---

# For the Audience

Turn scattered discussion into a self-contained document a stranger can read. Seven moments.

1. **[Audience analysis](https://developers.google.com/tech-writing/one/audience)** (Google Technical Writing): write down the reader's role, their proximity to the matter, and the list of things this document must teach; write what the audience needs minus what it already has. If the room names no reader, the audience is a smart intern who has no other context. Passes when audience block has role/proximity/teach-list, and section-to-gap mapping has no empty row.
2. **[Affinity diagram](https://en.wikipedia.org/wiki/Affinity_diagram)**: make one card for every claim, question, decision, and objection; sort until clusters name the document's sections. Passes when extracted-item and card counts match, every card sits in exactly one cluster, and cluster titles become section headings.
3. **[Inverted pyramid](https://en.wikipedia.org/wiki/Inverted_pyramid_(journalism))** ([BLUF](https://en.wikipedia.org/wiki/BLUF_(communication))): open with the point the pile reached; order later sections by descending reader need, treating a buried lead as failure. Passes when first paragraph states the point, and bottom-up deletion removes detail without changing the point.
4. **[Make things easy for your readers](https://producingoss.com/en/you-are-what-you-write.html)** (Fogel): make the page supply the room: dig up the URLs, summarize the threads, and title it so a stranger can decide whether to read on. When either N readers or one writer must make the effort, choose the writer. Passes when every referenced thread has a URL and adjacent summary, and the title names subject plus document type.
5. **[Architecture decision record](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions)** (Nygard): turn each settled argument into forces, a "we will" decision, status, and all consequences; mark open items proposed. Passes when every settled item has all four fields, each decision starts "we will", and each open item is `Status: proposed`.
6. **[Curse of knowledge](https://en.wikipedia.org/wiki/Curse_of_knowledge)**: mechanically list every name, term, and referent the room defined but the page does not; define or link each at first use rather than relying on knowing the bias. Passes when unresolved checklist count is zero.
7. **[Cognitive walkthrough](https://en.wikipedia.org/wiki/Cognitive_walkthrough)**: hand the draft to a reader who never saw the pile, record where they stall, and repair the page there. Passes when every recorded stall pairs with an edit or explicit no-change reason, and no unrepaired stall remains.
