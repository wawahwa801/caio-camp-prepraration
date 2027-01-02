# Integrated course audit

The current guide has 300 exercises. Tests use disposable profiles and project directories. This review did not cover a disconnected Finder start after reboot, VoiceOver or physical phones.

## January 1, 2027 · Course navigation and lesson review

**All 57 suites passed in a single clean run of `npm run audit:site`.** The run covered 8 curriculum and answer suites, 9 lesson interaction suites, 9 navigation and access suites, 13 practice and assessment suites, 8 persistence and integration suites and 10 Python lab suites. All 300 offline exercise routes passed, including restart and draft recovery.

Build `243de99e49896001` includes the [lesson improvements](LESSON-AUDIT.md), [competition sequence](COMPETITION-REVIEW.md) and the course map in Home. Use **Home → Release and setup** to check the installed build. Save and verify any open work before restarting an older guide with **Start CAIO.command**.

### Findings and fixes

| Finding | Change | Verification |
| --- | --- | --- |
| Resume could skip required practice next to its lesson on D04, D09 and D14. | All days use the chapter order for planning. Work retains its original ID. | Checked every required transition on both calendars, 228 transitions including wraparound. |
| Phase totals did not lead to the days they counted. Short plans left deferred work hard to find. | Expand a phase in Home to open a day. Expand Required exercises in Learn to see links, minutes and deferrals. | Opened D26 and D04 from Home and followed D04.P6 to its workspace at each tested width. Opening D26 left the timer off. |
| Learners could read the pass condition without trying a fresh case. | Added an ungraded checkpoint question with reasoning and a link back to each lesson. Revised 14 opening calculations and examples. | The chapter walkthrough tries both choices, follows the link and checks reset behaviour. Closed-note explanations stay hidden until requested. |
| Changing days could show D25 and D27 corrections together. | Gave the new exercise list and the competition panel distinct React keys. | The regression test submits a missed theory question, opens both days and checks for one panel with the right guidance each time. |

### Release evidence

The first run passed 52 of 57 suites. It exposed the duplicate correction panel. The large-backup test timed out, and three Python browser tests failed after a source edit changed the server build ID while the browser assets still carried the previous ID. The final audit used a fresh export of the staged files with the installed dependencies and a separate test port. No user study records were used.

