# Independent checks for the written keys

Use this instructor reference after an attempt. The witnesses below check the reasoning under the existing rubric. A different construction or proof earns the same credit when it establishes the same claim under the stated assumptions. The [field calculations](key-evidence.mjs) recompute the numerical fields without consulting the solution strings. The [full inventory](KEYS.md) includes open responses, code tests and retry prompts. A task asking the learner to choose a previous error, external paper or project has no single fixed answer.

## D01–D06

| Exercise | Independent check |
| --- | --- |
| D01.1, D02.3, D26.1 | With column parameters and n rows, perturb by a column v. The linear term of the average squared loss plus the ridge penalty is 2vᵀ[Xᵀ(Xw−y)/n + λw]. The quadratic term is ‖Xv‖²/n + λ‖v‖² ≥ 0. Exclude an intercept by zeroing that penalty coordinate. D01 at the origin gives −4 and −10/3. For half the unaveraged loss remove 2 and n. D13 has Hessian 2I and exact fit (1,1). D26 gives diagonal curvature (2,5) and optimum (.5,.8). Strict positivity on every nonzero direction guarantees uniqueness. |
| D01.2, D01.3 | Frontier priorities after S are 7 and 4. B leads to C at 4, then G at 5. Every edge has nonnegative cost plus heuristic difference. For the offline proof, centering at the mean kills the cross term, leaving variance plus the squared distance from the mean. Finite second moment suffices. |
| D01.P1–P5 | A+B earns 8 within 15 minutes. C cannot be paired. Factor t(t−1) and use 1/2 as a counterexample. The surviving predictions alone cannot identify the split. Floor 45/6 to 7 and test 8. The stale variable y is 12 instead of 21, giving 19 instead of 28. |
| D02.2, D02.P1–P2 | Differentiate log(1+exp z)−yz to get sigmoid(z)−y. With the given x the weight and bias steps bring the logit to .6, decreasing loss for label one. For the quadratic, multiplication by 1−6η must shrink magnitude, so 0<η<1/3. Zero fixes the iterate and 1/3 flips its sign. For the absolute penalty the unique optimum is max(2−λ,0). At zero the subgradient interval [−2−λ,−2+λ] contains zero exactly for λ≥2. |
| D04.P2 | The product of odds has log ln(3/2)+400 ln(10/9)≈42.55. Choose A. Computing separate products first risks rounding both to zero. |
| D03.P1, P3, P5 | At 0 and 1 the quadratic form on (1,−2) is −3. Conflicting labels require slacks summing to at least 2, attained precisely for scores in [−1,1]. For concentric circles average each antipodal pair. The common intercept would need both signs. Squared radius minus 2 separates them. |
| D03.P6–P7 | Binary incidence rows 110, 011, 111 have Gram rows (2,1,2), (1,2,2), (2,2,3). Every quadratic form is a squared norm. Scaling distances by 100 requires dividing γ by 10,000. Unit displacements on scaled and unscaled axes force incompatible values if only one axis changes. |
| D06.P1, P5 | Three positive people cannot occupy four disjoint validation folds, even though independent rows allow 3 positives and 12 negatives per fold. A refitted encoder moves rail from weight 3 to −2. Freeze the vocabulary and define unknown-category behavior. |

## D07–D13

