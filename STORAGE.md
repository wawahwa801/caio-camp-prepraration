# Local notes and review

An automatic upload leaves a small pending receipt in the browser until its contents are verified. If a response is interrupted, the next comparison can recognize that exact upload and save later edits. A different folder version still requires review. If **Review folder changes** appears, keep your Chrome profile, export a private copy and compare the two versions of the affected records before choosing. Check the last verified revision after applying the preview. Never send the private export to GitHub.

When records diverge, **Apply preview and reload** stays disabled until you choose Browser or Folder for each conflict. Review the provisional change counts for both stores. A refresh, file import or revision switch clears all choices. Preserve both copies before deciding. Selecting Folder keeps that version of the conflicting record and selecting Browser replaces it in the next folder revision.

New practical submissions freeze the evidence note with the attempt. D12.5 also keeps the tested CSV. These fields can increase backup size. Older records remain readable without conversion.

In Learn, select a paragraph in the chapter, a worked step or part of the refresher, explanation, example or question and choose **Add to notes**. For mathematics, open **Formula and notation** and **Select formula source for Notes**. Open Notes to annotate the quote or jump back. The lesson is the default heading. If the text moves, the app tries the surrounding context and then a unique exact match. An unmatched quote remains in Notes.

Submit your draft in **Learn**. In **Solution**, compare the frozen response, code and attached working against the reference. Saving a draft score has no effect on the error log. Confirm full marks or explicitly send the attempt to the error log. In **Review**, use **Log an ungraded mistake** to record a problem without assigning marks. Add an explanation, edit the skill and use **Suggest cause and fix for empty fields** to get a starting point.

**Pending retries** lists unresolved entries across the course. Choose a default interval in Review and adjust an individual due date on its entry. Each of the 300 exercises has a numerical check of a component skill. Previous work stays hidden in the retry form until submission. Integer answers must match exactly. Decimal answers allow an absolute error of 0.0001. A miss schedules another check and a pass clears that reminder. **Error history** keeps both pending and passed entries. D25 groups pending entries by skill and ranks the top three by recoverable marks, breaking ties by frequency.

Lesson status is New, Practising or Independent. Independent requires full unaided credit and no outstanding correction for that lesson. Imported answers, ungraded mistakes and retry scores are excluded from full-credit counts. Checking a component skill leaves the original grade intact. Use the original rubric to assess a complete proof or program.

Timeline completion uses only Priority and Core questions. Camp priority is derived from the course on every load. Changing a requirement leaves the original grades, retry history and mock records intact. The three optional evidence records use `v1/evidence/D12.5`, `v1/evidence/D19.5` and `v1/evidence/D23.5`. They are included in private folder backups. Changing the written evidence clears its self-check.

Reading positions use `reading/1/Dxx` in browser local storage except for the replacement Day 13 lesson, which uses `reading/2/D13`. This keeps old paper bookmarks separate. They contain a section or exercise identifier, element index and vertical offset. They stay out of the private folder. Diagram predictions and D00 choices live in memory.

## Integration

- Keep the existing caio-preview database and draft keys. Each highlight or assessment occupies one v1/study/{problemId}/{uuid} record. A single IndexedDB write saves the entire entry including its retry history. The source field holds the versioned solution ID.
- Learn and Review use gradedEntry in src/study.ts. A completed rubric creates one entry per attempt. Revised marks update that entry without duplicating retries.
- Run npm test with Chrome installed and port 4173 free. study.test.mjs creates synthetic work in a disposable profile, checks all ten first variants, restarts Chrome and the server, resumes an interrupted retry, and verifies a miss and a later pass.

## Local folder and recovery

Use a single tab and one local server. All browser profiles using the same server share the same folder. This is a personal, single-user app. On the Mac, the local server uses `~/Library/Application Support/CAIO/backups`. Keep this folder, the sibling imports folder and exported JSON private. The files are plaintext and use account-level filesystem permissions.

