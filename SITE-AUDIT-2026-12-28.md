# CAIO study guide audit · December 28, 2026

> **Archived audit.** The findings below describe the build tested on this date. See [release checks](RELEASE-CHECKS.md) for subsequent fixes and the current verification results. Links to the private planning document have been omitted.

**Decision**  Keep studying on the current release. Resolve the restore ambiguity before relying on a manual merge of conflicting copies. Tighten practical evidence before using progress as a readiness signal.

I audited main at `324e69e`, application build `c0ed8d8fd5afdf06`. The running entry page and all 22 assets matched the clean build. GitHub main pointed to the same commit. The live folder reported 121 records at revision prefix 000000002717 and no damaged revisions. This cannot detect pending browser writes. All grading, conflicting versions, timed sessions and recovery experiments used disposable profiles and folders. I left the deployed code, document, real learner data and GitHub untouched.

## Findings in priority order

### 1. High · A manual merge can replace a folder answer without an explicit choice

I extended the lost-acknowledgement scenario from `acknowledgement.test.mjs`. Two writers submitted different D26 variant answers. Automatic synchronization paused, and both versions survived reload. On opening the backup dialog, Use Browser was already selected, Apply was enabled, and the preview reported zero browser records changing. Clicking Apply without choosing either side replaced the latest folder answer with the browser answer. Older history may still provide recovery. This was a test of the manual path, with no evidence of lost real work.

In `src/backup.ts`, combine starts from browser records. In `src/BackupPanel.tsx`, open selects the merged object, differences counts only browser changes, and the Apply button checks errors and loading state. Treat each conflict as undecided. Show separate browser and folder change counts and a summary of the attempt, deadline, finished state and response. Disable Apply until all conflicts have explicit choices. Reset choices after refresh or a different preview. Test two independent conflicts, one unresolved choice, both directions, a changed revision during preview and recovery after reload.

**Until fixed**, if Review folder changes appears, stay in the original Chrome profile, export the browser copy, keep a separate folder copy and compare each conflict before applying. An export alone does not preserve a different folder answer.

### 2. High · A code comment can satisfy the ordinary evidence requirement

In a clean Chrome profile, D05.2 began with Submit disabled. Adding only a TODO comment to the unchanged starter enabled it. I submitted, accepted surrender, chose full marks and confirmed. The result was Completed with help at 8/8. No test ran. The learner had to choose those marks. The site did not assign credit automatically.

In `src/main.tsx` the ordinary check compares trimmed program strings. `src/Experiments.tsx` appends helper-file headings. The mock check in `src/mockEvidence.ts` already distinguishes comment-only edits and checks the current project. Use one evidence policy across lessons, retests and mocks. A changed comment, blank helper, cell separator or unchanged shared starter should not by itself permit completion. Keep partial submissions and error review. For a task requiring a runnable result, identify the test, mode, project and task behind the claimed result. Allow an explicit reason for a valid alternative. Preserve the learner’s decision and historical marks.

### 3. High for readiness · Final reports and artifacts can diverge

With no file or run, I entered “I checked my work.” on D12.5, D19.5 and D23.5 in ordinary lessons. After surrender and manual full marks, Confirm done was enabled on all three. This probe established assisted completion eligibility only. It did not establish independent success, readiness or mock completion. The separate Home evidence checklist remains useful.

Compare `src/main.tsx`, `src/Simulation.tsx`, `src/Evidence.tsx` and `src/alignment.ts`. Put the report and artifact status beside the final decision. Carry a reference to the frozen attempt and export into the evidence record. For D12.5 require a matching CSV when claiming practical completion. For D19.5 and D23.5 allow a documented alternative artifact where the exercise permits it. Explain that the report length is advisory unless the rubric says otherwise. Keep the error log available and avoid changing old grades. Cover a stale file, the sample file, the wrong task, a changed workspace and a valid external alternative.

### 4. Medium · Required exercises reference optional preparation

I compared all explicit prerequisite IDs against the effective priorities. D13.1 and D26.1 cite optional D02.3. D21.2 cites optional D04.3. Relevant theory also appears elsewhere. The risk is a learner following only required work who has never carried out the particular calculation. The D26.1 refresher gives general proof advice and the D21.2 refresher describes table normalization.

Before D13, use a short check asking when a nonzero vector can have zero quadratic form, then change the regularization strength. Before D21.2, compare two independent causes before and after observing their common effect. Let a correct explanation skip the recap. Put the prompts in preparation or post-mock review to preserve closed-book time. Keep 99 required tasks.

