# Timeline teaching inventory

Each row inherits its prerequisite, outcome, worked example, derivation, ungraded check and evidence from the section linked by its anchor. Block order determines the reading sequence. Only the practice column denotes an exercise connection. A blank leaves the concept with its embedded check and no claimed bank match. Reviewed rows are anchored to the tested section snapshots in timeline-evidence.json. See TIMELINE-REVIEW.md for the scope and limitations. Line numbers count Timeline paragraphs including blank lines.

The source is [inventory.json](src/curriculum/inventory.json). Run `node chapters.mjs --write` to regenerate. See [exercise coverage](COVERAGE.md) for individual priorities, difficulty and assessed outputs.

## D01 · Timeline 56–60

**Pass evidence**　Save one partial solution, mark its first unsupported step and describe a test for that step. Rank five diagnostic gaps by recoverable marks. If fewer emerged, test the remaining skills on fresh inputs. Revisit derivatives on D02 and queues on D08.

| Timeline paragraph | Where to verify instruction or practice |
|---|---|
| 56 | D01-1 |
| 57 | D01-1 |
| 58 | D01-2 |
| 59 | D01-2 |
| 60 | D01-1, D01-2 |

### D01-1 · Read a multipart paper

Practice sequence D01.1, D01.2, D01.P1, D01.P2, D01.P4 · Introductory · Requires Basic algebra

**Quick refresher**　A pencil costs 2 and delivery costs 3 per order. What does 2x + 3 mean for x = 4?

**Reasoning**　The variable x counts pencils. Replace it by 4 to get 2 × 4 + 3 = 11. Delivery applies once. Try zero pencils to see which term is fixed if an order is placed.

#### What does a complete answer look like?

Imagine a question asks for the smallest possible cost of a trip. You find a route that costs 12. You have shown that a trip costing 12 exists. Someone else might still find a route costing 10. What would settle the argument?

Suppose every route has to cross a bridge costing at least 5 and take a ferry costing at least 7. These are separate charges and all other costs are nonnegative. Every route must therefore cost at least 12. This is a lower bound, a number the cost cannot fall below. Together with your route it proves the minimum is exactly 12.

Read the parts of a paper as a chain of smaller requests. “Construct” asks for the route. “Show that no cheaper route exists” asks for the argument about all routes. If you get stuck constructing one, you can still explain the lower bound. Mark which facts you have proved and which you are assuming.

**Quick check**　Suppose the only route found had cost 14 instead of 12. Would the bridge and ferry argument settle the minimum?

**Reasoning**　It would put the minimum somewhere from 12 to 14. A cheaper route might still exist.

#### What would settle the claim?

Read the command verb before calculating. “Find” asks for a value or construction. “Show” also asks for a reason it must work. For a minimum, split the job in two. Rule out every smaller value, then build one feasible example at your bound. If those numbers disagree, you have located the exact gap in your argument.

The words “for every” and “there exists” set different burdens of proof. One example can prove existence. One counterexample can refute a universal statement. For a sharp lower bound, equality proves sharpness when it is attained. A sharp bound can also be approached without being reached. For positive x the greatest lower bound is zero, although zero is excluded.

During a diagnostic, sketch dependencies between parts. If you cannot finish a lemma needed later, state its precise conclusion as an assumption and continue. This makes the conditional reasoning visible and lets you distinguish one missing idea from several errors.

**Example**　For a real x, (x−3)²≥0 proves x²+9≥6x. Substitution at 3 proves equality is attainable. Testing 3 alone would miss the universal claim.

**Outcome and check**　Map which parts of a multipart problem depend on earlier results. Try two unseen R12 problems, or use the local diagnostic offline. Underline the first unsupported line in each attempt.

**Check your approach**　Check whether each assertion rests on a given fact, a proved step or a clearly marked assumption. A valid route establishes an upper bound on the minimum. A proof that every route costs at least that much completes the argument.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D01 | D01-1 | Paper triage | Required | D01.P1 | Reviewed |
| D01 | D01-1 | scientific justification | Required | D01.3 | Reviewed |
| D01 | D01-1 | partial credit | Required | D01.3, D01.P4 | Reviewed |
| D01 | D01-1 | diagnostic | Required | D01.P2 | Reviewed |
| D01 | D01-1 | Apply the section check | Required |  | Reviewed |

### D01-2 · Audit a practical result

Practice sequence D01.3, D01.P3, D01.P5 · Introductory · Requires Reading a table

**Quick refresher**　A table has columns ID and price. The rows are (17,4) and (23,4). Is this a duplicate?

**Reasoning**　The two prices match but the identifiers differ. A row describes one observation. A column records the same kind of information about each observation. Choose the column that identifies a row before deciding what counts as repeated.

#### How could a good prediction end up on the wrong row?

A teacher hands back two quizzes with scores of 80 and 95. Both scores are correct, but the names are missing. Even a perfect calculation is useless until someone can connect each score to the right student. A prediction file has the same problem.

A dataset is a table of examples. Each row usually describes one example, and each column records something about it. An identifier, or ID, tells you which example the row belongs to. The target is the answer you want to predict. A model is a rule that uses information available about a row to estimate that answer.

Start a practice run with just two rows whose correct answers you can track by hand. Keep the original file untouched. Save the instructions and the output separately, then reopen the output as a fresh table. Follow one ID from the input all the way through. Write down the first place where its value or position differs from what you expected.

**Quick check**　Both files contain two rows. What could still be wrong?

**Reasoning**　One ID could appear twice while another is missing. Check for duplicates before comparing the set and order of IDs.

#### Trace a prediction back to its input

Give every row an identity before you transform it. Keep raw inputs unchanged, put the working notebook in its own project and save each mock and submission separately. Try tracing one exported row backwards through the prediction, processed features and original observation. A mismatch anywhere on that path can invalidate a plausible score.

A notebook remembers earlier commands. If cell 2 cleans a table loaded in cell 4, running the cells out of order can make a broken program look complete. Restart with an empty session and run from the top. The first undefined name identifies a dependency. Move the load above the operation that needs it, restart and check the output again.

Use an experiment log to answer “What changed?” Record the hypothesis, code and data versions, random seed, split, metric, result and export location. A rise from 0.68 to 0.82 after changing both the model and split leaves two possible explanations. Test the new model on the old split before crediting it with the gain.

Use the error log for a different question. “What should I do differently next time?” Record the problem, first wrong step, marks lost, correction and a fresh test of the same idea. Group repeats by cause to decide what to repair first.

**Example**　Expected IDs [7,9] and output [9,7] pass a length check but fail order. Knowing the contract and sorting incorrectly is execution error. Assuming order never matters is a conceptual gap.

**Outcome and check**　Choose one missed part and plan a retest that would expose its cause. Organize the files so you can reproduce that attempt and rank your recurring errors by recoverable marks.

**Check your approach**　A useful repair predicts a failure. If you suspect the export relies on row order, deliberately swap two rows. An order check should catch it even though the row count stays the same.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D01 | D01-2 | Practical workflow | Required |  | Reviewed |
| D01 | D01-2 | execution audit | Required | D01.3, D01.P5 | Reviewed |
| D01 | D01-2 | folder setup | Required | D01.P3 | Reviewed |
| D01 | D01-2 | weakness ranking | Required | D01.3 | Reviewed |
| D01 | D01-2 | Error and experiment logs | Required | D01.P3 | Reviewed |
| D01 | D01-2 | Apply the section check | Required |  | Reviewed |
| D01 | D01-2 | Meet the day pass condition | Required |  | Reviewed |

## D02 · Timeline 63–66

**Pass evidence**　Derive the weight and bias slopes for both a linear prediction with squared loss and a logistic prediction with cross-entropy. Perturb one weight in both directions to check the sign and scale of your derivative.

| Timeline paragraph | Where to verify instruction or practice |
|---|---|
| 63 | D02-1, D02-2 |
| 64 | D02-1, D02-2 |
| 65 | D02-1, D02-2 |
| 66 | D02-1, D02-2 |

### D02-1 · Follow a residual

Practice sequence D02.1, D02.2, D02.P3, D02.P7 · Intermediate · Requires Dot products

**Quick refresher**　A quote uses 2 per kilometre and a fixed fee of 5. How does the dot product (3,1) · (2,5) encode a three-kilometre trip?

**Reasoning**　Pair matching entries, multiply, then add. The result is 3 × 2 + 1 × 5 = 11. The constant input 1 makes the fixed fee count once. The same operation works with hundreds of features.

#### How does changing one weight change a mistake?

Suppose a delivery service charges a fixed fee plus a price per kilometre. Let x be the distance, w the price per kilometre and b the fixed fee. Our prediction is wx + b. The numbers w and b are parameters, the parts of the rule we can adjust as we learn from past deliveries.

For a trip of 3 km, try w = 2 and b = 1. We predict 7. If the actual charge was 9, the prediction minus the actual charge is −2. This signed difference is the residual. Squaring it gives a loss of 4. Squaring keeps an overestimate on one trip from cancelling an underestimate on another. Averaging these squares gives mean squared error, or MSE.

Raise w by 0.1 and leave b alone. The prediction rises by 0.3, the residual becomes −1.7 and the loss falls to 2.89. Distance magnifies the effect of the price change. The chain rule tracks these two links separately, from price to prediction and from prediction to loss.

**Quick check**　What happens if we raise b by 0.1 instead?

**Reasoning**　Every trip costs 0.1 more, regardless of distance. For this trip the new residual is −1.9 and the loss is 3.61.

#### Follow a small change through the loss

A partial derivative asks how fast one quantity changes as you vary one parameter and leave the others fixed. For the delivery example let $r=wx+b-y$ be the residual. At x = 3, adding h to w adds 3h to r. The squared error changes by $(r+3h)^2-r^2=6rh+9h^2$. Divide by h and let h approach zero. The slope is 6r.

Follow the two links separately. Squaring has slope 2r. Changing w changes the residual at rate x, so the weight slope is 2rx. Changing b changes it at rate one, so the bias slope is 2r. At x = 3 and r = −2 these are −12 and −4 respectively. That explains why increasing the two prices by the same amount had different effects.

A gradient collects one slope for each parameter. To combine trips, first look at two distances, 1 and 3, with residuals 2 and −1. Multiply each distance by its residual and add to get 2−3 = −1. For mean squared error we also multiply by 2 for the square and divide by 2 for the two trips. The price slope is −1. The longer trip outweighs the larger error.

For n rows and d features, put one trip per row of X. Each feature column plays the role of the two distances. Transposing X turns the columns into rows ready to take dot products with the residual vector r. The mean squared error (MSE) gradient for the weights is $2X^\top r/n$. If the loss is half the mean square, drop the factor two.

Now change the question. Will the delivery be late? Let y be 1 for late and 0 for on time. A score z can be any real number. The sigmoid $p=1/(1+e^{-z})$ converts it to a probability between zero and one. At z = 0 both outcomes are equally likely. Raising z makes the denominator smaller and p larger.

Cross-entropy charges the negative natural logarithm of the probability assigned to the observed outcome. The natural log asks which power of e gives that probability. If y = 1, moving p from 1/2 to 1/4 raises the charge from ln 2 to ln 4. If y = 0, use the probability 1−p instead.

Follow just one path first. The slope of ln u is 1/u. For y = 1 the loss is $-\ln p$ with slope −1/p. How fast does p move? Write $u=1+e^{-z}$. Its slope is $-e^{-z}$ and the slope of 1/u with respect to u is $-1/u^2$. Multiplying gives $e^{-z}/u^2=p(1-p)$ because $1-p=e^{-z}/u$.

Multiply the two links. For a late delivery the score slope is $(-1/p)p(1-p)=p-1$. For an on-time delivery the loss is $-\ln(1-p)$ with slope $1/(1-p)$, so the score slope is p. Both cases give p−y. A final link takes us from z back to w. Since z = wx + b, multiply by x.

**Example**　At x = 3, y = 1 and w = b = 0 the linear residual is −1. The squared-error slope is 2 × (−1) × 3 = −6. For classification, p = 0.5, so the slope is (0.5−1) × 3 = −1.5. Both slopes tell us to increase the weight to lower the loss locally.

**Outcome and check**　Keep y = 1 and w = b = 0. Change x to 2. Find both weight slopes and both bias slopes. Which of the four change if the distance doubles again?

**Check your approach**　At x = 2, w = b = 0 and y = 1, the linear prediction is 0. Its squared-error gradient is −4 for w and −2 for b. The logistic probability is 0.5, so the corresponding gradients are −1 and −0.5. Increasing b by h shifts every score by exactly h. Doubling x doubles the two weight slopes here. The bias slopes stay fixed because w = 0 keeps the score unchanged.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D02 | D02-1 | Partial derivatives | Required | D02.1 | Reviewed |
| D02 | D02-1 | chain rule | Required | D02.1, D02.P7 | Reviewed |
| D02 | D02-1 | MSE | Required | D02.1 | Reviewed |
| D02 | D02-1 | matrix dimensions | Required | D02.1 | Reviewed |
| D02 | D02-1 | logistic cross-entropy | Required | D02.2, D02.P3 | Reviewed |
| D02 | D02-1 | Apply the section check | Required |  | Reviewed |

### D02-2 · Choose a descent step

Practice sequence D02.3, D02.P1, D02.P2, D02.P4, D02.P5, D02.P6, D02.P8 · Intermediate · Requires Residual gradients

**Quick refresher**　For loss r² the slope with respect to r is 2r. At r = −3 should r rise or fall?

**Reasoning**　The slope is −6, so a small increase reduces loss. Moving to −2.9 takes the loss from 9 to 8.41. The slope tells you the direction near −3, while the size of the move still matters.

#### How far should an adjustment take us?

Picture a graph with one adjustable weight along the bottom and the penalty for mistakes up the side. Training means looking for a low point on this graph. At your current position the slope tells you which way the curve rises and how steeply. A negative slope means that moving a little to the right reduces the penalty.

Consider the bowl $L(w)=(w-2)^2$. At w = 1, moving a tenth to the left gives a loss of 1.21. Moving a tenth to the right gives 0.81. Across a distance of 0.2 the loss changed by −0.4. Dividing gives a slope estimate of −2. Using values on both sides like this is called a centered difference.

Gradient descent subtracts the slope multiplied by a positive number called the learning rate. Subtracting a negative number moves us right. At a rate of 0.25 the first move is 0.5. At the new position, measure the slope again. The curve is flatter now, so keeping the same learning rate produces a smaller move.

**Quick check**　Where does the second step land?

**Reasoning**　At 1.5 the slope is −1. Subtracting 0.25 times −1 takes us to 1.75, halfway across the remaining gap.

#### Separate the landscape from the step size

The gradient points toward steepest local increase in ordinary Euclidean distance when it is nonzero. Gradient descent steps in the opposite direction. On the bowl $L(w)=(w-2)^2$, the slope is twice the displacement from 2. Subtracting a quarter of that slope halves the distance at each step. From 1 you land at 1.5 and then 1.75. A step size of 0.001 moves just 0.002 on the first step. A descent direction alone tells you little about how quickly you will arrive.

With a whole dataset, full gradient descent computes the mean slope across all rows. Stochastic gradient descent (SGD) estimates it from a randomly chosen row or minibatch. A uniformly sampled batch gives the right average direction in expectation. A particular batch can still push the full loss uphill. Compare the trend over multiple updates.

Connect two points on a loss graph with a straight segment. If the graph never rises above the segment for any pair, the loss is convex. A local minimum must then be global. Otherwise even a short move from that minimum toward a lower point would reduce the loss.

A residual that is linear in the parameters plus a constant is called affine. Its square is convex, and averaging convex losses preserves convexity. Squaring an arbitrary convex function can fail. For $(w^2-1)^2$ the loss at −1 and 1 is zero, but at their midpoint it rises to one.

Regularization changes the landscape. Add an L2 penalty $2w^2$ to $(w-3)^2$. The derivative becomes 6w−6, so the optimum moves from 3 to 1. An L1 penalty $2|w|$ instead adds 2 to the slope on the right of zero and subtracts 2 on the left. The new optimum is 2. With data loss $(w-0.5)^2$, the total slopes just left and right of zero are −3 and 1. Both sides rise away from zero, so this weight vanishes exactly.

To check a derivative numerically, evaluate the loss a distance h to either side and divide the difference by 2h. The interval spans both offsets. This centred difference helps catch a missing factor or a reversed sign before training.

**Example**　For L=(w−2)² at w=1 the centered slope is (0.81−1.21)/0.2=−2. Step size .5 lands at 2. Size 1.5 overshoots to 4 and raises loss.

**Outcome and check**　Sketch the second coordinate by adding b². Draw level sets and verify one slope without notes.

**Check your approach**　For the loss $(w-2)^2+b^2$, a contour at height c is a circle of radius $\sqrt c$ about (2,0) when c is positive. At (1,1) the gradient is (−2,2). A step of size 0.5 reaches the centre. Check the b slope using b = 0.9 and 1.1.

Python demonstration in [demos.json](src/curriculum/demos.json) under `D02-2`.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D02 | D02-2 | Loss surface | Required | D02.P6 | Reviewed |
| D02 | D02-2 | finite differences | Required | D02.P4 | Reviewed |
| D02 | D02-2 | gradient descent | Required |  | Reviewed |
| D02 | D02-2 | SGD | Required | D02.P5 | Reviewed |
| D02 | D02-2 | convexity | Required | D02.3 | Reviewed |
| D02 | D02-2 | L1 | Required |  | Reviewed |
| D02 | D02-2 | L2 | Required | D02.3, D02.P8 | Reviewed |
| D02 | D02-2 | Two-step descent | Required | D02.P6 | Reviewed |
| D02 | D02-2 | Apply the section check | Required |  | Reviewed |
| D02 | D02-2 | Meet the day pass condition | Required |  | Reviewed |

## D03 · Timeline 69–72

**Pass evidence**　Calculate a signed distance, a slack value, a kernel entry and a prediction from support vectors. Justify the kernel and defend one choice of C and gamma with validation results.

| Timeline paragraph | Where to verify instruction or practice |
|---|---|
| 69 | D03-1, D03-2, D03-3 |
| 70 | D03-1, D03-2, D03-3 |
| 71 | D03-1, D03-2, D03-3 |
| 72 | D03-1, D03-2, D03-3 |

### D03-1 · Separate two classes

Practice sequence D03.P3 · Intermediate · Requires Dot product and Euclidean length

**Quick refresher**　A vector points 3 units right and 4 up. How far does it reach, and how do you take a single step in its direction?

**Reasoning**　Pythagoras gives length √(9+16) = 5. Divide each coordinate by 5. The vector (3/5,4/5) has length one. Its dot product with the original is 5. This is how a change in score can be translated into distance.

#### Why leave space between two classes?

Imagine sorting fruit using weight and sweetness. Each fruit becomes a point on a sheet of paper, with one measurement on each axis. A straight line can serve as a decision boundary. On one side we predict one kind of fruit, and on the other side we predict the other kind.

Suppose many lines separate every training point correctly. A line passing very close to a fruit could change its prediction after a tiny measurement error. A support vector machine looks for a wide clear strip between the two classes. The closest points constrain how far the edges of that strip can move. These points help determine the boundary.

To describe the line with numbers, multiply each measurement by its weight, add the results and include a constant offset. Call the result a score. Zero marks the boundary. Positive and negative scores tell us the side. For a meaningful distance, divide the magnitude of the score by the length of the weight vector.

**Quick check**　What if every weight and the offset are doubled?

**Reasoning**　Every score doubles, but the zero line stays put. The weight vector also doubles in length, so the geometric distances stay the same.

#### Turn a geometric gap into an optimization problem

A support vector machine (SVM) assigns a score by taking a dot product with a weight vector w and adding an offset b. Moving along the boundary leaves that score unchanged. The movement therefore has zero dot product with w. This is why w points perpendicular to the boundary $w\cdot x+b=0$. When w is nonzero, moving t units along its unit direction changes the score by $t\|w\|$. The two parallel planes with scores −1 and +1 are therefore $2/\|w\|$ apart.

Code the labels as −1 and +1. Multiplying each score by its label makes correct predictions positive on both sides. On separable data, require every signed score to be at least one. These are the hard-margin constraints. Minimizing $\|w\|^2/2$ now gives the widest allowed gap. The closest points can pin the boundary in place.

If two identical inputs have opposite labels the hard constraints cannot both hold. Give each row an allowance, called slack, equal to its shortfall below one or zero if there is no shortfall. Add $C\sum_i\xi_i$ to the objective. Larger C makes shortfalls more costly. A positive point can have a positive score below one and still use some slack.

Each constraint has a nonnegative multiplier measuring its influence at the optimum. A point safely beyond its margin has multiplier zero. Points with nonzero multipliers are support vectors. In a soft-margin model they can include misclassified points.

**Example**　For w = (2,0) and b = −2, the hyperplane is the line x₁ = 1. A positive example at x₁ = 1.25 scores 0.5. It is 0.25 units from the boundary and needs slack 1−0.5 = 0.5.

**Outcome and check**　Draw both rails. Move the positive to .75 and distinguish a margin violation from a classification error.

**Check your approach**　The margin lines lie at x₁ = 0.5 and 1.5. At x₁ = 0.75 the positive point scores −0.5 and needs slack 1.5. It now lies on the wrong side of the decision boundary, whereas at 1.25 it was correct with insufficient margin.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D03 | D03-1 | Hyperplane | Required | D03.2 | Reviewed |
| D03 | D03-1 | hard margin | Required | D03.P3 | Reviewed |
| D03 | D03-1 | soft margin | Required | D03.P3 | Reviewed |
| D03 | D03-1 | C | Required | D03.3, D03.P3 | Reviewed |
| D03 | D03-1 | support vectors | Required | D03.2 | Reviewed |
| D03 | D03-1 | Apply the section check | Required |  | Reviewed |

### D03-2 · Prove a kernel works

Practice sequence D03.1, D03.2, D03.P4, D03.P5, D03.P6 · Advanced · Requires Constrained minimization and squares

**Quick refresher**　Can a square be minimized at a point other than zero?

**Reasoning**　For t² the unconstrained answer is zero. Restrict t to values at least 3 and the smallest permitted square is 9. For (t−4)² on the same interval the answer is zero again. A constraint matters only when it rules out an otherwise useful choice.

#### How can a straight boundary separate a curved pattern?

Place three observations on a number line. The points −2 and 2 belong to one class, and 0 belongs to another. A single cut cannot put both ends on one side while leaving the middle on the other. The useful information here is how far a point is from zero.

Give each observation an extra measurement, its square. The points now have coordinates (−2, 4), (0, 0) and (2, 4). A horizontal line at height 2 separates the classes. This recipe for turning an input into a new list of measurements is a feature map.

A dot product pairs up two lists, multiplies matching entries and adds the products. For (1, 2) and (3, 4) it gives 3 + 8 = 11. Some learning methods only need these pairwise comparisons. A kernel calculates the dot product of mapped inputs directly. To justify a proposed kernel, one option is to exhibit a map whose dot product gives exactly the proposed formula.

**Quick check**　For the feature map (1, √2x, x²), why is there a factor of √2 in the middle?

**Reasoning**　The two middle entries multiply to give 2xz, the cross term in the expansion of $(1+xz)^2$.

#### Why training can use only pairwise comparisons

The extra coordinate lets a straight boundary in feature space make a nonlinear decision about x. Write φ(x) for the new vector. A kernel $K(x,z)=\phi(x)\cdot\phi(z)$ computes the dot product in that new space.

For $(1+xz)^2$, expand to $1+2xz+x^2z^2$. The three terms come from matching coordinates of $(1,\sqrt{2}x,x^2)$. More generally, a nonnegative offset and positive integer degree make the polynomial kernel a sum of feature products with nonnegative weights.

Collect the pairwise values into a Gram matrix. Swapping two arguments leaves a dot product unchanged, so the table must be symmetric. More strongly, for any real coefficients c, the quadratic form $c^\top Kc$ is the squared length of $\sum_i c_i\phi(x_i)$. This property is called positive semidefiniteness (PSD).

To see the equality, expand the squared length as a dot product of the weighted sum with itself. Pair i with j to get one term $c_i c_j K_{ij}$. A single negative result rules out the proposed kernel.

Why switch from weights to constraints? First minimize t²/2 subject to t ≥ 2. The unconstrained minimum at zero is forbidden. On the allowed side the smallest cost is 2, attained at t = 2. We can use this known answer to test a new method.

Subtract a nonnegative multiple of the surplus t−2 from the cost. For any allowed t this can only lower the cost. With multiplier 1 the new expression is (t−1)²/2 + 1.5. Even allowing every real t, it never falls below 1.5. That gives a valid lower bound on the original cost.

With multiplier 2 it becomes (t−2)²/2 + 2. This bound reaches 2, exactly the feasible cost. The goal is to choose multipliers that make the lower bound as high as possible.

In the classifier each training row has its own constraint. Write the margin surplus of row i as $s_i=y_i(w\cdot\phi_i+b)-1$. Subtract $\sum_i\alpha_i s_i$ from the hard-margin objective, with every multiplier nonnegative. For feasible weights every surplus is nonnegative, so this expression gives a lower bound after minimizing over w and b. We want the strongest such bound.

Stationarity means setting the derivatives with respect to w and b to zero. The weight derivative gives $w=\sum_i\alpha_i y_i\phi_i$. If the coefficient of b were nonzero, sending b far enough in one direction would drive the expression down without limit. A finite bound therefore requires $\sum_i\alpha_i y_i=0$.

To see the cancellation, collect the terms involving w. They are half its squared length minus its dot product with the weighted sum. That sum now equals w itself. Substitution leaves $\sum_i\alpha_i-\|w\|^2/2$. Expand the squared length using the Gram matrix. The resulting dual objective is $\sum_i\alpha_i-\frac12\sum_{i,j}\alpha_i\alpha_j y_i y_j K_{ij}$.

For the soft margin, each slack variable enters with coefficient $C-\alpha_i$. The surplus constraint has already been absorbed into the expression, but slack must still be nonnegative. A negative coefficient would allow arbitrarily large slack to drive the expression down without limit, so require $\alpha_i\le C$.

After training, substitute w into the prediction rule. The score is $\sum_i\alpha_i y_i K(x_i,x)+b$. Its sign predicts the class. Its magnitude is not a calibrated probability.

**Example**　For (1+xz)² use φ(x)=(1,√2x,x²). Swapping arguments preserves the dot product. For any finite sample cᵀKc=‖Σcᵢφᵢ‖²≥0. Symmetry alone fails for [[1,2],[2,1]] because c=(1,−1) gives −2.

**Outcome and check**　On paper, use K(x,z) = (1+xz)² for the numbers −1, 0 and 1. Build the first row and predict the other two. Then open D03.1 for a different task. Its three vectors are (1,0), (0,1) and (1,1). What replaces xz?

**Check your approach**　Pair −1 with each number to get products 1, 0, −1. Add one before squaring. The rows are [4,1,0], [1,1,1] and [0,1,4]. In D03.1 replace the scalar product xz by the dot product of the two vectors. For instance, the last vector has squared length 2, so its diagonal entry is (1+2)² = 9. A symmetric answer still needs a proof that its quadratic form cannot be negative.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D03 | D03-2 | Dual | Required | D03.P4 | Reviewed |
| D03 | D03-2 | decision score | Required | D03.2 | Reviewed |
| D03 | D03-2 | feature map | Required | D03.1, D03.P6 | Reviewed |
| D03 | D03-2 | polynomial kernel | Required | D03.1 | Reviewed |
| D03 | D03-2 | Gram matrix | Required | D03.1, D03.P6 | Reviewed |
| D03 | D03-2 | symmetry | Required | D03.1 | Reviewed |
| D03 | D03-2 | PSD | Required | D03.1 | Reviewed |
| D03 | D03-2 | counterexample | Required |  | Reviewed |
| D03 | D03-2 | Nonlinear separation | Required | D03.P5 | Reviewed |
| D03 | D03-2 | Apply the section check | Required |  | Reviewed |

