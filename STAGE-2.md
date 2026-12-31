# Stage 2 · optional applications

Open **Home → Stage 2** or choose the expandable activity in its lesson. The 14 activities total an estimated 455 minutes (7 h 35 min). This is a menu for targeted practice. It adds no required days, grades or questions. Home flags pending retries by day, available minutes after official sessions and applications before the next mock. These suggestions use the local calendar. They do not know the content of a lecture.

Use a worked example, change one input, explain what stayed invariant, then try the independent check before opening the reasoning. Answers to these checks last for the open page. Save longer explanations in Notes. The Python activities use the existing local environment. No model downloads or GPU are needed. The low-dimensional views are bundled.

## Syllabus evidence

IDs follow the [October 2026 CAIO syllabus](https://www.iaiocanada.com/participate/Syllabus.pdf). The Website plan assigns the activities below. The stated time is a suggested working budget including independent attempts. It has not been measured with first-time learners.

| Plan and IDs | Teaching anchors | Minutes | Independent evidence to look for |
| --- | --- | ---: | --- |
| 2.1 · 84, 106, 114–118, 124, 135, 143, 175–178 | D03-1, D14-3, D20-2 | 75 | Derive k/n including endpoints. Compare error sources on repeated samples. Inspect how confident mistakes move a centroid. Use the existing D20 bounds and capacity examples. |
| 2.2 · 101, 104–106, 163 | D14-4 | 35 | Compare the same two neighbor IDs after PCA, t-SNE and a UMAP graph embedding. Check a self-organizing map update by hand. The UMAP illustration optimizes the full pairwise loss on a tiny helix. It is not a benchmark of library defaults. |
| 2.3 · 111–112, 259–262, 267 | D15-2 | 45 | Compare three policies on fixed reward tapes. Explain the sign change from +0.8 to −0.8. Distinguish a replay target of 6.5 from terminal reward 2. |
| 2.4 · 283–296, 299–301 | D18-1, D18-2 | 65 | Recover both parses, distinguish best mass 0.225 from total 0.24, reconstruct tags and rank documents. Entry links also appear on D07 and D21. |
| 2.5 · 154, 160, 163, 202, 304–308 | D10-2, D24-1, with D16 and D18 links | 65 | Reverse an input sequence. Trace a pre-normalization block and mask a query row. Change a future token. Compare the leaking and repaired Python outputs. |
| 2.6 · 334–346 | D17-1 | 45 | Match pixel coordinates to array indices, compute a blur of 4/9 and IoU of 6/10, then explain occlusion. IDs 338–341 are recognition-level introductions here. |
| 2.7 · 60, 63–67, 241, 243, 246–256, 259–260, 262 | D21-1, D22-2 | 70 | Compare expected utility with reward, check a Nash equilibrium, trace a Monte Carlo backup, cool an annealing step and explain a resource mutex. |
| 2.8 · 143, 163, 170, 173, 179–183, 206–215 | D06-2, D24-2 | 55 | Check disagreement between votes, reconstruct 10 + 5.5 + 3.5 = 19, challenge a causal interpretation and estimate peak memory before choosing batch size. Reuse the shared ethics lesson. |

## Optional rehearsal contracts

The official Question Bank stays first. The local variants are independent alternatives. Select **Alternative practice and seen tasks**. Starting a timer requires confirmation. The same local backup system stores each attempt under its own day and deadline. Reloading an active attempt restores its remaining time. Keep using the same profile and origin. A practical retake uses a new dataset edition with the same task contract. Repeated runs of that edition use identical data. Archived attempts without an edition use their original scoring rules. The four active papers on D12, D19, D23 and D26 contain 21 questions. The five former D13 paper questions are archived separately.

| Day | Time | Alternative |
| --- | ---: | --- |
| D12 | 270 min | Regression warm-up on synthetic trips. Preserve T1–T8 in order, predict minutes and minimize mean absolute error. |
| D13 | 270 min | Regular lesson on cleanup and feature design. Previous paper records remain readable. |
| D19 | 300 min | Train on 96 synthetic grayscale images. Export 24 ordered predictions and two class centroids. The runner reloads the checkpoint and verifies predictions before accepting the CSV. Accuracy uses a separate local scorer. |
| D23 | 270 min | A second chronological delivery dataset with its own training seed, future rows and targets. The original sensor submission and the untimed teaching example remain separate. |
| D26 | 300 min | Each paper has six prompts. Retakes rotate through five sets covering different proof, inference, search, evaluation and synthesis problems. Families repeat after five attempts. Solutions appear after submission. Prefer an unseen official set when available. |

The rehearsal clock is outside the 455 minutes. Use one route per scheduled mock. The site cannot determine whether a learner has previously seen external material. It stores only identifiers the learner chooses to enter. No external grade is inferred.

## Verification

- Run `npm run test:stage1` and `npm run test:stage2` with the local Python environment and Chrome available. Use a spare `CAIO_TEST_PORT` while the preview is running.
- The browser tests exercise all 14 activities with external network requests blocked, including a narrow viewport. Numerical samples check a masked row, empty mask, policy sign and chart probabilities.
- The practical tests run the local Python worker, reject a mismatched image checkpoint, exclude the after-arrival leakage column and verify missing and unseen features. They also exercise invalid columns, row counts and order, retakes, backup integrity and timed recovery.
- Automated checks cover the implemented interactions and worked calculations. They do not certify learner mastery, official contest results or human review of each syllabus interpretation.
