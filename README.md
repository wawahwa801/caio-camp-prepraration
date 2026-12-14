# CAIO study guide

27 days · 150 exercises · 38 Python labs · contract v1

The timeline covers five phases. Expand **Extra practice** for optional problems outside the planned day. D12, D13, D19, D23 and D26 offer untimed practice and an explicit timed simulation. On D13, choose the official paper or the local practice set. [Coverage, credits and integration notes](CURRICULUM.md) describe what is available.

On macOS install Node.js with npm and Google Chrome. Double-click **Start CAIO.command** in Finder. First launch needs internet for npm packages. Keep the terminal open and press Ctrl+C there to stop. Subsequent launches rebuild from local files. For a manual start run `npm ci`, `npm run build`, then `npm start` and visit http://127.0.0.1:4173/. Keep the same Chrome profile and origin.

The preview starts on D05. A direct link such as `#/day/06/experiment/D06.3` takes precedence over the saved block. On startup, an unfinished problem stays open. If the saved problem has full unaided credit and no pending retry, the next required problem opens, wrapping to earlier unfinished work. Use Problems (⌘ K) to find any exercise by topic, ID, subject, difficulty, priority or status. Each edit saves to IndexedDB in this browser. Use one tab. Saved locally confirms the browser write. Wait for Verified in Local backup before quitting to ensure the folder copy is current. See [local backup and private import](STORAGE.md). Drafts never imply completion.

## Calendar and simulations

Use **Choose day** to set a private start date, jump to today or open any day. Enter official session minutes within the selected day’s budget. The catch-up preview keeps the oldest unfinished required day together and defers enrichment first. Skipping a date never removes a problem. D25 groups outstanding corrections by skill and ranks the top three by marks lost.

Start a simulation explicitly. The deadline survives restarts. The same Chrome profile allows one active tab. Close it before reopening elsewhere. Use the same profile throughout. The app is for individual study and does not enforce exam rules across devices or browser profiles.

D12, D19 and D23 have a separate Python workspace under the local simulation directory. Choose the current assessment task in the shared project selector. Use Run all or Test. Holdout scoring is available in ordinary practice. D13 uses the local scientific set, with official paper results recorded separately. D26 is the theory rehearsal. Each day allows one timed submission per profile. After submission or expiry, expand the reference for each question and record all criterion marks. Missed marks link to Review. Later edits to marks preserve the submitted work.

## Local Python labs

Use the existing **Start CAIO.command** launcher after setup. For a fresh Apple Silicon Mac with Homebrew Python 3.14.3, run these commands in the repository while online.

```sh
python3.14 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python -I runner/prepare.py
```

