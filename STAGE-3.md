# Stage 3 · Priority review for Canadian team selection

Open **Syllabus → Camp preparation** to choose the next required question or an optional review. Use **Complete syllabus** to inspect coverage, open a lesson, or add a concept note. **Back to syllabus** restores the previous results. A topic note appears in **Notes** under Syllabus and uses the existing local backup. Copy ungraded reasoning there if you want to keep it. The exercise bank and the original five timed papers remain the sources of scored work.

## Scope and time

The Website plan keeps five priorities. Draw the 225 minutes from existing review time. Protect official sessions, independent coding, timed practice and corrections. Use only the pieces that fit. The planner subtracts recorded lecture time from each daily budget. Actual study time is entered manually in Choose day. After three complete days the planner suggests an overrun reserve within the same calendar.

| Section | Minutes | Official IDs | Anchors and evidence |
| --- | ---: | --- | --- |
| 3.7 · Transfer | 90 | 184–189, 191–194, 211–212 | D06-2-case, D09-2-case, D20-2-case, D17-2-case, D18-2-case, D22-1-case, D12-1-case. Decide what is observable, compare a baseline, define a split and metric, identify a harm, monitor failure and defend an alternative. |
| 3.3 · Probability and graphs | 55 | 94, 101, 104–105, 115, 157, 168, 173–174, 235, 237–238 | D03-2-gp, D16-2-ntk, D21-1-joint and D12-1-graph. D14-4-more, D20-2-more and D06-2-more supply the existing embedding, limits and gating examples. Reuse D12.P2 for a connected split. |
| 3.4 · Generation | 45 | 154, 159, 161, 168, 200–202, 307–308, 338 | D24-1-tokens and D24-2-images build on masked attention, multimodal embeddings and deployment review. Vary the draw and temperature, recover a denoising step, and separate the generator objective from classifier robustness. |
| 3.8 · Audit | 15 | 1–346 | Filter the versioned [inventory](src/curriculum/priority/syllabus-2026.json) using the [lesson and practice mappings](src/curriculum/priority/audit.ts). Inspect unresolved exercises even when a related exercise has full credit. |
| 3.9 · Readiness | 20 | All chapters | Review the personal criteria below and schedule a changed retry for each repeated major error. This is a review of existing work. Budget separate practice time for any missing attempts. |

[Stage 1](STAGE-1.md) records the earlier anchors, IDs, ten promotions, checks and up to 200 minutes reallocated from five demonstrations. [Stage 2](STAGE-2.md) maps the 14 optional activities to their IDs and records 455 minutes of available study. Neither allocation is a second time credit for this review. The calendar remains 27 days with a maximum of 5,610 minutes.

## Phase B additions

Syllabus links cover 178 distinct exercises, including 94 required tasks. A related exercise can assess just one operation. The scope text distinguishes the ungraded parts. Nine optional seven-minute examples and four eight-minute cases fit into spare review time individually. They add no scheduled minutes. The [verification report](RELEASE-CHECKS.md) records the five flexible required tasks without fixed topical links and the review of the 15 webinar titles.

## Source and coverage

