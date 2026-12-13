# CAIO study guide

Integrated study preview • contract v1 • D05 and D06

On macOS install Node.js with npm and Google Chrome. Double-click **Start CAIO.command** in Finder. First launch needs internet for npm packages. Keep the terminal open and press Ctrl+C there to stop. Subsequent launches rebuild from local files. For a manual start run `npm ci`, `npm run build`, then `npm start` and visit http://127.0.0.1:4173/. Keep the same Chrome profile and origin.

The preview starts on D05. A direct link such as `#/day/06/experiment/D06.3` takes precedence over the saved block. On startup, an unfinished problem stays open. If the saved problem has full unaided credit and no pending retry, the first remaining required problem opens. Use Problems (⌘ K) to find any exercise by topic, ID, subject, difficulty, priority or status. Each edit saves to IndexedDB in this browser. Wait for Saved locally before quitting. Use one tab. Clearing site data deletes drafts. No backups or private import yet. Copy valuable work elsewhere. Drafts never imply completion.

## Local Python labs

Use the existing **Start CAIO.command** launcher after setup. For a fresh Apple Silicon Mac with Homebrew Python 3.14.3, run these commands in the repository while online.

```sh
python3.14 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python -I runner/prepare.py
```

The last step downloads about 26.5 MB of [FashionMNIST](https://github.com/zalandoresearch/fashion-mnist) training data. It verifies the gzip checksums before expanding 47.1 MB locally. The loader verifies SHA-256 again at use. Official test labels stay out of the project. Quick mode uses the first 2,000 images, Full uses all 60,000, and Fallback uses 1,000 synthetic stripe images without a download. Compare scores only within a mode. D06 uses 240 generated mixed-type training rows and 40 unlabeled prediction rows with missing values and an unseen category. This seeded practice dataset works offline.

Open a coding exercise and choose **Editor**. Run all and Test start clean processes. Select lines for Run cell to share variables with the current process. Stop interrupts the single active job. Restart kernel clears variables and starts fresh on the next run. Only execute trusted personal code. The local server requires the matching origin and session token. Python requires the macOS sandbox and has write access to its project. There is no unsandboxed fallback. Each job defaults to CPU with two threads and serial joblib. Time limits are three minutes for quick and fallback, fifteen for full.

Drafts and history stay in IndexedDB. Local files including model.pt live under `~/Library/Application Support/CAIO/projects/<problem>/<mode>`. Run all and Test replace main.py, regenerate D06 inputs and clear the previous D06.4 submission before executing. Download important outputs separately. Existing edited FashionMNIST drafts may still use the earlier loader. Replace the old pool assignment with `pool = fashion_pool()` to use the prepared training split.

## Integration handoff

Run `npm test` with port 4173 free and Chrome installed. It type-checks, builds, then uses an isolated Chrome profile and blocks external page requests across a browser and server restart. Tested with Node 18.20.8 and npm 10.8.2. Finder launch still needs a manual Mac check.

- Stream 1 owns src/contracts.ts. The same loopback server now serves the editor and Python API.
- Stream 2 supplies ten lessons through src/course.ts. See [curriculum coverage and integration notes](CURRICULUM.md). Dates belong to private profiles. The first day, problem, attempt, grade, run and backup examples are typed fixtures. The backup checksum covers the UTF-8 bytes of `{}`.
- Stream 3 saves history under v1/{problemId}/Runs. Use `report("macro F1", mean, baseline, model="logistic")` in Python for a higher-is-better result event with the starter seed 42 and split. Check failures have status failed. Infrastructure failures and cancellation emit runner-error. Neither awards marks.
- Stream 4 supplies the journal and ProgressStore. See [storage notes](STORAGE.md). Read returns undefined for absent keys. Write resolves on transaction completion and emits pending followed by saved or failed. Preserve v1/resume and v1/{problemId}/{Learn|Editor|Notes|Review} when migrating. Completed rubric scores and confirmed surrenders are keyed by attempt ID in Review. Revising a score updates that entry and its retry status.
- Practice unlocks hints while the Learn question is visible in the active tab. Only unlocks persist. Submit to open the rubric. A full self-score, a confirmed surrender or a submitted response after the final delay unlocks the reference solution. Surrender creates a retry.

## Verification

After setup, disconnect from the network and run the following commands.

```sh
node curriculum.test.mjs
CAIO_LABS=1 npm test
node runner/test.mjs
FULL=1 node runner/test.mjs
```

Expect ten lessons and a Chrome restart pass including saved output. The runner checks denied backup reads, shared cell state, plots, stop, restart and seven coding tasks using temporary projects. Expected negative cases include the deliberately broken eight-class head and reversed submission. A valid submission has 40 ordered rows. On the tested Mac the quick and full third-epoch validation accuracies were 0.760 and 0.863. D06 mean macro F1 was 0.357 for majority and 0.869 for logistic regression. Treat these as reference results, not thresholds.

This first pass uses selected lines as cells and one editable script per problem. Checks cover specific outputs and variable names shown in Editor. Full rubric grading, multi-file editing, whole-project downloads, automatic checkpoint recovery, experiment comparison and backups remain open.
