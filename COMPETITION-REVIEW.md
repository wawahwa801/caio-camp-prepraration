# Competition Practice and Rehearsal review

December 31, 2026 · Guide revision `bac8c7e` · D19–D27

**Keep D19–D23 in order. Give the full theory mock a repair day.** The practical sequence already lets the learner test a workflow on D19, study why results can mislead on D20 and try a new problem on D23. The theory sequence ends with its only full paper on D26. D27 has one required 35-minute derivation slot, so a learner who discovers several weak areas on D26 has little room to test the repairs.

## January 1 implementation

The [updated guide](README.md#competition-practice-and-rehearsal) now uses the theory-first order for new calendars. Existing dated plans and plans with D25 or D26 official time retain the earlier schedule. The switch in **Choose day** changes the timeline, progress groups, calendar jumps and suggested work. Lesson identifiers remain stable.

The revised lessons include the pairings below, a ten-minute subgroup comparison, short prerequisite checks and a separate 25-minute D24 theory paper with a second version for later practice. Allow 20 minutes to debrief D23 if using the first paper in the default D24 review block. Choose the longer prerequisite exercise or the paper when both cannot fit. D25 and D27 link to unresolved D26 reviews in order of marks lost.

The analysis below describes the original calendar. On the new default, the D25 repair session moves its three required exercises, 140 required minutes and 270 budgeted minutes into Rehearsal. [Current phase totals](CURRICULUM.md#competition-practice-and-rehearsal) reflect the change.

## What matters for selection

CAIO describes five-hour selection sessions and a competition similar to IAIO. Its [overview](https://iaiocanada.com/caio-2026-27/) and [preparation page](https://iaiocanada.com/prepare/) describe the round structure differently. Use the organizer’s timetable for dates and the number of sittings. The recommendations here assume a five-hour rehearsal window.

The [published syllabus, page 2](https://iaiocanada.com/participate/Syllabus.pdf) ties IAIO theory to webinar topics, allows the full syllabus for practical work and includes ethical evaluation. The [webinar list](https://iaio-official.org/webinars/) includes statistical and Bayesian learning, search, evaluation, data preparation and ethics. These support the main topics in this phase. They do not establish Canadian question frequencies or marks. Importance below reflects usefulness across tasks and what later exercises depend on.

## Day-by-day priorities

Minutes compare the guide’s Priority and Core exercises with its default schedule, before official sessions. The activities in the schedule and the exercise estimates share the same time. Do not add them together.

| Day | Required / budget | Importance | Placement and lesson priorities |
| --- | ---: | --- | --- |
| D19 · Vision or text mock | 300 / 300 | Essential | Keep after D17–D18. Protect the grouped split, working baseline, controlled comparison, stress test and final reload. The standard local project uses text. Choose the separate image variant for vision practice. |
| D20 · Statistical learning | 245 / 270 | Very high | Keep after D19. Use its results to discuss selection bias. Prioritize the finite-class bound, independent evaluation units and the difference between ranking and calibration. Pair D20.P4 with D20.2 while the shattering argument is fresh. |
| D21 · Bayesian networks and HMMs | 250 / 270 | High | Keep after D04. Move D21.4 and D21.P5 alongside D21.1–2 so enumeration, elimination and factor size stay together. Then pair D21.3 with D21.P8 for filtering and transition direction. Defer optional sampling if time is short. |
| D22 · Planning and search | 270 / 270 | Very high | Keep after D08 and D15. Pair the grid heuristic proof D22.1 with the search benchmark D22.3. Continue with chance nodes, domain restoration and minimal plans. The required work fills the day. |
| D23 · Unfamiliar practical | 270 / 270 | Essential | Keep as a transfer test after D19. Choose a genuinely unfamiliar input or split. Secure the baseline and export before optimizing. Keep the last 35 minutes for recovery and delivery. The standard local task uses sensors and the alternative uses chronological deliveries. Both are shortened rehearsals. |
| D24 · Modern machine learning | 225 / 270 | High for evaluation, selective for depth | Keep as a debrief after D23. Reuse the subgroup analysis for D24.3 and D24.P2. Pair D24.1 with D24.4 to connect attention shapes to causal masking. Retain the ratings exercise, but give it lower revision priority than a known weakness. |
| D25 · Targeted repair | 140 / 270 | Essential | Most useful after the full theory mock. Rank recurring mistakes, retest two changed questions and rebuild one fragile practical workflow. Use the optional proof exercise for a demonstrated proof gap. |
| D26 · Theory mock | 300 / 300 | Essential | Keep the complete five hours. Move it one slot earlier if the calendar allows. The paper tests regularization, Bayesian conditioning, search, bounds, backpropagation and selection bias. All six exercise estimates together equal 300 minutes, so scanning and checking must come out of solving time. |
| D27 · Readiness | 85 / 150 | Essential, light | Keep last. Recall equations with their assumptions, rehearse the export fallback and redo one failed derivation. Preserve time for logistics. Avoid using this as the first attempt at a major implementation. |

## The changes with the greatest payoff

1. **Test theory before the final repair window.** D12, D19 and D23 are practical mocks. D26 is the only active full theory mock since the earlier D13 paper was retired. If time can move between dates, study in the order **D19 → D20 → D21 → D22 → D23 → D24 → D26 → D25 → D27**. Move the full 300-minute slot with D26 and the 270-minute slot with D25. Keep the lesson IDs and prior records intact. Use the D26 mistakes in D25.1–2.
2. **If the five-hour slot is fixed, keep the current order.** On a full D25, use 60 of the 130 minutes remaining after required work for D25.4. Attempt an unseen proof under time pressure before comparing it. Keep the actual D26 paper unseen. On D27 use D27.3 to retry the highest-cost theory mistake with a changed input. This route does not require an extra day.
3. **Protect the prerequisite chain.** The compact D18 routes omit D18.3 and D18.4. Before the standard D19 text mock, verify that vocabulary fitting stays inside training folds. Before D24.1, trace a batched attention mask. If those skills are missing, schedule the omitted labs separately. The 75- or 90-minute D18 route cannot contain them.
4. **Preview a subgroup check before D23.** Use ten of D20’s 25 available minutes to compare two groups with identical overall accuracy but different false-negative rates. Return to the full fairness exercises on D24 with an actual D23 error table. This brings the idea forward without displacing the practical or adding another required exercise.

## Budget and prerequisite checks

| Phase | Required exercises | Required minutes | Scheduled minutes | Remaining minutes |
| --- | ---: | ---: | ---: | ---: |
| Competition Practice · D19–D25 | 35 | 1,700 | 1,920 | 220 |
| Rehearsal · D26–D27 | 9 | 385 | 450 | 65 |
| Total | 44 | 2,085 | 2,370 | 285 |

The full route leaves 4 h 45 min, of which 3 h 15 min falls on D25 and D27. Attempting all 104 exercises at their base estimates would take 3,270 minutes, 15 hours beyond the default budget. Treat the 60 enrichment exercises as a menu. The planner’s review allowance falls when official sessions consume a day’s budget.

- **D20.1** names optional D04.P3. If expectation and variance are rusty, use the other 15 minutes on D20 for that exercise.
- **D21.2** names optional D04.3. Use the two-switch collider check in D04-2 as a quick diagnostic. The full 35-minute D04.3 exceeds D21’s 20 spare minutes.
- **D26.1** names optional D02.3. Before the mock, use the flat-direction check in D02-2 to explain why a positive penalty removes a flat direction. If this fails, D24’s 45 spare minutes can accommodate the 35-minute exercise. Leave the actual mock solution closed.
- **D25 and D27 short routes** need explicit planning. A 120-minute D25 falls 20 minutes short of its 140 required minutes. The planner can reserve the whole 60-minute D25.3 rebuild on D27 only when at least 145 minutes are available. That leaves five minutes on a 150-minute D27. A 90-minute D27 cannot absorb it. Prefer at least 140 available minutes on the repair day.

## Evidence and limits

I checked the [day schedules](src/curriculum/plans.ts), [exercise roster and phase boundaries](src/course.ts), [priority overrides](src/alignment.ts), [chapter order](src/curriculum/inventory.json), [prerequisites](COVERAGE.md), [webinar mapping](src/curriculum/priority/Syllabus.tsx), [lab contracts](src/labs.json) and [alternative papers](src/Variants.tsx). I ran the [planner](src/Planner.tsx) with default and shortened budgets using empty progress data. The default route allocated every required exercise. This is a curriculum review without personal scores or a confirmed individual timetable. The proposed order is a study recommendation. At the time of this review the application still used the original schedule. The subsequent implementation preserves all full mock durations.
