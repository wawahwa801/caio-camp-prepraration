# Lesson quality review

## January 1, 2027 · Lesson order and recall

The review covered 27 days, 58 teaching sections and all 300 exercise placements. The lesson text, each day’s required list, Resume and the syllabus now follow the same progression. The 114 requirements and the 186 enrichment exercises keep their IDs, estimates and grades.

### What changed

Three early days still followed numeric IDs in the planner. On D04 the probability table and conditional-rate checks now precede the second scheduled exercise. D09 pairs ROC ties with the threshold lesson. D14 puts the responsibility update before the partition comparison and the covariance exercise with PCA. In the later phase, D20, D21, D22 and D24 follow the [competition review](COMPETITION-REVIEW.md).

Fourteen opening questions now ask learners to calculate a change or explain a failed assumption. The [chapter inventory](CHAPTERS.md) records the prompts and reasoning.

| Sections | What the learner checks |
| --- | --- |
| D01-2, D03-3 | Detect swapped predictions even when the ID column passes. Quantify how changing units affects a squared distance. |
| D05-2, D06-2 | Count weights separately from activations. Compare the average fold gain with accuracy pooled over unequal folds. |
| D09-1, D10-1, D11-1 | Explain an empty precision denominator, calculate a difference in log losses and weight unequal batches. |
| D14-3, D16-1, D17-1 | Check the DBSCAN minimum count, compute stable softmax and trace a stride change. |
| D20-2, D22-1, D23-2, D27-1 | Bound threshold capacity, agree on search counters, diagnose opposing site biases and test an update against its endpoints. |

### Applying a rule to a new case

Each day ends with a two-choice [recall question](src/curriculum/recall.ts), a reason and a return link. D05 asks what happens when a three-image batch is reshaped into eight rows. The operation succeeds because 2,352 is divisible by eight, yet the resulting rows no longer correspond to images. D19 asks why a five-point drop in paired accuracy can hide eight new mistakes and three recoveries.

A quick check tests one distinction. Keep the original day pass condition for a complete demonstration. These controls add no graded attempts, journal entries or scheduled minutes. The D24 mini papers are a separate timed activity with saved drafts.

### Evidence and limits

- The [planner tests](planner.test.mjs) compare each required transition with the chapter inventory on both calendars, including wraparound. The 246 explicit exercise references found in prerequisite fields all point to earlier work on both routes. D20.1, D21.2 and D26.1 still name optional earlier exercises. The guide provides shorter preparation checks for those skills.
- The [offline walkthrough](chapter-browser.test.mjs) opens the checkpoint, tries both answers, follows the return link and clears the choice on every day. On protected days it first verifies that the extra case is absent until explanations are shown.
- The first-reading checklist still finds all ten supports in every section. This structural result does not establish learning gains. The review did not independently solve every graded exercise or test with students.

## December 31 · From a first step to a checkable answer

I compared the opening questions, ungraded practice prompts and answer checks across all 58 sections on 27 days. The review asked whether a learner could identify a first step, whether the explanation answered every part, and whether the named data and tools matched the lesson. I revised 25 answer checks, clarified selected prompts and added a distinct starting hint to each section.

**Try it** now has two independent controls. **Get a starting hint** suggests a first action, such as writing the denominator beside a fraction. **Check your approach** gives the explanation. Neither changes the learner’s marks. Use the [chapter inventory](CHAPTERS.md) for the full set, including answers.

### What changed in the lessons

| Sections | Earlier difficulty | What to try now |
| --- | --- | --- |
| D01–D04 | A correct row count could hide a swapped prediction. Some checks left the comparison implicit. | Trace two ID and prediction pairs through a sort, calculate both sets of slopes after doubling the input, and recover the prior by weighting conditional probabilities. |
| D05–D06 | The instructions referred to a shared D05 project and mixed two input shapes. | Inspect separate tensor and image batches. Reload the image model in D05.3. On D06, compare matched folds with and without a missingness flag. |
| D07–D09 | The proof prompt left the clauses unspecified. The queue trace skipped the stale removal. | Identify premises and the negated goal. In D08, record both A entries and explain why only one expands. In D09, swap the target class and recount false positives and misses. |
| D10–D13 | The gradient check gave a decimal without its factors. A proof repair pointed to the retired D13 paper. | Multiply the logit gradient by the slope through the active ReLU. Revisit D07 for proof work. Carry stable IDs from D12 exports into the new D13 delivery log. |
| D14–D18 | Several checks omitted an intermediate boundary, a coordinate change or a calculation convention. | Compute both cluster boundaries, recover the original points before comparing reconstructions, distinguish rounding from a ReLU crossing, and state the TF and IDF conventions. |
| D19–D23 | The plan left the remaining time implicit. The probability check required a second calculation to obtain the joint rows. | Account for the final 115 minutes, verify all eight switch probabilities sum to one and compare signed site errors with overall RMSE. |
| D24–D27 | The influence of the larger group was left implicit. The proof outline lacked a concrete example. | Explain why A contributes twice B’s weight in pooled recall. Separate a directly checked route cost from the conditional claim of optimality. Use a new input to test a repair. |