The [official syllabus](https://www.iaiocanada.com/participate/Syllabus.pdf) is dated 29 October 2026. The checked PDF has SHA-256 digest `344dfe14e5bde8fa72ce8cf614385f0fc548de6a51cb10ddf9ea95aa3190dc73`. Each ID, title and unit or subunit marker was compared with the numbered text. Keep this snapshot when publishing another edition. Concept note keys include the edition to prevent reassignment when numbers change.

The 12 chapter starts are 1, 26, 68, 84, 193, 216, 232, 244, 257, 283, 309 and 334. The tracker assigns local study targets. A means derive or implement, B means apply and explain, C means recognize. These levels express the guide's priorities. The PDF limits theoretical questions to webinar topics and allows broader practical preparation. Webinar attendance and eventual question choices cannot be inferred from these IDs.

| Instruction | Count | Remaining work |
| --- | ---: | --- |
| Covered at the assigned depth | 287 | Use the row's worked example and fresh prompt. A grouped exercise provides related evidence and can cover only some of the listed subskills. |
| Partial | 3 | D12-1-field covers 133 and 211 using public UCI Adult observations alongside the seven fictional cases. 339 needs an audio recognition trace, 340 a measured touch versus joint-state comparison, and 341 a synchronized multimodal evaluation. These last three are deferred. |
| Missing and deferred | 56 | 190 and 309–333 cover robotics. 220–228 and 230–231 cover specialist reasoning and knowledge representation. 263–266 and 268–282 cover agent specializations. Keep these visible without adding requirements. |

The audit describes instructional availability. The guide does not verify unaided work outside the app. Hints, reading, links, scratch checks and component retries cannot create an independent grade. A confirmed unassisted full exercise with no outstanding retry counts toward the existing 99 required exercises when designated Priority or Core. Numerical feedback checks submitted fields. The rubric and final Solution decision still determine the learner's record.

## Independent reference work

- **Stage 1.** For two equally sized pure leaves with labels 0011, the initial Gini impurity is 1 − 0.5² − 0.5² = 0.5. The weighted leaf impurity is zero. The gain is 0.5.
- **Stage 2.** In a mask with six pixels in the intersection and ten in the union, IoU is 0.6. Counting both masks without subtracting the shared pixels would double-count the intersection.
- **Stage 3.** For the two readings at −1 and 1 with unit length scale and noise variance 0.04, the observed vector (1, −1) is an eigenvector of the noisy covariance matrix. Its eigenvalue is 1.04 − exp(−2). The mean at −1 is (1 − exp(−2))/(1.04 − exp(−2)) ≈ 0.955785. At zero noise the observed mean is 1 and the latent variance is zero. Enumerating the eight potential products independently gives 6, 2, 1, 1, 3, 1, 2, 2. The four with B = 1 sum to 6 out of 18.
- **Transfer.** A clinic with only first visits has no useful previous-visit feature. Hold out later first visits by patient, compare the longest-wait rule at the same call budget and defer a benefit claim until intervention outcomes can be evaluated.

## Verification and limits

Run `npm run test:stage3` with Chrome installed and a spare local port if the guide is open. The browser test runs in a disposable profile with nonlocal requests blocked. The wider regression checks use the existing local Python environment.

- Production TypeScript and Vite build, curriculum and Timeline checks. The 58 teaching sections retain the reviewed fingerprints, 415 inventory rows, 190 Timeline placements and eight demonstrations. Course checks preserve 300 exercises, 38 labs, 116 scheduled entries, 184 optional bank entries and five original simulations.
- Chapter, Stage 1, breadth, alignment, keyboard, navigation and editor browser suites. Checks include all 300 offline exercise routes, masked attention, diagrams, math rendering, draft recovery, reading position, retakes and separate variant archives.
- Stage 3 browser checks cover 346 unique rows, 269 distinct lesson and problem destinations, 13 added activities, separate chaining and Markov searches, coverage and personal filters, note persistence, focus return and narrow layouts. Link checks establish that destinations render and open. The assignment of teaching depth is an editorial judgment.
- Integration and expiry tests exercise all five original deadlines, lockout, archived regrading and frozen drafts. Backup, recovery, study and review tests exercise rollback, interruption, retry state and existing records. Local lab checks exercise validators, damaged checkpoints, stopped runs, restart, missing data, missing optional AI, failed dataset integrity checks and offline fallback. The D05/D06 regression fixture now selects the scheduled IDs explicitly so optional entries cannot displace the D06 starters.
- Tested with desktop Chrome on macOS, narrow emulation and a 200% CSS zoom check. Native mobile devices, other browsers, screen readers, full-scale model training, live official submissions and independent human marking were not tested. Vite warns about the main bundle size. No new service or model account is needed.

## Personal readiness

Aim for complete reasoning on four of five fresh medium theory questions, three extended practical tasks with valid artifacts, and an unaided PyTorch loop. Check the last two practical rehearsals for avoidable leakage or format errors. Re-derive a gradient, kernel, Bayes update and Bellman backup. Revisit each repeated major error on a changed problem in a later session. These are personal study goals. The organizers determine selection criteria.