### D03-3 · Compare nine classifiers

Practice sequence D03.3, D03.P1, D03.P2, D03.P7 · Intermediate · Requires Squared distance

**Quick refresher**　How far apart are (1,2) and (4,6)? Which number would you use for squared distance?

**Reasoning**　Subtract coordinate by coordinate to get 3 and 4. The sum of squares is 9 + 16 = 25. The distance is 5. If a formula already asks for squared distance, use 25 directly.

#### How local should an example’s influence be?

Suppose you want to estimate the temperature at a park using nearby weather stations. A station across the road should probably count more than one far away. The choice that matters is how rapidly influence fades with distance.

A radial basis function, or RBF, gives a similarity of 1 at zero distance. As distance grows, similarity falls toward zero. The parameter gamma controls how quickly. With a large gamma even a small move can leave the neighbourhood of a training point. This lets a classifier draw tiny regions around individual examples, including examples that were labelled incorrectly.

There is a second choice. The parameter C controls the cost of violating the margin. Try three choices for gamma and three for C. Pair every gamma with every C to make nine combinations. Give each combination the same training and validation examples, so an easier split cannot make one setting look better.

**Quick check**　Why rescale measurements before computing distance?

**Reasoning**　A distance of one kilometre becomes 1,000 in metres. Without rescaling, the choice of unit alone could make that feature dominate the comparison.

#### Read a grid one comparison at a time

The radial basis function (RBF) kernel assigns similarity $K(x,z)=\exp(-\gamma\|x-z\|^2)$. Equal points have similarity one. At distance $1/\sqrt{\gamma}$ the exponent reaches −1 and the similarity is about 0.37. Increasing gamma makes the same influence fade over a shorter distance.

The classifier sums positive and negative contributions from support vectors. Several nearby positives can create a small positive region even when negative examples surround them. Before interpreting that shape, check the units. A feature measured in thousands can dominate a feature measured in tenths. Learn the scaling from the training rows of each fold.

Make one row per C and one column per gamma. Along a row, vary the neighbourhood size at a fixed price for a margin violation. Down a column, vary the price alone. Use identical validation folds, the rows set aside for scoring, and record training scores too. If training improves while validation worsens, check whether the boundary is wrapping around individual points.

**Example**　For γ = 0.25 and distance 2, the exponent is −0.25 × 2² = −1. Read across that row below. Raising γ to 1 cuts the similarity to about one twentieth of its previous value. Now compare the two columns at distance zero.

**Outcome and check**　Use the D03.3 grid of three C values and three gamma values. Record training and validation accuracy for each pair on the same split. Pick a setting and explain how the gap between its two scores influenced your choice.

**Check your approach**　For example, training and validation scores of 100% and 81% leave a gap of 19 percentage points. A second setting at 92% and 87% validates better and has a smaller gap. Prefer the second on this split. Check stability on matched folds before treating a small gain as reliable. Leave the test set untouched.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D03 | D03-3 | RBF | Required | D03.3, D03.P7 | Reviewed |
| D03 | D03-3 | gamma | Required | D03.3, D03.P7 | Reviewed |
| D03 | D03-3 | validation grid | Required | D03.3 | Reviewed |
| D03 | D03-3 | Apply the section check | Required |  | Reviewed |
| D03 | D03-3 | Meet the day pass condition | Required |  | Reviewed |

## D04 · Timeline 75–77

**Pass evidence**　Normalize the class probabilities after one observation and again after two. Explain why a duplicate signal gives no extra evidence. Use the switch example to show how observing a common effect can make independent causes dependent.

| Timeline paragraph | Where to verify instruction or practice |
|---|---|
| 75 | D04-1, D04-2 |
| 76 | D04-1, D04-2 |
| 77 | D04-1, D04-2 |

### D04-1 · Restrict a joint table

Practice sequence D04.1, D04.P3, D04.P4, D04.P6 · Introductory · Requires Fractions

**Quick refresher**　A club has 12 members, 5 of whom play piano. Two pianists also sing. What fraction of the pianists sing?

**Reasoning**　Restrict attention to the five pianists first. Two qualify, so the answer is 2/5. The answer to “what fraction of the club do both?” would be 2/12. The words after “of” select a different denominator.

#### Which cases belong in the denominator?

Picture 40 cards. Each has a letter, A or B, and a second mark, signal or quiet. A joint table is a way of sorting these cards into four piles. The cell for A and signal counts only cards carrying both marks.

Suppose six cards are A with a signal and four are A and quiet. If you draw from the whole deck, ten of forty cards are A. Adding across the two piles removes the distinction between signal and quiet. This is called marginalizing over the mark.

Now someone tells you the drawn card has a signal. Set every quiet card aside. If nine B cards also have a signal, there are fifteen possible cards left. Six of those fifteen are A. The information changed the group you are drawing from, even though the original table stayed the same.

**Quick check**　Is the chance of a signal given A also six out of fifteen?

**Reasoning**　Given A, you keep the ten A cards. Six have a signal, so the answer is six out of ten. The same six cards appear in both calculations.

#### Use the same table for three different questions

A joint table records intersections. The A-and-signal cell contains six of the forty cards. Summing across both signal outcomes gives ten A cards. Removing a variable by summing over its possible values is called marginalization. Conditioning goes the other way. Keep only the fifteen signal cards. Fifteen is now the denominator for both classes.

Both conditional probabilities use the same intersection. Writing that intersection in two ways gives $P(A)P(S\mid A)=P(S)P(A\mid S)$. Divide by the positive signal probability to obtain Bayes’ rule. You can now reconstruct the formula whenever the direction of the vertical bar is confusing.

Expectation is a probability-weighted average. If X is 0 with probability 0.75 and 2 otherwise, its mean is 0.5. Its mean square is 1. Variance measures the mean squared distance from the mean. Expanding the square gives $E[X^2]-E[X]^2$, here 0.75. An indicator takes only 0 and 1, so squaring leaves it unchanged and its variance is p−p².

**Example**　Among 40 cases A has 6 signals and 4 quiet, B has 9 signals and 21 quiet. P(A)=.25 but P(A given signal)=6/15=.4.

**Outcome and check**　Recompute for quiet and average the two posteriors with their event frequencies.

**Check your approach**　Four of the 25 quiet cards are A. The total chance of A is (15/40)(6/15) + (25/40)(4/25) = 10/40. The signal and quiet cases partition the whole deck.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D04 | D04-1 | Joint table | Required | D04.3 | Reviewed |
| D04 | D04-1 | marginalization | Required | D04.P4 | Reviewed |
| D04 | D04-1 | conditioning | Required | D04.1, D04.P6 | Reviewed |
| D04 | D04-1 | Bayes | Required | D04.1 | Reviewed |
| D04 | D04-1 | expectation | Required | D04.P3 | Reviewed |
| D04 | D04-1 | variance | Required | D04.P3 | Reviewed |
| D04 | D04-1 | Apply the section check | Required |  | Reviewed |

### D04-2 · Update with a second feature

Practice sequence D04.2, D04.3, D04.P1, D04.P2, D04.P5, D04.P7 · Intermediate · Requires Joint probabilities

**Quick refresher**　Three in five parcels are local. Half of local parcels arrive early. What share are both local and early?

**Reasoning**　Imagine ten parcels. Six are local and three of those six are early. The joint share is (3/5) × (1/2) = 3/10. Using the rate within the local group makes this valid without any independence assumption.

#### How should a second clue change our belief?

Imagine two boxes of coloured tiles. You choose a box at random, then draw a tile, replace it, mix and draw again. You can see the colours, but the identity of the box is hidden. Each colour gives you evidence about which box was chosen.

Box A produces red with probability 0.8 and box B with probability 0.2. Start with equal chances for the boxes. After one red, the weights are 0.5 × 0.8 = 0.4 and 0.5 × 0.2 = 0.1. Divide each by their sum to get probabilities 0.8 and 0.2. These updated beliefs become the starting point for the next draw.

Given the box, replacing and mixing makes the draws independent. Without knowing the box, the first red makes a second red more plausible. This distinction matters when a classifier multiplies evidence from several features. Two measurements of the very same event could make the prediction much too confident.

**Quick check**　What if the second tile is blue and red and blue are the only colours?

**Reasoning**　The weights become 0.8 × 0.2 and 0.2 × 0.8. They are equal, so the two boxes are equally likely again.

#### Which probabilities may you multiply?

Return to the 40 cards. Suppose we now observe a second binary feature T. Among the 15 signal cards the odds of A to B are 6 to 9. The next question is how often T appears in each class among those signal cards.

Categorical Naive Bayes assumes the two features are independent once the class is known. That assumption lets us use the class-wide T rates. If they are 0.75 and 0.25, the two weights become 6 × 0.75 and 9 × 0.25. Their ratio is 2 to 1. Dividing by their sum gives a probability of 2/3 for A.

Where did those rates come from? A category absent in a small sample would make an entire product zero. Laplace smoothing adds one count for every possible category. For two outcomes, add one to the observed hits and two to the total. For k categories the denominator increases by k.

In the fork S ← H → T, the hidden class H is shared by both features. Sum the weighted contributions over classes to remove H. Here the model predicts $P(S,T)=(4.5+2.25)/40$. Pooling can make the features dependent even if they were independent within each class. In a collider A → C ← B the arrows meet instead. Learning that a lamp C is on can make knowing one switch informative about the other.

**Example**　For a binary feature T, suppose 8 of 10 A cards and 7 of 30 B cards show it. Add one to each of the two outcomes, present and absent. The smoothed probabilities of T are 9/12 for A and 8/32 for B. Their ratio is 3. Assuming the features are independent given the class, multiply the signal odds 6/9 by 3 to get 2. Odds of 2 to 1 mean A now has probability 2/3.

**Outcome and check**　Remove the T evidence and explain the difference. Draw a fork and a collider. For each, decide what observing the middle node changes.

**Check your approach**　Without T, the class probability is again 6/15. In the fork, observing the common cause closes that path. In the lamp example, observing the common effect opens it. Check the arrowheads before deciding which rule applies.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D04 | D04-2 | Conditional independence | Required | D04.1 | Reviewed |
| D04 | D04-2 | collider | Required | D04.3 | Reviewed |
| D04 | D04-2 | hidden variable | Required |  | Reviewed |
| D04 | D04-2 | categorical Naive Bayes | Required | D04.2, D04.P7 | Reviewed |
| D04 | D04-2 | Laplace smoothing | Required | D04.2 | Reviewed |
| D04 | D04-2 | Hidden class elimination | Required | D04.P5 | Reviewed |
| D04 | D04-2 | Apply the section check | Required |  | Reviewed |
| D04 | D04-2 | Meet the day pass condition | Required |  | Reviewed |

## D05 · Timeline 80–88

**Pass evidence**　Rebuild the training loop in a fresh notebook. Train, select a checkpoint using validation loss and reload it. Compare all ten scores on one unchanged image before checking its predicted label.

| Timeline paragraph | Where to verify instruction or practice |
|---|---|
| 80 | D05-1 |
| 81 | D05-2 |
| 82 | D05-3 |
| 83 | D05-3 |
| 84 | D05-3 |
| 85 | D05-1, D05-2, D05-3 |
| 86 | D05-3 |
| 87 | D05-3 |
| 88 | D05-3 |

### D05-1 · Trace a batch

Practice sequence D05.1, D05.P1, D05.P5 · Introductory · Requires Chain rule

**Quick refresher**　If z = 4w and L = z², what does a small increase in w do at w = 1?

**Reasoning**　At z = 4 the slope of the square is 8. A change in w is multiplied by 4 on the way to z. Multiply the two slopes to get 32. A computation graph stores those links so a program can follow them backwards.

#### How do you read a tensor’s shape?

Start with a small black-and-white picture. Each pixel has a brightness, so you could write the picture as a table of numbers. Stacking several pictures adds another direction in which you can count. A tensor is an array of numbers organized along axes like these.

In the image convention used here, a shape of [8, 1, 28, 28] means eight images, one colour channel per image, 28 rows and 28 columns. Pick one image, then its only channel, then a row and a column. You have arrived at a single brightness value.

A batch is the group of examples the model processes together. Many operations apply the same rule to every example. Adding one number to all pixels is possible because the library treats that number as if it were repeated where needed. This automatic matching of shapes is called broadcasting.

**Quick check**　What changes if the images have red, green and blue channels?

**Reasoning**　The shape becomes [8, 3, 28, 28]. The second axis grows while the number of examples stays eight.

#### Treat each axis as part of the data

A tensor is a rectangular array with any number of axes. Give each axis a name before applying an operation. For a FashionMNIST batch, [B,1,28,28] means examples, grayscale channels, height and width. Flattening from axis 1 joins only the last three axes. Each image now occupies one row of 784 features.

Try two tiny images of shape [1,2,2]. Stacking gives [2,1,2,2], flattening gives [2,4], and three output units produce [2,3]. A bias of shape [3] is added to both rows by broadcasting. PyTorch lines up axes from the right and lets a length-one axis expand. Check those alignments before subtracting a target vector.

Follow one scalar through the tensor. A computation graph records which operations connect a parameter to the loss. Autograd follows the links backwards. For a shared bias, each row sends a contribution to the same parameter. The contributions add. If you already took the mean loss, the factor of 1/B has already entered each contribution.

**Example**　For z = wx+b and L = z², take x = 3, w = 2 and b = −1. The forward pass gives z = 5. From D02, squaring gives the slope 2z = 10. A change to w is magnified by x, giving 10 × 3 = 30. A change to b passes straight through, giving 10. These are the two numbers you should find in the gradient fields after backward.

**Outcome and check**　Predict the shape for B=1 and B=17. Find the bug if flattening yields one vector of length 13328.

**Check your approach**　Expect [1,784] and [17,784]. A single vector of length 13,328 still contains every pixel, but flattening from axis 0 has merged the examples. With one image that mistake can hide behind the correct number of pixels.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D05 | D05-1 | Tensor axes | Required | D05.1 | Reviewed |
| D05 | D05-1 | broadcasting | Required | D05.1, D05.P5 | Reviewed |
| D05 | D05-1 | graph | Required | D05.P1 | Reviewed |
| D05 | D05-1 | autograd | Required | D05.2 | Reviewed |
| D05 | D05-1 | shape debugging | Required | D05.4 | Reviewed |
| D05 | D05-1 | Apply the section check | Required |  | Reviewed |

### D05-2 · Build one shared model

Practice sequence D05.2, D05.P2, D05.P3, D05.P6 · Intermediate · Requires Batch shape

**Quick refresher**　What does the first 8 mean in a tensor of shape [8,1,28,28]? What is left after selecting image zero?

**Reasoning**　It counts examples in the batch. Indexing the first example removes that axis and leaves [1,28,28]. There is one colour channel and a 28 by 28 image. Selecting the corresponding label must pick the same example.

#### Where do the ten class scores come from?

Imagine sorting small photographs of clothing into ten categories. A human might look for sleeves or a heel. A neural network starts with brightness values and learns combinations of them that help distinguish the categories.

Flatten one 28 by 28 image by reading each row in order. This gives 784 numbers. One hidden unit multiplies each number by a learned weight, adds up the products and adds a bias. A ReLU then keeps positive results and replaces negative ones with zero. Using 64 units gives 64 different responses to the same image.

The last layer combines those responses into ten scores called logits. Each position has a fixed meaning, such as coat or sandal. During training the target tells us the index of the correct category. The same network processes every image, so what it learns from one pair of shoes can help with the next.

**Quick check**　Does doubling the batch size double the learned weights?

**Reasoning**　The same weights are reused. The output grows from eight rows of ten scores to sixteen rows of ten scores.

#### Follow one label through the network

A Dataset answers an indexing question. Ask for item i and it returns one image and its label, perhaps the integer 7. A DataLoader chooses indices, retrieves pairs and stacks them. A batch of eight gives an image tensor [8,1,28,28] and a target vector [8]. Split the indices first. Shuffle the training indices without breaking the image–label pairs.

PyTorch calls a reusable part of a model a module. Create learnable layers once, in the constructor of an nn.Module. This registers them so the optimizer can find their parameters. Define the route through the layers in forward. Calling model(x) runs that route. Constructing a fresh layer inside forward would lose the weights learned on previous calls.

Flatten to 784 coordinates. Linear(784,64) computes 64 weighted sums plus biases for each image. ReLU replaces negative responses by zero. Linear(64,10) converts the remaining responses into ten raw scores called logits. Reusing both layers across all rows is what lets an update from one example affect the next.

For label 7, CrossEntropyLoss reads column 7, the eighth column when counting from one. It handles the conversion from logits to log probabilities internally. Passing probabilities into it would normalize twice. Keep the model, inputs and targets on the same device. For the CPU lab, move the model to CPU and keep the returned tensors from x.to("cpu") and y.to("cpu").

**Example**　The first layer stores 64×784 weights and 64 biases. A batch of 8 produces [8,10] raw logits. CrossEntropyLoss takes those logits and eight integer class indices in [0,9]. A second softmax changes the loss.

**Outcome and check**　Use the shared D05 project. Inspect one batch before fitting, check target dtype and range, and explain which layer would reject 783 features.

**Check your approach**　The first Linear layer expects a row of length 784. A row of 783 cannot pair every feature with its weight. For class indices, check that y has shape [B], uses torch.long and contains integers from 0 through 9.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D05 | D05-2 | Dataset | Required | D05.P2 | Reviewed |
| D05 | D05-2 | DataLoader | Required | D05.P2 | Reviewed |
| D05 | D05-2 | nn.Module | Required | D05.P6 | Reviewed |
| D05 | D05-2 | forward | Required | D05.P3 | Reviewed |
| D05 | D05-2 | FashionMNIST | Required | D05.3 | Reviewed |
| D05 | D05-2 | logits | Required | D05.3 | Reviewed |
| D05 | D05-2 | targets | Required | D05.3 | Reviewed |
| D05 | D05-2 | Device placement | Required | D05.P3 | Reviewed |
| D05 | D05-2 | Apply the section check | Required |  | Reviewed |

### D05-3 · Keep the best epoch

Practice sequence D05.3, D05.4, D05.5, D05.P4 · Intermediate · Requires Loss and gradients

**Quick refresher**　What does a weight gradient of 3 tell an optimizer if the learning rate is 0.1?

**Reasoning**　The gradient is the local slope of the loss with respect to that weight. Ordinary gradient descent subtracts 0.1 × 3 = 0.3. Computing the gradient and applying the change are separate operations.

#### Why might an earlier version of a model be better?

Think of someone practising with a set of flashcards. Eventually they may recognize each card by a mark in the corner. Their practice score improves even though they struggle with fresh cards. We need a way to notice this during training.

One epoch is a pass through the training examples. For each batch we predict, measure the loss, compute gradients and let the optimizer adjust the parameters. After an epoch, use a separate validation set to see how the current parameters handle examples that did not supply gradients.

Suppose validation loss falls for two epochs and rises at the third. If lower loss is the goal, the second version is the best observed so far. Save a checkpoint, a copy of its parameter values, when the improvement occurs. Continuing to train changes the live model, so keeping another name for that same object will lose the earlier values.

**Quick check**　Why keep a separate final test set?

**Reasoning**　Choosing an epoch already uses information from validation. A fresh test set lets you evaluate the chosen version without selecting it on that same evidence.

#### What changes during one update?

One epoch is a pass through the training examples. Begin each epoch with model.train(). For an ordinary minibatch, clear old gradients with optimizer.zero_grad(), run the model, calculate the mean loss and call loss.backward(). At this point the gradients exist but the optimizer has not moved the weights. optimizer.step() applies the update. Inspect one nonzero gradient and the corresponding weight before and after that call.

SGD subtracts the learning rate times the gradient. Adam also remembers a smoothed direction and squared magnitude for each coordinate. Compare learning rates with the starting weights and batches fixed. Then try weight decay, which discourages large parameters. Keeping these changes separate makes a failed run easier to interpret.

For validation use model.eval() to change the behaviour of layers such as dropout and batch normalization. Use torch.no_grad() to avoid storing a backward graph. To average losses, multiply each batch mean by its row count, sum, then divide by the total row count. This prevents a short final batch from receiving the same influence as a full one.

Save the weights as soon as the validation loss improves. A reference to a live model can follow later updates. Serialize its state or copy the tensors, then load the chosen state into a fresh instance of the same architecture. Compare outputs in evaluation mode on a fixed input before the final test.

**Example**　Validation losses of 0.62, 0.49 and 0.54 select epoch two. The demo saves to memory and uses seeded random images. Look for a finite loss and a [2,10] output. In the FashionMNIST project, save the winning state to model.pt and load it with weights_only=True.

**Outcome and check**　Rebuild the loop in a blank notebook, leaving the shared project intact. Train, reload and compare predictions in eval mode. Record a shape failure and its repair.

**Check your approach**　A successful reload reproduces the same logits to numerical tolerance on the same input. Matching only the winning class is weaker because different scores can give the same winner. A successful shape check on random images says nothing about accuracy on real ones.

Python demonstration in [demos.json](src/curriculum/demos.json) under `D05-3`.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D05 | D05-3 | Optimizer | Required | D05.2 | Reviewed |
| D05 | D05-3 | learning rate | Required | D05.5 | Reviewed |
| D05 | D05-3 | regularization | Required |  | Reviewed |
| D05 | D05-3 | train and eval | Required |  | Reviewed |
| D05 | D05-3 | gradient control | Required | D05.P4 | Reviewed |
| D05 | D05-3 | validation | Required | D05.3 | Reviewed |
| D05 | D05-3 | checkpoint | Required | D05.3 | Reviewed |
| D05 | D05-3 | rebuild | Required | D05.P4 | Reviewed |
| D05 | D05-3 | Apply the section check | Required |  | Reviewed |
| D05 | D05-3 | Meet the day pass condition | Required |  | Reviewed |

## D06 · Timeline 91–99

**Pass evidence**　Fit preprocessing inside each training fold. Report paired validation scores and export one prediction per required row. Verify the IDs and explain one way information from validation could have leaked.

| Timeline paragraph | Where to verify instruction or practice |
|---|---|
| 91 | D06-1 |
| 92 | D06-1 |
| 93 | D06-2 |
| 94 | D06-1 |
| 95 | D06-2 |
| 96 | D06-2 |
| 97 | D06-2 |
| 98 | D06-1, D06-2 |
| 99 | D06-1, D06-2 |

### D06-1 · Split before fitting

Practice sequence D06.1, D06.2, D06.P1, D06.P5 · Introductory · Requires Feature types

**Quick refresher**　A row has postcode 02110 and income 50000. Should a model average both columns?

**Reasoning**　Income has meaningful numerical gaps. Postcodes are labels even when made of digits. Adding two postcodes says little about geography. Decide what a difference of one unit would mean before treating a feature as a quantity.

#### What will the model know when it makes a prediction?

Imagine predicting tomorrow’s bus delay. You have the timetable and past journeys. The actual arrival time will only exist after the journey. A model trained with that column might look almost perfect because the table already contains the answer. This is data leakage.

A subtler version happens when filling gaps in the table. Suppose you decide to replace missing travel times with the median, the middle of the sorted values. You must first learn that median from data. Even though no one supplied the answer column, future journeys could influence this choice if you use the whole table.

Draw a line at the prediction date. Learn the replacement value on the earlier side, then apply the same value on both sides. In a pipeline, fitting means learning settings like this. Transforming means using the settings you already learned.

**Quick check**　What if the goal is to predict delays on entirely new routes?

**Reasoning**　Keep entire routes out of training for that evaluation. Otherwise the model could recognize a route it has already seen.

#### Fit a recipe that can travel to a new row

Start with the prediction date and the unit you expect to be new. Keep IDs for matching predictions and separate the target from the inputs. For independent rows, stratification distributes labels across folds in similar proportions. When several rows belong to one person, keep that person together. For spatial transfer hold out regions. For forecasting train on the past. These boundaries take precedence over convenient class proportions.

Consider training incomes 2, 4 and one missing value. The median of the observed training incomes is 3. Including a held-out income of 100 changes the median to 4. The validation row has now altered a training input even though its label was hidden. This is why the split comes before fitting a transformation.

A ColumnTransformer routes different columns through different recipes. Replace missing numeric values with training medians, then scale if the model uses distances. Replace missing categories with a designated value and learn a one-hot vocabulary. Each known category has a column with a one indicating its presence. Concatenate the resulting columns in the learned order. Refit the complete recipe inside every training fold.

**Example**　A fold seeing [2,4,6] learns median 4. A held-out 100 must leave it at 4. Fit the entire pipeline afresh on each training fold.

**Outcome and check**　Draw raw rows → split → fit branches → concatenate → predictor. Trace a missing amount and an unseen category through validation.

**Check your approach**　Use the saved median and scaling parameters for a missing validation amount. With one-hot encoding and handle_unknown set to ignore, a new category produces zeros in that feature’s category block. It must not create a new column or move the others.

Python demonstration in [demos.json](src/curriculum/demos.json) under `D06-1`.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D06 | D06-1 | Identifiers | Required | D06.1 | Reviewed |
| D06 | D06-1 | missing values | Required | D06.2 | Reviewed |
| D06 | D06-1 | ColumnTransformer | Required | D06.2, D06.P5 | Reviewed |
| D06 | D06-1 | stratification | Required | D06.P1 | Reviewed |
| D06 | D06-1 | groups | Required | D06.1 | Reviewed |
| D06 | D06-1 | time | Required | D06.1 | Reviewed |
| D06 | D06-1 | Apply the section check | Required |  | Reviewed |

### D06-2 · Compare on matched folds

Practice sequence D06.3, D06.4, D06.5, D06.P2, D06.P3, D06.P4, D06.P6 · Intermediate · Requires Fold predictions

**Quick refresher**　Two held-out groups score 3/4 and 4/5 correct. What do you compare across models?

**Reasoning**　Keep the same rows in each group, called a fold. Compare model A with model B inside the first fold and repeat inside the second. Otherwise a score change could reflect easier examples.

#### How can you tell whether a new model actually helped?

Two runners compare times. One ran downhill and the other ran uphill. A faster time tells you little about which runner would win on the same course. Comparing models on different validation rows has the same difficulty.

Divide the examples into groups called folds. For each round, keep one fold for scoring and train on the others. Repeat until each fold has had a turn. Fit the preprocessing again inside each round. Record which rows went into every fold so the next model can run the same course.

Start with a simple reference model, called a baseline. For a score where higher is better, subtract its score from the new score on each matching fold. A positive difference means a gain on that particular group. Look at the individual differences before averaging them.

**Quick check**　If one fold gains 0.12 and another loses 0.10, what should you report?

**Reasoning**　The average gain is 0.01. Report both differences too, because the direction of the change depends on which examples were held out.

#### What would each model have to learn?

Suppose a delay occurs only when rain coincides with rush hour. Write rain and rush hour as 0 or 1. If neither alone adds a delay, an additive model has to give each a zero effect. It then predicts no extra delay even when both occur. Their product is 1 only when both occur. A weight of 5 on that product adds five minutes for precisely those rows. Regularization discourages large coefficients, which can help when many candidate features overlap.

A tree can first split on rain, then ask about rush hour only on the rainy branch. A forest trains many randomized trees and averages predictions or class probabilities. Averaging helps most when the trees make different errors. Boosting builds models in sequence. For squared loss each new tree can learn a correction to the current residuals.