- The clean export and workspace produced 28 byte-identical production files. Strict TypeScript checks, including unused declarations, passed.
- Desktop Chrome checked all 27 days at 320, 390 and 1,280 CSS pixels with required lists, exercise references and checkpoint feedback open. All 900 formula instances rendered. No duplicate IDs, horizontal page overflow, page exceptions, failed responses or external requests were observed.
- The full D05.3 training exercise and the cached FashionMNIST editor restart passed separately. The [verification instructions](README.md#verification) distinguish these two checks from the site audit.
- Historical reports from [December 27](SITE-AUDIT-2026-12-27.md) and [December 28](SITE-AUDIT-2026-12-28.md) are included for context. Private planning links are omitted.

## January 1, 2027 · Competition practice and rehearsal

**All 57 suites passed across the audit and targeted reruns.** The full `npm run audit:site` run passed 56 of 57 suites, including all ten Python suites. The navigation test began a second search while the notebook was still taking focus. The test now waits for the new heading and focus before typing. Navigation passed twice after this change. The expanded competition test also passed separately with labs enabled.

Build `875299b1324a3993` implements the [final-session review](COMPETITION-REVIEW.md). The original 27 lesson IDs, 300 graded exercises, 114 required exercises and four full simulation durations remain unchanged.

- The [planner tests](planner.test.mjs) check both calendar orders, older dates and reservations, lesson pairings, short budgets and deferred rebuilds. A separate Chrome walkthrough restored an older synthetic profile, switched the order and compared the saved theory response, repair draft and official minutes. All original values matched.
- The [competition walkthrough](competition.test.mjs) checks prerequisite links, the D24 draft after reload, submission, timeout, paper switching, calendar jumps and the D25 budget adjustment. A missed simulation question opened its original review from both repair and readiness. Home counted 32 and 12 required tasks in the final two phases on the new plan, and 35 and 9 on fixed dates.
- Chrome rendered all 27 days at 320, 390 and 1,280 CSS pixels. All 900 formula instances rendered. The check found no page overflow, duplicate IDs, failed responses or external requests. These are desktop browser widths. A physical phone and VoiceOver remain untested.
- Strict TypeScript checking with unused local and parameter checks passed. The [backup tests](backups.test.mjs) accepted both order settings and valid mini papers and rejected invalid deadlines, response counts and order names.

## December 31 · Lesson review and starting hints

**All 56 suites passed in one run** of `npm run audit:site`. This included 8 curriculum and answer checks, 9 lesson interaction suites, 9 navigation and access suites, 12 practice and assessment suites, 8 persistence and integration suites and 10 Python lab suites. All 300 exercise routes worked offline.

Build `1f5136b135489f6e` adds a separate starting hint to every ungraded **Try it** section. The [lesson review](LESSON-AUDIT.md) covers 58 sections across 27 days. Seven prompts, 25 answer checks and the transition into Day 13 changed. The graded problem IDs, marks and schedule stayed the same in this teaching pass.

- The browser walkthrough opened all 58 starting hints by keyboard and confirmed the answers stayed closed. A second pass opened both controls at 320, 390 and 1,280 CSS pixels. All 174 combinations fit the page.
- The structural reading checklist scored 580/580. The timeline test reconstructs the D08 priority queue, both halves of the D21 switch distribution and the remaining time in D19. The [chapter inventory](CHAPTERS.md) includes the prompts, hints and explanations.
- A clean export of the staged project used the installed dependencies and passed TypeScript with unused declarations checked. All 28 production files matched the audited build byte for byte. Keep the same Chrome profile when reopening **Start CAIO.command**. If the previous build is running, save work and stop that guide first.

## December 31 · Retests, imports and lesson navigation

**All 56 suites passed together** with `npm run audit:site`. The build passed, followed by 8 curriculum and answer suites, 9 lesson interaction suites, 9 navigation and access suites, 12 practice and assessment suites, 8 persistence and integration suites and 10 Python lab suites. The audit now includes the setup recovery and independent Python reference checks.

Build `e235f833eddcd5c9` follows the [initial audit](SITE-AUDIT-2026-12-31.md). The initial results apply to the earlier build. Use **Home → Release and setup** to check which version is running. Save your work before stopping an older guide in its Terminal window. Reopen **Start CAIO.command** to rebuild.

- An independent retest opens a separate scratchpad. A desktop attempt with text and a drawing survived a phone-width reload. The submitted copy stayed in Review after a draft edit. The original pad returned when the retest ended. Search and Notes hid the question’s built-in formula and Python examples during the retest. Personal notes remained editable.
- D19.3 rejected a scores-only program in a clean project and after a valid save. A fresh save passed. This checks that the file changed during the test and is nonempty. Model selection and quality still require review.
- All 33 extended lab fixtures passed. Runner tests now extract code using the same worked-step parser as the lesson. The D25.3 baseline supplies a Python boolean. Prediction expectations use section IDs. An independent retry sample now includes every day.
- The importer recognized all 116 scheduled IDs in both the original and current papers. Repeated imports kept the archived D13 responses separate and flagged conflicts.
- Search results now show section headings for lesson passages. **Clear filters** keeps the query and restores personal note results. Escape closes the dialog even when the search contains text.
- The reading checklist reached 580/580 after five new Day 13 headings. The current-edition check now flags any section exceeding 140 words between headings. A temporary copy with the old spacing reproduced the failure.
- Chrome checks at 320, 390 and 1,280 CSS pixels covered all 27 days. All 900 formula instances rendered. No page overflow, duplicate IDs, page exceptions, failed responses or external requests were observed. These checks used desktop Chrome at different widths.
- The largest JavaScript file fell from 544.15 to 479.75 kB minified. A separate build using a copy of the working files and the installed dependencies matched all 28 output files. This comparison included the new source files still outside the Git index. Include them when packaging this version.
- The full training run and offline editor restart with the cached FashionMNIST data passed separately. Learner records and the running guide were left alone.

## December 31 · Day 13 replacement

Day 13 is now a regular 270-minute lesson on data cleanup and feature engineering. The bank contains 300 exercises, 114 required, with 40 Python labs and 147 numerical checks. The current mock days are D12, D19, D23 and D26. Earlier entries below describe the versions tested at the time.

- Browser checks covered all 300 routes, the interaction chart, both lesson sections at mobile width, four mock deadlines and archived regrading.
- Recovery used a synthetic old D13 bookmark, grade, draft, official record and paper. The new lesson started at zero and retained the archived records unchanged.
- The integrated lab checks accepted the two reference solutions and rejected flags computed after filling and predictions from a pooled fit. Independent checks used direct conversion and least squares. The paired MAE gains were 0.5, 2 and 0.5 minutes.

## December 30 · Optional study tools, IDE replay and interactive models

Build `c95a652dea2deab0` passed all 54 suites across runs. The complete run passed 53. Navigation timed out while editing D03.2 during overlapping browser runs, then passed twice in isolation using the same built assets. The earlier preview test assumed D01 allowed teaching before the diagnostic. It now checks that the panel stays hidden until explanations are revealed.

The new support suite checks daily example and prerequisite data, adaptive review priorities, graph search, density clusters, all 12 model choices at 390 and 1280 CSS pixels, a four-stage example and IDE replay. The Python replay suite checks live notebook preservation, temporary files, trace limits, failure handling, table profiles, metrics, shapes, CSV validation and cleanup. All 27 local release files matched the audited output. Backup revision and record count were unchanged after restart.

## December 29 · Required practice and assessment review

The release has 49 Priority, 65 Core and 186 Enrichment exercises. The 114 required exercises fit the default schedule. The required set has 456 distinct rubric criteria. Criteria retain their existing IDs and two-mark weights. The nine originally required D05 and D06 exercises already had custom rubrics. The remaining 105 use exercise-specific opening and verification criteria alongside the existing method and result criteria.

All 121 covered level-A syllabus entries have a required exercise link. The directory links 185 distinct exercises, of which 109 are required. The five remaining requirements ask the learner to select personal corrections or rehearse recovery. The 56 deferred entries remain visible. The syllabus count describes teaching and related exercises, with no inference about independent mastery.

Run `node curriculum.test.mjs` for the syllabus, rubric, inventory and arithmetic checks. Run `node evidence.test.mjs` to test all 144 structured forms with whitespace, incomplete or malformed answers, complete values and explanatory working. In a disposable Chrome profile `submission.test.mjs` checks that a blank form cannot be submitted, a partial form cannot receive full credit, and a documented equivalent expression can be reviewed manually. Existing confirmed grades are retained. The tests do not evaluate the mathematical validity of a personal justification.

The first iteration exposed stale coverage tables, a navigation test that targeted Learn in the wrong container and an obsolete four-question D06 denominator. The current D06 denominator is six. The passage test now checks focus through a locator without dynamic string evaluation. A later iteration also exposed a notebook heading timeout under concurrent test load. The first full run failed seven suites including the stale documentation and browser timeouts. The second failed the old D06 count and the notebook heading step.

The final clean build `b3dc55c0d59b8ca4` passed 52/52 suites in one run. Curriculum and keys passed 8/8, lesson interactions 8/8, navigation and access 9/9, practice and assessment 12/12, persistence and integration 8/8 and Python labs 7/7. Two additional recovery runs passed in new profiles. All 24 files served locally matched the audited build byte for byte. The backup revision and count were unchanged after the idle restart.

The reading checklist has ten binary criteria per teaching section. It tests instructional structure, including prerequisite checks, worked predictions, misconception repairs and independent prompts. A full score on this checklist cannot establish a 9.9/10 human rating. Retain the D10 transfer exercise, blind marking comparison and disconnected launch after reboot as human checks.

## December 29 · Verification and retests

The baseline passed 52/52 suites. A separate D05.2 browser probe still allowed a changed program to earn full credit with an earlier external declaration. The probe blocked confirmation after the fix. The regression suite checks that restoring the original draft restores eligibility. D12.5, D19.5 and D23.5 now require a fresh personal confirmation on independent retests while retaining the notes. Python tests cover missing input files and missing modules in student code.

Build `6aec836eab4d2d49` passed 52/52 suites in a clean copy. All 23 served files matched the tested output after local installation. The verified backup retained its revision and record count with no reported damage. No notebook or mock was active at restart.

## December 29 · Coding test feedback

The first audit rounds exposed an export regression. Standalone projects tried to import a checker available only in the guide. Data helpers now load that checker only when the IDE requests validation. The standalone ZIP test passed after the fix.

Build `2ef978a4f9c77e6e` passed all 52 suites across runs. The audit was interrupted after 49 suites and the remaining Adult, browser and responsiveness suites passed separately. The final iteration improved diagnostics for fold types, learning-rate sweeps, logits, normalization, grid constraints, runtime errors and interrupted tests.

On final build `7188b96940186788`, all seven runner suites and eleven additional suites passed. These covered curriculum, timeline, teaching, first reading, planner, evidence, submissions, acknowledgement recovery, backups, grid validation and the offline editor. A separate mobile Chrome check tested three scores instead of five, reload, jumping to a Python error, a corrected test and the previous result in history. This was a targeted final pass. A successful output check still leaves correctness of the full method and final marks to the learner.

## December 28 local study revision

Build `b4dc593699419673` contains 300 questions. Five more count toward completion for 104 required exercises. No question ID, existing grade, original paper roster or calendar day changed. A completed older version retains credit. Revisit the new decision in its updated prompt for practice.

| Required task | Existing nearby practice | New decision |
| --- | --- | --- |
| D14.P7 · Core | D14.P2 covers singular values and variance | Decide whether PCA preserves a label and design a fold-safe comparison. |
| D15.P4 · Core | D15.P1 covers policy improvement | Locate a policy switch and correct a terminal-state backup. |
| D20.P4 · Core | D20.2 covers a single interval | Establish lower and upper bounds for two intervals. |
| D21.P5 · Core | D21.P2 covers factor size | Plan around a memory cap after incorporating evidence. |
| D24.P2 · Priority | D24.3 covers selection and recall gaps | Count missed needs, specify recourse and measure harm beyond appeals. |

The review compared the full extension inventory and preserved all question links, including topics with a single linked exercise. Closely related questions were retained when their methods differ. For example, D18.P2 asks for an invariance proof and D18.P5 asks for the accuracy ceiling when representations collide. The extra required 90 minutes fit within the original day budgets. When introducing the new controls, demonstrate the decision before opening the answer and ask for the step where the original reasoning changes.

The first combined run passed 51 of 52 suites, including all seven Python runner suites. The corrected submission test passed separately against the same build. The exit code and summary flagged the initial failure. All 52 now have passing evidence across runs.

The launcher build matched the isolated audit files. Tests ran with temporary records. A separate valid-submission run tested a newly generated D12.5 CSV and documented D19.5 and D23.5 artifacts. The combined submission test initially expected a second surrender after restoring revealed answers. The corrected test exercises revision after reload. It passed the six incomplete submissions and all three valid corrections. Completion and planning checks cover prior grades, the new denominator, default allocation and the shortened D18 return path. The backup conflict check covers disabled Apply, selecting a version, refreshing the preview and explicitly accepting the folder version.

## December 27 study release

**Final run passed all 52 suites together.** The build passed, followed by 8 curriculum and answer suites, 8 lesson interaction suites, 9 navigation and access suites, 12 practice and assessment suites, 8 persistence and integration suites, and 7 runner suites. All 300 exercise routes and 273 distinct syllabus destinations were exercised. The automated regression score measures test outcomes only.

Use `node build-id.mjs` to identify application build `c0ed8d8fd5afdf06`. The clean checkout used the locked npm cache, a prepared Python environment and Chrome. The launcher output and the isolated audit build matched byte for byte. Run `npm run audit:site` to regenerate the test logs. The command checks the build, then runs 52 suites, including seven Python runner suites. The browser checks use disposable learner records.

| Area | What to verify |
| --- | --- |
| Saving and recovery | After the server accepts a D26 attempt, interrupt the response, edit the report and submit. Compare the browser and folder records after reload. Repeat with a distinct second writer and require manual review. Recover all five separate variant archives, including deadlines and scores, in a fresh profile. |
| Assessment | A copied prompt and repeated filler allow partial review and error logging. Full credit requires evidence and a final rubric decision. For D22.3 distinguish a cost report, an incorrect solver and a solver passing the detour and unreachable examples. |
| Learning | Check 190 timeline placements, 58 teaching sections, 300 exercises with 114 required and 38 Python starters. The 146 topic prompts include all 120 covered rows without linked exercises. All 121 covered depth-A rows now link to required work. They carry no marks. |
| Finding and saving passages | Select chapter text, worked steps, exercise explanations and formulas. Reopen highlights through Notes and check cross-day search. Match the Bayes example with the appropriate subject filter and exclude it under kernels. |
| Launch | A matching running guide opens without a rebuild. An older server or a different entry page must trigger a warning. The largest JavaScript file fell from about 645 kB to 488 kB before compression. This measures one file. |

The first broad run had one editor traceback timeout while the temporary checkout differed from the build. The isolated repeat passed after the files matched again. A follow-up review found that applying a filter suppressed every passage. The revised search rechecks results against the matching exercises. The launcher test also checks that its entry page is from the isolated audit directory.

With other suites active on this Mac, one staged launch took 32.6 seconds through simulated Chrome handoff. Once running, three fresh Chrome contexts showed the first lesson in 0.49–0.71 seconds. This excluded Chrome process startup. A disconnected Finder launch after reboot remains unverified.

**Learning limits.** The 58-section rubric records the presence of teaching supports. A learner should still try an unfamiliar D10 problem without assistance and ask someone to mark a written solution independently. A successful browser run cannot measure retention or validate every proof. The 56 deferred syllabus items remain outside the agreed target. Live reviewer quality and the external competition service were outside this verification.

### How to check learning with a second reader

1. Use the [D10 walkthrough](PRACTICE-GUIDE.md) once. On another day, have the reader change the target or close one hidden gate without showing the worked solution. Predict the sign of the update before calculating it. Explain which factor changed and which values from the forward pass are still needed.
2. Have the reader mark one written solution with the original rubric before seeing the learner’s marks. Compare the reasoning one line at a time. If the marks differ, locate the first step where an assumption or justification is missing. Keep a correct alternative derivation.
3. If an explanation was needed, repeat with a different condition before claiming independent transfer. These checks are optional and make no automatic changes to the 300-question bank, grades or progress.

## December 26 practice release

The integrated build on main is `8b3353a`. The [practice walkthrough](PRACTICE-GUIDE.md) explains how to try it and the [storage guide](STORAGE.md) explains recovery and downgrade constraints.

| Phase | Evidence | Limits |
| --- | --- | --- |
| A · Reliability | All nine case positions were checked with answers open and closed through Notes. Cancelling an example preserved a live notebook value. Accepting cleared the worker. The installed runner matched the browser build. Tests exercised mock evidence, interrupted retests and backup recovery. | Notebook variables still live in one Python process. Save code before restarting. |
| B · Learning | The practice pool contains 193 standalone prompts within 300 exercises. A fresh browser profile completed draft recovery, ungraded review, error tagging and scratch Python. Checks covered prior assistance, conflicting evidence, repeats, and eleven decisions across five days. All 58 sections passed the initial display scan. | A transfer declaration is the learner’s self-assessment. A genuine D10 learner walkthrough and independent written review remain open. |
| C · Access | Search retrieved a personal note, a formula and the original lesson. A Chrome PDF contained all twelve cards and hid personal fields. Keyboard navigation, 200% zoom, syntax diagnostics, notebook tracebacks and excerpt line attribution passed. | A disconnected Finder start after reboot remains open. A simulated reviewer verifies the interface only. |

Run `node site-audit.mjs` with the installed labs and Chrome. The expanded run passed 29 of 31 suites together. The chapter browser timed out during a search click. The continuity test selected a hidden source listing. After correcting that selector, both suites passed separately with the same application build and original timeouts. This gives passing evidence across 31 suites, with a remaining performance risk under load. The integration test exercised all five simulations with disposable submissions and archived regrading. No five-hour endurance trial was attempted.

## Earlier follow-up verification

At the time of that check, the directory linked 182 distinct exercises, including 94 required tasks. The syllabus browser check visits 273 destinations. Ten optional exercises changed within the 300-question limit. Run `node release.test.mjs` after building for the 15 interactive examples and five written families. Planner checks cover cumulative reservations and duplicate cleanup. Retest recovery waits for folder verification before reload. Recheck launch performance after bundle splitting. Vite still reports large chunks.

## Historical Phase B and C verification · December 20, 2026

Tested application commit `ec3bc98` against `16399eb`. The device was an 8 GiB M1 MacBook Air on macOS 26.6.2 with Chrome 159.0.8154.112, Node 18.20.8 and Python 3.14.3. Tests used disposable profiles, isolated loopback ports and synthetic submissions. The clean clone used the locked offline npm cache and a copy of the prepared Python environment. No learner account or study history was used to establish readiness.

### Curriculum and evidence

| Check | Expected outcome | Result and limits |
| --- | --- | --- |
| B1, B2, C1 | Reconcile the Website inventory with the Timeline. Each syllabus link opens its destination and returns without granting credit. | `curriculum.test.mjs`, `timeline.test.mjs`, `syllabus.test.mjs` and `alignment.test.mjs` passed. The directory reaches 269 distinct destinations. All 15 reviewed rows now have related exercises and scoped checks. Of 182 distinct linked exercises, 94 are required. D25.1–3, D27.1 and D27.3 depend on previous work, broad recall or personal skill selection. They remain required. |
| B3, B4 | Gate comparisons on two learner decisions, and teaching links on submission. | `phase-bc.test.mjs` exercised all four gates, D13 submission and return to D14. Six derivations and three additional worked examples are collapsed extensions. The comparison requires nonblank explanations. The learner judges their quality. |
| B5 | Distinguish transfer from template repetition and preserve historical scoring. | `breadth.test.mjs`, `isolation.test.mjs`, `variants-run.test.mjs`, `integration.test.mjs` and `.venv/bin/python -B runner/edition_checks.py` passed. D26 rotates direct calculation, constrained inference and changed-assumption problems. Edition four reuses the first family. Across editions 1–3 there were no identical complete training rows within each project. Two delivery editions share one or two test rows, including the missing distance. No complete image rows repeat. Prior image labels matched 14, 14 and 4 of 24 positions for pairs 1–2, 1–3 and 2–3. Row versus column brightness alone solves the strip data. Prefer an unseen official task to benchmark transfer. |
| B6 | Rebuild lost output without retraining and reject malformed predictions. | `.venv/bin/python -B runner/reference_checks.py` trained disposable pipelines, deleted the exports and regenerated 40 D12, 16 D19 and 60 D23 predictions in isolated interpreters. Ordered IDs and predictions matched. Reversed rows, empty targets and unknown classes failed validation. D19.4 and D23.2 supply the artifacts for the respective final reports. Editing readiness evidence left grades intact. |
| B7 | Keep one calendar. | Superseded by the decision to retain planned budgets only. No daily study log is required. |
| B8 | Map webinar titles to instruction and practice without extending official claims. | The [official webinar index](https://iaio-official.org/webinars/) listed 15 sessions on December 20. The two Zindi sessions are workflow references. Local practice is broader. No specialist topic was promoted. |
| C2 | Recompute numerical checks, compare proof witnesses and run the lab fixtures. | The [numerical checks](key-evidence.mjs), [written evidence](PROOF-REVIEW.md) and [300-row inventory](KEYS.md) cover 136 calculation, 126 written and 38 code exercises. No fixed-answer discrepancy emerged. The runner suites covered starters, deliberate failures, project export, reference tasks and ordered holdouts. Alternate proofs and self-selected problems still require human assessment. |

### Release checks

| Check | Expected outcome | Result and limits |
| --- | --- | --- |
| C3 | Quote the submission and prompt a useful check without inventing a grade or error. | With normal memory pressure, `node runner/reviewer.live.mjs` on the new proof, wrong MAE and loop took 4,584, 3,173 and 2,915 ms. Sampled Ollama peaks were 1,112, 1,121 and 997 MiB. All quotes matched. The proof received a neutral check and the MAE prompt asked for the denominator. The loop response missed the exit by selecting the increment. The corrected reviewer checks indentation for loop-related criteria. Sample 3 then quoted line 6 and asked about processed inputs in 3,215 ms at 1,110 MiB. No unsupported verdict was shown. Missing-model and high-pressure tests passed. These probes do not measure general accuracy. |
| C4 | Launch from local files, recover drafts and a backup, run a cached lab and tolerate a missing dependency. | Offline npm installation and build passed. With external page requests blocked, `CAIO_LABS=1 CAIO_CACHED_LAB=1 node editor-offline.test.mjs` restarted Chrome and the server and ran FashionMNIST. Recovery tests restored a disposable backup. In a separate copy without Python, **Check setup** pointed to README and both answer and editor drafts survived reload. **Open** · Reboot the Mac, disable Wi-Fi, launch from Finder and repeat with a disposable backup. |
| C5 | Waived by request. | No uninterrupted five-hour session required. Accelerated expiry, reload, lockout, archived rubric and score tests passed. The five original simulations retain their durations. |
| C6 | Operate the learning flow by keyboard, inspect names, zoom, narrow layout and focus return. | `keyboard.test.mjs`, `chapter-browser.test.mjs`, `phase-bc.test.mjs` and the syllabus suite passed. Opening the webinar guide, following its lesson and returning now restores the originating button. Distinct lecture-time labels resolve an ambiguous planner control. Chrome exposed the editor, independent check and chart description in its accessibility tree. At 200% zoom and 390 CSS pixels the tested controls remained usable. Manual VoiceOver testing is outside the release requirements. |
| C7 | Compare startup and first access, then save and stop during CPU training. | Local modules loaded without external requests. See the comparison below. A bundle size warning remains. |

Three new Chrome processes per build opened fresh profiles with external page requests blocked. Medians are in milliseconds. Launch includes starting the loopback listener and browser through the first visible answer field on a prebuilt site. It excludes the Finder rebuild and operating system boot. First edit includes filling the answer. Timings include browser automation overhead.

| Build | Launch | First edit | Notes | Syllabus | Full directory |
| --- | ---: | ---: | ---: | ---: | ---: |
| 16399eb | 711 | 45 | 444 | 843 | 293 |
| ec3bc98 | 1,031 | 41 | 453 | 856 | 276 |

Two runs of `node runner/responsiveness.test.mjs` per build sampled combined resident memory of the test process and its descendants every 250 ms during a CPU lab. Peaks were 868 and 887 MiB before, 1,142 and 979 MiB after. This measure may count shared pages more than once. Memory pressure was elevated. New maximum edit delays were 20 and 27 ms and Stop took 115 and 332 ms. Both runs scrolled 300 pixels and recovered the exact draft after reload. Track the observed startup and memory increases on this device. The sample is too small to isolate their causes.

## Phase A verification

Run `node phase-a.test.mjs` after building for blank mock decisions, late assistance declarations, optional draft recovery, practical readiness and catch-up. Run `CAIO_LABS=1 node retest.test.mjs` for the browser-to-kernel file check and `node isolation.test.mjs` for separate working directories, kernel state, reproducible practical editions and earlier scoring behavior. These tests use disposable profiles.

The first live reviewer trial accepted a sum as an average and missed a return inside a loop. The revised interface asks questions. The final three checks took 3,919 ms, 4,151 ms and 3,454 ms respectively. Peak sampled Ollama RSS was 1,098, 1,136 and 1,070 MiB. The valid proof received a neutral check. Focused rules asked about the denominator and indentation in the two flawed samples. These checks do not establish general model accuracy. Repeat individual trials with `node runner/reviewer.live.mjs 1`, `2` or `3` when memory pressure permits.

## Current alignment checks

The 116 scheduled exercises contain 48 Priority, 51 Core and 17 Enrichment items. The first two groups account for 99 completion requirements. Fifteen of 184 supplemental exercises also count. The simulation variants are optional. The 4,960 estimated minutes of required exercises leave at most 650 minutes within a 5,610-minute calendar for lectures, reading and repairs. Treat the Stage 2 and 3 menus as alternatives when time runs short.

- Run `node retest.test.mjs` after building to verify that an untouched starter cannot be submitted, early rubric labels withhold the key, and a new code attempt survives a reload with its earlier submission intact. The keyboard check exercises the written route after a component retry.
- The syllabus check visits 273 distinct destinations for 346 entries. See [the coverage report](STAGE-3.md) for 290 entries covered at the assigned depth and 56 deferred entries. A link alone does not establish mastery.
- Reproduce the field example using Day 12 Full training data. Exclude ID and target from the duplicate comparison. Check for 49 rows in repeated profiles, 25 repeats beyond first occurrences and 191 positive labels among 1,843 records missing occupation. The group split is a sensitivity analysis because the file has no verified person identifier.
- For device acceptance, verify a hardware restart and offline Finder startup on the intended Mac. Run `node runner/reviewer.live.mjs` only when memory pressure allows it. Simulated reviewer responses test the interface but cannot establish model quality.

## Historical release records

Earlier release counts, test environments and known limitations below belong to their original builds. Use the Phase B and C table above for current results.

### Expansion to 300 questions

The 75 additions include 32 calculations and 43 written tasks. Comparing the exported records before and after expansion found all 225 earlier records unchanged. The curriculum checks now compare titles, examples, prompts and worked solutions after stripping numbers and punctuation. Each new exercise has two hints, a worked solution, four rubric criteria and a retry. All 300 routes opened offline and all 3,000 retry variants passed the component checks.

A temporary Chrome profile reached all 75 new references and rubrics. Each numerical check accepted the independently evaluated inputs. Each new written task could be sent to the error log. The five timed simulations still contain only the original 26 scheduled questions in total. Retakes, archived grading, reload and backup passed. External account sign-in and the official platform's exam and scoring flow are outside these local checks.

## Expansion to 225 questions

The production build and the curriculum and Timeline checks passed. Comparing the exported lesson records before and after this expansion found no changes to the previous 175. The 50 additions cover 22 days and leave the 116 scheduled questions and timed papers intact.

Chrome opened all 225 routes offline. In a separate temporary profile, all 25 new calculation questions accepted independently derived values for submission and all 25 new written questions supported surrender and scheduling a retry. Every new question displayed its reference solution and four rubric criteria. The review checks covered 2,250 retry variants. Written answers still require a learner to compare reasoning with the rubric.

## Expansion to 175 questions

The production build passed. A comparison against the pre-expansion course found all 150 original lesson records unchanged. The 25 additional exercises span 16 days. They are optional and do not change the five timed papers. The course browser test visited 175 routes, and the study tests checked 175 seeded notes and 1,750 generated component retries.

An isolated browser profile reached the reference solution and all four rubric criteria on every new question. The 15 calculation questions used independently computed inputs. The ten written questions used confirmed surrender and comparison, then scheduled a retry. This checks the assessment workflow. A human still evaluates the reasoning.

Eight interactive examples cover XOR, backpropagation, K-means initialization, Gaussian mixtures, DBSCAN, finite differences, generalization bounds and attention. The chapter browser test checks their controls and resets. A separate 375-pixel viewport pass checked slider endpoints and horizontal fit.

## Lesson visuals and practice checks, December 18, 2026

- The chapter browser test reached all 27 days at double zoom, including 36 diagram panels and 12 interactive controls. It checked the 58 beginner explanations and opened and closed their answers with the keyboard.
- All 150 routes passed. The numeric checks cover 64 calculation exercises and eight written tasks. Tests cover arithmetic expressions, invalid inputs, rounding, the first inconsistent step and the separate unlock rules for written tasks.
- With external browser requests blocked, the editor test closed and restarted Chrome and the local server, recovered the saved project and ran cached FashionMNIST in a fresh Python session. The pool contained 2,000 examples. This does not verify a Mac reboot with Wi-Fi off or Finder launch after reboot.
- The reviewer tests used simulated model responses. They checked valid source lines, invalid references, dismissal, unchanged rubric fields and the assisted-attempt flag. The installed local model was present. The live test stopped before generation at elevated memory pressure, so there are no response-time, peak-memory or advice-quality results for the three cases yet.

## Study interface release at `acaf995`

The labs-enabled npm suite and reviewer tests passed on this revision. Coverage includes all 150 routes, the within-day footer, concept search in Notes, Python syntax feedback, folder recovery, keyboard navigation and accelerated deadlines for all five simulations. A temporary local test helper closed Chrome’s inherited stderr stream after browser exit to prevent hanging during teardown. The tests and application assertions were unchanged by the helper.

A fresh clone installed the locked packages from the offline npm cache and built successfully. The launcher served that build on an isolated loopback port. The test intercepted the request to open Chrome, so a physical reboot and offline Finder launch remain unverified. The launcher now checks installed package versions against the lockfile. On a new installation or after an update, allow network access if packages are missing from the cache.

The dependency audit reported zero known vulnerabilities after updating KaTeX. Python package checks and both dataset inspections passed. The live reviewer skipped generation at elevated memory pressure. Use the rubric in Solution to make the final decision. The Python editor flags possible syntax errors locally. Run the program to check its behavior.

## Offline lab and recovery verification

The clean installation started at `53e521a`. The combined test revision is `63c4a0b`. It includes the curriculum changes through `e5afcb1`, the study interface and browser report at `b96f572`, offline readiness and recovery at `9b7bf3e` and the feedback test at `2a6d4f7`. Use the [verification commands](README.md#verification) sequentially with a stable build and disposable profiles. The [coverage table](COVERAGE.md) maps objectives and prerequisites. A mapped objective alone does not establish independent correctness.

### Environment and setup

The Apple Silicon run used Node 18.20.8, npm 10.8.2, Python 3.14.3 and Chrome 159.0.8154.59. A clean clone installed 122 npm packages from cache with `npm ci --offline --no-audit`. A fresh virtual environment installed the pinned requirements. `pip check` passed. Inspection reported 44,450,426,880 bytes free, NumPy 2.4.2, pandas 3.0.1, scikit-learn 1.8.0, matplotlib 3.10.8, torch 2.10.0 and torchvision 0.25.0.

Existing FashionMNIST training files and Adult inputs and labels passed SHA-256 inspection. The expected transfers are about 26.5 MB and 620 KB respectively. They were already cached, so fresh network transfers were not measured. The setup tests use temporary caches with mocked download, low space and permission failures. They check that a failed download preserves an existing verified file. Chrome restart tests block external page requests. A Finder launch after reboot with networking disabled remains a manual check.

### Reproduction results

| Test | Observed result |
| --- | --- |
| D05.3 | Seed 42, Quick, 1,600 training and 400 validation images. Accuracy rose from 0.6275 to 0.760 over three epochs. Fallback used 800 and 200 synthetic images and reached 1.000. The saved model reloaded. After interrupting a separate Quick run, the restored first epoch reproduced the saved validation accuracy with Adam state present. |
| D05.4 and D05.5 | The eight-output head rejected target 8. Ten outputs passed. The sweep produced three records. |
| D06 | Seed 42, 240 training rows and five identical shuffled stratified folds. Majority macro F1 ranged from 0.351 to 0.360 and logistic regression from 0.832 to 0.958. Means were 0.357 and 0.869. All 40 predictions matched source order. Reversal failed the ID check. |
| Extended labs | All 31 additional validator fixtures passed. D03 produced nine scores. D16 shared cell state and flagged a perturbed coordinate. D17 and D18 checked vision and text outputs. D12 Quick, D19 and D23 rejected reversed, missing, duplicate and illegally labelled predictions. CRLF exports preserved scores. |
| D12 Full | Adult used 32,561 development rows with 6,513 for validation. The majority score on 16,281 ordered predictions was 0.433034 macro F1. Sandbox access to labels was denied. Reversal failed. |
| Project files | Invalid module paths were rejected. Notebook and ZIP round trips passed. Interrupted Adam training restored epoch 2, then recovered epoch 1 after deliberate corruption in a temporary project. |
| Backup growth | One 2-million-character synthetic image payload and 80 repeated 16,281-row CSVs per history produced 14,140,727 bytes at the first revision. Five writes stabilized at 38,422,377 bytes with a 32 MiB budget. The latest three revisions retained their shared image. Both 32-million limits accepted the boundary and rejected one extra unit. |
| Responsiveness | During D05 CPU training the maximum observed edit took 270 ms, scrolling moved 300 pixels and Stop took 353 ms. Reload restored the exact draft. System pressure stayed at level 2. Swap measured 13,903.62, 14,002.25 and 14,086.25 MiB before, during and after. These are system totals. |
| Reviewer | Simulated reply limits, unload request, busy-runner exclusion and server deadline without a browser passed. A second deadline opened an independent workspace. The model was installed but pressure was elevated, so that run skipped live generation. See the subsequent Phase A results above. |

Treat observed scores as reproduction references. The practical validators check selected outputs and cannot establish method quality. The synthetic holdouts use deterministic formulas and support repeated local scoring.

### Integration and release boundaries

The final `CAIO_TEST_PORT=4693 CAIO_LABS=1 npm test` run passed on `63c4a0b`, including retakes and accelerated deadlines on all five days, D12 interruption, frozen drafts and recovery. Reserve the port and run suites sequentially. The first combined run reached a folder conflict after reloading mid-write. The study interface tests now wait for folder verification before a synchronized restart. If this happens during study, use the conflict preview before applying changes. Another run exceeded the ten-second wait for the first D12 answer after starting a practical. The integration test now allows 30 seconds for the simulation bundle to open and reports the visible page and browser errors on failure. This change affects test timing only.

The standalone editor test initially waited for feedback before its unlock. It passed after testing a valid three-output D05.2 model first. The simulated reply left all rubric fields empty. The recovery suite compared every restored record with the prior verified snapshot, including notebook attachments, a graded entry with a pending retry and two D26 submissions.

A fresh single-branch clone of `63c4a0b` contained 89 tracked files. Checks of the proposed history, file names and built assets found no private Google document links, personal schedule dates, credentials, profiles, backup blobs, data archives or trained models. Review of the browser source found no telemetry or saved study duration history. The MIT license covers the software. Keep curriculum attributions and third-party data terms separate. Publication and remote verification are outside this local handoff.

## Coverage against the website specification

| Area | Implementation and evidence | Remaining limitation |
| --- | --- | --- |
| Launch and resume | `Start CAIO.command`, `server.mjs` and `src/main.tsx` use a fixed local origin. Chrome reload, blocked external requests, saved drafts, explicit links and the single-tab guard are tested. D05 is the default. | First setup needs packages and Chrome. Python and caches have separate setup steps. A Finder double-click after a cold boot still needs a device check. |
| Calendar | `Planner.tsx` keeps the start date and session minutes private. The preview subtracts official time once, keeps the oldest unfinished day together and excludes enrichment first. All days remain accessible. | The preview is advisory. It does not redistribute work across dates. D18 has a 75-minute option. D25 and D27 accept five-minute budget increments. |
| Navigation | Home links to resume, due work and five mocks. Problems searches by ID, topic, difficulty, priority and status. The timeline and current checkpoint sit beside practice. All 150 routes render offline. | Notes is accessible in the main header and the desktop scratchpad is resizable. Accuracy is shown per question. The subject filter groups by day title. |
| Course | `curriculum.test.mjs` checks 27 days, five phases, 116 mapped questions, 34 additions, 24 resources and 38 Python starters. See [day inventory](CURRICULUM.md). | All 27 chapters now have offline prerequisites, methods and exercise-level examples and output guidance. Day foundations are shared. Individual explanations still need pedagogical review. Structural tests cannot establish teaching quality. |
| Calculations | D03 has nine independent Gram entries, a proof field, symmetry checks, signed score guidance and an SVM validation table. D04.1 accepts fractions and intermediate fields. D06.1 retains workflow order and reasoning. | 64 exercises check numeric fields. Symbolic work and the written argument require rubric review. Submitted scratchpad snapshots include image references. |
| Assessments | Visible-question timing, two progressive hints, surrender, solution viewing and assisted status are covered. New graded records retain the original rubric, version, marks, prompt and response. Regrading preserves the attempt. Practice and timed marks require explicit confirmation before affecting Review. | Legacy records cannot recover missing historical criterion text. Full credit is self-reported. D05.3 and D27.4 have individual delay overrides. The app does not independently verify every proof or program. |
| Review | `reviewSkills.ts`, `study.ts` and `StudyTools.tsx` support all 150 exercises. Tests generate 1,500 variants. Incorrect work enters the queue. D11 repairs surface on D12 and D13. D25 groups unresolved skills by marks lost. | Retries check one component skill. A successful retry clears its reminder. Independence still needs an unaided full result. The D11 checklist and D27 readiness decisions require learner judgment. |
| Notebook | Seeded headings, editable folders, search, highlights, local math, images, sketches, deduplication and Markdown export have browser coverage. | Attach a sketch before navigating away. An unmatched quote remains readable. No automatic reconstruction of text that has changed substantially. |
| Python | The runner tests cover CPU execution, blocked backup reads, stop, restart, plots, cells, files, ZIP, run comparison, damaged checkpoint recovery, D16 gradients and practical exports. Setup verified both local datasets and `pip check` passed. | The supported runner is macOS CPU. GPU acceleration is unverified. A validator samples required outputs and cannot certify the entire method. Python dependencies are version-pinned without a wheel hash manifest. |
| Rehearsals | D12, D19 and D23 isolate Python work. D13 and D26 use theory prompts. All five preserve drafts, freeze at expiry and hide study navigation. A running D12 job was stopped. The server also times out a job without a browser. Holdout F1 is separate from rubric marks. | Retakes preserve earlier submissions. The comparison test covers two attempts on each of the five days and the running job test covers D12. D13 records the external paper separately. Tests accelerate time and do not run five-hour endurance sessions. This is a personal study timer, with no cross-device proctoring. |
| Storage | `backups.mjs`, `retention.mjs` and `src/backup.ts` cover checksums, stale writes, damaged snapshots, conflict preview, restore, rollback, legacy input, low storage and retention. Private imports preserve drafts without inferring grades. | The server has a 32-million-character request limit. The picker accepts 32 million bytes. Large profiles and separately stored project artifacts require care. A clean browser restore is tested with synthetic data. |
| Optional feedback | Local-only calls, reply limits, no model download, concurrency and memory guards passed with a simulated model. Feedback marks future assessments assisted in Learn and Review. | Live generation skipped under memory pressure. No live quality or peak memory claim. |

## Reproduction and findings

Use [setup and verification commands](README.md) and temporary sample data. Run the browser suites sequentially with no concurrent rebuild of `dist`. `CAIO_TEST_PORT` selects a separate local test port. `CAIO_LABS=1 npm test` includes CSV scoring and a live Python interruption on expiry. `CAIO_LABS=1 node runner/reviewer.test.mjs` adds a browser-independent timeout check. The standalone runner suites cover the seven first-day labs and 31 additional validators. Failing examples include an invalid output dimension, reversed predictions and forbidden backup access. These tests expect rejection.

An earlier responsiveness run overlapped a rebuild and failed to load the local page. With a stable build, the repeat passed. During CPU training the maximum observed edit took 24 ms, scrolling moved 300 pixels and Stop took 126 ms. The draft survived reload. System memory pressure remained level 2 and swap rose from about 14,653 to 14,785 MiB across the run. These are system-wide observations. The optional reviewer declined generation in a separate check.

The [official preparation page](https://www.iaiocanada.com/prepare/) describes five hours per selection part. D12, D13 and D23 are shortened to 270 minutes. D19 and D26 use 300 minutes. The local exercises are rehearsals. The [training manual](https://iaio-official.org/wp-content/uploads/2026/02/IAIO-Training-Eljakim-Schrijvers.pdf#page=177) confirms the D08 practice locator and CC BY-NC 4.0 terms. Preserve author credit, change descriptions and the separate license in the course. The external paper, manual and cached datasets are not bundled.

## Historical acceptance checklist · superseded by the Phase B and C results

1. Independently check all proof keys, examples, alternative methods and point allocations. The automated numerical checks cover selected references. Confirm provenance for any additional third-party material before adding it.
2. Test Finder startup after a real reboot without networking, keyboard-only navigation and assistive technology. The automated restart uses Chrome with external requests blocked.
3. Repeat optional live feedback under normal pressure with the model already installed. Measure peak use separately from training. Keep manual assessment usable if the model is absent.
4. Before each push inspect the proposed tree and clean clone for user content, private links, secrets, cached data and runtime artifacts. Never include local profile or development branch history in a public handoff.

## Study interface browser checks

Run `CAIO_TEST_PORT=43823 CAIO_LABS=1 npm test` and `CAIO_TEST_PORT=43825 node keyboard.test.mjs` with the prepared local environment. The integrated suite passed with disposable profiles in headless Chrome 159.0.8154.59. The default viewport was 1280 × 720.

- `test.mjs`, `study.test.mjs` and `course-browser.test.mjs` covered all 150 routes, delayed comparison, canceled and confirmed surrender, provisional and revised marks, retry recovery, reattached quotes, formula source highlights and D03.2 search. The scratchpad fit at 390 × 844 before returning to 1440 × 900.
- `stream4.test.mjs` checked each of the twelve boundaries one millisecond before, at and after unlock, both delay overrides, project identity, 1,500 component variants and D25 ranking. D05.3 uses 5, 12 and 25 minutes. D27.4 uses 1, 3 and 5 minutes. These are local choices for the long lab and short review.
- `integration.test.mjs` verified the planner budgets, ten D05 and D06 decisions, two submissions on each mock day, archived regrading, a failed archive write and the saved D12 holdout. Reloading during an outstanding folder write can prompt **Review folder changes**. Wait for **Verified** before testing a synchronized restart. Browser saves and folder verification are reported separately.
- `mock-expiry.test.mjs` checked all five accelerated deadlines, Back and direct links, a blocked second tab, D13 reopening after expiry and a running D12 job stopped at expiry.
- `keyboard.test.mjs` passed at 640 × 720 using Tab and Enter through D05.1, Solution, a retry and backup, Escape to restore focus, then Control+K to submit a D13 mock. Manual VoiceOver testing is excluded from release acceptance. The full-duration rehearsal was waived. A numerical or project check cannot verify written reasoning.

See [restore fixtures and optional record fields](STORAGE.md#study-interface-restore-checks).

### Navigation and accessibility follow-up

Run `node navigation.test.mjs` after building. It checks the order of all five D05 problems, opens the D05.2 workspace beneath its prompt, submits code and reasoning, and checks draft retention across Notes and lesson changes. D03.2 retains the signed score through the timeline, Home, Notes, Review and the lesson jump controls. The test checks the outline, five named phase indicators, typed working at 390 and 1440 pixels, desktop resizing and reload. Chrome at 200% zoom fits the page into 640 CSS pixels. Five sampled text contrasts range from 7.69 to 18.88. The invalid upload message uses an alert. The mock timer and routine browser saves stay quiet while typing. VoiceOver speech was excluded from acceptance.

The notebook recovery test also checks the annotation, formula, heading, two image references and drawing in the Markdown export and verifies the original lesson text is retained.