| Exercise | Independent check |
| --- | --- |
| D07.1–3 | Propagate P then Q then R to contradict ¬R. The disjunction-to-conjunction implication fails on (true,false) and holds on (true,true). Instantiate the student rule at Ada. An existential witness could be another person. |
| D07.P1–P4 | Negation gives one student who reads no books. A single student reading one of two books separates this from an unread book. Match x=A,y=B with repeated A. Distinct endpoints conflict. Taking only A true refutes the invalid rule. Negate one pivot to repair it. Resolve P(a) to Q(a) then R(a), retaining a in both substitutions. |
| D07.P5–P6 | When the station runs without mains both battery literals must hold. Otherwise both clauses are satisfied by ¬R or M. One battery alone falsifies the weaker replacement's equivalence. The occurs check reduces to y=f(g(y)), adding two nodes to a finite term. With fresh z use x=g(y), z=f(g(y)). |
| D08.P3–P4, P7 | MAX compares 6, min(9,x), 4. There is a tie only at x=6. For x=7 the last branch cuts after 4. A two-color triangle has support on each edge, but either initial assignment forces equal neighbors. Reduced edge costs are nonnegative exactly under consistency. The potential terms telescope to a fixed endpoint difference. The example gives 1 and 0. |
| D09.P1, P3, P7, D12.P1 | Equate false-positive cost times (1−p) and false-negative cost times p. Both cost pairs give a threshold of .2. Either action is optimal at the tie. At risk .25 inspection costs 2.25 against 3 for skipping. Equal and support-weighted F1 give .5 and .74 with gains .05 and .01. Changing prevalence alone shifts accuracy from .81 to .915 while balanced accuracy remains .775. |
| D10.3 | A sigmoid derivative is at most 1/4 and approaches zero in saturation. The chain multiplies these factors and the weights, so gradients can vanish when the factors shrink the product. An inactive ReLU gives zero, an active one gives one. Specify a convention at the kink. |
| D12.P2–P3 | Connected components have 3, 2 and 1 records. Separate the largest from the other two. Splitting a from b leaks vehicle 2. Flagged imputation yields 0, −3, 8, −3. A true zero and a missing entry coincide without the flag. |
| D15.P9, D15.P1, P4 | The returning branch has value 1+.25V. Substituting terminal value 4 gives 2, confirming the terminal choice. In the two-state example B is worth 3.5, so moving is worth 2.75 against 3. In the wait example the geometric return is 5. Exiting gives 7 and waiting once before exit gives 6.2, so further improvement stops. |
| D20.P8 | Linearity alone gives p. Sum n variances p(1−p), use zero pairwise covariances and divide by n². Apply Markov to the squared centered mean at ε² for ε positive. Cap at probability one. |
| D13.8–9 | For a 23:00 departure, the direction is (0.9659, −0.2588). For depot A the training offsets average 0.5, and its own offset is −1. Product MAE is therefore 1.5. B and C give 0 and 1.5. The additive residuals alternate by 2 before the offset, giving MAE 2 in each fold. |
| D13.10 | At new-site share p the gain is 2(1−p)−3p. It vanishes at 40% and is negative at 60%. |

## D14–D21

| Exercise | Independent check |
| --- | --- |
| D14.5, D14.P5–P6 | Normalize prior times density, maximize the tight expected log bound using weighted means and mass fractions. The prior multiplier sums to n. Exact updates cannot lower likelihood, although the optimum can be local. Symmetry gives m′=tanh(m), hence .4621 and .4318. A PCA sign flip negates the coordinate and preserves the reconstruction (3.8,3.4), squared error 16. The shared border has three neighbors including itself and joins the cores only at the lower threshold. |
| D15.5, D15.P3, P7 | The gap between maxima is bounded by the largest action gap. Taking an expectation cannot increase the sup norm, leaving factor γ. For γ below 1 a fixed point is unique and repeated backups converge. Sum the residual series to get .003/.05=.06 and .057 after one sweep. At the dock compare 9p−4 with 1. The tie is at 5/9 and charge belongs in the state. |
| D16.P1–P4 | Equal incoming and outgoing parameters yield identical activations and identical gradients. Induct over deterministic steps, assuming identical optimizer state. Common logit shifts cancel after normalization. For (1000,998) the second-class loss is 2+ln(1+exp(−2)). The kink-crossing centered difference is .7 versus 1 on the smaller interval. The three-class last-label loss is 1000+ln(2+exp(−1000)). |
| D17.2 | Take the maximum or sum divided by four within each block. Reading blocks in row order gives 6, 8, 14, 16 for max pooling and 3.5, 5.5, 11.5, 13.5 for average pooling. |
| D18.P2, P6 | Addition commutes, so mean embeddings lose order. An ordered subject or bigram separates the sentences. Four within-message bigrams remain. Joining adds melts→water and freezes→ice. |
| D19.P2–P3 | A site-only rule gets 180 of 200 correct, then 100 under equal rates. Change tags holding content fixed. Independent sampling gives Σpᵢ²=.46 or 92 expected matches. Bound each pᵢ by the largest probability in one factor, then sum. |
| D20.1–2, D20.P1, P4, P6, D26.4 | Apply both tails and sum over the fixed hypothesis set. Solve 2M exp(−2nε²) ≤ δ, rounding a required count upward. Intervals realize all four binary labelings of two ordered points, but miss 101 on three. Complemented intervals miss 010. Right thresholds miss 10 on two. For the geometric budget sum failure indicators and take increasing unions for the infinite claim. Independence between tests is unnecessary. |
| D21.P3, P5–P6 | In B's conditional, only P(B given A) and P(C given B,D) survive normalization. The blanket is A,C,D. For the binary star, eliminating H first materializes 16 entries versus a peak of 8 with A first. The three forward scales multiply to .01. With resets, log likelihood is 200 ln(.01). The normalized vector always sums to one. |

