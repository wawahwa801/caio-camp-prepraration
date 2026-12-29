# Stage 1 alignment review

The Website plan defines the topic numbers below. The new material is integrated into existing teaching anchors. Search Problems for a concept or open the appropriate day. On practical days use **Show day explanations after your attempt**. On D23 the alternative rehearsal also has a direct button. D00 is available from Home or D01.

## Calendar and tradeoffs

The maximum schedule stays at 5,610 minutes (93 h 30 min). The 116 scheduled exercises share the lesson budgets. Of the other 184, 15 now count toward completion. The original 116 comprise 48 Priority, 51 Core and 17 Enrichment exercises. The ten changes to camp priority affect completion, with source labels and historical grades preserved. A practical self-check requires written evidence and independent credit. It cannot authenticate an external artifact.

The following is a suggested allocation for the new explanations and checks. Minutes are estimates, with no additional required hours. Each row shows an existing slot to use once. New explanations can replace part of the original walk-through of the same skill. The full versions remain accessible.

| Day | Before → after, min | Allocation within the day |
| --- | --- | --- |
| D04 | 90 → 90 | Use the first 25 conditional-rule minutes for the counting argument and 10 of the numerical posterior minutes for the log score. |
| D06 | 270 → 270 | Use 40 of the 60 model comparison minutes for trees, neighbors and metric definitions. Finish the fold comparison in the remaining 20. |
| D07 | 90 → 90 | Use 20 of the 25 models and entailment minutes for rule traces and countermodels. |
| D08 | 90 → 90 | Use the 30-minute A* and Dijkstra block for the common frontier comparison. |
| D09 | 90 → 90 | Use 15 of the 30 split-design minutes for expanding folds and model selection. |
| D12, D19 | 270 → 270, 300 → 300 | Use five minutes of the existing export/report review for each harm decision after practice. Timed papers are unchanged. |
| D14 | 270 → 270 | Replace the 55-minute full EM proof with 15 minutes of intuition and 40 minutes of D04 and D21 practice. |
| D15 | 270 → 270 | Replace the 55-minute contraction proof with 15 minutes of intuition and 40 minutes of D07 chaining and D08 frontier practice. |
| D16 | 270 → 270 | Replace the 55-minute sweep with one 15-minute capacity comparison and 40 minutes of D06 model code. |
| D18 | 270 → 270 | Replace the 50-minute representation comparison with a 15-minute example and 35 minutes of D09 audit practice. At 75 or 90 minutes this releases zero. |
| D21 | 270 → 270 | Use the first 15 of 60 filtering minutes for the transition calculation. |
| D22 | 270 → 270 | Use 40 of 60 search lab minutes for minimax and beam search. Retain 20 for the original trace comparison. |
| D23 | 270 → 270 | The optional delivery rehearsal substitutes for a practice pass through scope, baseline, experiments, errors and export (35 + 55 + 75 + 70 + 35). Reserve five minutes of delivery for the decision. Sensor credit still requires the original work. Doing both rehearsals takes extra time. |
| D24 | 270 → 270 | Replace the 60-minute essay with a 15-minute model choice and the shared 45-minute ethics lesson. Count this lesson only once. |
| All other days | unchanged | Original allocations. D25 and D27 retain their shorter routes. |

The five shortened exercises release at most 200 minutes after retaining 75. With the 210 minutes of integrated teaching and postmortems above, this gives 410 minutes of changed instruction and practice. D00 is an optional 45–60 minute preface outside the clock. Choose day subtracts official sessions when estimating available minutes. A short day can require deferring a revisit. No savings are claimed for work already omitted. No additional review shortening or prerequisite waiver is assumed.

## Evidence and independent checks

These are reference attempts and software checks, not results from a human pilot. The existing Solution workflow still controls scored work. Embedded checks are ungraded. Copy scratch answers to Notes or download scripts before reload.