The browser saves to IndexedDB first. Folder backup runs after 1.2 seconds of inactivity. Assessments, runs, study entries and simulation saves use a shorter 50 ms delay. The app retries outstanding folder changes every 15 seconds while open. Edits that arrive during a save stay queued until verified. Wait for **Verified** before quitting. The date identifies the last verified revision. An offline folder leaves browser saves available. **Backups and restore** offers a private JSON download even if folder access fails.

Each revision points to SHA-256 checked files for individual records. Unchanged records share files. The server checks the expected revision before writing, publishes the manifest last and reads it back. Only the last 25 revisions from the newest verified copy appear in the picker. **History budget** defaults to 256 MiB and accepts 32 MiB through 2 GiB. It counts the bytes of manifests and stored records, including shared images only once. A smaller budget schedules cleanup after the next verified folder write. Export valuable history before reducing the budget.

Cleanup checks the revision chain and record checksums, then removes the oldest manifests and unshared files until the folder fits. It always retains the three newest verified snapshots when available. Damaged or divergent history pauses pruning. Protected snapshots and orphaned files can keep a folder over budget. The private import archive is outside this budget.

The 32-million-character request limit excludes very large profiles. The private JSON picker accepts files up to 32 million bytes. Project files, datasets and model checkpoints require separate copies.

On launch, a fresh browser loads the latest valid records. If a revision is damaged, the server tries earlier copies. With no valid copy it refuses to write over the folder. The browser tracks the last synchronized state for each key. When both copies change or ancestry is uncertain, inspect **Backups and restore**, choose which values to use, then **Apply preview and reload**. Older revisions restore matching keys and retain additional records. **Before last restore** retrieves the previous browser values. A changed browser snapshot aborts the local swap. Export current work before clearing site data.

To move a browser profile, choose **Export private copy**. On the destination, open **Backups and restore** and choose **Preview private JSON**. The local service checks the record schema and SHA-256 digest before enabling the restore. Legacy schema 1 exports lack a checksum, so use only trusted files and inspect the preview. The browser records a rollback copy in the same transaction that applies the changes. The next export uses schema 2. No import or restore runs your code.

## Private notebook

After updating an existing checkout, run `npm ci` once to install the local Markdown and math renderers. Preview works offline. Use **New note** for a standalone page, or edit the heading and folder on an existing lesson. Folder names group notes without moving any local files.

Use **Preview** for Markdown and inline math such as `$x^2$`. For a displayed equation, put `$$` on separate lines above and below the expression. All 300 exercises start with an editable reference or key formula. Existing text, including a deliberately empty note, takes precedence. **Insert formula** appends the lesson reference again. **Add image** accepts PNG, JPEG and WebP up to 2 MiB each. The notebook keeps a local copy by content hash. Multiple uses share the same image. Removing an image reference leaves its stored copy in the profile. The editor reserves backup space by limiting new attachments when the profile nears 24 million characters.

**Export note** and **Export notebook** download Markdown with image data embedded, plus linked quotes, source IDs and annotations. The full export includes private responses even if a filter is active. Keep it private. External images and raw HTML are disabled in the app preview.

In Learn, choose **Note heading** after selecting a passage to link the highlight to a different lesson or standalone page. Annotations and the jump back to highlighted text remain available in the source lesson. Search Notes across lesson headings, annotations, quotes, imported notes and responses. To reattach a highlight, select its replacement text in Learn and choose the old quote under Highlight destination. Reattachment preserves the annotation.

## Private importer

Both the original and current 116-question rosters are recognized. Responses for D13.1–D13.5 keep their original keys and appear in **Previous Day 13 · Scientific round archive**. They do not populate D13.6–D13.10 or count toward the replacement lesson.

The separate importer accepts a private UTF-8 JSON file with five arrays of paragraph strings named questions, solutions, notes, errors and study. Keep the file outside the repository and close the app. First run `node private-import.mjs --preview /absolute/path/to/private-file.json`. Review candidate IDs, line counts and any uncertain paragraph boundaries. Fix duplicate, unknown or unpaired IDs before proceeding. Preview prints no answer text and creates no archive or revision.

