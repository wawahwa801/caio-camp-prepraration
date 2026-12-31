# First reading and question boxes

## What changed

The review covers 58 main sections on D01–D27. D00 is a separate preparation activity. Its introduction was revised and is outside this score. The course already offered prerequisites and worked solutions. The main gaps were long stretches of prose, few opportunities to predict the next operation and abrupt transitions back to independent work.

Use **Show all worked steps as I read** for continuous reading. With it off, choose a next step or reveal the reasoning immediately. A wrong choice explains the misconception and lets the learner try again. These choices carry no marks.

The replacement Day 13 lesson initially exceeded the 140-word limit between headings in both sections. New headings mark conflicting rows, fold-specific medians, pipeline checks, capacity thresholds and interaction choices. Both sections now meet the limit. The final column below includes this revision.

Each **Try it** now has an optional starting hint. The browser checks open the hint by keyboard while keeping the answer hidden, close it, then open the answer separately. This extra support leaves the original ten-point scale unchanged.

## Ten checks for a first reading

Award one point per section for each support. Average the 58 totals with equal weight. The initial snapshot was taken from the working tree before this revision. This is a purpose-built checklist for this pass, separate from earlier editorial reviews. It rewards the features targeted in this revision. A perfect result does not establish correctness of every claim, independent transfer or actual learning.

| Check | Before | After pacing edits | Final |
|---|---:|---:|---:|
| Question | 58 | 58 | 58 |
| Prerequisite | 58 | 58 | 58 |
| Opening check | 58 | 58 | 58 |
| Worked reasoning | 58 | 58 | 58 |
| Independent practice | 58 | 58 | 58 |
| Paragraph pace | 26 | 58 | 58 |
| Signposting | 9 | 58 | 58 |
| Predict a worked step | 13 | 13 | 58 |
| Correct a misconception | 0 | 0 | 58 |
| Carry forward | 9 | 9 | 58 |
| Mean / 10 | 5.98 | 7.38 | 10.00 |

The first five checks look for an opening question with context, a prerequisite with a reason, an opening self-check, a worked example of at least ten words and independent practice with a way to check it. The pace limits are 60 words per core paragraph and 140 words between signposts. The last three checks look for a prediction, corrective reasoning and a link to what follows. The baseline credits 13 existing anticipation questions and nine transitions by editorial inspection. The remaining checks use text and component structure. These are proxies. For example, a long equation may count as a single word.

Run `node first-read.mjs` to score the current edition or pass an archived curriculum directory to compare a snapshot. A section longer than 140 words between headings fails the current edition check even if the overall average stays high. Run `npm run test:lessons` for the build, structural checks and browser exercises. The browser checks include both choices, reset and continuous reading. The question boxes below are reviewed separately to avoid counting repeated explanations as more instruction.

## What to keep inside a question

* **Teach** keeps a new definition, method and example together. For D17.1, counting filter positions and tracing the pixels seen after pooling answer different questions.
* **Task** keeps instructions visible. A separate example is available when wanted. D01.3 now models the gap between a calculation and a proof before asking the learner to identify their own missing step.
* **Review** leaves the objective and question in view. Expand the method to revisit earlier teaching. For example, D09.1 revisits class counts after the chapter on metrics.
* **Closed-book days** keep their existing reveal control over all three layouts. Prompts, assessment criteria and grades are unchanged.

The pass compared the explanation, walkthrough, example and prompt across 300 records. Shared prerequisite refreshers remain optional. The edits cover 17 walkthroughs and 22 short examples across 38 questions. D04.P2 now shows evidence that favors a class without overcoming its prior disadvantage. D21.3 separates summing paths from picking the best path. D24.P1 traces a row and column swap before introducing a causal mask. The longest revised walkthrough paragraph is 70 words.

## Review by day

The columns list the mean before and after revision, one point to check for transfer and the number of boxes in each layout. To test transfer, ask the learner to explain the connection without reopening the example, then change one input and ask which step changes.