### Verification and limits

The [timeline checks](timeline.test.mjs) require unique starting hints, reproduce the queue trace, compute both conditional branches of the joint distribution and check the rehearsal budget. The [browser walkthrough](chapter-browser.test.mjs) opens every hint and answer independently by keyboard. A separate Chrome pass opened both across all 58 sections at 320, 390 and 1,280 CSS pixels. No horizontal overflow or failed requests surfaced in the 174 section and width combinations.

The [first reading checklist](FIRST-READ-REVIEW.md) remained at 580/580. It measures the presence of specific supports. This review did not independently solve every exercise or measure learning gains. The following historical ratings were not rescored.

## December 22 · Earlier editorial review

The unit of review was a complete study day. For each of the 27 days I traced the main explanations, what a learner is expected to know beforehand, the examples, the checks and the transition to practice. [CHAPTERS.md](CHAPTERS.md) contains all 58 section transcripts, including spoilers. [COVERAGE.md](COVERAGE.md) lists the prerequisites, examples and deliverables for the 300 exercise IDs. [STAGE-3.md](STAGE-3.md) distinguishes the selected curriculum from the entire national syllabus.

## How to read the ratings

The original eight ratings were editorial judgments, with equal weight and a mean of 8.25 displayed as 8.3. There was no standardized learner assessment or original day-by-day scorecard. The comparison below uses those same eight questions. It is a self-review by the editor. Differences of a tenth should carry little weight. Browser passes and question counts cannot determine an educational score.

### Editorial scorecard

I used the half-point steps from the original review. A 10 means the material fully demonstrates the intended skill at the course’s chosen depth and I found no material instructional omission in that category. A 9.5 means the sequence works but a specific limitation remains. A 9 indicates a recurring limitation, and an 8 or below indicates substantial work the learner has to supply. These are judgments about the materials. A 10 does not predict perfect learner performance.

| Original criterion | Original | Revised | Evidence and limits |
| --- | ---: | ---: | --- |
| Curriculum breadth | 9 | 9.5 | All scheduled placements remain. Four previously implicit practical steps now have runnable examples. The three partial perception entries have worked tasks at recognition depth. The course intentionally defers 56 specialist entries and is incomplete as a guide to the entire syllabus. |
| Organization | 9 | 10 | One continuous lesson, smaller question headings at the hardest transitions, local prerequisite help, integrated exercise placements and a concrete end check on every day. Optional checks stay folded during the first read. |
| Mathematical depth | 8.5 | 10 | The gradient, SVM lower bound, EM, principal direction and risk arguments connect the calculation to its assumptions. Counterexamples distinguish a sufficient condition from a necessary one. D10 and D16 check symbolic results by independent numerical routes. |
| Visual and interactive learning | 8.5 | 10 | Twelve prediction experiments let learners change one quantity and explain the effect. The new views expose incorrect pairing, the gap to a feasible cost, loss of probability mass and future leakage. Intermediate tables support proofs and discrete comparisons where a slider would obscure the reasoning. |
| Practical programming preparation | 8.5 | 10 | The route now runs from reading a first function through a clean rebuild, checking intermediate tensors, detecting leakage, validating a checkpoint and reproducing exports. All 12 small demonstrations ran on a fresh local server. The 38 assessed lab starters are separate. |
| Beginner accessibility | 7 | 9.5 | Every section has a worked prerequisite example. D01 separates diagnosis from prerequisites. The remaining constraint is pace. A learner entirely new to algebra, logarithms and Python may still need a second pass on D02–D05. |
| Conceptual progression | 7.5 | 10 | Explanations build from one observation to batches, one parameter to matrix derivatives, one token to multi-query attention and a full model to sampled decisions. Later cases explicitly require choosing between earlier techniques. |
| Independent problem solving | 8 | 9.5 | Nine mixed cases with no method labels complement the 29 day checks, 25 changed cases and timed rehearsals. In ordinary practice, the surrounding lesson can still suggest the method. A learner trial should include unseen problems presented away from the topic page. |