Run `node private-import.mjs /absolute/path/to/private-file.json` to apply the import. The importer checks question and solution IDs, archives original paragraphs under imports and adds nonempty responses and notes by stable key. Re-import preserves edited values and reports conflicting IDs. Inspect ambiguous boundaries before import. This parser assumes each numbered question occupies one paragraph followed by response lines. Blank tabs create no entries. Original question and solution text stays outside the app. Imported responses appear in the private notebook and under **Imported response · ungraded** on the matching question. They never replace lesson drafts or execute code.

## Verification

Run `npm test`, or `CAIO_LABS=1 npm test` with the local Python environment prepared. Tests use disposable profiles and synthetic records. They cover duplicate imports, conflicting edits, interrupted and corrupt copies, stale writes, fresh-browser recovery, rollback, annotation reattachment, assessments, checked retries, space budgets, shared attachments, offline previews and notebook exports. The Stream 4 suite also checks 3,000 generated variants, daily answer examples, edits during an upload, a simulated quota failure, legacy JSON, checksum rejection and D25 ranking.


## Attempt history

The current simulation uses `v1/mock/{day}`. On a retake the app moves the last submission to `v1/mock/{day}/{deadline}` and creates the next attempt in one IndexedDB transaction. Each timed Python workspace is isolated by deadline. Restoring a browser backup restores saved source and scores. Copy any binary model artifacts separately. Scratchpad text is stored per problem under `v1/{id}/Scratch`. Attached images use the same content hashes as notebook images.

### Profile size and recovery boundaries

**Offline readiness** shows browser and folder status separately. At 28 million UTF-8 bytes for the private JSON or 28 million UTF-16 code units for a folder save, export a copy before adding large files. The picker accepts up to 32,000,000 bytes. The server accepts up to 32,000,000 UTF-16 code units in the whole request, including JSON framing. A character such as é uses two UTF-8 bytes and one UTF-16 unit. A folder save can therefore succeed even when the exported file is too large for the picker.

If a save exceeds the limit, keep this browser profile open. Export the current work for safekeeping and preserve the last verified folder separately. Archive long drafts outside the app before shortening them. Wait for another verified save. An oversized export preserves the raw records but cannot be imported through the picker. Lowering the history budget only affects older folder revisions. It cannot shrink the current profile.

The server deduplicates identical record values across revisions. A changed run history stores the whole history again, including repeated CSVs. The three protected copies can exceed the selected budget. Removing an image from a note leaves the stored attachment intact.

Before moving machines, stop the server and privately copy the complete backups directory with its manifests and blobs. Keep imports, projects, simulation workspaces and any generated files you need separately. For checkpoint recovery keep checkpoints.json together with its checkpoint files and the matching code and data. Copy model.pt separately. The browser restore brings back saved editor source, modules, recorded results and drafts. It cannot recreate live Python variables. Copy or prepare fashion-v1 and adult-v1 again before working offline.


## Study interface restore checks

The database version stays at 1. No rewrite is required. Existing drafts, private imports, attempt IDs, due dates and mock archives retain their keys. The following fields are optional.

| Record | Restore behavior |
| --- | --- |
| `v1/time/D01` through `v1/time/D27` | Legacy backup compatibility only. The planner ignores these records and creates no new logs. |
| `v1/budget/D18`, `v1/budget/D25`, `v1/budget/D27` | Decimal strings for the selected minutes. Missing values use the original schedule. |
| `v1/settings/finalOrder` | `theory` puts D26 before D25. `fixed` keeps D25 first. If absent, a saved start date or positive D25 or D26 official minutes keep the older order. Budgets, drafts and attempts retain their lesson IDs. |
| `v1/miniTheory/1/0`, `v1/miniTheory/1/1` | D24 papers A and B each store a deadline in milliseconds, three answer strings and a boolean submission flag. The original deadline survives restore. Expired and submitted answers are read-only. The version in the key ties drafts to their original prompts. |
| `v1/{id}/Assessment` | `outsideHelp` remembers the checkbox. Each new code attempt may contain `verifiedTest`. Older summaries alone cannot unlock comparison early. Only the highest unlocked stage persists across reloads. |
| `v1/study/{id}/{attemptId}` | `skillId` groups related repairs. Custom skill names take precedence. The response may include the matching project check. |
| `v1/study/{id}/{quoteId}` | A formula selection uses the existing highlight format with `block` set to `formula`. |

