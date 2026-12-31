# Timeline chapter review

The [current teaching review](TEACHING-REVIEW.md) covers the revision of all 58 sections, including compact daily introductions, an optional recap, concrete derivations and a self-check following every practice prompt. For the full text and topic map see [the generated chapters](CHAPTERS.md).

## Earlier review

For the current review, including all 12 runnable examples and the section refreshers, see [Lesson quality review](LESSON-AUDIT.md).

Reviewed local revision `a8752cd`. At that revision the 27 chapters contained 58 teaching sections, 415 inventory rows and eight local Python examples. The current edition has 12 demonstrations across the same number of chapters, sections and rows. The original bank had 150 distinct IDs. The first expansion added 25 optional exercises across 16 days. The second added 50 across 22 days. The third added 75 across all 27 days, bringing the total to 300. The curriculum comparison uses the Timeline paragraphs and shared checklists as its reference. The section fingerprints are a regression check for changes to the reviewed material.

The initial comparison found gaps in two-step descent, nonlinear separation, device placement, AC-3, saturation, fold dispersion, minibatch SGD, causal masking, HMM scaling, weighted A* and delete relaxation. The chapter text now addresses those topics. The EM example now states all four observations before asking for a prediction. The browser review also caught and verified fixes for next-section navigation after confirmation and layout overflow in the convolution illustration.

## Offline teaching review

All 58 sections now include an extra explanation before the practice step. The review traced the first assumption that could prevent a learner from completing the exercise. Examples include deriving residual slopes from a small change on D02, tracing the first resolution proof on D07, normalizing fractional counts on D14 and checking how pooled recall hides uneven performance on D24. The new paragraphs are recorded under **Reasoning** in CHAPTERS.md. The numerical checks in timeline.test.mjs cover selected intermediate results. A learner may still find a step unclear, especially when a listed prerequisite is unfamiliar.

## Beginner explanations

Each of the 58 topics opens with a guiding question, a three-paragraph explanation and an ungraded self-check with a worked answer. The earlier explanations and practice remain in the same order. The checks are for reflection and have no effect on exercise completion or the error log. The snapshots cover both layers. Readability has not been tested with a class of beginners.

## Daily evidence

| Day | Teaching sections | Evidence for the next step |
| --- | --- | --- |
| D01 | D01-1–2 | A conditional partial proof and a separate diagnostic and experiment log. |
| D02 | D02-1–2 | Chain-rule gradients, finite difference and two manual descent steps. |
| D03 | D03-1–3 | Standalone margin geometry, a 3×3 Gram matrix, a PSD counterexample and a nine-setting grid. |
| D04 | D04-1–2 | Joint table and hidden-class marginalization give the same posterior as an odds update. |
| D05 | D05-1–3 | Compare the D05.2 tensor batch with D05.3 images, then reload the D05.3 checkpoint and compare two rows of ten logits. |
| D06 | D06-1–2 | Fold-local median, paired F1 differences and the ordered prediction contract. |
| D07 | D07-1–2 | Clause elimination, substitution and soundness before the proof exercises. |
| D08 | D08-1–2 | Dijkstra queue removals including a stale entry, A* expansion table, alpha-beta bound and AC-3 queue updates. |
| D09 | D09-1–2 | ROC and precision–recall sweep, calibration and three corrected split designs. |
| D10 | D10-1–2 | Shared hidden node, softmax loss and a numerical gradient around −0.5493. |
| D11 | D11-1–2 | Accumulated gradients, dropout and evaluation mode before a blind rebuild. |
| D12 | D12-1–2 | Mean baseline, fold dispersion and a valid fallback for the tabular rehearsal. |
| D13 | D13-1–2 | Replacement for the old paper slot at 152–156. Audit a delivery log, fit cleanup rules, design features and test an interaction across depots. |
| D14 | D14-1–4 | Two EM updates, three fits on the same 161 points and a rank-one PCA reconstruction. |
| D15 | D15-1–2 | Bellman sweeps give [0, 5] then [4, 5]. The browser follows the separate exercise through confirmation. |
| D16 | D16-1–2 | Stable forward pass, minibatch procedure, passing finite differences and falling fixture loss. |
| D17 | D17-1–2 | Keyboard-operated filter yields 3, −2 and 5. The drawing and formula agree on weight sharing. |
| D18 | D18-1–2 | TF-IDF, smoothed counts, cosine and causal masking. The 90-minute choice survives reload. |
| D19 | D19-1–2 | Class imbalance, group isolation, vocabulary policy and a reloadable class-map contract. |
| D20 | D20-1–2 | Hoeffding and the union bound give 300 samples in the example. Threshold shattering is shown separately. |
| D21 | D21-1–2 | Enumeration gives 8/11. The second HMM step has mass .59. |
| D22 | D22-1–2 | Five seeded mazes agree on path costs. The weighted counterexample and relaxed plan explain their bounds. |
| D23 | D23-1–2 | Matched baseline, isolated changes and subgroup bias that cancels in the aggregate. |
| D24 | D24-1–2 | Attention weights yield 4 and 3. Factor multiplication and the fairness comparison use explicit denominators. |
| D25 | D25-1–2 | Ranked retests, a changed batch-size calculation and the 120–270 minute plan. |
| D26 | D26-1–2 | The four stages sum to five hours. Submission freezes the work before review. |
| D27 | D27-1–2 | Formula recall, terminal update, output order and the 90–150 minute readiness plan. |