The equal-weight total is 78.5/80, or 9.8125/10 before rounding. The displayed rating at the original precision is **9.8/10**. The unrounded result narrowly exceeds the requested threshold. A half-point change on any one criterion moves the mean by 0.0625, five times the margin over 9.8. I would treat this as a strong editorial result with no reliable distinction between 9.8 and 9.81. An independent reviewer can challenge any row using the cases below.

## What changed after each reading

1. **What happens when the learner is missing one step?** A label such as “matrix products” left a novice to find another explanation. All 58 sections now have a specific, optional prerequisite problem with a worked explanation. D01 identifies when an unfamiliar diagnostic is supposed to be learned. D03 keeps the completed matrix behind the answer control.
2. **Can a learner test an explanation?** I checked whether code reproduced the stated calculation and whether a figure changed in a meaningful way. D05 compares the reloaded logits on fixed images. D10 now runs three versions of the same derivative. D16 identifies the worst parameter coordinate. New experiments isolate a multiplier, an unintended batch axis, an attention mask and an observation likelihood.
3. **Does the next paragraph follow?** I broke the longest derivations at changes of question, separated the D02 price and fee slopes, made the D03 bound explicit and explained why an A* queue removal can settle a state. The D22 robot and D24 reader examples now carry a decision through several methods. The final review shortened long passages and separated arithmetic from interpretation.
4. **Can the learner start without the method being named?** Nine short scenarios across D11, D25 and D27 hide the subject and recovery reference until comparison. Four added code experiments bridge small hand examples to tasks in optimization, tabular processing, images and language. The first includes a Python reading guide.
5. **Are all promises kept?** I compared the end-of-day criteria to the planner, traced the numerical work in the less visual lessons and reviewed the partial syllabus entries. Five comparison tables make intermediate results inspectable. The D17 extension now includes a recognition calculation, a contact trace and a sensor alignment experiment. All remain ungraded.

## Day-by-day evidence

Read across each row. The last column is an independent way to probe the teaching claim and includes the expected result. It can be used in a learner trial. It does not report results from students.