The last step downloads about 26.5 MB of [FashionMNIST](https://github.com/zalandoresearch/fashion-mnist) training data. It verifies the gzip checksums before expanding 47.1 MB locally. The loader verifies SHA-256 again at use. Official test labels stay out of the project. Quick mode uses the first 2,000 images, Full uses all 60,000, and Fallback uses 1,000 synthetic stripe images without a download. Compare scores only within a mode. D06 uses 240 generated mixed-type training rows and 40 unlabeled prediction rows with missing values and an unseen category. This seeded practice dataset works offline.

Open a coding exercise and choose **Editor**. Under **Local setup**, choose **Check setup** to check installed versions, free space, FashionMNIST checksums and recoverable epochs for this problem and mode. This check needs the virtual environment. No Python runs just from opening a draft.

Only execute trusted personal code. The local server requires the matching origin and session token. Python requires the macOS sandbox and has write access to its project. There is no unsandboxed fallback. Each job defaults to CPU with two threads and serial joblib. Time limits are three minutes for quick and fallback, fifteen for full.

### Coding exercises

All 38 coding exercises open in the local runner. The panel above the editor lists the dataset, split and variables expected by **Test**. The [lab catalogue](src/labs.json) is the complete list. Tests check selected output properties. Use the rubric to evaluate reasoning, experimental controls and alternative implementations.

D12, D15, D16, D17, D19 and D23 each have a shared project. Open **Notebook** to see one starter cell per coding exercise. Follow the questions in order, or open a later one directly to see all cells. **Test** executes the complete draft and checks the current question. The per-question answers, attempts and marks remain separate. D03.3 displays the nine validation scores after Test. D16.4 reports the coordinate, tolerance and discrepancy on a failed gradient check.

| Offline practical | Development and evaluation |
| --- | --- |
| D12 synthetic income | 160 development rows, 40 held out. The starter reserves 32 development rows for validation. |
| D17 CNN | Same FashionMNIST training cache and split recipe as D05.3. Synthetic stripes remain available. |
| D18.3 synthetic text | 32 training and 8 validation messages grouped by suffix. Use only text as the model input. |
| D19 synthetic text mock | 48 development messages, 16 held out by template. Classes are weather, music, transport and fruit. |
| D23 synthetic sensors | 240 development rows from sites 0–7 and 60 held-out rows from sites 8–9. |

D12, D19 and D23 use the synthetic practice alternatives. Work from train.csv. Keep test.csv for final prediction and follow sample_submission.csv for exact ID order. Use Run all or Test to write submission.csv. Test checks the header, row coverage, ordering and label set. After choosing the final model, **Score final submission** computes macro F1 on the saved CSV after confirmation. The synthetic score stays with that run, separate from validation metrics and rubric marks. This is local honor-system scoring. The synthetic formulas are known and scoring can be repeated. Do not use these results as real-world benchmarks.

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

## Integration handoff

Run `npm test` with port 4173 free, Chrome installed and Python 3 available for starter syntax checks. It type-checks, builds, then uses an isolated Chrome profile and blocks external page requests across a browser and server restart. Tested with Node 18.20.8 and npm 10.8.2. Finder launch still needs a manual Mac check.

- Stream 1 owns src/contracts.ts. The same loopback server now serves the editor and Python API.
- Stream 2 supplies 150 lessons through src/course.ts. See [curriculum coverage and integration notes](CURRICULUM.md). Dates belong to private profiles. The first day, problem, attempt, grade, run and backup examples are typed fixtures. The backup checksum covers the UTF-8 bytes of `{}`.
- Stream 3 keeps main.py in v1/{projectId}/Editor, modules and mode in v1/{projectId}/Project, and snapshots with editor events in v1/{projectId}/Runs. Shared projects use the day ID. Other projects use the problem ID. Earlier per-question drafts are assembled into cells without deleting the original keys. Assessment submissions include the module source. Check failures have status failed. Infrastructure failures and cancellation emit runner-error. Neither awards marks.
- Stream 4 supplies the journal and ProgressStore. See [storage notes](STORAGE.md). Read returns undefined for absent keys. Write resolves on transaction completion and emits pending followed by saved or failed. Preserve v1/resume and v1/{problemId}/{Learn|Editor|Notes|Review} when migrating. Completed rubric scores and confirmed surrenders are keyed by attempt ID in Review. Revising a score updates that entry and its retry status.
- Practice unlocks hints while the Learn question is visible in the active tab. Only unlocks persist. Submit to open the rubric. A full self-score, a confirmed surrender or a submitted response after the final delay unlocks the reference solution. Surrender creates a retry.

## Verification

After setup, disconnect from the network and run the following commands.

```sh
node curriculum.test.mjs
CAIO_LABS=1 npm test
node runner/browser.test.mjs
node runner/projects.test.mjs
node runner/extended.test.mjs
node runner/test.mjs
FULL=1 node runner/test.mjs
```

Expect 150 lesson routes and a Chrome restart pass including saved output when CAIO_LABS is set. The runner checks denied backup reads, shared cell state, plots, stop, restart and seven coding tasks using temporary projects. Expected negative cases include the deliberately broken eight-class head and reversed submission. A valid submission has 40 ordered rows. On the tested Mac the quick and full third-epoch validation accuracies were 0.760 and 0.863. D06 mean macro F1 was 0.357 for majority and 0.869 for logistic regression. Treat these as reference results, not thresholds.

The extra browser test requires the build from npm test and a free port 4173. It checks the notebook after an offline browser and server restart, experiment comparisons, project restoration, ZIP download and assessment snapshots. The project test checks filename validation, helper refresh, ZIP contents, interrupted Adam training and recovery after damaging a checkpoint. Tests use temporary projects. The extended suite exercises all 31 additional validators with small fixtures, verifies holdout scoring and rejects reversed submissions. It checks the runner interface, leaving full model quality and method assessment to the course rubric.
