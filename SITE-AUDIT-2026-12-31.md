# CAIO study guide audit · December 31, 2026

> **Follow-up** · All 56 suites passed on build `e235f833eddcd5c9`. See the [fixes and verification results](RELEASE-CHECKS.md). The findings and release recommendation below apply to the earlier build.

**Hold the release.** The production build passed. The unmodified `npm run audit:site` exited 1 with **52 of 54 suites passing**. A separate documented Python baseline also failed. The three test failures were reproducible or traceable to test assumptions. Separate learner workflows exposed problems with saved working, model validation, legacy imports and retest aids.

I reviewed the working tree on `main` at `6fc0a7f`, build `d2d581c67bef5b8a`. The snapshot included 86 modified and 13 untracked files. Tests used disposable browser profiles, project directories and backup folders. I left the application, tests, existing documents, installed build and learner records unchanged.

## Learner-facing findings

### 1. High · An independent retest reuses the original scratchpad and omits new working

On D05.2, I entered a distinctive line in Math scratchpad, completed an assisted attempt and chose **Start independent retest**. The first attempt's working was still visible. I replaced it, edited the retest program and submitted. The saved first attempt kept its original working. The second submission was marked unaided and had no working field. The new text replaced the regular scratch draft. This can expose the previous method and leave a submitted derivation out of Review. The test stopped before awarding retest marks.

[`Scratch.tsx`](src/Scratch.tsx) lines 6–8 always use the problem's ordinary draft key. [`main.tsx`](src/main.tsx) lines 163, 214–221, 296, 779 and 1143 show the mismatch between the visible pad and the submitted work. The retest starts with its own answer and source, but the assessment sets working to undefined.

**Fix and verify** — Give each retest its own blank scratch field, include it in the frozen attempt and validate it on restore. Test typed working and an attached drawing on both layouts, through reload, review and return to the original workspace. Until then, put retest reasoning directly in the answer field.

### 2. High · A stale model satisfies D19.3 on a different program

In a clean Quick project, a program containing only `scores=[0.60,0.66]` failed. A second program saved a fitted dummy classifier to `model.joblib` and supplied two scores. Rerunning the original scores-only program now passed with “Validation records and checkpoint file present.” The file modification time was unchanged. The same program therefore gets different evidence depending on workspace history.

[`extended.py`](runner/extended.py) lines 267–273 check file presence and size. [`kernel.py`](runner/kernel.py) lines 64–67, 100–101 and 150–154 enforce freshness for other model or CSV tasks. [`mockEvidence.ts`](src/mockEvidence.ts) lines 25–33 and [`Simulation.tsx`](src/Simulation.tsx) lines 42–51 consume the test result. A pass can satisfy the automated lab requirement. Marks still require a learner decision.

**Fix and verify** — Require a checkpoint produced by this test run, while preserving earlier work. Run the same no-save program before and after a good run in [`extended.test.mjs`](runner/extended.test.mjs). Both should fail. A fresh save should pass. Keep model quality and reproducibility as distinct review questions. Until fixed, confirm the final program saves the selected estimator from a clean project.

### 3. Medium · The original paper cannot be imported as a complete set

I ran the private importer in preview mode on two synthetic sets of 116 paired question and solution headings. The current roster matched all 116. Substituting D13.1–5 for D13.6–10 yielded five unknown IDs and blocked the entire import, including unrelated days. Existing archived D13 records can still be restored. This affects the separate paragraph importer described in [STORAGE.md](STORAGE.md) lines 53–57.

[`private-import.mjs`](private-import.mjs) lines 32–57 build the original ID list from the current lessons. [`ScientificArchive.tsx`](src/ScientificArchive.tsx) already recognizes old private response keys.

**Fix and verify** — Accept the five retired scheduled IDs as archive-only destinations, preserving their original keys. Test complete old and current rosters, repeated imports, conflicting edits, unpaired IDs and unknown IDs. Do not renumber old answers into the replacement lesson.

### 4. Medium · Formula search exposes Python help during an independent retest

During the same D05.2 retest, I opened Problems, searched for `D05.2` and selected its formula result. Notes opened the expanded reference with six visible Python examples. [README.md](README.md) line 13 says these aids stay hidden during independent retests.

[`Search.tsx`](src/Search.tsx) lines 92–93 and 155 filter direct Python results by retest state but still link formulas to Notes. [`Notebook.tsx`](src/Notebook.tsx) line 173 renders the reference without that state. Apply the same rule to the question, search and notebook views. Test both keyboard and pointer navigation. Preserve access to personal notes and restore ordinary examples when the retest ends.

## Verification failures

| Check | Failure in the original tree | Isolated diagnostic result |
| --- | --- | --- |
| [reasoning.test.mjs](reasoning.test.mjs) lines 26–31 | D13-1 expects “Parity of the lit count” from the retired question. The [current question](src/curriculum/reasoning.json) at lines 184–196 asks which dispatches remain after records with missing distances are dropped. The suite stops before later cards and transfer cases. | A temporary copy expecting “Dispatches with recorded distances” passed all 39 predictions and the transfer checks. Key expectations by section ID to avoid order dependence. |
| [runner/test.mjs](runner/test.mjs) lines 18–20, 41, 58–66 and 87 onward | Quick and Full stop at D05.2. Slicing the solution from `class Net` sends a Markdown fence to Python on line 22. Other examples rely on paragraph positions and the old D05.5 loop fragment. | A temporary Full run extracted Python blocks in order and used the complete D05.5 sweep. All seven D05/D06 task paths completed, including checkpoint recovery and negative cases. Reuse the [solution parser](src/solutionSteps.ts) and assert that assembled programs compile. |
| [runner/reference_checks.py](runner/reference_checks.py) line 218 | The independent baseline documented in [CURRICULUM.md](CURRICULUM.md) line 136 passes NumPy booleans to D25.3. [extended.py](runner/extended.py) lines 324–332 require literal Python `True`. The script aborts before subsequent baselines. | Converting the comparison with `bool(np.isclose(a,b))` in memory let the script finish. Keep the validator strict. Include this baseline in the release command or list it as a separate required check. |

