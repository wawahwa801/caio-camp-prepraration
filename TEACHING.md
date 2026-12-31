# Teaching review for the v1.0 follow-up

Run `node teaching-audit.mjs` to check this inventory or append `--write` to refresh it. The structural audit checks all 300 exercises for prerequisite, objective, prompt, two different hints, solution, misconception and four criteria. Prompt texts, hint pairs, reference solutions and full rubrics are distinct after normalizing case and whitespace. See [the answer evidence](KEYS.md) for individual checks. These are structural checks. Open proofs and explanations still require human judgement.

## Teaching sequence

Follow the worked example, then attempt **Try it**. Use **Get a starting hint** for a first step or **Check your approach** for the reasoning. All 58 sections let you open these independently. Use **Quick review** at the top for revision. Expand **Another example** to predict an outcome and examine a changed assumption. Before reading the changed case, identify which premise of the explanation it alters. The last column lists ungraded extensions available after solution comparison. The original problem and its marks remain intact.

| Day | Starting knowledge | Main explanations | Optional predictions | Second cases after Solution |
|---|---|---|---|---|
| D01 | Basic algebra / Reading a table | What would settle the claim? / Trace a prediction back to its input | Why start with one training example? | D01.P3 |
| D02 | Dot products / Residual gradients | Follow a small change through the loss / Separate the landscape from the step size | Why does the transpose appear? / A correct direction can still lose | — |
| D03 | Dot product and Euclidean length / Constrained minimization and squares / Squared distance | Turn a geometric gap into an optimization problem / Why training can use only pairwise comparisons / Read a grid one comparison at a time | A margin is a distance, not just a score / How a similarity table can be impossible | D03.P1 |
| D04 | Fractions / Joint probabilities | Use the same table for three different questions / Which probabilities may you multiply? | Turn a conditional probability into a head count / Observing an outcome can connect two independent causes | D04.P7 |
| D05 | Chain rule / Batch shape / Loss and gradients | Treat each axis as part of the data / Follow one label through the network / What changes during one update? | A program can run and solve the wrong problem / Why Adam remembers two numbers per weight | D05.P1 |
| D06 | Feature types / Fold predictions | Fit a recipe that can travel to a new row / What would each model have to learn? | Design the split by describing tomorrow | D06.P5 |
| D07 | Boolean OR and negation / Resolution | Prove a conclusion by ruling out its failure / Carry one substitution through the whole proof | How to find a counterexample before writing a proof | D07.P2 |
| D08 | Nonnegative edge costs / Min and max | Separate the queue key from the best known cost / When can you safely stop searching? | Why finding the goal is too early | — |
| D09 | Counts and fractions / Fold-local fitting | Read several metrics from the same four counts / Diagnose what the validation score represents | Choose a metric by paying for mistakes | D09.P9 |
| D10 | Matrix multiplication / Chain rule | Why stack two layers? / Derive one entry before writing the matrix | Turn raw scores into a loss you can debug / Backpropagation as a chain of exchange rates | D10.P1 |
| D11 | D05 training / Controlled experiments | What survives between batches? / Turn a training curve into a testable hypothesis | Three switches that are easy to confuse / Averaging batches can quietly change the objective | D11.P2 |
| D12 | D06 pipelines / Validation folds | Choose the baseline before the model / Decide what earns a place in the final pipeline | A valid file can contain the wrong answers | D12.P5 |
| D13 | D06 · training and validation rows / Clean numeric columns and a validation split | Turn a messy export into one trustworthy row per prediction / Choose a transformation that matches the pattern | Why can cleaner data give a worse estimate? | D13.P8 |
| D14 | Squared distance / Bayes and weighted sums / Neighborhoods / Matrix products | Why the two updates belong together / Use Bayes to divide one observation between two groups / Can a cluster bend around another one? / Choose an axis by the variation it preserves | A cluster depends on the ruler / PCA as the best shadow | D14.P6, D14.P7 |
| D15 | Weighted averages / Bellman targets | Write the recurrence in the order decisions happen / Learn action values from one transition at a time | A Bellman sweep is a dynamic programming layer | D15.P7 |
| D16 | D10 derivatives / Centered differences | Build the forward pass so you can reverse it / Decide whether a mismatch is a bug | How a shared bias collects gradients / Build a second opinion for your gradient | D16.P6, D16.P3 |
| D17 | Array indices / D05 validation | Count the windows separately from the weights / Distinguish a useful transformation from a changed label | Why a filter can recognize the same edge twice | D17.P5 |
| D18 | Counts and logarithms / Dot products | Decide whether you need counts or order / Give a word a meaning in its sentence | Why an uncommon word may be more useful / Attention as a weighted lookup | D18.P2 |
| D19 | D17 and D18 / Held-out evaluation | Decide what the next example will have in common / Can another run reproduce your decision? | Find the clue that will disappear | D19.P4 |
| D20 | Expectation and logarithms / Binary labels | How much evidence supports a score? / What can a model express, and what does its score mean? | Pay for every model you could have chosen / What it takes to prove a capacity claim | D20.P3 |
| D21 | D04 conditional probability / Total probability | Read a graph as a recipe for a probability table / Keep the hidden state and the evidence separate | Eliminate a hidden choice without losing its effects / Predict first, then listen to the sensor | — |
| D22 | D08 frontier / D08 pruning | Which routes does the search keep? / Choose a backup rule that fits the source of uncertainty | Design a heuristic by removing obstacles | D22.P1 |
| D23 | Prior mock records / Paired predictions | Translate the brief into a test you can run / Which change deserves the credit? | Can you explain the improvement? | D23.P2 |
| D24 | D18 dot products / Matrix factors and rates | Build one attention row, then stack the rows / What can a recommendation score conceal? | Read each matrix axis as a question / From a score to a generated sequence | D24.P6 |
| D25 | Error log / Ranked mistakes | Repair causes in the order they cost you marks / Choose a retest that separates two rules | Find the earliest wrong assumption | — |
| D26 | D01 · written reasoning / Submitted argument | Plan for the parts you can still solve / Audit the first implication you cannot defend | Work backwards from the word unique | D26.P4 |
| D27 | Review history / Saved artifacts | Recall the condition that makes a formula true / Rehearse one complete handoff | Reconstruct a formula when memory fails | D27.P1 |

