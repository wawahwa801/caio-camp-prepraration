# Local notes and review

In Learn, select part of the refresher, explanation or example and choose **Add to notes**. Open Notes to annotate the quote or jump back. The lesson is the default heading. If the text moves, the app tries the surrounding context and then a unique exact match. An unmatched quote remains in Notes.

In Review, write a correction and open **Record a self-assessment**. Each criterion starts at zero. Save to capture the current answer, editor text, rubric credit and use of help together. Missing marks create an error with an editable cause, skill, fix and retry interval. **Pending retries** lists the entire course. D05 and D06 have checked skill retries. Other lessons use manual corrections. The previous response is hidden in the retry form. A miss schedules another check. A pass clears that reminder. Neither action changes the original grade or grants mastery.

## Integration

- Keep the existing caio-preview database and draft keys. Each highlight or assessment occupies one v1/study/{problemId}/{uuid} record. A single IndexedDB write saves the entire entry including its retry history. The source field holds the versioned solution ID.
- Learn and Review use gradedEntry in src/study.ts. A completed rubric creates one entry per attempt. Revised marks update that entry without duplicating retries.
- Run npm test with Chrome installed and port 4173 free. study.test.mjs creates synthetic work in a disposable profile, checks all ten first variants, restarts Chrome and the server, resumes an interrupted retry, and verifies a miss and a later pass. Run node curriculum.test.mjs separately.

## Local folder and recovery

Use a single tab and one local server. All browser profiles using the same server share the same folder. This is a personal, single-user app. On the Mac, the local server uses `~/Library/Application Support/CAIO/backups`. Keep this folder, the sibling imports folder and exported JSON private. The files are plaintext and use account-level filesystem permissions.

The browser saves to IndexedDB first. Local backup runs after 1.2 seconds of inactivity and retries outstanding changes every 15 seconds while open. Wait for **Verified** before quitting. The date identifies the last verified revision. An offline folder leaves browser saves available. **Backups and restore** offers a private JSON download even if folder access fails.

Each revision points to SHA-256 checked files for individual records. Unchanged records share files. The server checks the expected revision before writing, publishes the manifest last and reads it back. Only the last 25 revisions from the newest verified copy appear in the picker. **History budget** defaults to 256 MiB and accepts 32 MiB through 2 GiB. It counts the bytes of manifests and stored records, including shared images only once. A smaller budget schedules cleanup after the next verified folder write. Export valuable history before reducing the budget.

Cleanup checks the revision chain and record checksums, then removes the oldest manifests and unshared files until the folder fits. It always retains the three newest verified snapshots when available. Damaged or divergent history pauses pruning. Protected snapshots and orphaned files can keep a folder over budget. The private import archive is outside this budget.

The 32-million-character request limit excludes very large profiles. Project files, datasets and model checkpoints require separate copies.

On launch, a fresh browser loads the latest valid records. If a revision is damaged, the server tries earlier copies. With no valid copy it refuses to write over the folder. The browser tracks the last synchronized state for each key. When both copies change or ancestry is uncertain, inspect **Backups and restore**, choose which values to use, then **Apply preview and reload**. Older revisions restore matching keys and retain additional records. **Before last restore** retrieves the previous browser values. A changed browser snapshot aborts the local swap. Export current work before clearing site data.

## Private notebook

After updating an existing checkout, run `npm ci` once to install the local Markdown and math renderers. Preview works offline. Use **New note** for a standalone page, or edit the heading and folder on an existing lesson. Folder names group notes without moving any local files.

Use **Preview** for Markdown and inline math such as `$x^2$`. For a displayed equation, put `$$` on separate lines above and below the expression. **Insert formula** appends an editable example for each of the ten D05 and D06 lessons. **Add image** accepts PNG, JPEG and WebP up to 2 MiB each. The notebook keeps a local copy by content hash. Multiple uses share the same image. Removing an image reference leaves its stored copy in the profile. The editor reserves backup space by limiting new attachments when the profile nears 24 million characters.

**Export note** and **Export notebook** download Markdown with image data embedded, plus linked quotes, source IDs and annotations. The full export includes private responses even if a filter is active. Keep it private. External images and raw HTML are disabled in the app preview.

In Learn, choose **Note heading** after selecting a passage to link the highlight to a different lesson or standalone page. Annotations and the jump back to highlighted text remain available in the source lesson. Search Notes across lesson headings, annotations, quotes, imported notes and responses. To reattach a highlight, select its replacement text in Learn and choose the old quote under Highlight destination. Reattachment preserves the annotation.

The separate importer accepts a private UTF-8 JSON file with five arrays of paragraph strings named questions, solutions, notes, errors and study. Run `node private-import.mjs /absolute/path/to/private-file.json` while the app is closed. The importer checks question and solution IDs, archives original paragraphs under imports and adds nonempty responses and notes by stable key. Re-import preserves edited values and reports conflicting IDs. Inspect ambiguous boundaries before import. This parser assumes each numbered question occupies one paragraph followed by response lines. Blank tabs create no entries. Original question and solution text stays outside the app. Responses are ungraded private notebook entries and never replace lesson drafts or execute code.

## Verification

Run `npm test` and `node curriculum.test.mjs`. Tests use disposable profiles and synthetic records. They cover duplicate imports, conflicting edits, interrupted and corrupt copies, stale writes, fresh-browser recovery, rollback, annotation reattachment, assessments, checked retries, space budgets, shared attachments, offline previews and notebook exports.