For a distance baseline, k-nearest neighbours takes a vote among nearby training rows. A support vector machine (SVM) uses the margin learned on D03. Standardize numeric inputs inside each training fold so a feature’s units do not dictate the geometry. Give all candidates identical validation rows and a common metric.

Subtract baseline scores from candidate scores one fold at a time. Gains of +0.12, −0.02 and −0.01 average to +0.03. One split supplies the whole advantage. Check class counts and subgroup errors there. Choosing the winner uses those validation scores, so reserve fresh data to estimate the performance of the selected recipe.

**Example**　On one fold, correct classifications rise from 70 to 80 out of 100. On another they fall from 80 to 76 out of 100. The average accuracy gain is (0.10−0.04)/2 = 0.03. Inspect the four net losses in the second fold before assuming every group benefited.

**Outcome and check**　A validation amount is missing. Another amount equals the training median. How could you let a model distinguish these rows? Compare your change on matched folds and verify the exported IDs against the template in order.

**Check your approach**　If the median is 20, ordinary imputation gives 20 for both rows. Before filling, record 1 for missing and 0 for present. Now the rows contain (20,1) and (20,0). Keep the split and baseline fixed, refit each fold and report the paired score changes. Compare exported IDs row by row because a set comparison can hide duplicates.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D06 | D06-2 | Regularization | Required | D06.P2 | Reviewed |
| D06 | D06-2 | forests | Required | D06.P2 | Reviewed |
| D06 | D06-2 | boosting | Required | D06.P4 | Reviewed |
| D06 | D06-2 | matched folds | Required | D06.3 | Reviewed |
| D06 | D06-2 | tuning | Required | D06.3 | Reviewed |
| D06 | D06-2 | feature engineering | Required | D06.5, D06.P6 | Reviewed |
| D06 | D06-2 | subgroups | Required |  | Reviewed |
| D06 | D06-2 | experiment log | Required | D06.P4 | Reviewed |
| D06 | D06-2 | export | Required | D06.4 | Reviewed |
| D06 | D06-2 | Distance baselines | Required | D06.P3 | Reviewed |
| D06 | D06-2 | Apply the section check | Required |  | Reviewed |
| D06 | D06-2 | Meet the day pass condition | Required |  | Reviewed |

## D07 · Timeline 105–108

**Pass evidence**　Write three resolution arguments. For a refutation, add the negated goal, name the parents of each new clause and explain the empty clause. Give a model that satisfies the premises but refutes a proposed conclusion.

| Timeline paragraph | Where to verify instruction or practice |
|---|---|
| 105 | D07-1, D07-2 |
| 106 | D07-2 |
| 107 | D07-1, D07-2 |
| 108 | D07-1, D07-2 |

### D07-1 · Prove entailment

Practice sequence D07.1, D07.2, D07.P3, D07.P5 · Intermediate · Requires Boolean OR and negation

**Quick refresher**　If A is true and B is false, is “not A or B” true?

**Reasoning**　Negation flips A to false. The inclusive OR needs at least one true input, so false OR false is false. Try A false instead. The first literal alone then makes the expression true.

#### When does a conclusion have to be true?

Suppose the only rule is “If it rains, the path gets wet.” You see a wet path. Can you conclude that it rained? Imagine a dry morning when the sprinkler ran. The rule still holds and the path is wet, yet the conclusion is false.

In logic a possible world assigns true or false to each basic statement. A premise is a statement we agree to accept. To test an argument, keep only worlds where every premise holds. If the conclusion holds in every remaining world, the premises entail it. A single surviving world where it fails is a counterexample.

Write R for rain and W for wet. The rule forbids just one combination, rain with a dry path. Saying “either there is no rain or the path is wet” rules out exactly that combination. This is why an implication can be rewritten using OR.

**Quick check**　What follows if the path is dry and the rule holds?

**Reasoning**　Rain would force the path to be wet. That possibility is excluded, so it did not rain.

#### Prove a conclusion by ruling out its failure

A formula is satisfiable if at least one assignment makes it true. It is valid if every assignment does. Premises entail a conclusion when every assignment satisfying all the premises also satisfies the conclusion. To disprove entailment, look for one row of the truth table where the premises hold and the conclusion fails.

The implication A ⇒ B rules out exactly A true and B false. This is the same truth table as ¬A ∨ B. A clause joins literals, variables or their negations, with OR. Conjunctive normal form (CNF) joins clauses with AND. Push negations inward using De Morgan’s rules. For instance, ¬(A ∨ B) means both ¬A and ¬B must hold. Then distribute OR over AND when necessary. For instance, A ∨ (B ∧ C) becomes (A ∨ B) ∧ (A ∨ C).

Resolution combines two clauses with opposite occurrences of a variable. Given A and ¬A ∨ B, the second clause must obtain its truth from B. Add ¬B as the negated goal and resolve once more. Nothing remains in the last clause. An OR with no possible true literal is false, proving that a counterexample is impossible.

**Example**　Resolve A∨B with ¬A∨C to infer B∨C. If A holds then C must hold, otherwise B must. This case split proves soundness.

**Outcome and check**　Label each clause as premise, rewrite, negated goal or resolvent. Give a satisfying assignment that shows A⇒B alone cannot entail B.

**Check your approach**　Take A false and B false. The implication is true because its premise fails, yet B is false. This explains exactly why the separate premise A was needed. In a longer proof, justify every new clause by naming both parents.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D07 | D07-1 | Validity | Required | D07.2 | Reviewed |
| D07 | D07-1 | satisfiability | Required | D07.2 | Reviewed |
| D07 | D07-1 | entailment | Required | D07.1 | Reviewed |
| D07 | D07-1 | implication | Required | D07.1 | Reviewed |
| D07 | D07-1 | CNF | Required | D07.1, D07.P5 | Reviewed |
| D07 | D07-1 | resolution | Required | D07.1 | Reviewed |
| D07 | D07-1 | soundness | Required | D07.P3 | Reviewed |
| D07 | D07-1 | Apply the section check | Required |  | Reviewed |

### D07-2 · Match predicates

Practice sequence D07.3, D07.P1, D07.P2, D07.P4, D07.P6 · Intermediate · Requires Resolution

**Quick refresher**　If one clause says “P or R” and another says “not P”, what must be true?

**Reasoning**　The second clause rules out P. The first can now hold only through R. This is a resolution step. With predicates you must first check that both occurrences of P refer to the same object.

#### How does a general rule apply to one object?

“Every bird is an animal” applies to many possible objects. “Pip is a bird” is about one particular object. To connect them, we need to see how the name Pip fits into the general rule.

A predicate is a statement with spaces for objects. Bird(x) says that whatever x stands for is a bird. In the general rule, x must stand for the same object each time it appears. Replacing every x with Pip gives the statement that if Pip is a bird, Pip is an animal.

Unification finds replacements that make two expressions match. Once they match, you can use the known fact about Pip to discharge the condition. In a written proof, record the two lines you used and the replacement you made so another reader can check the inference.

**Quick check**　Can Pair(x, x) match Pair(Pip, Jo) if the names are distinct constants?

**Reasoning**　No. Matching the first position fixes x as Pip. That same choice fails in the second position.

#### Carry one substitution through the whole proof

In ordinary logic a letter may stand for a whole proposition. A predicate such as Bird(x) also exposes the object it describes. Unification finds a substitution for variables that makes two expressions match. Read corresponding arguments from left to right and keep a table of commitments.

To match P(x,x) with P(a,b), the first slot commits x to a. The second now demands a = b. Distinct constant symbols cannot be unified in this way. When two rules use the same variable spelling independently, rename one before combining them so you do not invent a dependency.

Consider the clauses ¬Bird(x) ∨ Animal(x) and ¬Animal(y) ∨ NeedsFood(y). Resolve the matching Animal literals by setting y to x. Carry that substitution through the surviving literals to get ¬Bird(x) ∨ NeedsFood(x). Omitting the substitution would let an unrelated object appear in the conclusion.

**Example**　Suppose every bird is an animal and Pip is a bird. Could Pip fail to be an animal? Read the two parent clauses on each line below. The substitution must refer to the same individual throughout. The final empty clause means that taking the premises and denying the conclusion led to an impossibility.

**Outcome and check**　Using the two rules above and Bird(kiwi), write a direct inference, a two-rule chain and a refutation. Label the parent clauses and substitution on each line.

**Check your approach**　For a direct proof, Bird(kiwi) and the first rule yield Animal(kiwi). Apply the second rule with y = kiwi for the chain. For a refutation add ¬NeedsFood(kiwi) and resolve with the derived fact to reach the empty clause.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D07 | D07-2 | Substitution | Required | D07.3, D07.P6 | Reviewed |
| D07 | D07-2 | unification | Required | D07.3, D07.P6, D07.P2 | Reviewed |
| D07 | D07-2 | contradiction | Required | D07.1 | Reviewed |
| D07 | D07-2 | annotated proofs | Required | D07.P4 | Reviewed |
| D07 | D07-2 | Apply the section check | Required |  | Reviewed |
| D07 | D07-2 | Meet the day pass condition | Required |  | Reviewed |

## D08 · Timeline 111–114

**Pass evidence**　Trace the paid cost and priority at each A* removal. Mark the leaves you can skip in a game tree. For each value removed from a constraint domain, name the neighbour that can no longer support it.

| Timeline paragraph | Where to verify instruction or practice |
|---|---|
| 111 | D08-1, D08-2 |
| 112 | D08-1, D08-2 |
| 113 | D08-1, D08-2 |
| 114 | D08-1, D08-2 |

### D08-1 · Order a frontier

Practice sequence D08.1, D08.P5, D08.P7 · Intermediate · Requires Nonnegative edge costs

**Quick refresher**　A route has costs 2, 0 and 5. Could extending it reduce the amount already paid?

**Reasoning**　Its cost is 7. Every permitted next cost is at least zero, so extending the route cannot make it cheaper. A different route to the same place could still cost less. Keep those two claims separate.

#### Which unfinished route deserves attention next?

Imagine a map where each road has a travel time. You know where you started, but the cheapest way to another town may involve several stops. Keep a list of places you have reached and still want to investigate. This list is the frontier.

For each place, record the cheapest cost found so far and the previous stop on that route. Suppose the direct road to A takes four minutes. Reaching B takes one minute, and B has a one-minute road to A. Once you investigate B, you can replace the record for A with a cost of two and a predecessor of B.

Dijkstra’s algorithm prioritizes the smallest cost already paid. A* adds an estimate of what remains. This estimate is called a heuristic. A straight-line distance can help estimate remaining road distance because a road cannot be shorter than the straight line between its endpoints.

**Quick check**　Why keep the previous stop as well as the cost?

**Reasoning**　Starting at the goal and following those records backward reconstructs the actual route. A total alone does not identify the roads.

#### Separate the queue key from the best known cost

Keep a table g of the cheapest route found so far to each state. Relaxing an edge means comparing the stored cost with the candidate cost through the current state. On improvement, update the parent and cost and push a fresh queue entry. When an older entry comes out with a worse stored route, discard it.

Dijkstra orders the queue by g for nonnegative edge costs. A* orders it by $f=g+h$, where h estimates the remaining cost. A heuristic is admissible when it never exceeds the true remaining cost. Assume h is zero at the goal. A generated goal supplies a candidate. Stop when a current goal entry is removed at minimum priority.

Consistency requires $h(u)\le c(u,v)+h(v)$ on every edge. Add g(u) to both sides. The priority computed along this path cannot fall on the next step.

Suppose a cheaper path to the popped state existed. Its first unexpanded point would already be in the queue, and its priority could be no greater than the priority at the end of that cheaper path. That contradicts popping the more expensive entry first. This is the reason a consistent estimate lets us settle a state once. With an admissible but inconsistent estimate, reopen a previously expanded state when a strictly cheaper route arrives.

Use a fixed tie rule, such as alphabetical order after equal priority. This makes traces reproducible. A different tie rule can change how many states you expand even if the optimal cost stays the same.

**Example**　On the edges S → A (4), S → B (1), B → A (1) and A → G (3), set h(A) = 2, h(B) = 3 and h(G) = 0. The frontier contains A(4,6) and B(1,4) as (g,f). Expand B. A improves to (2,4), so reaching G costs 2+3 = 5.

**Outcome and check**　Repeat with h=0 and alphabetical ties. Explain why accepting the first generated path to a state can fail.

**Check your approach**　With h = 0, remove S, B, A at cost 2 and G at cost 5. The old A entry at cost 4 is stale. Marking A final when first generated would keep the cost-4 route and miss the cheaper path through B.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D08 | D08-1 | Dijkstra | Required | D08.1 | Reviewed |
| D08 | D08-1 | A* | Required | D08.1 | Reviewed |
| D08 | D08-1 | ties | Required | D08.P5 | Reviewed |
| D08 | D08-1 | reopening | Required |  | Reviewed |
| D08 | D08-1 | admissibility | Required | D08.1 | Reviewed |
| D08 | D08-1 | consistency | Required | D08.1, D08.P7 | Reviewed |
| D08 | D08-1 | Apply the section check | Required |  | Reviewed |

### D08-2 · Discard impossible choices

Practice sequence D08.2, D08.3, D08.P1, D08.P2, D08.P3, D08.P4, D08.P6, D08.P8 · Intermediate · Requires Min and max

**Quick refresher**　You pick a box, then an opponent gives you its smaller prize. Which is safer, [1,9] or [4,5]?

**Reasoning**　Take the minimum inside each box, then the maximum across boxes. The guarantees are 1 and 4. You choose [4,5] even though the largest individual prize is elsewhere.

#### How can we safely skip part of a search?

Imagine choosing one of two envelopes. Each contains two numbered cards. After you choose an envelope, an opponent picks the card you receive and wants your number to be as small as possible. You want the largest number you can guarantee.

The first envelope holds 6 and 8. The opponent can leave you with 6. In the second envelope you see a 4 and one hidden card. Even if that card is 100, the opponent can still give you 4. You already know enough to choose the first envelope.

A game tree draws each choice as a branch. At your turn take the larger guaranteed result. At the opponent’s turn take the smaller one. Cutting off a branch when it cannot change the decision is called pruning. In a constraint puzzle we can also discard choices early, this time by showing that no legal completion uses them.

**Quick check**　If the visible card in the second envelope were 7, could you skip the other card?

**Reasoning**　A hidden 9 would make the second envelope better. A hidden 2 would make it worse. You need more information.

#### When can you safely stop searching?

In minimax, terminal numbers measure the outcome for MAX. MAX chooses the largest child value and MIN the smallest. Work upward from the leaves. A completed alternative gives MAX a guaranteed lower bound α. MIN can establish an upper bound β. When β ≤ α, exploring the remaining children cannot improve the choice above this branch. This is alpha–beta pruning.

The game lets us discard a choice because it cannot improve the score. In a constraint satisfaction problem (CSP), the reason changes. We discard a choice only when it cannot participate in a solution under the current assumptions. A variable’s domain is its set of remaining values. Minimum remaining values (MRV) chooses a variable with the smallest domain among unassigned variables. A bad guess there is likely to become visible quickly. Forward checking removes incompatible neighbour values immediately after a guess.

Arc consistency also prunes before guessing. A value in X needs at least one compatible value in Y to survive the directed check X against Y. AC-3 maintains a queue of these checks. If Y loses a value, other variables may have lost their only support in Y. Revisit those incoming arcs.

Take A ≠ B and B ≠ C, with A and B initially allowed 1 or 2 and C fixed at 2. B loses 2, so A loses 1. An empty domain proves the branch impossible. Surviving domains still need a joint assignment. When you backtrack, restore every deletion made by that branch.

**Example**　MAX compares MIN(6,8) with MIN(4,?). After the first branch guarantees 6, the visible 4 makes the last leaf irrelevant. For a constraint example, start X < Y < Z with all domains {1,2,3}. The condition Y < Z removes 3 from Y. Revisit X < Y with the smaller domain.

**Outcome and check**　Visit the two MIN branches in reverse order, still reading each branch left to right. Count the leaves you inspect. Then justify every deletion for X < Y < Z.

**Check your approach**　Starting with MIN(4,?) forces you to read both leaves because there is no earlier guarantee. Its value is at most 4. In MIN(6,8), seeing 6 still leaves open a better guarantee, so you must also read 8. That makes four leaves rather than three. For X < Y < Z, first drop 1 from Y and Z because neither could have a smaller neighbour. Drop 3 from X and Y because neither could have a larger neighbour. Now Y can only be 2, so remove 2 from X and Z. The unique assignment is (1,2,3).

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D08 | D08-2 | Minimax | Required | D08.2 | Reviewed |
| D08 | D08-2 | alpha-beta | Required | D08.2 | Reviewed |
| D08 | D08-2 | MRV | Required | D08.3 | Reviewed |
| D08 | D08-2 | forward checking | Required | D08.3, D08.P8 | Reviewed |
| D08 | D08-2 | arc consistency | Required | D08.3 | Reviewed |
| D08 | D08-2 | AC-3 | Required | D08.P6 | Reviewed |
| D08 | D08-2 | Apply the section check | Required |  | Reviewed |
| D08 | D08-2 | Meet the day pass condition | Required |  | Reviewed |

## D09 · Timeline 117–120

**Pass evidence**　Calculate precision, recall and F1 from one threshold. Diagnose three flawed experiments. Identify what leaked or shifted, how that could distort the result and how to redesign the split and fitting steps.

| Timeline paragraph | Where to verify instruction or practice |
|---|---|
| 117 | D09-1, D09-2 |
| 118 | D09-2 |
| 119 | D09-2 |
| 120 | D09-1, D09-2 |

### D09-1 · Sweep the threshold

Practice sequence D09.1, D09.P3, D09.P4, D09.P5, D09.P8 · Intermediate · Requires Counts and fractions

**Quick refresher**　A detector flags 5 of 20 rows. Three flags are correct. What else do you need to know to measure how many real cases it missed?

**Reasoning**　Among the flags it is correct 3/5 of the time. To count misses you also need the number of actual cases. With eight actual cases it missed five. A prediction count and a truth count play different roles.

#### What counts as a good prediction?

A spam filter gives each message a score. The threshold is the score at which you decide to send a message to the spam folder. Lowering it catches more possible spam, but it can also hide messages you wanted to read.

Imagine 100 messages, ten of them spam. The filter flags twelve messages and eight of those are spam. Write the four counts down. It catches eight spam messages, misses two, incorrectly flags four ordinary messages and correctly leaves 86 alone. Arranging these counts by actual and predicted class gives a confusion matrix.

Precision asks how many flagged messages really were spam, or 8 out of 12. Recall asks how much of the actual spam we caught, or 8 out of 10. The numerators match because both questions count successful catches. Each question uses a different population for comparison.

**Quick check**　What would a filter that never flags anything score?

**Reasoning**　It correctly handles 90 of 100 messages, yet catches zero of the ten spam messages. Accuracy alone can hide a complete failure on the smaller class.

#### Read several metrics from the same four counts

Put the true class on each row of a confusion matrix and the predicted class on each column. Correct predictions lie on the diagonal. Accuracy divides that diagonal total by the number of examples. For the positive class, precision divides true positives by all predicted positives. Recall divides them by all actual positives.

Call a correctly flagged case a true positive (TP), a false alarm a false positive (FP) and a missed case a false negative (FN). F1 is the harmonic mean of precision and recall. Its denominator counts both the flagged cases and the actual positives. True positives occur in both counts, giving $2TP/(2TP+FP+FN)$.

Treat each class in turn as positive. Macro F1 gives each class equal weight. Weighted F1 uses the number of true examples in each class. If a denominator is zero, disclose the convention used by your code.

Lower a classification threshold gradually. Each new positive prediction either catches a real positive or creates a false alarm. Recall cannot fall. Precision can move either way. The receiver operating characteristic (ROC) curve plots recall against the false-positive rate, the fraction of actual negatives flagged. A precision–recall curve instead plots precision against recall.

Area under the ROC curve (AUC) has a useful interpretation. Choose a positive and a negative uniformly. A correct ranking earns one, a tie earns half and a reversal earns zero. The average across all such pairs equals the area.

With ten positives and 990 negatives, catching all ten positives alongside ten false alarms gives recall one and a false-positive rate near 0.01. But only half the alerts are useful. A ranking score such as ROC AUC can obscure this workload. Calibration asks another question. Among comparable cases assigned 0.8, do roughly eight in ten turn out positive?

**Example**　Sort the scores from high to low. The labels are 0.9 positive, 0.8 negative, 0.7 positive and 0.1 negative. Of four possible positive–negative pairs, three rank the positive higher, so ROC AUC is 3/4. Recall rises by 1/2 at each positive. The precisions there are 1 and 2/3, so average precision is (1 + 2/3)/2 = 5/6.

**Outcome and check**　Set the decision threshold to 0.6 and compute F1 for each class. Explain why always predicting negative on 99 negatives and one positive looks accurate.

**Check your approach**　At a threshold of 0.6 the first three scores count as positive. Positive F1 is 4/5. Treating negative as the target gives 2/3. In the imbalanced example, always predicting negative gets 99% accuracy while missing the only positive. For the area calculation, average precision uses steps at recall increases. Linear interpolation can give a different PR area.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D09 | D09-1 | Confusion matrix | Required | D09.1 | Reviewed |
| D09 | D09-1 | accuracy | Required | D09.1 | Reviewed |
| D09 | D09-1 | macro and weighted F1 | Required | D09.1, D09.P3 | Reviewed |
| D09 | D09-1 | ROC AUC | Required | D09.P5 | Reviewed |
| D09 | D09-1 | PR AUC | Required | D09.P4 | Reviewed |
| D09 | D09-1 | calibration | Required | D09.P8 | Reviewed |
| D09 | D09-1 | Apply the section check | Required |  | Reviewed |

### D09-2 · Audit three designs

Practice sequence D09.2, D09.3, D09.P1, D09.P2, D09.P6, D09.P7, D09.P9 · Intermediate · Requires Fold-local fitting

**Quick refresher**　One fold trains on values 2 and 4 and validates on 30. Which mean should be subtracted from 30?

**Reasoning**　Use 3, the training mean. The centred validation value is 27. Using 12, the mean of all three rows, lets the held-out value influence how training rows are transformed.

#### Why might a good validation score disappear next month?

Suppose a speech recognizer sees ten recordings from each of a hundred speakers. A random split of recordings can put the same voice on both sides. Recognizing a familiar voice may make the validation task easier than understanding a brand-new speaker.

Decide what should be unfamiliar at evaluation time. To measure performance on new speakers, assign whole speakers to folds. To measure performance on later recordings, train on earlier dates and evaluate on later ones. These answer different questions even if they start with exactly the same files.

Now imagine next month’s recordings come from outdoor microphones instead of quiet rooms. The population of inputs has changed. This is a form of distribution shift. Compare results by recording environment to see where the model struggles, and check how well the validation examples represent future use.

**Quick check**　Would repeating the original random split ten times fix the speaker problem?

**Reasoning**　Each repetition still allows familiar voices on both sides. Repetition can measure variation in the score while preserving the original flaw.

#### Diagnose what the validation score represents

Cross-validation rotates the held-out set. For each fold start from scratch, fit the entire recipe on the remaining examples and evaluate on that fold. This estimates performance under the way you selected the folds. A random split can be very precise about the wrong population.

First check dependence. Ten images from each patient can share scanner artefacts. GroupKFold keeps each patient together. If the real target is a new hospital, hold out hospitals instead. Check class counts after grouping. A fold with no positives cannot tell you how well those cases will be detected.

Then check selection. Choosing features using every label before cross-validation lets held-out answers influence the model. Use an outer split for assessment. Choose features and tune settings on inner training folds only. Apply the chosen recipe once to the outer held-out rows.

Finally check time. In forward chaining, train on weeks 1–2 to predict week 3, then weeks 1–3 to predict week 4. Refit transforms at each cutoff using only labels available then. A shifted population can change performance even with correct code. A model that repeatedly misses the same pattern may have high bias. One that changes substantially across comparable training samples may have high variance. Fold differences can also reflect a change in who was tested.

**Example**　Repeated people across folds reward memorization. Selecting features using all labels rewards chance correlations. Randomly mixing future and past hides drift. All three can inflate the reported score.

**Outcome and check**　For repeated patients, feature selection using all labels and a random split across time, trace the information leak. Predict the likely effect and redraw each evaluation.

**Check your approach**　For new patients, hold out entire patients so the model cannot recognize a familiar person. Select features inside each training fold so held-out labels cannot guide the choice. For forecasting, train on earlier rows and validate on later ones. Each leak can inflate the score. Repeating the comparison measures how much it mattered.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D09 | D09-2 | Imbalance | Required | D09.P7 | Reviewed |
| D09 | D09-2 | leakage | Required | D09.2 | Reviewed |
| D09 | D09-2 | shift | Required | D09.2 | Reviewed |
| D09 | D09-2 | cross-validation | Required | D09.2, D09.P9 | Reviewed |
| D09 | D09-2 | bias and variance | Required |  | Reviewed |
| D09 | D09-2 | Forward chaining | Required | D09.P6 | Reviewed |
| D09 | D09-2 | Apply the section check | Required |  | Reviewed |
| D09 | D09-2 | Meet the day pass condition | Required |  | Reviewed |

## D10 · Timeline 123–126

**Pass evidence**　Compute a tiny network’s hidden activations, class scores and loss. Derive all weight and bias gradients and match each shape to its parameter. Verify one sign from the prediction and one magnitude by perturbing a weight.

| Timeline paragraph | Where to verify instruction or practice |
|---|---|
| 123 | D10-1, D10-2 |
| 124 | D10-1, D10-2 |
| 125 | D10-2 |
| 126 | D10-1, D10-2 |

### D10-1 · Compute two layers

Practice sequence D10.1, D10.P4, D10.P6 · Intermediate · Requires Matrix multiplication

**Quick refresher**　One row [2,3] meets a matrix whose columns are [1,4] and [0,5]. How many outputs are there?

**Reasoning**　Each output is a row paired with one column. The results are 2 × 1 + 3 × 4 = 14 and 2 × 0 + 3 × 5 = 15. The inner lengths must match. The number of columns sets the output width.

#### How does a network turn measurements into probabilities?

Suppose we want to distinguish two types of flower. An early layer might combine petal length and width into a single response. A later layer could treat a strong response as evidence for one flower and weak evidence for the other. Training determines which combinations are useful.

Follow one input through this process. Multiply 2 by a weight of 0.5 and add a bias of zero. The result is 1. ReLU passes it through unchanged. This intermediate result is called a hidden activation because it is produced inside the network, between the input and the prediction.

Now imagine the two output scores are 0 and ln 3. Softmax turns each score into a positive weight by exponentiating it. The exponential undoes the natural logarithm, so the weights are 1 and 3. Dividing by their total gives probabilities of one quarter and three quarters.

**Quick check**　If the first flower is correct, why is the loss larger?

**Reasoning**　Cross-entropy for one labelled example takes the negative logarithm of the probability assigned to the correct class. A probability of 0.25 incurs a greater penalty than 0.75.

#### Why stack two layers?

A multilayer perceptron (MLP) is a network of successive layers. An affine layer multiplies by weights and adds a bias. If you stack two affine layers without an activation, expansion gives $X(W_1W_2)+(b_1W_2+b_2)$. That is still one affine map. Adding hidden units alone would not let this network bend its decision boundary.

ReLU supplies a bend. It passes a positive input through and replaces a negative one with zero. Different inputs can now activate different sets of hidden units. For a batch with B rows, d input features and h hidden units, $XW_1+b_1$ has B rows and h columns. Call the values before ReLU A and those after it H.

For one binary decision the sigmoid maps a single score to $1/(1+e^{-z})$. For K mutually exclusive classes, compute K logits per row with $Z=HW_2+b_2$. Softmax compares scores within the same row. Normalizing down columns instead would make a prediction depend on other examples in the batch.

