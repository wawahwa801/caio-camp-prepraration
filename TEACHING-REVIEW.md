# Teaching preview for v1.0

The baseline tag `v1.0` identifies 0199430. Keep using the original Start CAIO command on port 4173 for real progress. In the teaching worktree use **Preview lessons.command** or run `npm run build && node preview.mjs`. Port 4174 has separate browser storage and uses the CAIO-Teaching folder under Application Support for projects and backups. The runtime can read the existing dataset caches. The original private camp password file is outside this preview folder. Close the preview and return to 4173 to go back. There is no database migration or automatic transfer of grades.

## Learner walkthrough

Open D10 and locate “Backpropagation as a chain of exchange rates”. Predict the direction before moving the weight. Compare the linear prediction to the true loss and check the PyTorch calculation. Change the starting weight to zero and explain the role of the gate. Then attempt D10.P1 inside its extension. After submitting and viewing the reference, open “Try a different case” to decide whether equal initial values really implement shared weights.

The [day inventory](TEACHING.md) connects all 27 days to 39 predictions. An answer never affects progress. Seven examples include short code traces. Twenty-five existing optional exercises have an additional problem, starting hint and full explanation inside their reference solution. They extend the same skill without new graded IDs or altered prompts for past attempts. All closed-book days keep their original reveal controls.

## Repetition review

The strongest word overlaps in the inventory were examined for distinct decisions.

- D10.P1 introduces repeated paths to one weight. D16.2 uses matrix and bias derivatives. The D10.P1 follow-up contrasts sharing with identical initialization.
- D13.1 proves uniqueness on a specific design. D26.1 asks how regularization changes that proof. Keep both.
- D14.P2 and D14.P7 both convert singular values into variance. The D14.P7 extension now asks for a non-uniqueness proof under tied singular values.
- D02.1 and D10.P1 share differentiation language. Keep the move from a linear model to a reused parameter.
- D02.P4 studies truncation on a smooth curve. D16.P3 crosses a kink. The extra case asks why even a converged symmetric difference can be misleading.
- D02.P3 contrasts probabilities. D10.2 also requires a multiclass gradient and conservation check.
- D17.P2 changes the filter factorization. D17.P6 contrasts shared and local parameters.
- D05.1 checks affine shapes. D24.1 tracks a rectangular lookup with different query and value dimensions.
- D16.1 gives a forward cache before the backward pass. D26.5 requires a later independent solution.
- D14.2 starts with equal priors. D14.P3 changes prior weights and asks for a soft update.

The overlap score cannot measure originality or teaching quality. The learner trial is to name the first step that cannot be explained unaided, then test that premise with a fresh example. An independent review of open-ended proofs is still useful.

## Assessment and test evidence

Full practical marks now require the latest Test for that specific task to pass on the final shared source, files, mode and notebook setting. Retest all affected tasks after editing. The frozen CSV is still the last successful export, even if a later run failed. Its originating source and any mismatch are visible. Older marks remain stored. Written checks catch common empty responses, copied prompts and some filler. They cannot establish mathematical correctness.

Run `node evidence.test.mjs`, `node teaching-audit.mjs`, `node reasoning.test.mjs` and, with the prepared Python environment, `node snippets.test.mjs`. In a disposable Chrome profile, 39 predictions were tested with both responses at 390 pixels, then all 25 secondary cases were opened through solution comparison. Numeric checks, Timeline, syllabus links, all five original mock flows, expiry, offline editor restart, keyboard controls and backup recovery were exercised during development. The first linked Python environment was incompatible with the sandbox. A local copy passed lab tests. Use a real environment in this worktree.

On the 8 GiB M1 Mac with Chrome 159.0.8154.113, `node benchmark.mjs` launches a new Chrome process and server three times, blocks external requests and uses a disposable profile. Median milliseconds were as follows.

| Build | First editable answer | Edit | Notes | Syllabus | Directory |
|---|---:|---:|---:|---:|---:|
| v1.0 | 706 | 49 | 405 | 840 | 263 |
| Teaching preview | 933 | 33 | 433 | 843 | 259 |

Launch ranges were 692–8037 ms and 643–1682 ms respectively. These small, variable samples include concurrent development work. Repeat under idle conditions before drawing conclusions. The production build warns about the entry chunk above 500 kB. A Phase 1 responsiveness run during training sampled about 987 MiB peak descendant RSS, 29 ms maximum edit latency and 115 ms to stop. These are synthetic browser checks without study-time logging.

A real disconnected Finder launch after reboot and an end-to-end VoiceOver trial still require hands-on verification. Neither is established by headless Chrome. No new five-hour rehearsal is required.
