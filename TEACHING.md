# Teaching review for the v1.0 follow-up

Run `node teaching-audit.mjs` to check this inventory or append `--write` to refresh it. The structural audit checks all 300 exercises for prerequisite, objective, prompt, two different hints, solution, misconception and four criteria. Prompt texts, hint pairs, reference solutions and full rubrics are distinct after normalizing case and whitespace. See [the answer evidence](KEYS.md) for individual checks. These are structural checks. Open proofs and explanations still require human judgement.

## Teaching sequence

Read each prediction after the topic introduction. Choose either answer or open the explanation directly. Before reading the changed case, identify which premise of the explanation it alters. The last column lists ungraded extensions available after solution comparison. The original problem and its marks remain intact.

| Day | Starting knowledge | Predict and explain | Related exercises with a second case |
|---|---|---|---|
| D01 | Basic algebra | Why start with one training example? | D01.P3 |
| D02 | Dot products / Residual gradients | Why does the transpose appear? / A correct direction can still lose | — |
| D03 | Dot product and Euclidean length / Constrained minimization and squares | A margin is a distance, not just a score / How a similarity table can be impossible | D03.P1 |
| D04 | Fractions / Joint probabilities | Turn a conditional probability into a head count / Observing an outcome can connect two independent causes | D04.P7 |
| D05 | Chain rule / Loss and gradients | A program can run and solve the wrong problem / Why Adam remembers two numbers per weight | D05.P1 |
| D06 | Feature types | Design the split by describing tomorrow | D06.P5 |
| D07 | Boolean OR and negation | How to find a counterexample before writing a proof | D07.P2 |
| D08 | Nonnegative edge costs | Why finding the goal is too early | — |
| D09 | Counts and fractions | Choose a metric by paying for mistakes | D09.P9 |
| D10 | Matrix multiplication / Chain rule | Turn raw scores into a loss you can debug / Backpropagation as a chain of exchange rates | D10.P1 |
| D11 | D05 training / Controlled experiments | Three switches that are easy to confuse / Averaging batches can quietly change the objective | D11.P2 |
| D12 | Validation folds | A valid file can contain the wrong answers | D12.P5 |
| D13 | Implication | Find a proof by asking what survives a move | D13.P6 |
| D14 | Squared distance / Matrix products | A cluster depends on the ruler / PCA as the best shadow | D14.P6, D14.P7 |
| D15 | Weighted averages | A Bellman sweep is a dynamic programming layer | D15.P7 |
| D16 | D10 derivatives / Centered differences | How a shared bias collects gradients / Build a second opinion for your gradient | D16.P6, D16.P3 |
| D17 | Array indices | Why a filter can recognize the same edge twice | D17.P5 |
| D18 | Counts and logarithms / Dot products | Why an uncommon word may be more useful / Attention as a weighted lookup | D18.P2 |
| D19 | D17 and D18 | Find the clue that will disappear | D19.P4 |
| D20 | Expectation and logarithms / Binary labels | Pay for every model you could have chosen / What it takes to prove a capacity claim | D20.P3 |
| D21 | D04 conditional probability / Total probability | Eliminate a hidden choice without losing its effects / Predict first, then listen to the sensor | — |
| D22 | D08 frontier | Design a heuristic by removing obstacles | D22.P1 |
| D23 | Paired predictions | Can you explain the improvement? | D23.P2 |
| D24 | D18 dot products / Matrix factors and rates | Read each matrix axis as a question / From a score to a generated sequence | D24.P6 |
| D25 | Error log | Find the earliest wrong assumption | — |
| D26 | D13 triage | Work backwards from the word unique | D26.P4 |
| D27 | Review history | Reconstruct a formula when memory fails | D27.P1 |

## Pairs to inspect for repetition

The ten highest overlaps use intersection divided by union of distinct English words of at least three letters. This ignores numbers and symbols. Similar wording can support deliberate progression. Review the mathematical operation before retiring a task.

| Questions | Word overlap |
|---|---|
| D10.P1 and D16.2 | 42% |
| D13.1 and D26.1 | 37% |
| D14.P2 and D14.P7 | 33% |
| D02.1 and D10.P1 | 31% |
| D02.P4 and D16.P3 | 31% |
| D02.P3 and D10.2 | 28% |
| D17.P2 and D17.P6 | 26% |
| D05.1 and D24.1 | 26% |
| D16.1 and D26.5 | 26% |
| D14.2 and D14.P3 | 26% |