Cross-entropy for a single true class is the negative natural logarithm of its predicted probability. A probability near one costs little. Halving that probability adds ln 2 to the loss each time. This is why an extremely confident error can dominate a batch.

**Example**　Use x = 2, first weight 0.5 and zero biases. The hidden value is ReLU(2 × 0.5) = 1. Output weights [0, ln 3] therefore give scores [0, ln 3]. Exponentiate to get [1,3] and divide both by their sum, 4. The probabilities are [0.25,0.75]. If class two is correct, the loss is −ln(0.75) ≈ 0.288. Keep these numbers for the backward pass.

**Outcome and check**　Draw X → affine → ReLU → affine → loss. Replace x with −2 and predict which gradient path closes.

**Check your approach**　At x = −2, the hidden input is −1, so the single ReLU outputs zero. With zero output biases both logits are zero, giving probabilities 1/2 each. The hidden weight receives no gradient through the closed gate. Output biases can still change.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D10 | D10-1 | Affine layers | Required | D10.1 | Reviewed |
| D10 | D10-1 | ReLU | Required | D10.1 | Reviewed |
| D10 | D10-1 | sigmoid | Required | D10.P4 | Reviewed |
| D10 | D10-1 | softmax | Required | D10.2, D10.P6 | Reviewed |
| D10 | D10-1 | cross-entropy | Required | D10.2 | Reviewed |
| D10 | D10-1 | Apply the section check | Required |  | Reviewed |

### D10-2 · Return the gradient

Practice sequence D10.2, D10.3, D10.P1, D10.P2, D10.P3, D10.P5, D10.P7 · Intermediate · Requires Chain rule

**Quick refresher**　If a weight feeds two paths with slope contributions +6 and −4, which one reaches the weight?

**Reasoning**　Both. A small weight change affects both paths, so the total slope is 6 − 4 = 2. Multiply local slopes along one path, then add contributions where paths meet.

#### Which earlier weights contributed to the error?

Think back to a hidden unit whose output feeds two class scores. A small change in its output can affect the loss along both routes. To decide how to adjust the unit, we need to account for each route, including its sign.

Start at the prediction. If the second class is correct, the desired probabilities are [0, 1]. Subtracting those targets from [0.25, 0.75] gives [0.25, −0.25]. For softmax with cross-entropy, these are the slopes of the loss with respect to the two raw scores. Lowering the first score or raising the second would help.

To move one layer back, multiply each slope by the weight connecting the hidden unit to that score. Add the results. A connection of weight zero carries no change back along that route. A positive ReLU input passes the resulting slope through, and the original input scales the weight derivative.

**Quick check**　Why did we save the hidden unit’s input during the forward calculation?

**Reasoning**　It tells us which side of the ReLU bend we used. On the negative side a small input change leaves the output at zero.

#### Derive one entry before writing the matrix

Reverse differentiation starts with the derivative of the loss with respect to itself, which is one. Start with one example whose correct class is c. Taking the negative log of its softmax probability gives $L=\ln(\sum_j e^{z_j})-z_c$. Differentiating the log term with respect to score k gives $e^{z_k}/\sum_j e^{z_j}$, the predicted probability. The second term contributes −1 exactly when k is the correct class.

Stack the predictions in P. The target matrix Y has a one in each correct column and zeros elsewhere. Averaging the loss over B examples gives the score gradient $G=(P-Y)/B$. Each row sums to zero. This matches the fact that adding a constant to all scores leaves their probabilities unchanged.

Now trace a single output weight from hidden unit j to class k. On row i, a small increase in that weight raises score k at rate $H_{ij}$. Multiply by the downstream gradient $G_{ik}$ and add over rows. This gives entry (j,k) of $H^\top G$. The output bias acts like a constant input of one, so its gradient sums G down the rows.

For a hidden unit, contributions arrive from every class. Multiply by the connecting weights and add to get $GW_2^\top$. Keep that result where A was positive and zero it elsewhere, using the usual zero derivative convention at the ReLU corner. Call the result D. Then $dW_1=X^\top D$ and the hidden bias gradient sums D over rows. Use the original weights throughout this pass.

Saturated sigmoid units create a different obstacle. At output p the derivative is p(1−p), at most 0.25 and just 0.0099 at p = 0.99. Four sigmoid stages on one scalar path with unit weights pass at most 1/256 of an incoming slope. Large weights and multiple paths can change this estimate.

**Example**　Use x = 2, first weight 0.5 and output weights [0, ln 3], with zero biases and class two correct. The hidden value is 1. The output slopes are [0.25, −0.25]. The two paths send back 0 and −0.25 ln 3. The gate is open. Multiplying by x gives the first weight derivative −0.5 ln 3.

**Outcome and check**　Check one weight by perturbing the loss both ways. Compare with autograd and explain the sign.

**Check your approach**　For the two-class example with x = 2 and the second class correct, raising the first weight raises the correct logit through a positive connection. The slope should therefore be negative. Evaluate the same loss at 0.5 ± h and divide the difference by 2h. Expect approximately −0.5493.

Python demonstration in [demos.json](src/curriculum/demos.json) under `D10-2`.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D10 | D10-2 | Logit derivative | Required | D10.2 | Reviewed |
| D10 | D10-2 | backpropagation | Required | D10.1, D10.P7, D10.P2 | Reviewed |
| D10 | D10-2 | bias shapes | Required | D10.P3 | Reviewed |
| D10 | D10-2 | numerical comparison | Required |  | Reviewed |
| D10 | D10-2 | Saturation | Required | D10.P5 | Reviewed |
| D10 | D10-2 | Apply the section check | Required |  | Reviewed |
| D10 | D10-2 | Meet the day pass condition | Required |  | Reviewed |

## D11 · Timeline 129–132

**Pass evidence**　Rebuild the loop unaided. Explain what clears a gradient, changes a parameter or changes evaluation behaviour. Verify that validation preserves the model state. Name the first written and practical steps you still need to repair.

| Timeline paragraph | Where to verify instruction or practice |
|---|---|
| 129 | D11-1, D11-2 |
| 130 | D11-1, D11-2 |
| 131 | D11-1 |
| 132 | D11-1, D11-2 |

### D11-1 · Rebuild from invariants

Practice sequence D11.1, D11.2, D11.P2, D11.P3, D11.P5 · Intermediate · Requires D05 training

**Quick refresher**　Does computing a loss update the parameters?

**Reasoning**　The forward pass computes predictions and loss. backward() accumulates slopes. In an ordinary training step, optimizer.step() uses those slopes to update the parameters. Clear old gradients before the next independent step.

#### What must happen between two training batches?

Imagine keeping a running total on a calculator. You finish one calculation and begin the next without clearing the display. The new answer includes a contribution you may have forgotten. Gradient buffers in PyTorch behave in a similar way.

For an ordinary update, clear the old gradients. Run the model on the batch and measure how far the predictions are from the targets. Calling backward adds a gradient to each participating parameter’s buffer. Only when the optimizer takes a step do those stored directions change the parameters.

Sometimes you want the running total. If a large batch will not fit in memory, split it into two equal pieces. Divide each piece’s mean loss by two before calling backward. Keep the buffers between pieces and step once at the end. This gives each row the same weight when the individual computations are independent.

**Quick check**　Why does stepping after the first piece change the calculation?

**Reasoning**　The second piece would see different weights. Its gradient would be measured at a new position on the loss surface.

#### What survives between batches?

A training step changes two kinds of values. Backward writes gradients into buffers. The optimizer then reads those buffers and changes the parameters. For an ordinary step set train mode, clear gradients, run the forward pass, compute the loss, call backward and finally step. A second backward call adds to what is already in the buffers.

Suppose two consecutive batches would produce slopes 2 and −1 at their respective weights. Leaving the first gradient in place makes the second step use +1. The sign has reversed. To accumulate on purpose, hold weights fixed, clear once, weight each microbatch mean by its fraction of examples, call backward for each and step once at the end.

There is another kind of state. Dropout randomly masks training activations. Batch normalization uses batch statistics in training and usually maintains estimates for evaluation. Two small forward passes can produce different activations from one large forward pass. Correcting the average loss alone cannot undo this.

For validation, switch to evaluation mode and disable gradient recording. Keep the same inputs for comparisons. Check a copy of both the weights and running statistics before and after evaluation. Switch back to training mode before the next update.

**Example**　Gradients 2 and 6 average to 4. Two unscaled backward calls accumulate 8. Batch statistics and dropout can still make microbatches differ from one large forward pass.

**Outcome and check**　From blank cells rebuild training and validation. Check that evaluation changes neither parameters nor running statistics.

**Check your approach**　If weights change, look for a misplaced optimizer step. If only running statistics change, inspect model mode. If both stay still but scores differ, try evaluating the same already transformed tensor twice to separate random preprocessing from model behaviour.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D11 | D11-1 | Blank loop | Required | D11.2 | Reviewed |
| D11 | D11-1 | dropout | Required | D11.1, D11.P2 | Reviewed |
| D11 | D11-1 | batch normalization | Required | D11.1, D11.P5, D11.P2 | Reviewed |
| D11 | D11-1 | gradient accumulation | Required | D11.P3 | Reviewed |
| D11 | D11-1 | Apply the section check | Required |  | Reviewed |

### D11-2 · Find the failed skill

Practice sequence D11.3, D11.P1, D11.P4, D11.P6 · Intermediate · Requires Controlled experiments

**Quick refresher**　A run uses a new optimizer and twice as many training steps. Which change earned the improvement?

**Reasoning**　The two changes are confounded. Repeat with the same initialization, batches and step budget, changing only the optimizer. Then vary the step budget while holding the optimizer fixed.

#### What does a training curve tell you to try next?

A training curve records how the loss changes as a model learns. Draw epochs along the horizontal axis and loss up the vertical axis. Put training and validation loss on the same scale so you can compare their directions.

If the training curve barely moves, first check whether the model can learn a tiny fixed batch. Repeating that batch makes it easier to inspect inputs, labels, gradients and weight changes. A failure here is a reason to inspect the learning loop before running a large comparison.

If training improves while validation steadily deteriorates, the model may be fitting details that do not transfer. Check the split and evaluation settings. Then try one change, such as selecting an earlier epoch. Keep the data and scoring procedure fixed so the effect is interpretable.

**Quick check**　Two runs use different optimizers and different data splits. Can you credit the optimizer for a gain?

**Reasoning**　Either change could explain the difference. Repeat the comparison on matched splits with the same starting weights and training budget.

#### Turn a training curve into a testable hypothesis

Mark the first point where the run behaves unexpectedly. If neither loss improves, try fitting a tiny fixed batch. This removes most sampling variation. Verify labels, inspect a gradient and check that a weight actually changes. If even the small batch diverges, reduce the step size before increasing model capacity.

For an optimizer comparison, copy the same initialization and replay the same training order with the same preprocessing, budget and validation split. Change only the optimizer. Then compare learning rates or dropout in separate pairs. If each optimizer receives its own tuning search, report both budgets. That experiment compares tuned recipes.

Repeat with matched seeds. Validation gains of +0.04 and −0.02 average to +0.01. Reporting both prevents the mean from hiding a reversal. Compare checkpoints selected by the same rule and verify that the saved model reproduces its validation predictions.

At the phase checkpoint, name the first missing skill. A correct derivation with a broken implementation needs a small executable test. An implementation that runs but cannot be justified needs a short written argument. Keep recovery work outside the timed rehearsals.

**Example**　If validation loss rises from .4 to .7 while training loss falls, investigate overfitting. If both explode immediately, try a smaller step first.

**Outcome and check**　From memory, try one step each of search, kernel validation, Bayes, differentiation and a short proof. Rebuild the D05 update and D06 preprocessing. Pick the first failed step from each route to repair outside the mock clock.

**Check your approach**　Use one fresh example for each weak skill. A valid repair explains the decision, works on the new input and includes a check that would have failed on the original mistake. Route implementation gaps to D12 and proof gaps to D13.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D11 | D11-2 | Optimizer comparison | Required | D11.3 | Reviewed |
| D11 | D11-2 | controlled runs | Required | D11.3, D11.P6 | Reviewed |
| D11 | D11-2 | phase checkpoint | Required | D11.P4 | Reviewed |
| D11 | D11-2 | recovery | Required | D11.P4 | Reviewed |
| D11 | D11-2 | Apply the section check | Required |  | Reviewed |
| D11 | D11-2 | Meet the day pass condition | Required |  | Reviewed |

## D12 · Timeline 141–149

**Pass evidence**　Compare two changes separately against the same baseline. Deliver a full-length file with the required columns and ID order. Rebuild from your saved recipe and reproduce a known prediction.

| Timeline paragraph | Where to verify instruction or practice |
|---|---|
| 141 | D12-1 |
| 142 | D12-1 |
| 143 | D12-1 |
| 144 | D12-2 |
| 145 | D12-2 |
| 146 | D12-2 |
| 147 | D12-2 |
| 148 | D12-2 |
| 149 | D12-1, D12-2 |

### D12-1 · Define success first

Practice sequence D12.1, D12.2, D12.P1, D12.P2, D12.P3 · Intermediate · Requires D06 pipelines

**Quick refresher**　A pipeline learns a median and then fits a model. When do you split the data?

**Reasoning**　Split before computing the median. A pipeline preserves the order of operations and the values learned at each step. Fit it on development rows and reuse the stored transformations on held-out rows.

#### What would a useful first attempt look like?

Imagine a table of apartments and their monthly rents. Your task is to predict a number for a new apartment. Before looking for patterns, specify what one row represents, when the prediction is made and how an error will be scored. These choices define the task.

A useful first attempt can ignore every apartment feature and predict the average training rent for everyone. This baseline gives a score you can reproduce by hand. If a complex model performs worse, you have a concrete reason to inspect the data or the implementation.

The scoring rule affects what makes a good constant. Squared error makes large misses especially expensive and is minimized by the mean. Absolute error measures distance directly and is minimized by a median. A few very high rents can pull these two choices apart.

**Quick check**　For rents of 1, 2 and 12 in hundreds, which constant gives smaller total absolute error?

**Reasoning**　The median 2 gives 1 + 0 + 10 = 11. The mean 5 gives 4 + 3 + 7 = 14.

#### Choose the baseline before the model

Read the sample submission first. Write one sentence naming the prediction unit, the moment at which you must predict, the required output and the metric direction. Now inspect the table. Which columns are identifiers? Which are missing? Was each feature available at prediction time? A perfect predictor recorded after the event is a reason to investigate leakage.

A constant prediction can teach you what the metric rewards. For targets 0, 0 and 9, predicting 3 gives squared errors totalling 54. Predicting 0 gives 81. For absolute errors the totals reverse their order, 12 versus 9. The training mean minimizes squared error and a training median minimizes absolute error. Fit the constant on training rows and evaluate it on different rows.

Root mean squared error (RMSE) takes the square root after averaging squares. For residuals 1 and 3 it is $\sqrt5$, in the same units as the target. Lower is better. In classification, macro F1 gives each class equal influence. Higher is better. ROC AUC scores ranking, so a constant score ties every positive–negative pair and earns 0.5 when both classes occur.

Freeze the split unit, feature rules and metric before tuning. Record class frequencies and missing fractions on the development data. A missing value may be informative, but first check whether the fact that it is missing was knowable at the prediction date.

**Example**　For targets 1,3,5 the training mean 3 predicts a held-out 7 with absolute error 4. A post-outcome column giving zero error violates the prediction contract.

**Outcome and check**　Before rehearsal, create a seeded baseline and an ordered sample export. Write down what would invalidate the split.

**Check your approach**　A baseline has served its purpose if you can regenerate its predictions, score them with the intended metric and identify one way an apparently better score might be invalid. Check for a repeated group, a future observation or a target-derived column.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D12 | D12-1 | Task contract | Required | D12.1, D12.P1 | Reviewed |
| D12 | D12-1 | baseline | Required |  | Reviewed |
| D12 | D12-1 | split | Required | D12.1, D12.P2 | Reviewed |
| D12 | D12-1 | missingness | Required | D12.2, D12.P3 | Reviewed |
| D12 | D12-1 | metric direction | Required | D12.3, D12.P1 | Reviewed |
| D12 | D12-1 | Apply the section check | Required |  | Reviewed |

### D12-2 · Finish a reproducible run

Practice sequence D12.3, D12.4, D12.5, D12.P4, D12.P5, D12.P6 · Intermediate · Requires Validation folds

**Quick refresher**　Why save the row IDs used in each validation fold?

**Reasoning**　A fold is the part held out while the other parts train the model. Keeping those IDs lets you compare two models on exactly the same held-out examples. A row number can change when a file is sorted.

#### How do you get from one useful score to a reliable submission?

Suppose your first model predicts a trip duration from distance. You suspect the hour of departure will help because of rush hour. Make a second version using that one extra feature. Save each version’s predictions on the same unseen trips.

Compare errors trip by trip. If the new feature helps in rush hour and hurts at night, an overall average may conceal both effects. Record the score, the direction in which it improves and the kinds of trip where it changed. This gives you a reason for your next experiment.

Once you choose a recipe, refitting means learning its settings again from the data allowed for the final fit. Treat exporting as another calculation to verify. Keep the trip ID beside each prediction, align the rows to the requested order, write the file and read it back.

**Quick check**　Why can sorting predictions by size be dangerous?

**Reasoning**　Sorting only the values breaks the connection to the trip IDs. Plausible numbers can end up attached to entirely different journeys.

#### Decide what earns a place in the final pipeline

Start with the same development folds for a regularized linear model, a forest and a boosting model. Record the seed, runtime, per-class errors and scores on each fold. A mean summarizes the typical result. The standard deviation tells you how spread out those fold scores were.

For scores 3 and 5, the mean is 4. The deviations are −1 and 1. Square them, average the squares and take the square root to get a population standard deviation of 1. Folds share training rows, so this spread alone cannot give you an independent-sample confidence interval.

Ask a narrow question about the strongest workable baseline. Does a missingness indicator help? Hold depth fixed while testing it. Then restore the reference configuration and change only the depth limit. Compare paired differences. An improvement concentrated in one unusual fold deserves a closer look at its groups and missing values.

After selection, refit the complete recipe on the rows the task allows. Freeze the preprocessing along with the predictor. Keep the holdout score separate from the evidence used to select the model. If the more ambitious pipeline cannot produce a verified file before the deadline, keep the valid baseline available.

**Example**　A pipeline lowers RMSE from 4 to 3.8 on a matched split. The template requests rows 8 then 3, but the model produced predictions in order 3 then 8. Attach each prediction to its original ID and reorder the pairs. Sorting the IDs alone would silently switch the answers.

**Outcome and check**　Use 25, 45, 75, 90 and 35 minutes for inspection, preprocessing, baselines, controlled trials and final export. After submission rerun from a clean start.

**Check your approach**　Reload the file from disk. Check column names and order, unique expected IDs where required, row count, prediction type and finite values. In a clean session the saved recipe should reproduce predictions on known input rows before you trust its unseen output.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D12 | D12-2 | Model comparison | Required | D12.3 | Reviewed |
| D12 | D12-2 | isolated improvements | Required | D12.4 | Reviewed |
| D12 | D12-2 | refit | Required | D12.5, D12.P5 | Reviewed |
| D12 | D12-2 | export | Required | D12.5, D12.P6 | Reviewed |
| D12 | D12-2 | holdout | Required | D12.P5 | Reviewed |
| D12 | D12-2 | Fold dispersion | Required | D12.P4 | Reviewed |
| D12 | D12-2 | Apply the section check | Required |  | Reviewed |
| D12 | D12-2 | Meet the day pass condition | Required |  | Reviewed |

## D13 · Timeline 152–156

**Pass evidence**　Make an attempt on every part. If a step remains open, label the assumption and show which conclusions depend on it. After the paper, rewrite two weak arguments from premises to conclusion.

| Timeline paragraph | Where to verify instruction or practice |
|---|---|
| 152 | D13-2 |
| 153 | D13-1 |
| 154 | D13-2 |
| 155 | D13-1, D13-2 |
| 156 | D13-1, D13-2 |

### D13-1 · Build a partial proof

Practice sequence D13.1, D13.2, D13.3, D13.4, D13.P1, D13.P2, D13.P3 · Intermediate · Requires Implication

**Quick refresher**　A proof says “if the list is nonempty, it has a first element”. What does it say about an empty list?

**Reasoning**　The claim only promises an element when the condition holds. It gives no permission to read an empty list. Write the condition next to the first line that relies on it.

#### How do you prove a loop works for any input length?

Read the numbers 7, 3, 5 and 2 from left to right. You are allowed to keep just one number. If the goal is to return the smallest, you can keep 7, replace it with 3, ignore 5 and finally store 2.

Now imagine stopping after an arbitrary number of entries. What can you promise about the number you hold? It is the smallest of all entries read so far. A statement that stays true at a chosen point on every pass through a loop is called an invariant.

A proof needs three links. The first entry is the smallest of the one entry you have seen. If the promise holds before reading another entry, comparing it with the stored minimum preserves the promise. Once every entry has been read, the promise covers the whole list. The trace suggested the argument, and the argument covers any nonempty finite list.

**Quick check**　Where would this proof fail for an empty list?

**Reasoning**　There would be no first entry to initialize the stored value. Require a nonempty input or specify how to handle that case separately.

#### Discover the invariant by stopping halfway

During the first read, mark independent parts and underline any smaller claim used more than once. Such a claim is a lemma. Proving it once may unlock several parts. To discover an invariant for an algorithm, pause after a few iterations and ask what the current variable means in terms of the original input.

For a running sum, the tempting statement “the accumulator is the answer” fails halfway through. Replace the whole array with the prefix already processed. The assertion becomes “after k updates, the accumulator is the sum of the first k inputs.” It now makes sense at every step.

Prove initialization at k = 0 using the empty sum. For the update, assume the assertion for an arbitrary processed prefix. Adding its next element makes exactly the sum of the longer prefix. At termination k equals the array length, so the assertion gives the requested result. For a loop whose termination is not obvious, also show that some nonnegative integer decreases on every iteration.

**Example**　A running minimum starts at the first element. Taking min(previous,next) preserves the minimum of the processed prefix, proving correctness when the prefix is full.

**Outcome and check**　A programmer starts the running minimum at 0 so the loop can accept an empty list. Find the shortest nonempty input that exposes the bug. Repair the algorithm and state what it should do on an empty list.

**Check your approach**　Try [5]. The loop keeps 0, which never appeared in the input. The false step is the initial claim that the stored value came from the processed prefix. Return a separate “no result” for empty input. Otherwise start with the first element and process the rest. This restores the base case of the proof.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D13 | D13-1 | Triage | Required |  | Reviewed |
| D13 | D13-1 | lemmas | Required | D13.P2 | Reviewed |
| D13 | D13-1 | invariants | Required | D13.P1 | Reviewed |
| D13 | D13-1 | partial proofs | Required | D13.P3 | Reviewed |
| D13 | D13-1 | Apply the section check | Required |  | Reviewed |

### D13-2 · Review a scientific round

Practice sequence D13.5, D13.P4, D13.P5, D13.P6 · Intermediate · Requires Proof structure

**Quick refresher**　If part B relies on part A and your proof of A is incomplete, what can you still justify?

**Reasoning**　Write “assuming A” and show each step from A to B. You have established the implication. Keep the missing proof of A visible so that a later correction can be checked separately.

#### How can a marked paper tell you what to practise?

Suppose two students lose the same number of marks on a question about the shortest route. One never finds a route. The other finds the correct route but gives no reason that every alternative is at least as long. Their next practice tasks should differ.

Read your solution as a sequence of claims. Underline the first one a reader could reasonably challenge. Did you understand what the question asked? Did you choose a useful representation? Did you justify the step, or did an arithmetic error spoil an otherwise correct argument?

Choose a new question that needs the same missing skill in a different setting. A student who omitted the lower bound might practise proving a minimum cost in a scheduling problem. Record how long the reasoning takes without the original solution in view.

**Quick check**　Why keep the unfinished work from a timed attempt?

**Reasoning**　It can show that you had the right idea but ran out of time, which calls for a different repair from learning the idea for the first time.

#### Separate the missing idea from the marks it affected

Choose the official paper or the local rehearsal. Keep the results separate. For the official route budget 210 minutes for attempts and 60 for review. For a local simulation follow its displayed clock. If you recognize a question before beginning, use an unseen replacement where possible, record the source and distinguish that practice from a comparable official result.

For a minimum problem, draw two columns on scratch paper. On one side build a feasible candidate. On the other side prove a lower bound on every candidate. When the numbers meet, the proof is complete. If one side stalls, state the strongest conclusion the other side supports and finish any independent parts.

During review mark each claim as given, proved or assumed. Suppose a later calculation uses an unproved bound. Temporarily grant the exact inequality and check the rest of the calculation. If it now works, the repair belongs at the earlier lemma. If it still fails, locate the second error separately.

**Example**　Claiming the best value from one candidate earns different feedback from proving a bound but missing equality. The first lacks justification, the second is incomplete.

**Outcome and check**　After submission classify lost marks as concept, incomplete derivation, arithmetic or sign, or justification. Rewrite two weak arguments from assumptions to conclusion.

**Check your approach**　An effective rewrite replaces a vague phrase such as “clearly optimal” with the actual inequality and a construction meeting it. Change the numbers or a constraint and try again before calling the reasoning independent.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D13 | D13-2 | Official and local routes | Optional route |  | Reviewed |
| D13 | D13-2 | time allocation | Required | D13.P4 | Reviewed |
| D13 | D13-2 | missed marks | Required | D13.P6 | Reviewed |
| D13 | D13-2 | Unseen replacement | Required | D13.P5 | Reviewed |
| D13 | D13-2 | Apply the section check | Required |  | Reviewed |
| D13 | D13-2 | Meet the day pass condition | Required |  | Reviewed |

## D14 · Timeline 159–167

**Pass evidence**　Carry out two EM iterations by hand. Derive the weighted mean update or a principal projection. Compare three partitions on the same coordinates and calculate the variation retained by one axis.

| Timeline paragraph | Where to verify instruction or practice |
|---|---|
| 159 | D14-1 |
| 160 | D14-2 |
| 161 | D14-3 |
| 162 | D14-4 |
| 163 | D14-1, D14-2, D14-3, D14-4 |
| 164 | D14-1, D14-2, D14-3, D14-4 |
| 165 | D14-2 |
| 166 | D14-2 |
| 167 | D14-1, D14-2, D14-3, D14-4 |

### D14-1 · Move the boundary

Practice sequence D14.1, D14.P4, D14.P8 · Intermediate · Requires Squared distance

**Quick refresher**　The points 1 and 5 share a centre at 2. What cost does this centre incur?

**Reasoning**　Square each distance before summing. The cost is (1−2)² + (5−2)² = 10. Moving the centre to 3 gives 4 + 4 = 8. The larger original miss is worth reducing even if the nearer point moves farther away.

#### How can a model find groups without an answer key?

Imagine choosing two pickup points on a long street. People walk to whichever point is nearer. You know where everyone lives, but nobody has told you which group each person belongs to. Discovering groups from the measurements themselves is called clustering.

K-means alternates between two easier decisions. With pickup points fixed, assign every person to the nearer one. With assignments fixed, move each pickup point to the average location of its group. The group average is called its centroid. Moving a centroid can change who is closest to it, so repeat the assignments.

Why use an average? For locations 0 and 4, a pickup point at 0 gives squared distances totalling 16. At 2 the total is 4 + 4 = 8. The mean minimizes this sum for a fixed group. This particular objective places extra weight on long walks.

**Quick check**　Could everyone simply choose a pickup point once?

