# Curriculum coverage

The 27 days span five phases. There are 116 scheduled question and solution pairs, 181 original supplements and three attributed adaptations. Extra practice IDs use the day prefix and a P suffix. Retries, readings and alternative routes contribute zero to the total.

All scheduled objectives are timeline priorities. Fifteen additional exercises count toward completion. The remaining 169 supplements are enrichment. The [official overview](https://iaiocanada.com/caio-2026-27/) and [preparation page](https://iaiocanada.com/prepare/) describe two selection days with five-hour rounds. Topics and time allocations here are practice choices. D12 and D23 are shortened rehearsals. D19 and D26 have five-hour budgets. All four support untimed study and timed simulation.

## How to follow the course

**Home** lists the five phases in calendar order. Expand a phase to open a session. **Required exercises** on the lesson shows the Priority and Core tasks in chapter order. Numeric IDs identify saved work, so their order can differ from the study sequence. D04, D09, D14, D20, D21, D22 and D24 contain such pairings. The official session allowance and shorter budgets can defer work without removing it from the course.

Use **Jump to… → Day checkpoint** to compare your work with the day’s pass condition. Each day also has one ungraded [recall question](src/curriculum/recall.ts) that changes an input or assumption and links back to the relevant explanation. See the [lesson audit](LESSON-AUDIT.md) for the revised examples and the [final sessions](#competition-practice-and-rehearsal) for both schedules.

## Integrated Timeline chapters

Learn presents each day as one continuous lesson. Each concept leads straight into its related practice, including the full workspace for each coding problem. Problem search includes the teaching titles and topics. The existing exercise headings, calculation fields, Python starters, submission records and retry IDs retain their roles. Chapter checks carry no marks. Each editable demonstration runs in its own local directory and starts a fresh process. Prediction, code and interpretation drafts remain in memory while navigating. Reload clears them. The graded project and global notebook use their existing persistent stores.

[Chapter inventory](CHAPTERS.md) lists prerequisites, placement, reasoning, examples, starting hints, checks, evidence and review status. The starting hints are ungraded and separate from the two hints attached to each assessed exercise. Run `node chapters.mjs` to check placement and the generated report. The Timeline line ranges refer to the source version used for authoring. New edits to the source need a fresh comparison.

| Earlier coverage | Addition in the lesson |
| --- | --- |
| D03 introduced dot products and valid kernels but assumed familiarity with the dual. | D03-1 and D03-2 connect margin geometry to the constraints, multipliers, score and a PSD counterexample before the matrix editor. R4 §4.6 begins on p. 90 and §4.6.4 on p. 92. The deeper kernel treatment includes §7.4 on p. 145 and §7.7 on p. 148. |
| D05 split the graph, update and full project across different exercises. | D05-1 through D05-3 follow the batch into a validation checkpoint. The demonstration uses synthetic images with the same dimensions and random inputs. Its loss checks execution only. |
| D14 described a weighted update. The density and singular-value checks depended on extra practice. | D14-2 carries a fixed-variance example through two E and M steps. D14-3 shows three fits on identical standardized points. D14-4 computes the principal direction and reconstruction without the optional bank items. |
| D18 only offered 75 or 270 minutes. | The 90-minute option reserves 35 for sparse features, 40 for attention and 15 for review and corrections. |
| D22 asked for a comparison of search methods. | D22-1 includes a seeded independent grid demonstration with the same ties and explicit unreachable cases. |

The plots use the seed and transforms in the D14-3 demonstration. To refresh the offline data, store the standardized coordinates rounded to four places as rows and each estimator’s predicted labels by class name in `src/curriculum/partitions.json`. Compare cluster membership up to label permutation.

## Additional practice

The 75 questions in [appliedPractice.ts](src/curriculum/appliedPractice.ts) include six untimed questions on each of D12, D19, D23 and D26. The other 51 appear on the remaining 23 days. The practice questions use new IDs and separate answers. Timed sessions continue to load the original scheduled IDs only. The new exercises cover proof repair, intermediate representations, code tracing and unfamiliar applications such as forecasting, audio segmentation and delivery planning. Each includes two hints, a worked solution, four rubric criteria and a component retry.

The preceding 50 questions in [independentPractice.ts](src/curriculum/independentPractice.ts) cover 22 days. They include device placement and gradient flow on D05, stratification on D06, density clustering on D14 and identifying the first error on D25. Each has two hints, a worked solution, four rubric criteria and a separate retry. Practice remains optional, including the eight additions beside the PyTorch and tabular labs.

The 25 additions in [extraPractice.ts](src/curriculum/extraPractice.ts) use unused P identifiers and stay outside the 116 scheduled exercises. Their placement follows the concept being practised. For instance, D14.P4 follows the first centroid lesson and D14.P3 follows the mixture lesson. Each addition includes its own worked solution, two hints, four rubric criteria and a parameterized component retry in [reviewSkills.ts](src/reviewSkills.ts). The integrated diagrams on D10, D14, D16, D20 and D24 use separate examples from the assessments.

## Exercise coverage

The [300-row coverage table](COVERAGE.md) maps each Learn objective to prior skills, assessed work, an example and an exit check. Open Quick refresher in Learn for the prerequisite references. The 116 scheduled questions have matching solutions. The five new Day 13 IDs leave earlier paper records intact. The 34 additions retain their existing IDs. All 140 title-only objectives now describe observable outcomes. D05 and D06 retain their ten existing objectives.

Run `node curriculum.test.mjs --write-coverage` after content edits and review the table diff. The normal test rejects stale rows, duplicate objectives and missing or forward prerequisite references. The teaching step column records the operation to check between the explanation and the example. The review assumes high-school contest math, basic gradients and variance, and USACO Silver programming. For each exercise, read the objective and explanation, follow the named step with different inputs, then attempt the prompt without readings or solution access. Keep uncertain prerequisites in Quick refresher.

### First unsupported steps addressed

| ID | What the learner needed before attempting the task |
| --- | --- |
| D01.2 | Break a frontier tie and replace an expensive goal path. |
| D02.1 | Multiply rows by columns and transpose before forming a matrix gradient. |
| D03.3 | Fit and score one scaled classifier before running the grid. |
| D05.2 | Follow a scalar gradient into both Adam estimates and a weight update. |
| D06.2 | Count both classes for a majority prediction and average their F1 scores. |
| D13.7 | Parse mixed distance units, record missingness and reuse the training median. |
| D20.1 | Invert a probability bound through the sign change and square root. |
| D24.P1 | Apply a permutation to both axes and trace a separate distance-matrix proof. |

### Difficulty review

The review changed 32 ratings. Day 13 retains its scheduled weights and minutes as an untimed lesson. Camp progress counts 49 Priority and 65 Core exercises. D12.5, D19.5 and D23.5 now count as Priority. D03.3, D05.5, D07.3, D08.3, D17.5, D22.5 and D26.6 now count as Core. The other 17 scheduled extensions and 169 extra problems count as Enrichment. Each lesson carries an explicit difficulty so a starter, timed day or priority label cannot determine it. Difficulty also affects default hint delays.

| Level | Before | After | Reasoning expected |
| --- | ---: | ---: | --- |
| Introductory | 9 | 12 | Repeat a complete application, such as pooling or a forward pass. |
| Intermediate | 91 | 96 | Connect several taught operations, such as a search trace and a consistency check. |
| Advanced | 43 | 38 | Derive or defend the method, specify assumptions and diagnose a failure. |
| Olympiad | 7 | 4 | Recognize a proof technique and transfer it from a different argument. |

D05.3 and D06.2 require defending evaluation and fitting boundaries. D11.2 reuses an established training loop. D26.1, D26.4 and D26.6 apply earlier curvature, concentration and validation methods under time pressure. The four Olympiad tasks involve a tight lower bound, changing maximizers, permutation symmetry or constructing proofs and counterexamples.

### Offline evidence

The isolated Chrome course test blocks external requests. It checks all 300 routes for an explanation, teaching step, worked example and prompt in order. It also opens the ten scheduled D05–06 lessons and their editors. These checks establish availability and order. The content review is separate from user testing and independent key verification.

With seed 42, `node runner/test.mjs` exercised the seven D05–06 code starters with reference completions. Quick FashionMNIST used 1,600 training and 400 validation images. Accuracy was 62.75%, 72.75% and 76% over three epochs. The synthetic fallback was checked separately. The runner reloaded the checkpoint, resumed an interrupted run, rejected label 8 with eight outputs, accepted the repaired ten-output model and checked the three learning-rate records.

On the same five stratified folds of 240 development rows, majority and logistic regression averaged 0.3565 and 0.8688 macro F1. The comparison starter also ran forest and boosting fits. The export accepted all 40 predictions in order and rejected reversed rows. These measurements illustrate a local run and set no scoring threshold.

## Day coverage

| Day | Assessed skill | Minutes | Scheduled | Extra | Pass rule |
| --- | --- | ---: | ---: | ---: | --- |
| D01 | Diagnostic | 90 | 3 | 5 | Identify five weaknesses and save a justified partial solution with a verification plan. |
| D02 | Calculus and optimization | 90 | 3 | 8 | Derive linear and logistic gradients unaided and verify a coordinate numerically. |
| D03 | SVMs and kernels | 90 | 3 | 7 | Check four kernel or margin calculations and defend a validation-based choice. |
| D04 | Bayesian reasoning | 90 | 3 | 7 | Normalize two posteriors and explain why conditioning can create dependence. |
| D05 | PyTorch fundamentals | 270 | 5 | 6 | Rebuild the training loop unaided and save a validated model. |
| D06 | Tabular ML | 270 | 5 | 6 | Compare on identical folds and export complete ordered predictions. |
| D07 | Logic and resolution | 90 | 3 | 6 | Write three resolution arguments and distinguish entailment from satisfiability using countermodels. |
| D08 | Search and constraints | 90 | 3 | 8 | Trace a frontier, justify a pruning decision and propagate domains without notes. |
| D09 | Evaluation and leakage | 90 | 3 | 9 | Repair three flawed evaluation designs and explain why each estimate was biased. |
| D10 | Neural network derivatives | 90 | 3 | 7 | Compute all gradients of a small network and check shapes, signs and scale. |
| D11 | PyTorch rebuild | 90 | 3 | 6 | Rebuild an unaided loop and document which checkpoint skills need repair. |
| D12 | Tabular mock | 270 | 5 | 6 | Submit a reproducible pipeline, two controlled changes and a verified full-length file. |
| D13 | Data cleanup and feature engineering | 270 | 5 | 3 | Rebuild a cleaned table without leakage, justify each derived feature and measure its contribution on identical held-out groups. |
| D14 | Clustering and PCA | 270 | 5 | 10 | Trace two EM iterations, compare clustering methods and derive an update or PCA projection. |
| D15 | Decisions and reinforcement learning | 270 | 5 | 9 | Reconcile hand updates with a planned policy and explain deviations in a learned policy. |
| D16 | Networks from scratch | 270 | 5 | 7 | Demonstrate falling loss on easy data, verify three smooth coordinates and explain a failure mode. |
| D17 | Computer vision | 270 | 5 | 7 | Trace image shapes, compare to an MLP and reload a validated CNN. |
| D18 | Language and attention | 270 | 5 | 7 | Build a text classifier and compute TF-IDF, cosine similarity and masked attention correctly. |
| D19 | Vision or text mock | 300 | 5 | 6 | Produce one valid artifact and distinguish clean performance from robustness. |
| D20 | Statistical learning | 270 | 5 | 8 | Derive a simultaneous risk bound, prove a VC dimension and repair validation. |
| D21 | Bayesian networks and HMMs | 270 | 5 | 8 | Compute a posterior by elimination and enumeration and normalize a forward message. |
| D22 | Planning and search | 270 | 5 | 9 | Verify optimal cost against Dijkstra, solve a constrained grid and justify a minimal plan. |
| D23 | Unfamiliar practical | 270 | 5 | 6 | Deliver a valid baseline and final artifact with two controlled comparisons and a recovery plan. |
| D24 | Modern machine learning | 270 | 5 | 9 | Verify masked attention, reconstruct missing ratings and interpret two fairness gaps. |
| D25 | Targeted repair | 120–270 | 4 | 4 | Demonstrate three corrected recurring errors on independent retests. |
| D26 | Theory mock | 300 | 6 | 6 | Attempt all six parts, justify each proof and check signs, dimensions and response format. |
| D27 | Readiness review | 90–150 | 4 | 4 | Explain your workflow and execute the essential checks from memory. |

The study plan and problem estimates describe the same minutes. Defer Enrichment first. D18 offers a 90-minute theory core and retains the 75-minute compact route. D25 and D27 show their full budgets plus instructions for shorter sessions. Day 13 replaces the extra scientific paper. D26 retains the theory rehearsal. The table lists stable lesson IDs. The calendar order is described below.

### Competition practice and rehearsal

The default sequence follows D19–D24 with D26, D25 and D27. Competition practice covers 32 required exercises in 1,560 required minutes out of 1,650. Rehearsal covers 12 in 525 minutes out of 720. With **Fixed dates**, D25 returns to competition practice. Both routes include 44 required exercises in 2,085 minutes out of 2,370 before official sessions.

| Lesson | Practice sequence and purpose |
| --- | --- |
| D19 | Check D18.3 before the standard text mock. Use the separate image variant for vision work. |
| D20 | Pair D20.2 with D20.P4 on shattering. Spend the last ten minutes comparing two groups with equal accuracy and different miss rates. |
| D21 | Follow D21.1–2 with D21.4 and D21.P5 on elimination and factor size. Then do D21.3 with D21.P8 on filtering. |
| D22 | Test the heuristic from D22.1 in D22.3 before chance nodes, backtracking and planning. The required work fills 270 minutes. |
| D23 | Use the less familiar sensor or delivery task. Save grouped errors for D24 and keep the final 35 minutes for delivery. |
| D24 | Pair D24.1 with D24.4 on attention and masking. Compare group rates in D24.3 and D24.P2 before reconstructing ratings in D24.2. Use the review allowance for a short theory paper or the prerequisite you missed. |
| D26 | Keep 300 minutes together, including scanning and checking. Confirm each result so missed marks can inform repair. |
| D25 | Allocate 35 minutes to ranking errors, 45 to changed retakes and 60 to a rebuild. On fixed dates, use another 60 minutes for D25.4 when available. |
| D27 | Use 25 minutes each for recall and file checks, then 35 for one failed derivation. Keep the rest light. |

[Planner ordering](src/studyOrder.ts) preserves lesson and assessment IDs. The [D24 mini papers](src/MiniTheory.tsx) are optional and outside the 300 graded exercises. Their prompts and deadlines are separate from every full simulation.

### Day 13 · Data cleanup and feature engineering

The dispatch example runs through both parts of the lesson. D13.6 defines the prediction cutoff, target and validation unit. In D13.7, clean units and invalid entries, preserve flags and check row identity in pandas. D13.8 compares density, log and circular features. In D13.9, refit two linear models on identical held-out depot splits and interpret paired prediction errors. The required work takes 220 minutes. Use the remaining 50 minutes for the optional deployment case or review.

D13.P7–P9 cover rare categories, historical aggregates and outliers. Three additional enrichment slots now support clustering distortion (D14.P10), Bellman decisions (D15.P9) and sample-mean bounds (D20.P8). Old D13.1–5 and D13.P1–6 records stay separate from current grades and retries. No new timed session starts on Day 13.

## Grading and evidence

Every lesson includes a refresher, explanation, worked example, attempt, two hints, solution, common mistake, exit question and optional reading. Four criteria give up to eight points. Award two for complete evidence, one for partial evidence and zero for missing or incorrect work. Accept equivalent correct methods. Use the reasoning criteria even when arithmetic or execution fails. For experiments, judge controls, measurements and interpretation against the reference method. There is no fixed winning score.

147 exercises include numeric checkpoints. Eight written tasks (D01.2, D03.P1, D08.3, D08.P1–P3, D14.P1 and D22.P2) also offer optional numerical steps. These preserve the written task and rubric. The checker stops at the first missing or inconsistent step. D03.1 checks matrix entries and symmetry separately. D03.2 checks the weight and score fields. D04.1 checks joint masses and posterior. Decimal, fractional and arithmetic entries use absolute tolerance 0.0001 except D18.2, where 0.0005 allows the requested three decimals. These diagnostics appear after submission. The learner assigns rubric credit and keeps the submitted snapshot.

## Content review for sections 1.5–1.10

Use [the coverage table](COVERAGE.md) to plan a lesson and [the instructor key report](KEYS.md) to audit an exercise. The latter contains answers. It is excluded from the learner interface. Run `node curriculum.test.mjs --write-coverage` to regenerate both reports, then `node curriculum.test.mjs` to check them. No IDs, original priorities, schedule totals or stored attempt fields changed.

### Lesson and checkpoint handoff

- D03.1–2 trace a Gram matrix, its quadratic form and four distinct classifier quantities. D08.1–2 trace the queue, a reopened state, a tie and a pruning bound. D11 uses the final 30 minutes in place of D11.3 for eight checks with prerequisite and recovery links. Review failed steps outside the D12 timer.
- D12, D19, D23 and D26 have separate pre-mock examples with different inputs. The simulation view omits these notes. Complete preparation within untimed practice. Do not add another worksheet to a timed session.
- D14–18 include a full responsibility update, centered projection, synchronous and terminal backups, a restored finite difference, overlapping receptive fields, token counts and normalized attention. The D18 short route uses 35 minutes for D18.1 and 40 for D18.2. Save both calculations. Resume D18.3–5 later. A short session does not satisfy the full lab checkpoint.
- D19–27 cover matched corruption, uniform bounds, sum versus max inference, uncertain planning, observed-only ratings loss and fairness denominators. For proofs, the D14.5 and D15.5 examples teach tight bounds and changing maximizers. D24.P1 uses a separate distance-matrix argument before the attention proof. D25.4 uses a telescoping argument and a counterexample.
- The 27 schedules pass arithmetic checks. Completion still requires the stated artifacts and independent work. No calendar day or learner record was marked complete by this review.

### Key verification and corrections

| Scope | Evidence and limits |
| --- | --- |
| 139 calculations and 8 written tasks with numerical steps | [Prompt-based calculations](key-evidence.mjs) check every numeric field, including negative signs, fractions, finite decimals, rounding and malformed input. Written reasoning is assessed separately. |
| 121 written responses | The instructor report supplies witnesses, bounds, or acceptance conditions. Accept algebraically equivalent answers, valid alternate proofs and countermodels meeting the same premises. A learner-selected paper, personal error history or free-form report has no single predetermined response. |
| 40 labs | `node runner/test.mjs` and `node runner/extended.test.mjs` run positive cases and defective outputs. The latter includes deliberately small fixtures. A shape or range pass alone cannot verify training, data separation or a report. |
| Independent lab baselines | `.venv/bin/python -B runner/reference_checks.py` uses temporary files and the prepared Quick image cache. It computes paired folds, 10,000 grid episodes, NumPy derivatives, CNN validation, text corruption, noisy-feature fits, elimination, search, Latin-square solutions and grouped sensor evaluation. The other starter runs cover D03.3, D05–06, D11.2, D14.3, D18.3–4 and D24.4. |
| Remaining limits | The review covers Quick and specified fallback routes. It does not certify every optional dataset, a fresh full-size Adult or FashionMNIST run, external grading or learner-specific submissions. No unresolved fixed numeric key mismatch remained. |

The D16.4 maximum absolute discrepancy was below 3×10⁻¹³ across W1[0,0], W2[0,1] and b1[0]. The D17 model contained 20,490 parameters. A one-epoch matched Quick run gave 56.25% baseline and 53.5% augmented validation accuracy. These are test observations, with no required model ranking. The D21.4 posterior matched enumeration at 28/47. The D22.4 solver counted 11 and 12 calls under the convention in the key.

| IDs | Change |
| --- | --- |
| D08.3 | Separate the first simultaneous pruning pass from propagation to a fixed point. |
| D14.5, D15.5, D24.P1 | Include two EM iterations in scoring, explain the boundary discount and give a two-token causal counterexample. |
| D18.1, D18.2 | Round twice the unrounded IDF to 2.8109. Keep full precision through the weighted sum and accept three-place inputs. |
| D19.5, D22.4 | Remove an unsupported run-count requirement and specify the recursion-count convention. |
| D25.1, D26.4, D26.5, D27.1, D27.4 | Include short histories and both rankings, derive the probability bound, specify row orientation, annotate equation contracts and give an explicit review budget. |
| D12.5, D19.4–5, D23.5, D24.5, D25.4, D26.3 | Align the report lengths, perturbation, proof, fallback and search deliverables with the prompt. |
| D18.1, D25.2 | Retry the taught smoothing convention and the changed-prior fallback. |

### Marking and retries

The skill column in KEYS.md uses the same stable IDs as the planner. Each first retry shows the changed input and expected component answer. Later attempts vary the input by index. The editable cause suggestion uses the lesson misconception. A scalar retry can clear a reminder only. All 300 tasks need the full original rubric to establish independent work. Award method credit separately from arithmetic, output checks and model performance. A valid alternative earns the same marks.

## Further practice

- D02–04 add optimization stability, nonsmooth penalties, kernel validity, slack, prior shift and numerical stability.
- D07–11 add quantifiers, repeated states, minimax sensitivity, limits of propagation, costs, prevalence, parameter sharing and gradient accumulation.
- D14–18 add density clusters, SVD, policy improvement, alternative updates, stopping bounds, symmetry, stable losses, receptive fields, efficient filters and representation limits.
- D20–24 add sample complexity, prediction risk, state decoding, elimination cost, heuristic proofs, equivariance and fairness tradeoffs.

## Credits and redistribution

The [resource catalogue](src/curriculum/lesson.ts) contains R1–R24. R23 links to the publisher’s entry for Sutton and Barto, second edition. External papers, data and websites remain subject to their providers’ terms. No external dataset or paper is bundled here.

D08.P1–P3 adapt exercises 1–3 of Eljakim Schrijvers, [IAIO Training, January 2026, §8.11, page 177](https://iaio-official.org/wp-content/uploads/2026/02/IAIO-Training-Eljakim-Schrijvers.pdf#page=177), under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). The adaptations change graphs, costs, traversal rules and payoffs, and add admissibility repair, a varying leaf and worked explanations. Keep this attribution and the noncommercial terms with the adaptations. The MIT license applies to the software. R4 §4.6.4 on page 92 is optional reading for the independent kernel lesson.

### Reading access and offline alternatives

All 24 destinations responded during review. R10 and R11 returned course titles with no readable lesson content. R13 restricts linked documents to Stanford accounts. R23 is a publisher listing. R22 redirects to the renamed course. These are access limits, and no online material is required to complete the local route. Section references for individual exercises are in COVERAGE.md.

| Source | Locator | Access | Local alternative |
| --- | --- | --- | --- |
| [R1](https://iaiocanada.com/caio-2026-27/) | National Training Camp and team selection | Public overview | D27 readiness plan |
| [R2](https://iaiocanada.com/prepare/) | National Training Camp preparation and round format | Public guidance | D25 repair plan |
| [R3](https://iaiocanada.com/participate/) | Registration period and eligibility | Public overview | D01 diagnostic |
| [R4](https://iaio-official.org/wp-content/uploads/2026/02/IAIO-Training-Eljakim-Schrijvers.pdf) | IAIO Training contents | Public PDF | D03 kernel example and D08 traces |
| [R5](https://iaio-official.org/webinars/) | Webinar 7, AI Search | Public index, videos need network access | D08.1 frontier |
| [R6](https://inst.eecs.berkeley.edu/~cs188/fa26/) | Lectures 2–7 on search and 13–18 on inference | Public schedule, some course tools may require enrollment | D08, D21 and D22 worked traces |
| [R7](https://docs.pytorch.org/tutorials/beginner/basics/intro.html) | Datasets and DataLoaders, Build Model, Optimization | Public tutorial | D05.1–3 |
| [R8](https://docs.pytorch.org/tutorials/beginner/introyt/trainingyt.html) | Training loop and validation | Public tutorial | D05.2 and D11.2 |
| [R9](https://scikit-learn.org/stable/user_guide.html) | Supervised learning and preprocessing | Public guide | D06.2 pipeline and D12 Quick |
| [R10](https://www.kaggle.com/learn/intermediate-machine-learning) | Pipelines, Cross-Validation and Data Leakage | Interactive page, lesson access unverified | D06.1–3 |
| [R11](https://www.kaggle.com/learn/feature-engineering) | Creating features and PCA | Interactive page, lesson access unverified | D06.5 and D13.8–9 feature experiments |
| [R12](https://iaio-official.org/wp-content/uploads/2025/11/IAIO2024_scientific_round_test.pdf) | Scientific round, Question 1 onward | Public PDF | D01.3 and D26 local theory practice |
| [R13](https://cs229.stanford.edu/) | Syllabus and course materials | Stanford login required for linked course documents | D14.4 and D26.4 |
| [R14](https://www.3blue1brown.com/topics/neural-networks) | Neural networks and backpropagation | Public video index | D10.1–3 |
| [R15](https://d2l.ai/) | Attention scoring and masking, §10.2 | Public textbook | D18.2 and D24.1 |
| [R16](https://scikit-learn.org/stable/modules/cross_validation.html) | Cross-validation iterators and multiple metrics | Public guide | D06.2–3 matched folds |
| [R17](https://scikit-learn.org/stable/common_pitfalls.html) | Data leakage and pipelines | Public guide | D06.1 leakage audit |
| [R18](https://scikit-learn.org/stable/modules/svm.html) | SVC and RBF kernel parameters | Public guide | D03.3 seeded moons |
| [R19](https://scikit-learn.org/stable/modules/mixture.html) | Gaussian mixture estimation | Public guide | D14.2 responsibilities |
| [R20](https://scikit-learn.org/stable/modules/clustering.html) | K-means, DBSCAN and silhouette analysis | Public guide | D14.1 and D14.3 |
| [R21](https://docs.pytorch.org/vision/stable/index.html) | Datasets and transforms | Public documentation | D17 shape trace and local image fallback |
| [R22](https://huggingface.co/learn/nlp-course/chapter1/1) | Course introduction and tokenizers | Public course, redirects to LLM course | D18.1 and D18.3 synthetic text |
| [R23](https://mitpress.mit.edu/9780262039246/reinforcement-learning/) | Reinforcement Learning, second edition | Publisher listing, full text not verified here | D15 Bellman and grid exercises |
| [R24](https://docs.pytorch.org/tutorials/beginner/basics/autogradqs_tutorial.html) | Computing gradients and disabling tracking | Public tutorial | D05.2 and D16.4 |

## Integration and checks

- Run `npm test` for type checking, production build, content checks, numerical checkpoints and offline Chrome tests. Run `node curriculum.test.mjs` for content checks alone. The tests compare original labels and budgets by ID, check distinct prompts and keys, parse every starter and exercise all 300 routes. Numerical tests cover selected key results. Proofs and open-ended rubrics need human judgment.
- All 40 coding exercises use the local runner. See the [setup and verification guide](README.md) and [expected outputs](src/labs.json). D12, D15, D16, D17, D19 and D23 each share a notebook, files and experiment history across coding questions. Written answers and assessment snapshots are keyed by question. D12, D19 and D23 include synthetic holdout scoring. D12 Full also supports the original UCI Adult split. Timed projects allow scoring after submission or expiry.
- The archived D13 paper record uses `v1/D13/official`. Include it in storage migrations. Every exercise has a checked retry for one component skill. Full proofs and programs still use the original rubrics. Timed simulation responses are stored separately under `v1/mock/{day}`. See the setup guide for the four timed days.
- Keep the private study profile and imported attempts outside Git.