For a synthetic restore, begin with `{"v1/session/D18":"15","v1/D18.1/Learn":"sample"}`. Select the short route and save. The restored records should include `{"v1/session/D18":"15","v1/D18.1/Learn":"sample","v1/budget/D18":"75"}`. Verify that 60 minutes remain for personal practice and the draft still reads “sample”. Regrading should change only the grade and reminder on the same journal entry while retaining explanations and retry history.

## Independent retests

Existing assessment records remain valid. A fresh retest stores a round boundary and a separate answer, scratchpad, Python source, project and run history inside the problem’s Assessment record. The optional `retest.working` string holds text and image references. Older retests without this field open with an empty pad. Submission copies the working into the attempt, so later edits leave that copy intact. The boundary is the number of submissions before the fresh attempt. Only later submissions affect assistance for this round. Backup validation checks that boundary and applies the existing project and run checks to the nested workspace. Original editor files and graded review entries stay separate. Confirming a decision and returning to the original workspace ends the temporary workspace. Export any retest project you wish to keep before leaving it.

A code retest has a persistent workspace identifier. The kernel runs under `~/Library/Application Support/CAIO/retests/<identifier>/work/projects/` with separate files and checkpoints. A prior saved retest without an identifier uses a stable problem and round directory. Browser backup restores the retest's draft and recorded history. Export important generated artifacts separately before leaving a retest.

New optional papers record their edition with the attempt. The number selects the data generation and holdout scoring rules. Older records without this field keep the previous rules. Independently authored alternate written sets also retain their matching solutions for post-submission review.

Use the duplicate cleanup preview in Backups and restore to inspect potential savings. Export a private copy before applying. The preview preserves the first ten regular runs, unique runs, observations, CSV exports, events, checkpoints and separate mock records.

## December practice release

The existing IndexedDB database, origin and folder format remain in use. No migration or rewrite of old grades is required. Each optional blind set is a separate version 1 JSON record at `v1/mix/{uuid}`. It stores an ordinal, mode, completion flag and three tasks with IDs, repeat/help declarations, written reasoning, response and optional self-check/category. Each text field is limited to 30,000 characters. Scratch output is transient. The folder validator and the browser use the same structural checks. Review entries may now include a user-corrected error category. There is no elapsed-time field.

To verify an update, wait for a verified folder revision, open the restore preview, check the expected number of records and cancel before making changes. A practice draft should still be available after reloading. If a merge conflict appears, inspect both versions before choosing. Older builds may reject newer practice records. Before rolling back, preserve the entire CAIO data directory and Chrome profile, then use a separate checkout and disposable profile with a matching pre-update backup. Never overwrite a newer revision to make an old build accept it. Keep the current release available to recover the new drafts.


## Temporary study tools and inspection

The guided example, glossary query and model inputs use component state. No new browser storage or backup fields are required. Suggestions read existing grades and pending corrections.

Inspection uses a separate sandboxed worker and a fresh temporary project underneath the guide data directory. The worker receives the current source and helper modules, with the normal dataset preparation. It does not reuse a live notebook or copy saved checkpoints. The runtime stops the worker and removes its temporary directory on completion, cancellation or a caught failure. A forced system shutdown may leave temporary files. Inspection results stay out of saved run history, backups and grading.

The trace stops at 80 observations or 100,000 main.py trace events. It samples 10 locals per step, 45 final variables, 60 leaf module calls and 300 metric reports. DataFrame profiles cover at most 12 columns each. The sortable view shows the first 60 rows of up to four frames, with long values shortened. Oversized previews may be omitted. CSV inspection reads submissions up to 512,000 bytes.