**Reasoning**　After moving the points, a person near the old dividing line may be closer to the other group. Their assignment needs another look.

#### Why the two updates belong together

K-means chooses centres that make the sum of squared errors (SSE) small. Each point contributes its squared distance to its assigned centre. Decide first what distance means. Changing metres to centimetres multiplies one feature’s squared contribution by 10,000. Standardize when a one-standard-deviation change should count equally across features.

Hold the centres fixed. Each point minimizes its own contribution by choosing its nearest centre. Now hold the groups fixed. For a nonempty group the derivative of its cost with respect to its centre μ is $2\sum_i(\mu-x_i)$. Setting it to zero gives the mean. The cost is a bowl, so that mean minimizes it.

For points 0, 2 and 8 with centres 0 and 8, the first group contains 0 and 2. Moving its centre to 1 changes their total cost from 4 to 2. Neither update can increase SSE. This guarantees progress toward a stable cost, but the initial centres can still determine which partition you reach. Compare several starts with the same scaling.

**Example**　On [0,2,3,9] start at 0 and 4, ties left. The boundary 2 moves to 3.5 after means 1 and 6. Now 3 moves left. Means 5/3 and 9 give boundary 16/3. Different starts can yield different stable partitions.

**Outcome and check**　Draw each split and attempt D14.1. Predict what happens when one feature measured in meters changes to centimeters.

**Check your approach**　In the worked example 3 crosses the boundary after the first update. Changing just one feature’s units can change the partition in several dimensions. If there is only one feature and every value and centre is rescaled together, all distances change by the same factor and the assignments stay fixed.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D14 | D14-1 | Distance | Required | D14.1 | Reviewed |
| D14 | D14-1 | scaling | Required | D14.P4 | Reviewed |
| D14 | D14-1 | SSE | Required | D14.1, D14.P8 | Reviewed |
| D14 | D14-1 | centroids | Required | D14.1, D14.P8 | Reviewed |
| D14 | D14-1 | boundary | Required | D14.P4 | Reviewed |
| D14 | D14-1 | initialization | Required | D14.1 | Reviewed |
| D14 | D14-1 | Apply the section check | Required |  | Reviewed |

### D14-2 · Soften the assignment

Practice sequence D14.2, D14.P3, D14.P9 · Advanced · Requires Bayes and weighted sums

**Quick refresher**　Two machines explain one item with unnormalized weights 3 and 1. How much credit does each get?

**Reasoning**　Divide each weight by the total, 4. The item contributes 0.75 to the first machine’s count and 0.25 to the second. For a measurement of 8 it contributes 6 and 2 to their weighted sums. The credits add to one observation.

#### What if a point could plausibly belong to either group?

Suppose two machines fill bags of flour. One tends to fill a little less than the other, and both vary from bag to bag. Someone mixes the bags and loses the machine labels. A weight near the middle could easily have come from either machine.

A mixture model describes how often each machine is used and which weights are typical for it. For a particular bag, multiply each machine’s share by its density at the observed weight. Density describes how concentrated its outputs are near that value. Divide each result by the sum to get the machine’s responsibility for that bag.

A responsibility of 0.8 gives the bag a weight of 0.8 when estimating the first machine’s average. It contributes the remaining 0.2 to the other average. Alternate between estimating responsibilities and revising the machine parameters. This is the idea behind expectation maximization, or EM.

**Quick check**　If both machines have identical densities at this weight, must the responsibilities be equal?

**Reasoning**　Only if the machines are used equally often. With equal densities, the responsibilities reduce to their original shares.

#### Use Bayes to divide one observation between two groups

The machine that filled a bag is its hidden label. Before weighing it, the chance of machine k is its mixture weight $\pi_k$. At the measured weight x, the machine’s density $f_k(x)$ tells us how tightly its probability is concentrated nearby. A density is probability per unit of measurement. For a narrow interval of width h the probability is approximately $f_k(x)h$.

The method is called expectation–maximization (EM). It alternates between estimating each bag’s membership and updating the machines from those estimates. In the expectation step, use Bayes’ rule. The common width cancels. Divide each contribution $\pi_k f_k(x)$ by their sum. These fractions are responsibilities. Contributions 0.06 and 0.02 give 0.75 and 0.25. A row must sum to one because each bag came from exactly one machine.

In the maximization step, read down a column. For fixed Gaussian variance the new mean minimizes $\sum_i r_i(x_i-\mu)^2$. Setting its derivative to zero gives $\mu=\sum_i r_i x_i/\sum_i r_i$. A bag with responsibility 0.75 supplies three quarters of its value to the numerator and three quarters of a count to the denominator. Update both means from the same table.

Here both machines have prior 0.5 and variance 4. Their density factors are proportional to $e^{-(x-\mu)^2/8}$. The 8 comes from twice the variance. Divide the two weighted densities by the first one to get the formula below. Only the means change during these iterations.

The likelihood multiplies the densities assigned to all the observed bags. Each exact EM iteration preserves or increases this product. Different initial means can still lead to different local optima. Compare several starts. The optional derivation below explains the guarantee.

**Example**　Use x values 0, 1, 4 and 5. Start the means a and b at 0 and 4. For the first component use $r=1/(1+\exp(((x-a)^2-(x-b)^2)/8))$. At x = 0 this is about 0.881. The four weights sum to 1.77848 and the weighted values sum to about 1.445. The new first mean is 0.81249. Use 1−r for the other mean.

**Outcome and check**　Predict which point’s responsibility for the first machine changes most between the first two E-steps. Do two full iterations, then compare with the trace.

**Check your approach**　Between the two expectation steps, the first-machine responsibility changes most at x = 4, from about 0.1192 to 0.2197. It remains below one half. A hard label would hide this movement. Check that the two effective counts add to four before updating the means.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D14 | D14-2 | Latent assignment | Required | D14.P3 | Reviewed |
| D14 | D14-2 | density | Required | D14.P3 | Reviewed |
| D14 | D14-2 | mixture weights | Required | D14.2, D14.P9 | Reviewed |
| D14 | D14-2 | Bayes | Required |  | Reviewed |
| D14 | D14-2 | responsibility | Required | D14.2 | Reviewed |
| D14 | D14-2 | EM iterations | Required | D14.2, D14.P9 | Reviewed |
| D14 | D14-2 | likelihood | Required | D14.5 | Reviewed |
| D14 | D14-2 | local optima | Required | D14.5 | Reviewed |
| D14 | D14-2 | Apply the section check | Required |  | Reviewed |

### D14-3 · Compare partitions

Practice sequence D14.3, D14.P6 · Intermediate · Requires Neighborhoods

**Quick refresher**　With points 0, 1 and 3, who is within radius 1 of point 1?

**Reasoning**　Both 0 and 1 are within distance one, counting the point itself. The point 3 is two units away. A radius includes points exactly on its boundary. Confirm whether the counting convention includes the centre.

#### What makes two observations part of the same group?

Picture two crescent-shaped paths traced by walkers. Two people on the same path can be far apart in a straight line, yet a chain of nearby walkers connects them. A method that assigns everyone to the closest centre can slice across the paths.

DBSCAN starts with a different question. Around each point, draw a neighbourhood of radius ε. Count the observations inside, including the point itself in the convention used here. A point with enough neighbours is a core point. Nearby core points can connect into a cluster that bends around a curve.

A point within reach of a core can join the cluster even if its own neighbourhood is sparse. Such a border point cannot extend the chain on its own. Points left outside every cluster are marked as noise. In the plots, follow one crescent from end to end and watch where its assigned group changes.

**Quick check**　What happens if the radius becomes very large?

**Reasoning**　Separate paths may become connected through dense neighbourhoods and merge into a single cluster.

#### Can a cluster bend around another one?

Use the same points and axes for all three plots. K-means assigns every point to a centre. With two centres the boundary is their perpendicular bisector, a straight line. A Gaussian mixture with full covariance can stretch and tilt its components and express uncertainty near overlaps. Neither model naturally describes two thin interlocking crescents with just one centre or ellipse per crescent.

DBSCAN asks where a path can travel through dense neighbourhoods. Draw a radius ε around each point. A point is core if its neighbourhood contains at least the chosen minimum count, including itself here. Connect core points within ε. Each connected component forms the backbone of a cluster.

A non-core point within reach of a core point is a border point. It can join a cluster but cannot join two core components together. A border shared by two components may be assigned according to traversal order. Anything left is noise. Label −1 means unassigned, so the isolated dot in the plot is not a third cluster.

**Example**　With ε=.25 and minimum count 3, points 0,.1,.2 form a core group. An isolated 2 is noise. Increasing ε to 2 joins everything. Two forced centroids would assign every point.

**Outcome and check**　Run the comparison on identical rows. Change scaling alone, then radius alone. Inspect noise separately and explain when hard labels obscure overlap.

**Check your approach**　When ε grows, more pairs become neighbours. Noise can join a group and separate groups can merge. If a feature is rescaled, recompute distances before interpreting a fixed radius. For the plotted crescents, inspect the continuity of each arm and the isolated point separately.

Python demonstration in [demos.json](src/curriculum/demos.json) under `D14-3`.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D14 | D14-3 | Clustering comparison | Required | D14.3 | Reviewed |
| D14 | D14-3 | DBSCAN | Required | D14.P6 | Reviewed |
| D14 | D14-3 | noise | Required | D14.P6 | Reviewed |
| D14 | D14-3 | Apply the section check | Required |  | Reviewed |

### D14-4 · Recover a principal direction

Practice sequence D14.4, D14.5, D14.P1, D14.P2, D14.P5, D14.P7 · Intermediate · Requires Matrix products

**Quick refresher**　A cloud has rows (1,2) and (−1,−2). What does the dot product of its two columns tell you?

**Reasoning**　The columns are [1,−1] and [2,−2]. Their dot product is 4. Both columns already have mean zero. The positive sum means these coordinates tend to move together. This is one entry of the matrix of column comparisons.

#### How much of a picture can one number preserve?

Imagine a long thin cloud of points tilted diagonally across a page. You want to describe each point using just one number. Lay a ruler through the middle of the cloud and record where each point falls when projected straight onto the ruler.

A ruler along the cloud’s long direction keeps distant points distinguishable. Turning it across the short direction makes many projections nearly coincide. Principal component analysis, or PCA, looks for the direction where the projected coordinates have the greatest variance, a measure of spread around their mean.

First subtract the average of each feature so the centre is at the origin. For a unit direction, the dot product gives a signed distance along the ruler. Multiply that coordinate by the direction to reconstruct a point on the line. The perpendicular gap to the original point is the reconstruction error in distance.

**Quick check**　If we keep only the horizontal coordinate of the centered point (2, 3), what is lost?

**Reasoning**　The reconstruction is (2, 0). Its vertical error has magnitude 3, contributing 9 to squared reconstruction error.

#### Choose an axis by the variation it preserves

Principal component analysis (PCA) asks which direction keeps the most variation when we replace a point by a single coordinate. Subtract the training mean of each column to form X. A unit vector v defines an axis. The coordinates of all projected points are Xv. They already have mean zero, so their sample variance is their squared length divided by n−1. Rearranging gives $v^\top C v$ with covariance matrix $C=X^\top X/(n-1)$.

Start in two dimensions with centred points (±2,0) and (0,±1). For a unit direction (a,b), the projected squared lengths sum to $8a^2+2b^2=2+6a^2$. This is largest when the ruler lies horizontally. The cross term vanishes because the two coordinate columns have dot product zero.

For a tilted cloud, find axes that make the cross terms vanish. An eigenvector u of C satisfies $Cu=\lambda u$. Its direction stays fixed and its eigenvalue λ is the variance on that unit axis. A real symmetric covariance matrix has a perpendicular unit eigenbasis. Express v in that basis. Its squared coordinates add to one, so the projected variance is a weighted average of the eigenvalues. It cannot beat the largest.

Singular value decomposition (SVD) writes $X=U\Sigma V^\top$. In a reduced decomposition, the columns of U have unit length and distinct columns have dot product zero. That is what orthonormal means. In the product of the transpose with the original matrix these columns contribute an identity matrix. Therefore $X^\top X=V\Sigma^2V^\top$. The columns of V give the principal directions. Square each singular value and divide by n−1 to recover the corresponding sample variance.

**Example**　For the four centred points, the two horizontal coordinates −2 and 2 contribute 4 + 4 = 8 units of squared length. The vertical coordinates contribute 1 + 1 = 2. Keeping the horizontal axis retains 8/(8+2) = 80% of the variance because both sums share the same divisor. Project back onto that axis. The two horizontal points stay put and the two vertical points collapse to the origin. The mean squared reconstruction error is (0+0+1+1)/4 = 0.5 per row.

**Outcome and check**　Add back a mean of (3,1). For a new curved dataset choose a method and name the plot or stability evidence that would change your choice.

**Check your approach**　After restoring the mean, the reconstructed points are (1,1), (5,1) and two copies of (3,1). A small reconstruction error answers a compression question. For curved groups, separately check whether the projection collapses distinct arms before using it for clustering.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D14 | D14-4 | Centering | Required | D14.4 | Reviewed |
| D14 | D14-4 | covariance | Required | D14.P7 | Reviewed |
| D14 | D14-4 | eigenvectors | Required | D14.4 | Reviewed |
| D14 | D14-4 | PCA | Required | D14.4, D14.P5 | Reviewed |
| D14 | D14-4 | SVD | Required | D14.P7 | Reviewed |
| D14 | D14-4 | reconstruction | Required | D14.4, D14.P5 | Reviewed |
| D14 | D14-4 | Apply the section check | Required |  | Reviewed |
| D14 | D14-4 | Meet the day pass condition | Required |  | Reviewed |

## D15 · Timeline 170–177

**Pass evidence**　Reproduce two hand sweeps in Python and identify the discount where the greedy choice changes. Compare the learned policy with the planned one. Check whether disagreement comes from exploration, limited visits or a terminal state handled incorrectly.

| Timeline paragraph | Where to verify instruction or practice |
|---|---|
| 170 | D15-1 |
| 171 | D15-1 |
| 172 | D15-2 |
| 173 | D15-2 |
| 174 | D15-2 |
| 175 | D15-1, D15-2 |
| 176 | D15-1, D15-2 |
| 177 | D15-1, D15-2 |

### D15-1 · Back up a return

Practice sequence D15.1, D15.P5, D15.P7 · Intermediate · Requires Weighted averages

**Quick refresher**　A move pays 4 with probability 1/4 and zero otherwise. What would you expect per move over many repeats?

**Reasoning**　Weight each outcome by its probability. The result is 1, although a single move never pays 1. Later the quantity being averaged will include both immediate reward and the value of what happens next.

#### Why can a move be valuable when it pays nothing immediately?

Imagine a robot in room A. It can wait or move to room B. From B it can enter the goal and collect five points. Moving from A to B earns nothing immediately, yet that move puts the robot within reach of the reward.

The robot’s current situation is its state. A choice it can make is an action. The transition describes where the action takes it, and a policy tells it which action to choose in each state. The return adds up the rewards from following those choices, often giving less weight to rewards further away.

With a discount factor of 0.8, five points received one step later are worth four now. To estimate the value of moving to B, add the immediate reward of zero to 0.8 times the value of B. Repeating this calculation lets information about the goal travel back to earlier states.

**Quick check**　Why does the first sweep in the diagram leave A at zero?

**Reasoning**　Every state reads the old table. During that sweep the old estimate for B is still zero. A sees the newly learned five on the next sweep.

#### Write the recurrence in the order decisions happen

A Markov decision process (MDP) describes a sequence of choices. A state summarizes the information needed to predict the consequences of an action. A policy tells the agent how to choose an action in each state. After the choice, the environment draws a successor and returns a reward. A grid position alone is insufficient if opening a door also depends on whether you hold a key.

The discounted return is $r_1+\gamma r_2+\gamma^2r_3+\cdots$. Pull out the first reward. Everything else is γ times another return starting one step later. This is the same smaller-problem structure used in dynamic programming. Receiving 2 now and 6 one step later is worth 5 at γ = 0.5.

For each possible action, average the immediate reward and discounted successor value over the possible outcomes. Only then choose the best action. With t denoting the next state, the Bellman optimality equation is $V^*(s)=\max_a\sum_t P(t\mid s,a)[r(s,a,t)+\gamma V^*(t)]$. Taking the best action separately inside each random outcome would give the agent advance knowledge.

Value iteration starts with estimates and repeats this update. In a synchronous sweep, read every successor from the old table. Write all new values into a different table and swap only when the sweep is complete.

**Example**　In grid A→B→goal only entering goal pays 5. Waiting pays zero. Start values at zero. Synchronous sweeps with γ=.8 give (0,5) then (4,5). A smaller discount favors nearby rewards.

**Outcome and check**　Reproduce the two sweeps in Python. Add an action at A that ends the episode for reward 3. Vary the discount and find the point where the preferred action changes.

**Check your approach**　After the value at B has reached 5, the route through B is worth 5γ. Exiting immediately gives 3. The actions tie at γ = 0.6. Above that the route wins, and below it the immediate reward wins. On the first sweep the exit can look better simply because the goal reward has yet to propagate.

Python demonstration in [demos.json](src/curriculum/demos.json) under `D15-1`.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D15 | D15-1 | States | Required | D15.P7 | Reviewed |
| D15 | D15-1 | actions | Required |  | Reviewed |
| D15 | D15-1 | transitions | Required | D15.P5 | Reviewed |
| D15 | D15-1 | rewards | Required | D15.P5 | Reviewed |
| D15 | D15-1 | policy | Required | D15.P7 | Reviewed |
| D15 | D15-1 | discount | Required | D15.1 | Reviewed |
| D15 | D15-1 | Bellman | Required | D15.1 | Reviewed |
| D15 | D15-1 | value iteration | Required | D15.1 | Reviewed |
| D15 | D15-1 | Apply the section check | Required |  | Reviewed |

### D15-2 · Learn without a map

Practice sequence D15.2, D15.3, D15.4, D15.5, D15.P1, D15.P2, D15.P3, D15.P4, D15.P6, D15.P8 · Intermediate · Requires Bellman targets

**Quick refresher**　You receive 2 now and the best continuation is worth 10. How much is the target if future rewards count half as much?

**Reasoning**　The target is 2 + 0.5 × 10 = 7. Only the continuation is discounted. If the task has ended there is no continuation, and the target is 2.

#### How can the robot learn without a map?

Suppose the robot has no list of possible destinations or rewards. It must try a move and observe what happens. Record a number for each pair of state and action. This Q-value estimates the return from taking that move and then choosing good actions afterward.

One experience gives a rough target. Add the reward just observed to the discounted best Q-value at the next state. If the task has reached a terminal state, there is no next action and the target is simply the reward. Compare the target with the old estimate to find the prediction error.

Moving only partway toward the target helps when the same action can produce different outcomes. An estimate of 2 and a target of 4 disagree by 2. A learning rate of one quarter adds half a point. Future experiences can move the estimate again.

**Quick check**　Why try a move whose estimate is currently low?

**Reasoning**　A move tried only once may have had an unlucky outcome. Occasional exploration gives the robot evidence it would miss by always choosing its current favourite.

#### Learn action values from one transition at a time

With a known map, evaluate a policy by averaging the reward and continuation under its prescribed actions. Suppose one action pays 2 and ends. Another pays 1 and returns to the same state. Always repeating the second gives $V=1+\gamma V$, or $1/(1-\gamma)$ for a discount below one. That is 4 at γ = 0.75 and 4/3 at γ = 0.25. Policy iteration evaluates the current policy, switches to better actions using those values, and repeats.

Without a map, store Q(s,a), an estimate of the return from taking a in s and then acting optimally. In Q-learning one observed transition supplies a target. For a continuing transition take the reward plus γ times the largest Q at the successor.

For a terminal transition use just the reward. A training time limit can stop a simulation even when the underlying task continues. In that case the last observed state can still have future value. Move a fraction α of the gap from the old estimate toward that target.

The update estimates the best continuation even when the next action you actually try is exploratory. An ε-greedy agent picks a uniformly random action with probability ε and otherwise takes a greedy action. With four choices, one best action and ε = 0.2, the best action is chosen with probability 0.8 + 0.2/4 = 0.85.

**Example**　Start with Q = 2 and reward 1. The discount is 0.5 and the best successor estimate is 6. A learning rate of 0.25 moves a quarter of the way from 2 to the target. The same reward can raise or lower Q depending on what happens next.

**Outcome and check**　Compare the learned greedy action with the grid calculation. Plot rolling returns across seeds and evaluate separately with exploration off.

**Check your approach**　Plot episode returns as well as a rolling mean. Returns 0, 4, 4, 4 give three overlapping pairs (0,4), (4,4) and (4,4). Their means are 2, 4 and 4. Only the first return dropped out when the curve rose. The two windows share a result, so they are dependent even if the episodes are independent. To test the learned policy, turn off exploration, compare actions with the solved grid and repeat from several seeds.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D15 | D15-2 | Policy iteration | Required | D15.P4 | Reviewed |
| D15 | D15-2 | Q-learning | Required | D15.2, D15.P8 | Reviewed |
| D15 | D15-2 | exploration | Required | D15.P6 | Reviewed |
| D15 | D15-2 | gridworld | Required | D15.3 | Reviewed |
| D15 | D15-2 | learning curve | Required | D15.4 | Reviewed |
| D15 | D15-2 | Return curves | Required | D15.P6 | Reviewed |
| D15 | D15-2 | Apply the section check | Required |  | Reviewed |
| D15 | D15-2 | Meet the day pass condition | Required |  | Reviewed |

## D16 · Timeline 180–189

**Pass evidence**　Check at least three smooth coordinates numerically, then run the full sweep. Report the worst discrepancy and step size. Explain one failure at a corner and show that training reduces loss on the three clouds.

| Timeline paragraph | Where to verify instruction or practice |
|---|---|
| 180 | D16-1, D16-2 |
| 181 | D16-1, D16-2 |
| 182 | D16-1 |
| 183 | D16-1 |
| 184 | D16-1 |
| 185 | D16-2 |
| 186 | D16-2 |
| 187 | D16-2 |
| 188 | D16-2 |
| 189 | D16-1, D16-2 |

### D16-1 · Implement the graph

Practice sequence D16.1, D16.2, D16.P4, D16.P6 · Advanced · Requires D10 derivatives

**Quick refresher**　The predicted probabilities are [0.2,0.8] and class one is correct. Which way should each logit move?

**Reasoning**　For softmax followed by cross-entropy, subtract the target row [1,0] from the probabilities. The slopes [−0.8,0.8] sum to zero. A descent step on the logits raises the first and lowers the second.

#### Why can a correct formula break in code?

A computer can store only a limited range of numbers. A softmax calculation asks for the exponential of each score. With three scores of 1,000, those exponentials can overflow even though symmetry tells us each class should receive exactly one third of the probability.

Imagine dividing every entry of a list of positive weights by the same positive number. Each entry shrinks, but its share of the total stays the same. For example, 20 and 80 give the same shares as 1 and 4. Subtracting a constant before exponentiating has exactly this common scaling effect.

Choose the largest score in each row as the constant. The largest shifted score is zero, so its exponential is 1. All other exponentials lie between zero and one. Keep the row dimension when computing the maximum so that each example gets its own shift.

**Quick check**　What do scores of 1,002 and 1,000 become?

**Reasoning**　Subtracting 1,002 leaves 0 and −2. The first class still has the larger score and the difference is still 2.

#### Build the forward pass so you can reverse it

Use rows for examples. Let X have shape [B,d], the first weight matrix [d,h] and the second [h,3]. Compute $Z=XW_1+b_1$, $H=\max(0,Z)$ and $S=HW_2+b_2$. Keep X, the mask recording where Z > 0, H and the original output weights. They are the values the backward pass will need.

Subtract the row maximum from all three scores in each row. In NumPy use S.max(axis=1, keepdims=True) so the result has shape [B,1]. Every exponential in that row is multiplied by the same factor, which cancels on normalization. At least one shifted score is zero, so the denominator includes a one.

Call the shifted row u. Its loss is $\ln(\sum_j e^{u_j})-u_c$ for correct column c. Compute this expression directly. Taking a logarithm after rounding a very small probability to zero can produce an infinite loss. Average the row losses once.

Copy the probability matrix, subtract one in each true column and divide by B to obtain G. The output gradients are $H^\top G$ and the column sums of G. Compute $D=GW_2^\top$ and zero the entries whose cached mask is false. The input-layer gradients are $X^\top D$ and the column sums of D. Only now may you change the weights.

**Example**　Subtract the largest score from [1000,1000,1000]. The three zeros exponentiate to three ones, so every class has probability 1/3 and the loss is ln 3. With one row and the first class correct, subtract [1,0,0] to obtain [−2/3,1/3,1/3]. These entries sum to zero. Increasing every score by the same amount cannot change the loss, so that shared direction must have zero slope.

**Outcome and check**　Implement the NumPy example without autograd. Check every bias as well as both weight matrices.

**Check your approach**　Each gradient must match its parameter’s shape. Each row of G should sum to approximately zero. If the output gradients agree but the first layer fails, inspect the saved ReLU mask and verify that the backward pass used the old output weights.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D16 | D16-1 | NumPy graph | Required | D16.1, D16.P6 | Reviewed |
| D16 | D16-1 | stable softmax | Required | D16.P4 | Reviewed |
| D16 | D16-1 | mean loss | Required | D16.P4 | Reviewed |
| D16 | D16-1 | full gradients | Required | D16.2 | Reviewed |
| D16 | D16-1 | Apply the section check | Required |  | Reviewed |

### D16-2 · Test every coordinate

Practice sequence D16.3, D16.4, D16.5, D16.P1, D16.P2, D16.P3, D16.P5, D16.P7 · Advanced · Requires Centered differences

**Quick refresher**　A loss is 3.02 just above a weight and 2.98 just below. Each probe is 0.01 away. What is the slope estimate?

**Reasoning**　The two probes are 0.02 apart. The change in loss is 0.04, so the slope estimate is 2. Dividing by 0.01 would double it. Restore the weight before probing a different coordinate.

#### How can you check a derivative you implemented yourself?

Imagine a model with hundreds of weights. The loss goes down during training, but one bias gradient could still have the wrong sign. We can check a specific entry by treating the rest of the network as a calculator that returns one loss.

Choose one weight. Increase it by a small amount ε and record the loss. Restore the original, decrease it by the same amount and record the second loss. The two trial weights are 2ε apart. Divide the difference in losses by that distance to estimate the slope, then restore the weight again.

Use the same examples and the same random choices for both evaluations. Otherwise the difference might come from a changed input. Compare this estimate with the corresponding entry from backpropagation. If they disagree, try several step sizes and inspect whether any ReLU changed sides.

**Quick check**　Why can an extremely small step give a slope of zero?

**Reasoning**　Both evaluations may round to the same stored loss. Their computed difference then vanishes even if the exact mathematical values differ.

#### Decide whether a mismatch is a bug

Pick one coordinate and save its exact value. Hold the batch, labels and all other parameters fixed. Compute the mean loss a distance h above and below the original value, restore the value and divide the loss difference by 2h. For $w^2$ at 2, offsets ±0.01 give a difference of 0.08 and a slope of 4.

Compare absolute error when both slopes are near zero. Elsewhere divide the absolute difference by the sum of their magnitudes to measure relative disagreement. Repeat with several h values in float64. If the ReLU mask changes, the interval crosses a corner. If the two losses round to the same value, increase h. A persistent discrepancy away from corners deserves investigation.

Shuffle training indices once per epoch. For each minibatch, divide by its own row count and compute all gradients before taking the SGD step. Accumulate batch loss times batch size, then divide by the total example count. Plot this mean alongside held-out loss. For three classes, take the index of the largest score across each row to measure accuracy.

