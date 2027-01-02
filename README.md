# CAIO study guide

The revised lessons use **Start CAIO.command** and your existing progress and backups. See the [first-reading and question box review](FIRST-READ-REVIEW.md), [lesson walkthrough](TEACHING-REVIEW.md) and [day-by-day teaching map](TEACHING.md).

27 days · 300 exercises · 114 required · 40 Python labs · contract v1

[Start](#start-the-guide) · [Navigation](#finding-your-way) · [Competition and rehearsal](#competition-practice-and-rehearsal) · [Calendar](#calendar-and-simulations) · [Python setup](#local-python-labs) · [Backups](STORAGE.md) · [Verification](#verification)

## Start the guide

On macOS install Node.js 20.19 or newer with npm and Google Chrome. Double-click **Start CAIO.command** in Finder. First launch needs internet for npm packages. Keep the terminal open and press Ctrl+C there to stop. Subsequent launches rebuild from local files. For a manual start run `npm ci`, `npm run build`, then `npm start` and visit http://127.0.0.1:4173/. Keep the same Chrome profile and origin.

New profiles start on D01. The private catch-up import starts on D05. **Home** shows the resume link, checkpoint, due corrections and all four rehearsals. Opening a rehearsal from Home leaves the timer off until you confirm. A direct link such as `#/day/06/experiment/D06.3` takes precedence over the saved block.

On startup, a saved optional draft reopens in its extension. Home recommends required work separately. If the saved problem has full unaided credit and no pending retry, the next required problem opens, wrapping to earlier unfinished work. Use Problems (⌘ K) to find any exercise by topic, ID, subject, difficulty, priority or status.

Each edit saves to IndexedDB in this browser. Use one tab. Saved locally confirms the browser write. Wait for Verified in Local backup before quitting to ensure the folder copy is current. See [local backup and private import](STORAGE.md). Drafts never imply completion.

For a first introduction, open **D00** from Home or D01. The optional 45–60 minute lesson explores agents, decision making and four interactive environments. It leaves the calendar and progress untouched.

## Trying a lesson

Open **Required exercises** below the lesson introduction for direct links in study order. Each entry shows its full estimate. **Deferred** means the exercise does not fit the selected plan. You can still open it. A rebuild moved from D25 is marked **Reserved on D27**. The list and the study plan share the same time budget.

Each of the 58 main sections ends with an ungraded **Try it**. Write down your first step. If you get stuck, open **Get a starting hint**. The answer stays closed until you choose **Check your approach**. You can open either one independently. These controls leave grades and retry history unchanged.

To finish, use **Jump to… → Day checkpoint** and try **One more case** from memory. Choose an answer to see the reasoning. **Revisit** returns to the relevant lesson and **Try again** clears your choice. These 27 checks are ungraded. Choices reset when you leave the lesson. On closed-note days, reveal day explanations after your attempt to see the check.

For example, in D08 keep a list of every entry removed from the queue. Circle the entries you actually expand. Compare both lists with the explanation and account for the difference. The [lesson review](LESSON-AUDIT.md) covers these checks. See [Competition practice and rehearsal](#competition-practice-and-rehearsal) for the final nine sessions.

## Finding your way

- **Home** puts Resume first. Expand any of the five phase names to open a day. Session numbers show calendar order. Each day lists its budget and independent progress. The timeline counts assisted completions. The independent total requires full credit without help and no outstanding retry.
- On a wide screen, lessons expand below the day summary. Drag the divider beside the timeline to resize it, or click it to hide or restore the days. With the divider focused, use the left and right arrows to resize and Enter to toggle. The width stays in effect as you change days until you reload.
- **Jump to…** opens a problem or a visible lesson topic in the current day. On a phone, swipe across the days or use **Choose day**. **Day tools** takes you to the outline, study plan and backups below the lesson.
- **Problems** opens with ⌘ K or Ctrl K. Type at least two characters to search passages, formulas, Python examples and saved notes too. Choose a result type and press Enter in the search box to open its first match. Choose **Clear filters** to include notes while keeping your search. **Reset** clears both the filters and the query. Escape closes the search dialog.
- Open **Formula and notation** under a question to see the equation and how to read it. All 40 Python labs include short syntax examples. **Copy** puts a pattern on the clipboard and leaves your draft alone. In the full-screen editor, use **Syntax**. Search for a method such as `zero_grad` under **Problems → Python** to jump to an example. These aids stay hidden during timed attempts and independent retests.
- **Math scratchpad** opens under the problem on smaller screens. An independent retest starts with a blank pad. Attach drawings before submitting so they appear with your working in **Solution**. Returning to the original workspace restores your earlier draft. In the editor, **Stop** interrupts active work. **Restart kernel** asks before discarding live notebook variables. **Run all** and **Test** still run in fresh processes.

## Optional study tools

Open **Learn → Study tools** beside Quick review. On a diagnostic or mock day, finish the attempt before revealing explanations. Closing Study tools clears its temporary exercise and simulation state. Keep lasting notes in Notes.

- **Review** suggests a correction, assisted retry or unfinished exercise from the day and its prerequisites. Expand an earlier lesson for a prerequisite check.
- **Guided example** moves from a worked method to a prediction, a changed assumption and a separate ungraded problem. Check your own argument before opening the comparison.
- **Glossary** starts with concepts from the current lesson. Search across all the concept summaries.
- **Experiments** starts from a relevant model. Try changing one setting, then explain what changed and why. The 12 choices include editable training points, attention masks, convolution filters, search maps and reward propagation.

In a regular Python editor open **Inspect a run**. Choose an executable main.py line to see each visit or leave the breakpoint blank to replay steps from the beginning. The inspection runs the script and helper files from scratch in a temporary project with the prepared data. Notebook cells run together as a script. A step shows values before the line executes. Use **Next step**, **Previous step** or the slider. Close the inspector to discard the preview.

To graph a training metric, call `report("loss", float(loss), 0, direction="min")` once per epoch. Inspect the final variables, tensor shapes and DataFrame previews. Filter and sort the preview without changing the original data. CSV checks inspect structure and template IDs when available. Use **Test** for the task-specific checks. Inspection is disabled in timed simulations and independent retests. It does not record a grade or add to run history.

## Required practice and grading

The 49 Priority and 65 Core exercises include 15 supplemental questions. The other 186 exercises are enrichment. Older grades stay in place. The ten newest Core questions use 145 minutes of existing study time. Find them in Problems by ID.

| Day | Core work | Minutes |
| --- | --- | ---: |
| D02 | D02.P7 · two paths through a shared gradient | 15 |
| D04 | D04.P4 and D04.P6 · overlapping events and conditional rates | 20 |
| D06 | D06.P2 and D06.P3 · leaf constraints and nearest neighbours | 30 |
| D09 | D09.P5 · ties in ROC AUC | 15 |
| D10 | D10.P7 · gradients through a residual connection | 20 |
| D14 | D14.P9 · soft assignments and mixture updates | 15 |
| D20 | D20.P3 · calibration versus ranking | 15 |
| D21 | D21.P8 · Markov transition orientation | 15 |

When revisiting earlier work, try the added decisions in D07.1, D08.1, D08.2, D09.2, D22.2 and D22.3. All 121 covered level-A syllabus topics now have a required practice link. Use **Syllabus → Complete syllabus → Priority topics with unfinished required practice** to find open exercises. One score may relate to several topics.

For calculation questions, explain the reasoning in your answer or written working. Complete any required numerical fields you start, or give the full derivation in writing. If a numerical check disagrees with an equivalent result, explain the equivalence in **Solution** before confirming. Missing work can still go to the error log. All earlier confirmed marks remain in place.

Five earlier additions also count. Use 20 minutes within the D14 PCA block, 15 within D15 planning, 20 within D20 shattering, 20 within D21 elimination and 15 within D24 fairness. The default plan reserves 4,960 minutes for required questions. D02 and D04 include short preparation checks for later required proofs and graphical models. If you chose a short D18 session, open **Choose day → Deferred D18 work** to return to the remaining tasks or restore the full budget.

Run **Test** after editing code, including any helper files. A comment or empty file cannot establish an implementation. With no IDE test for the task, an external run can be documented under **Verified outside the IDE?** in ordinary lessons. Explain what you ran, the expected result and what you observed in at least six words. That description applies to the exact source, helper files, dataset mode and script or notebook setting. If you change them, repeat the external check and update the description. An existing failed or stale IDE test requires a new test. D12.5 requires a successfully tested CSV for the current project.

For D12.5, D19.5 and D23.5, include your written report, describe the export or alternative artifact under **Practical readiness** and check it before submission. **Solution** shows the frozen evidence. The report length is advisory. If you change the evidence, submit again. Starting an independent retest keeps the evidence notes and clears the confirmation so you can check the new work. Incomplete attempts remain available for review and the error log. Saved marks are preserved. Older unconfirmed submissions may need to be resubmitted for evidence checks.

## Search and review

Select a passage in the main lesson or a worked example, choose its concept and use **Add to notes**. In **Problems**, type part of the explanation to open that passage. Subject, difficulty, priority and status filters also narrow lesson passages and formulas to matching exercises. Clear filters to include personal notes. Search lists teaching locations, including worked examples. It keeps hints, checkpoint answers and grading keys out of results. **Syllabus → Complete syllabus → Evidence and shared notes** included 146 focused ungraded checks on December 27. The current edition has 156. Try one before expanding its reasoning. A related exercise score covers the work requested by that exercise.

Partial attempts still go to review. Replace filler or a pasted question with your own reasoning before confirming full credit. In D22.3, a partial check means you still need to supply the grid solver. The IDE can test a forced detour and an unreachable goal. Your final rubric decision remains yours.

See [Verification](#verification) for the full local audit and individual checks.

## Practice guides

[Practice hub and release walkthrough](PRACTICE-GUIDE.md) covers blind sessions, evidence, retests, keyboard help and printable formulas. Start with **Home → Release and setup**. Use **Practice hub** between lessons and before a rehearsal. New sessions are optional and preserve your course marks.

[Stage 1 review and day budgets](STAGE-1.md) maps the new lessons, ungraded checks and offline test results. On D23 choose **Open alternative delivery rehearsal** for the regression lab. It uses a separate Python project. Your sensor answers and scores stay intact.

[Stage 2 applications and rehearsal guide](STAGE-2.md) lists 14 optional activities. Use **Home → Stage 2** to choose one. On mock days, **Alternative practice and seen tasks** keeps variant submissions separate from the original papers. Untimed scratch responses last in the current page until reload. Timed attempts use local backups.

[Stage 3 priority review](STAGE-3.md) adds 13 optional activities. Open **Syllabus → Camp preparation** for the 3 h 45 min review route or **Complete syllabus** for the 346-topic audit. Shared concept notes also appear in Notes. Exercise results and curriculum coverage are separate.

The timeline covers five phases. Optional exercises appear in expandable **Extension** panels beside their concepts. Open a panel to work there without switching schedules. A direct exercise link opens its panel automatically. D12, D19, D23 and D26 lead with the official CAIO mock and also offer untimed practice and local timed simulations. D13 is a regular lesson on data cleanup and feature engineering. [Coverage, credits and integration notes](CURRICULUM.md) describe what is available.

## Progress, reading and notes

**Home → Practical readiness** displays the final D12, D19 and D23 evidence checks separately. Blank mock answers cannot receive full credit. For a mock coding task, run **Test** on the current version for that question and include the requested explanation. For D19.3, record at least two validation macro F1 scores in `scores` and save the selected estimator to `model.joblib` during **Test**. A file from a previous run cannot satisfy this check. You still decide the marks in the rubric. Declare outside help before confirming your grade. Assistance stays attached to the current round until an independent retest.

Day percentages count full credit with or without help on the 114 Priority and Core problems, excluding any with pending retries. Home, independent totals and the resume route still require unaided work. Fifteen former extensions now count, including D14.P7, D15.P4, D20.P4, D21.P5 and D24.P2. Earlier grades carry over. **Home → What counts toward completion?** lists them. Record evidence separately at the final practical exercises on D12, D19 and D23. These are personal checks. **Choose day → Short demonstrations** estimates time available if you use the shorter versions of five extensions, allowing for official sessions.

Reopen a day from the timeline to resume at the last paragraph or exercise. Positions are local to this browser and stay outside progress backups. **Start from the top** resets the current position. Select a supported symbol or open **Notation help** for an example. In a Python lab, use **Full screen** to keep Run and Stop in view. Exit with the button or Escape.

Each day is one continuous lesson. Each topic starts with a question and a concrete example. Try the **Quick check** in your head, then open **Show reasoning** to compare your answer. These checks are ungraded. **How it works** continues into the technical explanation, worked example and practice.

Eight interactive diagrams sit beside the worked examples on Days 10, 14, 16, 20 and 24. Use the controls to separate XOR, compare two K-means starting points, follow a gradient through ReLU, change Gaussian membership, inspect DBSCAN neighbourhoods, check a finite difference, tighten a confidence bound or mix attention values. **Predict from the start** lets you forecast a change before revealing the result. **Reset** returns to the example. These controls stay outside grading and timed papers.

The remaining 36 inline diagrams span all 27 days. Twelve have controls for exploring residuals, feature maps, checkpoints, validation folds, PCA, gradient descent, margins, conditional probability, ROC thresholds, K-means, Bellman updates and threshold classifiers. Each selection updates the figure and its explanation offline without changing your score.

**Notes** organizes short summaries under eight subject areas. Select a concept to see its key points, add personal notes and open related exercises. Select text in a lesson, check **Highlight concept**, then choose **Add to notes**. Change **Filed under** later without losing the annotation or source. Older highlights start under the concept assigned to their original exercise. Search the notebook to find highlights, summaries and all lesson pages. The personal pages and highlights use your existing local backups.

Every lesson includes an editable reference in **Notes**. Use **Drawing pad** and **Attach drawing** to save handwritten work as an image in that note. **Preview** displays saved images and mathematics. D06.1 saves the reordered workflow alongside the written explanation. In **Review**, log a mistake, set a retry interval and check a new example. **Error history** links back to the original attempt after a retry passes. For private import, manual JSON restore and rollback, see [storage and recovery](STORAGE.md).

See [integration audit and verification results](RELEASE-CHECKS.md) for remaining limitations.

## Planning and submission tools

After running a program that writes **submission.csv**, open **View submission.csv** beside **Download main.py**. Search by ID or page through the original order. You can also inspect earlier files in Run history and the frozen export after a practical simulation. Declare outside help separately for each mock answer before confirming its marks.

Use **Choose day** to set a planned budget. Leave 140 personal minutes on D25 for the audit, two retakes and a rebuild. If you have less time, the planner offers to increase the budget when it can fit around official sessions. Reserving the 60-minute rebuild on D27 needs 145 personal minutes there and leaves only five minutes free on a full D27.

The syllabus includes 15 additional interactive examples. Ten existing optional exercises have deeper checks. Timed labs require a successful Test with edited code for each task receiving full credit. You still review and score your work.

Open **Syllabus → Camp preparation → IAIO webinar guide** to find the matching lesson and practice. In **Complete syllabus**, read the scope beside related scores. Expand the optional derivations in D03, D10, D14, D15, D20 and D21. D14, D16, D21 and D24 include a case that asks for a metric and a split before revealing a comparison.

See the [Phase B and C report](RELEASE-CHECKS.md) for tested behavior and remaining device checks.

## Competition practice and rehearsal

New plans finish with **D24 → D26 Theory mock → D25 Targeted repair → D27 Readiness review**. Take the full five hours on session 25, confirm your marks, then use **Theory corrections** on D25 to find the most expensive misses. Change the inputs and solve two problems again without notes. Save D27 for one derivation, recall, a file check and logistics.

If the five-hour slot must stay on session 26, open **Choose day → Final sessions → Fixed dates**. Try the optional D25.4 proof before the paper and use D27.3 to correct one theory error. Existing calendars with a start date or official time on D25 or D26 keep this order until you switch. Budgets and reservations follow the lesson ID when you switch. Check the resulting dates before starting.

- On **D19–D23**, check text preprocessing before D19, especially after a short D18. On D20 compare subgroup errors for ten minutes. On D23 record group sizes and misses before the final 35-minute delivery block.
- On **D24**, bring that table to the fairness exercises. Try the attention and curvature checks. The optional **Mini theory mock** takes 25 of the usual 45 review minutes. If you need the full 35-minute curvature exercise, schedule the paper separately.
- Each **mini paper** has three questions. A 25-minute clock starts when you choose **Start paper** and continues while away. Submission or expiry locks the drafts and opens worked comparisons. Paper B offers a separate fresh attempt. Neither paper affects grades, completion or the six-part D26 simulation.

See the [placement review](COMPETITION-REVIEW.md) for the reasons behind this order and the [curriculum](CURRICULUM.md) for exercise pairings.

## Study and final review

The 300 questions include 116 scheduled exercises and 184 supplemental exercises, of which 15 count toward completion. The 75 newest questions appear beside their topics and use the existing hint, review and retry workflow. On mock days, six optional questions appear in the lesson. Starting the timer opens the original paper and keeps practice scores separate. Each day includes a local explanation of the foundations and method. Each exercise adds its own worked example, practice, suggested output, reference and exit check. Reading links are optional. Use **Home** to check phase progress, **Hide timeline** for more space, and **Lesson outline** for optional shortcuts.

**Learn** opens one continuous lesson for the day. Read and work directly down the page. Explanations, diagrams, examples and exercises appear together. Each exercise has its own submission and review controls. Selecting a different exercise updates the resume point without replacing the lesson. On closed-book days, **Show day explanations after your attempt** reveals the teaching material together. **Next day** appears after the day checkpoint. Open **Notes** in the header to search across days by concept, heading, quote or note text.

Python files, notebook cells, scratch code and examples show line numbers and highlight syntax locally. A red underline marks a possible syntax error while you type. Press Enter after a colon to indent. **Tab** inserts four spaces or indents selected lines. **Alt+Tab** (Option+Tab on Mac) or **Shift+Tab** removes one level. Use Shift+Tab if your operating system captures Alt+Tab. Press **Escape**, then **Tab** to move focus out of the editor. Type an opening bracket to insert a pair, or select an expression first to surround it. Move the caret next to a bracket to see its partner. In the Python workspace, press **⌘ F** or **Ctrl F** for case-sensitive project search. Click a result to select the text in a file or notebook cell. **Replace all** asks for confirmation before changing drafts across files.

Run the code to check for runtime errors. In the console, select a linked traceback line to open that location in the current draft. If its source has changed, run again to refresh the line numbers.

1. Write directly under a problem or fill in its calculation fields. Use **Math scratchpad** for Markdown, LaTeX between dollar signs, images and drawings. The desktop slider changes the panel width. Attach drawings before leaving the pad.
2. For Python questions, edit and **Test** the code under the prompt and explain your result below it. Exercises in the same project share files and run history. Changes in one editor appear in the others. The practice submission includes the matching test summary for the same task, code, files, execution mode and notebook setting. A failed runner does not assign marks. Check **I used outside help** if appropriate.
3. Choose **Submit attempt**. On 147 exercises, **Check submitted numbers** identifies the first missing or inconsistent step. Use decimals, fractions, parentheses, powers and functions such as `sqrt(2)` or `ln(3)`. Write nested fractions with parentheses. The eight extra written exercises have optional numerical steps that cannot unlock a solution by themselves. D06.1 checks the reordered workflow. You can request local feedback separately. None of these actions changes the error log or completes a question.
4. Open **Solution** to compare your submission with the numbered reasoning steps. In coding solutions, read each Python block with the step above it. Keep the starter and any earlier project definitions the solution uses. Clear **Wrap long lines of code** to see each original line with horizontal scrolling. Surrendering early marks the current submission and future work on that question as assisted. Confirm a partial score to schedule a retry. Score each criterion from 0 to 2. Choose **Confirm done** for full credit or **Send to error log** for missed marks. Edits remain provisional until confirmed again. A completed assisted attempt remains distinct from independent mastery.

## Calendar and simulations

For the official mock, open **Home** or any mock day and choose **[Open CAIO Question Bank](https://iaiocanada.com/platform/questionbank/)**. Sign in with your own account if requested. Choose **CAIO → Training Camp**, then **Part 1 · Theory** for D26, or **Part 2 · Practical** for D12, D19 or D23. Select **Mock Competition**. The official platform needs internet and handles its own timing and results.

Use **Show camp password** only for the separate camp access prompt. On a private Mac the local server reads the password on request from `~/Library/Application Support/CAIO/camp-password.txt`. Keep this file readable only by your user. Anyone with access to the running local guide can reveal it. The file is outside the repository, browser study records and exported backups. The revealed value hides after 30 seconds or when you change browser tabs. If you use **Copy password**, the clipboard keeps the copied text until replaced.

Inside **Python demonstration**, predict the output, run the example, explain the result and change one value. Example edits last until reload. The graded editor keeps its own files. Running an example restarts the Python kernel, so rerun any previously loaded cells before continuing a project.

Use **Choose day** to set a private start date, jump to today or open any day. D18 offers a 90-minute core and a compact 75-minute route covering D18.1 and D18.2. D25 supports 120–270 minutes and D27 supports 90–150 minutes in five-minute increments. Enter official session minutes within the selected day’s budget. The catch-up preview keeps the oldest unfinished required day together and defers enrichment first. Skipping a date never removes a problem. D25 groups outstanding corrections by skill and ranks the top three by marks lost.

Start a simulation explicitly. The deadline survives restarts. The Python server also limits running jobs to the remaining time if the browser closes. The same Chrome profile allows one active tab. Close it before reopening elsewhere. Use the same profile throughout. The app is for individual study and does not enforce exam rules across devices or browser profiles.

D12, D19 and D23 have a separate Python workspace under the local simulation directory. Choose the current assessment task in the shared project selector. Use Run all or Test. In timed mode, write submission.csv before time runs out. After submission or expiry, **Score frozen submission** evaluates the most recent successful run with a saved CSV in its original dataset mode. If the CSV fails validation, the submission stays frozen. The holdout result and the rubric marks are independent. D26 is the theory rehearsal. Choose **Retake simulation** for another timed attempt on the same questions. Each retake gets blank answers, a new deadline and a separate Python workspace. **Compare attempts** lists saved submissions, confirmed totals and any recorded F1 scores. There is no attempt cap. Local storage and backup size limits still apply. After submission or expiry, expand the reference for each question and record all criterion marks. Confirm each decision to send missed marks to Review or record full credit. Later edits to marks preserve the submitted work.

## Local Python labs

Use the existing **Start CAIO.command** launcher after setup. For a fresh Apple Silicon Mac with Homebrew Python 3.14.3, run these commands in the repository while online.

```sh
python3.14 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python -m pip check
.venv/bin/python -IB runner/setup.py D05
.venv/bin/python -IB runner/setup.py inspect
```

The D05 step downloads missing or damaged training files. A fresh download uses about 26.5 MB of [FashionMNIST](https://github.com/zalandoresearch/fashion-mnist) training data. It verifies the gzip checksums before expanding 47.1 MB locally. The loader verifies SHA-256 again at use. Official test labels stay out of the project. Quick mode uses the first 2,000 images, Full uses all 60,000, and Fallback uses 1,000 synthetic stripe images without a download. Compare scores only within a mode. D06 uses 240 generated mixed-type training rows and 40 unlabeled prediction rows with missing values and an unseen category. This seeded practice dataset works offline.

In **Offline readiness**, compare the browser save status with the last verified folder copy. Open **Backups and restore** to inspect revisions. Under **Offline lab setup**, use **Check local files** to see package versions, free space and verified caches. Prepare the current or next day while online. Only D05, D12 and D17 offer dataset downloads, each with confirmation. D05 and D17 share the same files. To prepare D12 Full from the terminal, run `.venv/bin/python -I runner/prepare_adult.py`. You can also pass the downloaded adult.zip as its argument. Preparation verifies the archive SHA-256 and stores the converted files in `~/Library/Application Support/CAIO/adult-v1`. The ZIP is about 620 KB and the installed files use about 5.34 MB.

D12 Full uses Becker and Kohavi’s [Adult dataset](https://archive.ics.uci.edu/dataset/2/adult) (1996, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)). The conversion keeps the original split, adds zero-based row IDs per split, normalizes column names, renames workclass to sector, represents missing values as blanks and encodes income above $50K as 1. The editor receives the features and development targets. The local scorer verifies and reads held-out labels separately. The repository and project ZIP omit the data. An exported Full project needs the same cache.

Open the Python workspace under a coding exercise. Under **Local setup**, choose **Check setup** to check installed versions, free space, FashionMNIST checksums and recoverable epochs for this problem and mode. This check needs the virtual environment. No Python runs just from opening a draft.

Only execute trusted personal code. The local server requires the matching origin and session token. Python requires the macOS sandbox and has write access to its project. There is no unsandboxed fallback. Each job defaults to CPU with two threads and serial joblib. Time limits are three minutes for quick and fallback, fifteen for full.

### Coding exercises

**Reading a Test result**

Choose **Test** to run the full program from scratch and check the selected task. **Run all** executes the program without checking it.

- **Python stopped before the checks** means execution failed. Select a traceback line to return to the editor.
- **Output needs attention** means execution reached the checker. Look for the field, row or coordinate, compare **Expected** with **Received** when shown, and try the suggested next step. Expand the details for the full output. For example, three scores instead of five means you should check the split count and keep each fold’s result.
- **Partial check** means a required probe is still missing. **Test out of date** means you need to test the edited project or current mode again. You can compare previous attempts in **Run history**.
- **Output checks passed** covers the listed checks. Review your approach and explanation in Solution before deciding your marks.

On **D13**, open the pandas cleanup lab (D13.7) or the held-out depot comparison (D13.9) in the integrated editor. Both use small inline tables and need no downloads. The old paper and its grades remain separate in **Previous Day 13 · Scientific round archive** if you have saved work. Old links open D13.6, the first new question.

All 40 coding exercises open in the local runner. The panel above the editor lists the dataset, split and variables expected by **Test**. The [lab catalogue](src/labs.json) is the complete list. Tests check selected output properties. Use the rubric to evaluate reasoning, experimental controls and alternative implementations.

D05.2 and D05.3 have separate projects. D05.2 uses 20 features and three output scores per row. In D05.3, flatten each 28 × 28 image to 784 features and produce ten scores. Save the chosen weights to `model.pt` in D05.3.

D12, D15, D16, D17, D19 and D23 each have a shared project. Open **Notebook** to see one starter cell per coding exercise. Follow the questions in order, or open a later one directly to see all cells. **Test** executes the complete draft and checks the current question. The per-question answers, attempts and marks remain separate. D03.3 displays the nine validation scores after Test. D16.4 reports the coordinate, tolerance and discrepancy on a failed gradient check.

| Offline practical | Development and evaluation |
| --- | --- |
| D12 Full · Adult | 32,561 development rows including 6,513 for validation. Predict 16,281 test rows. Exclude ID and fit preprocessing on training rows only. |
| D12 Quick · synthetic income | 160 development rows, 40 held out. The starter reserves 32 development rows for validation. |
| D17 CNN | Same FashionMNIST training cache and split recipe as D05.3. Synthetic stripes remain available. |
| D18.3 synthetic text | 32 training and 8 validation messages grouped by suffix. Use only text as the model input. |
| D19 synthetic text mock | 48 development messages, 16 held out by template. Classes are weather, music, transport and fruit. |
| D23 synthetic sensors | 240 development rows from sites 0–7 and 60 held-out rows from sites 8–9. |

Use D12 Quick, D19 and D23 for generated practice data. Select Full in the D12 editor for Adult. Work from train.csv. Keep test.csv for final prediction and follow sample_submission.csv for exact ID order. Use Run all or Test to write submission.csv. Test checks the header, row coverage, ordering and label set. After choosing the final model, **Score final submission** computes macro F1 on the saved CSV after confirmation. The score stays with that run, separate from validation metrics and rubric marks. This is local honor-system scoring. The synthetic formulas are known and scoring can be repeated. Do not use these results as real-world benchmarks.

### Scripts, notebooks and files

- **Notebook** shows main.py as cells separated by a line containing `# %%`. Use **+ Cell** to append a cell. Run an individual cell, or select lines in main.py and choose **Run cell**. Run all and Test start fresh from main.py. Notebook mode runs each cell in order, stopping at the first exception. Saved output is historical. Reopening the app restores source and output without recreating live variables.
- **+ File** adds a Python module such as features.py. Import it from main.py or a cell. The next execution syncs these modules. A change of modules, project or mode starts a fresh kernel. Stop interrupts the single active job. Restart kernel clears variables and starts fresh on the next run.
- **Download project** packages main.py, up to twelve helper modules, an unexecuted Jupyter notebook, pinned dependencies and a small launcher. Extract to a new directory. Use `python run.py` from that directory in a compatible environment after reviewing the source. Unlike the website, this standalone command runs with your ordinary account permissions. Generated CSV inputs are rebuilt by the launcher. FashionMNIST uses the local training cache. Checkpoints, datasets, run outputs and personal history stay out of the ZIP.

Drafts and history stay in IndexedDB. Local files including model.pt live under `~/Library/Application Support/CAIO/projects/<project>/<mode>`. Run all and Test replace main.py, regenerate CSV inputs and clear any previous submission.csv in export labs before executing. Download important outputs separately. Existing edited FashionMNIST drafts may still use the earlier loader. Replace the old pool assignment with `pool = fashion_pool()` to use the prepared training split.

### Experiments and recovery

Call `report("macro F1", mean, baseline, model="logistic")` to save a result. The last call in a successful run supplies the metric. Optional keywords include `direction="min"` for loss, `seed=17` and `split="validation"`. Defaults match the seeded starters. Report your actual protocol when changing it. Add an observation in **Run history**. **Compare experiments** appears after two reported runs and highlights changed fields. Restore draft saves the outgoing draft in history before loading the chosen version. It never executes the snapshot. Cell runs capture the current source and selected snippet. Use Run all for a reproducible record without prior kernel state.

For interrupted PyTorch training, explicitly save at the end of each epoch. After building the same model and optimizer on a fresh run, restore before entering the loop. For example, with a training function named train_epoch and a three-epoch target, use the following pattern.

```python
state = resume_checkpoint(model, opt)
for epoch in range(state["epoch"] + 1, 4):
    train_epoch(model, opt)
    save_checkpoint(epoch, model, opt)
```

The first call returns epoch zero if no checkpoint exists. The helper verifies SHA-256, falls back to the previous complete generation if the latest file is damaged, and restores model, optimizer and CPU PyTorch random state. Use matching code and data. For custom state, pass tensor or primitive keyword values to save_checkpoint and read them from `state["extra"]`. Keep the validation-selected model.pt separate. Arbitrary user scripts do not resume automatically.

## Optional local feedback

With the optional model `qwen2.5-coder:1.5b` already installed, run `OLLAMA_NO_CLOUD=1 ollama serve` on the Mac if Ollama is stopped. In Learn, submit a practice attempt and open **Optional local feedback** once solution comparison is available. Choose the reasoning or the code. The app sends a short task and rubric plus up to 2,200 characters of that submitted field to the [Ollama generation API](https://docs.ollama.com/api/generate) on 127.0.0.1 only. It never downloads a model. The 2,048-token context, 192-token reply cap and immediate unload limit memory use. Feedback requires normal macOS memory pressure and an idle runner. It is unavailable during timed work.

The model selects a rubric item and a line of submitted work. The guide supplies fixed self-check prompts, including checks for averaging and returns inside loops. A selected line can be irrelevant. Compare against the reference before deciding your marks. **Dismiss feedback** removes the suggestion without changing marks or the error log. The reply is temporary. Receiving feedback flags later attempts on the question as assisted. Self-assessment and code checks work without Ollama.

## Integration handoff

Run `npm test` with port 4173 free, Chrome installed and Python 3 available for starter syntax checks. It type-checks, builds, then uses an isolated Chrome profile and blocks external page requests across a browser and server restart. Use Node 20.19 or newer for the Markdown parser. Finder launch still needs a manual Mac check.

- Stream 1 owns src/contracts.ts. The same loopback server now serves the editor and Python API.
- Stream 2 supplies 300 exercises through src/course.ts. See [curriculum coverage and integration notes](CURRICULUM.md). Dates belong to private profiles. The first day, problem, attempt, grade, run and backup examples are typed fixtures. The backup checksum covers the UTF-8 bytes of `{}`.
- Stream 3 keeps main.py in v1/{projectId}/Editor, modules and mode in v1/{projectId}/Project, and snapshots with editor events in v1/{projectId}/Runs. Shared projects use the day ID. Other projects use the problem ID. Earlier per-question drafts are assembled into cells without deleting the original keys. Assessment submissions include the module source. Check failures have status failed. Infrastructure failures and cancellation emit runner-error. Neither awards marks.
- Stream 4 supplies the journal and ProgressStore. See [storage notes](STORAGE.md). Read returns undefined for absent keys. Write resolves on transaction completion and emits pending followed by saved or failed. Preserve v1/resume and v1/{problemId}/{Learn|Editor|Notes|Review} when migrating. Completed rubric scores and confirmed surrenders are keyed by attempt ID in Review. Revising a score updates that entry and its retry status.
- Practice unlocks hints while the Learn question is visible in the active tab. Only unlocks persist. Submit to open the rubric. Submission leaves both hint delays intact. Comparison opens after submission and the final delay, on an explicit surrender, or immediately when all structured numerical fields match. Passing a code test enables optional feedback while the full reference stays gated. After a confirmed assisted result, clear pending skill retries and select **Start independent retest**. This opens a separate blank answer and starter workspace. Original drafts, grades and runs remain saved. Reasoning still needs manual review. Provisional credit has no effect on access. Only the learner’s confirmed decision updates Review.

## Verification

Run `npm run audit:site` after lab setup. Keep the Mac awake with Chrome installed, the Python environment prepared and the Adult dataset cached. The command builds into `.audit-dist` and runs 57 suites using temporary learner profiles. The setup recovery and Python reference checks are included. The command prints the log directory and returns a failure status if any suite fails.

The full training run and cached dataset editor test below are separate checks.

For individual checks after setup, run `npm run build` first. Stop any running guide before using the default port for tests. These checks can then run offline.

```sh
node curriculum.test.mjs
node planner.test.mjs
node --require ./chrome-test-exit.cjs competition.test.mjs
.venv/bin/python -IB runner/setup_test.py
CAIO_LABS=1 npm test
CAIO_LABS=1 CAIO_CACHED_LAB=1 npm run test:editor
node backup-size.test.mjs
node runner/browser.test.mjs
node runner/projects.test.mjs
node runner/extended.test.mjs
node runner/test.mjs
FULL=1 node runner/test.mjs
node runner/adult.test.mjs
node runner/responsiveness.test.mjs
CAIO_LABS=1 node runner/reviewer.test.mjs
```

Expect 300 exercise routes and a Chrome restart pass including saved output when CAIO_LABS is set. The runner checks denied backup reads, shared cell state, plots, stop, restart and seven coding tasks using temporary projects. Expected negative cases include the deliberately broken eight-class head and reversed submission. A valid submission has 40 ordered rows. On the tested Mac the quick and full third-epoch validation accuracies were 0.760 and 0.863. D06 mean macro F1 was 0.357 for majority and 0.869 for logistic regression. Treat these as reference results, not thresholds.

The extra browser test requires the build from npm test and a free port 4173 or a different port set with `CAIO_TEST_PORT`. It checks the notebook after an offline browser and server restart, experiment comparisons, project restoration, ZIP download and assessment snapshots. The project test checks filename validation, helper refresh, ZIP contents, interrupted Adam training and recovery after damaging a checkpoint. Tests use temporary projects. The extended suite exercises all 33 additional validators with small fixtures, verifies holdout scoring and rejects reversed submissions. It checks the runner interface, leaving full model quality and method assessment to the course rubric.


### Stream 3 acceptance on the target Mac

Use a fresh virtual environment and both verified caches. Run the commands above one at a time. The Adult check expects 16,281 predictions, majority macro F1 of 0.433034, denied access to the label file and rejection of reversed rows. The browser checks cover setup, optional feedback with a simulated reply and assisted status. The integration test checks scoring after a timed submission. The reviewer unit test checks limits and refusal conditions without a model. Run `node runner/reviewer.live.mjs` separately only with normal memory pressure and the local model installed. It checks a correct proof, an incorrect mean and a premature Python return. Review each response against the printed expectation. The script measures elapsed time and sampled Ollama process memory, and skips remaining cases under memory pressure.

On an Apple M1 with 8 GiB and Python 3.14.3, D05.3 Quick used CPU, two threads, batch size 64 and zero data loader workers. During training, headless Chrome accepted edits in at most 19 ms per character, scrolled 300 pixels, saved the exact draft across reload and acknowledged Stop in 96 ms. Memory pressure stayed at level 2. System-wide swap was 11,226 MiB before training, 11,328 MiB during training and 11,384 MiB after Stop. These readings include other processes.

In a separate check after the lab suite, pressure was still at level 2 with 11,482 MiB of system-wide swap. The reviewer skipped generation before contacting Ollama. The simulated response and guard checks passed. A subsequent three-sample trial under normal pressure took 3.45–4.15 seconds per response and reached 1,136 MiB peak sampled Ollama RSS. The original model missed two errors. Feedback now asks a verification question and uses focused checks for error averages and loop exits. Treat it as a study prompt.