| Day | Instructional sequence reviewed | What to test with the worked solution hidden |
| --- | --- | --- |
| D01 | A feasible route and a lower bound establish different facts. The practical audit then asks whether each prediction has a real source row. | A route costing 14 against a lower bound of 12 leaves a gap. Two files with identical lengths can disagree on a parcel. |
| D02 | Follow the fee and price through a squared loss, pool rows, then change the target to classification. Separate direction, step size and the objective. | With residual −2 and distance 3, the weight slope is −12 and the bias slope −4. On the separate bowl, a rate of 1.5 raises loss to 4. |
| D03 | Move from a score to a distance, then from a feature map to a Gram matrix, a dual bound and a comparison of fitted settings. | At multipliers 1 and 3 the scalar bound is 1.5. At 2 it meets the feasible cost. Identify why the paper matrix has final diagonal 4 but the editor expects 9. |
| D04 | Condition a count table, then normalize the contributions of two classes. Examine a shared cause and a shared effect. | A second independent feature gives weights 4.5 and 2.25, hence 2/3. A copied alarm does not supply this new evidence. |
| D05 | Check axes, track a label through a shared module and validate a saved epoch. | A column and a flat vector produce four residuals in the two-row example. Correct pairing gives two. All twenty logits must match after reloading. |
| D06 | Derive the split from deployment. Fit preprocessing once per training fold. Choose a comparison unit before ranking models. | A validation-only category must leave the learned width fixed. An equally weighted fold average can reverse the pooled ranking. |
| D07 | Find a satisfying countermodel before attempting refutation. Carry the same substitution through both parent clauses. | A ringing alarm does not imply a fire. In the Pip proof, substituting a different bird would break the resolution step. |
| D08 | Distinguish queue priorities, opponent bounds and variable domains. Each permits a different reason for discarding work. | A stale cost-4 entry cannot displace a cost-2 route. Reversing the MIN branches changes the leaf count. Domain support forces Y to 2. |
| D09 | Follow a threshold through the four counts, then ask which real population an experiment represents. | The four-score ranking yields ROC area 3/4 and average precision 5/6. Repeating a leaking split does not repair it. |
| D10 | Trace one hidden unit before the matrix equations. Compare hand, central difference and autograd on the same loss. | The smooth example gives about −0.5493 three ways. At the ReLU corner the two one-sided slopes differ. |
| D11 | Rebuild the loop, isolate training state and compare controlled runs. The wildlife case switches from splitting to evaluation to a weight update. | Duplicating the data does not double a mean gradient. For the fox with negative input, increase its score by decreasing its weight. |
| D12 | Specify the scoring contract before comparing model changes. Protect the link from a template ID to its prediction. | Sorting the two columns independently can preserve both multisets and still corrupt every prediction. |
| D13 | Separate known inputs from later outcomes. Preserve identities while cleaning and compare derived features. | Both labs check ordered outputs. The product comparison uses three held-out depots. |
| D14 | Use one ruler for distance, divide responsibility by row, update means by column, compare density with centroid partitions and derive a projection. | Effective counts sum to four. The largest responsibility change need not flip a label. The horizontal projection retains 8/10 of variation. |
| D15 | Start with synchronous sweeps, then replace a complete transition model by a sample. Contrast a true ending with a recording cutoff. | The exit ties the delayed reward at γ = 0.6. The same observed reward can send Q to 2.5 or 1.75. |
| D16 | Translate D10 to array operations and verify each coordinate before interpreting the loss curve. | A common gradient factor suggests a reduction mistake. A discrepancy restricted to one column suggests indexing. Check the recorded location before changing the step. |
| D17 | Slide a filter, reuse it across channels and distinguish a safe augmentation from a changed label. The optional sensing example compares identical timestamps. | Removing padding changes map sizes while preserving 224 parameters. Delaying heat by one frame changes combined detections from four correct to two. |
| D18 | Preserve word order where it matters. Compare a frozen vocabulary with normalized contextual weights. | Without “not” two reviews coincide. A future score of zero still contributes one to the softmax denominator. |
| D19 | Keep variants of a source together. Select a run on development data, then assess a controlled stress change. | Trying five crops on the stress data uses it for selection. Hold out fresh sources before making a robustness claim. |
| D20 | Separate unbounded squared-error decomposition from bounded-loss guarantees. Relate a finite shortlist to shattering and calibration. | Ten fixed candidates, tolerance 0.1 and failure probability 0.05 give a sufficient count of 300. A one-direction threshold cannot realize every labelling of two ordered points. |
| D21 | Factor a joint distribution, eliminate hidden states and compare enumeration with a forward message over time. | The first graph gives 8/11. For the sequence the evidence is 0.295, while the final posterior is (52/59, 7/59). An uninformative observation preserves the forecast. |
| D22 | Compare exact search, delayed work and permanent pruning. Decide whether the next branch is controlled by chance, an opponent or a legal action. | A width-one beam can lose the only useful detour. Ignoring deletion can remove the return trip from a plan and produce a lower bound. |
| D23 | Choose a recurring failure, run a baseline, change one variable and inspect signed residuals before exporting. | Opposite site biases cancel globally. Comparing scores from two different splits alone cannot identify an improvement. |
| D24 | Stack attention rows and change value width. Follow the same reader through ranking, model choice and a group audit. | The two output vectors are (4,6) and (3,4). Equal selection can hide unequal recall. A feature permutation measures reliance under that change. |
| D25 | Group errors by first cause, build counterexamples and separate an objective from a proof of optimality. | A one-row batch at zero and a two-row batch at three distinguish row weighting from batch weighting. Winning four routes can still cost more overall. |
| D26 | Map dependencies on a timed paper. Reconstruct a proof from submitted lines and check a boundary from both sides. | A cost-12 witness proves an upper bound. Mark explicitly where the proof still needs the other direction. |
| D27 | Rebuild formulas from their meaning, check a saved artifact and choose a method across unrelated situations. | Weights 0.7 and 0.3 are fractional counts in a mixture. For a masked pair of positions the remaining admissible weight must instead become one. |

## Verification and limits

- The [Timeline check](timeline.test.mjs) records 190 placements and the reviewed section fingerprints. It recomputes selected examples. The [teaching inventory](teaching-audit.mjs) checks all exercise records structurally. Neither constitutes an independent mathematical proof of every solution.
- The [phone walkthrough](lesson-flow.test.mjs) reads all 58 sections at 390 pixels and checks for horizontal overflow, unintended reveals, stray markup and broken headings. The [chapter walkthrough](chapter-browser.test.mjs) exercises the hidden reasoning, case changes, diagrams and Python outputs. Use a fresh local test server and set `CAIO_LABS=1` for the Python path.
- [The learner protocol](TEACHING-REVIEW.md) asks for a first attempt and a changed, delayed problem. A learner who succeeds only after the name of the method is supplied needs a different repair from one who chose the method but lost a sign. No unaided student responses or delayed retention measurements were available for this review.