**Example**　For ReLU at zero, the two outputs at ±h are h and 0. The centred slope is h/(2h) = 0.5, although the code may use zero at the corner. Repeat at 0.02 with h = 0.01. Both inputs are positive and the slope is now one.

**Outcome and check**　Train on three separated clouds. Verify falling loss, inspect class predictions and record the worst coordinate and step size.

**Check your approach**　A common ratio across nearly every failed coordinate suggests a missing mean or an extra division. Errors confined to one column suggest an indexing fault. If gradient checks pass but validation loss rises while training loss falls, inspect overfitting and the split before rewriting the derivative.

Python demonstration in [demos.json](src/curriculum/demos.json) under `D16-2`.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D16 | D16-2 | Three classes | Required | D16.3, D16.P7 | Reviewed |
| D16 | D16-2 | training | Required | D16.3 | Reviewed |
| D16 | D16-2 | coordinate checks | Required | D16.4 | Reviewed |
| D16 | D16-2 | ReLU kink | Required | D16.4, D16.P3 | Reviewed |
| D16 | D16-2 | Minibatch SGD and loss curves | Required | D16.P5 | Reviewed |
| D16 | D16-2 | Apply the section check | Required |  | Reviewed |
| D16 | D16-2 | Meet the day pass condition | Required |  | Reviewed |

## D17 · Timeline 192–201

**Pass evidence**　Predict and verify feature map sizes and parameter counts. Compare the convolutional model with the fully connected baseline on the same images. Reload the selected weights and verify the class order on a known example.

| Timeline paragraph | Where to verify instruction or practice |
|---|---|
| 192 | D17-1 |
| 193 | D17-2 |
| 194 | D17-2 |
| 195 | D17-2 |
| 196 | D17-2 |
| 197 | D17-2 |
| 198 | D17-1 |
| 199 | D17-1, D17-2 |
| 200 | D17-2 |
| 201 | D17-1, D17-2 |

### D17-1 · Slide a shared filter

Practice sequence D17.1, D17.2, D17.P4, D17.P6 · Intermediate · Requires Array indices

**Quick refresher**　In a row indexed 0 through 5, which starting positions fit a window of width three without padding?

**Reasoning**　Starts 0, 1, 2 and 3 fit. Start 3 uses indices 3, 4 and 5. Starting at 4 would require index 6. This last legal start is the key to counting outputs.

#### How does a filter recognize an edge anywhere in an image?

Read four brightness values from left to right, 1, 4, 2 and 7. To detect a sudden change, subtract each pixel from the next one. The first pair rises by 3, the second falls by 2 and the third rises by 5. The sign tells you the direction of the change.

You just used the filter [−1, 1]. Multiply the left entry of each pair by −1 and the right entry by 1, then add them. Sliding the same two numbers across the row means the detector can recognize a rise wherever it occurs. This reuse is called weight sharing.

In an image, the window has height and width and usually spans several colour channels. A filter combines a small patch into one response. Arranging responses at their window locations produces a feature map. The stride tells you how many positions to move the window each time.

**Quick check**　Why did four inputs produce only three responses?

**Reasoning**　There are three complete adjacent pairs. A fourth window would need an extra value beyond the right edge, which padding could supply.

#### Count the windows separately from the weights

In a convolutional neural network (CNN), a filter is a small grid of weights used repeatedly across an image. For width W, padding p on each side makes W+2p positions available. A filter of width k fits with its left edge at positions 0 through W+2p−k. A stride s visits starts 0, s, 2s and so on. Including the first start gives $\lfloor(W+2p-k)/s\rfloor+1$ outputs for a fitting filter with no gaps between filter entries. Repeat independently for height.

On [2,1,4,3], multiply each adjacent pair by [1,−1] and add. This gives 1, −3, 1. Neural network libraries normally slide the stored weights in this order, a convention called cross-correlation. With stride two only the first and third windows remain.

In an ordinary convolution, a single output filter reads every input channel at once. With C input channels, a square k by k filter has $k^2C$ weights and usually one bias. Multiply by the number of filters to count trainable parameters. Reusing these weights at many positions increases computation without increasing that count.

Max pooling slides a window too, but simply returns the largest value in each window of each channel. It has no learned weights. It preserves evidence that a feature fired nearby while discarding some information about its exact position.

**Example**　Filter [−1,1] over [1,4,2,7] yields 3,−2,5. Each 3×3 RGB filter has 27 weights and one bias reused everywhere. Eight filters produce eight channels with 224 parameters.

**Outcome and check**　Trace the windows. Apply 2×2 max pooling with stride 2 to an 8×8×8 feature map and explain why channel count stays fixed.

**Check your approach**　Eight pixels along each spatial axis give four nonoverlapping windows of width two. There are sixteen output positions per channel. Pooling never combines the eight channels, so the output has eight maps of size 4 × 4.

Python demonstration in [demos.json](src/curriculum/demos.json) under `D17-1`.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D17 | D17-1 | Sliding filter | Required | D17.P4 | Reviewed |
| D17 | D17-1 | channels | Required | D17.1 | Reviewed |
| D17 | D17-1 | padding | Required | D17.1 | Reviewed |
| D17 | D17-1 | stride | Required | D17.1 | Reviewed |
| D17 | D17-1 | sharing | Required | D17.1, D17.P6 | Reviewed |
| D17 | D17-1 | pooling | Required | D17.2 | Reviewed |
| D17 | D17-1 | Filter parameter count | Required |  | Reviewed |
| D17 | D17-1 | Apply the section check | Required |  | Reviewed |

### D17-2 · Check generalization

Practice sequence D17.3, D17.4, D17.5, D17.P1, D17.P2, D17.P3, D17.P5, D17.P7 · Intermediate · Requires D05 validation

**Quick refresher**　What should happen if you pass the identical transformed image through the same evaluation model twice?

**Reasoning**　For a deterministic pipeline the logits should agree within numerical tolerance. Switch off random training transformations and use evaluation mode. Repeating the test on identical pixels helps isolate the network from data processing.

#### Which image changes should leave the answer alone?

A photograph of a shoe remains a photograph of a shoe when it shifts a few pixels. Training with small random shifts gives a model more chances to learn that the exact position is unimportant. Creating these variations is called data augmentation.

Choose transformations by asking what determines the label. A horizontal flip might be harmless for a shirt, while flipping a road sign could change the direction it indicates. Keep validation images under a consistent evaluation procedure so that score changes can be traced to the model.

Normalization serves a different purpose. It puts pixel channels on comparable numerical scales by subtracting an average and dividing by a measure of spread. Learn any dataset-specific statistics from training images. Use those same numbers when preparing a new image for the saved model.

**Quick check**　A model does well on most clothing but confuses shirts and coats. Where should you look?

**Reasoning**　Inspect the corresponding rows of the confusion matrix and a few misclassified images. Check whether cropping removed details such as sleeves or hems.

#### Distinguish a useful transformation from a changed label

For a fair comparison give a fully connected network (MLP) and a convolutional network (CNN) the same training and validation IDs. The MLP learns separate connections from individual pixels. The CNN reuses local detectors. Compare parameter counts, runtime and validation results before attributing an advantage to that architecture.

Estimate normalization statistics on training images and apply the frozen transformation to validation. For augmentation, ask whether the correct label survives. A mirror can preserve a shoe category while reversing an arrow. Apply random transforms only to training examples and keep related images from the same subject on the same side of the split.

For a permitted pretrained encoder, match the normalization it was trained with. Freeze its feature extractor and train a new classification head. Save the best validation checkpoint. Then test whether updating some encoder weights helps on the same split. Changing the augmentation at the same time would obscure the reason for any improvement.

Read a confusion matrix by true-class rows. Eight correct boots out of ten and 72 correct shirts out of 90 both give recall 0.8. Divide each row by its own total and inspect the largest off-diagonal fraction to find which categories get confused.

**Example**　Training accuracy .99 with validation .72 suggests overfitting. A confusion row [8,2] for class zero means recall .8. Check whether a flip changes the class itself.

**Outcome and check**　Reload the best checkpoint, verify the class map and compare confusion rows before and after one augmentation.

**Check your approach**　Compare the same image IDs before and after changing one transformation. If a class loses recall, inspect newly misclassified examples for cropped evidence or reversed labels. Check that the reloaded class names still correspond to the same output columns.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D17 | D17-2 | Normalization | Required | D17.P5 | Reviewed |
| D17 | D17-2 | augmentation | Required | D17.P5 | Reviewed |
| D17 | D17-2 | MLP comparison | Required | D17.4 | Reviewed |
| D17 | D17-2 | overfitting | Required |  | Reviewed |
| D17 | D17-2 | transfer | Optional route | D17.P3 | Reviewed |
| D17 | D17-2 | checkpoint | Required | D17.3 | Reviewed |
| D17 | D17-2 | confusion | Required | D17.5, D17.P7 | Reviewed |
| D17 | D17-2 | Apply the section check | Required |  | Reviewed |
| D17 | D17-2 | Meet the day pass condition | Required |  | Reviewed |

## D18 · Timeline 204–212

**Pass evidence**　Fit a text classifier using a training-only vocabulary. Compute one term weight, a cosine similarity and a masked attention output. Explain which distinctions each representation loses.

| Timeline paragraph | Where to verify instruction or practice |
|---|---|
| 204 | D18-1 |
| 205 | D18-2 |
| 206 | D18-2 |
| 207 | D18-2 |
| 208 | D18-2 |
| 209 | D18-1, D18-2 |
| 210 | D18-1, D18-2 |
| 211 | D18-1, D18-2 |
| 212 | D18-1, D18-2 |

### D18-1 · Represent text with counts and phrases

Practice sequence D18.1, D18.P3, D18.P4, D18.P6 · Intermediate · Requires Counts and logarithms

**Quick refresher**　If a term appears in two of eight documents, what number goes inside its inverse-frequency logarithm?

**Reasoning**　The ratio is 8/2 = 4. The natural logarithm of 4 asks what power of e gives 4. It is about 1.386. A term on every page instead gives ln 1 = 0. Rarer terms get greater weight.

#### How can a short sentence become a row of numbers?

Take the sentence “blue birds fly.” Split it into three units called tokens. For this example each token is a word. Choose a vocabulary in a fixed order, such as birds, blue, fly and red. Counting the words gives the row [1, 1, 1, 0].

This representation is called a bag of words because reordering the sentence leaves the counts unchanged. “Dogs chase cats” and “cats chase dogs” reveal the cost of losing order. A bigram records two adjacent tokens together, so “dogs chase” and “cats chase” now occupy different columns.

Some terms appear almost everywhere in a collection and tell us little about which document we are reading. TF-IDF combines how often a term occurs in this document with a weight that falls as more documents contain the term. Count documents containing the term only once each, even if it repeats on a page.

**Quick check**　If a word occurs five times on a single page of a three-page collection, what are its counts?

**Reasoning**　Its raw term frequency on that page is five. Its document frequency across the collection is one.

#### Decide whether you need counts or order

On a compact day use 35 minutes here and 40 for cosine and attention. The 90-minute plan reserves another 15 minutes for corrections. Use longer sessions for implementation and error analysis.

A tokenizer chooses the units you count. A unigram records a token by itself. Bigrams record pairs of adjacent tokens in order. The same idea extends to n-grams, consecutive runs of n tokens. Longer sequences retain more order but leave fewer examples of each pattern.

Term frequency (TF) counts occurrences in one document. Inverse document frequency (IDF) measures how unusual the term is across documents. For document comparison, multiply a term’s raw count by $\ln(N/df)$, where N is the number of training documents and df is the number containing the term. This version of TF-IDF assigns zero weight to any word found everywhere. Fit the vocabulary and document frequencies on training text. A query made entirely of zero-weight terms needs a fallback before you compute cosine.

A bigram language model asks a different question. Given the previous token, what comes next? If “very” precedes red three times and blue once, their estimated probabilities are 3/4 and 1/4. With three possible successors including green, add one to every count. Now the probabilities are 4/7, 2/7 and 1/7. The added mass lets the model handle an unseen transition.

Try counting “helpful” and “not helpful” after removing “not”. Both rows now look identical. Neither logistic regression nor Naive Bayes can recover the missing distinction. Keeping the negation and adding a “not helpful” bigram gives the model a way to recognize the phrase.

**Example**　A document with two copies of a term found on just one of three training pages gets weight 2 ln 3. In a language model with four possible successors and two occurrences of this prefix, an unseen successor gets probability 1/(2+4) after add-one smoothing.

**Outcome and check**　In “red fish” and “blue fish”, calculate the unsmoothed TF-IDF weights for “red” and “fish”. What changes if “red” occurs twice on the same page?

**Check your approach**　Red has weight ln 2 and fish has weight zero. Repeating red on its original page doubles its weight to 2 ln 2. The number of documents containing it has stayed at one.

Python demonstration in [demos.json](src/curriculum/demos.json) under `D18-1`.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D18 | D18-1 | Tokenization | Required | D18.P4 | Reviewed |
| D18 | D18-1 | counts | Required | D18.1 | Reviewed |
| D18 | D18-1 | n-grams | Required | D18.P6, D18.P3 | Reviewed |
| D18 | D18-1 | TF-IDF | Required | D18.1 | Reviewed |
| D18 | D18-1 | smoothing | Required | D18.P3 | Reviewed |
| D18 | D18-1 | language models | Required | D18.P3 | Reviewed |
| D18 | D18-1 | Apply the section check | Required |  | Reviewed |

### D18-2 · Mix contextual evidence

Practice sequence D18.2, D18.3, D18.4, D18.5, D18.P1, D18.P2, D18.P5, D18.P7 · Intermediate · Requires Dot products

**Quick refresher**　What is the dot product of (2,0) and (3,4)? What if the first vector doubles?

**Reasoning**　Multiply matching coordinates and add to get 6. Doubling the first vector gives 12 even though its direction is unchanged. Dividing by both lengths removes this scale effect.

#### How does the surrounding sentence change a word’s meaning?

Compare “the bank approved a loan” with “the river flooded its bank.” A vocabulary lookup can give the word bank the same starting numbers in both sentences. A reader uses the neighbouring words to decide which sense fits.

An embedding represents a token using a short list of learned numbers, a vector. Imagine drawing two such vectors as arrows from the origin. Cosine similarity compares their directions. Arrows pointing the same way score 1 even if one is longer. Perpendicular arrows score zero.

Attention lets a token gather information from others. It computes a relevance score for each allowed token, converts the scores into weights that sum to one, then mixes the information carried by those tokens. This gives the representation of bank a way to reflect loan in one sentence and river in the other.

**Quick check**　Why hide later words when training a next-word predictor?

**Reasoning**　At prediction time those words do not exist yet. Letting the model read them during training would give it clues unavailable when generating text.

#### Give a word a meaning in its sentence

An embedding gives each token a vector. The dot product grows with both alignment and length. Cosine similarity divides by both lengths, so it measures alignment alone for nonzero vectors. The vectors (1,0) and (1,1) have dot product one and lengths one and √2. Their cosine is therefore $1/\sqrt2$.

A fixed embedding gives “bank” the same starting vector in two sentences. Attention can mix in evidence from “loan” or “river”. Think of each query as a request, a key as a description of available evidence, and a value as the content returned. With n tokens and d coordinates per query and key, $QK^\top$ has one row per request and one column per source token.

A sum of d independent terms of variance one has standard deviation √d. Scaling by this factor keeps scores from growing just because vectors are longer. Divide by √d, exponentiate and normalize each row. These weights combine the corresponding value vectors. For next-token prediction, forbid future keys by setting their scores to negative infinity before normalization. A forbidden key then receives zero weight and the allowed keys share the entire mass.

**Example**　For scaled scores 0 and ln 3, the weights are 0.25 and 0.75. With values 2 and 6 the output is 5. Mask the second score before normalization and the output is 2. Zeroing the second value after normalization instead gives 0.5 because the allowed weight is still 0.25.

**Outcome and check**　Keep the scaled scores 0 and ln 3 but swap the values to 6 and 2. Predict the output. If the second token is in the future, what should the output become? Would setting its score to zero work?

**Check your approach**　The scores still give weights 1/4 and 3/4, so the output is 6/4 + 6/4 = 3. Masking the second score with negative infinity leaves weights 1 and 0, giving 6. Replacing it with zero would give equal scores, hence an output of 4. A zero score still contributes exp(0) = 1.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D18 | D18-2 | Embeddings | Required | D18.P7, D18.P5 | Reviewed |
| D18 | D18-2 | cosine | Required |  | Reviewed |
| D18 | D18-2 | context | Required | D18.5 | Reviewed |
| D18 | D18-2 | attention | Required | D18.2 | Reviewed |
| D18 | D18-2 | sparse classifiers | Required | D18.3 | Reviewed |
| D18 | D18-2 | failure analysis | Required | D18.P5 | Reviewed |
| D18 | D18-2 | Causal masking | Required |  | Reviewed |
| D18 | D18-2 | Apply the section check | Required |  | Reviewed |
| D18 | D18-2 | Meet the day pass condition | Required |  | Reviewed |

## D19 · Timeline 221–228

**Pass evidence**　Recreate the final submission from a clean start within the rehearsal budget. Check for shared sources across splits. Report the selected model’s score on both clean and deliberately altered inputs and explain one new error.

| Timeline paragraph | Where to verify instruction or practice |
|---|---|
| 221 | D19-1 |
| 222 | D19-1 |
| 223 | D19-1 |
| 224 | D19-2 |
| 225 | D19-2 |
| 226 | D19-2 |
| 227 | D19-1, D19-2 |
| 228 | D19-1, D19-2 |

### D19-1 · Choose a valid split

Practice sequence D19.1, D19.2, D19.P1, D19.P2, D19.P3 · Intermediate · Requires D17 and D18

**Quick refresher**　What counts as one independent example when a photograph produces five crops or one sentence produces five paraphrases?

**Reasoning**　The original source is the unit you should keep together. Assign the source to a split first and let its variants inherit the same split. Otherwise a familiar detail may make validation look unusually easy.

#### What counts as a genuinely new image or sentence?

Imagine photographing the same ten objects from ten angles each. You now have a hundred files but only ten physical objects. If nearly identical photographs appear on both sides of a split, a model can recognize a scratch on a familiar object and appear unusually capable.

Decide what kind of novelty the evaluation should measure. To recognize new objects, group all views of one object together. For text, several posts could quote a single article or come from the same author. Keep related examples together when that relationship would give away the answer.

After assigning groups, count the examples of each class in each split. A fold missing an entire class cannot tell you how reliably the model finds that class. Compare with a simple rule that always chooses the most common training label.

**Quick check**　Why split before creating extra image variations?

**Reasoning**　A crop and its original share most of their content. Keeping all training variations on the training side prevents a near copy from reaching validation.

#### Decide what the next example will have in common

For vision, several crops of one photo can share a distinctive background. For text, messages from one template can differ only by a name. If these relatives land on both sides of a split, validation may reward recognizing the source. Choose one fresh task and group by the unit you expect to be new, such as subject or template family.

Split the groups before generating crops or learning a vocabulary. Count both examples and distinct groups per class on each side. If one class occurs in just one group, you cannot show both that the model learned from that class and that it transfers to another group of the same class using these data.

Save a simple point of comparison. Try a linear classifier on normalized pixels or training-only word counts. Record clean validation scores and keep the final partition sealed. A richer candidate such as a CNN or a model with character sequences should answer a specific question about errors in the baseline.

**Example**　Nine negatives and one positive let a constant classifier score .9 accuracy with zero positive recall. A group split with no validation positives cannot measure that recall.

**Outcome and check**　Allocate 35 minutes to inspection, 60 to baseline and 90 to a stronger candidate. Write the metric and split rationale before starting.

**Check your approach**　Show one pair of related examples that must stay together. Then report both the majority-class score and a metric that can reveal rare-class failure. If the rare class is absent from validation, state that its recall cannot be measured there.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D19 | D19-1 | Image split | Required | D19.P1 | Reviewed |
| D19 | D19-1 | text split | Required | D19.P2 | Reviewed |
| D19 | D19-1 | class balance | Required | D19.1, D19.P3 | Reviewed |
| D19 | D19-1 | baseline | Required | D19.2, D19.P3 | Reviewed |
| D19 | D19-1 | Apply the section check | Required |  | Reviewed |

### D19-2 · Preserve the selected run

Practice sequence D19.3, D19.4, D19.5, D19.P4, D19.P5, D19.P6 · Intermediate · Requires Held-out evaluation

**Quick refresher**　You choose one of eight settings using the same validation set. Can it also provide an untouched estimate for your final report?

**Reasoning**　Its labels influenced the choice. Keep it as selection evidence and use an independent test set for the final estimate. State the selection rule before opening the test results.

#### What exactly needs to survive when you save a model?

Imagine opening a saved classifier and receiving the numbers [0.9, 0.1]. Which animal did it recognize? The answer depends entirely on what the first column meant during training. The learned weights alone cannot tell the reader how you named that column.

A usable model includes the recipe that converts a raw file into numbers, the learned parameters and the mapping from output positions to labels. For text, changing the order of the vocabulary can change the input before the first calculation. For images, changing the channel order can do the same.

Set aside one known input as a reference. Record its prepared shape, its scores and its decoded label. Reload the saved files in a fresh session and compare each stage. The earliest disagreement narrows the search for the fault.

**Quick check**　The scores match but the animal name changes. What should you inspect first?

**Reasoning**　Compare the saved class order with the order used to decode the scores. The model already reproduced its numerical output.

#### Can another run reproduce your decision?

Use the next 65 minutes for a controlled stress test. Keep the chosen checkpoint fixed and make a second copy of the same validation inputs. Alter only the prescribed fraction of pixels or tokens in that copy. Pair by ID. Count examples that went from correct to wrong and those that changed in the opposite direction. A net score alone hides these changes.

Examine a newly wrong example. Does it belong to a short document, an unusually dark image or a rare class? State one proposed mechanism and what evidence would contradict it. A text containing only unknown terms can become an all-zero count vector. A linear classifier with that input must rely on its intercept.

Reserve 50 minutes to deliver the selected run within the five-hour schedule. Save the preprocessing, class order, seed, model and a few validation IDs with decoded predictions. In a fresh session rebuild the input pipeline and compare both numerical outputs and class names. Matching indices alone cannot detect a changed label map.

**Example**　If image labels [cat,dog] reload alphabetically after training with [dog,cat], both columns reverse. Good validation scores cannot repair this export.

**Outcome and check**　After submission reload and reproduce sample predictions. Inspect errors by class and compare one controlled change on identical examples.

**Check your approach**　A concise technical report gives the split unit and class counts, baseline, one change, clean and stressed scores, cost and a remaining failure. State whether you selected the model before the stress test. A stress score used for tuning needs fresh evidence before it can support a final robustness claim.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D19 | D19-2 | Controlled comparison | Required | D19.3 | Reviewed |
| D19 | D19-2 | checkpoint | Required | D19.P4 | Reviewed |
| D19 | D19-2 | error analysis | Required | D19.4, D19.P5 | Reviewed |
| D19 | D19-2 | artifact | Required | D19.5 | Reviewed |
| D19 | D19-2 | Technical report | Required | D19.P6 | Reviewed |
| D19 | D19-2 | Apply the section check | Required |  | Reviewed |
| D19 | D19-2 | Meet the day pass condition | Required |  | Reviewed |

## D20 · Timeline 231–239

**Pass evidence**　Derive the finite-candidate sample bound and explain why adaptive reuse of labels can break it. Repair that evaluation. Prove the VC dimension of one-direction thresholds by showing both what they can realize and what they cannot.

| Timeline paragraph | Where to verify instruction or practice |
|---|---|
| 231 | D20-1 |
| 232 | D20-1 |
| 233 | D20-2 |
| 234 | D20-2 |
| 235 | D20-2 |
| 236 | D20-1, D20-2 |
| 237 | D20-1 |
| 238 | D20-1, D20-2 |
| 239 | D20-1, D20-2 |

### D20-1 · Bound the gap

Practice sequence D20.1, D20.P5, D20.P6 · Advanced · Requires Expectation and logarithms

**Quick refresher**　A binary classifier makes 3 errors in 20 examples. What is its average zero-one loss? What is ln 1?

**Reasoning**　Count a mistake as 1 and a correct prediction as 0. The sample average is 3/20. The population average is the chance of error on a fresh draw. The natural logarithm reverses exponentiation, so ln 1 = 0 because e to the power 0 is 1.

#### How much should we trust an error rate measured on a sample?

A classifier makes mistakes on two of ten examples. Another test gives 200 mistakes in a thousand examples. Both measured error rates are 20 percent. Intuitively, a single unusual example could change the first result much more than the second.

The average loss on the examples we actually observed is empirical risk. The average we would expect over fresh examples from the population is population risk. We can calculate the first directly. The second is usually unknown, so we ask how likely the two are to differ by more than an amount we care about.

Choose a tolerance ε, perhaps 0.05 for five percentage points of error. Choose a failure probability δ, the maximum chance of exceeding that tolerance that we are prepared to allow. A concentration bound connects these choices to sample size under stated assumptions. Independent examples drawn from the same distribution are central to the calculation below.

**Quick check**　Would copying each of ten examples a hundred times give the same evidence as a thousand independent examples?

**Reasoning**　The copies repeat the same ten outcomes. They add no independent observations, so the larger sample size cannot be used in that bound.

#### How much evidence supports a score?

Population risk is the expected loss on a fresh example. Empirical risk averages losses in the sample you actually observed. A small gap between them is useful only if the fresh examples follow the population you intend to serve.

For squared loss, imagine fitting the same procedure to different training sets at one fixed input. Let m be its mean prediction and t the true mean target. Break the prediction error into the deviation from m, the bias m−t and the target noise. The first and last pieces have mean zero. If fresh noise is independent of training, the cross terms vanish on averaging the square. What remains is model variance, squared bias and noise variance.

Suppose two equally likely fits predict 2 and 6 for a noiseless target of 3. Their mean is 4, squared bias is 1 and variance is 4. Directly averaging the squared errors gives (1+9)/2 = 5. This calculation separates a systematic miss from sensitivity to training data.

For a probability guarantee, change assumptions explicitly. Suppose the loss lies in [0,1] and the n evaluation examples are independent draws from the same distribution (i.i.d.). Ordinary unbounded squared loss does not meet this condition. For a fixed predictor, Hoeffding’s inequality bounds the probability of an absolute risk gap larger than ε by $2e^{-2n\varepsilon^2}$. The factor of two accounts for errors in either direction.

For M candidates fixed independently of the evaluation sample, apply the union bound. Imagine circling the samples where each model misses by more than ε. Adding up the failure probabilities can count an overlap twice, but it cannot undercount the chance of at least one failure. Multiply the single-model bound by M.

All models can share the same evaluation rows. The simultaneous guarantee covers even the model selected from this fixed set. We choose a tolerance ε for the error and a budget δ for the probability of exceeding it. This is the idea behind a probably approximately correct (PAC) guarantee.

**Example**　Require $2M e^{-2n\varepsilon^2}\le\delta$. Divide by 2M, take natural logs and divide by the negative number $-2\varepsilon^2$, reversing the inequality. This yields $n\ge\ln(2M/\delta)/(2\varepsilon^2)$.

**Outcome and check**　For M = 10, δ = 0.05 and ε = 0.1, solve the inequality for n. Explain why searching extra rules after seeing scores changes the calculation.