Temporary diagnostic runs do not change the official result. After repairs, rerun the original commands from the repository root with the prepared environment and Chrome available.

```sh
npm run audit:site
.venv/bin/python -B runner/reference_checks.py
.venv/bin/python -IB runner/setup_test.py
CAIO_LABS=1 CAIO_CACHED_LAB=1 npm run test:editor
FULL=1 node runner/test.mjs
```

## Documentation and release maintenance

| Location | What to reconcile |
| --- | --- |
| [FIRST-READ-REVIEW.md](FIRST-READ-REVIEW.md) lines 21–27 and 58 | The current checklist scored 578/580, or 9.97/10. Both D13 sections scored 9/10. The longest spans between signposts were 157 and 149 words against the stated 140-word limit. The report says 58/58 for signposting and 10/10 for D13. Shorten or split those spans and refresh the figures. |
| [STAGE-2.md](STAGE-2.md) lines 24–29 and [TIMELINE-REVIEW.md](TIMELINE-REVIEW.md) lines 66–70 | Separate historical results from the current roster. Four active papers contain 21 questions. Five former D13 questions are archived, and their replacements have new IDs. The current inventory has 12 Python demonstrations. |
| [README.md](README.md) lines 56 and 249 and [STAGE-3.md](STAGE-3.md) line 50 | The syllabus now has 156 topic-specific responses and 282 distinct destinations. The extended suite checks 33 labs. The December 27 note records 146 responses, the stage guide says 273 destinations and the verification instructions say 31 additional validators. Date old counts or generate the current ones. |
| [STORAGE.md](STORAGE.md) lines 19 and 61 | D13 uses `reading/2/D13` while other days use `reading/1/`. The retry suite generates 3,000 cases. The document says 1,500. |
| [stream4.test.mjs](stream4.test.mjs) lines 83–96 | The separate hand-keyed sample claims 27-day coverage but includes D14 twice and omits D13. The generated loop does cover D13. I separately recomputed all 80 current D13 retry values and found no mismatch. Add a D13 sample and assert the set of days. |

**Packaging risk** — Eleven files under `src/` were untracked at audit time. Tracked files import seven of them directly, including the archive, worked solution, timeline divider and reference components. A patch made only from tracked changes would omit required modules and assets. Verify a fresh checkout of the intended release before distributing it. The current working tree builds.

**Lower priority** — Vite flagged the main and exercise chunks at 544.15 and 522.76 kB minified. All 27 fresh files matched their counterparts in `dist`. The installed assets directory also retained 195 older files. [build-guide.mjs](build-guide.mjs) copies assets before replacing the entry page. Preserve that interruption protection if adding cleanup after a successful restart. An extra unused-code check found one unused local, `max` at [StudyTools.tsx](src/StudyTools.tsx) line 137.

## Coverage and limits

| Release area | Passed |
| --- | ---: |
| Curriculum and answer checks | 8/8 |
| Lesson interactions | 8/9 |
| Navigation and access | 9/9 |
| Practice and assessment | 12/12 |
| Persistence and integration | 8/8 |
| Python labs | 7/8 |
| **Total** | **52/54** |

- **Repository** — Inventoried 264 files before this report, including 19 Markdown documents. Checked 86 relative Markdown file links, table column consistency, local source imports, JSON parsing, Python syntax and `git diff --check`. No broken local file links or table-width mismatches surfaced. The chapter, coverage and key comparisons passed.
- **Course** — All 300 offline exercise routes rendered. Counts matched 49 Priority, 65 Core and 186 Enrichment exercises, 147 numerical forms, 40 labs and 456 distinct required rubric criteria. Required work uses 4,960 of 5,610 planned minutes. Ten days have no spare minutes at the default budget. The local syllabus lists 290 covered and 56 deferred topics. All 121 covered level-A topics have a required exercise link.
- **Browser** — In a separate Chrome pass, I expanded teaching, extensions and question references on all 27 days at 320, 390 and 1,280 CSS pixels. Across 81 page checks, all 900 formula instances rendered. I saw no page-level horizontal overflow, duplicate element IDs, page exceptions, failed HTTP responses or external requests. This does not establish visual quality inside every scrollable control.
- **Storage and labs** — Four simulation expiry and retake paths, archived regrading, interrupted backup acknowledgement, conflict previews, rollback, offline restart, editor recovery, ZIP exports and both prepared dataset checks passed. The cached FashionMNIST editor rerun and disposable setup failure tests also passed.
- **Environment** — Node 26.10.0 from Homebrew, Chrome 159.0.8154.113 and Python 3.14.3. The shell default was Node 18.20.8, below the documented minimum. `npm ls --depth=0` and `pip check` passed. The npm registry audit reported zero advisories for this dependency tree. Python dependency compatibility was checked without a Python advisory scan.

This was a local repository and behavior audit. I did not inspect private learner data, refresh external documents or reading links, independently rederive every answer, test live AI quality, run a full-duration rehearsal, reboot offline, or conduct native-device, screen-reader or learner trials. Automated structure and workflow checks cannot establish independent mastery.