## D22–D27

| Exercise | Independent check |
| --- | --- |
| D22.1, D22.5, D22.P1 | Each axis move changes Manhattan distance by at most one. An unobstructed monotone route attains it. The key, unlock and move dependencies force three operators under the stated model. The maximum of lower bounds stays below the distance. Two exact bounds on a length-two route sum to four and exceed it. |
| D22.P4, P8–P9 | Two prints require a reload between them. Ignoring deletes removes exactly that need. With an optimal frontier witness, g+2h ≤ 2C*−g ≤ 2C*. The goal pops at 7 before priority 9 although optimum is 5. A perfect forecast permits ignoring it, so value cannot drop. Choosing by weather gives 8 versus 6, a difference of 2. |
| D24.P1, P5, P6, P8 | Permuting tokens conjugates scores and row-softmax by the permutation. The inverse cancels against permuted values. A fixed triangular mask need not commute. The removed row is 60−44=16. A width-two composition has rank at most two, sufficient on a plane using basis coordinates but insufficient for four basis vectors. Identity factors work at full width. Both neighboring sums equal 12, becoming 5 if the hidden token is zeroed before mixing. |
| D26.1, D26.P1–P2 | See the curvature check above. Sixteen individual errors support at most eight majority errors. Pair-only counts AB=1, AC=3, BC=4 attain the bound. If the first set has size s, then s≥M/2. One optimum set adds at least (M−s)/2. If one was selected the other covers the remaining optimum. Thus coverage is at least 3M/4. |
| D26.P3–P6 | Expanding with uᵀu=1 gives P²=P and Pu=0. Orthogonal vectors are unchanged. Joint cells t, .7−t, .6−t, t−.3 are all nonnegative exactly for .3≤t≤.6. Dividing by ln(.8) reverses the inequality. Step 10 still exceeds .5, step 11 passes. Pairs (1,5) and (3,5) collide even with a maximizing index. |
| D27.P1, P3–P4 | Weight group means by counts to obtain 5 instead of 6.5. Expanding the ordered pair sum gives 2nΣxᵢ²−2(Σxᵢ)². Halve it because the diagonals vanish and each unordered pair appears twice. Both sides give 6 on [0,1,2]. Validate a temporary sibling completely before atomic replacement, preserving the prior file after an interrupted write. |

No fixed-answer discrepancy emerged in these checks. Numerical acceptance, including equivalent fractions, sign conventions, rounding and rejection of malformed entries, runs in `node curriculum.test.mjs`. These checks do not certify arbitrary student proofs or code.