**Check your approach**　The required count is ln(400)/0.02 ≈ 299.57. Round up to 300. This is a sufficient sample size under the stated assumptions. It is not a minimum that every learning task requires. Searching additional models outside the original set loses that particular guarantee.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D20 | D20-1 | Population risk | Required | D20.P5 | Reviewed |
| D20 | D20-1 | empirical risk | Required | D20.P5 | Reviewed |
| D20 | D20-1 | bias–variance | Required |  | Reviewed |
| D20 | D20-1 | Hoeffding | Required | D20.1 | Reviewed |
| D20 | D20-1 | union bound | Required | D20.1, D20.P6 | Reviewed |
| D20 | D20-1 | PAC | Required | D20.1 | Reviewed |
| D20 | D20-1 | Apply the section check | Required |  | Reviewed |

### D20-2 · Test capacity

Practice sequence D20.2, D20.3, D20.4, D20.5, D20.P1, D20.P2, D20.P3, D20.P4, D20.P7 · Intermediate · Requires Binary labels

**Quick refresher**　Two points can each receive label 0 or 1. How many ways can you label the pair?

**Reasoning**　Choose twice, independently. The four possibilities are 00, 01, 10 and 11. To realize all of them a model family can use a different member for each pattern.

#### How many different patterns can a rule express?

Place two dots on a number line. A classifier puts a cutoff somewhere and predicts one for dots to its right and zero for dots to its left. Move the cutoff from left to right. The predicted pair changes from (1, 1) to (0, 1) to (0, 0).

There are four possible ways to give two dots binary labels. The missing pair is (1, 0). Once the left dot is to the right of the cutoff, the right dot must be there too. No amount of training can make this particular family of rules express the missing pair.

A family shatters a set of points if it can express every labelling of that set, allowing a different rule for each labelling. VC dimension asks for the largest size of a set the family can shatter. It describes flexibility before we choose a particular trained rule.

**Quick check**　Can these thresholds shatter one dot?

**Reasoning**　Yes. Put the cutoff just below the dot to predict one or just above it to predict zero.

#### What can a model express, and what does its score mean?

To shatter a set, a family of classifiers must realize every binary labelling of those same points. The Vapnik–Chervonenkis (VC) dimension is the largest size it can shatter, or infinite if there is no finite limit. Proving a lower bound requires finding one suitable set. Proving an upper bound requires an obstruction that works for every set of the excluded size.

The missing label pattern above rules out any larger set too. If we could shatter three points, we could label any two of them however we liked and give the third an arbitrary label. Restricting that classifier to the pair would contradict the obstruction. This argument works for every larger size. Infinitely many possible cutoff positions still give VC dimension one.

Greater capacity can reduce systematic error while increasing sensitivity to which sample you received. Even perfect classification at one threshold leaves another issue open. Discrimination asks whether positives rank above negatives. Calibration asks whether the predicted chances match observed frequencies.

A claim about future frequencies depends on the sampling process. Repeated examples from the same subject provide less independent evidence than their row count suggests. A change in population can also alter the fraction positive in a score range. Report the count and population behind each bin.

**Example**　The labels are [1,1,0,0]. Compare scores [0.9,0.9,0.2,0.2] and [0.6,0.6,0.4,0.4]. Both rank and classify perfectly at threshold 0.5. In this sample the first model’s scores are closer to each group’s observed positive frequency. Four rows cannot establish future calibration.

**Outcome and check**　Revisit D19. Check observed frequencies within confidence bins. Explain why repeated subjects or a changed population can make those frequencies misleading.

**Check your approach**　For each bin of predicted scores, compare the average predicted probability with the observed fraction positive. Include the number of independent groups. Separate a tiny bin with a noisy estimate from a persistent discrepancy across many independent examples.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D20 | D20-2 | Shattering | Required | D20.2 | Reviewed |
| D20 | D20-2 | VC dimension | Required | D20.2, D20.P4 | Reviewed |
| D20 | D20-2 | capacity | Required | D20.3 | Reviewed |
| D20 | D20-2 | calibration | Required | D20.5 | Reviewed |
| D20 | D20-2 | shift | Required | D20.4, D20.P7 | Reviewed |
| D20 | D20-2 | Calibration and discrimination | Required | D20.P3 | Reviewed |
| D20 | D20-2 | Apply the section check | Required |  | Reviewed |
| D20 | D20-2 | Meet the day pass condition | Required |  | Reviewed |

## D21 · Timeline 242–250

**Pass evidence**　Factor the joint probability, eliminate a hidden variable and check the posterior by enumeration. For two observations, distinguish the final state probabilities from the likelihood of the sequence.

| Timeline paragraph | Where to verify instruction or practice |
|---|---|
| 242 | D21-1 |
| 243 | D21-1 |
| 244 | D21-1 |
| 245 | D21-2 |
| 246 | D21-1, D21-2 |
| 247 | D21-1, D21-2 |
| 248 | D21-1, D21-2 |
| 249 | D21-1 |
| 250 | D21-1, D21-2 |

### D21-1 · Eliminate a hidden variable

Practice sequence D21.1, D21.2, D21.P3, D21.P4, D21.P5, D21.P7 · Advanced · Requires D04 conditional probability

**Quick refresher**　How do you turn a conditional probability into a joint probability?

**Reasoning**　Multiply by the probability of the condition. If P(A) = 0.4 and P(B given A) = 0.75, both happen with probability 0.3. Thinking of 40 A rows out of 100 gives 30 rows where both happen.

#### When can learning one fact change what another fact means?

Imagine a lamp that lights whenever either of two independent switches is on. Before you look at the lamp, learning that the first switch is off tells you nothing about the second. Now suppose you see the lamp glowing. If the first switch is off, the second must be on.

A Bayesian network uses a dot for each uncertain quantity and arrows to show which other quantities enter its probability rule. For the lamp, both arrows point into the same dot. This meeting point is a collider. Observing it can make the incoming variables informative about one another.

To calculate a probability when a switch is hidden, list its possible states. For each state multiply the relevant probabilities along that complete assignment. Add the results for the alternatives compatible with what you observed. This summing away of a hidden variable is the central operation in elimination.

**Quick check**　If both switches are independently on half the time, how often does the lamp glow?

**Reasoning**　Only the off-off combination leaves it dark. That happens one quarter of the time, so the lamp glows three quarters of the time.

#### Read a graph as a recipe for a probability table

In the network A → B, A → C and B → D ← C, draw A first. Draw B and C independently given A, then D given both. Multiplying the probabilities of those choices gives $P(A)P(B\mid A)P(C\mid A)P(D\mid B,C)$. Each local table is a factor. You can enumerate the full distribution by multiplying the appropriate entries for every assignment.

To answer a query, restrict observed variables to their given values. For each hidden variable, multiply all factors containing it and then sum over its possible values. This is variable elimination. For contributions 0.2 × 0.9 and 0.8 × 0.1 the evidence totals 0.26. The first state’s posterior is 0.18/0.26. Adding the factors separately before multiplying would introduce combinations from different hidden states.

Eliminating a binary node joined to three binary neighbours may involve 16 assignments before summation. A binary leaf joined to a single binary neighbour needs only four. The distributive law lets you change the order without changing the answer. Choose an order that avoids large intermediate tables.

For d-separation, inspect each path between the variables of interest. A chain or fork closes at an observed middle node. A collider, where two arrowheads meet, blocks its path unless it or a descendant is observed. If all paths are blocked, the graph guarantees conditional independence. An open path allows dependence but does not force it for every choice of probabilities.

A node’s Markov blanket consists of its parents, its children and the other parents of its children. Once these are observed, the factors involving the node have no other unknown arguments. This is why more distant observations cannot add information about it given its blanket.

**Example**　Let A be a fair bit. Given A, B and C are independent. Each equals 1 with probability 0.8 if A = 1 and 0.2 otherwise. Let D be their OR. D is zero only when both fail. Thus P(D = 1 | A = 1) = 1−0.2² = 0.96, and P(D = 1 | A = 0) = 1−0.8² = 0.36. The equal priors cancel in Bayes’ rule, giving P(A = 1 | D = 1) = 0.96/1.32 = 8/11.

**Outcome and check**　Enumerate all eight A,B,C rows to check. List B’s blanket and track both paths between B and C before and after observing D.

**Check your approach**　B’s blanket is A, D and C. The fork through A is open unless A is observed. The collider through D opens on observing D. For the enumeration, given A = 1 the four B,C probabilities for 00, 01, 10, 11 are 0.04, 0.16, 0.16, 0.64. Reverse these for A = 0 and multiply each row by 0.5. Only 00 fails the OR test.

Python demonstration in [demos.json](src/curriculum/demos.json) under `D21-1`.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D21 | D21-1 | Blankets | Required | D21.P3 | Reviewed |
| D21 | D21-1 | chains | Required | D21.2 | Reviewed |
| D21 | D21-1 | forks | Required | D21.2 | Reviewed |
| D21 | D21-1 | colliders | Required | D21.2, D21.P4 | Reviewed |
| D21 | D21-1 | d-separation | Required | D21.2, D21.P4 | Reviewed |
| D21 | D21-1 | factorization | Required | D21.1, D21.P7 | Reviewed |
| D21 | D21-1 | elimination | Required | D21.4 | Reviewed |
| D21 | D21-1 | enumeration | Required |  | Reviewed |
| D21 | D21-1 | Elimination order | Required | D21.P5 | Reviewed |
| D21 | D21-1 | Apply the section check | Required |  | Reviewed |

### D21-2 · Filter a hidden chain

Practice sequence D21.3, D21.4, D21.5, D21.P1, D21.P2, D21.P6, D21.P8 · Intermediate · Requires Total probability

**Quick refresher**　A hidden state is equally likely to be rainy or dry. A coat appears with probability 0.8 in rain and 0.2 when dry. How often does a coat appear?

**Reasoning**　Add the two disjoint ways to see one. Rain contributes 0.5 × 0.8 and dry contributes 0.5 × 0.2. The sum is 0.5. This total also normalizes the two possibilities after a coat is observed.

#### How do we track something we cannot observe directly?

Suppose you work in a windowless room. Each morning you see whether a colleague carries an umbrella. Rain is the hidden state. The umbrella is an observation that gives imperfect evidence about the weather.

A hidden Markov model separates two questions. How likely is rain today given yesterday’s weather? That is a transition probability. How likely is an umbrella given today’s weather? That is an emission probability. The direction matters because the chance of carrying an umbrella on a wet day is different from the chance of rain on seeing an umbrella.

First predict today’s weather using yesterday’s beliefs and the transition probabilities. Next multiply each possible weather state’s probability by how well it explains today’s observation. Finally divide by the sum so the updated probabilities total one. This repeated update is called filtering.

**Quick check**　If the colleague always carries an umbrella whatever the weather, what changes on seeing one?

**Reasoning**　Both states receive the same multiplier. After normalization the probabilities are exactly the ones you predicted before looking.

#### Keep the hidden state and the evidence separate

In a hidden Markov model (HMM), today’s state depends on yesterday’s state. Today’s observation is drawn from a distribution determined by today’s state. Keep one probability per possible state. That row summarizes your uncertainty after seeing the observations so far.

Predict first. Each old state distributes its probability across its possible successors. Add the incoming contributions for each new state. With a row distribution this is multiplication by the transition matrix, whose rows each sum to one.

Next use the observation. Multiply each predicted probability by the likelihood of the observed symbol in that state. Add the products. This total is the probability of the new observation given the past. Divide by it to recover a state distribution. A zero total means the model gave the observation no support. Check the data and model before dividing.

The probability of the entire observation sequence is the product of the successive totals. Many small factors can round to zero in floating point. Normalize each forward row and add the logarithms of its totals to compute the log likelihood without forming that tiny product.

**Example**　Start with [0.5,0.5]. Likelihoods [0.8,0.2] give weights [0.4,0.1]. Divide by their sum, 0.5, for the posterior [0.8,0.2]. Each state has a 0.75 chance of staying. Tomorrow’s first state can come from staying or switching, so its probability is 0.8 × 0.75 + 0.2 × 0.25 = 0.65. The other gets 0.35. A fresh observation of the same symbol gives weights [0.52,0.07], total 0.59.

**Outcome and check**　Normalize the second row. Verify joint observation probability .5×.59 and explain the difference from the final posterior.

**Check your approach**　The second posterior is (52/59, 7/59). It sums to one and describes the hidden state after both observations. The probability of seeing the two observations in order is 0.5 × 0.59 = 0.295. These answers refer to different events.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D21 | D21-2 | HMM prediction | Required | D21.3, D21.P8 | Reviewed |
| D21 | D21-2 | emission | Required | D21.3 | Reviewed |
| D21 | D21-2 | normalization | Required | D21.3 | Reviewed |
| D21 | D21-2 | likelihood | Required | D21.3 | Reviewed |
| D21 | D21-2 | Underflow | Required | D21.P6 | Reviewed |
| D21 | D21-2 | Apply the section check | Required |  | Reviewed |
| D21 | D21-2 | Meet the day pass condition | Required |  | Reviewed |

## D22 · Timeline 253–260

**Pass evidence**　Check a route against Dijkstra on the same maze. State when a heuristic preserves optimality. Solve the constrained grid, justify each deletion and prove a plan minimal with a matching lower bound.

| Timeline paragraph | Where to verify instruction or practice |
|---|---|
| 253 | D22-1, D22-2 |
| 254 | D22-1, D22-2 |
| 255 | D22-2 |
| 256 | D22-1 |
| 257 | D22-2 |
| 258 | D22-1, D22-2 |
| 259 | D22-1 |
| 260 | D22-1, D22-2 |

### D22-1 · Compare search budgets

Practice sequence D22.1, D22.P3, D22.P5, D22.P8 · Intermediate · Requires D08 frontier

**Quick refresher**　One frontier entry has paid 5 and estimates 2 left. Another has paid 2 and estimates 6 left. Which comes first?

**Reasoning**　Dijkstra compares the amounts already paid and chooses the second. A* adds each estimate and compares 7 with 8, choosing the first. A queue priority is a scheduling decision, not the cost actually paid.

#### What do we give up to search a large maze faster?

Imagine exploring a maze with a notebook. Each unfinished route needs space for its location and cost. A method that keeps every promising alternative may eventually fill the notebook. A method that keeps only the most promising route might throw away the only way around a wall.

Measure three things separately. How expensive was the route found? How many positions did the algorithm expand by examining their neighbours? How many records did it have to store at its busiest moment? A search can be excellent on one measure and disappointing on another.

A beam search keeps a limited number of candidates at each level. Iterative deepening takes another approach. Search within a cost limit, return to the start and try again with a larger limit. It can revisit positions, trading extra computation for a smaller working memory.

**Quick check**　Why give every algorithm the very same generated maze?

**Reasoning**　A different wall layout changes the difficulty. Reusing the layout lets you attribute differences in search effort to how the algorithms explore it.

#### Which routes does the search keep?

For a four-neighbour grid with unit steps, Manhattan distance adds the absolute row and column gaps. A step can close at most one unit of that total, proving consistency. A* uses that estimate with the distance already paid. Dijkstra uses the same cost search with estimate zero. When both are run correctly, compare their optimal costs first and their expansion counts second.

If the queue grows too large, iterative deepening A* (IDA*) performs depth-first searches with a bound on g+h. Cut off paths above the current bound and guard against cycles on the current path. If a pass with limit 6 encounters exceeded values 9, 8 and 11, use 8 next. A limit of 7 would add no reachable nodes. Repeating shallow work saves frontier memory.

Beam search keeps only a fixed number of candidates at each depth. A width-one beam can throw away the only useful detour. Weighted A* instead changes priority. At weight 1.5 a queued state with g = 1 and exact remaining cost 3 has priority 5.5. A goal costing 5 can be chosen before the optimal route costing 4. The weighted priority has lost the lower-bound property.

**Example**　S has neighbours A and B, each one step away. A looks closer but is a dead end. B reaches the goal in two more steps. A width-one beam loses the route. IDA* can recover it by increasing its limit from 2 to 3 if the remaining estimates are admissible.

**Outcome and check**　Generate seeded mazes once. Run both priority searches on each with identical ties. Compare path costs, expansions and unreachable cases.

**Check your approach**　For each fixed maze, compare whether a route exists, its cost and the number of expanded states. Equal costs with different tied paths are acceptable. A disagreement about reachability calls for checking neighbour generation and pruning before comparing speed.

Python demonstration in [demos.json](src/curriculum/demos.json) under `D22-1`.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D22 | D22-1 | A* | Required | D22.1 | Reviewed |
| D22 | D22-1 | Dijkstra | Required | D22.1 | Reviewed |
| D22 | D22-1 | IDA* | Required | D22.P3 | Reviewed |
| D22 | D22-1 | beam search | Required | D22.P5 | Reviewed |
| D22 | D22-1 | seeded maze | Required | D22.3 | Reviewed |
| D22 | D22-1 | Weighted A* | Required | D22.P8 | Reviewed |
| D22 | D22-1 | Apply the section check | Required |  | Reviewed |

### D22-2 · Plan under uncertainty

Practice sequence D22.2, D22.3, D22.4, D22.5, D22.P1, D22.P2, D22.P4, D22.P6, D22.P7, D22.P9 · Advanced · Requires D08 pruning

**Quick refresher**　In a game, two branches can pay 3 or 7. What would justify using 3 rather than an average?

**Reasoning**　A minimizing opponent who can choose freely can force 3. A random event with equal chances gives expected value 5. First identify who or what controls the branch.

#### Who decides what happens after your next move?

Imagine a robot choosing between a short path through a doorway and a longer path around it. The door might be controlled by an opponent, by a random mechanism or by a switch the robot can reach. Each description calls for different reasoning.

Against an opponent who sees your choice and wants the worst for you, evaluate the least favourable response. For a random door with known probabilities, multiply each possible result by its probability and add. If you control the switch, include flipping it as an action and record when that action is allowed.

Drawing the branches makes these assumptions visible. Label each branching point with who or what selects the next branch. Work backward from the outcomes. A choice you control takes the best available value, an adversary takes the worst, and a chance event takes a weighted average when the goal is expected payoff.

**Quick check**　Can an expected value of five arise even if no outcome pays five?

**Reasoning**　Yes. Equal chances of zero and ten average to five. The average describes repeated outcomes, while an individual outcome is still zero or ten.

#### Choose a backup rule that fits the source of uncertainty

Imagine a robot choosing between a safe door worth 4 and a door with prizes 0 and 10. Who chooses the prize behind the second door? An adversary can force 0, so take the safe door. A fair random draw gives an average of 5, so a robot maximizing expected reward should take the risk. In a game, alpha–beta pruning can stop after the adversary reveals 0. A chance node still needs the other outcome or a bound on its contribution.

If the building is too large to map, Monte Carlo tree search (MCTS) samples possible continuations. Select a route by trading off high observed rewards against unexplored doors. Add a new branch, simulate the rest of the trip and update every visited choice. A door tried twice with average reward 5 has total reward 10. A further reward of 2 brings the average to (10+2)/3 = 4. A few trials can miss a rare failure.

Suppose the robot already has a complete route. Hill climbing tries a small change and keeps it if it improves the route. It can stall if every single change is worse but two changes together would help. Restarting from another route can escape this local optimum. A different question is whether a route is legal at all. Use the D08 constraint checks to rule out choices that lack support.

For a planning problem, a STRIPS action lists required facts (preconditions), facts to add and facts to delete. Moving from A to B adds At(B) and deletes At(A). Ignore deletions and both locations remain available. With positive preconditions and goals and nonnegative costs, every original plan still works in this easier problem. Its cheapest plan is a lower bound on the real cost.

**Example**　The robot starts in room A with a key on the floor. The goal requires the door unlocked in B and the robot back in A. Each action costs one. Pick up the key, move to B, unlock, then return. Ignoring deletions lets the robot keep At(A) when moving to B. This relaxed plan costs 3 and misses the real return trip. Its cost is a lower bound.

**Outcome and check**　Suppose the door locks again when the robot leaves room B. Can the original goal still be reached? Then test whether nonempty domains after AC-3 guarantee a solution for three pairwise unequal variables with only two values.

**Check your approach**　Every return to A now deletes the unlocked fact. Unlocking requires being in B, so the two goals cannot hold together. Ignoring deletions would hide the impossibility. In the constraint example each value in {0,1} has a different partner in each adjacent domain. Yet after assigning two different values there is no third one left. Local support alone cannot certify a joint solution.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D22 | D22-2 | Alpha-beta | Required |  | Reviewed |
| D22 | D22-2 | expectimax | Required | D22.2, D22.P9 | Reviewed |
| D22 | D22-2 | MCTS | Required | D22.P6 | Reviewed |
| D22 | D22-2 | optimization heuristics | Required | D22.P7 | Reviewed |
| D22 | D22-2 | AC-3 | Required |  | Reviewed |
| D22 | D22-2 | planning | Required | D22.5 | Reviewed |
| D22 | D22-2 | Delete relaxation | Required | D22.P4 | Reviewed |
| D22 | D22-2 | Apply the section check | Required |  | Reviewed |
| D22 | D22-2 | Meet the day pass condition | Required |  | Reviewed |

## D23 · Timeline 263–271

**Pass evidence**　Save a valid baseline and compare two separate changes on the same rows. Reload the final submission and verify it against the template. Explain how to recover the baseline and check for a repeat of one D12 or D19 error.

| Timeline paragraph | Where to verify instruction or practice |
|---|---|
| 263 | D23-1 |
| 264 | D23-1 |
| 265 | D23-2 |
| 266 | D23-2 |
| 267 | D23-2 |
| 268 | D23-2 |
| 269 | D23-2 |
| 270 | D23-1, D23-2 |
| 271 | D23-1, D23-2 |

### D23-1 · Choose the weakest domain

Practice sequence D23.1, D23.P1, D23.P2, D23.P3 · Intermediate · Requires Prior mock records

**Quick refresher**　Your last two mocks failed in different domains. What evidence would identify one underlying weakness?

**Reasoning**　Compare the first failing operation. If predictions were right before export in both attempts, inspect row alignment and class decoding. With no prior attempts, try a two-row export and a held-out split before choosing a domain.

#### How should you choose a task for a practice round?

Suppose you can build an image classifier quickly but keep losing marks when working with sensor tables. Your next round is a chance to find out exactly where the table workflow breaks down. Choose a task that exposes that difficulty and has an outcome you can verify.

Imagine sensors from several buildings. Each row records a time, a building ID and measurements. The target is the room temperature an hour later. If you want to predict for a new building, a random selection of rows can give away patterns specific to that building.

Write one sentence describing a successful prediction. For example, given measurements available now at a previously unseen building, estimate the next hour’s temperature in degrees. That sentence tells you which inputs are allowed, what must be held apart and which units the errors should use.

**Quick check**　Why keep the building ID even if you exclude it as a model input?

**Reasoning**　You still need it to keep buildings separate during splitting and to check whether the errors concentrate at one site.

#### Translate the brief into a test you can run

Choose the domain where the same lost marks recur. Before selecting an algorithm, finish this sentence. “For each shop, I will use records available by closing time to predict tomorrow’s sales at that shop.” Identify the unit, information cutoff, target and deployment setting in your own version.

For tomorrow’s shop demand the unit is a shop and date. Yesterday’s count is available, tomorrow’s receipts are not. Split chronologically. Use demand on the same weekday last week as a baseline. If a shop lacks history, specify a fallback learned from earlier dates. Count how often that fallback is used.

Write down the metric direction and the exact output columns. Keep an untouched ID list. Before investing in a stronger model, use the baseline to verify the route from raw input through preprocessing to the requested file. A successful fit is only one part of that route.

**Example**　For a new-site sensor task, random rows share site effects. Hold out sites, minimize RMSE and preserve row IDs outside the feature matrix.

**Outcome and check**　Budget 35 minutes for the contract and 55 for a saved, valid baseline. Verify that permuting two IDs fails your export check.

**Check your approach**　A useful test fails for the right reason. Swap two distinct IDs in a copy of the export while keeping row count and prediction range unchanged. The ordered comparison should fail. If order is irrelevant under the actual brief, test that the ID-to-prediction mapping is unchanged instead.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D23 | D23-1 | Weakest domain | Required |  | Reviewed |
| D23 | D23-1 | metric | Required | D23.1, D23.P1 | Reviewed |
| D23 | D23-1 | split | Required | D23.1, D23.P2 | Reviewed |
| D23 | D23-1 | output contract | Required | D23.1, D23.P3 | Reviewed |
| D23 | D23-1 | risks | Required | D23.1, D23.P2 | Reviewed |
| D23 | D23-1 | Apply the section check | Required |  | Reviewed |

### D23-2 · Defend an improvement

Practice sequence D23.2, D23.3, D23.4, D23.5, D23.P4, D23.P5, D23.P6 · Intermediate · Requires Paired predictions

**Quick refresher**　Two models score 80% on the same ten rows. Could the second still have fixed two errors?

**Reasoning**　Yes. If it fixes both old mistakes and breaks two previously correct predictions, the average stays fixed. Join the predictions by row ID and count changes in both directions.

#### How can errors cancel while every prediction is wrong?

Suppose a thermometer reads three degrees too high in one building and three degrees too low in another. With equal numbers of readings, the average signed error is zero. Someone using either thermometer still gets a consistently misleading answer.

For each row subtract the actual temperature from the prediction. A positive residual means the prediction overshot. A negative one means it fell short. Keep the sign when looking for systematic bias, then take absolute values or squares when measuring typical error size.

Group the residuals by building and compare them with a baseline on the same rows. If a new feature reduces error at one site while increasing it elsewhere, inspect what the feature measures at each location. The finding suggests an investigation. It cannot establish the cause by itself.

**Quick check**　What is the root mean squared error for residuals of 3, 3, −3 and −3?

**Reasoning**　Each square is 9. Their mean is 9 and its square root is 3, so the error is three degrees despite the zero signed mean.

#### Which change deserves the credit?

Use 75 minutes for two comparisons against the same saved baseline. Keep the split, seed, metric and IDs fixed. Change one component at a time. If the final candidate combines two changes, measure that combination too. Their gains may interact.

Use the next 70 minutes to understand failures. For a regression, subtract the observed target from the prediction and group these signed residuals by site. Record group sizes and mean absolute error alongside mean residual. For classification, inspect recall by true class and compare examples newly right and newly wrong.

Trace one unexpected answer from raw row to export. A wrong unit calls for a conversion test. An incorrect derivative calls for a numerical check. A leaked split invalidates the comparison and requires new evidence. A compute limit calls for a smaller candidate. A missed deadline calls for an earlier fallback export. Name which repair would have prevented the first failure.

Reserve the final 35 minutes for delivery. Reload the selected artifact and reproduce the output. Prefer the saved valid baseline if the stronger candidate cannot be reproduced. Include the limitation when explaining your choice.

**Example**　At site A two prediction-minus-target errors are +3 and +3. At site B they are −3 and −3. The pooled signed mean is zero, but the model consistently overpredicts at A and underpredicts at B in this sample. RMSE is 3. Report both the direction by site and the overall size. Two examples per site are too few to conclude the pattern will persist.

**Outcome and check**　Reload the chosen model, reproduce the file and explain each changed score. Compare recurring errors with D12 and D19.

**Check your approach**　Compare D12 and D19 by first cause, rather than the name of the model. If the same class-order error occurs in text and images, one check of decoded labels could prevent both. Test it on a deliberately permuted mapping.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D23 | D23-2 | Baseline | Required | D23.2, D23.P4 | Reviewed |
| D23 | D23-2 | isolated changes | Required | D23.3 | Reviewed |
| D23 | D23-2 | residuals | Required | D23.P5 | Reviewed |
| D23 | D23-2 | subgroups | Required | D23.4 | Reviewed |
| D23 | D23-2 | artifact | Required | D23.5 | Reviewed |
| D23 | D23-2 | recurrence | Required |  | Reviewed |
| D23 | D23-2 | Failure classification | Required | D23.P6 | Reviewed |
| D23 | D23-2 | Apply the section check | Required |  | Reviewed |
| D23 | D23-2 | Meet the day pass condition | Required |  | Reviewed |

