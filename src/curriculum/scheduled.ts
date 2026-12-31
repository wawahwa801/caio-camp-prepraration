import type {Exercise} from './exercise'

export const scheduled: Exercise[] = [
  {
    id: "D01.1",
    difficulty: 'Introductory',
    step: "Averaging derivatives",
    walkthrough: "For rows (1,2) and (2,1) at zero slope and intercept, predicted minus actual gives −2 and −1. Average twice the residuals to get −3 for the intercept. Multiply each term by its input before averaging to get (−4−4)/2=−4 for the slope.",
    prerequisites: "Entry · basic gradients",
    objective: "Derive both mean squared error derivatives and explain their signs at the origin.",
    title: "Differentiate a residual",
    label: "Priority",
    time: "25",
    prompt: "Without notes, derive the gradient of L(w,b)=(1/3) Σ_i (wx_i+b−y_i)^2 on the points (0,1),(1,2),(2,2). Evaluate the gradients at w=0,b=0. Explain your sign convention.",
    solution: String.raw`Use prediction minus target for the residual, $e_i=wx_i+b-y_i$. At the origin every prediction is zero, so the residuals are −1, −2 and −2.

Differentiating a square gives $2e_i$ times the rate at which the residual changes. Increasing the slope by one changes prediction i by $x_i$. The first point has x = 0, so it contributes nothing to this derivative.

$\frac{\partial L}{\partial w}=\frac23\sum_i e_i x_i=\frac23(0-2-4)=-4$.

Increasing the bias by one moves every prediction up by one. Thus $\frac{\partial L}{\partial b}=\frac23(-1-2-2)=-\frac{10}{3}$.

Both signs make sense. All three predictions are too low, and subtracting these negative derivatives increases both parameters.`,
    explanation: "Squaring removes the sign of an error. Differentiating brings the signed residual back. Each weight derivative also picks up the input multiplying that weight, whereas changing the intercept shifts every prediction equally.",
    example: "For x=3 and prediction 4 against target 6, e=−2. The derivatives of e² are 2e·3=−12 and 2e=−4.",
    hints: ["Make a row for each residual.","Sum e and ex separately before averaging."],
    mistake: "Dropping the factor two changes the update size.",
    exit: "Which derivative gets no contribution from x=0?",
    criteria: ["Residual signs","Two derivative sums"]
  },
  {
    id: "D01.2",
    difficulty: 'Intermediate',
    step: "Frontier tie",
    walkthrough: "From S reach A for 1 and B for 2. Estimates 2 and 1 tie at total 3, so pop A first alphabetically. A offers a goal at 5. B still ranks ahead and improves the goal to 3. Pop it and trace its parents back through B. For each edge check that the estimate drops by at most its cost.",
    prerequisites: "Entry · priority queues and path costs",
    objective: "Trace queue removals, recover a cheapest path and test consistency on each edge.",
    title: "Trace a priority queue",
    label: "Core",
    time: "30",
    prompt: "Trace A* on S→A cost 2, S→B cost 1, A→G cost 5, B→C cost 2, C→G cost 2. Heuristics h(S)=3,h(A)=5,h(B)=3,h(C)=1,h(G)=0. Break ties alphabetically. List pop order and optimal path; state whether h is consistent.",
    solution: String.raw`Order the queue by $f=g+h$, where g is the cost already paid and h estimates what remains. Pop S at 3. A enters at 2 + 5 = 7 and B at 1 + 3 = 4.

Pop B. Reaching C costs 1 + 2 = 3, so C enters at 3 + 1 = 4. Pop C and reach G for 3 + 2 = 5. G now ranks ahead of A, so pop G and stop.

The pop order is S, B, C, G. Following the parent links gives S → B → C → G for cost 5. The alternative through A costs 7.

Consistency means $h(u)\le c(u,v)+h(v)$ on every edge. From S the checks are 3 ≤ 7 and 3 ≤ 4. From A, B and C they are 5 ≤ 5, 3 ≤ 3 and 1 ≤ 2. All five pass.`,
    explanation: "A* orders pending states by f=g+h, the cost already paid plus an estimate of what remains. Replace a path only on strict improvement. Stop when the goal leaves the queue. Consistency limits the drop in h across every edge to its cost.",
    example: "If a cost-3 edge takes h from 6 to 2, the estimate falls by 4. That edge violates consistency by 1.",
    hints: ["Keep separate g and f columns.","Compare both branches after each pop and test each edge inequality."],
    mistake: "Stopping at first discovery can accept an expensive goal.",
    exit: "Can a node with smaller g have larger f?",
    criteria: ["Frontier and pop order","Path cost and edge checks"]
  },
  {
    id: "D01.3",
    difficulty: 'Intermediate',
    step: "Partial proof boundary",
    walkthrough: "Suppose you claim that 3.5 minimizes the expected absolute error when guessing a fair die roll. Pairing opposite faces shows the mean is 3.5. That calculation alone leaves the claim open. To finish it, compare the slopes of the expected error between consecutive faces.\n\nFor your task, E[X] is a probability-weighted average. A finite second moment means E[X²] is finite. Mark the last equality you can justify and name the assumption it uses.",
    prerequisites: "Entry · algebra and expectation",
    objective: "Document a partial proof, isolate the missing step and propose a way to verify it.",
    title: "Earn partial proof credit",
    label: "Extension",
    time: "35",
    prompt: "Open one official IAIO scientific problem you have NOT seen. Work strictly for 25 minutes. Write: (i) the exact part attempted; (ii) partial result; (iii) missing lemma or concept; (iv) how you would verify. Create a 0–3 confidence rubric. Use R12 or this offline alternative. For any random variable with finite second moment, prove the constant minimizing E[(X−c)²] is E[X]. Record the chosen part and confidence in your answer.",
    solution: String.raw`For the offline proof, let $\mu=E[X]$. Split the error into a random part and a constant part by writing $X-c=(X-\mu)+(\mu-c)$.

Expand the square. The cross term has expectation $2(\mu-c)E[X-\mu]=0$ because deviations from the mean average to zero.

This leaves $E[(X-c)^2]=\operatorname{Var}(X)+(\mu-c)^2$. Changing c cannot change the variance. The square is smallest only at $c=\mu$. Moving one unit away raises the loss by exactly one.

For an official problem, record the problem number, part attempted, strongest justified step and first missing fact. Say how you would check that fact. Score 0 for no progress, 1 for a correct setup, 2 for a proved intermediate result and 3 for a complete argument.`,
    explanation: "Start with a precise claim, identify the quantifiers and write the smallest useful consequence of the assumptions. A counterexample refutes a universal claim. One successful example alone cannot prove it.",
    example: "To challenge the claim that every mean is a possible outcome, use an equally likely 0 or 2. The mean is 1, which never occurs. A single counterexample finishes this argument.",
    hints: ["Record the exact statement before attempting a proof.","Identify the first unsupported implication and a way to test it."],
    mistake: "An unexplained confidence number cannot locate a gap.",
    exit: "Which single lemma would finish your argument?",
    criteria: ["Source and proved progress","Blocker and verification scale"]
  },
  {
    id: "D02.1",
    difficulty: 'Intermediate',
    step: "Matrix multiplication and transpose",
    walkthrough: "Each output entry sums a row times a column. For X with rows [1,2] and [1,3], weights [2,1] give predictions [4,5]. A transpose swaps rows and columns, so for residuals [1,−2], Xᵀr gives [1−2,2−6]=[−1,−4]. Multiply by 2 divided by the row count to average the squared-loss gradients.",
    prerequisites: "D01.1 residual gradients",
    objective: "Compute a matrix gradient and interpret the updated slope and intercept.",
    title: "Take a matrix gradient step",
    label: "Priority",
    time: "25",
    prompt: "For X=[[1,1],[1,2],[1,3]], y=[1,2,2], w=[0,0], L(w)=||Xw−y||²/3. Compute ∇L and one gradient step with η=0.05. Interpret w as intercept and slope.",
    solution: String.raw`The first column of X is all ones, so its weight is the intercept. The second column contains 1, 2 and 3, so its weight is the slope. At zero weights the residual vector is (−1, −2, −2).

The derivative of each squared error supplies a factor of two. Average over three rows and multiply by the transposed design matrix to collect contributions to each weight.

$\nabla L=\frac23X^\top(Xw-y)=\frac23(-5,-11)=(-10/3,-22/3)$. The −11 comes from −1 − 4 − 6.

Subtract 0.05 times the gradient. The new intercept is 1/6 and the slope is 11/30. Substituting x = 1, 2, 3 gives approximately 0.5333, 0.9000 and 1.2667.`,
    explanation: "For residual vector r=Xw−y, changing coordinate j perturbs r along column j of X. The derivative of the mean square is 2 times that column dotted with r, divided by the row count. Stack these derivatives and subtract a scaled gradient.",
    example: "With one row [1,4], target 3 and zero weights, the gradient is [−6,−24]. At step size .01 the new prediction is .06+4(.24)=1.02.",
    hints: ["Check which dimension the transpose must return.","Subtract the scaled gradient from the old vector simultaneously."],
    mistake: "Updating one coordinate before computing the other changes the gradient.",
    exit: "Why is the first column all ones?",
    criteria: ["Residual and transpose product","Updated vector and interpretation"]
  },
  {
    id: "D02.2",
    difficulty: 'Intermediate',
    step: "Differentiating the sigmoid",
    walkthrough: "For score z, p=1/(1+exp(−z)) has slope p(1−p). A positive label costs −ln p, giving slope −(1−p) in z. At x=1 and zero parameters both gradients are −.5. A .1 step gives score .1, so p increases and loss falls.",
    prerequisites: "D01.1 residual differentiation",
    objective: "Derive both logistic loss derivatives and test whether one update lowers the loss.",
    title: "Derive a logistic update",
    label: "Core",
    time: "30",
    prompt: "For binary logistic regression with a single example x=(2,−1), y=1, w=(0,0), b=0, derive cross-entropy gradients with respect to w,b, and calculate one η=0.2 update. Check whether loss decreases.",
    solution: String.raw`The score $z=w^\top x+b$ starts at zero. Its sigmoid is 0.5. Because y = 1, the loss is $-\ln p$.

Differentiate through the sigmoid. Multiplying $-1/p$ by $p(1-p)$ gives $p-1=-0.5$. Each weight changes z in proportion to its feature, while the bias changes z one for one.

Thus $\nabla_w L=-0.5(2,-1)=(-1,0.5)$ and $\partial L/\partial b=-0.5$. Subtract 0.2 times each derivative to get w = (0.2, −0.1) and b = 0.1.

The new score is 0.4 + 0.1 + 0.1 = 0.6. The probability of the correct class rises to 0.6457 and the loss falls from about 0.6931 to 0.4375.`,
    explanation: "Write p=1/(1+exp(−z)) and loss −y ln p−(1−y) ln(1−p). Its derivative in p is (p−y)/(p(1−p)). Multiplication by the sigmoid derivative cancels the denominator. Differentiate z=w·x+b last.",
    example: "At p=.8 with y=0, increasing the logit increases loss at rate .8. A feature of −3 therefore has weight derivative −2.4.",
    hints: ["Compute the initial logit first.","Recompute the probability using both the new weight and bias."],
    mistake: "A decreasing logit helps only when the target is zero.",
    exit: "When does the logit derivative approach zero?",
    criteria: ["Chain rule and bias","New loss versus original"]
  },
  {
    id: "D02.3",
    difficulty: 'Advanced',
    step: "Directional curvature",
    walkthrough: "The Hessian collects second partial derivatives. Along a direction d, curvature is dᵀHd. A twice differentiable function is convex if this is nonnegative everywhere. For (u−v)²+2v² it is 2(a−b)²+4b² along (a,b), positive for every nonzero direction. Removing the penalty leaves (1,1) flat. Convexity alone cannot guarantee uniqueness.",
    prerequisites: "D02.1 matrix gradients",
    objective: "Prove convexity from curvature and explain how excluding the intercept changes the penalty.",
    title: "Certify convexity",
    label: "Extension",
    time: "35",
    prompt: "Derive the L2-regularized linear-regression gradient for L=||Xw−y||²/n + λ||w||², and prove convexity for λ≥0. What changes if the intercept is not regularized? Provide a numerical gradient check idea.",
    solution: String.raw`Let $r=Xw-y$. Changing weight j changes each residual by the corresponding entry in column j. Differentiating the mean squared residual and the penalty separately gives $\nabla L=\frac2n X^\top r+2\lambda w$.

Differentiate again to get the Hessian $H=\frac2n X^\top X+2\lambda I$. To test convexity, measure the curvature along an arbitrary direction v.

$v^\top Hv=\frac2n\|Xv\|^2+2\lambda\|v\|^2\ge 0$. Both terms are nonnegative for λ ≥ 0, so the loss is convex.

To leave the intercept unpenalized, use $D=\operatorname{diag}(0,1,\ldots,1)$ in place of I. The gradient penalty becomes $2\lambda Dw$ and the same nonnegativity argument applies.

Check coordinate j by moving just that weight up and down by $h=10^{-5}$. Compare the loss difference divided by 2h with gradient entry j. Include the intercept in this check.`,
    explanation: "A twice differentiable loss is convex if its curvature along every line is nonnegative. Test that with vᵀHv. Ridge adds quadratic curvature in penalized directions. L1 instead has a corner at zero and uses subgradients there.",
    example: "For f(u,v)=(u+v)² the direction (1,−1) is flat. Adding u²+v² raises curvature even along this direction.",
    hints: ["Differentiate the squared penalty coordinate by coordinate.","Rewrite the Hessian quadratic form as norms and zero the intercept penalty if excluded."],
    mistake: "Nonnegative curvature need not give a unique minimizer.",
    exit: "When does a null direction survive regularization?",
    criteria: ["Gradient and Hessian proof","Intercept and finite difference"]
  },
  {
    id: "D03.1",
    difficulty: 'Intermediate',
    step: "Quadratic form expansion",
    walkthrough: "For two feature vectors u,v, multiply their pairwise dot-product table by [a,b] on the right and its transpose on the left. The result a²(u·u)+2ab(u·v)+b²(v·v) equals (au+bv)·(au+bv). Positive semidefinite means this quantity is never negative.\n\nTry inputs 0 and 2 with K(x,z)=1+xz. The four pairings are 1+0×0, 1+0×2, 1+2×0 and 1+2×2. The rows are [1,1] and [1,5]. The quadratic form is (a+b)²+4b²≥0. Symmetry alone would not prove that inequality.",
    prerequisites: "D02.1 matrix products",
    objective: "Fill a symmetric Gram matrix and prove its quadratic form is nonnegative for every coefficient vector.",
    title: "Construct a kernel matrix",
    label: "Priority",
    time: "25",
    prompt: "Use the polynomial kernel K(x,z)=(1+x·z)^2 with x1=(1,0), x2=(0,1), x3=(1,1). Compute the 3×3 Gram matrix and explain why a Gram matrix must be PSD.",
    solution: String.raw`Compute every pairwise dot product. The third vector has two nonzero entries, so its dot product with itself is 2. The table is [[1,0,1],[0,1,1],[1,1,2]].

Apply the kernel to each entry separately. The values 0, 1 and 2 become 1, 4 and 9, giving K = [[4,1,4],[1,4,4],[4,4,9]].

To see why this works for any points, expand the square. For a point (u,v), take $\phi(u,v)=(1,\sqrt2u,\sqrt2v,u^2,\sqrt2uv,v^2)$. Its inner product with a second mapped point reproduces the kernel.

For any real coefficients c, $c^\top Kc=\|\sum_i c_i\phi(x_i)\|^2$. A squared length cannot be negative. That is precisely the positive semidefinite condition.`,
    explanation: "A dot product multiplies matching coordinates and adds. A kernel replaces that product with an inner product in a feature space, allowing a linear separator there to curve in the original plane. In a Gram matrix, diagonal entries are squared feature lengths. Predict which diagonal will be largest before calculating.",
    example: "For u=(2,0), v=(1,−1), u·v=2. The linear Gram matrix is [[4,2],[2,2]]. Its quadratic form is the squared length of au+bv.",
    hints: ["Compute the dot-product grid before the nonlinear transformation.","Expand the squared norm of a weighted sum of feature vectors."],
    mistake: "Symmetry alone cannot establish positive semidefiniteness.",
    exit: "Can a valid kernel have negative off-diagonal entries?",
    criteria: ["Nine entries and symmetry","All-coefficient PSD proof"]
  },
  {
    id: "D03.2",
    difficulty: 'Intermediate',
    step: "Signed contributions",
    walkthrough: "A positive support vector (2,0) of weight .5 contributes (1,0). A negative one (0,1) of weight 2 contributes (0,−2). For input (1,2) and zero offset the score is −3. Divide by √5 for signed distance. A calibrated probability needs evidence relating scores to observed frequencies.\n\nKeep four quantities separate. K(u,x) compares two inputs. The raw decision f(x) combines signed kernel terms and an offset. Signed distance is f(x)/‖w‖ for nonzero w. For a labeled point the geometric margin is y f(x)/‖w‖, positive on the correct side.\n\nA calibrated probability comes from a separate map checked against outcomes on held-out rows. A score of 2 could correspond to a positive frequency of 7/10 in one calibration bin. The score itself supplies no such frequency.",
    prerequisites: "D03.1 dot products",
    objective: "Recover a separator from signed contributions and explain what its score tells you.",
    title: "Interpret a signed margin",
    label: "Core",
    time: "30",
    prompt: "A linear SVM score uses candidate dual coefficients α=(0.5,1,0.5), labels y=(+1,−1,+1), points x1=(2,0),x2=(0,1),x3=(0,2). Compute w=Σα_i y_i x_i and the unnormalized score w·(1,1)+b for b=0.2. Distinguish the score from probability.",
    solution: String.raw`Apply the label signs before adding. The three weighted points are (1,0), (0,−1) and (0,1). The vertical contributions cancel, leaving w = (1,0).

At (1,1) the dot product is 1. Add the bias 0.2 to get a score of 1.2, so the predicted class is positive.

The sign identifies the side of the boundary. A score above one is possible because the SVM score has no probability scale. A probability estimate would need calibration.`,
    explanation: "A hard margin separator forbids violations. A soft margin trades a wide margin against violations. In the dual representation only examples with nonzero coefficients contribute. Their labels give the direction. The decision score changes sign at the boundary. Dividing it by ‖w‖ gives signed distance for a linear separator.",
    example: "With w=(3,4), b=−1 and input (1,0), the score is 2 and the signed distance is 2/5. Neither is a class frequency.",
    hints: ["Write one signed vector per example.","Add the intercept once after taking the dot product."],
    mistake: "A score above one is legitimate and cannot be a probability.",
    exit: "What happens to distance if you double w and b?",
    criteria: ["Signed contributions and weight","Score and distinction from a probability"]
  },
  {
    id: "D03.3",
    difficulty: 'Advanced',
    step: "Fitting one candidate",
    walkthrough: "Scale inside a pipeline so validation rows cannot influence training means. For a trial outside the grid use m=make_pipeline(StandardScaler(),SVC(C=2,gamma=.2)), then m.fit(train,yt) and m.score(valid,yv). Eight correct out of ten gives .8. Keep the same rows for each comparison. High training accuracy with falling validation accuracy warns that narrow neighborhoods may be fitting noise.",
    prerequisites: "D03.2 decision scores",
    objective: "Compare nine scaled classifiers on a fixed split and defend a choice using validation scores.",
    title: "Tune an RBF separator",
    label: "Extension",
    time: "35",
    prompt: "Compare SVC(C=0.1,1,100; gamma='scale',0.1,10) on sklearn.datasets.make_moons(n_samples=500,noise=.25,random_state=0). Use a stratified split and pipeline StandardScaler→SVC. Draw validation score table and explain high gamma / high C risks.",
    solution: String.raw`Use the starter’s fixed split for all nine settings. Put scaling inside the pipeline so the validation points never influence the training means or scales.
~~~python
for c, g in grid:
    model = make_pipeline(StandardScaler(), SVC(C=c, gamma=g))
    model.fit(train, yt)
    scores[c, g] = model.score(valid, yv)
    print(c, g, model.score(train, yt), scores[c, g])
~~~

Read the validation table by holding one parameter fixed. A larger gamma makes each point influence a narrower region. Larger C makes margin violations more costly. Together these can fit small irregularities in the training sample.
~~~python
print("C      scale   0.1    10")
for c in (0.1, 1, 100):
    print(c, *(round(scores[c, g], 3) for g in ("scale", 0.1, 10)))
~~~

On the starter split, C = 100 with gamma set to scale scored 0.91. At the same C with gamma = 10, training accuracy reached 0.9875 but validation fell to 0.83. A rising training score alongside falling validation accuracy is evidence of overfitting. Keep a separate test set for a final estimate if you choose settings from this table.`,
    explanation: "The radial kernel exp(−γ‖x−z‖²) makes distant examples less similar. Large γ shortens the range of influence. C weights training violations, so increasing C can favor tight boundaries. Scale on training rows and change only these two settings.",
    example: "At squared distance 2, γ=.5 gives similarity e⁻¹≈.368. With γ=2 it falls to e⁻⁴≈.018.",
    hints: ["Use one split for all nine fits.","Record both training and validation accuracy in each cell and compare gaps."],
    mistake: "Fitting the scaler before splitting leaks validation statistics.",
    exit: "Which setting makes a point influence a wider region?",
    criteria: ["Seeded pipeline and nine scores","Validation choice and variance"]
  },
  {
    id: "D04.1",
    difficulty: 'Intermediate',
    step: "Two likelihood factors",
    walkthrough: "For equal priors and independent hits within each class, rates (.4,.5) versus (.2,.25) give joint masses .1 and .025. Divide .1 by their sum .125 to get .8. Each observation enters once.",
    prerequisites: "Entry · conditional probability",
    objective: "Combine two observations into a posterior and state the independence assumption.",
    title: "Normalize class evidence",
    label: "Priority",
    time: "25",
    prompt: "Spam prior P(S)=0.3. Given spam, P('free')=.8 and P('win')=.7; given not spam, probabilities .1 and .2. Under conditional independence, compute P(S|'free','win').",
    solution: String.raw`Imagine 1,000 messages. About 300 are spam. Within that class the words are conditionally independent, so the expected count containing both words is $300(0.8)(0.7)=168$.

Repeat for the 700 ordinary messages. Only $700(0.1)(0.2)=14$ contain both words. These are the false alarms.

Now restrict attention to the 182 matches. The fraction that are spam is $\frac{168}{168+14}=\frac{12}{13}\approx 0.9231$. The denominator counts both ways the evidence could arise.`,
    explanation: "Bayes’ rule turns a likelihood into a posterior by multiplying by the class prior and dividing by total evidence. Under conditional independence, multiply feature likelihoods within a class. Sum joint masses across mutually exclusive classes.",
    example: "For two equally likely sources with hit rates .6 and .2, joint masses are .3 and .1. Among hits the first source accounts for .3/.4=.75.",
    hints: ["Write one product per class.","Include both products in the denominator. Report a fraction or a decimal within 0.0001."],
    mistake: "Conditionally independent observations can still be marginally correlated.",
    exit: "How does a smaller prior change posterior odds?",
    criteria: ["Both joint masses","Normalized posterior and assumption"]
  },
  {
    id: "D04.2",
    difficulty: 'Intermediate',
    step: "Conditioned sample space",
    walkthrough: "For independent fair bits the four outcomes have probability ¼ each. Under equality only 00 and 11 remain, each with probability ½. The joint chance of 11 is now ½ while the individual chances multiply to ¼.",
    prerequisites: "D04.1 conditional probability",
    objective: "Normalize smoothed counts and test whether independence survives conditioning.",
    title: "Smooth sparse counts",
    label: "Core",
    time: "30",
    prompt: "A categorical variable has 4 outcomes. For class A with 10 observations, counts for outcomes (5,3,2,0). Compute add-one-smoothed probabilities and explain the 4 in the denominator. Then determine whether independence implies conditional independence.",
    solution: String.raw`Give one extra observation to each possible outcome. The counts become 6, 4, 3 and 1. The denominator is 10 + 4 = 14 because four outcomes each received one extra count.

The probabilities are 6/14, 4/14, 3/14 and 1/14. They sum to one, and the unseen outcome now has positive probability.

Independence can disappear after conditioning. Flip two independent fair coins and learn that exactly one is heads. Seeing the first coin now determines the second, even though it told you nothing before.`,
    explanation: "An unseen outcome would zero an entire product of likelihoods. Add α pseudo-observations to every category, then divide by the increased total. The same defined vocabulary must be used in each class.",
    example: "With counts [2,0] and α=1 the probabilities are 3/4 and 1/4. Conditioning two fair independent bits on equality makes the second predictable from the first.",
    hints: ["Count how many pseudo-observations you introduced.","For independence, condition on a common effect of two independent inputs."],
    mistake: "Adding only to the numerator breaks normalization.",
    exit: "What distribution emerges as α grows without bound?",
    criteria: ["Smoothed vector and total","Conditional counterexample"]
  },
  {
    id: "D04.3",
    difficulty: 'Intermediate',
    step: "Weighting possible causes",
    walkthrough: "For two fair bits and signal rates .1,.2,.3,.4 in order 00,01,10,11, the common prior factor cancels. The first bit is on in .7 of signals. Among signals with the second bit on, the share changes to .4/.6.",
    prerequisites: "D04.1 Bayes normalization",
    objective: "Use a joint probability table to explain dependence after observing a common effect.",
    title: "Explain a collider",
    label: "Extension",
    time: "35",
    prompt: "Bayesian network A→C←B with independent priors P(A=1)=P(B=1)=0.5. P(C=1|A,B) is .9 when both 1, .8 when exactly one 1, and .1 when both 0. Find P(A=1|C=1) and P(A=1,B=1|C=1). Explain explaining-away.",
    solution: String.raw`Each parent combination has prior probability 1/4. Weight the four combinations by their chance of producing C = 1. The total evidence is $(0.9+0.8+0.8+0.1)/4=0.65$.

Two combinations have A = 1. Their combined weight is $(0.9+0.8)/4=0.425$. Divide by 0.65 to get $P(A=1\mid C=1)=17/26\approx0.6538$.

Only one combination has both causes. Its posterior probability is $0.225/0.65=9/26\approx0.3462$.

Once B is known to be present, the probability of A drops to $0.9/(0.9+0.8)=9/17$. B already helps explain the observed effect. This is explaining away.`,
    explanation: "When two independent causes share an effect, observing the effect reweights their joint table. Compute each prior pair times its likelihood. To marginalize, sum all cells consistent with the query. To condition, divide by the retained total.",
    example: "Two fair coins trigger a light if either is heads. Given the light, three pairs remain equally likely. The first is heads with probability 2/3, falling to 1/2 if the second is known heads.",
    hints: ["Build all four joint masses for the observed child.","Compare the posterior of A before and after learning B=1."],
    mistake: "Multiplying posterior marginals silently assumes independence after conditioning.",
    exit: "Would observing a descendant of the collider also matter?",
    criteria: ["Evidence and both posteriors","Conditional comparison"]
  },
  {
    id: "D07.1",
    difficulty: 'Intermediate',
    step: "Negating the goal",
    walkthrough: "Read ¬ as NOT and ∨ as OR. To show A implies B from A→C and C→B, assume A and ¬B. Cancel A against ¬A∨C to obtain C. Cancel C against ¬C∨B to obtain B, contradicting ¬B.",
    prerequisites: "Entry · Boolean expressions",
    objective: "Translate implications into clauses and prove entailment by deriving a contradiction.",
    title: "Refute a negated query",
    label: "Priority",
    time: "25",
    prompt: "Convert (P→Q)∧(Q→R)∧P∧¬R to CNF and give a resolution refutation with explicit clauses. Which conclusion is entailed by the first three clauses? Trace the same result forwards from P and backwards from the goal R. Which fact closes the backward search?",
    solution: String.raw`Replace each implication by a disjunction. The four clauses are $\neg P\lor Q$, $\neg Q\lor R$, P and $\neg R$. The last clause temporarily denies the goal.

Resolve P with the first clause to obtain Q. Resolve Q with the second to obtain R. Resolving R with its negation leaves the empty clause, a contradiction. The first three clauses therefore entail R.

Forward reasoning follows P → Q → R. Backward reasoning starts at R, asks for Q, then asks for P. The given fact P ends the search.`,
    explanation: "A clause is an OR of literals. CNF joins clauses by AND. Replace A→B with ¬A∨B. To test entailment add the negated query and resolve complementary literals until an empty clause proves inconsistency.",
    example: "Resolving U∨V with ¬U gives V. If ¬V is also present the next resolution leaves no literal, a contradiction.",
    hints: ["Number the clauses and start with a unit clause.","Write both parent numbers beside each resolvent."],
    mistake: "Removing two complementary pairs at once is unsound.",
    exit: "Why do we negate the proposed conclusion?",
    criteria: ["CNF clauses","Resolution parents and conclusion"]
  },
  {
    id: "D07.2",
    difficulty: 'Introductory',
    step: "Truth assignment",
    walkthrough: "An implication fails only for true premise and false conclusion. For R→S, take (true,true) to satisfy it and (true,false) to falsify it. At least one true row makes it satisfiable. A false row rules out validity.",
    prerequisites: "Entry · truth values",
    objective: "Exhibit two assignments that distinguish satisfiability from validity.",
    title: "Separate validity from satisfiability",
    label: "Core",
    time: "30",
    prompt: "Test whether (P∨Q)→(P∧Q) is valid, satisfiable, or neither. Supply truth values for at least one satisfying and one falsifying assignment. Explain difference between validity and satisfiability.",
    solution: String.raw`An implication fails only when its premise is true and its conclusion false. Set P true and Q false. Then the OR is true and the AND is false, so this assignment disproves validity.

Set both true. Both sides are now true, so the implication holds. That one witness establishes satisfiability.

The formula is satisfiable but invalid. Satisfiability asks for at least one successful assignment. Validity requires every assignment to succeed.`,
    explanation: "A model is an assignment making the formula true. One model proves satisfiability. Validity requires every assignment, so one countermodel disproves it. An implication fails precisely when a true premise leads to a false conclusion.",
    example: "P→¬P has a model at P=false and fails at P=true. By contrast P∨¬P holds in both rows.",
    hints: ["Check the row where both inputs are false.","Try changing exactly one input and reevaluate both halves."],
    mistake: "A false antecedent makes an implication true.",
    exit: "How can you test validity by checking a negation?",
    criteria: ["Satisfying witness","Countermodel and classification"]
  },
  {
    id: "D07.3",
    difficulty: 'Intermediate',
    step: "Consistent substitution",
    walkthrough: "∀ means every and ∃ means at least one. To match Knows(x,x) with Knows(Lee,Lee), substitute Lee in both slots. Knows(Lee,Kim) cannot match when the names denote different people. Check every occurrence before cancelling literals.",
    prerequisites: "D07.1 resolution",
    objective: "Show each substitution in a resolution proof and use a countermodel to test a claim about an individual.",
    title: "Unify a quantified rule",
    label: "Extension",
    time: "35",
    prompt: "First-order logic: from ∀x(Student(x)→Studies(x)) and Student(Ada), prove Studies(Ada) by unification/resolution. Then explain why ∃x Student(x) alone cannot entail Student(Ada).",
    solution: String.raw`Rewrite the universal rule as $\neg Student(x)\lor Studies(x)$. Match Student(x) to the known fact Student(Ada). The substitution is x ↦ Ada.

Apply that same substitution throughout the clause. Resolving with Student(Ada) removes the negative literal and leaves Studies(Ada). Adding its negation would produce the empty clause.

An existential statement only promises some student. In a class where Ben is the sole student, the existential statement holds and Student(Ada) fails. This counterexample shows why the named fact matters.`,
    explanation: "A universal variable can be replaced by the same term throughout a clause. Unification finds a substitution that makes predicates match. An existential premise guarantees a witness without specifying which named object it is.",
    example: "From ¬Bird(t)∨Animal(t) and Bird(Rio), substitute t=Rio to derive Animal(Rio). A claim that some bird exists cannot identify Rio.",
    hints: ["Replace the implication before resolving.","Build a two-object world for the existential claim."],
    mistake: "A fresh existential witness cannot be identified with an arbitrary constant.",
    exit: "Which substitutions are needed for a predicate with repeated variables?",
    criteria: ["Clause and substitution","Resolution and existential countermodel"]
  },
  {
    id: "D08.1",
    difficulty: 'Intermediate',
    step: "Admissibility before expansion",
    walkthrough: "If the cheapest remaining cost is 4, an estimate of 3 is admissible there. On an edge of cost 1 to a node estimated at 1 it still violates consistency since 3>1+1. Keep the best cost per state and queue an improved route even after expansion.\n\nTry S→A(3), S→B(1), B→A(1), A→T(2). Exact remaining costs in order S,A,B,T are 4,2,3,0. Estimates 3,0,2,0 never exceed them, but B→A drops by 2 at cost 1. After S the (g,f) queue is A(3,3), B(1,3). Break the tie alphabetically. After A it is B(1,3), T(5,5). B improves A, so reopen A(2,2). Expanding it replaces T by T(4,4). Stop when T is popped. Ignoring the repeated state would cost one extra unit.",
    prerequisites: "D01.2 priority search",
    objective: "Check a heuristic against true costs and trace how cheaper paths change the frontier.",
    title: "Audit A* edge by edge",
    label: "Priority",
    time: "25",
    prompt: "A* graph: S→A(1), S→B(4), A→C(2), A→G(8), B→G(2), C→G(2). h(S)=4,h(A)=3,h(B)=1,h(C)=1,h(G)=0. Trace g,f and chosen path; is h consistent on every edge? First check admissibility. Use alphabetical f ties, reopen on lower g and stop on goal pop. On the same graph compare the first path found by BFS, recursive DFS and iterative deepening. Use alphabetical successors and test the goal on visit. Use path-local cycle checks for depth-limited runs. Which searches minimize edges?",
    solution: String.raw`Work backward from G. The cheapest remaining costs at S, A, B, C and G are 5, 4, 2, 2 and 0. Each heuristic is at most that cost, so it is admissible.

For consistency check $h(u)\le c(u,v)+h(v)$. The edges from S give 4 ≤ 4 and 4 ≤ 5. From A they give 3 ≤ 3 and 3 ≤ 8. From B and C both checks are 1 ≤ 2. All pass.

Track each entry as (cost paid, estimated total). S puts A (1,4) and B (4,5) on the queue. A adds C (3,4) and G (9,9). C improves G to (5,5). Finding G earlier was no reason to stop.

B wins the alphabetical tie at 5. Its route to G costs 6, so keep the cheaper entry. The pop order is S, A, C, B, G. Following the winning parents gives S → A → C → G for 5.

Breadth-first search visits S, A, B, C, G with discovery marking. It returns S → A → G for 9. Depth-first search follows S → A → C → G for 5.

Iterative deepening fails at limits 0 and 1. At limit 2 it stops at C before finding G directly from A. It agrees with breadth-first search on the fewest edges. Unequal edge costs make that route more expensive.`,
    explanation: "First ask whether h ever exceeds the true remaining cost. Then check consistency locally. Maintain a best-cost map, reopen on strict improvement, skip stale entries and break equal f alphabetically. Only a goal popped with its current best cost ends the search.",
    example: "A pending goal costing 11 must be replaced if a state at cost 4 offers a cost-3 edge to it. Ignore the later stale entry for 11.",
    hints: ["List g and h separately on every insertion.","Compare the two tied states before declaring the path final."],
    mistake: "Marking states visited on insertion can discard cheaper paths.",
    exit: "Why is Dijkstra a special case of A*?",
    criteria: ["Frontier updates and route","Admissibility and consistency"]
  },
  {
    id: "D08.2",
    difficulty: 'Intermediate',
    step: "Alternating bounds",
    walkthrough: "At a maximizing root the first minimizing child sees 8 and 4, securing 4. A second minimizing child opens with 3. Its upper bound 3 is below the root lower bound 4, so no remaining leaf there can improve the root.\n\nTrace MAX over MIN pairs [8,4] and [3,12]. The first minimum fixes α=4. The first leaf of the second pair gives β=3, so prune 12. This proves the second branch cannot win even without knowing its precise minimum. With equality, pruning is safe for the value but can conceal another optimal move.",
    prerequisites: "Entry · recursive tree traversal",
    objective: "Compute the root value and justify each skipped branch with a search bound.",
    title: "Prune a game tree",
    label: "Core",
    time: "30",
    prompt: "Minimax: root MAX has left MIN subtree leaves [4,7,5] and right MIN subtree leaves [3,9,2]. Evaluate root. With left-to-right alpha-beta, identify which right-subtree leaves are pruned and why. A one-ply cutoff estimates left at 4 and right at 6. Which move does it pick and how much true value is lost? Locate the horizon effect.",
    solution: String.raw`Each child is a MIN node. The left returns 4 and the right returns 2, so MAX takes max(4,2)=4 by moving left.

For pruning, the finished left branch guarantees MAX at least 4. The first right leaf is 3, so MIN can already hold that branch to at most 3. The leaves 9 and 2 cannot improve MAX’s decision and can be skipped.

A one-ply cutoff sees estimates 4 and 6 and chooses right. Its real payoff is 2, losing 4 − 2 = 2. The opponent’s damaging reply lies beyond the search horizon.`,
    explanation: "Back up leaf utilities from the perspective of MAX. MIN chooses the smallest value. Alpha bounds what MAX can already secure. Beta bounds what MIN will allow. Once beta is at most alpha the branch cannot improve MAX’s decision.",
    example: "If a completed move secures 6 and a competing MIN node exposes 5, unseen siblings can only lower that minimum. The competing move cannot win.",
    hints: ["Evaluate the entire first subtree.","Compare the first right leaf to the root’s current guarantee."],
    mistake: "A cutoff gives a bound on the skipped subtree, not its exact utility.",
    exit: "How can move ordering change work without changing the result?",
    criteria: ["Exact minimax backup","Cutoff bound and skipped leaves"]
  },
  {
    id: "D08.3",
    difficulty: 'Intermediate',
    step: "Repeating propagation",
    walkthrough: "For A<B<C with all domains {1,2,3}, the first comparison removes 3 from A and 1 from B. The second forces B=2 and C=3. Revisit the first to force A=1. Among undecided variables choose the fewest remaining values first.",
    prerequisites: "Entry · sets and enumeration",
    objective: "Prune unsupported values, enumerate solutions and justify the next variable choice.",
    title: "Propagate finite domains",
    label: "Extension",
    time: "35",
    prompt: "CSP with variables A,B,C domains {1,2,3}, constraints A<B, B<C, A≠C. Apply arc-consistency reasoning to find surviving domains and solutions. Then explain MRV after the first propagation.",
    solution: String.raw`Start with {1,2,3} for each variable. A cannot be 3 because B must be larger. C cannot be 1 because B must be smaller.

B needs both a smaller and a larger neighbor. Only 2 has both. After one simultaneous pass the domains are A ∈ {1,2}, B ∈ {2} and C ∈ {2,3}.

The minimum remaining values rule picks B if forced values still count as unassigned. Propagating B = 2 leaves A = 1 and C = 3. This unique solution also satisfies A ≠ C. At a full propagation fixed point, all three choices are already forced.`,
    explanation: "A value has support if a neighbor has at least one compatible value. Revise each directed arc, removing unsupported values. When a domain shrinks, revisit affected arcs. After propagation, minimum remaining values (MRV) chooses the smallest unresolved domain.",
    example: "With X in {2,4}, Y in {1,3} and X<Y, only 2 has a larger neighbor and only 3 has a smaller one. Both become forced.",
    hints: ["Check both directions of each inequality.","After shrinking the middle domain, revisit the endpoints."],
    mistake: "One pass can leave values whose support disappeared later.",
    exit: "Can pairwise support guarantee a global solution on a cycle?",
    criteria: ["Domain removals to convergence","Solution and MRV"]
  },
  {
    id: "D09.1",
    difficulty: 'Introductory',
    step: "Both class scores",
    walkthrough: "For truth [+,+,−,−] and guesses [+,+,+,−], accuracy is 3/4. Positive precision is 2/3 and recall 1. Positive F1 is 4/5. Switching signs gives negative F1 of 2/3. Average the two to get 11/15.",
    prerequisites: "D06.2 macro F1",
    objective: "Recover class metrics from counts and explain why high accuracy can conceal failure.",
    title: "Diagnose majority accuracy",
    label: "Priority",
    time: "25",
    prompt: "Dataset has 70 positives and 30 negatives; model predicts every sample positive. Compute accuracy, positive-class precision, recall, F1, and macro F1 (take negative-class F1=0). Why does accuracy mislead?",
    solution: String.raw`Every example is predicted positive. That gives 70 true positives, 30 false positives, zero false negatives and zero true negatives. Accuracy is 70/100 = 70%.

Precision asks how many positive predictions were right, so it is 70/100. Recall asks how many actual positives were found, so it is 70/70 = 1.

Positive F1 is $2(70)/(140+30)=140/170\approx0.8235$. Negative F1 is zero. Giving each class equal weight yields macro F1 = 70/170 ≈ 0.4118.

The model never recognizes a negative. Its apparent 70% accuracy comes entirely from class prevalence.`,
    explanation: "Read a confusion matrix one class at a time. Precision divides true positives by predicted positives. Recall divides them by actual positives. F1=2TP/(2TP+FP+FN). Macro averaging gives each class one vote regardless of size.",
    example: "With TP=4, FP=1 and FN=3, precision is .8, recall is 4/7 and F1 is 8/12. Reversing the class roles changes the counts.",
    hints: ["Build the two-by-two table including zero cells.","Compute a second F1 with the negative class treated as positive."],
    mistake: "A support-weighted average can hide a failed minority class.",
    exit: "When would precision matter more than recall?",
    criteria: ["Confusion counts and class metrics","Macro average and diagnosis"]
  },
  {
    id: "D09.2",
    difficulty: 'Intermediate',
    step: "Changing the evaluation unit",
    walkthrough: "If patient identity repeats, group visits by patient before splitting to test new patients. Future visits of known patients instead require a time cutoff. A future diagnosis used as an input leaks information under either split.",
    prerequisites: "D06.1 leakage",
    objective: "Choose a split that matches deployment and identify what biases a random split.",
    title: "Match validation to deployment",
    label: "Core",
    time: "30",
    prompt: "A repeated-patient dataset contains 10 visits per person. Explain why random row splitting can overestimate performance, propose correct validation, and distinguish distribution shift from leakage. On three unseen patients a regressor has residuals 0, 0, 6. Compute MAE and MSE. What would RMSE emphasize?",
    solution: String.raw`A random split can show the model nine visits from a person before asking it to predict their tenth. Recognizing that patient gives an advantage that disappears on a new patient.

For new-patient deployment, split by patient ID and check that the sets of IDs are disjoint. Fit preprocessing within each training fold. Shared patients can leak identity across the split. A different patient population at another hospital can cause distribution shift even with perfect separation.

Absolute errors average to $(0+0+6)/3=2$. Squared errors average to $(0+0+36)/3=12$. RMSE is $\sqrt{12}\approx3.46$ in the original units. Squaring gives that single large miss more influence.`,
    explanation: "Start with the unit that will be new at deployment. Split by that unit before fitting transformations. Leakage provides information that would be unavailable then. Shift means the distribution changes, even if every feature was legal.",
    example: "For photographs of ten objects from different angles, a random image split tests familiar objects. Holding out entire objects measures transfer to unseen ones.",
    hints: ["Identify the repeated unit.","Contrast a new person with a later visit by a known person."],
    mistake: "Removing an ID column cannot remove every identifying signal.",
    exit: "How would you protect both time order and group separation?",
    criteria: ["Leak mechanism and split","Shift versus leakage"]
  },
  {
    id: "D09.3",
    difficulty: 'Intermediate',
    step: "Diagnostic experiment",
    walkthrough: "Training .96 and validation .65 suggest overfitting. Freeze the split and reduce depth. A shift to .88 and .74 supports the hypothesis. If both scores stay low, first test whether the features carry signal.",
    prerequisites: "D09.1 class metrics, D09.2 validation",
    objective: "Use training and validation evidence to propose a diagnostic experiment and a threshold policy.",
    title: "Read a failure pattern",
    label: "Extension",
    time: "35",
    prompt: "Construct three cases: (i) overfit deep tree, (ii) underfit linear model, (iii) miscalibrated classifier. For each, specify telltale train/validation metrics and one corrective experiment. Why should threshold tuning use validation only?",
    solution: String.raw`An overfit tree might score 100% on training rows and 68% on validation. Limit its depth on the same folds. A smaller gap with better validation performance supports the explanation.

An underfit linear model might score 61% and 60% when the classes follow a curved boundary. Try a quadratic feature. Improvement on both sets suggests the original representation missed structure.

A classifier can rank cases well yet be overconfident. If only 65% of held-out examples scored near 0.9 are positive, compare calibration before and after fitting a calibrator on separate development data.

Treat the decision threshold as another model choice. Use validation data to choose it for the intended cost, then freeze it before final testing.`,
    explanation: "A large training advantage can indicate excess flexibility. Poor performance on both splits suggests insufficient signal or capacity. Calibration asks whether a predicted probability agrees with observed frequency. Ranking can remain good even with distorted probabilities.",
    example: "Among 50 predictions near .9 only 30 are correct. Observed accuracy is .6, a .3 confidence gap. A threshold change alone cannot repair those probabilities.",
    hints: ["Sketch separate training and validation scores for each hypothesis.","Use reliability bins for the third case and hold out threshold selection from final evaluation."],
    mistake: "A single low score does not identify its cause.",
    exit: "How could increasing capacity improve both scores?",
    criteria: ["Three distinct diagnostic patterns","Controlled repairs and threshold protocol"]
  },
  {
    id: "D10.1",
    difficulty: 'Intermediate',
    step: "Backward through a gate",
    walkthrough: "For x=1, hidden weight 2 and output weight 4 with zero biases, hidden output is 2 and prediction 8. Target 7 gives derivative 1 for half squared loss. Output weight and bias gradients are 2 and 1. The active gate passes 4, giving hidden weight and bias gradients 4 and 4.",
    prerequisites: "D01.1 chain rule, D05.1 ReLU",
    objective: "Trace a signal through a hidden unit and calculate all four parameter derivatives.",
    title: "Backpropagate through a gate",
    label: "Priority",
    time: "25",
    prompt: "Single hidden ReLU neuron: h=max(0,w1x+b1), output z=w2h+b2, L=(z−y)^2/2. For x=2,y=1,w1=1,b1=0,w2=3,b2=0 compute all four partial gradients.",
    solution: String.raw`Run the network forward. The hidden input is $1(2)+0=2$, so ReLU passes it through and h = 2. The output is $3(2)+0=6$. Compared with y = 1, the error is 5.

Reverse the last operation first. The derivative of half the squared error is the error itself, so $\partial L/\partial z=5$. The output weight multiplies h and the bias adds directly. Their gradients are $5h=10$ and 5.

The hidden unit influences z through a weight of 3. The gradient arriving at h is $5(3)=15$. The ReLU input was positive, so its derivative is one and the full 15 passes through.

The first weight multiplies x = 2. Hence $\partial L/\partial w_1=15(2)=30$ and $\partial L/\partial b_1=15$. Both bias gradients equal the signals arriving at their respective layers.`,
    explanation: "Cache each preactivation on the forward pass. On the backward pass multiply the arriving derivative by the local derivative. A positive ReLU transmits the derivative unchanged. A negative preactivation blocks it. Each bias adds directly to its unit.",
    example: "For h=ReLU(−2) and z=5h+3, changing the hidden weight slightly leaves h at zero. The output bias still changes z at unit rate.",
    hints: ["Start at the scalar residual.","Use the old output weight when passing the derivative back to the hidden unit."],
    mistake: "The hidden derivative needs the output weight even if the gate is active.",
    exit: "Which gradients vanish for an inactive hidden unit?",
    criteria: ["Forward values and output gradients","Hidden chain and bias"]
  },
  {
    id: "D10.2",
    difficulty: 'Intermediate',
    step: "Normalization derivative",
    walkthrough: "For logits [0,ln 3], exponentials [1,3] yield [.25,.75]. Targeting the second costs −ln .75. Differentiate log of the exponential sum to get probabilities and subtract the target indicator to get [.25,−.25].",
    prerequisites: "D02.2 cross-entropy, D05.1 logits",
    objective: "Compute the class probabilities and loss, then explain the sum of the logit derivatives.",
    title: "Differentiate log softmax",
    label: "Core",
    time: "30",
    prompt: "For softmax logits z=(0,ln2,0), target class 2 (1-indexed), compute probabilities, cross-entropy, and gradient ∂L/∂z. Explain why it sums to zero.",
    solution: String.raw`Exponentiate the logits to get (1,2,1). Divide by their sum, 4, giving probabilities (1/4,1/2,1/4).

The correct class is the middle one. Cross-entropy is $-\ln(1/2)=\ln 2\approx0.6931$.

Write the loss as $\ln\sum_j e^{z_j}-z_2$. The first term differentiates to the probability vector. The second subtracts one from the middle entry. The gradient is (1/4, −1/2, 1/4).

The entries sum to zero because the probability mass is one and we subtracted one. Equivalently, shifting every logit by the same amount leaves all probabilities unchanged.`,
    explanation: "Subtracting a common constant keeps softmax unchanged and avoids overflow. Write the one-hot loss as log Σexp(z) minus the target logit. The first term contributes the probability vector, the second removes one unit at the target.",
    example: "At equal binary logits the probabilities are (.5,.5). With first-class target the derivative is (−.5,.5), orthogonal to a uniform logit shift.",
    hints: ["Exponentiate before normalizing.","Check the sum of the probability vector and the sum of the target vector."],
    mistake: "One-indexed class labels need conversion before Python indexing.",
    exit: "Why does a common logit shift leave the loss fixed?",
    criteria: ["Probabilities and loss","Gradient and invariance"]
  },
  {
    id: "D10.3",
    difficulty: 'Intermediate',
    step: "Layer factors",
    walkthrough: "Sigmoid slope p(1−p) is at most ¼. With weights of magnitude 2 each layer still passes at most half the incoming derivative. Three layers pass at most ⅛. A negative ReLU input blocks it entirely.",
    prerequisites: "D10.1 activation derivatives",
    objective: "Bound gradient decay across layers and identify a failure mode of each activation.",
    title: "Track gradient decay",
    label: "Extension",
    time: "35",
    prompt: "Show using chain rule why a sigmoid network with large positive preactivations can suffer vanishing gradients. Compare ReLU's derivative regions and name one limitation of ReLU.",
    solution: String.raw`A sigmoid has derivative $\sigma(z)(1-\sigma(z))$. For large positive z its output is near one, making the second factor close to zero.

The chain rule multiplies these factors along a path. With unit weights and four derivatives of 0.01, only $0.01^4=10^{-8}$ of the original signal reaches the earlier layer.

ReLU has slope one above zero and zero below it. Positive units pass the signal through, but a unit that stays negative on every example can receive no gradient and stop learning.`,
    explanation: "A scalar chain passes back a product of weights and activation slopes. Saturation makes the local slope small. Repeated multiplication can overwhelm useful signals, although large weights may counteract decay. ReLU changes which paths transmit gradients.",
    example: "Four unit weights with local slopes .1 transmit only .0001 of an upstream derivative. Four active ReLUs with the same weights transmit all of it.",
    hints: ["Express the sigmoid slope in terms of its output.","Bound the product for unit weights and compare negative ReLU inputs."],
    mistake: "Ignoring weight factors turns a possible failure into an unjustified universal claim.",
    exit: "What happens at the ReLU corner?",
    criteria: ["Sigmoid slope bound and product","ReLU regions and limitation"]
  },
  {
    id: "D11.1",
    difficulty: 'Introductory',
    step: "State transitions",
    walkthrough: "For one batch of two rows and four classes, use a (2,4) score array and two integer indices. In training clear gradients, run forward, differentiate and step. For the held-out batch switch to eval to disable dropout and no_grad to skip graph construction. Switch back before the next update.",
    prerequisites: "D05.2 training modes and targets",
    objective: "Explain which operations change layer behavior, gradient recording and the loss input contract.",
    title: "Audit training state",
    label: "Priority",
    time: "25",
    prompt: "Given training loop forward→loss→backward→step but no zero_grad, explain exact failure. Why are model.eval() and torch.no_grad() different? When does CrossEntropyLoss expect integer class labels?",
    solution: String.raw`Backward adds to each stored gradient. If the first batch gave 3 and the next gives −1, the second step sees 2 unless you clear the buffer. That can even reverse the intended update. Clear gradients before each independent update.

Evaluation mode changes layers such as dropout and batch normalization. Disabling gradient recording reduces the memory needed for inference. Use both during validation because each controls a different behavior.

For one class index per example, pass raw scores of shape (B,C) and long integer targets of shape (B,) between 0 and C−1. A distribution over classes instead uses floating-point targets with the same shape as the scores.`,
    explanation: "Parameters, gradient buffers and module mode are separate state. Backward adds to buffers, an optimizer reads them, and mode switches affect layers such as dropout. Recording a computation graph is controlled separately from layer behavior.",
    example: "If the previous derivative was 3 and the current one is −1, accumulation leaves 2. The optimizer can move opposite the intended new gradient.",
    hints: ["Track one gradient buffer over two batches.","Describe dropout behavior and graph recording separately."],
    mistake: "Calling eval alone still permits gradient computation.",
    exit: "When is deliberate gradient accumulation useful?",
    criteria: ["Buffer history and modes","Loss target shape and type"]
  },
  {
    id: "D11.2",
    difficulty: 'Intermediate',
    step: "From batch to epoch",
    walkthrough: "Map four features through Linear(4,5) for five scores per row. Use class indices with cross-entropy. For validation batches scoring 3/4 and 1/2, accumulate counts to get 4/6. Reset totals each epoch and switch back to training mode.",
    prerequisites: "D05.1 tensor shapes, D05.2 update loop",
    objective: "Rebuild a classifier unaided and report validation accuracy with a shape trace.",
    title: "Rebuild a training loop",
    label: "Core",
    time: "35",
    prompt: "Write from memory a PyTorch loop training nn.Linear(10,2) on tensors X∈R^(100×10), y∈{0,1}^100 for three epochs; add validation accuracy. Explain all tensor shapes.",
    solution: String.raw`The starter reserves 20 examples for validation. Each of the 80 training rows contains ten inputs. A single linear layer turns each row into two competing class scores.
~~~python
model = torch.nn.Linear(10, 2)
opt = torch.optim.SGD(model.parameters(), lr=0.1)
loss_fn = torch.nn.CrossEntropyLoss()
for epoch in range(3):
    model.train()
    opt.zero_grad()
    loss = loss_fn(model(X_train), y_train)
    loss.backward()
    opt.step()

    model.eval()
    with torch.no_grad():
        pred = model(X_valid).argmax(dim=1)
        accuracies.append((pred == y_valid).float().mean().item())
print(accuracies)
~~~

Each full-batch update compares (80,2) scores with 80 integer labels and produces one scalar loss. Validation turns (20,2) scores into 20 class indices. Averaging the 20 correctness flags produces one accuracy per epoch.`,
    explanation: "Partition examples before training. For each batch, map rows to one score vector per example, reduce to a scalar loss and take one update. Use a separate validation pass that counts matches across all rows including a small final batch.",
    example: "A batch of 7 examples with 4 features and 5 classes needs [7,5] logits and [7] integer indices. Three correct predictions contribute 3 to the numerator.",
    hints: ["Sketch the two passes and mark where parameters may change.","Trace one incomplete batch through the layer and argmax."],
    mistake: "Averaging unequal batch accuracies gives the last rows too much weight.",
    exit: "How do you know validation left weights unchanged?",
    criteria: ["Three epochs and tensor shapes","Independent validation accuracy"]
  },
  {
    id: "D11.3",
    difficulty: 'Advanced',
    step: "Paired experiment design",
    walkthrough: "Start both optimizers from a copy of each seed’s weights and repeat the same batches. Differences within each pair cancel shared initialization effects. If one method gets twice as many tuning runs, its best score can win by luck. Match tuning budgets and compare held-out results across seeds.",
    prerequisites: "D05.5 checkpoint selection",
    objective: "Design a controlled optimizer comparison with repeatable trials and a checkpoint rule.",
    title: "Compare optimizers fairly",
    label: "Extension",
    time: "30",
    prompt: "Design reproducible comparison of Adam lr=1e−3 vs SGD lr=.1 on identical data and architecture. Specify controlled variables, statistics and checkpointing; no fixed winner can be assumed.",
    solution: String.raw`For each seed, save one initial network and give both optimizers independent copies. Reuse the same split, preprocessing, architecture, batch order and number of updates. Reset each optimizer’s internal state.

Run Adam at 0.001 and SGD at 0.1. Record training and validation loss at the same intervals. Save an independent copy of each run’s weights whenever its validation loss improves.

Compare the two best validation scores within each seed, then report the average difference and its spread. Inconsistent signs suggest an uncertain advantage. Freeze the chosen recipe before the final test.`,
    explanation: "SGD follows the current gradient. Adam rescales updates with moving moment estimates. Their learning rates need not share a useful scale. Pair runs by split and seed so changes in initialization do not masquerade as optimizer effects.",
    example: "Paired accuracy gains of .03, −.02 and .02 average .01. Reporting only the first seed triples the estimated gain.",
    hints: ["List all sources of randomness before picking seeds.","Choose one validation rule and reset all optimizer state per run."],
    mistake: "Changing dropout together with optimizer confounds the comparison.",
    exit: "What would justify a slower optimizer?",
    criteria: ["Matched controls and seeds","Variability and checkpoint rule"]
  },
  {
    id: "D12.1",
    difficulty: 'Intermediate',
    step: "Majority by training rows",
    walkthrough: "In a development split with 12 training positives and 18 negatives, the majority prediction is negative for every held-out row. Compute this from the training labels alone. Save the split indices before comparing alternatives.",
    prerequisites: "D09.2 validation design",
    objective: "Document a reproducible split and separate predictors from identifiers and labels.",
    title: "Freeze a competition split",
    label: "Priority",
    time: "40",
    prompt: "Problem statement: select Full for the prepared UCI Adult split, or Quick for the synthetic alternative. Predict income >50K. Define positive class, target distribution, missing-value count, ID assumptions, one leakage risk, and a reproducible train/validation split. Make a majority-class baseline. Use macro F1 (maximize) with balanced accuracy as a secondary metric. Carry the same project into D12.2–5. Quick mode generates 200 rows indexed i=0…199, age=20+i mod 41, sector=i mod 3 as text, sector missing every 11th row and label 1 if age>40 XOR i divisible by 7. Use ID=i only for export. Report synthetic results separately.",
    solution: String.raw`Class 1 means income above 50,000 dollars. Keep ID only for matching predictions to rows. In the synthetic data, the label depends partly on the row number, so letting the model use ID could reward a shortcut that disappears in real data.

Use the starter’s stratified split with seed 42. Report the counts from your selected mode. Learn the majority label on the training portion alone and predict it for every validation row.
~~~python
from sklearn.metrics import f1_score, balanced_accuracy_score
print(dev.target.value_counts(), dev.isna().sum())
assert dev.ID.is_unique
majority = y_train.mode().iloc[0]
baseline_pred = [majority] * len(y_valid)
print(f1_score(y_valid, baseline_pred, average="macro"))
print(balanced_accuracy_score(y_valid, baseline_pred))
~~~

With both classes represented, the baseline has recall one for the majority and zero for the minority. Its balanced accuracy is therefore 0.5. Record macro F1 as the primary comparison and keep Quick and Full results separate.`,
    explanation: "Define which label counts as positive and what one row represents. A majority predictor measures what class imbalance buys for free. Balanced accuracy averages recall across classes. Keep the final holdout separate from any folds used to choose models.",
    example: "A 90:10 split rewards constant majority guesses with 90% accuracy but recalls 1 and 0, giving balanced accuracy .5.",
    hints: ["Count missing sentinels as well as nulls.","Write down the split seed and baseline predictions before tuning."],
    mistake: "Using the target to create an input feature invalidates evaluation.",
    exit: "Which rows can influence model selection?",
    criteria: ["Target and data audit","Frozen split and baseline"]
  },
  {
    id: "D12.2",
    difficulty: 'Intermediate',
    step: "Routing columns",
    walkthrough: "A numeric age and a city with two known levels become three columns. Fit the imputer and encoder inside one ColumnTransformer. Passing that transformer to make_pipeline with a classifier lets fit learn both stages on a fold and predict reuse them.",
    prerequisites: "D06.2 fold-local fitting",
    objective: "Transform mixed columns inside each training fold and predict on unseen rows.",
    title: "Compose typed transformations",
    label: "Priority",
    time: "55",
    prompt: "Implement a ColumnTransformer for numeric and categorical features; missing-value imputation and OneHotEncoder(handle_unknown='ignore'); one model Pipeline. Ensure preprocessing is fitted only on train folds. Predict on untouched validation rows.",
    solution: String.raw`Keep the D12.1 split. Continuous columns need numerical fills, while categorical columns need a vocabulary learned from training. Select the columns by meaning, then check the inferred types.
~~~python
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression

nums = X_train.select_dtypes(include="number").columns
cats = X_train.columns.difference(nums)
numeric = make_pipeline(SimpleImputer(strategy="median"), StandardScaler())
categorical = make_pipeline(
    SimpleImputer(strategy="most_frequent"),
    OneHotEncoder(handle_unknown="ignore", sparse_output=False))
pre = ColumnTransformer([("num", numeric, nums), ("cat", categorical, cats)])
~~~

Fit both branches and the classifier together. At prediction time an unfamiliar category gets an all-zero indicator block. The feature width stays fixed, which lets the trained classifier accept that row.
~~~python
pipeline = make_pipeline(pre, LogisticRegression(max_iter=1000))
pipeline.fit(X_train, y_train)
pred = pipeline.predict(X_valid)
assert len(pred) == len(X_valid)
~~~

Keep the complete pipeline for cross-validation. Each fold must learn fresh fill values and categories from its own training rows.`,
    explanation: "Use column names to route quantities and categories separately. Each transformer learns only from the fit call. A pipeline makes a fresh copy inside each validation fold. At prediction, reuse the stored medians and vocabulary.",
    example: "If training sizes are S and M, a new XL can map to two zero indicators. Adding a third column during prediction would violate the fitted model’s width.",
    hints: ["Decide which values need imputation before encoding.","Check row count and transformed width on a deliberately unseen level."],
    mistake: "Encoding training and validation independently can permute columns.",
    exit: "How do you handle a numeric-looking category?",
    criteria: ["Typed imputation and encoding","Fold isolation and prediction length"]
  },
  {
    id: "D12.3",
    difficulty: 'Advanced',
    step: "Balanced accuracy",
    walkthrough: "For class recalls .9 and .5 the mean .7 gives both classes the same influence. Compare this with macro F1, which also penalizes false alarms. Pair results by fold because a different split can imitate a model gain. With unequal class costs, the higher average can still conceal unacceptable minority recall.",
    prerequisites: "D06.3 model comparison, D09.1 metrics",
    objective: "Declare a selection rule and compare three models on identical folds using two metrics.",
    title: "Compare three inductive biases",
    label: "Core",
    time: "65",
    prompt: "Compare logistic regression, random forest, and HistGradientBoosting (choose encoding compatible with each) with identical stratified folds, balanced accuracy, and macro F1. State a model-selection rule before viewing results.",
    solution: String.raw`Commit to the highest mean macro F1, breaking ties by balanced accuracy. Build the folds once from D12.1 training data. Reuse the dense preprocessing from D12.2 so histogram boosting also receives a supported input.
~~~python
from sklearn.ensemble import RandomForestClassifier, HistGradientBoostingClassifier
from sklearn.model_selection import StratifiedKFold, cross_validate
splitter = StratifiedKFold(5, shuffle=True, random_state=42)
folds = list(splitter.split(X_train, y_train))
models = {"linear": LogisticRegression(max_iter=1000),
          "forest": RandomForestClassifier(random_state=42),
          "boost": HistGradientBoostingClassifier(random_state=42)}
comparison = {}
for name, clf in models.items():
    run = cross_validate(make_pipeline(pre, clf), X_train, y_train,
                         cv=folds, scoring=["f1_macro", "balanced_accuracy"])
    f1 = run["test_f1_macro"]
    bal = run["test_balanced_accuracy"]
    comparison[name] = list(zip(f1, bal))
    print(name, f1.mean(), bal.mean())
~~~

Compare the same row of each list to see how the models behave on exactly the same cases. A single excellent fold can hide an unstable result. Keep the separate validation set for a final check.`,
    explanation: "A linear model adds feature effects. Forests average trees grown on randomized samples. Histogram boosting bins features and adds trees to reduce current errors. Use the same validation rows so paired differences reflect the whole pipeline choice.",
    example: "Means .781 and .783 with fold swings of .04 are weak evidence for a costly upgrade. A predeclared tolerance of .005 could favor the faster candidate.",
    hints: ["Choose a primary metric and tie rule before fitting.","Check dense versus sparse input requirements and log fold-level differences."],
    mistake: "Selecting whichever metric favors each candidate destroys comparability.",
    exit: "When might balanced accuracy and macro F1 disagree?",
    criteria: ["Three compatible pipelines","Paired metrics and decision rule"]
  },
  {
    id: "D12.4",
    difficulty: 'Advanced',
    step: "Controlled contrasts",
    walkthrough: "Use a common baseline to isolate each change. If adding a feature and changing weights together raises recall from .5 to .7, neither deserves the full gain yet. Rerun each alone on identical folds and time fits with a monotonic clock such as perf_counter. Interactions may prevent the gains from adding.",
    prerequisites: "D12.3 paired scores",
    objective: "Isolate two changes and measure their effects on minority recall.",
    title: "Isolate two improvements",
    label: "Core",
    time: "65",
    prompt: "Improve the best model with TWO isolated experiments (e.g., missingness indicators, hyperparameters, threshold, handling imbalance). Log hypothesis, CV scores, runtime, and whether change improves minority recall. Never use final validation outcomes to repeatedly choose designs.",
    solution: String.raw`Start from the D12.3 winner. Test two hypotheses independently. Missingness may carry signal, and grouping rare categories may reduce noise. Clone the same base pipeline twice so the second trial cannot inherit the first change.
~~~python
from sklearn.base import clone
from sklearn.metrics import make_scorer, recall_score
import numpy as np
winner = max(comparison, key=lambda k: tuple(np.mean(comparison[k], axis=0)))
base = make_pipeline(pre, models[winner])
minority = y_train.value_counts().idxmin()
metrics = {"f1": "f1_macro", "recall": make_scorer(recall_score, pos_label=minority)}
changes = {"indicators": {"columntransformer__num__simpleimputer__add_indicator": True},
           "rare groups": {"columntransformer__cat__onehotencoder__min_frequency": 0.05}}
experiments = []
for name, setting in [("base", {}), *changes.items()]:
    trial = clone(base).set_params(**setting)
    run = cross_validate(trial, X_train, y_train, cv=folds, scoring=metrics)
    row = (name, run["test_f1"].mean(), run["fit_time"].sum(), run["test_recall"].mean())
    print(row, run["test_f1"])
    if name != "base":
        experiments.append(row)
~~~

Compare each trial with the unchanged base on matching folds. A flag cannot help if the numeric columns have no missing values. Report that outcome honestly. Record any minority recall cost even if macro F1 rises.`,
    explanation: "An ablation tests a single causal hypothesis about the pipeline. Return to the same baseline for each branch. For threshold selection use probabilities predicted for rows excluded from fitting, then freeze the threshold before outer evaluation.",
    example: "Baseline recall .61, indicator-only .65 and weighting-only .60 imply changes +.04 and −.01. They say nothing yet about the combination.",
    hints: ["Name the expected direction of each change.","Compare both branches to the same control and include runtime."],
    mistake: "Sequential changes can hide an interaction.",
    exit: "What extra run measures the interaction?",
    criteria: ["Two isolated hypotheses","Paired deltas and recall"]
  },
  {
    id: "D12.5",
    difficulty: 'Intermediate',
    step: "Reproduction record",
    walkthrough: "Record the seed, column order and selected settings. Refit using all eligible development rows, save predictions paired by position, then reload. For IDs 07 and 7, parsing as numbers collapses two distinct records, so force string IDs at both reads.",
    prerequisites: "D06.4 ordered export, D12.3 selection",
    objective: "Reproduce a chosen fit and validate every row of the resulting submission.",
    title: "Package a reproducible submission",
    label: "Extension",
    time: "45",
    prompt: "Finalize chosen pipeline, output full-length predictions on a new test frame (or held-out validation frame), add assertions for row order, no NaNs, correct target classes, and serialization. Write a 100-word competition report describing decisions and known limitations. Use ID,target in original order, for example 17,0 with binary labels. Retain one row per input.",
    solution: String.raw`Freeze the winning settings first. This example keeps the unchanged base. If a trial won, apply its settings before refitting on all development rows. Preserve the template’s ID order.
~~~python
import joblib
chosen = clone(base).fit(dev[X_train.columns], dev.target)
joblib.dump(chosen, "model.joblib")
restored = joblib.load("model.joblib")
out = test[["ID"]].copy()
out["target"] = restored.predict(test[X_train.columns])
out.to_csv("submission.csv", index=False)
~~~

Read the saved file back. A correct in-memory table cannot catch an extra index column or a broken export.
~~~python
check = pd.read_csv("submission.csv", dtype={"ID": str})
assert list(check) == ["ID", "target"]
assert len(check) == len(test) and check.ID.is_unique
assert check.ID.tolist() == test.ID.astype(str).tolist()
assert check.notna().all().all() and check.target.isin([0, 1]).all()
~~~

In the 100-word report, name the data mode and split, give baseline and selected macro F1, explain the deciding comparison and state one limitation. Include the minority recall result and how you verified the saved model and file. Use your measured values.`,
    explanation: "A trained estimator depends on its encoder, feature order and class mapping. Save the complete pipeline and read your exported file back. Compare IDs in sequence and validate membership in the known target set.",
    example: "Source IDs 03 and 30 become 3 and 30 under numeric inference. Reading them as strings preserves the first identifier.",
    hints: ["Keep a pristine ID vector before preprocessing.","Compare predictions before and after reloading your own saved pipeline."],
    mistake: "A valid file can pair correct labels with the wrong rows.",
    exit: "What evidence would let a judge reproduce the chosen run?",
    criteria: ["Serialization and file assertions","100-word summary of decisions and limitations"]
  },
  {
    id: "D13.6",
    difficulty: "Intermediate",
    step: "Prediction cutoff",
    walkthrough: "To predict wait at check-in, cover every column the receptionist fills out afterwards. Then circle the key that links visits by the same patient. It tells you which visits should travel together during validation.",
    prerequisites: "D06.2 · tabular preprocessing and validation",
    objective: "One row describes a parcel at dispatch. Identify which fields and rows are safe for evaluation on new couriers.",
    title: "Audit a delivery log before splitting",
    label: "Priority",
    time: "45",
    prompt: "Predict minutes to delivery at dispatch for previously unseen couriers. The log holds parcel_id, courier_id, planned_km, booked_time, signed_time and final_speed computed from the completed trip. Two identical rows share parcel A, B has two conflicting distances and C shares A’s courier. Specify the row unit, predictors, target construction and split. Name any missing field you need to request. Explain how you handle A, B and C and how you would verify the split.",
    solution: String.raw`Keep one row per dispatched parcel. Use planned distance and the booking time known at dispatch. Compute the training label from signed time minus dispatch time. Request the dispatch timestamp if it is absent. Booking time alone cannot give transit time.

Exclude signed time and final speed from the inputs. Use parcel ID for reconciliation and courier ID for grouping. Collapse the verified copy of A. Check B against the original dispatch record or quarantine both versions and report this exclusion.

Keep C as a distinct delivery. Assign A and C to the same fold. Check unique parcel IDs and disjoint courier sets on each split, then fit any learned cleanup on the training side only.`,
    explanation: "A dispatch prediction must be reproducible from what the courier knows when leaving. The same fact can be valid for a later prediction and unavailable for this one.",
    example: "An order was promised by 18:00. The promised deadline is available at dispatch. The signature timestamp is written later, even if both appear side by side in the export.",
    hints: ["The target can use a future event even when the inputs cannot.", "Can two distinct parcels still share information across the boundary?"],
    mistake: "Removing every repeated courier discards valid deliveries. A unique parcel key alone cannot prevent courier overlap.",
    exit: "What would change if you predicted at booking instead?",
    criteria: ["Define the prediction time and separate inputs from the outcome.", "Reconcile duplicate keys and verify disjoint courier groups."]
  },
  {
    id: "D13.7",
    difficulty: "Intermediate",
    step: "Parse, flag and fill",
    walkthrough: "Read a value such as “ 250 m ” in two parts. Trim the spaces, recognize the unit, then parse the number. Dividing only the metre entries by 1000 leaves kilometres unchanged.",
    prerequisites: "D06.2 · tabular preprocessing and validation",
    objective: "Turn mixed distance strings into comparable measurements while preserving the original row identities.",
    title: "Repair distances without losing parcels",
    label: "Priority",
    time: "55",
    prompt: "Use the starter’s raw table. Remove exact copies, trim spaces and normalize case. Parse m and km to kilometres. Treat ?, unreadable values and negative distances as missing. Keep zero. Fill with the median observed on training rows only. Set clean to a DataFrame with columns parcel, km, missing in first-seen order, using 0/1 flags before filling. Print the fill value and verify one row per parcel.",
    solution: String.raw`Separate the suffix from the numeric text so an invalid value stays visible. Only exact copies are safe to discard here.

~~~python
rows = raw.drop_duplicates().copy()
text = rows["distance"].str.strip().str.lower()
parts = text.str.extract(r"^([+-]?\d*\.?\d+)\s*(km|m)$")
scale = parts[1].map({"km": 1.0, "m": 0.001})
km = pd.to_numeric(parts[0], errors="coerce") * scale
km = km.mask(km < 0)

# Freeze the training statistic before touching validation gaps.
fill = km[rows["split"] == "train"].median()
clean = rows[["parcel"]].copy()
clean["km"] = km.fillna(fill)
clean["missing"] = km.isna().astype(int)
assert clean["parcel"].is_unique
print(fill, clean)
~~~

The valid training distances are 0, 1.5 and 3 km. Their median is 1.5. The valid 90 km validation trip stays 90. It has no vote in the fill value.`,
    explanation: "Parsing converts text into values. A flag records that a value had to be repaired. Create that flag while the gaps are still visible.",
    example: "A training median of 2 km fills a missing entry with 2. Its flag remains 1, while a measured 2 km has flag 0.",
    hints: ["Match km before m, or extract the whole unit separately.", "Compute a Boolean mask for training rows before taking the median."],
    mistake: "Filling first makes every later missingness flag zero. A zero-length trip is also different from an unknown one.",
    exit: "How would you handle a fold with no observed training distances?",
    criteria: ["Convert valid units and retain one ordered row per parcel.", "Flag invalid values and fill with the training median alone."]
  },
  {
    id: "D13.8",
    difficulty: "Intermediate",
    step: "Feature design",
    walkthrough: "Compare a route with 8 stops in 4 km to one with 12 stops in 12 km. The second has more stops in total. The first packs twice as many into each kilometre.",
    prerequisites: "D06.2 · tabular preprocessing and validation",
    objective: "Choose a rate, a nonlinear transform and a clock representation using only planned quantities.",
    title: "Design a representation for a night route",
    label: "Core",
    time: "60",
    prompt: "At dispatch a route has 12 planned stops in 3 km, 99 parcels and departure hour 23. Compute stops per km, log1p of parcel count using natural logs, and the pair (cos, sin) for the hour on a 24-hour circle. Give decimals to four places. Compare hour 23 with 0 and 12. Give a safe policy for zero distance and explain what each transformation lets a linear model express.",
    solution: String.raw`The rate is $12/3=4$ stops per kilometre. It gives a linear model a direct density effect. Preserve both original counts. At zero distance mark the rate missing, add an undefined-rate flag and fit a fallback on the training fold.

The transformed count is $\ln(1+99)=\ln 100\approx4.6052$. This compresses large loads, so one additional parcel has less effect on the predicted time for a full truck.

At 23 the angle is $23\pi/12$. The pair is approximately $(0.9659,-0.2588)$. Midnight is $(1,0)$ and noon is $(-1,0)$. Midnight is one hour away and noon is eleven. Separate weights on the two coordinates allow a smooth daily peak at a learned hour.`,
    explanation: "A feature is one measurement fed to a model. A derived feature can reveal a useful comparison while adding no new observations.",
    example: "With a 24-hour clock, one hour is a turn of 15 degrees. Comparing two directions on a circle respects the boundary at midnight.",
    hints: ["Use an angle of 2π times the fraction of the day elapsed.", "Compare the shorter arc on the clock. Preserve the reason a ratio could not be computed."],
    mistake: "A single cosine merges equal offsets on either side of midnight. A raw hour makes 23 and 0 appear far apart.",
    exit: "When might a sharp closing-time indicator be better than a smooth daily cycle?",
    criteria: ["Compute the rate and logged count and handle zero safely.", "Compare clock coordinates and interpret the model effects."]
  },
  {
    id: "D13.9",
    difficulty: "Advanced",
    step: "Paired ablation",
    walkthrough: "Imagine a base time of ten minutes. Rain adds two, rush adds three and the combination adds another four. An additive rule predicts fifteen in both conditions together. A product term can raise that prediction to nineteen.",
    prerequisites: "D06.2 · tabular preprocessing and validation",
    objective: "Isolate the effect of an interaction using out-of-group predictions and a common error measure.",
    title: "Test whether rain changes the rush-hour delay",
    label: "Core",
    time: "60",
    prompt: "Use the starter table of three depots. Hold out each depot once in A, B, C order. Fit LinearRegression with an intercept on rain and rush, then on those columns plus rain × rush. Refit on the other two depots each time. Set predictions to a DataFrame indexed like trips with columns raw and product, and scores to three (raw MAE, product MAE) pairs in depot order. Print the paired gains. Explain why this result may change on real routes.",
    solution: String.raw`Keep the same validation mask for both fits. Each cell in the output records a prediction made without that depot.

~~~python
features = trips[["rain", "rush"]].copy()
features["product"] = features["rain"] * features["rush"]
predictions = pd.DataFrame(index=trips.index, columns=["raw", "product"], dtype=float)
scores = []
for depot in ["A", "B", "C"]:
    valid = trips["depot"] == depot
    y = trips["minutes"]
    errors = []
    for name, width in [("raw", 2), ("product", 3)]:
        X = features.iloc[:, :width]
        model = LinearRegression().fit(X.loc[~valid], y.loc[~valid])
        pred = model.predict(X.loc[valid])
        predictions.loc[valid, name] = pred
        errors.append(mean_absolute_error(y.loc[valid], pred))
    scores.append(tuple(errors))
    print(depot, "minutes saved in MAE", errors[0] - errors[1])
~~~

The raw MAE is 2 at each depot. With the product it falls to 1.5, 0 and 1.5. The mean gain is one minute.

Check depot B by hand. In dry off-peak, dry peak, rainy off-peak and rainy peak order, its times are 12, 16, 14 and 26. The raw fit predicts 10, 18, 16 and 24. Each miss costs two minutes. Rain adds two minutes off peak but ten at peak, so the product can capture the extra eight.

A runs one minute faster than B and C runs one minute slower. When A is held out, B and C average half a minute above B, putting their prediction 1.5 minutes above A. Different depot effects, noise or rare rainy rush hours could shrink or reverse the gain.`,
    explanation: "A linear model adds the same rain penalty at every hour. A product of two binary flags allows an extra penalty only when both are on. Removing one input and measuring the effect is called an ablation.",
    example: "Absolute errors of 2, 0, 4 and 2 minutes give a mean absolute error of 2 minutes. Lower is better.",
    hints: ["Build the product row by row before fitting. Do not use depot as a predictor.", "Assign each held-out prediction to its original index. Score it against the matching duration."],
    mistake: "Fitting once on all depots and scoring each slice separately still evaluates training rows.",
    exit: "What if one training fold never contains a rainy rush hour?",
    criteria: ["Fit both models anew with one depot held out each time.", "Align predictions and compare paired absolute errors in minutes."]
  },
  {
    id: "D13.10",
    difficulty: "Advanced",
    step: "Shift audit",
    walkthrough: "A feature may help a busy site by one minute but hurt a small site by five. Report both site changes before pooling the rows.",
    prerequisites: "D06.2 · tabular preprocessing and validation",
    objective: "Use paired errors and deployment constraints to decide whether to ship a candidate.",
    title: "Decide whether a feature survives deployment",
    label: "Extension",
    time: "50",
    prompt: "An optional scanner flag known at dispatch changes MAE from 6 to 4 minutes on 90 old-site deliveries and from 8 to 11 on 10 new-site deliveries. Compute the pooled gain now and with 60% new-site traffic. Explain one failure mechanism, a paired follow-up experiment and a safe rollout decision. Would replacing the flag with a scan recorded on arrival help?",
    solution: String.raw`Current MAE changes from $0.9(6)+0.1(8)=6.2$ to $0.9(4)+0.1(11)=4.7$. The gain is 1.5 minutes.

At 60% new traffic the same rates give 7.2 and 8.2. The feature would cost one minute on average if the group errors held steady. Ten new-site examples leave considerable uncertainty.

A missing scan might mean overload at old sites but missing equipment at new ones. Keep the baseline for new sites, collect more examples and compare paired errors on fresh site and time blocks with and without the flag. Arrival scans would leak future information.`,
    explanation: "A useful validation average can conceal a failure for a group that matters. Check who contributes to the average and when each input first exists.",
    example: "Two sites with 20 and 80 parcels and errors of 3 and 1 minutes have pooled MAE 1.4. An equal-site average gives 2.",
    hints: ["Weight minutes by the deployment mix.", "Check whether absence means the same thing at both kinds of site."],
    mistake: "Averaging the two site errors equally silently assumes a 50–50 traffic mix.",
    exit: "At what new-site share do the estimated errors tie?",
    criteria: ["Weight both errors under each traffic mix.", "Connect a shift mechanism to a deployment-safe evaluation."]
  },
  {
    id: "D14.1",
    difficulty: 'Intermediate',
    step: "Iterating to stability",
    walkthrough: "With centers 0 and 8, points 0,4,5,9 put 4 in the first group by the tie rule. New means are 2 and 7. The boundary 4.5 keeps the groups fixed on the next pass.",
    prerequisites: "D06.2 · scaling and distances",
    objective: "Trace two clustering iterations with explicit ties and compare starting positions.",
    title: "Iterate nearest centers",
    label: "Priority",
    time: "40",
    prompt: "K-means 1D data [0,1,8,9], k=2 initialized at centers 0 and 1. Perform assignment/update iterations until convergence, showing how poor initialization changes early behavior. Break exact ties toward smaller indexed centroid.",
    solution: String.raw`With centers 0 and 1, only 0 joins the first group. The second gets 1, 8 and 9, because even the faraway points are slightly closer to 1. The means become 0 and 6.

The new midpoint is 3. The point 1 moves to the first group, giving {0,1} and {8,9}. Their means are 0.5 and 8.5.

The midpoint is now 4.5. No point changes group, so the centers are stable. Starting at 0 and 9 would have produced this partition on the first pass.`,
    explanation: "In one dimension the boundary between two means is their midpoint. Assign every point using the same old centers, update both means together and repeat until memberships stabilize. Track distortion to catch implementation errors.",
    example: "Centers 2 and 10 split at 6. With data 2,4,9 the updated means are 3 and 9. The boundary remains 6, so assignments are stable.",
    hints: ["Use the midpoint to make the first partition.","Recompute the boundary after every update."],
    mistake: "Stopping after the first mean update can leave points on the wrong side.",
    exit: "How would you handle an empty cluster?",
    criteria: ["Assignment sequence and ties","Final means and distortion"]
  },
  {
    id: "D14.2",
    difficulty: 'Intermediate',
    step: "Weight normalization",
    walkthrough: "Multiply each prior by its density at the point. Products .12 and .08 give membership .12/.20=.6 in the first component. For its new mean divide the weighted sum by total membership. Values 0 and 5 with weights .6 and .2 give 1/.8=1.25.\n\nFor a full iteration take points 0 and 2, equal priors and densities (.3,.1) then (.1,.3). The two rows of prior-weighted densities are (.15,.05) and (.05,.15). Divide each row by .20. The 2×2 responsibility matrix has rows (.75,.25) and (.25,.75). Each component has effective count 1. The means move to .5 and 1.5 and each updated prior is 1/2.",
    prerequisites: "D04.1 Bayes normalization",
    objective: "Normalize mixture weights for one observation and compute a responsibility-weighted mean.",
    title: "Compute soft membership",
    label: "Priority",
    time: "45",
    prompt: "A two-component mixture has equal priors; x=1 has Gaussian likelihood density 0.2 under component A and 0.6 under B. Calculate responsibilities r_A,r_B. Given points x1=1,x2=3 with responsibilities for A (.25,.75), compute the M-step updated mean of A.",
    solution: String.raw`Multiply each density by its prior. A contributes $0.5(0.2)=0.1$ and B contributes $0.5(0.6)=0.3$. Their sum, 0.4, is the density of the observation under the mixture.

Divide each contribution by 0.4. The responsibilities are 0.25 for A and 0.75 for B. They sum to one because the two components share responsibility for the point.

For the mean update, read A’s weights across both points. Its effective count is 0.25 + 0.75 = 1 and its weighted sum is 0.25 × 1 + 0.75 × 3 = 2.5. The new mean is 2.5, closer to the more heavily weighted point.`,
    explanation: "In a mixture each observation may be explained by several components. Multiply density by prior and normalize across components to get responsibilities. During estimation each responsibility contributes a fractional observation to the component count.",
    example: "For prior-weighted densities .06 and .14 the first share is .3. Values 2 and 6 with weights .3 and .7 give mean 4.8.",
    hints: ["Normalize across components for a single point.","For the new mean, normalize across points for a single component."],
    mistake: "A density value by itself is not a posterior.",
    exit: "What if every point has the same responsibility?",
    criteria: ["Posterior weights","Weighted mean and denominator"]
  },
  {
    id: "D14.3",
    difficulty: 'Advanced',
    step: "Comparing partitions",
    walkthrough: "Standardize both coordinates so changing units cannot dominate Euclidean distance. In sklearn.cluster use KMeans for compact groups or DBSCAN for connected dense regions. sklearn.mixture.GaussianMixture fits elliptical components. Use fit_predict on the same scaled rows. Exclude label −1 for DBSCAN noise and report its share. A chain of dense points can join distant groups, so inspect the plot before trusting a score.",
    prerequisites: "D14.1 assignments",
    objective: "Compare clustering methods on curved data and identify when a silhouette score is undefined.",
    title: "Compare cluster geometry",
    label: "Core",
    time: "65",
    prompt: "Implement KMeans, GaussianMixture, DBSCAN on a synthetic two-moons dataset. Scale features; compare labels visually, silhouette score when meaningful, and number of discovered clusters. Explain why silhouette is inappropriate when only one cluster or all noise.",
    solution: String.raw`Scale the coordinates once so all three methods use the same geometry. Fit each method without using the moon labels.
~~~python
from sklearn.preprocessing import StandardScaler
from sklearn.cluster import KMeans, DBSCAN
from sklearn.mixture import GaussianMixture
from sklearn.metrics import silhouette_score
import matplotlib.pyplot as plt
Z = StandardScaler().fit_transform(X)
methods = {"kmeans": KMeans(2, random_state=42),
           "gmm": GaussianMixture(2, random_state=42),
           "dbscan": DBSCAN(eps=0.25, min_samples=5)}
clusters = {}
for name, method in methods.items():
    labels = clusters[name] = method.fit_predict(Z)
    keep = labels != -1
    count = len(set(labels[keep]))
    score = (silhouette_score(Z[keep], labels[keep])
             if 1 < count < keep.sum() else None)
    print(name, count, score, "noise", (~keep).sum())
    plt.figure()
    plt.scatter(*Z.T, c=labels, s=8)
    plt.title(name)
plt.show()
~~~

Silhouette compares the distance within a group with the distance to a competing group. One cluster has no competitor. All noise leaves no points to compare. Report excluded noise alongside the score.

Inspect whether each color follows a crescent. K-means favors compact groups, a Gaussian component favors an ellipse, and DBSCAN can follow connected dense regions. A higher silhouette can still split a curved moon.`,
    explanation: "K-means uses distance to centers. A Gaussian mixture can fit tilted ellipses. DBSCAN connects dense neighborhoods and marks isolated points as noise. Silhouette compares mean distance within a cluster to the nearest alternative, so elongated clusters can score poorly.",
    example: "Within distance 2 and nearest other distance 5 give (5−2)/5=.6. A single cluster offers no other distance.",
    hints: ["Standardize once and plot all labels on identical axes.","Exclude noise explicitly and report its fraction before comparing silhouettes."],
    mistake: "Counting noise as a discovered cluster inflates the count.",
    exit: "Why might the visually best moons partition score poorly?",
    criteria: ["Three fits and plots","Noise policy and metric validity"]
  },
  {
    id: "D14.4",
    difficulty: 'Intermediate',
    step: "Eigenvectors and centering",
    walkthrough: "An eigenvector keeps its direction under multiplication. Try sum and difference directions for equal diagonal entries. Rows [2,1] and [1,2] send (1,1) to (3,3) and (1,−1) to itself. The larger variance share is 3/4. Subtract mean (1,1) from (1,3), dot with (1,1)/√2 to get √2, then multiply back and restore the mean to get (2,2).",
    prerequisites: "D03.1 dot products",
    objective: "Find a principal axis and reconstruct a centered point from its projection.",
    title: "Project onto a principal direction",
    label: "Core",
    time: "65",
    prompt: "PCA: covariance matrix [[3,1],[1,3]]. Find eigenvalues/eigenvectors, one-dimensional explained-variance ratio, and 1D reconstruction of x=(2,0) assuming centered data and principal unit vector with nonnegative components.",
    solution: String.raw`Multiplying by (1,1) gives (4,4), so equal movement in the two coordinates has eigenvalue 4. Multiplying by (1,−1) gives (2,−2), giving eigenvalue 2.

Normalize both directions by dividing by $\sqrt2$. Keep $u=(1,1)/\sqrt2$ because the larger eigenvalue accounts for $4/(4+2)=2/3$ of the variance.

The scalar coordinate of (2,0) is $x^\top u=\sqrt2$. Multiply by u to reconstruct (1,1). The discarded residual (1,−1) is perpendicular to u, as a projection requires.`,
    explanation: "For centered data the variance along a unit vector v is vᵀΣv. Maximizing under the unit constraint gives an eigenvector of the largest eigenvalue. Divide that eigenvalue by the trace for retained variance. Multiply the scalar projection by v to reconstruct.",
    example: "For covariance diag(5,1), retaining the first coordinate preserves 5/6 of variance. Point (3,4) reconstructs as (3,0) with squared error 16.",
    hints: ["Try sum and difference directions for equal diagonal entries.","Normalize the leading vector before projecting twice."],
    mistake: "A projection coefficient is a scalar, distinct from the reconstructed point.",
    exit: "How does reversing the eigenvector sign change reconstruction?",
    criteria: ["Eigenpairs and variance ratio","Projection and reconstruction"]
  },
  {
    id: "D14.5",
    difficulty: 'Olympiad',
    step: "Tight bound and monotonicity",
    walkthrough: "How can you move a sum outside a logarithm? Rewrite 1+3 as ½×2+½×6. Concavity gives log 4 ≥ ½ log 2 + ½ log 6. Each number inside a log is the original mass divided by its chosen weight. Choose weights (¼,¾) instead. Both ratios become 4, so the bound is exact.\n\nThe E-step chooses weights that make the bound touch the current log-likelihood. Hold those weights fixed. If the M-step raises the bound by .2, the new log-likelihood must also be at least .2 above the old value. This argument compares two successive fits and says nothing about a better peak elsewhere.\n\nFor fixed variance, the part of the Gaussian log density that depends on μ is −(x−μ)²/(2σ²). Maximizing its weighted sum means minimizing weighted squares. For the priors, use one multiplier for the constraint that they sum to one. Each effective count divided by its prior equals that same multiplier.",
    prerequisites: "D14.2 responsibilities",
    objective: "Derive a tight likelihood bound and explain what exact EM guarantees about successive fits.",
    title: "Derive the EM lower bound",
    label: "Extension",
    time: "55",
    prompt: "Derive the E- and M-steps for a 1D equal-variance Gaussian mixture with unknown means and priors but fixed σ². Check two updates on x=−1,1 with equal priors, σ²=1 and means −0.5,0.5. Explain why each exact EM iteration does not decrease observed log-likelihood and why it may still find a local optimum.",
    solution: String.raw`For each point, give component k weight $a_{ik}=\pi_k\exp(-(x_i-\mu_k)^2/(2\sigma^2))$. The common Gaussian normalizing constant cancels. The E-step sets $r_{ik}=a_{ik}/\sum_j a_{ij}$.

Hold those responsibilities fixed. The parameter-dependent part of the lower bound is $\sum_{i,k}r_{ik}[\log\pi_k-(x_i-\mu_k)^2/(2\sigma^2)]$. Setting the mean derivative to zero gives $\sum_i r_{ik}(x_i-\mu_k)=0$.

With positive effective count $N_k=\sum_i r_{ik}$, this yields $\mu_k=\sum_i r_{ik}x_i/N_k$. For priors summing to one, a multiplier gives $N_k/\pi_k=\lambda$. Summing counts gives λ = n, hence $\pi_k=N_k/n$.

For means ±m, the right component’s log odds at +1 are 2m. Its responsibilities at +1 and −1 are therefore $\sigma(2m)$ and $1-\sigma(2m)$, using σ here for the sigmoid. Its count stays one and both priors stay equal.

The new positive mean is $2\sigma(2m)-1=\tanh(m)$. Starting from 0.5 gives means ±0.4621 and then ±0.4318.

Jensen’s inequality gives a lower bound on observed log likelihood. Choosing the posterior responsibilities makes it tight at the current parameters. Maximizing that bound cannot decrease the observed likelihood. The likelihood can have several peaks, so this argument alone gives no global guarantee.`,
    explanation: "Insert positive weights q that sum to one into each log mixture. Concavity gives log Σq(a/q) ≥ Σq log(a/q). Equality holds when a/q is constant across components. Hold q fixed and maximize this bound under the prior sum constraint.",
    example: "For masses .2 and .3, weights .4 and .6 make both ratios .5. The lower bound then equals log .5 exactly.",
    hints: ["Find weights making Jensen tight.","Differentiate the weighted quadratic for each mean and use a multiplier for the priors."],
    mistake: "Monotonic likelihood does not rule out multiple local optima.",
    exit: "What fails if a component has zero effective count?",
    criteria: ["Normalized E-step, M-step derivation and two iterations","Tight bound and local optima"]
  },
  {
    id: "D15.1",
    difficulty: 'Intermediate',
    step: "Synchronous updates",
    walkthrough: "Suppose A pays 1 to enter B, and B pays 4 to finish. At discount .5 and zero initial values, the first sweep gives (1,4). Only the next sweep uses that 4 to produce (3,4). Read from an unchanged copy during each sweep.",
    prerequisites: "D04.1 · conditional expectations",
    objective: "Compute two synchronous backups and solve for values that remain unchanged by another sweep.",
    title: "Sweep state values synchronously",
    label: "Priority",
    time: "35",
    prompt: "A deterministic MDP has A→B reward 0, B→terminal reward 10 and A→terminal reward 3; discount γ=.8. Starting V0=0, perform two synchronous value-iteration sweeps for A and B, then find V*.",
    solution: String.raw`A synchronous sweep reads only the previous values. Initially B is worth zero, so A compares stopping for 3 with moving for $0+0.8(0)=0$. B can collect 10. The first sweep gives (3,10).

Now A can see B’s reward. Its alternatives are 3 and $0+0.8(10)=8$. B still gives 10. The second sweep gives (8,10).

Another sweep changes neither entry. Thus $V^*(A)=8$ and $V^*(B)=10$. The optimal route goes through B.`,
    explanation: "One Bellman sweep extends the planning horizon by one transition. Compute every new value from the same frozen old table. Terminal continuation is zero, even if entering the terminal pays a reward.",
    example: "If a detour pays 6 on its second step with discount .5, its present value is 3. An immediate 4 still wins.",
    hints: ["Write a column for each sweep.","Do not use a newly computed neighbor until the next column."],
    mistake: "In-place updates change intermediate sweep values.",
    exit: "At which discount would the two routes tie?",
    criteria: ["Two synchronized tables","Stable value and policy"]
  },
  {
    id: "D15.2",
    difficulty: 'Intermediate',
    step: "Terminal branch",
    walkthrough: "With reward 2, discount .5 and best next estimate 8, the target is 6 if play continues or 2 if finished. From estimate 4 and step .25 the updated values are 4.5 and 3.5 respectively.",
    prerequisites: "D15.1 discounted backups",
    objective: "Compare terminal and continuing updates and identify which policy supplies the target.",
    title: "Update one action value",
    label: "Priority",
    time: "40",
    prompt: "Q-learning: Q(s,a)=2, reward=−1, γ=.9, α=.25, next-state max Q=6. Calculate updated Q. Repeat if terminal transition. Explain off-policy feature of Q-learning.",
    solution: String.raw`For a nonterminal step the target includes the best estimated future value. It is −1 + 0.9 × 6 = 4.4. The current estimate is 2, so the prediction error is 2.4.

Move one quarter of the way toward the target. The updated value is 2 + 0.25 × 2.4 = 2.6.

At termination the target is just −1. The update becomes 2 + 0.25 × (−3) = 1.25. Q-learning is off-policy because the nonterminal target uses the best next action even when exploration actually chooses another one.`,
    explanation: "A temporal difference compares a sampled target with the current estimate. Move a fraction α of that difference. A terminal observation has no future reward. Q-learning targets a greedy continuation even if data came from exploration.",
    example: "At estimate 5, target 1 and step .1, the change is −.4 and the updated value 4.6. It stays between old estimate and target.",
    hints: ["Write the two targets before applying the learning rate.","Compare the behavior action with the maximum in the target."],
    mistake: "Bootstrapping from a terminal state invents rewards.",
    exit: "How would SARSA change the next-action term?",
    criteria: ["Two targets and updates","Off-policy explanation"]
  },
  {
    id: "D15.3",
    difficulty: 'Advanced',
    step: "Building a transition rule",
    walkthrough: "Define what a blocked move does before iterating. If it stays put at cost .2 with discount .5 and current value 2, its candidate is −.2+.5×2=.8. A terminal exit paying 1 wins. Compare every candidate from the old table and save the maximizing direction. Treating walls as zero-value exits can invent shortcuts. Discount below one makes repeated backups contract.",
    prerequisites: "D15.1 synchronous sweeps",
    objective: "Implement grid transitions and extract a greedy action map from converged values.",
    title: "Extract a grid policy",
    label: "Core",
    time: "75",
    prompt: "Implement value iteration in a small 3×3 gridworld with terminal goal +1, obstacle, step cost −0.04, discount .9. Define transitions precisely, stop when max change<1e−6, output policy arrows and values. For a shared reference use (0,0) start, (1,1) wall and (2,2) goal.",
    solution: String.raw`Use (row, column) coordinates. Hitting the boundary or wall keeps you in place and still costs 0.04. Entering the goal earns 1 once. The goal itself has no remaining value.
~~~python
cells = {(r, c) for r in range(3) for c in range(3)} - {wall}
def step(s, action):
    t = (s[0] + action[0], s[1] + action[1])
    if t not in cells:
        t = s
    return t, 1.0 if t == goal else -0.04

values = dict.fromkeys(cells, 0.0)
def score(s, a):
    t, reward = step(s, a)
    return reward + gamma * values[t]
~~~

Build a new table before replacing the old one. Otherwise a state visited late in the sweep could read a neighbor’s newly computed value.
~~~python
while True:
    new = {s: max(score(s, a) for a in actions) for s in cells - {goal}}
    new[goal] = 0.0
    delta = max(abs(new[s] - values[s]) for s in cells)
    values = new
    if delta < 1e-6:
        break
for s in sorted(cells - {goal}):
    best = max(actions, key=lambda a: score(s, a))
    print(s, values[s], "↓↑→←"[actions.index(best)])
~~~

One step away the value is 1. Each extra step applies $v\mapsto-0.04+0.9v$, giving 0.86, 0.734 and 0.6206 at the start. Right twice then down twice and the reverse order are equally good.`,
    explanation: "Model each state-action pair as a next state, immediate reward and terminal flag. Apply a synchronous maximum over four action returns. At convergence, recompute the maximizing action from the final values and mark ties consistently.",
    example: "With entry reward 2, step cost −.1 and discount .5, the cell adjacent to the goal has value 2. Two steps away the value is .9.",
    hints: ["Define wall collisions and goal entry first.","Measure the largest absolute change over all free cells per sweep."],
    mistake: "Paying the entry reward repeatedly inflates values near the goal.",
    exit: "Which arrows can tie on a shortest path?",
    criteria: ["Transition contract and tolerance","Policy and value verification"]
  },
  {
    id: "D15.4",
    difficulty: 'Advanced',
    step: "Coverage and evaluation",
    walkthrough: "For a two-step route paying −1 then 4 at discount .5 the return is 1. Log each episode and average consecutive windows to suppress noise. Separate exploratory play from evaluation with exploration off. If an action is never visited its estimate can remain arbitrary. Cap episode length to handle loops and compare greedy returns since multiple routes can tie.",
    prerequisites: "D15.2 Q updates, D15.3 grid policy",
    objective: "Plot learning progress and explain discrepancies between learned and planned actions.",
    title: "Learn by exploration",
    label: "Core",
    time: "65",
    prompt: "Implement tabular epsilon-greedy Q-learning on the SAME gridworld. Use 10,000 episodes, compare learned greedy policy to value-iteration optimum, and plot return moving average. Explain limitations.",
    solution: String.raw`Reuse step and actions from the previous part. An exploratory move samples uniformly. Otherwise the agent chooses the largest stored value. The update always uses the greedy future estimate and stops bootstrapping at the goal.
~~~python
import random
import matplotlib.pyplot as plt
rng = random.Random(42)
Q = {(s, a): 0.0 for s in cells for a in actions}
def greedy(s):
    return max(actions, key=lambda a: Q[s, a])

returns = []
for episode in range(10000):
    s, total = start, 0.0
    for t in range(100):
        a = rng.choice(actions) if rng.random() < 0.1 else greedy(s)
        nxt, r = step(s, a)
        total += gamma ** t * r
        target = r if nxt == goal else r + gamma * Q[nxt, greedy(nxt)]
        Q[s, a] += 0.2 * (target - Q[s, a])
        s = nxt
        if s == goal:
            break
    returns.append(total)
~~~

Switch off exploration to evaluate. Collect the greedy route with a cap so a mistaken loop cannot run forever. Smooth the training returns over 100 episodes.
~~~python
path = [start]
while path[-1] != goal and len(path) <= 100:
    s = path[-1]
    path.append(step(s, greedy(s))[0])
print(path)
plt.plot([sum(returns[i-100:i]) / 100 for i in range(100, len(returns)+1)])
plt.show()
~~~

A four-move path matches the optimal length. Tied optimal actions can produce different arrows. Training returns can stay below 0.6206 because the agent still explores. One successful path says little about states it rarely visited.`,
    explanation: "With probability ε choose uniformly, otherwise choose a maximizing action. Update only the visited state-action pair. Exploration affects observed returns even after the greedy policy is good. Evaluate the frozen greedy policy separately.",
    example: "With ε=.2 and four actions, a unique greedy action is chosen with probability .8+.2/4=.85.",
    hints: ["Reuse exactly the planner’s transition function.","Cap episode length and compare against all optimal tied actions."],
    mistake: "Different tie choices alone do not imply a worse policy.",
    exit: "How could poor exploration leave part of the table unreliable?",
    criteria: ["Episode loop and terminal targets","Return curve and optimality comparison"]
  },
  {
    id: "D15.5",
    difficulty: 'Olympiad',
    step: "Bounding changing maximizers",
    walkthrough: "When an argmax can switch, compare at the winner of one side first. For functions f(x)=max(2x,1−x), each branch changes by at most 2 times the input change. The branch winning at x can beat the whole maximum at y by no more than this, since its own value at y is available.\n\nReverse x and y for the absolute bound. A probability-weighted average also cannot exceed the largest absolute change. A factor below one shrinks successive differences geometrically, giving a convergent sequence in finite-dimensional space.",
    prerequisites: "D15.1 Bellman operator",
    objective: "Bound the distance between two backups and deduce convergence for a discounted process.",
    title: "Prove contraction",
    label: "Extension",
    time: "55",
    prompt: "Prove the Bellman optimality operator T is a γ-contraction in sup norm when 0≤γ<1. Explain what this implies for value iteration.",
    solution: String.raw`Let $d=\|V-W\|_\infty$, the largest difference at any state. For one fixed action, the immediate rewards cancel. The remaining difference is a discounted weighted average of successor differences, each bounded in magnitude by d.

The weights are probabilities summing to one, so the change in any action value is at most γd. Even if the best action changes, the maximum cannot rise by more than γd. Swap V and W to get the same bound on a decrease.

Take the largest change over all states. This gives $\|TV-TW\|_\infty\le\gamma d$. With γ < 1 the map contracts.

For finite states and bounded rewards, successive changes shrink geometrically. Their tail tends to zero, so the iterates converge in the complete space of value vectors. Continuity makes the limit a fixed point.

Two fixed points at distance d would satisfy $d\le\gamma d$, forcing d = 0. At γ = 0 one sweep suffices. At γ = 1 a zero-reward self-loop can leave every value fixed.`,
    explanation: "The sup norm is the largest absolute coordinate. An expectation cannot exceed the largest absolute input in magnitude. Two maxima differ by at most the largest paired difference. Compose these facts and track the discount factor.",
    example: "For vectors (4,1) and (3,5), the maxima differ by 1 while the largest paired difference is 4. Different maximizers cause no problem.",
    hints: ["Use the maximizing action for one vector as a candidate for the other.","Cancel identical rewards before bounding the transition average."],
    mistake: "The argument needs a discount strictly below one for contraction.",
    exit: "How many powers of γ appear after k sweeps?",
    criteria: ["Maximum inequality and expectation","Convergence and uniqueness"]
  },
  {
    id: "D16.1",
    difficulty: 'Introductory',
    step: "One full forward pass",
    walkthrough: "Take input (1,2), identity weights and biases (−2,1). Pre-activations (−1,3) become (0,3). Output weights (4,2) and bias −1 yield 5. With target 3 the half squared loss is 2. Save the pre-activations for the gate test.",
    prerequisites: "D05.1 affine layers, D10.1 gates",
    objective: "Record the intermediate vectors needed to reproduce a network prediction and loss.",
    title: "Cache the forward pass",
    label: "Priority",
    time: "35",
    prompt: "For x=(1,2), W=[[1,−1],[2,1]] (input-by-hidden), b=(0,0), ReLU, v=(1,−2), c=1, target y=0 and loss 0.5(z−y)^2, calculate hidden activations, output and loss.",
    solution: String.raw`Read each column of W as the weights feeding one hidden unit. The first receives $1(1)+2(2)=5$. The second receives $1(-1)+2(1)=1$. Both biases are zero.

Both inputs are positive, so ReLU keeps h = (5,1). Cache those positive signs for the backward pass.

Apply the output weights and add the bias. The score is $z=5(1)+1(-2)+1=4$. With target zero the loss is $4^2/2=8$.`,
    explanation: "With row inputs each column of the weight matrix belongs to one hidden unit. Add its bias before applying the gate. Preserve preactivations for the backward pass, combine hidden responses with output weights and evaluate the scalar loss.",
    example: "For x=(2,1) and hidden column (−1,1), the preactivation is −1 with zero bias. The unit contributes zero even if its output weight is huge.",
    hints: ["Label input rows and hidden columns.","Compute both gate inputs before clipping negatives."],
    mistake: "Multiplying W by a column input uses a different weight convention.",
    exit: "How many scalars should the final prediction contain?",
    criteria: ["Preactivations and gated values","Prediction and loss"]
  },
  {
    id: "D16.2",
    difficulty: 'Intermediate',
    step: "Outer product orientation",
    walkthrough: "For a row input times W, entry Wᵢⱼ connects input i to hidden unit j. Multiply input i by the error arriving at j. If input is (3,4) and the errors are (2,0), the rows are (6,0) and (8,0). The second column vanishes behind a closed gate.",
    prerequisites: "D16.1 activations, D10.1 derivatives",
    objective: "Propagate a scalar error through both layers and verify every gradient shape.",
    title: "Form an outer-product gradient",
    label: "Priority",
    time: "45",
    prompt: "For D16.1 with x=(1,2), W=[[1,−1],[2,1]], b=0, h=ReLU(xW+b), z=h·v+c, v=(1,−2), c=1 and L=z²/2, compute ∂L/∂v, ∂L/∂c, ∂L/∂b and ∂L/∂W analytically. Confirm every tensor dimension.",
    solution: String.raw`The forward pass gave h = (5,1) and z = 4. Since $L=z^2/2$, the signal entering the output layer is 4.

Multiply that signal by each hidden activation to get $\nabla_v L=4(5,1)=(20,4)$. The output bias c contributes directly, so its scalar derivative is 4.

Send the same signal backward through v. Both ReLU inputs were positive, so the hidden derivatives remain $4(1,-2)=(4,-8)$. That is also the two-entry bias gradient.

Each row of the weight gradient multiplies this pair by one input feature. The first row uses 1 and the second uses 2. This gives [[4,−8],[8,−16]], matching the two inputs by two hidden units of W.`,
    explanation: "A weight connecting input i to hidden unit j has derivative xᵢ times the error signal arriving at j. Stack all pairs as an outer product. Apply the ReLU mask before distributing the hidden signal to weights and biases.",
    example: "Input (2,3) and hidden error (−1,4) give rows (−2,8) and (−3,12). Their arrangement identifies which input fed each unit.",
    hints: ["Start with the output residual and differentiate the dot product.","Compute the bias gradient first and reuse it for each row of W."],
    mistake: "An inner product collapses the matrix to one number.",
    exit: "How are bias contributions combined across a batch?",
    criteria: ["Output derivatives and gate","Hidden outer product and shapes"]
  },
  {
    id: "D16.3",
    difficulty: 'Advanced',
    step: "Batch derivative scaling",
    walkthrough: "For two examples, each class derivative is (probability minus target indicator)/2 because loss is averaged. With hidden matrix H shaped (2,4) and output error E shaped (2,3), H.T @ E adds both contributions into (4,3). Pass E @ W.T through the positive activation mask before computing the first gradient. Use axis=1, keepdims=True for row maxima and sums. Updating W before this pass mixes parameter versions and spoils the gradient.",
    prerequisites: "D16.2 layer derivatives, D10.2 softmax",
    objective: "Train a NumPy classifier with stable probabilities and hand-coded gradients.",
    title: "Implement stable backpropagation",
    label: "Core",
    time: "85",
    prompt: "Implement from scratch in NumPy: two-layer network X→ReLU→softmax, cross-entropy, minibatches, backprop, and SGD. Train on make_blobs(n_samples=300,centers=3,n_features=2). No sklearn neural network; sklearn is allowed only for data generation and split.",
    solution: String.raw`Use one row per example. Cache the hidden input z so the reverse pass knows which units were active. Subtracting each row’s maximum leaves softmax unchanged and prevents overflow.
~~~python
def loss_grad(x, labels, params):
    w, b, v, c = params
    z = x @ w + b
    h = np.maximum(z, 0)
    scores = h @ v + c
    scores -= scores.max(axis=1, keepdims=True)
    logp = scores - np.log(np.exp(scores).sum(axis=1, keepdims=True))
    rows = np.arange(len(labels))
    loss = -logp[rows, labels].mean()
    ds = np.exp(logp)
    ds[rows, labels] -= 1
    ds /= len(labels)
    dz = (ds @ v.T) * (z > 0)
    return loss, (x.T @ dz, dz.sum(0), h.T @ ds, ds.sum(0))
~~~

Subtracting one at the true class implements probability minus target. Divide once by batch size because the loss is a mean. Bias gradients sum across examples. Compute all four gradients before changing any parameter.
~~~python
def fit(width, rate=0.03, decay=0.0):
    gen = np.random.default_rng(42)
    params = (gen.normal(0, 0.1, (2, width)), np.zeros(width),
              gen.normal(0, 0.1, (width, 3)), np.zeros(3))
    train_loss, valid_loss = [], []
    for epoch in range(20):
        order = gen.permutation(len(y_train))
        for start in range(0, len(order), 32):
            idx = order[start:start+32]
            _, grads = loss_grad(X_train[idx], y_train[idx], params)
            for p, g in zip(params, grads):
                if p.ndim == 2:
                    g = g + decay * p
                p -= rate * g
        train_loss.append(loss_grad(X_train, y_train, params)[0])
        valid_loss.append(loss_grad(X_valid, y_valid, params)[0])
    return params, train_loss, valid_loss

params, losses, validation_losses = fit(16)
W1, b1, W2, b2 = params
print(losses[0], losses[-1])
~~~

For width 16, the weight shapes are (2,16) and (16,3). The last loss should be below the first. A lower training loss checks learning, while the next exercise checks the derivatives themselves.`,
    explanation: "For each row subtract its maximum logit before exponentiation. Divide by that row’s exponential sum. For mean cross-entropy the score gradient is probabilities minus one-hot targets divided by batch size. Use cached activations to accumulate matrix gradients before changing any weights.",
    example: "Logits (1000,1000) become (0,0) and give (.5,.5) without overflow. With the second label and one row the derivative is (.5,−.5).",
    hints: ["Trace a [batch,features] array through both matrices.","Keep a copy of probabilities and sum bias gradients over rows."],
    mistake: "Updating the last matrix before backpropagating changes upstream derivatives.",
    exit: "Why should each score-gradient row sum to zero?",
    criteria: ["Stable forward and loss","Minibatch derivatives and SGD"]
  },
  {
    id: "D16.4",
    difficulty: 'Advanced',
    step: "Choosing a perturbation",
    walkthrough: "Taylor expansions at w±h share their constant and even powers. Subtract and divide by 2h to leave the derivative plus error of order h² for smooth loss. For a cubic at 2 with h=.1 the estimate is 12.01 versus 12. Restore the original coordinate between probes. A changing batch or a gate crossing zero defeats the smooth fixed-function comparison.\n\nFor a one-row linear predictor with x=[2,1], weights [1,1] and target 2, half squared loss is .5. The first derivative is (3−2)×2=2. Change only the first weight by ±.01. Losses are .5202 and .4802, so (.5202−.4802)/.02=2. Restore the weight. The absolute discrepancy is zero. A larger error suggests a sign, reduction or indexing bug.",
    prerequisites: "D16.3 loss implementation",
    objective: "Compare an analytic derivative with a two-sided estimate at a named coordinate.",
    title: "Check a single coordinate",
    label: "Core",
    time: "50",
    prompt: "Build gradient checker for W1[0,0], W2[0,1], b1[0]. Compare centered finite difference to analytic derivative. Explain failure of gradient check exactly at a ReLU kink. Use the mean cross-entropy network from D16.3. Report coordinate, analytic value, estimate and discrepancy.",
    solution: String.raw`Use the same parameters and rows for every evaluation. Moving one coordinate by ±ε puts the two samples 2ε apart. Restore the original coordinate before checking the next one.
~~~python
epsilon = 1e-5
_, grads = loss_grad(X_train, y_train, params)
gradients = {}
for name, k, idx in [("W1[0,0]", 0, (0,0)), ("W2[0,1]", 2, (0,1)), ("b1[0]", 1, (0,))]:
    p = params[k]
    old = p[idx]
    try:
        p[idx] = old + epsilon
        plus = loss_grad(X_train, y_train, params)[0]
        p[idx] = old - epsilon
        minus = loss_grad(X_train, y_train, params)[0]
    finally:
        p[idx] = old
    analytic = grads[k][idx]
    estimate = (plus - minus) / (2 * epsilon)
    gradients[name] = (analytic, estimate)
    print(name, analytic, estimate, abs(analytic - estimate))
~~~

At a ReLU input of zero, the left slope is 0 and the right slope is 1. A centered check of ReLU itself returns 0.5, whereas the code chooses slope 0. Check whether either perturbation changed a gate before blaming backpropagation.`,
    explanation: "A centered difference samples the same loss just above and below a parameter. Freeze data and randomness and restore the original value. Compare derivatives with a relative error and an absolute tolerance near zero. A gate switching sign invalidates a smoothness assumption.",
    example: "For t² at t=3, (3.01²−2.99²)/.02=6. For ReLU at zero the same symmetric estimate gives .5 although many libraries pick derivative zero.",
    hints: ["Perturb one scalar on a tiny fixed batch in float64.","Check whether either perturbation changed a gate sign."],
    mistake: "One-sided mutation without restoration contaminates the next check.",
    exit: "Why can a smaller step eventually make accuracy worse?",
    criteria: ["Three restored perturbations","Tolerance and kink diagnosis"]
  },
  {
    id: "D16.5",
    difficulty: 'Advanced',
    step: "Controlling capacity",
    walkthrough: "A hidden unit adds one weight per input, one bias and one connection per output. With two inputs and three outputs that is six parameters per unit. Keep splits and update budgets fixed to study width. Compare multiple initializations because a single unlucky start can look like underfitting.",
    prerequisites: "D16.3 training loop, D09.3 diagnostics",
    objective: "Vary width under fixed conditions and use loss curves to diagnose a failure.",
    title: "Design a capacity sweep",
    label: "Extension",
    time: "55",
    prompt: "Propose an experiment varying hidden units (4,16,64), weight decay, and learning rate without using test labels. Report training-vs-validation cross-entropy, plot learning curves, and write a 1-paragraph failure analysis.",
    solution: String.raw`Reuse fit from D16.3. Hold data and training length fixed and start each trial from scratch. Compare widths at the same learning rate and decay, then change one of those settings at a time.
~~~python
import matplotlib.pyplot as plt
curves = {}
for width in (4, 16, 64):
    for rate, decay in [(0.03, 0), (0.01, 0), (0.03, 0.001)]:
        _, tr, va = fit(width, rate, decay)
        print(width, rate, decay, tr[-1], va[-1])
        if rate == 0.03 and decay == 0:
            curves[width] = (tr, va)
            plt.plot(tr, label=f"{width} train")
            plt.plot(va, "--", label=f"{width} validation")
plt.legend()
plt.show()
~~~

Read the two curves together. Falling training loss with rising validation loss suggests overfitting. High losses on both can mean insufficient capacity or poor optimization. Compare the slower learning rate before attributing the result to width.

In the report cite the epoch where the curves separate, compare the controlled change, and name one alternative explanation. Repeat with additional seeds before making a strong claim.`,
    explanation: "Width changes the number of hidden features. Weight decay discourages large coefficients. Step size changes optimization speed and stability. Compare loss curves at matched budgets so slow optimization is distinguishable from a generalization gap.",
    example: "Training loss .08 and validation loss .72 after both started near 1 suggest a gap. Two nearly flat losses near 1 suggest checking updates first.",
    hints: ["Start with a reproducible center configuration.","Change one factor at a time and plot both curves against epoch."],
    mistake: "A test-selected configuration contaminates the final estimate.",
    exit: "Which curve would suggest the step size is unstable?",
    criteria: ["Sweep controls and curves","Failure diagnosis and holdout"]
  },
  {
    id: "D17.1",
    difficulty: 'Intermediate',
    step: "Last legal window",
    walkthrough: "For side 6, pad one on each end to get 8. Width 3 and stride 2 allow starts 0,2,4. A 3×3 kernel across two channels uses 18 weights plus one bias. Four such filters give 76 parameters shared across all positions.\n\nFor a 6×6 image, a valid 3×3 convolution at stride 1 yields 4×4. Pooling 2×2 at stride 2 yields 2×2. Two adjacent convolution windows overlap, so one pooled output sees four original rows and four columns. The next pooled output begins two input columns later. Track both field size and spacing.",
    prerequisites: "D05.1 parameter counts",
    objective: "Derive spatial output dimensions and count shared filter weights and biases.",
    title: "Count convolution parameters",
    label: "Priority",
    time: "40",
    prompt: "Conv2D input 32×32×3, 16 filters of 5×5, stride 2, padding 1. Calculate output height/width/channels and trainable parameters including biases.",
    solution: String.raw`Padding adds one pixel on each side. Along one axis a filter of width 5 can start at offsets 0, 2, …, 28 within the padded length 34. That gives $\lfloor(34-5)/2\rfloor+1=15$ positions.

The same count applies vertically. Each filter makes one map, giving an output of 15 × 15 × 16.

One filter sees all three channels, so it learns 5 × 5 × 3 = 75 weights and one bias. Sixteen filters learn 16 × 76 = 1216 numbers. The same weights are reused at every position.`,
    explanation: "A filter spans all input channels and slides across padded spatial dimensions. A valid start must leave space for the entire filter. Count stride-sized steps plus the first placement. All placements share the same weights and filter bias.",
    example: "A length-9 signal, width 3 and stride 2 allow starts 0,2,4,6. With two input channels each filter needs 6 weights and one bias.",
    hints: ["Count legal starts along one axis.","Multiply parameters per filter by output channels only."],
    mistake: "Multiplying by spatial output size counts reused weights repeatedly.",
    exit: "Does changing stride affect parameter count?",
    criteria: ["Spatial floor and channels","Weights and biases"]
  },
  {
    id: "D17.2",
    difficulty: 'Introductory',
    step: "Moving across windows",
    walkthrough: "For two rows [1,3,6,2] and [5,7,0,4], take adjacent disjoint 2×2 windows. Maxima give [7,6]. Sums 16 and 12 divided by four give means [4,3].",
    prerequisites: "Entry · array indexing",
    objective: "Apply two pooling rules to the same windows and compare the resulting arrays.",
    title: "Pool local responses",
    label: "Priority",
    time: "45",
    prompt: "Compare max-pooling vs average-pooling on matrix [[1,2,3,4],[5,6,7,8],[9,10,11,12],[13,14,15,16]] with nonoverlapping 2×2 windows. Show both 2×2 outputs.",
    solution: String.raw`The upper-left window contains 1, 2, 5 and 6. Its maximum is 6 and its average is (1 + 2 + 5 + 6)/4 = 3.5. Move two columns to the right for the next window.

Taking the largest entry in each of the four windows gives [[6,8],[14,16]].

Averaging each window gives [[3.5,5.5],[11.5,13.5]]. Both methods reduce the spatial size in the same way. The maximum preserves a local peak, while the mean also responds to smaller entries.`,
    explanation: "Pooling processes each channel separately. Max pooling preserves the strongest activation in each window. Average pooling preserves the mean response. Nonoverlapping windows advance by their own size along both axes.",
    example: "For [[0,8],[2,2]] the maximum is 8 and the mean is 3. Moving the 8 within this window leaves both unchanged.",
    hints: ["Mark the four tiles before reducing.","Write each reduction into the corresponding output tile position."],
    mistake: "Flattening first may combine unrelated neighbors.",
    exit: "Which operation routes gradient only to a unique winner?",
    criteria: ["Correct windows and maxima","Means and output order"]
  },
  {
    id: "D17.3",
    difficulty: 'Advanced',
    step: "CNN shape contract",
    walkthrough: "nn.Conv2d(1,4,3,padding=1) preserves an 8×8 image at stride one because padding supplies the two extra border positions. nn.MaxPool2d(2) halves each side. Flatten leaves 4×4×4=64 features. A changed stride breaks a hard-coded head width. Probe a batch and sum p.numel() over parameters to check size before fitting.",
    prerequisites: "D17.1 convolution, D17.2 pooling, D05.3 checkpointing",
    objective: "Train and save an image network, verifying its flatten size, model size and validation accuracy.",
    title: "Build a shape-safe CNN",
    label: "Core",
    time: "85",
    prompt: "Train a small CNN for FashionMNIST with Conv2d(1,16,3,padding=1)→ReLU→MaxPool2d(2)→Conv2d(16,32,3,padding=1)→ReLU→MaxPool2d(2)→Flatten→Linear(32·7·7,10). Measure validation accuracy and model size. Include checkpointing.",
    solution: String.raw`Padding preserves the spatial size in each convolution. Pooling halves it twice, from 28 to 14 to 7. After the second pool, each image has 32 × 7 × 7 = 1568 features.
~~~python
def make_cnn():
    return nn.Sequential(
        nn.Conv2d(1, 16, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),
        nn.Conv2d(16, 32, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),
        nn.Flatten(), nn.Linear(32 * 7 * 7, 10))
~~~

Train on the starter batches. Switch to evaluation mode and count hits over the full validation split. Only replace the checkpoint when accuracy improves.
~~~python
def train_cnn(loader, save=False):
    torch.manual_seed(42)
    model = make_cnn()
    opt = torch.optim.Adam(model.parameters(), lr=0.001)
    best = -1
    for epoch in range(3):
        model.train()
        for x, y in loader:
            opt.zero_grad()
            loss = nn.CrossEntropyLoss()(model(x), y)
            loss.backward()
            opt.step()
        model.eval()
        with torch.no_grad():
            hits = sum((model(x).argmax(1) == y).sum().item()
                       for x, y in validation)
        acc = hits / len(valid)
        if acc > best:
            best = acc
            if save:
                torch.save(model.state_dict(), "model.pt")
    return model, best

model, best = train_cnn(batches, save=True)
model.load_state_dict(torch.load("model.pt", weights_only=True))
print(best, sum(p.numel() for p in model.parameters()))
~~~

The two convolutions use 16 × (9 + 1) = 160 and 32 × (144 + 1) = 4640 parameters. The classifier uses 1569 × 10 = 15690. Check the printed total against 20490.`,
    explanation: "Padding can preserve spatial size while pooling halves it. The next convolution must accept the previous channel count. Flatten only after the final pool. Measure model size by summing trainable tensor elements and validate the saved checkpoint on the original split.",
    example: "A 24×24 image after two factor-two pools has side 6. With eight final channels the classifier sees 8×6×6=288 features per example.",
    hints: ["Write a shape trace for one dummy batch.","Count every filter bias and the output bias separately."],
    mistake: "Pooling the batch dimension mixes different images.",
    exit: "How would a larger image change the classifier width?",
    criteria: ["Shape trace and parameter count","Training and checkpoint validation"]
  },
  {
    id: "D17.4",
    difficulty: 'Advanced',
    step: "Label-preserving transformations",
    walkthrough: "An augmentation assumes the transformed image retains its label. Apply torchvision.transforms.RandomHorizontalFlip only to training images. A validation set that changes randomly between runs confounds the comparison. For 90 correct before and 87 after on 100 fixed rows, the change is −3 percentage points. Inspect which classes flipped.",
    prerequisites: "D17.3 CNN training",
    objective: "Compare matched runs with and without augmentation and defend the label assumption.",
    title: "Test a label invariance",
    label: "Core",
    time: "50",
    prompt: "Run ablation on data augmentation: baseline ToTensor vs random horizontal flips and small rotations. Use consistent split, seed, and model. For FashionMNIST, discuss why flips may sometimes change label semantics.",
    solution: String.raw`Keep the validation loader untouched. Wrap only the training examples so the original tensor serves as the clean baseline. The two loaders below use separate generators initialized with the same seed.
~~~python
from torchvision import transforms as T
augment = T.Compose([T.RandomHorizontalFlip(), T.RandomRotation(5)])
class Augmented:
    def __len__(self):
        return len(train)
    def __getitem__(self, index):
        x, y = train[index]
        return augment(x), y

ablation = {}
for name, data in [("baseline", train), ("augmented", Augmented())]:
    loader = DataLoader(data, batch_size=64, shuffle=True,
                        generator=torch.Generator().manual_seed(42))
    _, ablation[name] = train_cnn(loader)
print(ablation)
~~~

Compare the best clean validation accuracies using the same three-epoch budget. A flipped shoe usually remains a shoe, but a directional design or a left-versus-right label can change meaning. Inspect transformed samples and repeat across seeds before claiming a benefit.`,
    explanation: "An augmentation asserts the label should survive a transformation. Audit several transformed examples before training. Compare with identical base images, validation preprocessing and initialization. Use per-class changes to detect harm hidden by the average.",
    example: "A left-arrow icon becomes a right arrow under a horizontal flip. A color classifier might tolerate the same flip because its target ignores direction.",
    hints: ["Keep augmentation out of validation.","Inspect errors on orientation-sensitive examples in both runs."],
    mistake: "Sharing one mutable transform between split subsets can augment validation too.",
    exit: "What would make a rotation unsafe for digits?",
    criteria: ["Controlled transformations","Classwise evidence and semantics"]
  },
  {
    id: "D17.5",
    difficulty: 'Intermediate',
    step: "Isolating faults",
    walkthrough: "Check one boundary at a time. Compare the tensor entering loss with the last linear output, assert the original row count survives flattening, and inspect each dropout layer’s training flag after eval(). Identical outputs on two trials alone cannot prove dropout is disabled.",
    prerequisites: "D17.3 layer shapes, D11.1 modes",
    objective: "Reproduce three failures and write assertions that distinguish their causes.",
    title: "Localize CNN defects",
    label: "Extension",
    time: "50",
    prompt: "Find and repair three deliberate CNN bugs: (a) applying softmax before CrossEntropyLoss, (b) flattening to wrong dimension, (c) evaluating while dropout still enabled. Provide diagnostic assertions.",
    solution: String.raw`Rebuild the head for the 32 × 7 × 7 features. Leave the linear layer last because cross-entropy already computes the log-softmax. Feeding probabilities into it a second time changes the objective.
~~~python
model = make_cnn()
model.load_state_dict(torch.load("model.pt", weights_only=True))
model.eval()
x, y = next(iter(validation))
with torch.no_grad():
    flat = model[:-1](x)
    logits = model(x)
    assert flat.shape == (len(y), 1568)
    assert isinstance(model[-1], nn.Linear)
    assert logits.shape == (len(y), 10)
    assert torch.isfinite(logits).all()
    assert all(not layer.training for layer in model.modules())
    assert torch.allclose(logits, model(x))
~~~

A wrong flatten size first appears at the input to the classifier. Active dropout can change repeated predictions. Evaluation mode turns dropout off, while the no-grad block independently avoids recording derivatives.`,
    explanation: "Test model boundaries with tiny batches. The loss contract concerns raw scores, the classifier contract concerns feature width and validation concerns stochastic layer state. Isolate each with a separate test so an early failure cannot hide later defects.",
    example: "A [3,8,4,4] activation must flatten to [3,128]. A reshape to [6,64] preserves element count while silently changing the batch.",
    hints: ["Inspect the last module and the pre-classifier tensor.","Repeat a validation forward pass on identical inputs after disabling dropout."],
    mistake: "Disabling gradients alone leaves dropout mode unchanged.",
    exit: "Which defect can survive a shape-only test?",
    criteria: ["Three repairs","Independent diagnostic assertions"]
  },
  {
    id: "D18.1",
    difficulty: 'Intermediate',
    step: "Token and document counts",
    walkthrough: "For “a a b” and “b”, vectors (2,1) and (0,1) have dot product 1 and lengths √5 and 1, so cosine is 1/√5. Token a occurs twice but in only one document. Use document count for rarity and occurrence count for local weight.",
    prerequisites: "D03.1 dot products",
    objective: "Compute document weights from token counts and measure similarity before weighting.",
    title: "Weight rare terms",
    label: "Priority",
    time: "35",
    prompt: "Two documents: D1='cat cat dog', D2='dog bird'; use raw term frequency and smoothed idf = ln((N+1)/(df+1))+1. Compute idf(cat),idf(dog),idf(bird), then tf-idf for D1. Check the cosine similarity of the two raw count vectors.",
    solution: String.raw`Document frequency counts documents containing a word. Cat appears twice in the first document but in only one document overall. Bird also appears in one. Dog appears in both.

With N = 2 the IDFs for cat and bird are $1+\ln(3/2)\approx1.4055$. For dog the ratio is 3/3, giving IDF 1.

Using (cat, dog, bird) order, D1 has counts (2,1,0). Multiply elementwise by the IDFs to get approximately (2.8109,1,0).

For the requested raw cosine, D2 has counts (0,1,1). Only dog contributes to the dot product. Divide 1 by $\sqrt5\sqrt2$ to get about 0.3162.`,
    explanation: "Term frequency counts occurrences within one document. Document frequency counts documents containing at least one occurrence. Inverse document frequency downweights words found almost everywhere. Fix vocabulary order and state the normalization convention.",
    example: "If a word appears five times in one of three documents its df is 1. With add-one smoothing its idf is 1+ln(4/2), so raw weight is 5(1+ln 2).",
    hints: ["Make one presence row per document.","Multiply the resulting idf vector by the first document’s raw counts."],
    mistake: "Repeated appearances do not increase document frequency within a document.",
    exit: "What weight does an absent term receive?",
    criteria: ["Document counts, idf and raw cosine","Weighted vector in a declared vocabulary order"]
  },
  {
    id: "D18.2",
    difficulty: 'Intermediate',
    step: "Scaled scores to weights",
    walkthrough: "For key width 4 and dot products 0 and 2 ln 2, divide by √4 to get 0 and ln 2. Exponentials 1 and 2 normalize to ⅓ and ⅔. Values 3 and 9 therefore mix to 7.\n\nFor q=[2,0], keys [[1,0],[0,1]] and values [[1,3],[5,1]], qKᵀ has shape 1×2 and entries [2,0]. Divide by √2 to get [1.4142,0]. Subtract the maximum and normalize [1,exp(−1.4142)] to get approximately [.80443,.19557]. Multiplying by the 2×2 values gives [1.7823,2.6089]. Keep full precision until the last line.",
    prerequisites: "D10.2 softmax, D03.1 dot products",
    objective: "Convert query and key vectors into normalized weights and a weighted output vector.",
    title: "Mix values with attention",
    label: "Priority",
    time: "40",
    prompt: "Attention: one query q=(1,0), keys k1=(1,0),k2=(0,1), values v1=(2,0),v2=(0,4), d_k=2. Compute scaled scores, softmax weights, final output to 3 decimals.",
    solution: String.raw`The query matches the first key with dot product 1 and the second with 0. Divide by $\sqrt2$ to get scaled scores of approximately (0.707,0).

Exponentiate both entries, then divide by their sum. The first weight is $a=e^{1/\sqrt2}/(e^{1/\sqrt2}+1)\approx0.670$. The other is 1 − a ≈ 0.330.

Use the unrounded weights on the values. The first contributes only to x and the second only to y. The result is $(2a,4(1-a))\approx(1.340,1.321)$.`,
    explanation: "Queries describe what to seek. Keys determine compatibility and values carry the returned content. Scale dot products by the square root of key width, normalize across keys and take a weighted sum of values.",
    example: "Two identical key scores give equal weights. Values (6,0) and (0,2) therefore yield (3,1), regardless of the common score.",
    hints: ["Compute the two scaled dot products before exponentiating.","Keep full precision in the weights until after the weighted sum."],
    mistake: "Averaging keys instead of values returns the wrong information.",
    exit: "Why must the output lie between the two values?",
    criteria: ["Scaled scores and probabilities","Weighted output and rounding"]
  },
  {
    id: "D18.3",
    difficulty: 'Intermediate',
    step: "Sparse classifier interface",
    walkthrough: "TfidfVectorizer.fit learns a vocabulary and rarity weights. A bigram is two consecutive tokens. With min_df=2 a pair seen once disappears. Chain the vectorizer and classifier using make_pipeline, then call fit on training strings and predict on held-out strings. sklearn.naive_bayes.MultinomialNB accepts nonnegative feature weights. Compare both using f1_score with average=\"macro\".",
    prerequisites: "D18.1 term weights, D06.2 pipelines",
    objective: "Fit a vocabulary on training text and evaluate a sparse classifier on held-out examples.",
    title: "Validate a sparse text model",
    label: "Core",
    time: "80",
    prompt: "Build text-classification pipeline with TfidfVectorizer(ngram_range=(1,2),min_df=2) + LogisticRegression(max_iter=1000) using a labeled short-text dataset (e.g. sklearn 20newsgroups subset of 4 categories). Compare with MultinomialNB using macro F1. Offline option for pipeline checks only. Pair each of orbit, recipe, stadium and violin with each of ten neutral suffix words. Label by topic and split by suffix. Report results separately from natural text.",
    solution: String.raw`The starter separates suffixes before fitting. Give each classifier its own vectorizer so the validation documents cannot influence the vocabulary or IDF weights.
~~~python
from sklearn.linear_model import LogisticRegression
from sklearn.naive_bayes import MultinomialNB
from sklearn.metrics import f1_score, confusion_matrix
predictions = {}
for name, clf in [("logistic", LogisticRegression(max_iter=1000)),
                  ("nb", MultinomialNB())]:
    vec = TfidfVectorizer(ngram_range=(1, 2), min_df=2)
    pipeline = make_pipeline(vec, clf).fit(X_train, y_train)
    pred = predictions[name] = pipeline.predict(X_valid)
    print(name, f1_score(y_valid, pred, average="macro"))
    print(confusion_matrix(y_valid, pred))
~~~

Inspect off-diagonal entries to see which topics were confused. The repeated topic words can solve the synthetic task despite unseen suffixes. A perfect score here only establishes that the pipeline works on this controlled example.

For a natural-text comparison, remove headers, footers and quotations, use identical folds for both pipelines and report those results separately.`,
    explanation: "Unigrams capture individual terms. Bigrams retain short order effects. A vocabulary learned only on training documents excludes held-out frequency information. Multinomial Bayes combines class-conditional token evidence while logistic regression directly learns class scores.",
    example: "The words in “not useful” can support conflicting labels. A bigram feature distinguishes the phrase from isolated “useful” if enough training documents contain it.",
    hints: ["Keep vectorization inside each pipeline.","Use the same folds and inspect class confusions after comparing macro F1."],
    mistake: "Headers and quoted replies can identify a source instead of a topic.",
    exit: "Which phrases disappear under a minimum frequency of two?",
    criteria: ["Leakage-safe text pipelines","Matched comparison and errors"]
  },
  {
    id: "D18.4",
    difficulty: 'Advanced',
    step: "Mask before normalization",
    walkthrough: "For two sequences of three tokens and key width four, Q @ K.transpose(-2,-1) gives (2,3,3). Divide by 2. Replace forbidden scores with negative infinity using masked_fill before softmax(dim=-1) so legal weights sum to one. An all-forbidden row divides zero by zero. Require at least one legal key per query and multiply by the value tensor.",
    prerequisites: "D18.2 attention weights, D05.1 shapes",
    objective: "Implement batched attention and test the mask and output dimensions.",
    title: "Mask batched attention",
    label: "Core",
    time: "65",
    prompt: "Explain the transformer dimensions for X∈R^(B×L×d_model), W_Q/W_K/W_V∈R^(d_model×d_k) and attention matrix. Implement a single-head scaled-dot-product attention in PyTorch with mask support and validate shapes.",
    solution: String.raw`Project the last dimension of X from 8 to 4. With the starter’s two sequences of five tokens, Q, K and V each have shape (2,5,4). Multiplying by the transposed keys produces five scores for every query.
~~~python
B, L, width = X.shape
d = 4
Q, K, V = [X @ torch.randn(width, d) for _ in range(3)]
scores = Q @ K.transpose(-2, -1) / d**0.5
allowed = torch.ones(L, L, dtype=torch.bool).tril()
weights = scores.masked_fill(~allowed, -torch.inf).softmax(dim=-1)
output = weights @ V
~~~

Each row can attend to itself and earlier positions. Mask before normalization so forbidden keys get no probability and each row retains at least one legal key.
~~~python
assert weights.shape == (B, L, L)
assert output.shape == (B, L, d)
assert torch.allclose(weights.sum(-1), torch.ones(B, L))
assert (weights[:, ~allowed] == 0).all()
assert torch.allclose(output[:, 0], V[:, 0])
~~~

The last check is especially revealing. The first token has only one visible key, so its output must equal the first value vector exactly up to rounding.`,
    explanation: "Treat batch as a stack of independent matrix products. Transpose only the final two key axes. Each score row is a query and each column a key. Mask forbidden scores before normalization, leaving at least one legal key per row.",
    example: "With three causal positions the second row may attend to columns one and two. Equal legal scores yield (.5,.5,0).",
    hints: ["Track the sequence axes separately from feature width.","Use a triangular mask and verify allowed rows sum to one."],
    mistake: "A fully masked row of negative infinities produces undefined softmax.",
    exit: "What should happen to early outputs if only the last token changes?",
    criteria: ["Projection and output shapes","Masked implementation and tests"]
  },
  {
    id: "D18.5",
    difficulty: 'Intermediate',
    step: "Comparing representations",
    walkthrough: "A count vector stores token frequencies, a static embedding stores one learned dense vector per word, and a contextual encoder recomputes each vector from its neighbors. On short labels a sparse model may suffice. Distinguishing a river bank from a bank loan may justify the extra computation.",
    prerequisites: "D18.1 counts, D18.2 context",
    objective: "Use an ambiguous sentence to compare representations by meaning, data needs and cost.",
    title: "Compare word representations",
    label: "Extension",
    time: "50",
    prompt: "Write a short comparison of (i) bag-of-words, (ii) learned static embeddings, (iii) contextual self-attention for word ambiguity, computational cost, and data requirements. Provide one concrete sentence where word sense depends on context.",
    solution: String.raw`Compare “She deposited cash at the bank” with “She sat on the river bank.” The same word has two meanings.

A bag of words gives bank the same count in both sentences. Cash and river can still help a classifier. Sparse counts are cheap to fit on a small labeled dataset but discard word order.

A static embedding gives bank a single learned vector. Similar words can share useful structure, but the two uses still receive the same vector before any context model is applied.

Self-attention mixes information from nearby words, so cash and river can change the representation of bank. Dense attention compares every pair of tokens, making long sequences expensive. Pretraining can reduce the amount of labeled data needed for the final task.`,
    explanation: "A bag of counts discards order. A static embedding shares one learned vector across contexts. Attention constructs position-specific representations by mixing surrounding information. Dense all-pairs scores grow quadratically in sequence length.",
    example: "“Light luggage” and “light the candle” use the same spelling in different roles. A static lookup returns the same initial vector, while the neighbors supply disambiguating evidence.",
    hints: ["Pick two contexts for the same token.","Compare what changes at inference and what must be learned in advance."],
    mistake: "Pretraining cost and downstream label needs are distinct.",
    exit: "Which approach would you try first with very few labels?",
    criteria: ["Ambiguity example and mechanisms","Compute and data tradeoffs"]
  },
  {
    id: "D19.1",
    difficulty: 'Intermediate',
    step: "Group leakage",
    walkthrough: "If every message from one template contains “ticket”, a model may recognize the template. Hold out whole templates. Count labels on training messages, then apply a constant majority prediction to the held-out group as a reference.",
    prerequisites: "D09.2 validation, D09.1 metrics",
    objective: "Specify inputs, split, metric and submission format before fitting a model.",
    title: "Specify a withheld task",
    label: "Priority",
    time: "35",
    prompt: "Choose one fresh image or text classification dataset with fixed labels and a separate withheld split. Write a one-paragraph task specification: input shape, class counts, official metric, leakage risks, available compute, time budget. Establish a majority or simple linear baseline. For offline text practice classify messages by topic. Combine each of four topic pairs (rain/cloud, piano/drum, train/bus, plum/pear) with eight templates of your own. Use one word per message. Group by template and seal two templates. Maximize macro F1. Use ID,target for output, e.g. example_id,music (fictional ID). Label this synthetic rehearsal separately.",
    solution: String.raw`In the offline rehearsal, one message maps to one of four topics. There are eight messages per template. Use four templates for training, two for validation and leave the last two sealed. A random row split could let familiar wording hide poor transfer to new templates.

Check the class counts and group separation before modeling. Predict the most frequent training label for everyone to establish a baseline. If several labels tie, taking the first mode makes the choice reproducible.
~~~python
from sklearn.metrics import f1_score
print(train.shape, train.target.value_counts())
assert set(train.template).isdisjoint(valid.template)
baseline_pred = [y_train.mode().iloc[0]] * len(y_valid)
print(f1_score(y_valid, baseline_pred, average="macro"))
~~~

State a budget before comparing models, for example two CPU trials and ten minutes reserved for export checks. Use text alone for prediction, maximize macro F1 and deliver one ID,target row per test message. Label these synthetic results separately.`,
    explanation: "A useful brief defines one prediction unit, the label set, primary metric, data boundary and maximum compute. A simple baseline exercises the entire path to an output file. Test for duplicated sources before trusting a random split.",
    example: "If a photo has eight crops, group all eight together. Otherwise near-identical pixels can appear on both sides and reward memorization.",
    hints: ["Choose one modality and define the evaluation unit.","Write down one cheap rule that produces a valid prediction for every ID."],
    mistake: "An unrecorded split makes later improvements impossible to attribute.",
    exit: "Which evidence would reveal source overlap?",
    criteria: ["Complete task specification","Leakage audit and baseline"]
  },
  {
    id: "D19.2",
    difficulty: 'Intermediate',
    step: "Confusion matrix axes",
    walkthrough: "Use the same sorted class order for rows and columns in sklearn.metrics.confusion_matrix. Rows are truth and columns are predictions. With rows [7,3] and [1,9], the first class has recall 7/10 and precision 7/8. Report both alongside macro F1.",
    prerequisites: "D18.3 sparse pipeline, D09.1 metrics",
    objective: "Evaluate a baseline by class and locate confusions in its predictions.",
    title: "Validate a linear baseline",
    label: "Priority",
    time: "60",
    prompt: "Implement a complete preprocessing→baseline→validation workflow. For vision: ToTensor, normalized train-only statistics, DataLoader, linear model. For text: train-only TF-IDF vocabulary, linear classifier. Print per-class metrics and confusion matrix.",
    solution: String.raw`For the text route, turn each training message into a sparse vector. The classifier learns from the training vocabulary. The validation messages must use those same columns even if they contain new words.
~~~python
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.pipeline import make_pipeline
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import classification_report, confusion_matrix

baseline = make_pipeline(TfidfVectorizer(), LogisticRegression(max_iter=1000))
baseline.fit(X_train, y_train)
valid_pred = baseline.predict(X_valid)
classes = sorted(y_train.unique())
confusion = confusion_matrix(y_valid, valid_pred, labels=classes)
print(classes, confusion)
print(classification_report(y_valid, valid_pred, zero_division=0))
~~~

Read each row as a true topic and each column as a prediction. A large off-diagonal entry identifies a specific confusion to inspect. Compare macro F1 with the D19.1 majority baseline.

For the image route, use training-only normalization and flatten each tensor into one row for a linear classifier. Keep validation transforms deterministic and compute the same per-class metrics.`,
    explanation: "Freeze features from training data and run one inexpensive classifier. A confusion matrix uses true classes as rows and predictions as columns. Divide each row by its own count to see recall, especially on small classes.",
    example: "For row [2,6,2] representing class two, recall is 6/10. The two off-diagonal counts identify distinct error directions.",
    hints: ["Confirm disjoint IDs before fitting.","Check that the confusion matrix sums to the number of validation rows."],
    mistake: "Computing normalization on the entire collection exposes validation data.",
    exit: "What can an empty confusion row tell you?",
    criteria: ["Training-only features and fit","Per-class validation and counts"]
  },
  {
    id: "D19.3",
    difficulty: 'Advanced',
    step: "Attributing a gain",
    walkthrough: "To test sensitivity to spelling, vary only analyzer and ngram_range in TfidfVectorizer while holding validation templates fixed. A character triple such as “run” survives in “running”. Tiny fragments can also capture spurious punctuation. Compare on unchanged rows and use joblib.dump to preserve the selected pipeline including its vocabulary.",
    prerequisites: "D19.2 baseline, D05.5 selection",
    objective: "Compare controlled model changes and preserve the best validation fit.",
    title: "Challenge a working baseline",
    label: "Core",
    time: "90",
    prompt: "Implement a stronger approach: CNN with 2 convolutions for images OR a text model with tuned word/character n-grams or pre-approved embeddings. Run controlled hyperparameter experiments and checkpoint the best validation model.",
    solution: String.raw`Keep the D19.2 classifier and split fixed. Compare word features with character fragments, which can still match part of an unfamiliar spelling. Save the entire fitted pipeline so the learned vocabulary travels with the classifier.
~~~python
import joblib
scores = []
best = -1
for analyzer, span in [("word", (1, 2)), ("char", (3, 5))]:
    vec = TfidfVectorizer(analyzer=analyzer, ngram_range=span)
    model = make_pipeline(vec, LogisticRegression(max_iter=1000))
    model.fit(X_train, y_train)
    score = f1_score(y_valid, model.predict(X_valid), average="macro")
    scores.append(score)
    print(analyzer, span, score)
    if score > best:
        joblib.dump(model, "model.joblib")
        best = score
chosen = joblib.load("model.joblib")
~~~

The strict comparison keeps the first model on a tie. Report both results even if neither beats the baseline. For an image experiment, compare the linear head against two convolutional blocks while holding the split and validation procedure fixed.`,
    explanation: "Design a stronger representation for one failure mode. Save the working baseline before tuning. Log the full configuration and choose a checkpoint by a fixed validation metric. Record costs as well as scores.",
    example: "If hyphenation causes vocabulary misses, a character model can share fragments across “re-use” and “reuse”. Test this change with unchanged examples.",
    hints: ["Pick one hypothesis from baseline errors.","Compare to the baseline under the same budget and restore the winning state."],
    mistake: "A larger search budget can itself increase selection bias.",
    exit: "What result would make you retain the baseline?",
    criteria: ["Stronger representation and controls","Run log and checkpoint"]
  },
  {
    id: "D19.4",
    difficulty: 'Intermediate',
    step: "Paired stress test",
    walkthrough: "Make a copy, remove one token per message by a fixed rule and call the same fitted pipeline on both sets. If 3 of 20 previously correct messages fail and 1 recovers, accuracy falls by 2/20. Recompute class counts for macro F1 because it is nonlinear.",
    prerequisites: "D09.2 distribution shift",
    objective: "Measure the score change under a fixed corruption and explain what the comparison tests.",
    title: "Measure robustness to corruption",
    label: "Core",
    time: "65",
    prompt: "Introduce data-quality stress test: randomly blank 5% of pixels or 5% of tokens ONLY in validation copies (not training), and compare score change. Explain how this differs from ordinary IID validation and from training augmentation.",
    solution: String.raw`Short messages may each have fewer than 20 tokens. Rounding 5% down separately per message would then change nothing. Sample across all validation token positions, using a fixed seed and a separate copy.
~~~python
import random
rows = [s.split() for s in X_valid]
positions = [(i, j) for i, row in enumerate(rows) for j in range(len(row))]
for i, j in random.Random(42).sample(positions, round(0.05 * len(positions))):
    rows[i][j] = ""
stressed = [" ".join(row) for row in rows]
stress_pred = chosen.predict(stressed)
clean = f1_score(y_valid, chosen.predict(X_valid), average="macro")
noisy = f1_score(y_valid, stress_pred, average="macro")
print(clean, noisy, noisy - clean)
~~~

A negative difference measures a drop under deliberate damage. The same fitted model and labels were used twice. Ordinary validation estimates performance on clean data, while training augmentation changes what the model learns from.

After freezing the choice, make the local export from clean test messages and check the template order.
~~~python
out = test[["ID"]].copy()
out["target"] = chosen.predict(test.text)
assert out.ID.equals(sample.ID) and out.target.isin(classes).all()
out.to_csv("submission.csv", index=False)
~~~`,
    explanation: "A paired stress test holds labels and weights fixed and changes only observed inputs. Make a copy before masking and save the random seed. Report a signed change relative to clean performance, along with uncertainty from different masks.",
    example: "Clean macro F1 .75 and blurred-copy F1 .66 give Δ=−.09. This estimates sensitivity to that blur under the chosen severity.",
    hints: ["Record clean predictions before any mutation.","Ensure the corruption mask never touches training rows."],
    mistake: "Refitting on damaged data answers a different question.",
    exit: "Why might blanking a token change its true label?",
    criteria: ["Seeded 5% corruption on a copy and frozen model","Metric delta and interpretation"]
  },
  {
    id: "D19.5",
    difficulty: 'Intermediate',
    step: "Reproduction check",
    walkthrough: "Save the preprocessing with the model. Reload and predict two fixed examples before exporting. A reversed label dictionary can pass every shape check while swapping both answers. Include the mapping, seed and split with the reported score.",
    prerequisites: "D06.4 export, D19.3 experiments",
    objective: "Package a tested artifact with enough evidence to reproduce and defend the selection.",
    title: "Defend a competition result",
    label: "Extension",
    time: "50",
    prompt: "Write final competition report (250–350 words) with experimental table, selection rationale, failure analysis, compute cost, and reproducibility information. Produce a submission or model file and automatic format tests.",
    solution: String.raw`Open the report with the prediction task, data source and evaluation unit. For the offline route, explain why templates were held apart. State the baseline and why macro F1 gives rare classes a voice.

Give one row per trial with its representation, settings, validation score, fit time and seed. Compare the winning change with its nearest alternative. Use an actual confusion entry or stressed message to show where the method still fails.

Record the selected checkpoint, package versions and the steps needed to reproduce predictions. Reload your own saved pipeline in a fresh session, regenerate the CSV and compare the prediction column and ordered IDs. Check headers, missing entries and allowed labels.

Use the 250–350 words to defend the choice with measured evidence. A high score on repeated synthetic topic words cannot establish that the same model understands unfamiliar natural text.`,
    explanation: "A defensible report connects every recommendation to a recorded run. Include the baseline, changes tried, uncertainty, a failure example and the exact artifact a reviewer can load. Test that the artifact matches the advertised label mapping.",
    example: "A file with 80 valid predictions for 81 IDs fails coverage even if the accuracy on the first 80 looks high.",
    hints: ["Start with a compact run table.","Verify the artifact from a clean reload before writing conclusions."],
    mistake: "Training accuracy cannot substitute for a withheld estimate.",
    exit: "What information would reproduce the class order?",
    criteria: ["250–350 words with a run table, costs, failures and reproduction details","Artifact and automatic checks"]
  },
  {
    id: "D20.1",
    difficulty: 'Advanced',
    step: "Inverting an exponential bound",
    walkthrough: "Each outcome where any model fails is counted at least once when failure indicators are added. Taking expectations gives the union bound, even for correlated models. For five fixed models on 200 independent rows require 10 exp(−400ε²)≤.1. Divide by 10, take logs, then reverse the inequality when dividing by −400. Thus ε≥√(ln 100/400)≈.1073 suffices. A class selected after seeing the same rows may omit candidates actually tried.",
    prerequisites: "D04.P3 · expectation and variance",
    objective: "Solve for a simultaneous risk tolerance over finitely many hypotheses.",
    title: "Bound selection over a finite class",
    label: "Priority",
    time: "40",
    prompt: "Hypothesis class H has 100 classifiers. Empirical error of best h is .1 on n=500 IID training observations. Using union-bound Hoeffding bound, derive ε such that with probability ≥.95 all h satisfy |R(h)−Rhat(h)|≤ε. Use P(|R−Rhat|>ε)≤2e^(−2nε²).",
    solution: String.raw`For one fixed classifier the two-sided failure probability is at most $2e^{-2n\epsilon^2}$. We choose the best after seeing the data, so protect all 100 classifiers at once.

The union bound adds the 100 failure bounds. With n = 500, require $200e^{-1000\epsilon^2}\le0.05$. Divide by 200 and take logs to obtain $1000\epsilon^2\ge\ln4000$.

Taking the square root gives $\epsilon=\sqrt{\ln(4000)/1000}\approx0.0911$. With probability at least 95%, the selected classifier’s risk is at most 0.1 + 0.0911 = 0.1911.

This is a conservative upper bound for a fixed class and IID data. It does not predict a test error of exactly 19.11%.`,
    explanation: "A fixed-model concentration inequality need not protect a model picked after inspecting data. Bound the probability of any failure by summing individual failure probabilities. Solve for the deviation making that total at most δ. The events need not be independent.",
    example: "For four candidates each failing with probability at most .01, the chance any fails is at most .04. A simultaneous guarantee also covers the selected one.",
    hints: ["Include the two-sided factor and number of classifiers.","Take logarithms before dividing by the negative exponent coefficient."],
    mistake: "Using a fixed-model interval after selection can understate uncertainty.",
    exit: "How fast does the bound shrink when n quadruples?",
    criteria: ["Union bound and algebra","Numerical risk limit and assumptions"]
  },
  {
    id: "D20.2",
    difficulty: 'Advanced',
    step: "Lower and upper witnesses",
    walkthrough: "To shatter a set, every binary labeling must occur. On three points, sets containing at most one point shatter any singleton by choosing it or the empty set. No pair can receive two positive labels. This proves dimension one. Failing on just one particular pair would not rule out every other pair without an argument that the ordering covers all cases.",
    prerequisites: "Entry · cases on ordered points",
    objective: "Establish two VC dimensions using realizable labelings and impossible patterns.",
    title: "Determine VC dimension",
    label: "Priority",
    time: "45",
    prompt: "Give shattering examples: (a) intervals on a real line can they shatter two ordered points? three? (b) one-dimensional thresholds x≥t can they shatter two ordered points? Explain VC dimension.",
    solution: String.raw`A set is shattered if the class can realize every possible assignment of binary labels on it. For two ordered points, an interval can contain neither, either one alone, or both. That covers all four patterns.

For three ordered points the pattern 1,0,1 is impossible. Any interval covering the endpoints includes the middle. Intervals therefore have VC dimension 2.

A rule $x\ge t$ can give either label to a single point. On two ordered points it cannot select only the smaller one, because the larger also exceeds the threshold. Its VC dimension is 1.`,
    explanation: "A class shatters a point set when every binary labeling can be realized. To prove dimension d, exhibit one shattered set of size d and rule out every set of size d+1. Ordering the real line makes forbidden patterns visible.",
    example: "Constant classifiers realize both labels on one point. On any pair they cannot realize opposite labels, giving VC dimension one.",
    hints: ["List the four binary strings of length two.","Look for a positive region split by a negative point."],
    mistake: "Counting available parameters alone does not prove shattering.",
    exit: "What changes if a threshold may face either way?",
    criteria: ["Witness labelings","Forbidden patterns and dimensions"]
  },
  {
    id: "D20.3",
    difficulty: 'Advanced',
    step: "Penalty and variation",
    walkthrough: "In sklearn logistic regression a larger C weakens the penalty. Extra noise columns create more ways to match accidental training correlations. Compare make_pipeline(StandardScaler(), LogisticRegression(C=c)) across the same splits with return_train_score=True. Plot means against log C. A single poor fold could be unusually hard, so inspect paired differences before attributing a gap to variance.",
    prerequisites: "D06.3 paired folds",
    objective: "Plot training and validation scores across penalties and explain sensitivity to noisy features.",
    title: "Measure variance from noise",
    label: "Core",
    time: "65",
    prompt: "Create synthetic data with 30 informative and 300 noise features, n_train=200. Fit logistic models across C=[.01,.1,1,10,100] with scaling and stratified CV. Plot train vs CV score and explain variance, regularization and feature noise.",
    solution: String.raw`Keep the 200 reserved examples untouched. With 330 features and only 200 development rows, many noise features can correlate with the labels by chance. Reuse the same folds to see how regularization affects that risk.
~~~python
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import StratifiedKFold, cross_validate
import matplotlib.pyplot as plt

folds = list(StratifiedKFold(5, shuffle=True, random_state=42).split(X_train, y_train))
scores = {}
for c in strengths:
    model = make_pipeline(StandardScaler(), LogisticRegression(C=c, max_iter=2000))
    run = cross_validate(model, X_train, y_train, cv=folds, return_train_score=True)
    scores[c] = (run["train_score"].mean(), run["test_score"].mean())
train_curve, valid_curve = zip(*scores.values())
plt.semilogx(strengths, train_curve, label="train")
plt.semilogx(strengths, valid_curve, label="validation")
plt.legend()
plt.show()
~~~

Larger C weakens the weight penalty. If training accuracy improves while validation stalls or falls, extra flexibility may be fitting accidental patterns. Check fold-to-fold variation before declaring a winner.`,
    explanation: "With many more features than independent observations, chance correlations are plentiful. L2 regularization discourages fitting them. Logistic regression’s C controls inverse regularization, so compare a logarithmic range and inspect training and validation together.",
    example: "Training scores .74→.99 with validation .71→.64 suggest added flexibility fits accidental patterns. Repeating the split tests stability.",
    hints: ["Ensure redundant synthetic features are disabled.","Fit scaling inside every fold and track both score curves."],
    mistake: "A single favorable random seed cannot establish a reliable peak.",
    exit: "Why scale features before applying a common penalty?",
    criteria: ["Data dimensions and controlled sweep","Gap and variability analysis"]
  },
  {
    id: "D20.4",
    difficulty: 'Intermediate',
    step: "Split unit",
    walkthrough: "If adjacent image tiles overlap, separate spatial regions before generating tiles. A random tile split would share pixels. For independent items a shuffled split can be appropriate. Identify what must be unseen before picking the splitter.",
    prerequisites: "D09.2 split design",
    objective: "Select an evaluation unit for each deployment setting and explain when folds share information.",
    title: "Choose an evaluation unit",
    label: "Core",
    time: "60",
    prompt: "Construct a validation scheme for each: repeated users, chronological financial data, satellite patches from nearby locations, and IID image classification. Explain when standard KFold would be misleading.",
    solution: String.raw`For new users, group all rows from one user together. A row-level split could let the model recognize someone it already saw.

For a future forecast, train on earlier dates and validate on later dates. Move the cutoff forward for another fold and fit every transformation using only information available at that cutoff.

For geographic transfer, hold out entire regions. Leave a buffer if neighboring satellite patches overlap, since shared pixels can make the validation examples nearly identical to training examples.

For genuinely independent images, shuffled stratified folds preserve class proportions. Ordinary shuffled folds are misleading when the intended prediction crosses a user, time or location boundary that the split ignores.`,
    explanation: "A split estimates a specific future use. Identify which entities, locations or periods must be unseen. Block related rows together. When nearby observations remain correlated across a boundary, introduce a buffer or gap.",
    example: "If next week’s demand uses a trailing seven-day feature, construct it from past records only and train before the forecast window.",
    hints: ["Name the shared information in each scenario.","For each fold ask whether its training data could have existed at prediction time."],
    mistake: "Shuffling rows does not make them independent.",
    exit: "When can stratification coexist with grouping?",
    criteria: ["Four deployment-matched splits","Dependence and preprocessing"]
  },
  {
    id: "D20.5",
    difficulty: 'Intermediate',
    step: "Reliability bins",
    walkthrough: "For forecasts .8 and .8 with labels 1 and 0, Brier loss averages .04 and .64 to .34. The reliability point compares mean confidence .8 with observed positive share .5. Ranking positives above negatives is a different property from matching frequencies.",
    prerequisites: "D09.1 classification metrics",
    objective: "Compare probability scores with threshold accuracy and describe a calibration check.",
    title: "Score probabilistic predictions",
    label: "Extension",
    time: "60",
    prompt: "Explain calibration versus discrimination. For predicted probabilities [.9,.7,.3,.1] and true labels [1,0,1,0], calculate Brier score. Contrast with accuracy at threshold .5 and state how reliability diagrams can expose miscalibration.",
    solution: String.raw`Discrimination asks whether positives tend to rank above negatives. Calibration asks whether a group assigned probability 0.7 is positive about 70% of the time.

Subtract the labels from the probabilities to obtain −0.1, 0.7, −0.7 and 0.1. The Brier score is the mean squared error, $(0.01+0.49+0.49+0.01)/4=0.25$.

At threshold 0.5 the predictions are 1, 1, 0, 0. Only the first and last are correct, so accuracy is 50%. This calculation discards how confident each prediction was.

A reliability diagram groups predictions by probability and compares each group’s mean prediction with its actual positive fraction. Four examples are too few to draw a stable calibration curve.`,
    explanation: "Discrimination measures ordering. Calibration asks whether events predicted at p occur about p of the time. Brier loss averages squared probability errors. A reliability plot pairs each bin’s mean prediction with its observed positive rate.",
    example: "Predictions .6 and .9 both classify a positive correctly at .5, but incur losses .16 and .01. The confidence difference matters.",
    hints: ["Write a signed error for each row before squaring.","Threshold a separate copy for accuracy and keep probabilities for reliability."],
    mistake: "A good ordering can coexist with poor probability estimates.",
    exit: "What happens to ranking under a strictly increasing rescaling?",
    criteria: ["Brier and threshold calculations","Calibration versus ranking"]
  },
  {
    id: "D21.1",
    difficulty: 'Intermediate',
    step: "Summing hidden states",
    walkthrough: "A fair root produces a middle bit with rates .8 and .4. Its marginal is .6. If the final bit copies that middle bit with probability .9, its positive probability is .6×.9+.4×.1=.58. For reverse inference compute a joint numerator by retaining just the requested root branch.",
    prerequisites: "D04.1 total probability",
    objective: "Propagate marginal probabilities through a chain and infer its root from an observation.",
    title: "Marginalize a Bayesian chain",
    label: "Priority",
    time: "40",
    prompt: "Network A→B→C where P(A=1)=.4, P(B=1|A=1)=.8, P(B=1|A=0)=.2, and P(C=1|B=1)=.9, P(C=1|B=0)=.1. Calculate P(B=1), P(C=1), P(A=1|C=1).",
    solution: String.raw`There are two ways to reach B = 1. Weight each by its parent probability to get $P(B=1)=0.4(0.8)+0.6(0.2)=0.44$.

Repeat for C. The remaining 0.56 is the mass on B = 0, so $P(C=1)=0.44(0.9)+0.56(0.1)=0.452$.

For the posterior numerator, keep only paths starting at A = 1. Their total is $0.4[0.8(0.9)+0.2(0.1)]=0.296$.

Divide by all paths reaching C = 1. The answer is $0.296/0.452=74/113\approx0.6549$. Seeing C raises the probability of A above its prior of 0.4.`,
    explanation: "A directed chain factors as a root prior times each child conditional on its parent. Propagate probabilities forward by summing over the two parent states. To reason backward, compute the desired joint mass and divide by the evidence.",
    example: "A fair switch triggers a light with chances .8 and .4 in its two positions. The light is on with probability .6. Given light, the first position has probability .4/.6.",
    hints: ["Compute each marginal from its immediate parent.","For the reverse query fix the root first and sum both middle states."],
    mistake: "Reversing a conditional without the prior ignores base rates.",
    exit: "Which variable separates the endpoints?",
    criteria: ["Forward marginalization","Reverse normalization"]
  },
  {
    id: "D21.2",
    difficulty: 'Intermediate',
    step: "Observed descendant",
    walkthrough: "For Rain→Wet←Sprinkler and Wet→Puddle, the path through Wet is normally blocked. Seeing a puddle gives evidence about Wet, so explaining it by rain can change the need for a sprinkler. Check for observed descendants before declaring a collider closed.",
    prerequisites: "D04.3 colliders",
    objective: "Classify active paths under different evidence sets and justify each independence claim.",
    title: "Read active paths",
    label: "Priority",
    time: "45",
    prompt: "Draw DAG A→C←B, C→D. List which independence statements hold unconditioned and conditioned on C or D. Explain collider activation.",
    solution: String.raw`Draw A → C ← B and C → D. The two arrowheads meet at C, so the only path between A and B is blocked until we observe the collider or one of its descendants. Marginally A and B are independent.

Conditioning on C or on D can make the two causes dependent. Once the effect is known, evidence about one cause changes how much the other is needed to explain it.

On A → C → D, C is a middle link. Conditioning on it blocks the chain, so A and D are independent given C. The same argument applies to B and D.

Direct edges stay open when neither endpoint is conditioned on. An open path allows dependence. Concluding that dependence actually occurs assumes no special cancellation in the parameters.`,
    explanation: "Chains and forks transmit association until their middle node is observed. A collider blocks a path unless the collider or a descendant is observed. Check every path between the queried variables. An open path permits dependence but special parameter choices can cancel it.",
    example: "In X←Z→Y, observing Z blocks the shared source. Reversing both arrows creates a common effect and reverses the role of conditioning.",
    hints: ["Mark arrows meeting head to head.","Trace both the parent pair and a parent-to-descendant pair."],
    mistake: "Conditioning on more variables need not remove dependence.",
    exit: "What distinction does faithfulness add?",
    criteria: ["Marginal path analysis","Conditioning on child and descendant"]
  },
  {
    id: "D21.3",
    difficulty: 'Intermediate',
    step: "Forward mass",
    walkthrough: "A forward entry tracks the joint probability of the observations so far and the current state. Suppose the first observation gives masses [.3,.2] for states A and B. Transition rows are [.8,.2] and [.5,.5]. The next observation has likelihoods [.4,.6].\n\nTo reach A, add the two routes and then account for the observation. This gives (.3×.8+.2×.5)×.4=.136. For B the same calculation gives (.3×.2+.2×.5)×.6=.096. The evidence is .232. Divide each entry by .232 to get the posterior state probabilities.\n\nWhat if you wanted the single most likely path? Viterbi keeps the larger contribution at each destination. A receives .096 and .040, while B receives .036 and .060. The largest surviving path is AA at .096. Its probability differs from the total mass of paths ending in A.",
    prerequisites: "D21.1 marginalization",
    objective: "Track two forward probability vectors and recover both observation likelihood and state posterior.",
    title: "Filter hidden states",
    label: "Core",
    time: "65",
    prompt: "HMM has hidden states Sunny/Rainy, initial P=(.6,.4), transition [[.7,.3],[.4,.6]], and P(umbrella|Sunny)=.2, P(umbrella|Rainy)=.8. Observe umbrella on day 1 and day 2. Use forward algorithm to compute probability of observations and posterior Rainy on day 2.",
    solution: String.raw`Keep the two entries in Sunny, Rainy order. Multiply the starting probabilities by the first umbrella likelihoods. This gives $(0.6\times0.2,0.4\times0.8)=(0.12,0.32)$. Keep this mass unnormalized to track the probability of the observations.

Predict day two by collecting both routes into each state. Sunny receives 0.12 × 0.7 + 0.32 × 0.4 = 0.212. Rainy receives 0.12 × 0.3 + 0.32 × 0.6 = 0.228.

Apply the second umbrella likelihoods. The new masses are 0.0424 and 0.1824. Their sum, 0.2248, is the probability of seeing both umbrellas.

Normalize only now. The probability of rain on day two given both observations is $0.1824/0.2248\approx0.8114$. For long sequences normalize at each step and keep track of the scale factors.`,
    explanation: "A forward message stores joint mass for a hidden state and all observations so far. Mix the previous message through the transition matrix, then multiply by the current emission probabilities. The last sum gives sequence likelihood. Normalize for a posterior.",
    example: "A predicted state distribution (.3,.7) times likelihoods (.6,.2) gives (.18,.14). The observation probability is .32 and the first posterior .5625.",
    hints: ["Apply the first emission directly to the initial distribution.","Retain normalization factors if you normalize at each step."],
    mistake: "Taking a maximum instead of a sum computes a different path objective.",
    exit: "How would a long sequence cause numerical underflow?",
    criteria: ["Two forward messages","Likelihood and posterior"]
  },
  {
    id: "D21.4",
    difficulty: 'Advanced',
    step: "Elimination order",
    walkthrough: "A factor is a table indexed by its variables. To remove a hidden bit multiply all tables mentioning it, then sum over both values for each remaining assignment. With prior (.7,.3) and likelihood (.2,.8), this gives .38. Distributivity lets unrelated tables stay outside. Summing the prior first loses dependence. Enumerate complete assignments as an independent check.\n\nWith two fair roots U and V, let evidence likelihoods for (00,01,10,11) be (.2,.4,.6,.8). Sum out V by weighting each row by ½ to get [.3,.7]. Multiply by the U prior to get [.15,.35]. Their sum .5 normalizes the second entry to .7. Direct enumeration gives the same numerator .25×(.6+.8).",
    prerequisites: "D21.1 marginalization",
    objective: "Eliminate hidden states and verify the result by enumerating assignments.",
    title: "Eliminate a hidden variable",
    label: "Core",
    time: "65",
    prompt: "Implement exact variable elimination on a binary Bayesian network of 4 nodes A→C←B, C→D. Infer P(A|D=1) using factor multiplication and summation. Validate by enumerating all 2^4 assignments. Use independent fair roots, P(C=1|a,b)=.1+.3a+.4b and P(D=1|c)=.2+.6c.",
    solution: String.raw`First eliminate B by averaging its two equally likely settings. The probability of C = 1 is 0.3 when A = 0 and 0.6 when A = 1. Eliminate C by weighting the two ways D can occur.
~~~python
def pc(a, b):
    return 0.1 + 0.3*a + 0.4*b

def likelihood(a):
    p = sum(0.5 * pc(a, b) for b in (0, 1))
    return (1 - p) * 0.2 + p * 0.8

posterior = likelihood(1) / (likelihood(0) + likelihood(1))
~~~

The two likelihoods are 0.38 and 0.56. The equal prior factors cancel, giving $0.56/0.94\approx0.595745$. As an independent check, sum the full joint probabilities of the assignments compatible with D = 1.
~~~python
mass = [0.0, 0.0]
for a, b, c, d in assignments:
    if d == 1:
        p = pc(a, b)
        mass[a] += 0.25 * (p if c else 1 - p) * (0.2 + 0.6*c)
enumerated = mass[1] / sum(mass)
assert abs(enumerated - posterior) < 1e-9
~~~

Here 0.25 is the joint prior of the two roots. The total retained mass is 0.47, which is the evidence probability before normalization.`,
    explanation: "A factor maps assignments to nonnegative weights. Restrict evidence, multiply all factors containing the variable being removed, then sum out that variable. Other factors can wait. Normalize only after eliminating all hidden variables.",
    example: "If a binary variable has prior (.2,.8) and evidence likelihood (.5,.25), summing the products gives .1+.2=.3. This becomes a scalar factor.",
    hints: ["Keep the query axis until the end.","Independently enumerate the joint table and filter evidence rows."],
    mistake: "Summing each factor separately loses the pairing of assignments.",
    exit: "Which order minimizes the largest intermediate table?",
    criteria: ["Factor products and elimination","Enumeration agreement"]
  },
  {
    id: "D21.5",
    difficulty: 'Advanced',
    step: "Rare observations",
    walkthrough: "Rejection sampling draws from the prior and keeps exact evidence matches. At probability .001 only one of 1000 survives on average. Gibbs instead fixes evidence and repeatedly redraws one hidden variable conditional on its neighbors. For a binary update normalize the products of affected factors for 0 and 1. Deterministic dependencies can trap a chain. Compare several starting states and check movement between modes.",
    prerequisites: "D04.1 conditioning",
    objective: "Use rare evidence to compare sampling methods and design a convergence check.",
    title: "Diagnose sampling failure",
    label: "Extension",
    time: "55",
    prompt: "Compare Gibbs sampling and rejection sampling for rare evidence in a Bayesian network. Give a concrete rare-evidence example and outline how to assess approximate-inference convergence.",
    solution: String.raw`Suppose an alarm occurs once in 10,000 trials. Rejection sampling generates complete cases from the prior and keeps only alarms. Even 100,000 independent draws yield just ten accepted cases on average.

Gibbs sampling fixes the alarm as observed and repeatedly resamples each hidden variable conditional on its neighbors. Every retained state matches the evidence, but consecutive states can be similar and the chain can get stuck near one explanation.

Start several chains from different plausible states. Compare traces, running estimates and effective sample sizes. On a small network, check against exact inference. Agreement across chains is encouraging but cannot guarantee they explored every mode.`,
    explanation: "Rejection sampling draws full states and discards inconsistent ones. Gibbs holds evidence fixed and samples one hidden variable conditional on its neighbors. Correlation between successive states reduces effective sample size. Compare independent starts and exact small cases.",
    example: "At evidence probability .002, 5000 prior samples yield only ten accepted draws in expectation. A stable-looking chain may still be trapped in one mode.",
    hints: ["Translate rarity into expected accepted counts.","Inspect traces and compare several starting states."],
    mistake: "A long chain alone cannot certify mixing.",
    exit: "Which method suffers most as evidence becomes rare?",
    criteria: ["Rare-event calculation and algorithms","Mixing diagnostics"]
  },
  {
    id: "D22.1",
    difficulty: 'Intermediate',
    step: "One-edge bound",
    walkthrough: "A horizontal move changes horizontal distance by at most one and leaves vertical distance fixed. From (3,1) to (0,0) at least four moves are necessary. An open route of three left and one down certifies equality. With walls, check each actual step before claiming equality.",
    prerequisites: "D08.1 heuristic tests",
    objective: "Prove both grid heuristic inequalities and certify an optimal path length.",
    title: "Prove a grid heuristic",
    label: "Priority",
    time: "40",
    prompt: "Grid search: start (0,0), goal (2,2), 4-neighbor movement cost 1, no obstacles. Prove Manhattan heuristic h=|x−2|+|y−2| admissible and consistent. How many moves is optimal?",
    solution: String.raw`Each move changes just one coordinate by one. From (0,0), reaching (2,2) requires at least two horizontal and two vertical moves. Taking those four moves reaches the goal, so the optimum is 4.

The same reasoning applies from any cell. Manhattan distance counts the coordinate changes still required, so it never overestimates the remaining cost. This proves admissibility.

For neighboring cells u and v, one move can reduce the distance by at most one. Thus $h(u)\le1+h(v)$. Together with h(goal) = 0, this proves consistency.`,
    explanation: "A lower bound from a relaxed problem is admissible if every original path remains possible at no extra cost. Consistency additionally compares neighboring estimates. Check the maximum reduction a legal step can buy.",
    example: "From (1,2) to (4,7) one must change coordinates by 3 and 5. Axis-only movement costs at least 8 even before considering walls.",
    hints: ["Count necessary changes per coordinate.","Bound the change in that sum across a single edge."],
    mistake: "Unit-cost diagonals can invalidate an axis-distance bound.",
    exit: "What if obstacles force a detour?",
    criteria: ["Lower bound and achieving path","Local consistency"]
  },
  {
    id: "D22.2",
    difficulty: 'Intermediate',
    step: "Expected versus worst case",
    walkthrough: "A certain return 3 competes with 8 or 0. At equal probabilities the average is 4, so the risky choice wins. If a minimizing opponent chooses the outcome it gives 0, reversing the decision.\n\nFor planning with a sensor, repair immediately for cost 5 or inspect for cost 1. Suppose inspection reveals a fault with probability .3 and only then requires a repair costing 8. Expected cost is 1+.3×8=3.4. A worst-case planner instead compares 9 with 5. List what is observable before each action to avoid allowing the planner to see the future.",
    prerequisites: "D08.2 game trees, D15.1 expectations",
    objective: "Recompute the preferred move after changing a chance probability and compare with adversarial play.",
    title: "Back up a chance node",
    label: "Priority",
    time: "45",
    prompt: "Chance game tree: MAX can choose Safe yielding 3 or Risky yielding 10 with probability .4 and −2 with probability .6. Compute expectimax decision. Then compute if Risky wins only 20% of time. Explain difference from minimax. For a different decision maker the utilities of −2, 3 and 10 are 0, 1 and 4. Reconsider the .4 case.",
    solution: String.raw`A chance node averages the payoffs using their probabilities. At 0.4 the uncertain branch gives $0.4(10)+0.6(-2)=2.8$. The guaranteed 3 is larger.

At 0.2 the value becomes $0.2(10)+0.8(-2)=0.4$. The decision stays the same. Minimax would instead take the worst possible child, −2, because it models an adversarial choice.

Under the new utilities, the first branch is worth 1 and the uncertain branch is worth $0.4(4)+0.6(0)=1.6$. The decision changes because the quantities being averaged changed.`,
    explanation: "Expectimax uses a probability-weighted average at a chance node and a maximum at a decision node. Minimax replaces a chance model with an opponent choosing the least favorable continuation. Utilities must share a common scale.",
    example: "A robot completing 4 units with probability .75 and 0 otherwise has expected throughput 3. Its worst-case throughput is zero.",
    hints: ["Check probabilities sum to one.","Compare each weighted total to the deterministic branch."],
    mistake: "Averaging outcomes equally assumes equal probabilities.",
    exit: "How would an adversary change the backup rule?",
    criteria: ["Two expected utilities and choices","Adversarial comparison"]
  },
  {
    id: "D22.3",
    difficulty: 'Advanced',
    step: "Measuring search work",
    walkthrough: "Use heapq entries (priority,cost,state) and ignore entries whose cost exceeds the best known cost. Count actual expansions under one convention. Keep walls fixed across methods and compare with zero-heuristic search on each reachable grid. Weighting an admissible estimate above one may overestimate a cheap detour, so an early goal can be suboptimal.",
    prerequisites: "D22.1 grid distances, D08.1 search",
    objective: "Measure path quality and expansions on matched grids under three heuristic choices.",
    title: "Benchmark heuristic search",
    label: "Core",
    time: "70",
    prompt: "Implement A* and Dijkstra on 30×30 grid with randomly seeded walls. Compare path optimality and node expansions for h=0, Manhattan, and 1.5×Manhattan. Explain weighted A* tradeoff. Contrast weighted A* with a width-one beam. At equal depth two cells have h values 1 and 3. The first leads to a dead end and only the second reaches the goal. Predict each outcome.",
    solution: String.raw`Keep the best cost found for each cell. The queue orders candidates by cost paid plus a weighted estimate of the distance left. Skip an entry if a cheaper path has since replaced it. Stop when the goal is removed from the queue.
~~~python
def solve(walls, weight):
    queue = [(weight * 58, 0, start)]
    best = {start: 0}
    expanded = 0
    while queue:
        _, g, s = heapq.heappop(queue)
        if g != best[s]:
            continue
        expanded += 1
        if s == goal:
            return g, expanded
        for dr, dc in [(1,0), (-1,0), (0,1), (0,-1)]:
            r, c = t = (s[0] + dr, s[1] + dc)
            if not (0 <= r < size and 0 <= c < size) or t in walls:
                continue
            if g + 1 < best.get(t, float("inf")):
                best[t] = g + 1
                h = abs(goal[0] - r) + abs(goal[1] - c)
                heapq.heappush(queue, (g + 1 + weight*h, g + 1, t))
    return float("inf"), expanded

def probe_grid(walls, weight):
    return solve(walls, weight)[0]
~~~

Use identical walls for all three runs on each seed. Count each current queue removal, including the goal. A weight of zero gives Dijkstra. A weight of one gives ordinary A*.
~~~python
searches = {}
for seed in seeds:
    rng = random.Random(seed)
    walls = {(r, c) for r in range(size) for c in range(size)
             if rng.random() < 0.2} - {start, goal}
    searches[seed] = [solve(walls, w) for w in (0, 1, 1.5)]
    print(seed, searches[seed])
~~~

The first two costs must agree. Weight 1.5 may expand fewer cells but can return a longer route. A width-one beam drops the cell with h = 3 and fails in the dead end. Weighted A* keeps that alternative in its queue and can return to it.`,
    explanation: "Use the same maps and neighbor order for all priorities. Track the cheapest known path and discard stale pops. Compare the cost returned by a weighted heuristic to a zero-heuristic reference. Increasing the heuristic weight favors progress but may lose optimality.",
    example: "Paths with (g,h) of (2,4) and (7,0) rank 6 before 7 under normal A*. Doubling h reverses the order to 10 after 7.",
    hints: ["Seed walls once per map and keep endpoints free.","Count actual expansions separately from heap pops and include unreachable maps."],
    mistake: "Dropping failed maps can bias a speed comparison.",
    exit: "Which priority provides an optimal cost reference?",
    criteria: ["Shared maps and best-cost updates","Cost and expansion comparison"]
  },
  {
    id: "D22.4",
    difficulty: 'Advanced',
    step: "Undoing propagation",
    walkthrough: "In a row with domains {1,2},{2,3},{3}, assigning the last cell 3 forces 2 then 1. Save each changed domain or copy the sets before branching. Removing a value is safe only when no compatible choice remains for that branch. A shallow copy shares mutable sets and can erase a valid sibling solution.",
    prerequisites: "D08.3 pruning",
    objective: "Implement least-domain search and verify that backtracking restores candidate sets.",
    title: "Backtrack with domain restoration",
    label: "Core",
    time: "65",
    prompt: "Implement CSP Sudoku-like 4×4 Latin square using MRV, forward checking and backtracking. Pre-fill row1=[1,2,3,4], r2c1=3, r3c2=4. Count recursive calls with and without MRV. Verify all rows/columns contain 1–4. Use row/column constraints only, row-major ties and ascending candidates. Stop at the first solution.",
    solution: String.raw`For each empty cell, remove every value already in its row or column. An empty domain closes the branch. Recomputing the domains in each call makes undo simple because every child receives a fresh assignment.
~~~python
def solve(use_mrv):
    count = 0
    def visit(board):
        nonlocal count
        count += 1
        domains = {}
        for r in range(4):
            for c in range(4):
                if (r, c) in board:
                    continue
                used = {v for (i, j), v in board.items() if i == r or j == c}
                domains[r, c] = {1, 2, 3, 4} - used
                if not domains[r, c]:
                    return None
        if not domains:
            return [[board[r, c] for c in range(4)] for r in range(4)]
        cell = min(domains, key=lambda x: len(domains[x])) if use_mrv else min(domains)
        for value in sorted(domains[cell]):
            result = visit({**board, cell: value})
            if result is not None:
                return result
    result = visit(clues)
    return result, count
~~~

The dictionary is built in row-major order, so ties prefer the first cell. Keep the candidate order and counting convention fixed for both runs.
~~~python
solution, fast = solve(True)
other, plain = solve(False)
calls = (fast, plain)
for grid in (solution, other):
    assert all(sorted(line) == [1,2,3,4] for line in [*grid, *zip(*grid)])
    assert all(grid[r][c] == v for (r, c), v in clues.items())
print(solution, calls)
~~~

One valid grid has rows 1234, 3142, 2413, 4321. Counting the root, failed entries and completed leaf gives 11 calls with MRV and 12 with row-major selection. Testing for failure before entering the next call changes that count.`,
    explanation: "A Latin square uses every symbol once per row and column. Forward checking removes assigned values from neighboring domains. An empty domain forces a return. Restore every affected domain before exploring the next candidate.",
    example: "If a cell’s row already uses 1 and 3 and its column uses 2, only 4 is legal. MRV tries this forced cell before one with three options.",
    hints: ["Compute legal values from both row and column.","Hold value order and stopping rule fixed when counting calls."],
    mistake: "Adding Sudoku subgrid rules changes the specified problem.",
    exit: "Why might MRV leave the call count unchanged?",
    criteria: ["Clues and complete square","Restored domains and call counts"]
  },
  {
    id: "D22.5",
    difficulty: 'Intermediate',
    step: "Action effects and lower bound",
    walkthrough: "In STRIPS, an action requires facts, removes some and adds others. Loading a tray needs paper and removes the empty flag. Printing needs a loaded tray and consumes it. Two prints need two loads from empty. Ignoring deletions lets the second print reuse the first load and underestimates by one step.",
    prerequisites: "Entry · state graphs",
    objective: "Encode action effects, prove a shortest plan and explain the cost of relaxing constraints.",
    title: "Prove a plan is minimal",
    label: "Extension",
    time: "50",
    prompt: "Classical planning: actions Pickup(Key), Unlock(Door), Move(Room1→Room2) with preconditions/effects. Define a STRIPS planning problem requiring entry to Room2, derive a minimal plan, and explain why a heuristic ignoring delete effects may underestimate cost.",
    solution: String.raw`Initially the agent and key are in Room 1, the door is locked and the agent has no key. The goal is to be in Room 2.

Pickup requires being with the key. It adds HasKey and removes KeyAtRoom1. Unlock requires the key and a locked door. It adds Open and removes Locked. Move requires Room 1 and Open. It adds Room2 and removes Room1.

Work backward. Only Move reaches the goal, only Unlock creates Open, and only Pickup provides the key. All three are necessary, and Pickup → Unlock → Move achieves the goal. The minimum is three actions.

Ignoring delete effects lets the agent keep facts that should have become false, such as being in Room 1 after leaving. This relaxation can make later goals easier, giving an optimistic cost estimate. Here the three required actions still remain.`,
    explanation: "Represent a state by true facts. An action requires preconditions, removes its delete list and inserts its add list. To prove minimality, trace necessary facts backward to their only producers. Dropping deletes relaxes a positive-precondition problem.",
    example: "If printing requires a loaded tray and only Load adds that fact, an initially empty tray needs at least Load then Print. Ignoring paper consumption can underestimate repeated print costs.",
    hints: ["Start at the goal fact and identify its producer.","Show both an executable sequence and a matching lower bound."],
    mistake: "A feasible plan alone does not establish minimality.",
    exit: "When would ignoring deletes leave cost unchanged?",
    criteria: ["State and action definitions","Minimality and relaxation"]
  },
  {
    id: "D23.1",
    difficulty: 'Intermediate',
    step: "Deployment contract",
    walkthrough: "For new factories, reserve entire factories. If a site code identifies a historical failure rate, using it as a predictor can fail on unseen sites. Keep the code for splitting and audit, then list the actual measurements available at prediction time.",
    prerequisites: "D09.2 deployment splits",
    objective: "Write a task specification that separates training, evaluation and final prediction.",
    title: "Scope an unfamiliar practical",
    label: "Priority",
    time: "35",
    prompt: "Select the weakest of image/text/tabular workflows. Before implementation, write a plan specifying metric, validity split, computational limit, fallback baseline, and exact required output. Identify two ways the dataset might be non-IID. Offline alternative for an unfamiliar task. Generate 300 sensor records with ID=i, site=i mod 10, temperature=(7i mod 31), load=(i² mod 17), and binary label 1 when temperature+load>26. Exclude IDs and hold out sites 8 and 9. Maximize macro F1 and export ID,target, e.g. 18,0. Report this as synthetic practice.",
    solution: String.raw`For the synthetic sensor task, predict whether temperature plus load exceeds 26. Use those two measurements as inputs. Keep ID for output and site for splitting. Maximize macro F1 so both classes contribute equally.

Rows within a site may share equipment and a calibration bias. The mix of temperatures can also differ across sites. Use sites 0–5 for initial training, 6–7 for validation and leave 8–9 sealed for final prediction.

Budget the first 55 minutes for a scaled logistic baseline and a verified export. Limit the next comparison to two CPU experiments on matching site folds. Keep the baseline file available if the final fit fails.

The deliverable is a CSV with columns ID,target and one binary prediction per test ID in source order. Report it as synthetic practice and state which sites were held apart.`,
    explanation: "Write the deliverable before choosing an architecture. Identify the deployment unit, allowed input information, scoring direction and hard resource limit. Keep a fallback simple enough to finish before tuning starts.",
    example: "For messages grouped by author, spelling can identify a writer. A chronological split alone might still mix writers across folds if deployment requires unseen authors.",
    hints: ["Select a workflow with evidence of recurring errors.","Name two dependence mechanisms and their split consequences."],
    mistake: "A shuffled split may answer the wrong deployment question.",
    exit: "What is the cheapest usable artifact?",
    criteria: ["Metric and output contract","Dependence risks and fallback"]
  },
  {
    id: "D23.2",
    difficulty: 'Intermediate',
    step: "Testing a submission",
    walkthrough: "Start with a fixed predictor fitted only on development rows. On a tiny file with IDs [k,m], replacing m with k preserves row count and label validity but breaks uniqueness and order. Test each invariant with a deliberately modified copy before trusting a full export.",
    prerequisites: "D23.1 task contract, D06.4 export",
    objective: "Deliver a working baseline with five checks for malformed predictions.",
    title: "Deliver a baseline first",
    label: "Priority",
    time: "55",
    prompt: "Produce a valid baseline within 55 minutes from blank notebook. Implement preprocessing, training, validation, and prediction export. Include five assert statements that fail on common submission errors.",
    solution: String.raw`The shared starter already separates sites. Use a median fill and scaler learned inside the pipeline. Logistic regression is a reasonable starting point because a weighted sum of two measurements can represent a straight decision boundary.
~~~python
from sklearn.pipeline import make_pipeline
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import f1_score
base = make_pipeline(SimpleImputer(strategy="median"), StandardScaler(),
                     LogisticRegression(max_iter=1000))
assert "target" not in features and "ID" not in features
base.fit(X_train, y_train)
valid_pred = base.predict(X_valid)
print(f1_score(y_valid, valid_pred, average="macro"))
~~~

Save a fallback submission now. Keeping the validation model intact lets you investigate its errors later. Refit a separate copy for export using all development sites.
~~~python
from sklearn.base import clone
final = clone(base).fit(dev[features], dev.target)
out = test[["ID"]].copy()
out["target"] = final.predict(test[features])
out.to_csv("submission.csv", index=False)
check = pd.read_csv("submission.csv")
assert list(check) == ["ID", "target"]
assert len(check) == len(test)
assert check.ID.is_unique
assert check.ID.equals(test.ID)
assert check.notna().all().all()
assert check.target.isin([0, 1]).all()
~~~

The saved file can have the correct row count and still pair every prediction with the wrong ID. That is why the comparison checks order as well as length.`,
    explanation: "Construct one minimal path from raw data to parsed output. Evaluate on a disjoint split and preserve that artifact. Test validators by corrupting a copy so you know they reject failures rather than merely running.",
    example: "A duplicate ID can replace a missing ID without changing file length. Checking both ordered equality and uniqueness catches the substitution.",
    hints: ["Start with a cheap model and one seed.","Test schema, count, order, missing values and label range separately."],
    mistake: "A high validation score cannot repair a malformed file.",
    exit: "Which check catches an extra index column?",
    criteria: ["Complete baseline workflow","Five independent assertions"]
  },
  {
    id: "D23.3",
    difficulty: 'Advanced',
    step: "Independent contrasts",
    walkthrough: "If a baseline scores .6 and new features alone score .65, measure the effect of changing a parameter separately from .6. Changing both before measuring can hide interactions. Pair runs by seed and record elapsed fit time with perf_counter. A positive mean driven by one seed may not transfer.",
    prerequisites: "D23.2 baseline, D12.4 controlled changes",
    objective: "Attribute score changes using repeat trials, runtime and failure evidence.",
    title: "Attribute an experimental gain",
    label: "Core",
    time: "75",
    prompt: "Conduct two rigorously controlled experiments. First change only feature extraction or architecture; second change only optimizer/hyperparameter strategy. Log score, confidence/variance across folds or seeds, runtime, and failure cases.",
    solution: String.raw`Use the same held-out sites for every candidate. Compare a quadratic feature expansion and a stronger weight penalty separately against the unchanged baseline. The first tests shape, the second tests regularization.
~~~python
from time import perf_counter
from sklearn.preprocessing import PolynomialFeatures
from sklearn.model_selection import GroupKFold, cross_val_score
folds = list(GroupKFold(3).split(X_train, y_train, groups=train.site))
poly = make_pipeline(SimpleImputer(strategy="median"),
                     PolynomialFeatures(2, include_bias=False),
                     StandardScaler(), LogisticRegression(max_iter=1000))
regularized = clone(base).set_params(logisticregression__C=0.1)
experiments = []
for name, model in [("base", base), ("quadratic", poly), ("lower C", regularized)]:
    start = perf_counter()
    f1 = cross_val_score(model, X_train, y_train, cv=folds, scoring="f1_macro")
    row = (name, f1.mean(), f1.std(ddof=1), perf_counter() - start)
    print(row, f1)
    if name != "base":
        experiments.append(row)
~~~

Inspect paired fold differences. If a candidate helps on just one site pair or its gain is smaller than typical variation, report the uncertainty. Compare errors near the decision boundary before adding complexity.`,
    explanation: "A controlled comparison varies one decision at a time. Pair seeds or folds and calculate the difference per pair before averaging. Record costs and failure cases alongside the mean. Keep the original baseline available for both contrasts.",
    example: "A change scoring +.06, −.04 and +.01 has a mean gain of .01 but inconsistent signs. It deserves a cautious conclusion.",
    hints: ["Define one common control.","Separate representation changes from training changes and report dispersion."],
    mistake: "Changing the split along with the model breaks pairing.",
    exit: "What would justify accepting a slower model?",
    criteria: ["Two isolated interventions","Paired variability and cost"]
  },
  {
    id: "D23.4",
    difficulty: 'Intermediate',
    step: "Ranking mistakes",
    walkthrough: "For truth 1 and predicted probability .02, the error magnitude .98 exceeds that of a .45 forecast. Sort by absolute error and inspect rows by group. Report both counts and rates so a single failure on a tiny group remains visible without dominating the conclusion.",
    prerequisites: "D09.1 metrics, D23.2 predictions",
    objective: "Locate a weak subgroup and predict how one targeted change would affect it.",
    title: "Find a subgroup failure",
    label: "Core",
    time: "70",
    prompt: "Implement error analysis: confusion matrix or residual plots, inspect five worst cases, stratify performance by a meaningful subgroup (e.g. class, source, group). Propose one adjustment and predict why it might help without evaluating on test labels.",
    solution: String.raw`Keep the D23.2 validation model separate from the refitted export model. A confident wrong answer gives the true class a small probability. Rank by one minus that probability to find the five most surprising rows.
~~~python
import numpy as np
from sklearn.metrics import confusion_matrix
confusion = confusion_matrix(y_valid, valid_pred, labels=[0, 1])
probs = base.predict_proba(X_valid)
assert list(base.classes_) == [0, 1]
severity = 1 - probs[np.arange(len(valid)), y_valid.to_numpy()]
audit = valid.assign(severity=severity, missed=valid_pred != y_valid)
hard = audit.nlargest(5, "severity")
worst_ids = hard.ID.tolist()
print(confusion, hard)
print(audit.groupby("site").missed.agg(["mean", "size"]))
~~~

Compare the false-positive and false-negative counts with the site error rates. Always report each site’s sample size. If misses cluster around a common threshold, try tuning the decision threshold inside development folds and check whether both sites benefit.`,
    explanation: "Choose a validation-only measure of severity, inspect the worst cases and compare subgroup rates with their denominators. A high error count may reflect a large group. Form a testable hypothesis before touching any new test rows.",
    example: "Group X has 8 errors among 200 and Y has 4 among 10. X contributes more errors but Y’s rate is ten times higher, with greater uncertainty.",
    hints: ["Use low true-class probability or absolute residual as severity.","Compare group support and specify a targeted repair."],
    mistake: "A handful of extreme examples may be mislabeled rather than representative.",
    exit: "Which group would benefit most from more data?",
    criteria: ["Five cases and diagnostic plot","Subgroup rates and repair"]
  },
  {
    id: "D23.5",
    difficulty: 'Introductory',
    step: "Recovery budget",
    walkthrough: "With 18 minutes left, a 14-minute run plus 6 minutes to export and verify overruns by 2. Reload the last verified model, regenerate the file, check its header and ordered IDs, then reserve the remaining time for the submission receipt.",
    prerequisites: "D23.2 export checks",
    objective: "Select a fallback artifact and outline a timed recovery plan for the main risk.",
    title: "Protect a final artifact",
    label: "Extension",
    time: "35",
    prompt: "Submit model/predictions plus 200-word technical summary. Identify the single biggest remaining risk and a 30-minute contingency plan if the final model fails or times out.",
    solution: String.raw`Freeze one submission and read it back with the D23.2 checks. Keep the validated baseline in a separate file. Record the input version, feature order, seeds and exact command needed to reproduce the chosen file.

Use the 200 words to explain the site split, baseline, two controlled changes, measured gains and runtime. Include one concrete validation error. The largest remaining risk here is that sites 8 and 9 follow a different sensor distribution.

For a 30-minute recovery, spend five minutes identifying the failure, ten restoring the baseline and ten rerunning the file checks. Reserve the last five for submission and confirmation. Keep the verified file available throughout.`,
    explanation: "Set a decision deadline before the submission deadline. Save the last validated artifact under an immutable name, record its environment and reserve time to load and validate it again. Base the technical summary on measured evidence.",
    example: "With 15 minutes left, a 12-minute fit plus 6 minutes of validation cannot finish. Switching to a verified checkpoint preserves a usable result.",
    hints: ["List the steps needed after training finishes.","Divide the contingency window into reload, prediction and validation."],
    mistake: "Overwriting the only working artifact removes the fallback.",
    exit: "What is the latest safe rollback point?",
    criteria: ["Artifact and 200-word technical summary","Main risk and a feasible 30-minute fallback"]
  },
  {
    id: "D24.1",
    difficulty: 'Intermediate',
    step: "Variance of dot products",
    walkthrough: "For independent centered unit-variance coordinates each product has variance one. Adding four independent products gives variance four, so divide scores by two to restore unit scale. Two queries and three keys produce two rows of three weights. Mask forbidden keys before normalizing each row.",
    prerequisites: "D18.4 batched attention",
    objective: "Derive intermediate shapes for unequal sequence lengths and explain scaling and masking.",
    title: "Trace rectangular attention",
    label: "Priority",
    time: "35",
    prompt: "Attention: Q shape (2,4), K shape (3,4), V shape (3,6) for one head. Give shapes of QKᵀ, softmax weights, and output; explain scaling by √d_k and masking.",
    solution: String.raw`Two queries each need a score against three keys. Transpose K to shape (4,3). The product $(2,4)(4,3)$ gives a (2,3) score matrix.

Divide by $\sqrt{d_k}=\sqrt4=2$ to moderate the size of the dot products. Mask forbidden keys before applying softmax over each row. Each row needs at least one visible key.

The weights still have shape (2,3). Combining the three value vectors gives $(2,3)(3,6)\to(2,6)$. Each query returns one vector whose width comes from V.`,
    explanation: "Each query scores every key. Normalizing across keys yields one distribution per query. The value width controls output width. For independent unit-variance coordinates the dot-product variance grows with key width, motivating square-root scaling.",
    example: "Five queries and seven keys of width nine give 5×7 scores divided by 3. With two-dimensional values the output is 5×2.",
    hints: ["Label each axis by its meaning.","Match the key count to the number of value rows."],
    mistake: "Normalizing across queries mixes different predictions.",
    exit: "Must query count equal key count?",
    criteria: ["Score and output dimensions","Scaling and mask reasoning"]
  },
  {
    id: "D24.2",
    difficulty: 'Intermediate',
    step: "Observed versus missing",
    walkthrough: "Two users (1,0),(1,1) and items (2,3),(0,1) yield score rows [2,0] and [5,1]. An unobserved rating provides no evidence that its target is zero. A new user without ratings has no fitted vector yet.\n\nFor observed ratings [[?,4],[5,?]] and estimated rows [[1,3],[4,2]], the observed squared error is (3−4)²+(4−5)²=2. Filling the unknown cells with zeros would add 1²+2²=5 of invented evidence. Store an observation mask separately from the rating values.",
    prerequisites: "D03.1 dot products",
    objective: "Predict every rating from latent vectors and explain a limitation of the reconstruction.",
    title: "Reconstruct a ratings matrix",
    label: "Priority",
    time: "40",
    prompt: "User-item observed ratings matrix R=[[5,?,1],[?,4,2],[4,5,?]]. With user vectors U1=(1,2), U2=(0,1), U3=(2,1) and item vectors V1=(1,1),V2=(2,1),V3=(0,1), predict all entries via dot products and discuss limitations.",
    solution: String.raw`Take the dot product of each user vector with each item vector. For user 1 and item 2, $(1,2)\cdot(2,1)=2+2=4$.

The predicted rows are (3,4,2), (1,1,1) and (3,5,1). Reading only the blank positions gives $R_{12}=4$, $R_{21}=1$ and $R_{33}=1$.

Compare the first observed rating, 5, with its prediction, 3. These factors do not reproduce every observation. Fit on observed entries only, consider user and item biases, and regularize the factors. A new user with no ratings still needs a fallback.`,
    explanation: "A latent factor model represents each user and item in the same low-dimensional space. A dot product estimates compatibility. Optimize loss only on observed ratings. Bias terms model general popularity or generosity and regularization discourages extreme factors.",
    example: "User (2,−1) and item (3,2) give score 4. If no rating exists the entry contributes no observed squared error.",
    hints: ["Transpose the item matrix before multiplying.","Compare a known rating with its prediction before interpreting missing cells."],
    mistake: "Replacing missing ratings by zero imposes invented preferences.",
    exit: "What makes a new item difficult to score?",
    criteria: ["Full product and missing entries","Observed discrepancies and limitations"]
  },
  {
    id: "D24.3",
    difficulty: 'Intermediate',
    step: "Signed gap",
    walkthrough: "If groups select 2/5 and 3/5 of applicants, first minus second is −.2. If each selects one of two qualified applicants, both true positive rates are .5 and their gap is zero. State the reference group before subtracting.",
    prerequisites: "D09.1 class rates",
    objective: "Choose the denominators for two fairness gaps and interpret their signed values.",
    title: "Audit group selection rates",
    label: "Core",
    time: "65",
    prompt: "Calculate demographic parity difference and equal opportunity difference for groups A/B. Group A: 40 selected of 100, 18 true positives of 30 actual positives; Group B: 30 selected of 50, 12 true positives of 15 actual positives. Define direction A−B.",
    solution: String.raw`For demographic parity, divide selections by all people in each group. A has 40/100 = 0.40 and B has 30/50 = 0.60. In the requested A − B direction the difference is −0.20.

For equal opportunity, restrict each denominator to actual positives. A has 18/30 = 0.60 and B has 12/15 = 0.80. The difference is again −0.20.

Both gaps are 20 percentage points lower for A, but they concern different populations. The equal numbers are a coincidence. Neither statistic by itself identifies a cause.`,
    explanation: "Demographic parity compares selection fractions across entire groups. Equal opportunity compares true positive rates among actual positives. Specify subtraction direction and report denominators. Sampling noise, label quality and downstream context affect interpretation.",
    example: "Selecting 9 of 30 gives rate .3. If 6 of 12 actual positives were selected, recall is .5. Both describe the same group using different denominators.",
    hints: ["Build a row for each group with both denominators.","Subtract in the requested direction after computing rates."],
    mistake: "Precision conditions on selection and answers another question.",
    exit: "Can equal selection rates conceal unequal recall?",
    criteria: ["Both group rates and signed gaps","Denominators and interpretation"]
  },
  {
    id: "D24.4",
    difficulty: 'Advanced',
    step: "Causal perturbation test",
    walkthrough: "A causal mask permits key j only when j≤i for query i. Use torch.triu with diagonal=1 to locate future positions and mask logits before row softmax. With three tokens, changing the last value cannot affect the first two outputs. Freeze dropout and compare with torch.allclose. A sequence of length one always has weight one, so use several distinct tokens and a nonconstant output loss before inspecting projection gradients.",
    prerequisites: "D24.1 attention shapes, D05.2 autograd",
    objective: "Test future-token isolation and verify gradients reach each projection.",
    title: "Verify causal attention",
    label: "Core",
    time: "70",
    prompt: "Implement scaled dot-product self-attention on a toy sequence in PyTorch without using nn.MultiheadAttention. Verify causal masking and gradient flow through Q/K/V linear layers.",
    solution: String.raw`Create three separate projections so each can learn its own weights. The six query rows compare against six keys. Entries above the diagonal represent future positions.
~~~python
q_proj = nn.Linear(8, 4, bias=False)
k_proj = nn.Linear(8, 4, bias=False)
v_proj = nn.Linear(8, 4, bias=False)
blocked = torch.ones(6, 6, dtype=torch.bool).triu(1)
def attend(x):
    q, k, v = q_proj(x), k_proj(x), v_proj(x)
    scores = q @ k.transpose(-2, -1) / q.size(-1)**0.5
    w = scores.masked_fill(blocked, -torch.inf).softmax(-1)
    return w, w @ v

weights, output = attend(X)
assert output.shape == (2, 6, 4)
assert (weights[:, blocked] == 0).all()
assert torch.allclose(weights.sum(-1), torch.ones(2, 6))
~~~

Change just the final input token. Earlier outputs should be unchanged because they cannot attend to it. This checks the behavior of the mask beyond its shape.
~~~python
changed = X.clone()
changed[:, -1] += 10
assert torch.allclose(attend(changed)[1][:, :-1], output[:, :-1])
output.square().mean().backward()
for layer in (q_proj, k_proj, v_proj):
    grad = layer.weight.grad
    assert grad is not None and torch.isfinite(grad).all()
    assert grad.abs().sum() > 0
~~~

The backward pass checks that the output depends on all three projections. A detached query or key could pass the shape checks and still prevent learning.`,
    explanation: "A causal row i may use positions up to i. Apply the mask to scores before softmax so legal entries renormalize. Check both the weights and functional behavior by perturbing a future token. Backpropagate a scalar output to inspect projection gradients.",
    example: "Changing token four must leave outputs one through three unchanged. If they move, check which triangle was masked and whether dropout is enabled.",
    hints: ["Construct a Boolean upper triangle above the diagonal.","Use several tokens and a nonconstant loss to test each projection."],
    mistake: "A one-token softmax is constant and gives no informative query gradient.",
    exit: "Why can a correct shape still leak future information?",
    criteria: ["Manual projections and causal mask","Perturbation and backward checks"]
  },
  {
    id: "D24.5",
    difficulty: 'Intermediate',
    step: "Comparing learning signals",
    walkthrough: "Bagging averages models trained on resampled rows to reduce variance. Boosting fits successive corrections and can chase noisy labels. An autoencoder reconstructs inputs through a compressed code. Self-supervision creates targets such as hidden words from unlabeled examples. Transfer reuses a pretrained model on a new task. For rare plant photos compare a frozen image encoder with trees on measured features and ask whether the original images resemble the new species.",
    prerequisites: "D18.5 representation tradeoffs",
    objective: "Match learning strategies to scarce-label scenarios and give a failure case for each.",
    title: "Choose a small-data strategy",
    label: "Extension",
    time: "60",
    prompt: "Write a 500-word comparison of bagging, boosting, autoencoders, transfer learning and self-supervision for a small labeled dataset. Include at least one concrete use case and limitation for each.",
    solution: String.raw`Start with a concrete choice, such as classifying defects with 200 labeled product photos, many unlabeled photos and limited compute. Keep the same product batches out of training for each method. This makes the comparison about generalization to new items.

Bagging trains several models on resampled data and averages their predictions. A random forest on measured defect size and contrast can reduce the instability of a single tree. Little is gained if all trees make the same mistake.

Boosting fits models in sequence to correct remaining errors. Shallow trees can capture interactions between defect size and surface texture. Use early stopping because a small dataset can make mislabeled examples disproportionately influential.

An autoencoder can learn to reconstruct unlabeled photos. Use its compressed representation as input to a small classifier. Inspect whether it preserves small cracks, since an excellent reconstruction of the background can still lose the feature that identifies a defect.

Transfer learning starts from an existing vision model. Freeze most layers and train a small head first. This costs less than training a full network, though features learned from ordinary photographs may miss specialized textures.

Self-supervision creates training targets from the unlabeled images themselves. Matching two views of a product can teach useful invariances, but cropping away the crack teaches the model to ignore it. This option also requires additional pretraining compute.

For the proposed case, compare a frozen encoder against a simple tree baseline before investing in pretraining. In a 500-word response, justify the tradeoff with the available labels, relevant unlabeled data, training budget and held-out performance.`,
    explanation: "Distinguish methods by the source of their signal. Bagging resamples labeled rows, boosting emphasizes remaining errors, reconstruction predicts the input, transfer reuses prior parameters and self-supervision builds targets from raw observations. Compare compute and task alignment under one label budget.",
    example: "A denoising model trained on unlabeled scans may learn texture. If the target depends on tiny symbols, reconstruction can discard exactly what matters. A frozen encoder plus linear probe tests that risk.",
    hints: ["Use the same small-data scenario for all five methods.","Name the training signal and a plausible failure for each."],
    mistake: "A useful pretext score need not transfer to the desired labels.",
    exit: "What baseline would justify representation learning?",
    criteria: ["500-word comparison with five mechanisms and use cases","Limitations and resource tradeoffs"]
  },
  {
    id: "D25.1",
    difficulty: 'Intermediate',
    step: "Counting lost marks once",
    walkthrough: "A solution revised from 2/5 to 4/5 has one unresolved mark. Count the latest confirmed result once and assign that mark to the first failed skill. Compare with another skill losing two marks on each of two independent attempts.",
    prerequisites: "Entry · grouping and sums",
    objective: "Rank three skills by recoverable marks and report limitations of the available history.",
    title: "Rank recoverable errors",
    label: "Priority",
    time: "35",
    prompt: "Audit the last 10 solved problems. Classify each missed mark as (A) missing concept, (B) wrong setup, (C) arithmetic/sign, (D) implementation, (E) incomplete justification, or (F) time. Compute category frequencies and choose top two by recoverable marks. Also rank the top three recurring skills by recoverable marks. With fewer than ten attempts use available records and flag the shortfall.",
    solution: String.raw`Use your last ten solved problems or state how many you actually have. For each one, subtract earned marks from available marks. Give each lost mark one cause and one affected skill so neither ranking counts the same mark twice.

Keep two tallies. Frequency counts how often a cause appeared. Recoverable marks estimate what you could regain by fixing it. Three one-mark slips happen more often than one four-mark setup error, but fixing the setup could recover more.

Rank causes and skills separately by recoverable marks, breaking ties by recurrence. Pick the top two causes and three recurring skills. For each priority write a specific repair, a problem to retry and a date to retest without notes.`,
    explanation: "Assign each lost mark to a primary cause so totals reconcile. Record frequency and marks separately. Estimate what a specific repair could recover, group repeated skills and rank by recoverable total. Inspect three skills even when only two causes dominate.",
    example: "Four arithmetic slips cost one mark each. Two setup mistakes cost five each. Recovering half the setup marks beats fixing all four slips.",
    hints: ["Reconcile awarded plus lost with available marks.","Separate cause frequency from the total marks plausibly recoverable."],
    mistake: "Double-counting one mistake under several causes inflates its priority.",
    exit: "Which fix can you verify immediately?",
    criteria: ["Audit up to ten attempts and flag any shortfall","Rank two causes and three skills by recoverable marks"]
  },
  {
    id: "D25.2",
    difficulty: 'Intermediate',
    step: "Transfer criterion",
    walkthrough: "After a prior-odds mistake, change prior odds from 1 to 2 while keeping likelihood ratio 4. Posterior odds change from 4 to 8. Write the reasoning before comparing. The same final answer on both versions would expose the missed factor.",
    prerequisites: "D25.1 error ranking, D04.1 and D10.2 fallback calculations",
    objective: "Solve changed instances unaided and document which errors recur.",
    title: "Test transfer without notes",
    label: "Priority",
    time: "45",
    prompt: "Retake WITHOUT NOTES two previous Priority or Core questions that you missed, changing numerical constants to prevent memorization. Write full reasoning, then compare to keyed solutions and record whether error recurs. Without a log, repeat D04.1 with prior .2 and D10.2 with equal logits.",
    solution: String.raw`Check these examples only after your unaided retakes. In the modified spam question, the spam evidence has mass $0.2(0.8)(0.7)=0.112$. Ordinary messages contribute $0.8(0.1)(0.2)=0.016$.

The posterior is $0.112/(0.112+0.016)=0.875$. Lowering the prior lowered the answer, as expected.

With three equal logits, softmax assigns 1/3 to each class. The loss is $\ln3$. Subtract the class-two target (0,1,0) to get the gradient (1/3, −2/3, 1/3). It sums to zero.

For your own two questions, locate the first line where your earlier reasoning failed. Record whether the same mistake recurred and what check would catch it next time.`,
    explanation: "A transfer test preserves the method while changing surface details. Change a parameter within its valid domain, derive the new result independently and compare reasoning step by step. Record the first point of divergence after the attempt.",
    example: "A prior .5 and likelihood ratio 3 give posterior odds 3. With prior .25 the same evidence gives odds 1. A remembered final probability would fail.",
    hints: ["Choose two misses sharing a repairable cause.","Recompute reference values for the changed inputs before judging."],
    mistake: "Changing the numbers while copying the old key gives invalid feedback.",
    exit: "What would count as independent mastery?",
    criteria: ["Two valid changed instances","Independent solutions and recurrence"]
  },
  {
    id: "D25.3",
    difficulty: 'Advanced',
    step: "Choosing a diagnostic test",
    walkthrough: "For a gradient checker, test a known smooth function such as 3x² at x=2. Expect 12 because the derivative is 6x. Inject a sign reversal and verify rejection. A zero-gradient test alone would miss that defect. Freeze random inputs before comparing runs.",
    prerequisites: "D05.2 loop, D06.2 pipeline or D16.4 gradient check",
    objective: "Recreate one fragile workflow from scratch and demonstrate it on synthetic inputs.",
    title: "Rebuild a fragile workflow",
    label: "Core",
    time: "60",
    prompt: "Choose one weak practical skill: leakage-safe pipeline, PyTorch training loop, or numerical gradient checker. Rebuild it from an empty notebook and run smoke tests on small synthetic data.",
    solution: String.raw`Here is a small gradient-checking example. Choose a function whose derivative you can verify independently. For $L(w)=(2w-3)^2/2$, the inner slope is 2, so the analytic derivative is $2(2w-3)$.
~~~python
import math
def loss(w):
    return (2*w - 3)**2 / 2

w, h = 2.0, 1e-5
numeric = (loss(w + h) - loss(w - h)) / (2*h)
analytic = 2 * (2*w - 3)
checks = {"finite": math.isfinite(numeric),
          "agreement": math.isclose(numeric, analytic, rel_tol=1e-6),
          "minimum": loss(1.5) == 0}
assert all(checks.values())
~~~

The estimate should be near 2. Deliberately drop the inner factor of two and confirm that agreement fails. This shows the check can catch the error it targets.

For a pipeline rebuild, use an unseen category and a missing value and verify one prediction per row. For a training loop, check that a weight changes after a step and that evaluation leaves weights unchanged.`,
    explanation: "A smoke test is the smallest input that exercises the behavior you fear breaking. Build from an empty file, assert the expected result and deliberately introduce a known failure to test the assertion. Keep the failing case for regression testing.",
    example: "To test shape preservation, fit with categories red and blue and predict one row containing green. The output should contain exactly one prediction.",
    hints: ["Choose a previously observed bug as the target.","Include a negative control that should fail the check."],
    mistake: "A program finishing without an exception does not establish correctness.",
    exit: "Which minimal input reproduces the earlier defect?",
    criteria: ["Independent rebuild","Positive and negative smoke tests"]
  },
  {
    id: "D25.4",
    difficulty: 'Olympiad',
    step: "Proof versus nearby false claim",
    walkthrough: "For a claim about all paths, try chaining local inequalities. If a potential drops at most the edge cost, summing along a path cancels internal values. With zero potential at the goal, the start potential cannot exceed total cost.\n\nThe converse fails on S→A→G with costs 1,3 and estimates 3,0,0. Each estimate is a lower bound but the first drop costs too little. To invent a new problem, vary one premise and locate exactly where the proof uses it.",
    prerequisites: "D25.1 error ranking, D08.1 fallback heuristic tests",
    objective: "Build a sheet of theorems and counterexamples and solve a fresh proof problem.",
    title: "Pair theorems with counterexamples",
    label: "Extension",
    time: "60–130",
    prompt: "Choose hardest theory topic from the error log and produce a one-page 'proof and counterexample' sheet: 3 true theorems with assumptions, 3 tempting false statements with counterexamples, and one fresh Olympiad-style problem solved fully. If you have no log use search and prove whether a maximum of two consistent goal-zero heuristics is consistent.",
    solution: String.raw`For the search option, assume a finite graph, nonnegative costs, a reachable goal and zero heuristic at the goal. Three useful claims are that consistency implies admissibility, zero-heuristic A* follows Dijkstra’s priorities, and the maximum of two consistent heuristics is consistent.

For the first claim, add the consistency inequalities along a cheapest path. Intermediate heuristic terms cancel and the goal term vanishes. For the second, substituting h = 0 gives f = g.

For the maximum, choose i attaining the maximum at u. Then $h(u)=h_i(u)\le c(u,v)+h_i(v)\le c(u,v)+h(v)$. At the goal both values are zero. This proves the result even if the maximizing heuristic changes across the edge.

Test three tempting overstatements. On a two-edge unit path, estimates 2, 0, 0 are admissible but inconsistent. On a single unit edge, adding two exact heuristics gives 2 and overestimates. A direct edge costing 5 plus a two-edge route costing 2 shows why stopping at the first generated goal can fail.`,
    explanation: "Write every theorem in if–then form. Negate only its conclusion while preserving its premises to construct a counterexample to a nearby false claim. Use a minimal witness and verify every required property explicitly.",
    example: "A symmetric matrix need not be PSD. For [[1,2],[2,1]], vector (1,−1) produces −2. Both diagonal entries are positive, so even that stronger test fails.",
    hints: ["Choose claims from one recurring weak area.","Check every premise of the counterexample before computing its contradiction."],
    mistake: "An example violating the hypotheses refutes nothing.",
    exit: "Which missing assumption repairs your false claim?",
    criteria: ["Three theorems with assumptions and three counterexamples","Fresh complete proof"]
  },
  {
    id: "D26.1",
    difficulty: 'Advanced',
    step: "Strict curvature",
    walkthrough: "A quadratic has a unique minimum when every nonzero direction has positive curvature. For (u+v−2)²+u²+v² the slope equations reduce to 2u+v=2 and u+2v=2, so u=v=⅔. A displacement (a,b) adds (a+b)²+a²+b². Without the last two terms the whole line u+v=2 minimizes the loss.",
    prerequisites: "D02.3 regularization",
    objective: "Prove uniqueness for a positive penalty and evaluate the derived estimator on a small system.",
    title: "Solve regularized normal equations",
    label: "Priority",
    time: "50",
    prompt: "Problem 1, optimization: let L(w)=1/2||Xw−y||²+λ/2||w||². Derive gradient/Hessian; prove unique minimizer if λ>0 and give closed form. For X=[[1,0],[0,2]], y=(1,2), λ=1 calculate w*.",
    solution: String.raw`The factor 1/2 cancels the two from differentiating the squared terms. The gradient is $X^\top(Xw-y)+\lambda w$ and the Hessian is $H=X^\top X+\lambda I$.

For any nonzero v, $v^\top Hv=\|Xv\|^2+\lambda\|v\|^2>0$ when λ > 0. The second term is strictly positive even if X loses a direction. The objective therefore has a unique minimizer.

Set the gradient to zero and collect the w terms. This gives $w^*=(X^\top X+\lambda I)^{-1}X^\top y$.

Here $X^\top X=\operatorname{diag}(1,4)$ and $X^\top y=(1,4)$. Adding I gives diagonal entries 2 and 5. Solve $2w_1=1$ and $5w_2=4$ to get (0.5,0.8).`,
    explanation: "A squared penalty adds curvature in every penalized direction. Differentiate each half-square, set the total gradient to zero and solve the resulting linear system. A positive quadratic form on every nonzero direction proves uniqueness.",
    example: "For one coefficient and objective (3w−6)²/2+w²/2, stationarity gives 10w=18. Curvature 10 certifies a unique minimum.",
    hints: ["Track the half factors before differentiating.","Check uniqueness even when X has dependent columns."],
    mistake: "Writing an inverse without showing invertibility leaves a proof gap.",
    exit: "Why does a positive penalty repair rank deficiency?",
    criteria: ["Gradient and positive Hessian","Closed form and numerical check"]
  },
  {
    id: "D26.2",
    difficulty: 'Intermediate',
    step: "Independence within classes",
    walkthrough: "If two signals are independent within each class, multiply their likelihoods before combining classes. For prior .3 and hit rates .5 and .1, double-hit masses are .075 and .007. The first class accounts for .075/.082 of double hits.",
    prerequisites: "D04.1 conditional independence",
    objective: "Combine repeated test evidence into a posterior and justify the likelihood factors.",
    title: "Condition repeated observations",
    label: "Priority",
    time: "50",
    prompt: "Problem 2, probabilistic reasoning: disease prior .02, test sensitivity .95, specificity .90. Find positive predictive value and probability that two tests on same person are both positive under conditional independence given disease status.",
    solution: String.raw`Specificity is 0.90, so the false-positive rate is 0.10. Among all cases, the true-positive mass is 0.02 × 0.95 = 0.019 and the false-positive mass is 0.98 × 0.10 = 0.098.

A positive result restricts us to their combined mass. Positive predictive value is $0.019/(0.019+0.098)\approx0.16239$.

For two positives, first fix the person’s status. Conditional independence lets us square the test probabilities within each group. Then combine the groups to get $0.02(0.95)^2+0.98(0.10)^2=0.01805+0.0098=0.02785$.

Both tests share the same underlying status. Squaring the overall positive rate would treat the two statuses as independently drawn.`,
    explanation: "Partition the population by a shared hidden state. Within a state multiply independent observation likelihoods. Across states average using the prior. To reverse a conditional divide the desired joint event by the full evidence probability.",
    example: "A fair choice between coins with head probabilities .2 and .8 gives two heads with probability (.04+.64)/2=.34. Squaring the marginal .5 would yield only .25.",
    hints: ["Convert specificity into a false-positive rate.","Square the likelihoods inside each state before taking their weighted sum."],
    mistake: "Shared hidden states can make conditionally independent tests marginally dependent.",
    exit: "How would you recognize the wrong independence assumption?",
    criteria: ["Single observation posterior","Repeated likelihood and dependence"]
  },
  {
    id: "D26.3",
    difficulty: 'Intermediate',
    step: "Equal paths",
    walkthrough: "A direct route costing 5 ties a two-edge route costing 2+3. With strict improvement keep the first parent. Resolve queue ties separately by the stated ordering. A heuristic drop from 5 to 2 over the cost-2 edge fails consistency.",
    prerequisites: "D08.1 heuristic search",
    objective: "Record the expansion order under ties, certify path cost and audit heuristic consistency.",
    title: "Resolve equal-cost search paths",
    label: "Core",
    time: "55",
    prompt: "Problem 3, search: graph edges S→A(2), S→B(3), A→G(6), A→C(2), B→C(1), C→G(3). h(S)=5,h(A)=4,h(B)=3,h(C)=2,h(G)=0. Trace A* with alphabetical ties, optimal cost and examine consistency.",
    solution: String.raw`Start with f(S) = 5. Expanding S gives A with g = 2 and B with g = 3. Both have f = 6, so alphabetical order selects A.

A offers C at (g,f) = (4,6) and G at (8,8). B precedes C in the next tie. Its path to C costs 3 + 1 = 4, which ties the existing cost, so the first parent can stay.

C improves G to 4 + 3 = 7. The pop order is S, A, B, C, G. Both S → A → C → G and S → B → C → G cost 7.

Consistency checks the estimated cost against one edge plus the next estimate. From S both checks give 5 ≤ 6. From A they give 4 ≤ 6 and 4 ≤ 4. From B and C they give 3 ≤ 3 and 2 ≤ 3. All pass.`,
    explanation: "Maintain a frontier ordered by f and then by label. Keep the previous parent on an equal-cost rediscovery. Certify optimality by consistency and a goal pop, or compare all feasible routes directly on a small graph.",
    example: "A pending node at g=6 reached again via g=4 plus 2 keeps its parent. A later g=3 plus 2 must replace it.",
    hints: ["Record every candidate g before deciding whether to update.","Test each directed edge with its own cost and successor heuristic."],
    mistake: "A tie in f need not imply a tie in g.",
    exit: "Can a different parent tie rule preserve optimal cost?",
    criteria: ["Ordered trace, tie handling, final route and cost","Consistency proof"]
  },
  {
    id: "D26.4",
    difficulty: 'Advanced',
    step: "Union bound through inversion",
    walkthrough: "For three fixed predictors the indicator of any failure is at most the sum of their three indicators. Average over samples to bound failure by the sum of probabilities. For 50 independent bounded observations and budget .1 require 6 exp(−100ε²)≤.1.\n\nDivide by 6 and take logs to get −100ε²≤−ln 60. Multiply by −1, reverse the inequality and take the nonnegative root √(ln 60/100)≈.202. Quadrupling the sample halves it. A tolerance above one tells little about a loss confined to [0,1].",
    prerequisites: "D20.1 uniform deviation",
    objective: "Derive a simultaneous guarantee and compare its usefulness at two sample sizes.",
    title: "Scale a uniform guarantee",
    label: "Core",
    time: "55",
    prompt: "Problem 4, learning theory: for finite hypothesis class size 20, n=1000 IID examples, δ=.05, derive simultaneous Hoeffding generalization epsilon and discuss bound limitations. Compare to n=100.",
    solution: String.raw`For one fixed hypothesis the failure probability is at most $2e^{-2n\epsilon^2}$. The probability that any of the 20 hypotheses fails is at most the sum of their probabilities. No independence between those failure events is needed.

Require $40e^{-2n\epsilon^2}\le0.05$. Divide by 40 and take logs. Dividing by the negative coefficient of the exponent reverses the inequality, giving $\epsilon\ge\sqrt{\ln(800)/(2n)}$.

For n = 1000 the smallest certified radius is about 0.05781. For n = 100 it is 0.18282. Ten times the data shrinks the bound by a factor of $\sqrt{10}$.

This worst-case guarantee assumes IID examples, loss bounded between zero and one and a fixed hypothesis family. Repeatedly inventing new candidates after inspecting the same holdout goes beyond that guarantee.`,
    explanation: "For a fixed finite class and bounded independent losses, union bound the two-sided tail across all hypotheses. Isolate the log term before taking square roots. Holding confidence and class size fixed gives inverse square-root dependence on sample size.",
    example: "A deviation of .12 at 400 examples becomes .06 at 1600 under the same bound. The guarantee concerns repeated samples, not a promised realized gap.",
    hints: ["Start from the two-sided exponential tail.","Check the ratio of the two answers against the square root of the sample-size ratio."],
    mistake: "Treating dependent observations as independent overstates effective sample size.",
    exit: "What happens if the class was designed after seeing these data?",
    criteria: ["Simultaneous derivation","Both estimates and assumptions"]
  },
  {
    id: "D26.5",
    difficulty: 'Intermediate',
    step: "Matrix orientation",
    walkthrough: "With row x=(1,3), identity W and output weights (2,−1), both gates are active and output is −1. At target −2 the half squared loss derivative is 1. The output weight gradient is (1,3), bias gradient 1 and hidden error (2,−1). For xW multiply xᵀ by the hidden error row to get rows [2,−1],[6,−3].",
    prerequisites: "D16.2 layer gradients",
    objective: "Reconstruct a prediction and derive every requested parameter gradient from its error.",
    title: "Audit a complete backward pass",
    label: "Core",
    time: "50",
    prompt: "Problem 5, neural networks: for input x=(1,−1), W=[[1,2],[-1,1]], ReLU hidden layer, output v=(2,1), b=0, target y=1, L=(z−y)^2/2: compute forward pass and all gradients w.r.t. W,v,b.\n\nUse the row convention h=ReLU(xW), z=h·v+b. There is one scalar output bias.",
    solution: String.raw`Use the row convention in the prompt. Multiplying x by the two columns gives $(1+1,2-1)=(2,1)$. Both entries are positive, so ReLU leaves h = (2,1).

The output is $z=2(2)+1(1)=5$. With target 1 the error is 4 and the loss is $4^2/2=8$.

The output derivative is 4. Multiply h by 4 to get $\nabla_v L=(8,4)$. The only bias is the scalar output bias, so its derivative is 4.

Send 4 through v to get hidden derivatives (8,4). Both gates pass them unchanged. The first input multiplies this pair by 1 and the second by −1. Thus the two weight-gradient rows are [[8,4],[−8,−4]].`,
    explanation: "Fix the orientation of W before multiplying. Cache preactivations and hidden outputs. Differentiate the loss at the scalar prediction, distribute through the output vector, apply gate derivatives and multiply by the input column to recover a matrix.",
    example: "Input (−2,1) and hidden error (3,−1) produce weight gradient [[−6,2],[3,−1]]. The sign of each row reflects its input.",
    hints: ["Write the shape beside every cached quantity.","Check one weight derivative by perturbing just its contribution to the output."],
    mistake: "A transposed outer product can still have the expected square shape.",
    exit: "Which single sign check detects a transposed gradient?",
    criteria: ["Forward values and output derivatives","Gate and matrix gradient"]
  },
  {
    id: "D26.6",
    difficulty: 'Advanced',
    step: "Selection under noise",
    walkthrough: "Suppose two estimates independently equal .6 or .8 with equal chances for equally good models. Their maximum is .6 only one quarter of the time, so its mean .75 exceeds the true .7. Use inner data to choose and untouched outer examples to compare. Resample paired predictions together for uncertainty. If rows share subjects, resample subjects instead.",
    prerequisites: "D09.2 validation, D20.1 model selection",
    objective: "Explain bias from repeated comparisons and design a protocol that reports uncertainty.",
    title: "Correct adaptive selection bias",
    label: "Extension",
    time: "40",
    prompt: "Problem 6, integration: model accuracy improves from .80 to .83 after tuning on the same holdout 20 times. Explain selection bias, design an unbiased comparison protocol, and outline how to report uncertainty. Total mock: show working for every result.",
    solution: String.raw`The observed increase is three percentage points. Twenty choices on one holdout can favor the configuration that benefited most from random noise. Even identical underlying accuracies can produce different measured scores.

Freeze both candidates and evaluate them on the same new, untouched examples. If fresh data are scarce, place every tuning step inside an inner validation loop and use outer folds solely for comparison.

Report both accuracies, the paired difference, the evaluation size and how many cases only one model got right. For independent examples, resample paired predictions together to obtain a bootstrap interval. For repeated subjects, resample whole subjects.

If the interval includes zero, explain the uncertainty. Keep the original 0.80 to 0.83 change labeled as a development result.`,
    explanation: "When a validation score is noisy, selecting the largest of many estimates favors positive noise. Estimate the procedure by repeating selection inside training folds and scoring outside them. Compare models on paired examples and report uncertainty at the independent unit.",
    example: "Two equally good candidates observed at .72 and .78 encourage reporting .78. A fresh evaluation may put both near .75 because the apparent winner benefited from noise.",
    hints: ["Identify which labels influenced selection.","Separate inner choices from outer estimation and resample paired differences."],
    mistake: "A confidence interval around a selected peak does not undo adaptive selection.",
    exit: "What must be repeated inside each outer fold?",
    criteria: ["Bias mechanism and nested protocol","Paired uncertainty and limits"]
  },
  {
    id: "D27.1",
    difficulty: 'Intermediate',
    step: "Writing equation contracts",
    walkthrough: "For a row of four features and three outputs, XW needs W shaped (4,3). An update W−ηG therefore needs G shaped (4,3) too. For each recalled equation name the axes, the normalized quantity and one limiting case that would expose a mistake.",
    prerequisites: "D02.1 and D02.2 gradients, D03.3 kernels, D15.1 backups, D15.2 updates, D14.2 mixtures, D18.2 attention",
    objective: "Reproduce the requested equations with the dimensions or assumptions needed to use them.",
    title: "Recall equations with contracts",
    label: "Priority",
    time: "25",
    prompt: "Closed-book lightning round: write equations for gradient descent, logistic gradient, RBF kernel, Bellman optimality, Q-learning, GMM responsibility, and attention. For each, annotate dimensions or assumptions.",
    solution: String.raw`Gradient descent uses $\theta'=\theta-\eta\nabla_\theta L$. The gradient must match the parameter shape, and a positive learning rate moves opposite the local slope.

For mean binary logistic loss, $\nabla_w L=X^\top(p-y)/n$. With n rows and d features, p and y each have n entries and the resulting gradient has d.

The RBF kernel is $K(x,z)=e^{-\gamma\|x-z\|^2}$. Both vectors need the same width and γ is positive. Identical inputs give one.

Bellman optimality uses $V^*(s)=\max_a\sum_t P(t\mid s,a)[r(s,a,t)+\gamma V^*(t)]$. Average successors within each action, then choose the best action. For a discounted continuing task use γ < 1.

Q-learning updates $Q(s,a)\leftarrow Q(s,a)+\alpha[r+\gamma\max_b Q(s',b)-Q(s,a)]$. At a terminal transition the future contribution is zero.

Mixture responsibilities are $r_{ik}=\pi_k p(x_i\mid k)/\sum_j\pi_j p(x_i\mid j)$. Each point’s row sums to one when its total density is positive.

Attention returns $\operatorname{softmax}(QK^\top/\sqrt{d_k})V$. With m queries and k keys the weight matrix is m × k. Normalize over keys and give V one row per key.`,
    explanation: "Reconstruct each equation by stating its input, operation and output. For a probability identify the normalization axis. For a gradient identify the parameter shape. For a discounted update mark the terminal case. Check a limiting case from memory.",
    example: "A kernel comparing a vector with itself has zero squared distance, so an RBF similarity must equal one. A negative exponent with a positive distance makes it smaller.",
    hints: ["Group the seven formulas into optimization, similarity, sequential decisions and normalization.","Check every denominator, dimension and terminal convention."],
    mistake: "Recalling symbols without their domain makes formula substitution unreliable.",
    exit: "Which formula is most sensitive to the normalization axis?",
    criteria: ["Seven equations","Assumptions and dimensions"]
  },
  {
    id: "D27.2",
    difficulty: 'Introductory',
    step: "Validation before fallback",
    walkthrough: "A file with header index,ID,target fails an exact two-column contract. Rewrite without the index and reread it. If a new model then times out, restore the verified earlier file and recheck its row count and ordered IDs before submitting.",
    prerequisites: "D06.4 validation, D23.5 fallback",
    objective: "Order submission checks and choose a recovery action under a deadline.",
    title: "Rehearse submission recovery",
    label: "Priority",
    time: "25",
    prompt: "Submission checklist drill: from memory list 10 assertions/checks that catch bad ML output before a contest deadline. Then explain what to do if a final model fails with 10 minutes left.",
    solution: String.raw`Check the file itself. Confirm its required name, successful read-back, exact header and expected row count. These are the first four checks.

Check row identity. Verify unique IDs, the exact expected ID set and the original ordering. A correct set can still be in the wrong order.

Check the predictions. Require complete values, finite numbers where applicable and allowed labels or probability ranges. Together those are ten checks.

With ten minutes left, freeze experiments and restore the last verified baseline. Rerun the checks against the exact file you will submit, then leave time to confirm receipt.`,
    explanation: "Separate data checks, fitting checks and file checks. Each should reject a particular corruption. Set a fallback deadline and keep a known-good export available independently of the last training job.",
    example: "A CSV exported with an index may parse three columns where the evaluator accepts two. An exact header comparison catches it before submission.",
    hints: ["Cover the whole route from raw features through file reload.","Include what you can still do if no further training finishes."],
    mistake: "A file existing on disk does not prove it is parseable.",
    exit: "Which check would expose a reordered prediction array?",
    criteria: ["Ten distinct checks","Feasible rollback sequence"]
  },
  {
    id: "D27.3",
    difficulty: 'Intermediate',
    step: "Independent arithmetic check",
    walkthrough: "For (3x−2)²+x² the derivative is 6(3x−2)+2x. Setting it to zero gives .6. Expanding first gives 10x²−12x+4 and the same derivative. Comparing routes catches a dropped inner factor.",
    prerequisites: "D25.1 error ranking, D02.1 fallback gradient",
    objective: "Rebuild a missing derivation and flag the arithmetic step most likely to fail.",
    title: "Close a derivation gap",
    label: "Core",
    time: "35",
    prompt: "Redo one unsolved or previously missed hand-derivation question from your log under a hard time cap. Write a complete solution, then annotate each assumption and source of potential arithmetic error. If no such entry exists derive the minimizer of (2w−1)²+3w².",
    solution: String.raw`For the fallback derivation, expand $(2w-1)^2+3w^2=7w^2-4w+1$. The middle term comes from twice the product of 2w and −1.

Differentiate to obtain 14w − 4. The only stationary point is w = 4/14 = 2/7. The second derivative is 14 everywhere, so this is the unique global minimum over the reals.

Check independently by completing the square. The loss is $7(w-2/7)^2+3/7$, which cannot fall below 3/7. For a problem from your log, record the corresponding assumption, vulnerable arithmetic step and independent check.`,
    explanation: "Write the claim and assumptions before calculating. Identify the step that failed on the first attempt. Verify the new result through a different route, such as substitution, a limiting case or a dimensional argument.",
    example: "For a proposed minimizer of (2x−4)², substituting x=2 gives zero. Nonnegativity proves optimality independently of differentiation.",
    hints: ["Choose a previously missed step with a clear stopping condition.","Use an independent check rather than copying the original arithmetic."],
    mistake: "A correct special case alone cannot establish a general identity.",
    exit: "What uncertainty remains after the independent check?",
    criteria: ["Complete derivation and assumptions","Independent verification"]
  },
  {
    id: "D27.4",
    difficulty: 'Introductory',
    step: "Bounded review plan",
    walkthrough: "For a two-hour rehearsal reserve 10 minutes to read, 90 to solve and 20 to verify. Ask how partial work is marked before starting. Afterward log the first failed step, spend one short review on that skill, then stop. Check that all blocks fit the budget.",
    prerequisites: "D25.1 skill ranking",
    objective: "Choose one remaining weakness and fit its review into a bounded preparation plan.",
    title: "Plan a calm final review",
    label: "Extension",
    time: "20–65",
    prompt: "Create a one-page camp operating protocol: what to ask instructors, how to manage five-hour theoretical/practical exams, how to log mistakes after each session, and how to avoid exhausting yourself. Choose ONE remaining topic for a 20-minute review; don't begin new large material.",
    solution: String.raw`Before starting, ask which resources are permitted, how partial reasoning earns credit and what file or answer format is required.

One five-hour allocation is 15 minutes to scan, 240 to solve and 45 to verify. For theory, record the assumptions and strongest justified intermediate claim before leaving a hard problem. For a practical, use the first hour of solving to produce a valid baseline export.

During verification, check signs, dimensions and boundary cases for theory. For practical work, reload the exact file and verify IDs, labels and order. Preserve the working baseline.

Afterward, log the first incorrect step, its correction and one question for the instructor. Pick a single 20-minute review topic such as posterior normalization. Stop at the planned time and protect sleep.`,
    explanation: "A usable protocol specifies actions at decision points. Reserve verification time, protect a working artifact, and identify when to move on from a stalled proof. Convert unresolved confusion into a precise question for an instructor. Finish with one small review target.",
    example: "For a 120-minute exercise, reserving 15 minutes for checks leaves 105. After 45 minutes spent on one part, only 60 remain for other work before verification.",
    hints: ["Write separate checkpoints for paper and programming tasks.","Specify a fallback, a stopping rule and one bounded review topic."],
    mistake: "A plan that allocates every minute to solving leaves no time to verify.",
    exit: "What is your first action after a failed final run?",
    criteria: ["Instructor questions, five-hour plans and error logging","Rest and a single 20-minute review"]
  }
]
