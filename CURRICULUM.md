# Curriculum coverage

The 27 days span five phases. There are 116 scheduled question and solution pairs, 31 original supplements and three attributed adaptations. Extra practice IDs use the day prefix and a P suffix. Retries, readings and alternative routes contribute zero to the total.

All scheduled objectives are timeline priorities. The additional exercises are enrichment. The [official CAIO preparation page](https://iaiocanada.com/prepare/) describes the selection format. Topics and time allocations here are practice choices. D12, D13 and D23 are shortened rehearsals. D19 and D26 have five-hour budgets. All five support untimed study and timed simulation.

## Day coverage

| Day | Assessed skill | Minutes | Scheduled | Extra | Pass rule |
| --- | --- | ---: | ---: | ---: | --- |
| D01 | Diagnostic | 90 | 3 | 0 | Identify five weaknesses and save a justified partial solution with a verification plan. |
| D02 | Calculus and optimization | 90 | 3 | 2 | Derive linear and logistic gradients unaided and verify a coordinate numerically. |
| D03 | SVMs and kernels | 90 | 3 | 2 | Check four kernel or margin calculations and defend a validation-based choice. |
| D04 | Bayesian reasoning | 90 | 3 | 2 | Normalize two posteriors and explain why conditioning can create dependence. |
| D05 | PyTorch fundamentals | 270 | 5 | 0 | Rebuild the training loop unaided and save a validated model. |
| D06 | Tabular ML | 270 | 5 | 0 | Compare on identical folds and export complete ordered predictions. |
| D07 | Logic and resolution | 90 | 3 | 1 | Write three resolution arguments and distinguish entailment from satisfiability using countermodels. |
| D08 | Search and constraints | 90 | 3 | 4 | Trace a frontier, justify a pruning decision and propagate domains without notes. |
| D09 | Evaluation and leakage | 90 | 3 | 2 | Repair three flawed evaluation designs and explain why each estimate was biased. |
| D10 | Neural network derivatives | 90 | 3 | 1 | Compute all gradients of a small network and check shapes, signs and scale. |
| D11 | PyTorch rebuild | 90 | 3 | 1 | Rebuild an unaided loop and document which checkpoint skills need repair. |
| D12 | Tabular mock | 270 | 5 | 0 | Submit a reproducible pipeline, two controlled changes and a verified full-length file. |
| D13 | Scientific round | 270 | 5 | 0 | Attempt every part, mark unjustified steps and rewrite two weak arguments. |
| D14 | Clustering and PCA | 270 | 5 | 2 | Trace two EM iterations, compare clustering methods and derive an update or PCA projection. |
| D15 | Decisions and reinforcement learning | 270 | 5 | 3 | Reconcile hand updates with a planned policy and explain deviations in a learned policy. |
| D16 | Networks from scratch | 270 | 5 | 2 | Demonstrate falling loss on easy data, verify three smooth coordinates and explain a failure mode. |
| D17 | Computer vision | 270 | 5 | 2 | Trace image shapes, compare to an MLP and reload a validated CNN. |
| D18 | Language and attention | 270 | 5 | 2 | Build a text classifier and compute TF-IDF, cosine similarity and masked attention correctly. |
| D19 | Vision or text mock | 300 | 5 | 0 | Produce one valid artifact and distinguish clean performance from robustness. |
| D20 | Statistical learning | 270 | 5 | 2 | Derive a simultaneous risk bound, prove a VC dimension and repair validation. |
| D21 | Bayesian networks and HMMs | 270 | 5 | 2 | Compute a posterior by elimination and enumeration and normalize a forward message. |
| D22 | Planning and search | 270 | 5 | 2 | Verify optimal cost against Dijkstra, solve a constrained grid and justify a minimal plan. |
| D23 | Unfamiliar practical | 270 | 5 | 0 | Deliver a valid baseline and final artifact with two controlled comparisons and a recovery plan. |
| D24 | Modern machine learning | 270 | 5 | 2 | Verify masked attention, reconstruct missing ratings and interpret two fairness gaps. |
| D25 | Targeted repair | 120–270 | 4 | 0 | Demonstrate three corrected recurring errors on independent retests. |
| D26 | Theory mock | 300 | 6 | 0 | Attempt all six parts, justify each proof and check signs, dimensions and response format. |
| D27 | Readiness review | 90–150 | 4 | 0 | Explain your workflow and execute the essential checks from memory. |

The study plan and problem estimates describe the same minutes. Defer Extension work, displayed as Enrichment, first. D18 has a 75-minute alternative. D25 and D27 show their full budgets plus instructions for shorter sessions. D13 records official-paper marks separately in the browser. Choose a single route. The practice set remains available offline.

## Grading and evidence

Every lesson includes a refresher, explanation, worked example, attempt, two hints, solution, common mistake, exit question and optional reading. Four criteria give up to eight points. Award two for complete evidence, one for partial evidence and zero for missing or incorrect work. Accept equivalent correct methods. Use the reasoning criteria even when arithmetic or execution fails. For experiments, judge controls, measurements and interpretation against the reference method. There is no fixed winning score.

64 exercises include numeric checkpoints. D03.1 checks matrix entries and symmetry separately. D03.2 checks the weight and score fields. D04.1 checks joint masses and posterior. Decimal and fractional entries use absolute tolerance 0.0001. These diagnostics appear after submission. The learner assigns rubric credit and keeps the submitted snapshot.

## Further practice

- D02–04 add optimization stability, nonsmooth penalties, kernel validity, slack, prior shift and numerical stability.
- D07–11 add quantifiers, repeated states, minimax sensitivity, limits of propagation, costs, prevalence, parameter sharing and gradient accumulation.
- D14–18 add density clusters, SVD, policy improvement, alternative updates, stopping bounds, symmetry, stable losses, receptive fields, efficient filters and representation limits.
- D20–24 add sample complexity, prediction risk, state decoding, elimination cost, heuristic proofs, equivariance and fairness tradeoffs.

## Credits and redistribution

The [resource catalogue](src/curriculum/lesson.ts) contains R1–R24. R23 links to the publisher’s entry for Sutton and Barto, second edition. External papers, data and websites remain subject to their providers’ terms. No external dataset or paper is bundled here.

D08.P1–P3 adapt exercises 1–3 of Eljakim Schrijvers, [IAIO Training, January 2026, §8.11, page 177](https://iaio-official.org/wp-content/uploads/2026/02/IAIO-Training-Eljakim-Schrijvers.pdf#page=177), under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). The adaptations change graphs, costs, traversal rules and payoffs, and add admissibility repair, a varying leaf and worked explanations. Keep this attribution and the noncommercial terms with the adaptations. The MIT license applies to the software. R4 §4.6.4 on page 92 is optional reading for the independent kernel lesson.

## Integration and checks

- Run `npm test` for type checking, production build, content checks, numerical checkpoints and offline Chrome tests. Run `node curriculum.test.mjs` for content checks alone. The tests compare original labels and budgets by ID, check distinct prompts and keys, parse every starter and exercise all 150 routes. Numerical tests cover selected key results. Proofs and open-ended rubrics need human judgment.
- All 38 coding exercises use the local runner. See the [setup and verification guide](README.md) and [expected outputs](src/labs.json). D12, D15, D16, D17, D19 and D23 each share a notebook, files and experiment history across coding questions. Written answers and assessment snapshots are keyed by question. D12, D19 and D23 include synthetic holdout scoring. D12 Full also supports the original UCI Adult split. Timed projects allow scoring after submission or expiry.
- The official D13 record uses `v1/D13/official`. Include it in storage migrations. Every exercise has a checked retry for one component skill. Full proofs and programs still use the original rubrics. Timed simulation responses are stored separately under `v1/mock/{day}`. See the setup guide for the five timed days.
- Keep the private study profile and imported attempts outside Git.