## Pairs to inspect for repetition

The ten highest overlaps use intersection divided by union of distinct English words of at least three letters. This ignores numbers and symbols. Similar wording can support deliberate progression. Review the mathematical operation before retiring a task.

| Questions | Word overlap |
|---|---|
| D10.P1 and D16.2 | 42% |
| D02.1 and D10.P1 | 31% |
| D02.P4 and D16.P3 | 31% |
| D08.2 and D08.P3 | 29% |
| D02.P3 and D10.2 | 28% |
| D17.P2 and D17.P6 | 26% |
| D14.P2 and D14.P7 | 26% |
| D05.1 and D24.1 | 26% |
| D16.1 and D26.5 | 26% |
| D14.2 and D14.P3 | 26% |

## Planned workload

The 116 scheduled exercises total 91 h 35 min. Across both banks, there are 82 h 40 min of required work. The supplemental bank, including 15 required exercises, totals 49 h 00 min. Treat these as estimates. Reading and solving can overlap.

Practice hub offers D04.P7, D07.P4, D09.P5, D14.P9 as a 1 h 05 min diagnostic with two required and two enrichment exercises. Replace familiar review with a single item when time is tight.

## Priority topics with guided practice

These ungraded examples rehearse a specific step. They do not certify the entire topic. Follow up with an unfamiliar task without hints before inferring mastery.

| Lesson | Syllabus numbers | What to listen for |
|---|---|---|
| D04-1 | 75, 76, 77, 81 | Use ring counts to construct a distribution and update it. Explain why a duplicate display adds no evidence. |
| D06-2 | 90, 91, 124 | Compare voting with a squared-error prediction. Estimate what irrelevant dimensions add and propose a threshold split. |
| D07-1 | 218 | Trace facts forward and a goal backward. Identify the missing premise without assuming its negation. |
| D08-2 | 30, 33, 34, 35, 49, 50, 54 | Draw both paths to one graph state. Compare depth ordering, depth limits and the first depth that reaches a goal. Explain how a game cutoff hides a reply. |
| D09-1 | 148, 149 | Count tied pairs, select a threshold, then identify the constant baseline behind a negative R². |
| D14-3 | 100, 118 | Halve component responsibilities. Explain why the mean stays fixed while the estimated proportion changes. |
| D21-1 | 80, 83, 233 | Factor two effects through a hidden common cause. Use the updated risk to decide whether to pay for inspection. |
| D21-2 | 82 | Sum over tomorrow’s possible states. Compare the result with conditioning on a known state. |
| D22-1 | 45, 61 | Compare queue order to irreversible pruning. Calculate the cost of the surviving path. |