| Anchor and syllabus topics | Reference attempt and review |
| --- | --- |
| D00 · 1–25, 257–261 | The cart moves deterministically given the true slot even with a noisy reader. A verified initial position and complete action log change what can be inferred. The browser check hides one sensor and confirms that only observation needs revision. |
| D04-1, D04-2, D21-2 · 68, 71, 76–83, 118, 165 | From P(A ∩ B) = P(A)P(B given A) = P(B)P(A given B), divide by positive P(B). In the changed example 18/36 is 0.5. The log odds −2 + 3 − 1 tie. A duplicate observation invalidates factorization. The interactive table yields 12/30 and filtering starts from (0.85, 0.15) after two transitions. |
| D06-1 · 90–91, 124, 143, 171–172 | Fresh flags 0011 split at 2.5. Two pure leaves remove all 0.5 impurity. The right leaf predicts 1 and 15 min. The executable eight-row example gives gain 0.125 at 3.5. Self-assess the stopping justification separately. |
| D06-1, D09-2, D23-2 · 87–88, 126–133, 139–151, 184 | With 29 training fits the linear model wins on expanding folds. Audit MAE is 2.382 min. R52 has missing distance and residual −10.604 min. Compare an indicator for missing distance before changing imputation. Reloaded predictions agree. The eight-row median baseline scores 7.3125 min on held-out MAE and the final pipeline scores 1.5589. These synthetic checks demonstrate file handling and reproducibility. They cannot estimate real delivery performance. |
| D07-1 · 216–219, 229 | Fresh proof from rain and cold derives ice, then delay. The reverse direction fails when delay alone is true. Correct the inference by requiring both premises. The cyclic Python example derives C, D, E once each. |
| D08-1, D22-1 · 28, 31, 35, 42, 44, 49–57, 62 | Greedy accepts cost 7. A* reopens A and returns 5. All seven frontier policies run in the browser. Removing the goal exhausts the graph. Alpha-beta returns 4 with six or seven leaf visits. Width-one beam selects SAG. |
| D12.5, D19.5, D23.5 | The D12 synthetic classifier fits on age and preserves the sample ID order for 40 rows. Its scored macro F1 is 0.8496. The alternative regression workspace uses a separate project and does not write to any mock. |
| D06-2, D12-2, D19-2, D23-2, D24-2 · 154, 193–215 | At the initial outreach threshold, group B misses 2 of 6 eligible cases. One changed outcome moves recall by 16.7 points. Offer accessible review and track missed cases, review burden and appeal delays. Declining deployment pending more evidence is defensible. |

## Reproduction and limits

Run `npm run test:stage1` after installing the existing local runner dependencies. The tests use temporary profiles. The browser checks block external requests and flag any attempted reviewer call. They cover the 300 original routes, the five original paper rosters (5 + 5 + 5 + 5 + 6), worked-code visibility, interactive calculations and the alternative submission. The runner checks missing, duplicate and reordered IDs, bad units, invalid values and binary labels. The validator checks the unit header and plausible range. It cannot infer the units of a plausible but mislabeled number. Local holdout labels are excluded from the browser and training files. A local practice scorer is not a secure exam service.

No Stage 1 teaching point identified here requires an external explanation. Python execution requires the local environment. Official questions remain external. Independent learner comprehension and actual time to mastery have not been measured.

## Follow-up audit against the missing curriculum

The second review found gaps behind several topic labels. D04-2 now contrasts marginal independence with conditional independence using a joint probability of 0.41 versus 0.25. D05-3 adds a recovery diagnostic for matching logits with reversed labels. D08-1 covers route changes, local minima, ridges and saddles. The shared ethics lesson explains token generation and iterative image denoising. Stage 2 links these topics to applied exercises. Original D05.5 marks remain associated with the existing early-stopping rubric. The extra recovery check is advisory.

The 300-question bank, 114 required exercises and five original rosters remain the basis of progress. The missing-topic audit is an instructional mapping. It does not imply that every topic now has its own scored question or that Stage 3 is complete.
