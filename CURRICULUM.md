# PyTorch and tabular ML curriculum

Run `node curriculum.test.mjs` for content and Python syntax checks and
`npm test` for the build and offline Chrome draft and navigation checks.

## First milestone

Ten of 150 planned problems use existing IDs. No additions or retries count here.
Both days budget 270 minutes including instruction. The study plan groups time
by activity and the exercises allocate the same time by problem. Defer the
last exercise first. All ten have two hints, a worked answer, a common error,
an exit check and four criteria. Award 2 for a complete criterion, 1 for
correct partial reasoning or implementation and 0 for absent or incorrect
work. Accept equivalent methods. A failed result can still earn method credit.

| ID | Minutes | Evidence |
| --- | ---: | --- |
| D05.1 | 35 | Two shapes, parameter arithmetic and logits explanation |
| D05.2 | 50 | Update check and held-out accuracy |
| D05.3 | 75 | Three epoch records, predictions, checkpoint and independent rebuild |
| D05.4 | 60 | Reproduced defect, repaired assertions and postmortem |
| D05.5 | 50 | Matched rate sweep and checkpoint selection |
| D06.1 | 35 | Repaired order and leakage explanations |
| D06.2 | 55 | Typed preprocessing and five fold scores against baseline |
| D06.3 | 80 | Paired comparison, times and selection rationale |
| D06.4 | 55 | Validated submission and negative test |
| D06.5 | 45 | Controlled ablation design with full validation coverage |

## Using the lessons

Open Editor on a coding problem for a Python starter. D05.4 includes an intentional failure to diagnose. The [setup guide](README.md) covers the FashionMNIST training split, fallback data and generated tabular files. D06.1 accepts the ordered steps as text. Submit a response in Learn to score the rubric. Review stores completed scores and offers a retry for missed marks.

## Sources

These are practice priorities informed by [CAIO camp guidance](https://iaiocanada.com/prepare/).
They do not predict exam content. The resource catalogue in src/curriculum/lesson.ts
links to PyTorch, scikit-learn, Kaggle and 3Blue1Brown. Explanations, companion
examples and starter scaffolds are written for this guide. External materials
and datasets remain subject to their providers’ terms. The repository software
license does not grant rights to those materials.