### 5. Medium · The syllabus directory can direct learners to a different skill

The [official syllabus](https://www.iaiocanada.com/participate/Syllabus.pdf) dated October 29 matched all 346 numbered titles after normalization and all child markers. Of these, 290 are marked covered and 56 intentionally deferred under the approved plan. The official introduction limits the theoretical round to webinar topics and allows the entire syllabus to inform practical work. The 56 are therefore a scope choice with some residual risk.

The 290 covered rows have 203 distinct check texts. There are 146 topic-specific worked responses. Reuse can be appropriate. The following are high-value editorial changes in `src/curriculum/priority/audit.ts` and `topicChecks.json`.

| Row | Current evidence | Better self-check |
| --- | --- | --- |
| 177 · VC dimension | The linked D20.2 is appropriate. The directory asks for a change in hypothesis count. | Shatter two ordered points with intervals, then name the labeling that fails on three. |
| 298 · TF and IDF | D18.1 computes weights. The directory asks for retrieval recall. | Add a document containing a rare term. Predict its smoothed IDF and justify the direction. |
| 39 · Hill climbing | D22.P7 traces strict improvement. The directory asks about tabu and annealing. | Start at the local maximum and identify the minimum downhill step needed to escape. |
| 203 and 210 · Societal impact and ML ethics | D24.3 calculates two fairness differences. | Identify a harm that equal rates could miss, a person able to appeal and the evidence needed to review an error. |
| 132 · Standardization | The directory asks about unknown categories and missing values. | Change one feature from meters to centimeters. Predict the neighbor order before and after training-only scaling. |

Keep the question cap. Replace misaligned self-checks in place. Prioritize remaining D21–D27 work if following the original December 8 start. Do not reopen all deferred units during the final week.

### 6. Medium · The short route needs a clearer recovery plan

Ten default days have zero estimated minutes left after required exercises. The estimates can include some teaching time. They do not establish that learners can also finish every extension. D18’s short plan explicitly defers D18.3 and D18.4, totaling 145 required minutes. Unlike the D25.3 reservation, `src/Planner.tsx` excludes both from allocation while the 75- or 90-minute setting remains active. Show the outstanding minutes, a direct return action and an explanation of how to make those exercises eligible. Keep one calendar and no time tracking.

### 7. Low · Release instructions and test interpretation

The Website tab's current release section still describes December 26 and tells readers to clear filters to include passages and formulas. The current search supports filtered passages and formulas. Clear the filters for personal notes. Add the build ID, the current release command, backup conflict caution and the separate human checks. Keep historical preview instructions clearly archived. The current paper tabs intentionally preserve earlier dataset versions.

The first-reading score checks the presence of structures such as questions, paragraph length, predictions and repair cues. It cannot measure whether a learner can transfer a method. Add the extra grading and conflict probes to the release command. Separate automated workflow results from independent review and learner trials. Preserve the original D10 gate trial, independent marking and disconnected Finder launch after reboot as open checks.

### 8. Medium · A failed lab can coexist with a perfect headline score

The fresh release command exited with code 1. It printed an automated regression score of 10.00 and 51/52 including labs. In `site-audit.mjs`, five groups of 45 checks contribute to the score. The other seven runner suites affect exit status and the secondary count. Lead with the all-suite pass count, list any failures and mark the run incomplete if any required suite fails. Keep a separate teaching-support checklist. Record reruns separately.

## Evidence and limits

I rebuilt a temporary checkout from the clean index, installed the locked npm packages offline and copied the prepared Python environment. The application build passed. Of 52 suites, 51 passed in the combined run. The only failure was D18.3 in `runner/extended.test.mjs`. The quick runner timer in `runner/runtime.mjs` allows up to 180 seconds including the worker response. The Mac logged sleep and wake activity during the suite, including a gap of over four minutes. The log has no per-task start timestamps, so this is a plausible contributor and does not establish causation. Record job start, worker ready and finish times in disposable test output. Keep real simulation deadlines unchanged.

The unmodified extended suite passed on its separate retry in 112 seconds, including D18.3. The combined run covered 8/8 curriculum suites, 8/8 interaction suites, 9/9 navigation suites, 12/12 assessment suites, 8/8 storage and integration suites and 6/7 runner suites. All 300 offline exercise routes, five mock retakes, archived regrading, 273 syllabus destinations and five variant archives were exercised. The extra probes above extend the standard suite.

I retrieved text from all five Google Doc tabs. Both original paper tabs contained all 116 original exercise IDs. The live course adds 184 exercises. The Website plan and Timeline were compared with the latest agreed exceptions. The release test validates a locally transcribed map of 190 placements and fingerprints of 58 sections. It does not automatically detect edits in the live Google document. A useful maintenance check would compare the source date and changed paragraph ranges before accepting updated fingerprints.

The browser probes checked all 27 scheduled days with explanations open at 320 and 390 CSS pixels. No page-level horizontal overflow was detected. This does not rule out clipping inside an individual control. Every exercise had an explanation, example, walkthrough, objective, solution and common mistake. Each of these fields had 300 distinct strings. There were 37 shared refresher texts. A token comparison of question-box teaching against each corresponding reference found no long literal copies. This cannot detect whether a paraphrased example gives away the method. I inspected selected worked solutions, including D21.3 filtering and D26.3 search ties. I did not independently rederive all 300 answers or perform a line-by-line review of every file.

No live competition submission, live AI quality assessment, five-hour endurance run, disconnected post-reboot launch, human comprehension trial or independent marking was conducted. VoiceOver remains excluded by choice. There was no need to change the bank, grade history, calendar or deferral decisions.

## Daily planning inventory

Minutes use the default schedule before official sessions or any custom adjustments. The last column flags explicit optional exercise IDs in the prerequisite text of required work. A dash means none was detected by this check.

| Day | Lesson | Sections | Required / all | Required min / day | Remaining min | Optional reference |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| D01 | Diagnostic | 2 | 2 / 8 | 55 / 90 | 35 | — |
| D02 | Calculus and optimization | 2 | 2 / 11 | 55 / 90 | 35 | — |
| D03 | SVMs and kernels | 3 | 3 / 10 | 90 / 90 | 0 | — |
| D04 | Bayesian reasoning | 2 | 2 / 10 | 55 / 90 | 35 | — |
| D05 | PyTorch fundamentals | 3 | 5 / 11 | 270 / 270 | 0 | — |
| D06 | Tabular ML | 2 | 4 / 11 | 225 / 270 | 45 | — |
| D07 | Logic and resolution | 2 | 3 / 9 | 90 / 90 | 0 | — |
| D08 | Search and constraints | 2 | 3 / 11 | 90 / 90 | 0 | — |
| D09 | Evaluation and leakage | 2 | 2 / 12 | 55 / 90 | 35 | — |
| D10 | Neural network derivatives | 2 | 2 / 10 | 55 / 90 | 35 | — |
| D11 | PyTorch rebuild | 2 | 2 / 9 | 60 / 90 | 30 | — |
| D12 | Tabular mock | 2 | 5 / 11 | 270 / 270 | 0 | — |
| D13 | Scientific round | 2 | 4 / 11 | 220 / 270 | 50 | D13.1 uses D02.3 |
| D14 | Clustering and PCA | 4 | 4 / 14 | 215 / 270 | 55 | — |
| D15 | Decisions and reinforcement learning | 2 | 4 / 13 | 215 / 270 | 55 | — |
| D16 | Networks from scratch | 2 | 4 / 12 | 215 / 270 | 55 | — |
| D17 | Computer vision | 2 | 5 / 12 | 270 / 270 | 0 | — |
| D18 | Language and attention | 2 | 4 / 12 | 220 / 270 | 50 | — |
| D19 | Vision or text mock | 2 | 5 / 11 | 300 / 300 | 0 | — |
| D20 | Statistical learning | 2 | 4 / 12 | 210 / 270 | 60 | — |
| D21 | Bayesian networks and HMMs | 2 | 4 / 13 | 215 / 270 | 55 | D21.2 uses D04.3 |
| D22 | Planning and search | 2 | 5 / 14 | 270 / 270 | 0 | — |
| D23 | Unfamiliar practical | 2 | 5 / 11 | 270 / 270 | 0 | — |
| D24 | Modern machine learning | 2 | 4 / 14 | 210 / 270 | 60 | — |
| D25 | Targeted repair | 2 | 3 / 8 | 140 / 270 | 130 | — |
| D26 | Theory mock | 2 | 6 / 12 | 300 / 300 | 0 | D26.1 uses D02.3 |
| D27 | Readiness review | 2 | 3 / 8 | 85 / 150 | 65 | — |