| Day | Before | Final | Connection to test | Teach | Task | Review |
|---|---:|---:|---|---:|---:|---:|
| D01 | 6.00 | 10.00 | Keep the evidence for each claim. The same habit will help you trace a prediction back to its input. | 2 | 4 | 2 |
| D02 | 5.50 | 10.00 | A slope tells you which way to move. Now decide how far to go without overshooting. | 8 | 0 | 3 |
| D03 | 6.67 | 10.00 | A straight margin works here. How could the same rule separate a ring from its centre? | 6 | 1 | 3 |
| D04 | 6.00 | 10.00 | Keep the odds 6 to 9. A second clue will change them by a factor you can calculate. | 7 | 0 | 3 |
| D05 | 7.00 | 10.00 | Look for those same roles in a layer. Each weight multiplies an input, while each bias adds once. | 6 | 2 | 3 |
| D06 | 5.50 | 10.00 | Freeze the split and the preprocessing recipe. You can now compare models on exactly the same rows. | 7 | 2 | 2 |
| D07 | 6.00 | 10.00 | Next replace a letter with a statement about an object. Keep track of which object the proof concerns. | 4 | 1 | 4 |
| D08 | 6.00 | 10.00 | Replacing a route was safe because both paths reached A. Next ask when a whole branch can be discarded. | 7 | 0 | 4 |
| D09 | 5.50 | 10.00 | You can now measure ranking. Check whether the examples used to measure it resemble future cases. | 5 | 2 | 5 |
| D10 | 6.50 | 10.00 | Keep the probabilities and the hidden value. They are exactly the quantities the backward pass needs. | 6 | 0 | 4 |
| D11 | 6.50 | 10.00 | A scaling mistake changes the effective step size. Eliminate it before comparing optimizers. | 4 | 1 | 4 |
| D12 | 5.50 | 10.00 | Once the baseline works, preserve its predictions and change only one part of the recipe. | 0 | 7 | 4 |
| D13 | — | 10.00 | The same measurements lead from a cleaned table to a feature comparison on new depots. | 2 | 4 | 2 |
| D14 | 5.50 | 10.00 | A point near the dividing line changes groups abruptly. How could you keep track of uncertainty about that assignment? | 11 | 1 | 3 |
| D15 | 5.50 | 10.00 | The table used every transition. Now learn from just the one transition a robot actually sees. | 10 | 2 | 2 |
| D16 | 6.50 | 10.00 | A shared shift should leave loss unchanged. Use this as a quick check before testing each derivative. | 7 | 2 | 3 |
| D17 | 5.50 | 10.00 | Reusing weights lets a feature appear in many places. Whether a transformed image keeps its label is a separate question. | 4 | 5 | 3 |
| D18 | 5.00 | 10.00 | Counts tell you how often a word appears. To distinguish its meanings, look at the words around it. | 7 | 2 | 3 |
| D19 | 6.00 | 10.00 | Preserve the class order with the model so you can repeat this check after reloading. | 0 | 8 | 3 |
| D20 | 5.50 | 10.00 | More candidate models cost more evidence. How can you describe the flexibility of a family with infinitely many settings? | 8 | 2 | 3 |
| D21 | 5.50 | 10.00 | Carry the normalized posterior forward. In a hidden chain it becomes the starting belief for the next prediction. | 10 | 0 | 3 |
| D22 | 5.00 | 10.00 | Before comparing speed, establish whether the search preserves every route required for a valid plan. | 9 | 2 | 3 |
| D23 | 6.50 | 10.00 | Keep site IDs for evaluation even if the model never sees them. They let you inspect where errors concentrate. | 0 | 9 | 2 |
| D24 | 6.50 | 10.00 | A weighted average describes what the model combines. Evaluation asks whose outcomes that average may conceal. | 10 | 2 | 2 |
| D25 | 6.00 | 10.00 | Turn the leading cause into a new test that would fail if the old rule were still in use. | 0 | 7 | 1 |
| D26 | 7.00 | 10.00 | During review, find the first unsupported implication before rewriting the whole proof. | 3 | 5 | 4 |
| D27 | 7.00 | 10.00 | Use a changed condition such as termination to test whether you remembered the rule or just the number. | 0 | 7 | 1 |
| Total | 5.98 | 10.00 | 58 sections | 143 | 78 | 79 |

## Reference checks and remaining evidence

The worked calculations use the progression from a concrete example to a general method seen in [IAIO Training](https://iaio-official.org/wp-content/uploads/2026/02/IAIO-Training-Eljakim-Schrijvers.pdf#page=124). For the clustering sequence, compare the assignment and centroid updates in [Google’s K-means overview](https://developers.google.com/machine-learning/clustering/kmeans/overview). The training and evaluation examples draw on the distinction between gradient tracking and updates in [PyTorch’s autograd tutorial](https://docs.pytorch.org/tutorials/beginner/basics/autogradqs_tutorial.html) and the split-before-fitting advice in [scikit-learn’s common pitfalls](https://scikit-learn.org/stable/common_pitfalls.html).

For a learner trial, ask for a prediction on a new case before revealing the steps. Record which assumption the learner used, the first step they could not explain and whether opening a recap resolved it. If a learner repeatedly needs a hidden definition, restore it to the main explanation. If an example gives away the exercise, change the inputs or move the example behind the reveal. No study-time tracking is needed.