## D24 · Timeline 274–285

**Pass evidence**　Compute two attention rows and recompute one with a hidden key. Predict a missing reader–book rating. Calculate the gaps in selection rate and recall, explain why they can differ and state a limitation of feature importance.

| Timeline paragraph | Where to verify instruction or practice |
|---|---|
| 274 | D24-1, D24-2 |
| 275 | D24-1, D24-2 |
| 276 | D24-1 |
| 277 | D24-2 |
| 278 | D24-2 |
| 279 | D24-1 |
| 280 | D24-2 |
| 281 | D24-1, D24-2 |
| 282 | D24-2 |
| 283 | D24-1, D24-2 |
| 284 | D24-1, D24-2 |
| 285 | D24-1, D24-2 |

### D24-1 · Scale attention

Practice sequence D24.1, D24.P3, D24.P7, D24.P8 · Advanced · Requires D18 dot products

**Quick refresher**　A query has four coordinates and there are three matching keys. How many scores do you get?

**Reasoning**　Pair the query with each key separately. Four multiply-and-add terms give one dot product. Three keys give three scores. The width controls the work per comparison and the number of keys controls the number of comparisons.

#### What are queries, keys and values actually doing?

Read “The mug fell from the shelf and it broke.” To interpret it, you might look back at mug and shelf and decide which is more relevant. Attention gives a model a way to gather different amounts of information from several words at once.

On D18 you mixed values for one query. Imagine that “it” and “shelf” now ask separate questions about the same two words. Each gets its own budget of one unit of attention. Spending more on “mug” in the first row leaves the second row free to make its own choice.

Sketch a table with the two requests down the left and the two possible sources across the top. Normalize across each row. If instead you normalized the entire table, adding an unrelated request could shrink the first answer even though its evidence had not changed.

**Quick check**　If two keys match equally well and their scalar values are 2 and 8, what is the output?

**Reasoning**　With only those two available, each gets half the weight. The result is 5, even though neither position supplied that value.

#### Build one attention row, then stack the rows

With m queries and n keys of width d, $QK^\top$ has m rows and n columns. Each key needs a matching value. All values share one width, which can differ from d. Two queries looking at three keys with four numbers in each value produce a 2 × 3 weight table and a 2 × 4 output.

Why divide by √d? In a simple model, suppose the d coordinate products are independent with mean zero and variance one. Their sum has variance d and standard deviation √d. Dividing by that standard deviation keeps the typical score scale comparable as the width changes. Otherwise a few large scores can dominate the softmax early in training.

Apply softmax across the n keys separately for each query. The output $\mathrm{softmax}(QK^\top/\sqrt d)V$ has one row per query and one column per value coordinate. For n tokens attending to one another there are n² scores and each dot product costs order d. Doubling sequence length quadruples the number of scores in a dense implementation.

For self-supervision, hide a token and ask an encoder to recover it from context. The target comes from the original sequence. Keep the original token out of the visible inputs. For transfer, reuse that encoder on a labelled task. First freeze it and train only a prediction head. Then try updating part of the encoder. Compare both with a local baseline on identical splits to see whether the earlier training helped.

**Example**　In the code below, both queries have width 4. Divide their raw scores by 2. The first row [0, 2 ln 3] becomes [0, ln 3]. Its exponentials 1 and 3 give weights 1/4 and 3/4. With values 1 and 5 the result is 4. The second query is all zeros. Its scores tie, so it returns the average, 3.

**Outcome and check**　Replace the two scalar values by vectors (1,0) and (5,8). Keep the same queries and keys. Predict both rows of the output before changing V in the code. Then describe a fair test of whether a pretrained encoder helps with few labels.

**Check your approach**　Mix each coordinate with the same weights. Row one is (4,6) because 3/4 of 8 is 6. Row two averages the vectors to give (3,4). The two outputs each have two coordinates. For the transfer test, compare a frozen pretrained encoder and a frozen randomly initialized copy with identical head training, labelled rows and evaluation splits. Use several seeds. An advantage suggests the learned features help on this task.

Python demonstration in [demos.json](src/curriculum/demos.json) under `D24-1`.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D24 | D24-1 | Scaled attention | Required | D24.1, D24.P3 | Reviewed |
| D24 | D24-1 | shapes | Required | D24.1 | Reviewed |
| D24 | D24-1 | cost | Required | D24.1, D24.P7 | Reviewed |
| D24 | D24-1 | self-supervision | Required | D24.5, D24.P8 | Reviewed |
| D24 | D24-1 | transfer | Optional route | D24.5 | Reviewed |
| D24 | D24-1 | Apply the section check | Required |  | Reviewed |

### D24-2 · Check what averages hide

Practice sequence D24.2, D24.3, D24.4, D24.5, D24.P1, D24.P2, D24.P4, D24.P5, D24.P6, D24.P9 · Intermediate · Requires Matrix factors and rates

**Quick refresher**　A reader likes two of five suggested books. There are eight relevant books in all. Which denominator measures coverage of the relevant books?

**Reasoning**　Recall divides by all eight relevant books, giving 2/8. Precision asks about the five suggestions, giving 2/5. A model’s internal dot product ranks books, while these rates evaluate the resulting choices.

#### What might a single performance number hide?

Imagine recommending books from a table where each row is a reader and each column is a book. Most entries are blank. A blank could mean the reader has never seen the book. Treating every blank as dislike would quietly change the meaning of the data.

One approach learns a short vector for each reader and each book. The dot product estimates how well they match. A shared preference can emerge from many ratings even if nobody explicitly labelled a genre. A brand-new reader has no such history, which creates the cold-start problem.

Now evaluate the recommendations. An overall success rate mixes frequent readers with newcomers. Break down the results by available history and count how many relevant books each group actually received. Identical numbers of recommendations can still leave one group missing most of its relevant books.

**Quick check**　Both groups received four recommendations. Does that guarantee equal recall?

**Reasoning**　No. If each group had four relevant books, retrieving four for one group and one for the other gives recalls of 100 percent and 25 percent.

#### What can a recommendation score conceal?

A recommender can give each user and book a short vector of learned preferences or attributes. Their dot product predicts a rating. This is matrix factorization. A new user has no history from which to estimate a personal vector. In this cold-start case compare a popularity fallback with one using permitted metadata. Inspect how each treats newcomers.

The same reading history can train an autoencoder. Encode which books a reader chose as a shorter vector, then decode it to reconstruct the choices. Compare the reconstructed list with the original. A system that remembers popular books could reconstruct most entries yet lose the reader’s one rare interest. Test whether it can rank a held-out book highly.

Suppose recommendations vary wildly with the training sample. Bagging trains models on resampled rows and averages their predictions. If the errors differ, averaging can reduce that variation. If instead all models underrate the same books, consider boosting. Each new model tries to correct the combined prediction so far. Compare on the same held-out readers.

Does a high score depend on popularity? Shuffle that column and measure the score drop. If two columns duplicate popularity, shuffle them together using the same permutation. The drop measures the model’s reliance under this perturbation. It cannot tell you what would happen if you made a book more popular.

To audit outcomes, define the denominator first. Selection rate divides all selected cases by the group size. Recall divides correctly selected positives by the number of actual positives. Equal selection rates can coexist with unequal recall. Report uncertainty for small groups and avoid publishing rare attribute combinations that could identify a person even after names are removed.

**Example**　Reader factors (2,1) and book factors (1,3) predict 2 × 1 + 1 × 3 = 5. Now evaluate recommendations across groups. Out of ten books per group, each group sees four recommendations. Group A has four relevant books and receives three of them. Group B has two relevant books and receives one.

**Outcome and check**　Compare both rates. Explain why feature importance does not establish cause. Report aggregate limitations and avoid exposing private examples or tiny identifiable groups.

**Check your approach**　Selection rates agree at 4/10. The recalls are 3/4 and 1/2. The pooled recall is 4/6, which weights groups by their numbers of relevant books. Averaging the two recalls equally instead gives 5/8. Decide which population your reported metric represents.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D24 | D24-2 | Autoencoder | Required | D24.P6 | Reviewed |
| D24 | D24-2 | factorization | Required | D24.2 | Reviewed |
| D24 | D24-2 | cold start | Required | D24.2, D24.P9 | Reviewed |
| D24 | D24-2 | bagging | Required | D24.P4 | Reviewed |
| D24 | D24-2 | boosting | Required | D24.P4 | Reviewed |
| D24 | D24-2 | interpretability | Required |  | Reviewed |
| D24 | D24-2 | privacy | Required | D24.P5 | Reviewed |
| D24 | D24-2 | fairness | Required | D24.3 | Reviewed |
| D24 | D24-2 | Attribution limits | Required | D24.P5 | Reviewed |
| D24 | D24-2 | Apply the section check | Required |  | Reviewed |
| D24 | D24-2 | Meet the day pass condition | Required |  | Reviewed |

## D25 · Timeline 288–296

**Pass evidence**　For each of three recurring errors, write the rule you replaced and a fresh input that distinguishes the rules. Solve that input without hints before counting the repair as successful.

| Timeline paragraph | Where to verify instruction or practice |
|---|---|
| 288 | D25-1 |
| 289 | D25-2 |
| 290 | D25-2 |
| 291 | D25-2 |
| 292 | D25-2 |
| 293 | D25-1 |
| 294 | D25-2 |
| 295 | D25-2 |
| 296 | D25-1, D25-2 |

### D25-1 · Rank repair opportunities

Practice sequence D25.1, D25.P1, D25.P3 · Intermediate · Requires Error log

**Quick refresher**　Your log lists a wrong gradient, a wrong step and a wrong final prediction. Is that necessarily three weaknesses?

**Reasoning**　Look for the first invalid line. If fixing the derivative repairs the later lines, start with one cause. Try a second calculation with a correct derivative supplied to see whether the update rule is independently fragile.

#### Which mistake is worth fixing first?

Imagine reading three marked solutions. One has the wrong final probability, another has a backwards gradient, and a third predicts the wrong class. These may seem unrelated until you notice that in each case you swapped the meaning of the two class columns.

Work backward from the marked error until you reach the first step that was wrong. Write the skill needed at that step in words you could act on, such as “identify the positive class before indexing the scores.” This makes repeated mistakes easier to recognize across different questions.

Estimate how many marks a successful repair could recover and how much practice it would take. Count each lost mark once, even if an early mistake affected several later lines. A recurring two-mark error can justify more time than an unusual difficult question.

**Quick check**　How would you test the class-column repair?

**Reasoning**　Try an unfamiliar example with the column order reversed. Name the positive label and its column before reading any probability.

#### Repair causes in the order they cost you marks

Trace each lost mark back to the earliest line that would have prevented it. Group those lines by the rule that failed. A shape mismatch in a network and a transposed attention table can share the same cause. Two wrong answers on one page may need entirely different repairs.

Estimate how many marks a successful repair could realistically recover across attempts. If two independent dimension mistakes each cost two marks, their combined value is four. A single three-mark notation slip ranks below them. If one dimension mistake caused several later errors, count each lost mark only once.

Rank the causes by recoverable marks. Select up to three and reconstruct each before opening the reference. Write the incorrect rule you were using, its replacement and a small input on which the two rules disagree. The last step turns an intention to be careful into a testable repair.

**Example**　Three lost signs worth two each outrank one five-mark omission if both are fully recoverable. A sign error in r² may start with reversing the residual but leaving its derivative unchanged.

**Outcome and check**　For each repair, state the rule that failed and choose a small input that would detect it. For squared loss, does changing the sign convention for the residual change the weight gradient?

**Check your approach**　For a residual-sign error, switch from prediction minus target to target minus prediction. The squared loss stays the same. The derivative must change sign in both the residual and its slope, so the final gradient stays the same too.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D25 | D25-1 | Recurring skills | Required | D25.1, D25.P3 | Reviewed |
| D25 | D25-1 | recoverable marks | Required | D25.1 | Reviewed |
| D25 | D25-1 | first error | Required | D25.P1 | Reviewed |
| D25 | D25-1 | Apply the section check | Required |  | Reviewed |

### D25-2 · Retest without cues

Practice sequence D25.2, D25.3, D25.4, D25.P2, D25.P4 · Intermediate · Requires Ranked mistakes

**Quick refresher**　How can a second attempt reveal whether a repair worked?

**Reasoning**　Choose a new input on which the old rule and the corrected rule give different predictions. Write both predictions before calculating. A case where they agree cannot distinguish understanding from a lucky answer.

#### How do you tell understanding from remembering the answer?

Suppose you have just corrected a question about averaging two batches. The worked answer is still vivid. Repeating its numbers immediately may show that you remember the steps, even if the reason for weighting each batch is still unclear.

Rebuild the idea using individual observations. A group of two with mean 3 contributes a total of 6. A group of four with mean 9 contributes 36. Together that makes 42 across six observations, so the mean is 7. Averaging 3 and 9 directly would give the smaller group as much influence as the larger one.

Close the solution and try a version about two classes of different sizes. Change which group has the higher mean. Explain why the combined mean should lie closer to the larger group’s mean before calculating. Return later and repeat the reasoning without a hint.

**Quick check**　When would averaging the two means directly be safe?

**Reasoning**　Equal group sizes give both means equal weight. Equal means also happen to give the same answer regardless of the group sizes.

#### Choose a retest that separates two rules

Suppose a learner averages two batch means and gets the right result. Equal-sized batches cannot tell us whether they counted rows or simply averaged the two numbers. A useful retest changes the batch sizes while keeping the arithmetic easy enough that the method is visible.

Rebuild the rule from individual rows. Recover each batch total by multiplying its mean by its size. Add the totals and divide by the number of rows. Hide the example, change the sizes and explain why each factor belongs. A useful one-line postmortem names the assumption that made the shortcut work before.

Use the same idea for dimensions. Multiplying [4,3] by [3,2] gives [4,2]. Reversing the order makes the inner dimensions 2 and 4 disagree. A test with equal square matrices would never expose that mistake.

On the two-hour plan, use 35 minutes for the audit, 45 for two retests and 40 to start the rebuild. Carry the remaining 20 minutes forward. With 270 minutes, allow 60–75 per skill and consolidate the retests in the remaining block. Keep unfinished work visible.

**Example**　If the original error was averaging batch means equally, reteach by counting rows. Means 2 and 6 with sizes 3 and 1 give (6+6)/4=3.

**Outcome and check**　Hide the example. Keep means 2 and 6 and change the group sizes to 2 and 4 respectively. Predict which mean the result is closer to before you calculate. Apply the same retest principle to your selected repairs.

**Check your approach**　With batch means 2 and 6 and sizes 2 and 4, the overall mean is (4+24)/6 = 14/3. Equal weighting would give 4. The true value must sit closer to 6, because that batch contains twice as many rows.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D25 | D25-2 | Reteaching | Required | D25.P4 | Reviewed |
| D25 | D25-2 | retest | Required | D25.2 | Reviewed |
| D25 | D25-2 | time tradeoff | Required | D25.P2 | Reviewed |
| D25 | D25-2 | Apply the section check | Required |  | Reviewed |
| D25 | D25-2 | Meet the day pass condition | Required |  | Reviewed |

## D26 · Timeline 300–307

**Pass evidence**　Attempt all six tasks. For each attempted proof, identify the assumption supporting its hardest step. Test one sign at a boundary, check dimensions and verify the required response format. Record unfinished steps precisely.

| Timeline paragraph | Where to verify instruction or practice |
|---|---|
| 300 | D26-1 |
| 301 | D26-1 |
| 302 | D26-1 |
| 303 | D26-1 |
| 304 | D26-1 |
| 305 | D26-1 |
| 306 | D26-2 |
| 307 | D26-1, D26-2 |

### D26-1 · Plan five hours

Practice sequence D26.1, D26.2, D26.3, D26.4, D26.5, D26.P1, D26.P2, D26.P3 · Intermediate · Requires D13 triage

**Quick refresher**　A paper has three parts. B requires A, while C is independent. What should you mark on the first read?

**Reasoning**　Draw A → B and circle C as a separate entry point. If A stalls, move to C or state the result of A as an explicit assumption before attempting B. Keep track of the unproved step.

#### How do you make a five-hour paper feel manageable?

When you open a long paper, the first difficult question can absorb as much time as you give it. A short scan gives you a chance to notice that later questions may contain several parts you can already solve. Five hours gives you 300 minutes to distribute.

During the scan, look for an entry point in each problem. Can you define the variables, draw the graph, compute a small example or state a lemma that would settle the rest? Mark independent parts that remain possible even if an earlier proof stalls.

Before leaving a question, write a short note about what you have established and what remains open. For example, “I have a construction of cost 12. I still need a lower bound.” That note will save you from reconstructing the entire attempt when you return.

**Quick check**　If you reserve the last 30 minutes for checking, when should new work stop?

**Reasoning**　At minute 270, or four hours and thirty minutes after the start. Use that boundary when deciding whether to begin another long argument.

#### Plan for the parts you can still solve

Before starting the external rehearsal, choose five or six unseen multipart problems spanning several areas, such as optimization, inference, search, kernels, evaluation and an unfamiliar synthesis. Replace recognized prompts and record the source and marking criteria separately from local attempts.

For a 300-minute paper, spend the first 20 minutes identifying dependencies. Use minutes 20–180 for accessible work, 180–270 for harder arguments and partial results, and the last 30 for checks. Mark the independent parts you can start even when an earlier proof is unfinished.

A question worth 12 marks in 30 minutes averages 2.5 minutes per mark. Ten minutes stuck on a two-mark lemma is a reason to reassess. Write exactly what is missing, state what would follow if it were true and move to an independent part. On returning, a precise missing inequality is easier to attack than an empty page.

**Example**　If a proof blocks a numerical application, mark the lemma as assumed and complete the application conditionally. Return to the lemma during the hard window.

**Outcome and check**　Rehearse marking dependencies on a blank outline. Close all aids before starting the separate five-hour paper.

**Check your approach**　Your outline should distinguish prerequisites from merely adjacent parts. Label the required lemma and its direction. A later calculation can still be checked conditionally, but it cannot retroactively establish the assumption it uses.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D26 | D26-1 | Scan | Required |  | Reviewed |
| D26 | D26-1 | accessible problems | Required | D26.P1 | Reviewed |
| D26 | D26-1 | partial credit | Required | D26.P2 | Reviewed |
| D26 | D26-1 | checking | Required | D26.P3 | Reviewed |
| D26 | D26-1 | Paper assembly | Required |  | Reviewed |
| D26 | D26-1 | Apply the section check | Required |  | Reviewed |

### D26-2 · Diagnose after submission

Practice sequence D26.6, D26.P4, D26.P5, D26.P6 · Intermediate · Requires Submitted argument

**Quick refresher**　A submitted inequality is true at equality. What should you check next?

**Reasoning**　Choose one point on either side of the boundary. For x ≥ 2, both the correct and reversed inequalities accept 2. Values 1 and 3 distinguish them. Then inspect the algebra for a negative multiplier.

#### What should you look for when rereading a proof?

After working on a problem for a long time, it is easy to read what you intended to write. Try reading each line as a claim made by someone else. Identify the rule that permits the move from the previous line.

For example, multiplying an inequality by a negative number reverses its direction. Picture 2 and 5 on a number line. The point 2 is on the left. Reflect both through zero and −2 is now on the right of −5. Multiplication by a negative number includes this reflection.

A quick way to investigate a suspicious answer is to test a value on each side of its boundary in the original statement. If the result disagrees, trace the calculation to the first invalid move. Repair the argument there and follow its consequences through later parts.

**Quick check**　Why is testing only the boundary value weak?

**Reasoning**　Both directions of a non-strict inequality include equality. A point away from the boundary can distinguish the two proposed answers.

#### Audit the first implication you cannot defend

Read each requested subpart beside the line that answers it. Underline the assumptions used in that line. Separate a valid bound from an exact equality and a plausible numerical example from a proof for all allowed inputs.

A quick counterexample can localize a mistake. In deriving a sample-size bound, taking a natural logarithm preserves the inequality on positive inputs. Dividing by a negative coefficient reverses it. Writing those as separate lines makes it easier to see where the direction changed.

After submission, classify each gap by its first cause. A missing premise needs a condition or a counterexample. An invalid implication needs a replacement argument. Arithmetic calls for recomputation. Ambiguous notation needs an explicit definition. Retest that step with changed values before rereading the complete answer.

**Example**　A student divides −2x ≤ −6 by −2 and writes x ≤ 3. At x = 4 the original says −8 ≤ −6, which is true, yet the proposed answer excludes 4. Reversing the direction gives x ≥ 3.

**Outcome and check**　Route gradient signs to D02, proof gaps to D13 and probability notation to D04. Rewrite the first broken line and verify the repair.

**Check your approach**　For a fresh sign test, solve −3x ≤ 12. The result is x ≥ −4. Equality checks only the boundary. Substitute a value on each side to test the direction. The same habit catches a reversed risk bound on D20.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D26 | D26-2 | Assumptions | Required | D26.P4 | Reviewed |
| D26 | D26-2 | notation | Required |  | Reviewed |
| D26 | D26-2 | signs | Required | D26.P5 | Reviewed |
| D26 | D26-2 | justifications | Required | D26.P6 | Reviewed |
| D26 | D26-2 | repair | Required |  | Reviewed |
| D26 | D26-2 | Apply the section check | Required |  | Reviewed |
| D26 | D26-2 | Meet the day pass condition | Required |  | Reviewed |

## D27 · Timeline 310–313

**Pass evidence**　Reconstruct one gradient, one probability calculation and one decision rule without notes. Reproduce a known output from saved files and check the current event instructions and permitted tools.

| Timeline paragraph | Where to verify instruction or practice |
|---|---|
| 310 | D27-1, D27-2 |
| 311 | D27-1, D27-2 |
| 312 | D27-2 |
| 313 | D27-1, D27-2 |

### D27-1 · Recall from first principles

Practice sequence D27.1, D27.P1, D27.P3 · Intermediate · Requires Review history

**Quick refresher**　What should you do if your error log is empty?

**Reasoning**　Try one classification gradient, one conditional probability and one value update from memory. Identify the first step that needs a hint. Use that specific step as the review target.

#### What can you rebuild if a formula slips your mind?

Imagine remembering that Q-learning adjusts an old estimate after a move but forgetting where the learning rate goes. Start with the meaning of the quantities. You have a prediction, a new target and a decision about how far to trust the new evidence.

Suppose the estimate is 4 and the episode ends with reward 2. The target is 2 because there are no more rewards. The correction needed to reach that target is 2 minus 4, which is −2. Taking half the correction gives 4 + 0.5 × (−2) = 3.

Now replace the numbers with names. The new estimate equals the old estimate plus the learning rate times the difference between target and old estimate. Test extreme learning rates. A rate of zero should preserve what you knew. A rate of one should take the new target completely.

**Quick check**　If your formula gives 5 for the halfway update, what went wrong?

**Reasoning**　Five is farther from the target than the starting value. Check whether you subtracted the target from the estimate and moved in the wrong direction.

#### Recall the condition that makes a formula true

Choose up to ten persistent errors. In the first 25 minutes, derive the formulas behind them from their defining operations. A gradient follows a chain of local slopes. A probability divides one compatible weight by the total weight. A value recurrence separates the first reward from the remaining return.

Reconstruct one example from each group. A gradient must have the same shape as its parameter. A probability row must be nonnegative and sum to one. A discounted return must reduce to the immediate reward at γ = 0. These are fast ways to reject an impossible answer. Passing them alone does not prove correctness.

Use 35 minutes on one unresolved proof. State the claim with its quantifiers, try the smallest admissible case and identify the step that remains general. Use a lemma or invariant to justify it, or construct a counterexample if the statement fails. Record the first step you would still need help to reproduce.

**Example**　For a nonterminal Q-learning step let the immediate reward be 2, the discount 0.5 and the best next value 6. The target is 5. Starting at 4 and moving halfway gives 4.5. If the same reward ends the task the target drops to 2 and the update gives 3.

**Outcome and check**　Cover the example. If the best next value doubles, predict what changes in the terminal and continuing updates. Then use the three independent recall checks below to choose a topic to revisit.

**Check your approach**　With a successor value of 12 the continuing target is 2 + 0.5 × 12 = 8. Moving halfway from 4 gives 6. The terminal target stays at 2 and the update stays at 3, because no future rewards can follow the terminal state.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D27 | D27-1 | Persistent errors | Required | D27.P1 | Reviewed |
| D27 | D27-1 | formula derivation | Required | D27.1 | Reviewed |
| D27 | D27-1 | proofs | Required | D27.3, D27.P3 | Reviewed |
| D27 | D27-1 | Apply the section check | Required |  | Reviewed |

### D27-2 · Close the preparation loop

Practice sequence D27.2, D27.3, D27.4, D27.P2, D27.P4 · Introductory · Requires Saved artifacts

**Quick refresher**　You saved a model and a CSV. What else would make a rerun checkable?

**Reasoning**　Keep the preprocessing and class order, a known input, its expected output and the command that produced it. On another run, check this small pair before trusting a large file.

#### What would convince you that you can do this independently?

Imagine sitting down at a fresh computer with your project files and no running notebook. Which steps depend on something you did yesterday? A variable left in memory or a file stored outside the project can make a familiar workflow feel complete until you try to repeat it.

Rehearse a small task from start to finish. Open the input, explain what one row means, create a valid split, fit a simple model and export a prediction. Close the session. Open the result independently and check a known row, the column meanings and the number of predictions.

Do the same for a written argument. Start from the definitions, justify the key step and test a boundary case. Record any point where you needed a hint. That gives you a short, specific review list. Check the current instructions for the actual event before deciding what materials to bring.

**Quick check**　What if the program runs successfully but the known row is wrong?

**Reasoning**　Trace the row through preprocessing, model output and label decoding. A successful run establishes that the instructions executed. The row check tests what they produced.

#### Rehearse one complete handoff

Use 25 minutes to reproduce the sequence split, train, validate, reload and export on a small sample in a fresh project. Compare the restored predictions for known IDs before checking the entire submission. A saved model expecting age then income can accept the reversed columns without any shape error. Save the feature order and the class map with the model.

For theory, distinguish a partial attempt, a correct solution after help and a fresh independent retest. Personal targets include four of five unseen medium proofs, three valid practical artifacts, an unaided training loop and two mock submissions without leakage or format errors. These are preparation goals, not official selection criteria.

Keep the last 5–65 minutes of the 90–150 minute session for light review and logistics. Check the organizers’ current instructions on libraries, hardware, AI assistance, internet access and reference sheets. Confirm travel and meeting arrangements, pack the permitted materials and protect rest.

**Example**　A model may reload successfully while reversed class columns invalidate predictions. Check one known row and the full template order before calling the workflow ready.

**Outcome and check**　Match each unresolved mistake with a theory or practical check. Confirm the schedule, permitted tools, charger, local files and backups. Leave room for official sessions and rest.

**Check your approach**　A useful final list pairs each remaining concern with a small action. For a fragile export, verify a known row and the complete template order. For a fragile proof, state the missing assumption aloud and try a boundary case. Leave major new topics for a later session.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D27 | D27-2 | Readiness | Required | D27.P2 | Reviewed |
| D27 | D27-2 | workflow rehearsal | Required | D27.2, D27.P4 | Reviewed |
| D27 | D27-2 | camp logistics | Required | D27.P2 | Reviewed |
| D27 | D27-2 | Camp rules | Required |  | Reviewed |
| D27 | D27-2 | Apply the section check | Required |  | Reviewed |
| D27 | D27-2 | Meet the day pass condition | Required |  | Reviewed |
