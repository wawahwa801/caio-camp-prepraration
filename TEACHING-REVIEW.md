# Revised lessons in the main release

Open **Start CAIO.command** in the original project and use the same browser profile at http://127.0.0.1:4173/. The revised lessons use your existing progress, projects and backup folder. No import is needed. Any practice saved separately in the former preview on port 4174 stays separate. The local tag `v1.0` identifies the earlier baseline, 0199430.

## Reading and teaching the revised lessons

The [December teaching review](LESSON-AUDIT.md) traces the decisions on all 27 days and gives a fresh check for each. If the starting material is unfamiliar, open **Quick refresher** at the start of the concept. Try the question first, then open **Work it out**. The 12 Python demonstrations run separately from graded files. On D11, D25 and D27, use **Mixed practice** to decide on an approach before seeing the topic name.

Start at the question that opens the day. **Quick review** collects the prerequisite recap and method for returning learners. For a first pass, use each worked example to predict the next step. At **Try it**, record a prediction or the first line of a solution. If needed, open **Get a starting hint**, try again and only then expand **Check your approach**. The starting hint belongs to the ungraded lesson. The separate exercise hints still follow the assessment rules. The 58 responses explain what would justify an answer or how to check a practical result. They give no marks. The additional 39 prediction activities sit inside **Another example** so the main explanation can stand on its own.

The [chapter inventory](CHAPTERS.md) includes the main explanations, practice prompts and checks for every day. It also maps 330 topic entries plus 58 section checks and 27 day outcomes. These counts describe the local teaching inventory. They are separate from the national syllabus directory. The printed inventory contains answers. Keep it closed during an independent attempt.

### Examples of substantive corrections

- D02 now gives a counterexample to the claim that squaring any convex function preserves convexity. It derives both loss gradients from a single input.
- D03 explains why hard-margin multipliers give a lower bound and why slack caps the soft-margin multipliers. D08 shows both visits to a reopened node in the A* trace.
- D09 gives an explicit threshold and distinguishes stepwise average precision from linearly interpolated area. The delivery exercise explains why it uses the opposite residual sign from the main loss derivation.
- D10 follows the contribution of one connection before introducing matrix backpropagation. D14 separates estimating component means from learning mixture weights and places the likelihood argument in the extension.
- D15 distinguishes a genuine terminal state from a time limit on sampling. D18 keeps its 75- and 90-minute plans consistent with the current budget. D20 states when the probability bound applies and distinguishes bounded loss from unbounded squared loss.
- D21 explains variable elimination as reordering sums and products. D24 contrasts equal selection rates with unequal recovery of relevant books using both group and pooled denominators.

The Timeline fingerprints record the edited text. Separate arithmetic checks exercise selected results and the offline browser test opens every approach check. These tests can catch a broken example, missing text or inaccessible control. They cannot establish how much a particular learner retains. A useful learner trial is to close the explanation, change a condition and justify the next step aloud.

## Independent practice and review

Each day includes a collapsed **Try without hints** problem or, on D27, three **Recall** problems. These 29 checks are optional. Before opening **Hint**, name the evidence you need and try one calculation, counterexample or experiment. **Compare reasoning** is available independently of the hint. If your answer differs, find the first assumption that differs. These checks do not save responses, assign marks or change completion.

Use the following sequence for a short review. Return to the earlier day only if the later decision is hard to justify.

| Start with | Return to | What to listen for |
| --- | --- | --- |
| D16, a duplicated batch | D02 and D10 | Explain how doubling both a sum and its divisor leaves a mean gradient unchanged. |
| D21, a repeated ping | D04 | Distinguish a duplicate packet from a new conditionally independent observation. |
| D24, two groups | D06 and D09 | Choose who gets equal weight and show how the choice changes the conclusion. |
| D26, a partial proof | D01 and D20 | Separate a feasible example from a lower bound and name the unproved step. |
| D27, uncertainty | D15 and D22 | Distinguish the value of a sampled successor from an expectation over all successors. |

### How to audit this version

Run `node site-audit.mjs` from the project root with the project dependencies, lab environment and Chrome installed. The script builds once, then uses disposable test profiles on two consecutive test ports starting at 4729. Set `CAIO_TEST_PORT` to move the pair. It prints a temporary directory with one log per suite. Only exit code zero counts as a pass. The build is mandatory. Each domain contributes two points multiplied by the fraction of its suites that pass. A failed suite also makes the command exit unsuccessfully.

| Domain | Suites | Evidence |
| --- | ---: | --- |
| Curriculum and answer checks | 5 | Question inventory, Timeline, example calculations, Python traces, independent cases and D03 editor data |
| Lesson interactions | 4 | Chapter walkthrough, prediction feedback, integrated exercises, optional practice |
| Navigation and access | 5 | Planner, navigation, keyboard use, syllabus destinations, offline editor |
| Practice and assessment | 6 | Submission evidence, expiry, retries, progress rules, mock and release paths |
| Persistence and integration | 5 | Backup retention, restore and rollback, project isolation, integrated workflows |

The 22 December 2026 local run passed the build and all 25 suites on the working tree, including existing local editor and reviewer changes. The chapter walkthrough opened all 29 independent practice cards and checked the prompt, hint and reasoning on each. An earlier run caught repeated cards after rerendering. Distinct React keys fixed the issue.

This automated score is a regression check. Passing the syllabus suite means the tracker and its links work at the recorded coverage levels. See [current coverage and deferred subjects](STAGE-3.md). Browser tests do not establish screen reader usability or pedagogical effectiveness.

### A separate check for teaching quality

For a first-time learner, choose a topic before showing its worked solution. Ask them to describe the problem in their own words. After the lesson, hide the method and try a fresh case. Repeat later with a different condition. Keep the original explanation, hint and answer out of view during the delayed attempt.

Record each of these observations separately as independent, with a hint, or still unclear.

1. State what is known and what the answer should represent.
2. Choose a method and explain why a plausible alternative fails.
3. Carry out the calculation or implementation.
4. Check a sign, unit, shape, limiting case or counterexample.
5. Explain how changing one assumption changes the answer.

For example, change the D18 scores so the visible values 2 and 8 receive weights in a 3 to 1 ratio. A third value is hidden. The output should be 3.5 however large the hidden value becomes. If a learner can calculate 3.5 but cannot explain why the hidden value has no effect, revisit the normalization step. A correct numerical answer alone leaves that distinction unresolved.

## Learner walkthrough

Open D10, read “Derive one entry before writing the matrix” and expand “Another example” for “Backpropagation as a chain of exchange rates”. Predict the direction before moving the weight. Compare the linear prediction to the true loss and check the PyTorch calculation. Change the starting weight to zero and explain the role of the gate. Then attempt D10.P1 inside its extension. After submitting and viewing the reference, open “Try a different case” to decide whether equal initial values really implement shared weights.

The [day inventory](TEACHING.md) connects all 27 days to 39 predictions. An answer never affects progress. Seven examples include short code traces. Twenty-five existing optional exercises have an additional problem, starting hint and full explanation inside their reference solution. They extend the same skill without new graded IDs or altered prompts for past attempts. All closed-book days keep their original reveal controls.

## Repetition review

The strongest word overlaps in the inventory were examined for distinct decisions.

- D10.P1 introduces repeated paths to one weight. D16.2 uses matrix and bias derivatives. The D10.P1 follow-up contrasts sharing with identical initialization.
- D02-2 shows a flat least-squares direction. D26.1 asks how regularization changes that proof.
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

A disconnected Finder launch after reboot still requires hands-on verification. Manual VoiceOver testing is unnecessary for this release. No new five-hour rehearsal is required.