## Shared checklist

| Timeline lines | Teaching sections and practice |
| --- | --- |
| 316–319 | Linear algebra and projections in D02, D03 and D14. Calculus and optimization in D02, D05 and D16. Conditioning and marginalization in D04 and D21. |
| 320–324 | Kernels in D03. Metrics and evaluation in D06 and D09. Uniform bounds in D20. Search and constraints in D08 and D22. |
| 325–329 | Sequential decisions in D15. Clustering in D14. Neural networks in D05, D10, D16 and D17. Text and attention in D18 and D24. Interpretation and privacy in D24. |
| 332–343 | The reference formulas are introduced at D02, D03, D09, D10, D14, D15, D21 and D24 and recalled in D27. |
| 346–348 | Tabular workflow in D06 and D12. Image workflow in D05, D17 and D19. Text workflow in D18 and D19. |
| 350–358 | Metric and baseline in D12 and D23. Splitting in D06 and D09. Reproducibility and controlled changes in D11, D19 and D23. Submission and fallback in D12, D23 and D27. |

## Verification and limits

- `CAIO_TEST_PORT=46270 CAIO_LABS=1 npm test` passed at the reviewed revision. It walked every chapter with outbound requests blocked, rejected model-review requests, ran all eight demonstrations available then and checked chapter layout at 200% CSS zoom. The full suite also visits every bank route and verifies saved drafts, optional budgets, timed isolation, retakes and recovery.
- `node runner/test.mjs`, `node runner/projects.test.mjs`, `node runner/extended.test.mjs` and `node runner/examples.test.mjs` passed with the local Python sandbox. Tests use small fixtures including a prepared FashionMNIST subset. The suite uses accelerated deadlines.
- Coverage is based on the document and a separate code and content pass in this session. The browser walkthrough checks availability, order, worked outputs and selected calculations. It does not measure how well a learner can solve every task unaided. See the expanded concept and depth audit below for the paragraph cross-reference and follow-up teaching.
- Demo edits last until reload. Running a demo restarts the shared Python worker in an example directory. Graded files and saved work stay intact. The demo controls are outside the timed interfaces.
- The current bank contains 300 questions, including 116 scheduled questions. D13.6–D13.10 replace D13.1–D13.5. The old IDs remain reserved for the archive. The four active papers are on D12, D19, D23 and D26.

## Expanded concept and depth audit

[The chapter inventory](CHAPTERS.md) records 190 individual Timeline paragraph placements and 415 concept, practice and pass-condition rows. Read each row with its anchored explanation, prerequisite, example, practice, and day pass rule. A blank exercise field points to instruction and practice inside the chapter. It does not indicate a missing bank entry. [Exercise coverage](COVERAGE.md) carries the exact priority, difficulty, time, objective and expected work for each of the 300 exercises.

The supplementary teaching paragraphs address one or more previously compressed steps on every day. They include a worked L1 kink in D02, the probability interpretation needed for D04, first-order substitution in D07, ROC versus calibration in D09, the batch loss derivative in D10, EM's local guarantee in D14, fixed-policy evaluation in D15 and a shattering argument in D20. D22 traces a rollout and separates it from expectimax. D24 includes separate explanations of transfer, privacy and fairness. The general writing, debugging and submission chapters use short decision examples in place of further bank questions.

| Reference formula | Where to derive, apply and check it |
| --- | --- |
| Gradient descent | D02-2, including learning-rate behavior and finite differences |
| Linear MSE gradient | D02-1, from the scalar residual to the matrix formula |
| Linear softmax cross-entropy gradient | D10-2 and D16-1, including averaging and dimensions |
| RBF kernel | D03-3, comparing the same distance at two gamma values |
| Bayesian-network factorization | D21-1, with enumeration and the elimination check |
| Bellman optimality | D15-1 and D15-2, contrasting fixed and greedy policies |
| Q-learning | D15-2, including a terminal transition |
| Gaussian mixture responsibilities | D14-2, carrying the weighted contributions through two steps |
| Scaled dot-product attention | D18-2 and D24-1, including masking and shape checks |
| Multiclass cross-entropy | D10-2 and D16-1, using log-sum-exp and the target row |
| Additional metrics and kernels | D09-1 for precision, recall and F1, D14-4 for explained variance and D03-2 for the polynomial kernel |

The audit used the stated math, ML and programming prerequisites and checked source locators against the relevant public sections. Optional resources with access limits and their offline substitutes are listed in [Curriculum coverage](CURRICULUM.md#reading-access-and-offline-alternatives). Automated checks show the material and examples are reachable and reproducible. Independent learner performance and how much optional depth a particular learner needs are outside that evidence.
