# Local notes and review

In Learn, select part of the refresher, explanation or example and choose **Add to notes**. Open Notes to annotate the quote or jump back. The lesson is the default heading. If the text moves, the app tries the surrounding context and then a unique exact match. An unmatched quote remains in Notes.

In Review, write a correction and open **Record a self-assessment**. Each criterion starts at zero. Save to capture the current answer, editor text, rubric credit and use of help together. Missing marks create an error with an editable cause, skill, fix and retry interval. **Pending retries** lists both days. Choose a lesson and start a skill retry. The previous response is hidden in the retry form. A miss schedules another check. A pass clears that reminder. Neither action changes the original grade or grants mastery.

## Integration

- Keep the existing caio-preview database and draft keys. Each highlight or assessment occupies one v1/study/{problemId}/{uuid} record. A single IndexedDB write saves the entire entry including its retry history. The source field holds the versioned solution ID.
- Learn and Review use gradedEntry in src/study.ts. A completed rubric creates one entry per attempt. Revised marks update that entry without duplicating retries.
- Run npm test with Chrome installed and port 4173 free. study.test.mjs creates synthetic work in a disposable profile, checks all ten first variants, restarts Chrome and the server, resumes an interrupted retry, and verifies a miss and a later pass. Run node curriculum.test.mjs separately.
- Use one tab and wait for Saved locally. Clearing browser data deletes this work. Folder backups, recovery, conflict handling, private import, cross-lesson notebook search and manual reattachment remain open. Next, test versioned export and restore with synthetic damaged and divergent copies before importing personal data.
