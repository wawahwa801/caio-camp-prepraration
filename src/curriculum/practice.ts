import type {Exercise} from './exercise'

export const practice: Exercise[] = [
  {
    id: "D02.P1",
    difficulty: 'Intermediate',
    step: "Endpoint behavior",
    walkthrough: "For a multiplier −.5 the sign alternates while magnitudes halve. Compare −1, where magnitudes stay fixed. Require absolute value below one and solve the two inequalities together.",
    prerequisites: "D02.1 gradient updates",
    objective: "Derive the interval of convergent learning rates and test both endpoints.",
    title: "Find a stable step size",
    prompt: "For f(w)=3w² and nonzero start, derive all positive constant steps giving convergence to zero. Describe both boundary cases.",
    solution: String.raw`The derivative of $3w^2$ is 6w, so a step leaves $w'=(1-6\eta)w$. Every step multiplies the distance from zero by the absolute value of the same factor.

The distance shrinks exactly when $-1<1-6\eta<1$. Subtract one and divide by −6, reversing the inequalities. This gives $0<\eta<1/3$.

At zero the weight stays put. At 1/3 it changes sign with unchanged magnitude. Neither reaches zero from a nonzero start.`,
    label: "Extension",
    time: "15",
    explanation: "A repeated linear update converges from every start if the multiplier has magnitude below one. Negative multipliers alternate sides.",
    example: "A factor −.4 sends 5 to −2 to .8.",
    hints: ["Differentiate first.","Bound the absolute multiplier."],
    mistake: "Ignoring negative multipliers misses stable oscillations.",
    exit: "What step reaches zero immediately?",
    criteria: ["Multiplier and convergence interval","Boundary behavior"]
  },
  {
    id: "D02.P2",
    difficulty: 'Intermediate',
    step: "Corner minimum",
    walkthrough: "For (w−1)²/2+2 abs(w), right slope w+1 is positive for w>0 and left slope w−3 is negative for w<0. The two sides meet at the minimum even though neither stationary point lies in its own region.",
    prerequisites: "Entry · piecewise quadratics",
    objective: "Find the penalized minimum on each half-line and justify when zero wins.",
    title: "Locate an L1 threshold",
    prompt: "Minimize (w−2)²/2+λ abs(w) for λ≥0 and justify the corner case.",
    solution: String.raw`For positive w the derivative vanishes at 2−λ. The negative branch would require w=2+λ, impossible there.

At zero the slope interval [−2−λ,−2+λ] includes zero for λ≥2. Thus max(2−λ,0).`,
    label: "Extension",
    time: "15",
    explanation: "An absolute-value penalty has different slopes on opposite sides of zero. A convex corner minimizes loss when left and right slopes straddle zero.",
    example: "For abs(w)+.5w, slopes −.5 and 1.5 make zero optimal.",
    hints: ["Split the real line at zero.","Check that each stationary point belongs to its branch."],
    mistake: "Differentiating through the corner as if smooth loses sparse optima.",
    exit: "How does ridge behave differently?",
    criteria: ["Both smooth branches","Corner condition and full solution"]
  },
  {
    id: "D03.P1",
    difficulty: 'Intermediate',
    step: "Witness selection",
    walkthrough: "A large positive cross term suggests opposite coefficient signs. For diagonal 1 and off-diagonal 2, coefficients (1,−1) give 1−4+1=−2. One negative value defeats a claim about every vector.",
    prerequisites: "D03.1 quadratic forms",
    objective: "Construct a two-point witness that rules out a candidate kernel.",
    title: "Disprove a proposed kernel",
    prompt: "For K(x,z)=1−xz on real inputs, use 0 and 1 to refute kernel validity with a quadratic-form witness.",
    solution: String.raw`Evaluate the kernel at every pair of 0 and 1. Only the pair (1,1) has a nonzero product. The Gram matrix is [[1,1],[1,0]].

Choose c = (1,−1). Multiplying gives Kc = (0,1), hence $c^\top Kc=-1$. For an inner-product kernel this would be a squared length. One negative example rules the kernel out.`,
    label: "Extension",
    time: "15",
    explanation: "One bad finite restriction refutes a universal kernel claim. Testing vectors aligned with differences probes off-diagonal effects.",
    example: "Try the same vector (1,−1) on [[2,1],[1,2]]. Now you get 2−2+2=2. This test found no counterexample. You still need an argument covering every vector to prove validity.",
    hints: ["Fill the symmetric table.","Subtract the second feature vector from the first symbolically."],
    mistake: "Nonnegative entries do not imply PSD.",
    exit: "Why does one successful test offer less evidence?",
    criteria: ["Two-point matrix","Negative quadratic-form witness"]
  },
  {
    id: "D03.P2",
    difficulty: 'Intermediate',
    step: "Label sign",
    walkthrough: "With score −.6 and label −1 the signed score is .6. At weight norm 3, distance toward the correct side is .2. The shortfall below one is .4 even though classification is correct.",
    prerequisites: "D03.2 signed scores",
    objective: "Calculate normalized margins and hinge penalties to identify a margin violation.",
    title: "Measure slack on a separator",
    prompt: "For w=(3,4), b=−2, compute geometric margins and hinge losses at ((1,0),+1) and ((0,1),−1). Which point incurs slack?",
    solution: String.raw`Scores 1 and 2 give signed scores 1 and −2. Divide by 5 to get .2 and −.4.

Losses max(0,1−signed score) are 0 and 3. Only the second incurs slack.`,
    label: "Extension",
    time: "15",
    explanation: "The geometric margin divides signed score by norm. Hinge loss instead compares the unscaled signed score to a unit target.",
    example: "Signed score .25 and norm 2 give distance .125 and hinge loss .75.",
    hints: ["Multiply each score by its label.","Apply the hinge before any distance scaling."],
    mistake: "A correctly classified point can still incur slack.",
    exit: "What if the signed score is exactly zero?",
    criteria: ["Signed distances","Hinge losses and slack"]
  },
  {
    id: "D04.P1",
    difficulty: 'Intermediate',
    step: "Removing the old prior",
    walkthrough: "An old posterior .8 means odds 4. With old prior odds 2, the evidence multiplier is 2. New prior odds ½ give updated odds 1, hence probability ½ if likelihoods stayed fixed.",
    prerequisites: "D04.1 class evidence",
    objective: "Adjust posterior odds for a new prior and justify the assumptions behind the adjustment.",
    title: "Update odds under prior shift",
    prompt: "A model trained with prior .5 gives posterior .8. Assuming unchanged class likelihoods, what posterior follows at prior .2? State what must be calibrated.",
    solution: String.raw`Training odds 4 divided by prior odds 1 give likelihood ratio 4. New prior odds 1/4 yield posterior odds 1 and probability .5.

The original posterior must be calibrated and likelihoods stable.`,
    label: "Extension",
    time: "15",
    explanation: "Posterior odds equal prior odds times the evidence likelihood ratio. Reuse the ratio only if the conditional distributions remain valid.",
    example: "Odds of 3 mean three favorable cases per unfavorable case. That makes four cases in total, so the probability is 3/4.",
    hints: ["Convert the training posterior to odds.","Divide out old prior odds before applying new ones."],
    mistake: "Multiplying probabilities directly skips normalization.",
    exit: "What if the features themselves change by class?",
    criteria: ["Training likelihood ratio","Updated odds and assumptions"]
  },
  {
    id: "D04.P2",
    difficulty: 'Intermediate',
    step: "Comparison in log space",
    walkthrough: "Start with odds ¼. Three independent likelihood ratios of 2 add 3 ln 2 to −2 ln 2. The positive sum favors the numerator class. No tiny products are needed.",
    prerequisites: "D04.1 likelihood products",
    objective: "Compare classes after many observations without multiplying tiny probabilities directly.",
    title: "Work in log space",
    prompt: "Class A has prior .6 and 400 independent hits each with likelihood .01. B has prior .4 and likelihood .009 per hit. Derive stable log odds and choose a class.",
    solution: String.raw`Compare the two posterior weights by division. Each hit contributes the same ratio, 0.01/0.009 = 10/9, and the prior ratio is 0.6/0.4 = 1.5.

Taking logs turns 400 multiplications into addition. The log odds are $\ln(1.5)+400\ln(10/9)\approx42.55$. A positive result means the odds exceed one, so choose A. The log calculation avoids rounding both tiny products to zero.`,
    label: "Extension",
    time: "15",
    explanation: "Logarithms convert products into sums. Subtract class log scores to avoid normalizing tiny likelihoods directly.",
    example: "With prior odds 1/10 and evidence multiplying them by 4, the odds become .4. The evidence favors the first class, but the second still leads.",
    hints: ["Group identical terms.","Compare the log difference with zero."],
    mistake: "Dividing two underflowed products yields no useful answer.",
    exit: "When might repeated features violate the model?",
    criteria: ["Stable log expression","Class decision and underflow"]
  },
  {
    id: "D07.P1",
    difficulty: 'Intermediate',
    step: "Witness dependence",
    walkthrough: "Negating “every team has some coach” gives “some team has no coach.” Two teams sharing one coach plus one uncoached team witness this even if every coach serves somebody. Swap each quantifier as the negation passes it.",
    prerequisites: "D07.3 quantifier scope",
    objective: "Negate a nested statement and build a model separating it from a stronger claim.",
    title: "Negate nested quantifiers",
    prompt: "Negate “every student reads some book” over separate student and book domains. Contrast it with “there is a book no student reads” using a model.",
    solution: String.raw`To refute the claim, find one student for whom no book works. Negating each quantifier in turn gives $\neg\forall s\,\exists b\,R(s,b)\equiv\exists s\,\forall b\,\neg R(s,b)$.

Imagine two books and two students. One reads both books and the other reads neither. The second student witnesses the negation. Yet every book was read by the first student, so there is no book that everyone missed.`,
    label: "Extension",
    time: "15",
    explanation: "Moving negation through a quantifier swaps universal and existential. Order determines whether a witness may depend on another variable.",
    example: "Negating “some lamp is on” means every lamp is off.",
    hints: ["Move the negation inward once per quantifier.","Try one avid reader and one nonreader."],
    mistake: "Changing quantifier order changes the witness.",
    exit: "Can both statements hold simultaneously?",
    criteria: ["Quantifier order","Separating finite model"]
  },
  {
    id: "D08.P1",
    difficulty: 'Intermediate',
    step: "Discovery order",
    walkthrough: "If S lists A then B and A leads to C, a queue visits S,A,B,C. Recursion finishes A before B, giving S,A,C,B. Mark a vertex when discovered to prevent cycles. Neither traversal compares edge weights.",
    prerequisites: "Entry · queues and recursion",
    objective: "Trace two traversal orders and compare the costs of their paths with the optimum.",
    title: "Compare queue and stack traces",
    prompt: "Directed arcs S→A(6), S→B(1), A→T(2), B→C(1), C→T(1). Trace BFS and recursive DFS alphabetically, marking on discovery and stopping on goal visit (dequeue for BFS). Which least-cost path do they miss? Now run iterative deepening, testing goals on entry even at the limit. Record all visited nodes at each limit. Why restart with fresh visited state?",
    solution: String.raw`BFS dequeues S,A,B,T. DFS enters S,A,T. Both first reach T via A at cost 8. S,B,C,T costs 3 despite one extra edge. The depth limits 0, 1 and 2 give S, then S A B, then S A T.

Retaining a global visited set would block the deeper visit to A. The first goal minimizes edge count here, regardless of unequal costs.`,
    label: "Extension",
    time: "20",
    explanation: "Breadth-first search chooses fewest edges. Depth-first search descends one branch before returning. Neither rule accounts for varying edge costs.",
    example: "A direct edge costing 9 loses to two consecutive edges costing 2 each.",
    hints: ["Write an ordered queue after expanding S.", "Compare path depth with total cost. Draw one search tree per depth limit."],
    mistake: "Counting edges does not sum their weights.",
    exit: "What assumption would guarantee BFS cost optimality?",
    criteria: ["Both discovery traces", "Path costs and comparison. Include each depth-limited pass."]
  },
  {
    id: "D08.P2",
    difficulty: 'Intermediate',
    step: "Repairing an estimate",
    walkthrough: "A path of cost 2 to the goal proves estimate 4 is too large. If 2 is the exact remaining cost, lower it to 2. At cost-so-far 3 the new priority 5 ties a goal at 5, so use the stated tie rule.",
    prerequisites: "D08.1 frontier updates",
    objective: "Test heuristic estimates against path costs and record the frontier after each expansion.",
    title: "Repair a frontier estimate",
    prompt: "On S→A(4), S→B(1), B→A(1), A→T(2), B→T(7), test h=(4,2,5,0) in order S,A,B,T for admissibility. Repair B with its exact distance. Tabulate A* frontiers with alphabetical f ties, reopening lower g only and testing goals on pop.",
    solution: String.raw`True costs (4,2,3,0) show B overestimates by 2. Set h(B)=3. After S the frontier B(1,4),A(4,6) lists (g,f).

After B it is A(2,4),T(8,8). After A it is T(4,4). Pop T for cost 4.`,
    label: "Extension",
    time: "15",
    explanation: "A frontier records best known costs separately from optimistic estimates. A better path replaces the active record while an old heap entry may persist.",
    example: "Reaching X at cost 2 after cost 5 reduces its priority by 3 for fixed h.",
    hints: ["Work backward from T before tracing.","Replace A and then T on strict improvements."],
    mistake: "A stored priority can become stale.",
    exit: "Which edge fails consistency before the repair?",
    criteria: ["Admissibility and repaired estimate","Frontier updates and path cost"]
  },
  {
    id: "D08.P3",
    difficulty: 'Intermediate',
    step: "Piecewise decisions",
    walkthrough: "Compare min(t,6) with 4. Below 4 the constant wins, at 4 both tie and above 4 the variable branch wins even after it caps at 6. Mark both crossings and caps before tracing pruned branches.",
    prerequisites: "D08.2 minimax bounds",
    objective: "Find when the optimal move changes and trace pruning for one leaf value.",
    title: "Analyze a changing minimax leaf",
    prompt: "MAX chooses among MIN branches [8,6], [9,x] and [4,10]. Derive every optimal move as x varies, then trace left-to-right alpha–beta for x=7, breaking ties leftmost. At x=7 a one-ply evaluator estimates the three children at 8,5,4. Which move does it pick? Compute its loss under best opposition and explain the horizon effect.",
    solution: String.raw`Values are 6, min(9,x), 4. Left wins below 6, left and middle tie at 6, middle wins above 6. At 7 alpha becomes 6 then 7. Seeing 4 prunes 10. Choose middle. The cutoff selects left for 8.

MIN forces 6 while middle guarantees 7, losing one unit. The opponent response lies just outside the search horizon. Extending the search to these terminal leaves resolves the error.`,
    label: "Extension",
    time: "20",
    explanation: "A variable leaf creates a piecewise function. Compare branch minima before reasoning about traversal order.",
    example: "Compare min(5,t) at t=4, 5 and 6. The outputs 4, 5 and 5 show exactly where raising t stops changing the result.",
    hints: ["Remove the dominated branch.", "Find where the variable minimum equals the fixed best. Distinguish estimated child values from their backed-up values."],
    mistake: "A cutoff depends on visit order even when the root value does not.",
    exit: "What changes if the last branch is visited first?",
    criteria: ["Piecewise minimum and tie", "Bound and skipped leaf. Diagnose the depth cutoff."]
  },
  {
    id: "D08.P4",
    difficulty: 'Intermediate',
    step: "Pairwise versus global support",
    walkthrough: "With X=Y and Y=Z but X≠Z, binary domains give each value a partner on each edge. Fix X=0 and propagate. Both Y and Z must be 0, contradicting the last constraint. Symmetry covers X=1.",
    prerequisites: "D08.3 domain pruning",
    objective: "Construct a locally consistent contradiction and show where forward checking detects it.",
    title: "Expose a limit of arc consistency",
    prompt: "Three variables on a triangle each take red or blue. Adjacent colors must differ. Prove the instance is arc consistent but impossible and show a forward-checking failure.",
    solution: String.raw`Each color has its opposite at every neighbor, so all arcs have support.

Assigning any first color forces both neighbors to the other color, violating their edge. Both initial choices fail.`,
    label: "Extension",
    time: "15",
    explanation: "Arc consistency checks each neighbor independently. A cycle can demand incompatible supporting values when assignments are combined.",
    example: "A four-cycle alternates red and blue and closes successfully.",
    hints: ["Test each directed edge in isolation.","Fix any vertex and propagate around the cycle."],
    mistake: "Local supports need not coexist in one assignment.",
    exit: "What extra color restores feasibility?",
    criteria: ["Support for every arc","Forced conflict for both colors"]
  },
  {
    id: "D09.P1",
    difficulty: 'Intermediate',
    step: "Expected cost",
    walkthrough: "A false alarm costing 2 risks 2(1−p) when predicting positive. A miss costing 3 risks 3p when predicting negative. Equality occurs at .4. Above it the positive decision costs less on average.",
    prerequisites: "D04.1 posterior probabilities",
    objective: "Derive a decision threshold from error costs and apply it with an explicit tie rule.",
    title: "Choose a cost-sensitive threshold",
    prompt: "A false positive costs 2 and a false negative costs 8. With calibrated p, derive the optimal threshold. Classify .15 and .35 and state a tie rule.",
    solution: String.raw`A positive decision incurs cost 2 only if the true label is negative, so its expected cost is $2(1-p)$. A negative decision misses a positive with probability p and costs $8p$ on average.

Choose positive when $2(1-p)\le8p$, or $p\ge0.2$, counting ties as positive. Thus 0.15 gives negative and 0.35 gives positive. The high cost of a missed positive pushes the threshold below 0.5.`,
    label: "Extension",
    time: "15",
    explanation: "Expected cost weights each possible error by its conditional probability. A threshold is a decision rule layered on top of a probability model.",
    example: "With equal costs the two risks are proportional to p and 1−p. They meet at .5. Making a miss more expensive should move the threshold down.",
    hints: ["Write the cost of each decision.","Set the two costs equal."],
    mistake: "Error costs apply only when a prediction is wrong.",
    exit: "How does doubling false-negative cost move the threshold?",
    criteria: ["Expected costs","Threshold and decisions"]
  },
  {
    id: "D09.P2",
    difficulty: 'Intermediate',
    step: "Prevalence into counts",
    walkthrough: "For 1000 cases with 10% positives, .8 sensitivity catches 80. A .1 false alarm rate adds 90. Precision is 80/170. Recompute the class counts before applying unchanged rates to a new population.",
    prerequisites: "D09.1 precision and recall",
    objective: "Calculate how prevalence changes precision at fixed true and false positive rates.",
    title: "Relate ROC and precision",
    prompt: "At TPR .8 and FPR .1 compute expected precision for prevalence .5 and .01. Explain why a stable ROC point can hide a major operational change.",
    solution: String.raw`Imagine a population of size one with positive proportion p. True-positive mass is 0.8p and false-positive mass is 0.1(1−p). Precision is the first mass divided by their sum.

At p = 0.5 the ratio is 0.4/0.45 = 8/9. At p = 0.01 it is 0.008/0.107 ≈ 0.0748. The same false-positive rate now applies to a much larger negative population, so false alarms dominate.`,
    label: "Extension",
    time: "15",
    explanation: "Recall and false-positive rate condition on truth. Precision conditions on the decision, so it changes with the class mixture.",
    example: "Among 20 true and 5 false alerts precision is .8.",
    hints: ["Imagine 10000 observations.","Multiply each conditional rate by its own class count."],
    mistake: "FPR and one minus precision have different denominators.",
    exit: "What if the false-positive rate were zero?",
    criteria: ["Two prevalence tables","Precision change and explanation"]
  },
  {
    id: "D10.P1",
    difficulty: 'Intermediate',
    step: "Combining paths",
    walkthrough: "For z=a²+a and loss z²/2 at a=1 the upstream derivative is 2. The square path contributes 2×2 and the direct path 2×1, giving 6 together.",
    prerequisites: "D10.1 chain rule",
    objective: "Account for every path from a reused parameter to the loss in one derivative.",
    title: "Differentiate a shared weight",
    prompt: "For y=w²x+w and L=(y−t)²/2 with w=2,x=3,t=10 compute dL/dw and explain every contribution.",
    solution: String.raw`The output is $2^2(3)+2=14$. The residual is 14 − 10 = 4, so the loss sends a derivative of 4 into y.

Write the square as w times w. Differentiating either occurrence leaves wx = 6, and the separate +w contributes 1. Thus $dy/dw=6+6+1=13$. Multiplying by the incoming 4 gives 52.`,
    label: "Extension",
    time: "15",
    explanation: "A parameter reused at multiple graph nodes receives the sum of derivatives through all those paths.",
    example: "For g(a)=a+a+a the derivative is 3 even though there is only one parameter.",
    hints: ["Expand the square as two factors.","Include the direct path to the output."],
    mistake: "Overwriting a gradient loses earlier paths.",
    exit: "How would independent weights change the derivative?",
    criteria: ["Residual and all graph paths","Summed derivative"]
  },
  {
    id: "D11.P1",
    difficulty: 'Intermediate',
    step: "Weighted accumulation",
    walkthrough: "A three-row mean contributes ¾ of the four-row mean. Multiply each mean loss by its row fraction before backward, then step once. With gradients 1 and 5 the result is .75+1.25=2.",
    prerequisites: "D05.2 accumulated gradients",
    objective: "Weight unequal batches so one update reproduces the full mean gradient.",
    title: "Scale unequal microbatches",
    prompt: "Two microbatches have 2 and 6 examples and mean gradients 4 and −2. Recover the global mean gradient and specify backward loss scaling for a single update.",
    solution: String.raw`Recover the gradient sums before averaging. The two examples contribute 2 × 4 = 8 and the six contribute 6 × (−2) = −12. Across all eight the mean is −4/8 = −0.5.

Clear gradients once. Backpropagate the first mean loss multiplied by 2/8 and the second multiplied by 6/8, then take one step. Weighting the two means equally gives +1 and reverses the direction.`,
    label: "Extension",
    time: "15",
    explanation: "Gradients of a sum add. To reproduce a global mean each per-batch mean must be weighted by its fraction of examples, assuming independent per-example losses.",
    example: "Means 1 and 5 on sizes 3 and 1 combine to 2.",
    hints: ["Convert means back into sums.","Use the same weights on scalar losses."],
    mistake: "Stepping between batches changes the weights used for the second derivative.",
    exit: "Why might batch normalization break equivalence?",
    criteria: ["Sample weights","Mean update and accumulation order"]
  },
  {
    id: "D14.P1",
    difficulty: 'Intermediate',
    step: "Border versus noise",
    walkthrough: "For positions 0,.1,.2,1 with radius .11 and minimum count three including self, only .1 is core. Its neighbors 0 and .2 are border. The isolated 1 is noise.",
    prerequisites: "Entry · distances and sets",
    objective: "List radius neighborhoods and classify each point by density and reachability.",
    title: "Compare density neighborhoods",
    prompt: "In one dimension take 0,.1,.2,1,1.1,1.2,3. With DBSCAN radius .11 and min_samples=3 including self, classify core, border and noise points.",
    solution: String.raw`Count the point itself when checking the radius. The neighbors of 0.1 are 0, 0.1 and 0.2. The same pattern holds around 1.1. Those two middle points are core points.

Each endpoint sees only itself and its nearest core point, making 0, 0.2, 1 and 1.2 border points. The isolated point 3 reaches no core point and is noise.`,
    label: "Extension",
    time: "15",
    explanation: "A core point meets the neighborhood count. A border point lies near a core point without meeting the count. Remaining points are noise.",
    example: "At radius .05 a pair separated by .04 each sees two points including itself.",
    hints: ["Count neighbors before assigning clusters.","Check noncore points against core points only."],
    mistake: "Noncore points need not be noise.",
    exit: "Which points become core if min_samples falls to two?",
    criteria: ["Neighborhood counts","Core, border and noise assignments"]
  },
  {
    id: "D14.P2",
    difficulty: 'Intermediate',
    step: "Squared singular values",
    walkthrough: "Singular values measure stretch along perpendicular axes. Squaring gives summed squared projections. With five centered rows and stretches 4 and 2, divide 16 and 4 by four for sample variances 4 and 1. Keeping the first explains .8 and discards squared error 4.",
    prerequisites: "D14.4 PCA projection",
    objective: "Convert singular values into explained variance and rank-one reconstruction error.",
    title: "Connect SVD to variance",
    prompt: "A centered five-row matrix has nonzero singular values 6 and 2. Compute sample covariance eigenvalues, first-component variance fraction and total squared residual of rank-one PCA.",
    solution: String.raw`Sample covariance divides the squared singular values by n − 1 = 4. The two eigenvalues are 36/4 = 9 and 4/4 = 1.

Keeping the larger direction preserves 9/(9 + 1) = 90% of the variance. The total squared reconstruction error uses the discarded squared singular value directly, giving 2² = 4.`,
    label: "Extension",
    time: "15",
    explanation: "For X=UΣVᵀ the covariance is VΣ²Vᵀ/(n−1). Dropping a direction costs its squared singular value in total error.",
    example: "With singular value 3 and ten rows the sample variance is 9/9=1.",
    hints: ["Square before normalizing.","Separate total error from sample variance."],
    mistake: "Dividing total reconstruction error by n−1 reports a different quantity.",
    exit: "What if every input coordinate doubles?",
    criteria: ["Covariance spectrum","Retained fraction and residual"]
  },
  {
    id: "D15.P1",
    difficulty: 'Intermediate',
    step: "One-step improvement",
    walkthrough: "If stopping pays 3 and continuing pays 1 then reaches a state worth 6 at discount .5, continuing once and resuming the old policy yields 4. Compare that with 3 before changing the policy.",
    prerequisites: "D15.1 state values",
    objective: "Evaluate a fixed policy and test a one-step action change against its value.",
    title: "Improve a fixed policy",
    prompt: "At state A stop for 3 or move to B for 1. B returns to A for 2. With γ=.5 evaluate the always-stop-at-A policy at both states, then decide whether a one-step change improves it.",
    solution: String.raw`Evaluate the specified policy first. A stops immediately at 3. From B, earn 2 and then receive A’s discounted value, giving $2+0.5(3)=3.5$.

Try the alternative at A for one step. Moving gives $1+0.5(3.5)=2.75$, below 3. Stopping still maximizes the return. Since B has no other action, the policy satisfies the optimality equations.`,
    label: "Extension",
    time: "15",
    explanation: "Policy evaluation follows the given decisions. Policy improvement tests other actions against the resulting continuation values.",
    example: "A terminal reward 6 one step after zero gives value 1.5 at discount .25.",
    hints: ["Fix A before computing B.","Test the alternative using those fixed values."],
    mistake: "Optimizing while evaluating can hide the original policy value.",
    exit: "How much larger must the move reward be to switch?",
    criteria: ["Fixed policy values","Greedy comparison"]
  },
  {
    id: "D15.P2",
    difficulty: 'Intermediate',
    step: "Chosen versus greedy action",
    walkthrough: "For reward 0 and discount .5, choosing a next action worth 2 gives SARSA target 1. If the best is worth 8, Q-learning targets 4. Multiply the target gap by the common step size to get the update gap.",
    prerequisites: "D15.2 Q targets",
    objective: "Compute two learning targets after exploration and explain the resulting update gap.",
    title: "Distinguish SARSA and Q-learning",
    prompt: "Current Q=1, reward 2, discount .5, step .4. Next action values are 6 and −2 and exploration chooses −2. Compute both updates and explain the gap.",
    solution: String.raw`SARSA uses the action actually chosen. Its target is 2 + 0.5 × (−2) = 1. That matches the current Q, so the update leaves it at 1.

Q-learning uses the largest next value, 6. Its target is 2 + 0.5 × 6 = 5. Moving 40% from 1 toward 5 gives 2.6. The 1.6 gap comes entirely from the different next-action choices.`,
    label: "Extension",
    time: "15",
    explanation: "On-policy TD uses the actual next action to sample future behavior. An off-policy greedy backup uses the maximum regardless of exploration.",
    example: "With a single next action the two targets coincide.",
    hints: ["Hold reward and old estimate fixed.","Only the next-action value differs."],
    mistake: "Exploration does not force the greedy target to use the exploratory move.",
    exit: "When are these backups identical?",
    criteria: ["Separate bootstrap targets","Updates and explanation"]
  },
  {
    id: "D15.P3",
    difficulty: 'Intermediate',
    step: "Geometric error bound",
    walkthrough: "If each sweep changes values at most half as much as the previous one, a current change .2 leaves total possible movement .2+.1+…=.4. After taking that step only .2 remains.",
    prerequisites: "D15.5 contraction inequality",
    objective: "Turn an observed sweep change into error bounds before and after the sweep.",
    title: "Certify a stopping tolerance",
    prompt: "A discounted Bellman sweep at γ=.95 changes V by at most .003 in sup norm. Bound the distance from V to V* and then from TV to V*.",
    solution: String.raw`Let $d=\|V-V^*\|_\infty$. Insert TV between V and the fixed point. By the triangle inequality, d is no larger than the measured change plus the remaining distance after the update.

Contraction bounds the second distance by 0.95d. Thus $d\le0.003+0.95d$, so $0.05d\le0.003$ and $d\le0.06$. After one more update the bound tightens to $0.95(0.06)=0.057$.`,
    label: "Extension",
    time: "15",
    explanation: "A residual measures the change in one update. The remaining distance includes all future changes, bounded by a geometric series.",
    example: "At γ=.5 a residual .1 bounds the old error by .2.",
    hints: ["Insert TV between V and V*.","Use V*=TV* and rearrange."],
    mistake: "The latest change alone is rarely an error certificate.",
    exit: "Why do high discounts require stricter tolerances?",
    criteria: ["Residual inequality","Bounds for both iterates"]
  },
  {
    id: "D16.P1",
    difficulty: 'Advanced',
    step: "Induction across updates",
    walkthrough: "If two units receive identical inputs and weights, their activations match. Equal outgoing weights then transmit equal upstream errors, so both incoming gradients match too. Equal values plus equal changes preserve the premise for the next step. Independent dropout masks could break the argument.",
    prerequisites: "D16.2 gradient formulas",
    objective: "Prove identical units stay synchronized under deterministic updates and propose a remedy.",
    title: "Break hidden-unit symmetry",
    prompt: "Two ReLU hidden units have identical incoming weights, biases and outgoing weights. Prove full-batch deterministic SGD preserves their equality. Give one way to break it. After randomization, one unit has strictly negative preactivations on every training row. Derive its incoming gradients and test whether increasing the learning rate alone revives it under plain SGD without regularization.",
    solution: String.raw`Both compute identical activations, so their outgoing gradients coincide. Equal outgoing weights give equal incoming signals and masks, hence identical incoming gradients. Equal updates preserve equality by induction. Use independent random initial columns.

The ReLU gate has derivative zero on every example, so each incoming derivative and the bias derivative vanish. Any finite learning rate still multiplies zero. Check activation counts and try a small positive bias or a nonzero negative slope.`,
    label: "Extension",
    time: "20",
    explanation: "Permuting identical hidden units leaves the function unchanged. A symmetric gradient update cannot distinguish them without an asymmetric input to the update.",
    example: "Two scalar parameters starting at 3 and receiving the same −.2 update both end at 2.8.",
    hints: ["Compare forward values first.", "Trace the output gradient through each gate separately. Write the derivative of the activation before adjusting the step size."],
    mistake: "Equal hidden activations alone do not force equal backward signals.",
    exit: "Would independent dropout masks preserve the proof?",
    criteria: ["Forward symmetry", "Inductive update and symmetry breaking. Diagnose a silent unit using its gradients."]
  },
  {
    id: "D16.P2",
    difficulty: 'Intermediate',
    step: "Shift cancellation",
    walkthrough: "Replacing z by z+c multiplies every exponential by the same positive factor. In a ratio that factor cancels. For logits (900,899), subtract 900 and evaluate the second loss as 1+ln(1+exp(−1)).",
    prerequisites: "D10.2 logit loss",
    objective: "Evaluate extreme logits safely and prove that a common shift preserves the loss.",
    title: "Stabilize log-sum-exp",
    prompt: "Compute binary cross-entropy from logits (1000,998) for target two without direct large exponentials. Prove shift invariance.",
    solution: String.raw`Subtract the largest logit from both entries to obtain (0,−2). The probability of the second class is $e^{-2}/(1+e^{-2})$.

Taking its negative logarithm gives $2+\ln(1+e^{-2})\approx2.12693$. No large exponential is needed. Adding the same constant c to all logits multiplies every numerator and the denominator by the same $e^c$, which cancels.`,
    label: "Extension",
    time: "15",
    explanation: "A common logit shift lets you exponentiate only nonpositive differences. Compute log probability before rounding.",
    example: "For equal logits (800,800) the shifted pair (0,0) has loss ln 2.",
    hints: ["Subtract the larger logit.","Use log of the sum minus the target logit."],
    mistake: "Subtracting a maximum after exponentiation is too late.",
    exit: "Why can rounding probabilities to zero break the loss?",
    criteria: ["Stable evaluation","Invariance proof"]
  },
  {
    id: "D17.P1",
    difficulty: 'Intermediate',
    step: "Spacing across layers",
    walkthrough: "Start with coverage 1 and spacing 1. A width-3 stride-2 layer sees 3 and advances 2. A width-2 layer now adds one old spacing, reaching 5. Multiply spacing by the new stride only after computing coverage.",
    prerequisites: "D17.1 stride, D17.2 pooling",
    objective: "Track spacing and input coverage through a sequence of spatial layers.",
    title: "Trace a receptive field",
    prompt: "A stride-one 3×3 convolution, stride-two 2×2 pool and stride-one 3×3 convolution act on an image. Compute the interior receptive field and final jump.",
    solution: String.raw`Track the field width r and the input spacing j between neighbors. Start at (1,1). A kernel of width k adds $(k-1)j$ to the field before the stride changes the spacing.

The first convolution gives (3,1). Pooling adds one to the field and doubles the spacing, giving (4,2). The last convolution adds 2 × 2 = 4. The final receptive field is 8 × 8 with jump 2.`,
    label: "Extension",
    time: "15",
    explanation: "Track the spacing j of neighboring features in input pixels. A width-k layer adds (k−1)j to field width before multiplying j by stride.",
    example: "A lone width-5 stride-3 filter sees five pixels and advances three.",
    hints: ["Draw the calculation along one axis.","Use the old jump when enlarging the field."],
    mistake: "Pooling changes the spacing for all subsequent filters.",
    exit: "What would removing pooling do to the jump?",
    criteria: ["Jump recurrence","Final field and spacing"]
  },
  {
    id: "D17.P2",
    difficulty: 'Intermediate',
    step: "Channel sharing",
    walkthrough: "With two inputs and four outputs, dense 3×3 filtering uses 72 weights. Filtering each input once uses 18 and mixing with 1×1 uses 8 more. The savings require outputs to share the same spatial filter per input.",
    prerequisites: "D17.1 filter counts",
    objective: "Quantify the savings from factorizing a convolution and identify a lost degree of freedom.",
    title: "Budget separable filters",
    prompt: "Replace a bias-free 3×3 convolution from 8 channels to 16 with one 3×3 filter per input channel followed by a 1×1 mixing layer. Compare counts and explain a restriction.",
    solution: String.raw`A full convolution learns a 3 × 3 pattern for each input-output pair. That costs 9 × 8 × 16 = 1152 weights.

The depthwise stage learns one pattern per input, costing 9 × 8 = 72. Mixing those results costs 8 × 16 = 128. The total is 200, saving 952. The restriction is that all outputs share the same spatial pattern for a given input channel.`,
    label: "Extension",
    time: "15",
    explanation: "Depthwise convolution processes channels independently. Pointwise convolution recombines them at each position. Factoring the two operations limits the kernels representable.",
    example: "With two inputs and three outputs a pointwise layer uses six weights.",
    hints: ["Count spatial and mixing stages separately.","Compare filters from one fixed input to different outputs."],
    mistake: "A 1×1 layer still mixes all input channels.",
    exit: "When might the cheaper layer reduce expressivity?",
    criteria: ["Two parameter budgets","Restriction on filters"]
  },
  {
    id: "D18.P1",
    difficulty: 'Introductory',
    step: "Normalizing lengths",
    walkthrough: "For query (1,0), vectors (3,4) and (2,0) give dot products 3 and 2. Dividing by their lengths 5 and 2 gives .6 and 1. The ranking reverses because normalization removes length.",
    prerequisites: "D18.1 cosine",
    objective: "Rank candidates under two similarity rules and explain why vector length changes the order.",
    title: "Compare cosine and raw similarity",
    prompt: "For query (1,1), candidates (10,0) and (2,2), rank by dot product and cosine and explain the reversal.",
    solution: String.raw`The dot products are 10 + 0 = 10 and 2 + 2 = 4, so the longer first vector wins.

Cosine divides by both lengths. The first score is $10/(10\sqrt2)=1/\sqrt2$. The second candidate points in exactly the query’s direction, giving cosine 1. Removing the length advantage reverses the ranking.`,
    label: "Extension",
    time: "15",
    explanation: "Cosine divides the dot product by the product of vector norms. Rescaling a nonzero candidate by a positive constant preserves cosine.",
    example: "Vectors (1,0) and (5,0) have cosine one and dot product five.",
    hints: ["Compute the lengths independently.","Cancel the common query length when ranking."],
    mistake: "Magnitude and direction need not agree.",
    exit: "How should a zero vector be handled?",
    criteria: ["Dot and cosine calculations","Ranking reversal"]
  },
  {
    id: "D18.P2",
    difficulty: 'Introductory',
    step: "Order-sensitive feature",
    walkthrough: "“Rain follows wind” and “wind follows rain” both give counts (1,1,1). A linear score with weights (2,0,1) gives 3 for both. The adjacent pair “rain follows” occurs only in the first.",
    prerequisites: "D18.1 token counts",
    objective: "Show why two sentences receive identical bag-of-words scores and design a separating feature.",
    title: "Detect order blindness",
    prompt: "A classifier averages token embeddings with no position information. Prove it gives identical scores to “dogs chase cats” and “cats chase dogs”. Design a distinguishing feature.",
    solution: String.raw`Both sentences contain the same three word vectors. Addition is commutative, so changing their order leaves the sum, and hence the average, unchanged. A deterministic classifier receiving that same average must return the same scores.

Add an indicator for the adjacent pair “dogs chase”. It is one in the first sentence and zero in the second. That single order-sensitive feature distinguishes who is chasing whom.`,
    label: "Extension",
    time: "15",
    explanation: "Aggregation can erase information before a classifier sees it. A richer classifier cannot recover distinctions lost by a many-to-one representation.",
    example: "A count vector gives “red blue” and “blue red” one occurrence of each token.",
    hints: ["Write the two embedding sums.","Find an ordered pair present only once."],
    mistake: "Adding a nonlinear head after identical inputs cannot recover order.",
    exit: "Would a position-specific concatenation distinguish the sentences?",
    criteria: ["Equality proof","Order-sensitive feature"]
  },
  {
    id: "D20.P1",
    difficulty: 'Intermediate',
    step: "Rounding a bound",
    walkthrough: "For two candidates, tolerance .2 and failure budget .1, require 4 exp(−.08n)≤.1. Thus n≥ln(40)/.08≈46.11. Round upward to 47 because 46 still violates the inequality.",
    prerequisites: "D20.1 uniform bound",
    objective: "Find the smallest integer sample size certified by a target risk tolerance.",
    title: "Budget a finite sample",
    prompt: "For a fixed family of 50 classifiers, require uniform absolute risk error at most .05 with failure probability .01 using the two-sided Hoeffding union bound. Find the smallest certified integer n.",
    solution: String.raw`Multiply the two-sided bound by 50 to cover the entire fixed family. With tolerance 0.05 the requirement becomes $100e^{-0.005n}\le0.01$.

Divide by 100 and take logarithms. This gives $n\ge\ln(10000)/0.005\approx1842.068$. Round upward to 1843. This is the smallest integer this bound certifies. A particular problem might need fewer observations.`,
    label: "Extension",
    time: "15",
    explanation: "Sample complexity inverts a probabilistic guarantee. The confidence term enters logarithmically and the error tolerance enters squared.",
    example: "A sufficient real-valued threshold 11.01 requires 12 samples.",
    hints: ["Set the failure bound below δ.","Keep the two-sided factor and round upward."],
    mistake: "Rounding down loses the stated certificate.",
    exit: "What happens when tolerance halves?",
    criteria: ["Failure probability inequality","Integer certificate"]
  },
  {
    id: "D20.P2",
    difficulty: 'Intermediate',
    step: "Variance across fits",
    walkthrough: "If predictions are equally likely 1 or 5 for true conditional mean 2, their mean 3 gives squared bias 1 and variance 4. Mean squared error against that noiseless target is (1+9)/2=5. Independent zero-mean noise adds its variance.",
    prerequisites: "Entry · expectation and variance",
    objective: "Decompose prediction error into bias, variability and observation noise.",
    title: "Decompose squared prediction risk",
    prompt: "At a fixed input the target is 4 plus independent mean-zero noise of variance 2. A fitted predictor outputs 2 or 6 equally often across training sets. Find bias, variance and expected squared test error.",
    solution: String.raw`The average prediction is (2 + 6)/2 = 4, exactly the expected target, so the bias is zero. Both possible predictions lie two units from their mean. Their variance is 4.

Independent mean-zero noise makes the expected cross term vanish. Expected squared error is squared bias plus prediction variance plus noise variance, giving 0 + 4 + 2 = 6.`,
    label: "Extension",
    time: "15",
    explanation: "Subtract and add the mean prediction. Squaring and averaging splits expected error into squared bias, training variability and irreducible noise when errors are independent and centered.",
    example: "A constant prediction 7 for noiseless truth 5 has bias 2, variance 0 and squared error 4.",
    hints: ["Average over training sets first.","Separate the fresh observation noise."],
    mistake: "An unbiased predictor can still have large error.",
    exit: "How would averaging two independent predictors change the variance term?",
    criteria: ["Mean prediction and bias","Variance and noise decomposition"]
  },
  {
    id: "D21.P1",
    difficulty: 'Intermediate',
    step: "Backpointers",
    walkthrough: "If two routes deliver .12 and .08 to one state, filtering keeps .20. Viterbi keeps .12 and records its parent. A shared next factor .5 gives .10 versus .06. Follow stored parents from the best final state to reconstruct the sequence.",
    prerequisites: "D21.3 forward messages",
    objective: "Recover the highest-mass state sequence and compare its mass with the evidence.",
    title: "Recover a most likely path",
    prompt: "Two states A,B start equally likely and stay with probability .9. First observation likelihoods are (.8,.2), second (.3,.7). Find the most probable two-state path and compare its joint mass to total evidence.",
    solution: String.raw`For a path, multiply the starting probability, first observation likelihood, transition probability and second observation likelihood. For AA this gives $0.5(0.8)(0.9)(0.3)=0.108$.

The other three products are AB = 0.028, BA = 0.003 and BB = 0.063. Maximizing selects AA. Summing instead gives evidence 0.202, because the observations could have occurred along any of the four paths.`,
    label: "Extension",
    time: "15",
    explanation: "Viterbi retains the largest path mass ending at each state and stores the predecessor. Forward filtering sums those masses instead.",
    example: "Two incoming masses .1 and .25 give max .25 but sum .35.",
    hints: ["Enumerate the four ordered pairs.","Include transitions between successive emissions."],
    mistake: "Greedy local emission choices can ignore unlikely switches.",
    exit: "How would a lower stay probability affect the answer?",
    criteria: ["Four path masses","Best path and evidence"]
  },
  {
    id: "D21.P2",
    difficulty: 'Intermediate',
    step: "Table scope",
    walkthrough: "Multiplying f(A,B) and g(B,C) creates eight entries for binary variables before summing B leaves four. Eliminating A first turns f into a two-entry table on B. Count variables in the largest product even if its output is small.",
    prerequisites: "D21.4 elimination",
    objective: "Compare the largest dense tables required by two elimination orders.",
    title: "Quantify elimination cost",
    prompt: "Binary center H has five binary children with no observed evidence. Compare the largest joined table before summation when eliminating H first versus eliminating all children first. Assume dense factors and no simplification.",
    solution: String.raw`Joining all child tables with the prior covers six binary axes, or 64 entries.

Each leaf-first join has only H and that leaf, four entries. Subsequent unary factors over H stay small.`,
    label: "Extension",
    time: "15",
    explanation: "The scope of a joined factor is the union of participating variable sets. A dense binary table doubles in size for each additional axis.",
    example: "A factor over three binary variables stores eight cells.",
    hints: ["Draw the star and mark which factors touch H.","Count axes before removing the eliminated variable."],
    mistake: "Counting only the final marginal misses peak memory.",
    exit: "Why can two elimination orders give identical answers at different costs?",
    criteria: ["Joined scopes","Both peak table sizes"]
  },
  {
    id: "D22.P1",
    difficulty: 'Intermediate',
    step: "Quantifying over states",
    walkthrough: "If two estimates are both below a cost of 6, their maximum stays below 6. Values 4 and 5 sum to 9. To generalize, replace 6 by the actual remaining cost at an arbitrary state and test the inequality there.",
    prerequisites: "D08.1 admissibility",
    objective: "Prove a guarantee for a maximum and construct a graph where addition fails.",
    title: "Combine admissible heuristics",
    prompt: "Prove that the maximum of two admissible heuristics remains admissible. Refute the same claim for their sum using a two-edge graph.",
    solution: String.raw`Both estimates are at most the true remaining distance so their larger value is too.

On S→A→G with unit edges, take both estimates equal to exact distance. Their sum at S is 4, exceeding 2.`,
    label: "Extension",
    time: "15",
    explanation: "An admissible estimate is a lower bound on remaining cost. Two lower bounds may account for the same necessary steps.",
    example: "If the true cost is 9, estimates 5 and 7 each fit under it but total 12.",
    hints: ["Compare each candidate to the same upper limit.","Try two copies of an exact heuristic."],
    mistake: "Adding bounds may count the same work twice.",
    exit: "What extra condition could justify addition?",
    criteria: ["Maximum proof","Concrete sum counterexample"]
  },
  {
    id: "D22.P2",
    difficulty: 'Advanced',
    step: "Propagation after closure",
    walkthrough: "Suppose a closed state at cost 7 has already offered a goal at 10. A later route reaches the state at 4. Its outgoing edge still costs 3, so reopening can offer 7. Merely rewriting the parent leaves the old goal cost stale. Permanent closure relies on a consistent estimate making first expansion final.",
    prerequisites: "D08.1 reopening",
    objective: "Trace two closure policies and identify where a cheaper path can be lost.",
    title: "Force an A* reopening",
    prompt: "Arcs S→A(4), S→B(2), B→A(1), A→G(4). Use h(S,A,B,G)=(0,0,5,0). Compare A* with permanent closure and with reopening. Stop on goal pop.",
    solution: String.raw`A pops at f=4 and generates G costing 8. B pops at 7 and offers A at g=3.

Permanent closure discards this and returns 8. Reopening A improves G to 7. h(B)=5 is exact but violates 5≤1+0.`,
    label: "Extension",
    time: "15",
    explanation: "An admissible heuristic can still drop by more than an edge cost. A previously expanded state may later receive a better path. Reopening lets that decrease reach descendants.",
    example: "A state expanded at cost 8 and later reached at 5 can lower an outgoing route of cost 10 to 7.",
    hints: ["Trace the first pop of A.","Compare the new cost via B against the closed record."],
    mistake: "Treating admissibility as consistency loses valid improvements.",
    exit: "Which one edge violates consistency?",
    criteria: ["Two search traces","Inconsistent edge and cost loss"]
  },
  {
    id: "D24.P1",
    difficulty: 'Olympiad',
    step: "Permutation action on both axes",
    walkthrough: "Imagine swapping two tokens. Each token asks a question as a row and offers a key as a column. Both labels move. A permutation matrix P has a single 1 in each row and column. Multiplying by P on the left moves rows. Multiplying by Pᵀ on the right applies the same reordering to columns.\n\nTry the swap on a score matrix with rows [1,2] and [3,4]. Swapping rows gives [3,4] and [1,2]. Swapping columns gives [4,3] and [2,1]. Row softmax divides each exponential by the row total. Reordering entries preserves that total. Where does the largest weight move?\n\nNow use two rows of zero scores. A causal mask blocks future positions with −∞. The weights become [1,0] and [½,½]. Swap the tokens while keeping the mask fixed. Which token now has access to both values?",
    prerequisites: "D24.1 matrix attention",
    objective: "Prove how reordering tokens affects attention and test whether the proof survives a causal mask.",
    title: "Show an attention permutation law",
    prompt: "For a permutation matrix P, prove unmasked self-attention without positional signals satisfies attention(PX)=P attention(X) under shared linear projections. What breaks with a fixed causal mask?",
    solution: String.raw`Q,K,V acquire left factor P. Scores become PSPᵀ. Row softmax permutes rows and columns accordingly. Multiplying by PV cancels PᵀP, leaving P times the old output.

With zero query and key projections and scalar values [2,6], a fixed causal mask gives [2,4]. Swapping the inputs gives [6,4], whereas swapping the original output gives [4,2]. The identity can be recovered if the mask is permuted on both axes too.`,
    label: "Extension",
    time: "30",
    explanation: "Equivariance means permuting inputs permutes outputs in the same way. A row-wise normalization commutes with renaming entries within each row.",
    example: "Swapping two logits swaps their two softmax weights without changing the denominator.",
    hints: ["Track the transpose on the key projection.","Use PᵀP=I only after normalizing."],
    mistake: "Equivariance does not mean the output stays fixed.",
    exit: "What if the mask is also permuted?",
    criteria: ["Permuted scores and normalization","Output identity and mask exception"]
  },
  {
    id: "D24.P2",
    difficulty: 'Intermediate',
    step: "Mixture weights",
    walkthrough: "If half the group is positive, true positive rate .6 and false positive rate .2 imply selection .5×.6+.5×.2=.4. With only a quarter positive it falls to .3 despite unchanged conditional rates.",
    prerequisites: "D24.3 group rates",
    objective: "Separate rate equality from the consequences of a deployment decision.",
    title: "Audit a fair-looking allocation rule",
    prompt: "A tutoring program offers places to predicted positives. Of 100 applicants each, 20 in A and 60 in B actually need help. Both groups have TPR .8 and FPR .1. Compute selection rates and their A−B difference. Does equal opportunity guarantee parity? Count missed applicants in each group. Design an appeal and name one outcome to monitor.",
    solution: String.raw`In A, 20 people need help. The program selects 0.8 × 20 = 16 of them and 0.1 × 80 = 8 others. That is 24 selections and 4 missed applicants who need help.

In B, the corresponding counts are 48 and 4, giving 52 selections and 12 misses. The selection rate difference A − B is 0.24 − 0.52 = −0.28.

Both groups have the same true-positive rate, but different proportions need help. Equal opportunity therefore does not guarantee selection parity. Offer a confidential educator review before places are finalized and monitor how often missed cases are corrected in each group.`,
    label: "Extension",
    time: "15",
    explanation: "Total selection mixes true-positive and false-positive rates weighted by prevalence and its complement. Equal conditional rates can produce unequal marginal rates.",
    example: "With equal rates .5 for both truth classes every mixture selects half.",
    hints: ["Count positives and negatives separately.","Add expected true and false selections."],
    mistake: "Equal TPR controls only the positive stratum.",
    exit: "Why might measuring only successful appeals underestimate missed need?",
    criteria: ["Selection rates, signed gap and base-rate explanation", "Missed applicants, feasible appeal and measurable outcome"],
  }
]
