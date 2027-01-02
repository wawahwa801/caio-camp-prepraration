# CAIO study guide | Site audit | December 27, 2026

> **Archived audit.** The findings below describe the build tested on this date. See [release checks](RELEASE-CHECKS.md) for subsequent fixes and the current verification results. Links to the private planning document have been omitted.

**Verdict.** Continue local study. Hold publication of this revision until interrupted saves and written submission handling have been addressed. The two issues affect confidence in recovery and the interpretation of progress. Neither result establishes that any real learner data was lost.

## Scope and evidence

The local build was fd880935389f61d7. I compared the serving process, the isolated test copy and a fresh production build. TypeScript passed. The rebuilt entry page and asset directory matched the test build byte for byte. The live entry page and all seven directly linked assets matched. The test copy and workspace differed only in two documentation files. The read-only folder check returned 107 records at revision prefix 000000002362, with zero damaged revisions reported. It cannot establish whether a browser has unsynced changes.

I compared the Website plan, the Timeline, the approved decisions and the [official syllabus dated October 29, 2026](https://www.iaiocanada.com/participate/Syllabus.pdf). I treated later scope decisions as authoritative. The website versions of the dataset exercises supersede the paper originals. I used isolated browser profiles and disposable records. I did not change the course, learner records, running server, planning document or GitHub branch.

## Findings in priority order

### 1. High | A completed variant can exist only in Chrome while its folder revision is unfinished

The standard breadth test expected five variant archives and observed four with “Review folder changes.” An instrumented repeat showed five in both stores and no differences. The original failure did not preserve enough evidence to assign an exact cause.

A separate controlled test let the server save a new D26 variant, interrupted the response before the browser acknowledged it, then edited and submitted a 33-character report. The browser had a finished record with all 33 characters. The folder had an unfinished record with zero characters. The app warned about a conflict. This is a recoverable divergence. The backup was behind even after returning to the guide. No evidence showed a silent deletion.

**Until fixed.** If the guide displays “Review folder changes,” keep the original Chrome profile. Export a private copy from Backups and restore. Compare the conflicting records before choosing a version. Check for the finished answer and verify the new folder revision before moving machines. Avoid automatically preferring either store.

**Fix and acceptance.** Review src/backup.ts, src/BackupPanel.tsx, src/store.ts and breadth.test.mjs. Keep a persistent acknowledgement of the exact pending upload so a lost response can be reconciled when the saved revision matches it. Preserve explicit review for real simultaneous edits. Show which attempts are browser-only and make the backup warning persist while switching screens. Simulate a dropped acknowledgement, then edit, submit, reload, and restore into a fresh profile. Verify that the newest answer, deadline, grade and all five archives survive. Add a second test in which another copy genuinely differs.

### 2. High | Written evidence rules differ between lessons and mocks

In ordinary Chrome lessons a blank response disabled submission. Repeated filler on D01.3 and the exact prompt on D07.2 both enabled submission and created a snapshot. No grade was awarded by these probes. In src/main.tsx the regular evidence check accepts nonempty text, scratch work or a changed program. src/Simulation.tsx uses writtenIssue from src/mockEvidence.ts to gate full credit. The Website plan’s written-response requirement is broader than this implementation.

**Fix and acceptance.** Keep partial attempts, error logging and the learner’s final decision. Apply the same missing-evidence checks before full credit across equivalent written workflows. Test valid short equations, alternate proofs, symbols, starter code, scratch work and imported drafts alongside exact copies and repeated filler. Explain which evidence is missing. Do not retroactively modify grades.

### 3. High for publication | GitHub cannot reproduce the local revision

GitHub main and local HEAD were both 49b1501. The audit found 73 changed tracked paths relative to that revision and four untracked files before creating this report. In particular src/main.tsx imports src/curriculum/boxGuide.ts. Publishing tracked edits alone would omit this dependency. The other three new files were FIRST-READ-REVIEW.md, first-read.mjs and worked-steps.test.mjs. RELEASE-CHECKS.md also describes an older implementation revision.

**Fix and acceptance.** Include each intended source and test in a reviewed release commit. Verify a clean checkout without the developer’s untracked files, confirm the revision in the release notes, and exercise the launcher with the same Chrome profile and backup format. Do not include personal saves, secrets or prepared datasets in Git.

### 4. Medium | Main lesson paragraphs cannot be highlighted

At 390 pixels on D01, selecting an ordinary main paragraph and the “Try it” text left Add to notes disabled. The exercise explanation enabled it. The Clip component in src/StudyTools.tsx looks for a data-block ancestor. src/curriculum/Chapter.tsx renders much of the chapter without one. Existing exercise highlights, category reassignment, annotations and jump-back checks passed.

**Fix and acceptance.** Assign stable chapter and paragraph IDs, preserve existing question highlight keys, and expose a nearby add action. Select text from the lesson, a worked step, a formula and an expanded example. Reopen each through Notes after restart, including a closed-book day after explicitly revealing teaching. Preserve the quote if source text changes.

### 5. Medium | Search misses teaching in the question boxes and new lesson text

On the same D01 screen, the main paragraph search returned one hit. Verbatim prefixes from the exercise explanation, its example, the worked prediction and the transition each returned zero. For example, “Squaring removes the sign of an error.” is visible but unsearchable. src/Search.tsx indexes only some chapter fields and exercise metadata. Notes, formulas and problem IDs have separate paths that did work.

**Fix and acceptance.** Search instructional text, walkthroughs, examples, signposts, visible practice and transitions. Open the exact paragraph, revealing its container when permitted. Keep answers, unrevealed explanations and timed content out of snippets while the corresponding restrictions apply. Test search with and without filters, plus keyboard return focus.

### 6. Medium | A related question can provide weak evidence for a specific syllabus skill

All 346 IDs and normalized titles matched the official PDF. All parent/subtopic labels agreed. The syllabus browser check visited 273 distinct exercise and lesson destinations. The local directory labels 290 covered and 56 deferred, with zero partial. Those labels describe author decisions. Link and title checks do not establish teaching quality.

* 170 covered entries link to at least one question. The other 120 rely on lesson activities or ungraded checks. The 290 rows share 102 distinct check descriptions.
* All 121 depth-A entries have a linked question, but 23 have only optional practice. The directory already has a filter for these. The 65-minute sample really does total 65 minutes.
* D06.P3 tests sensitivity to feature scaling in two dimensions. It does not ask for high-dimensional distance behavior under ID 124 or nearest-neighbor regression under ID 91. Introduce an explicit comparison with added nuisance dimensions and a separate numeric-target prediction.
* D04.P4 combines disjoint success masses. Ask which probability axioms justify this step and what changes when events overlap for ID 77.
* D10.1 computes a gradient. For ID 71, ask how a learned hidden representation changes with labels. D08.2 measures minimax and pruning. Its ID 51–52 scope note already identifies the separate ungraded comparison. Use that distinction consistently elsewhere.
* ID 250 shares a schedule-repair check with other planning topics. Ask learners to express one action’s preconditions and effects before claiming PDDL competence.

**Fix and acceptance.** Keep one calendar, 99 requirements and the 300-question limit. Show the assessed part of each topic separately from related practice. Improve selected optional exercises or add ungraded step checks. Do not apply new scores to historical answers. The deferred rows cover 25 robotics, 19 agents, 11 logic and one ML entry. The approved priorities leave these deferred.

### 7. Medium | The pacing and lesson score need qualification

The schedule totals 5,610 minutes (93 h 30 min). Required exercise estimates total 4,725 minutes (78 h 45 min). Optional practice is a menu. Completing every exercise would take an estimated 140 h 30 min before additional review. On D03, D05, D07, D08, D12, D17, D19, D22, D23 and D26 the required estimates already consume the day’s budget. Some instruction may be included in those estimates. Avoid promising separate time for all of it.

For D03, keep the worked kernel example close to D03.1. Move the optional PSD witness D03.P1 next to the proof section instead of after the classifier grid. On D08 group BFS, DFS and heuristic repair beside the frontier trace. Clarify which portions of a lesson are review during timed days. For D14-2, restate variance 4 beside the numerical exp(−2) calculation and explain that zero represents a deviation from a target bag weight. The preceding paragraph specifies the variance, but the prediction alone only specifies equal positive variances.

The 10/10 first-reading result measures the presence of ten supports in 58 core sections. D00, the 300 boxes, correctness of proofs, actual learner recall and transfer do not form part of that number. The 300 boxes comprise 143 full explanations, 78 task-first layouts and 79 expandable recaps. Check transfer with an unfamiliar D10 gate and one independently marked written solution before making any learning-outcome claim.

### 8. Medium | D22.3 can show “Passed” while map validation is pending

The extended Python suite produced “Reported costs agree. Map checks pending.” The runner in runner/extended.py returns a successful result when probe_grid is absent. src/Runner.tsx explains this limitation, but src/main.tsx prefixes successful results with “Passed” and treats that as a verified test. This does not automatically award marks. Distinguish reported-cost agreement from passing detour and unreachable-map checks. Keep earlier records readable. Check all three messages on the IDE, submitted snapshot and retest view.

### 9. Maintenance | Regression coverage is split between commands

The default npm test sequence and site-audit.mjs each omit newer checks. The launcher checks revision agreement but rebuilds assets even when reusing a matching running guide. Vite still reports a large entry chunk of about 645 kB before gzip. Keep a single documented release command with explicit browser, runner, backup, concept notes and first-read checks. Build into a separate directory before publishing assets. Measure cold launch on the target Mac before changing bundle boundaries.

## What passed and what remains open

* The site has 27 scheduled days, 58 core sections, 300 questions, 99 required, 201 enrichment, 193 standalone practice prompts, 144 numerical checks and 38 Python starters. The timeline suite checked 190 placements, 58 review fingerprints and selected numerical and diagram results. This is not an independent proof of all 300 answers.
* All five timed simulations were exercised with disposable records, including retakes and archived regrading. Checks covered assisted versus independent completion, error review, drafts, CSV warnings, ordered exports, keyboard paths, zoom, offline routes, notebook interruption, storage limits and recovery. No five-hour endurance run was requested.
* The local reviewer was tested for interface, missing-model behavior and limits. No live model quality assessment, real competition submission, disconnected post-reboot Finder launch or human comprehension test was performed. VoiceOver is outside the agreed release scope. The current release keeps study-time tracking disabled.
* The test ledger below separates the passing rerun from the initial failure. Source review and targeted browser probes supplement the existing automation. The report is not a line-by-line certification.


## Schedule and practice inventory

Minutes come from the default calendar and question estimates. They do not measure the learner’s actual study time. Short-day options and reservations can change available time.

| Day | Main sections | Required / all | Required minutes / budget |
|---|---|---:|---:|
| D01 | Read a multipart paper · Audit a practical result | 2 / 8 | 55 / 90 |
| D02 | Follow a residual · Choose a descent step | 2 / 11 | 55 / 90 |
| D03 | Separate two classes · Prove a kernel works · Compare nine classifiers | 3 / 10 | 90 / 90 |
| D04 | Restrict a joint table · Update with a second feature | 2 / 10 | 55 / 90 |
| D05 | Trace a batch · Build one shared model · Keep the best epoch | 5 / 11 | 270 / 270 |
| D06 | Split before fitting · Compare on matched folds | 4 / 11 | 225 / 270 |
| D07 | Prove entailment · Match predicates | 3 / 9 | 90 / 90 |
| D08 | Order a frontier · Discard impossible choices | 3 / 11 | 90 / 90 |
| D09 | Sweep the threshold · Audit three designs | 2 / 12 | 55 / 90 |
| D10 | Compute two layers · Return the gradient | 2 / 10 | 55 / 90 |
| D11 | Rebuild from invariants · Find the failed skill | 2 / 9 | 60 / 90 |
| D12 | Define success first · Finish a reproducible run | 5 / 11 | 270 / 270 |
| D13 | Build a partial proof · Review a scientific round | 4 / 11 | 220 / 270 |
| D14 | Move the boundary · Soften the assignment · Compare partitions · Recover a principal direction | 4 / 14 | 215 / 270 |
| D15 | Back up a return · Learn without a map | 4 / 13 | 215 / 270 |
| D16 | Implement the graph · Test every coordinate | 4 / 12 | 215 / 270 |
| D17 | Slide a shared filter · Check generalization | 5 / 12 | 270 / 270 |
| D18 | Represent text with counts and phrases · Mix contextual evidence | 4 / 12 | 220 / 270 |
| D19 | Choose a valid split · Preserve the selected run | 5 / 11 | 300 / 300 |
| D20 | Bound the gap · Test capacity | 4 / 12 | 210 / 270 |
| D21 | Eliminate a hidden variable · Filter a hidden chain | 4 / 13 | 215 / 270 |
| D22 | Compare search budgets · Plan under uncertainty | 5 / 14 | 270 / 270 |
| D23 | Choose the weakest domain · Defend an improvement | 5 / 11 | 270 / 270 |
| D24 | Scale attention · Check what averages hide | 4 / 14 | 210 / 270 |
| D25 | Rank repair opportunities · Retest without cues | 3 / 8 | 140 / 270 |
| D26 | Plan five hours · Diagnose after submission | 6 / 12 | 300 / 300 |
| D27 | Recall from first principles · Close the preparation loop | 3 / 8 | 85 / 150 |

## Syllabus evidence by chapter

The question column counts rows with at least one linked exercise. A linked exercise can cover only a portion of a topic. The directory uses Missing for deferred topics.

| Chapter | Total | Covered | Deferred | With questions |
|---|---:|---:|---:|---:|
| Introduction | 25 | 25 | 0 | 0 |
| Search | 42 | 42 | 0 | 38 |
| Knowledge Representation and Reasoning | 16 | 16 | 0 | 16 |
| Machine Learning | 109 | 108 | 1 | 77 |
| Society, Ethics and Professionalism | 23 | 23 | 0 | 8 |
| Logical Representation and Reasoning | 16 | 5 | 11 | 4 |
| Probabilistic Representation and Reasoning | 12 | 12 | 0 | 9 |
| Planning | 13 | 13 | 0 | 4 |
| Agents | 26 | 7 | 19 | 3 |
| Natural Language Processing | 26 | 26 | 0 | 8 |
| Robotics | 25 | 0 | 25 | 0 |
| Perception and Computer Vision | 13 | 13 | 0 | 3 |

### Priority topics with only optional linked questions

| ID | Topic | Exercises |
|---|---|---|
| 30 | Graphs as a space, and tree traversals as exploration of that space | D08.P1 |
| 33 | Breadth-first search | D08.P1 |
| 34 | Depth-first search | D08.P1 |
| 35 | Depth-first search with iterative deepening | D08.P1, D22.P3 |
| 45 | Beam search | D22.P5 |
| 49 | Ply cutoff | D08.P3 |
| 50 | The horizon effect | D08.P3 |
| 54 | Constructing search trees | D08.P1 |
| 61 | Variations on A∗ | D22.P3, D22.P8 |
| 75 | Bayesian inference, including more complex examples | D04.3, D04.P6 |
| 76 | Random variables and probability distributions | D04.P3, D04.P4 |
| 77 | Axioms of probability | D04.P4 |
| 80 | Independence | D04.P5 |
| 82 | Markov chains and Markov models | D21.P8 |
| 83 | Utility and decision making | D22.P9 |
| 90 | Decision trees | D06.P2 |
| 91 | Nearest-neighbor classification and regression | D06.P3 |
| 100 | Expectation maximization (EM) | D14.5, D14.P9 |
| 118 | General statistical-based learning, parameter estimation | D14.5, D14.P9 |
| 124 | The curse of dimensionality | D06.P3 |
| 148 | ROC curve and area under ROC curve | D09.P5, D20.P3 |
| 149 | Performance metrics for regressors (MSE, MAE, R2) | D23.P5 |
| 218 | Forward chaining, backward chaining | D07.P4 |

## Test ledger

Of 43 project checks run for this audit, 42 passed first time. The initial breadth failure remains a finding. Its instrumented rerun passed. The three diagnostic probes are additional observations. The build and checks used a disposable directory on this Mac. The browser suites used Chrome and independent local ports.

| Script | Outcome |
|---|---|
| first-read.mjs | Passed |
| curriculum.test.mjs | Passed |
| timeline.test.mjs | Passed |
| teaching-audit.mjs | Passed |
| snippets.test.mjs | Passed |
| mastery.test.mjs | Passed |
| practice.test.mjs | Passed |
| planner.test.mjs | Passed |
| evidence.test.mjs | Passed |
| backups.test.mjs | Passed |
| isolation.test.mjs | Passed |
| runner/reviewer.test.mjs | Passed |
| stage-run.test.mjs | Passed |
| variants-run.test.mjs | Passed |
| runner/test.mjs | Passed |
| runner/projects.test.mjs | Passed |
| runner/extended.test.mjs | Passed |
| runner/examples.test.mjs | Passed |
| runner/adult.test.mjs | Passed |
| syllabus.test.mjs | Passed |
| alignment.test.mjs | Passed |
| breadth.test.mjs | Failed on first pass. Passed with added storage diagnostics on repeat. |
| backup-size.test.mjs | Passed |
| concept-notes.test.mjs | Passed |
| navigation.test.mjs | Passed |
| retest.test.mjs | Passed |
| continuity.test.mjs | Passed |
| reasoning.test.mjs | Passed |
| chapter-browser.test.mjs | Passed |
| integration.test.mjs | Passed |
| practice-browser.test.mjs | Passed |
| keyboard.test.mjs | Passed |
| editor-offline.test.mjs | Passed |
| feedback-window.test.mjs | Passed |
| mock-expiry.test.mjs | Passed |
| phase-a.test.mjs | Passed |
| phase-bc.test.mjs | Passed |
| release.test.mjs | Passed |
| polish.test.mjs | Passed |
| recovery.test.mjs | Passed |
| stream4.test.mjs | Passed |
| runner/browser.test.mjs | Passed |
| runner/responsiveness.test.mjs | Passed |

The same build also had earlier passes for test.mjs, worked-steps.test.mjs, lesson-flow.test.mjs and stage-browser.test.mjs. Those earlier runs covered all 300 exercise routes, both choices on the 58 examples and their reset behavior. They are excluded from the 43 fresh checks.

The added probes tested an interrupted backup acknowledgement, selecting and searching several kinds of lesson text, and submitting filler and copied questions in a disposable profile. They were diagnostic experiments, so their successful execution does not imply that the behaviors they exposed were correct.
