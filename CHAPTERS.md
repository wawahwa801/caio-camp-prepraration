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

##### How can you tell where you got stuck?

During a diagnostic, sketch dependencies between parts. If you cannot finish a lemma needed later, state its precise conclusion as an assumption and continue. This makes the conditional reasoning visible and lets you distinguish one missing idea from several errors.

**Predict**　At x = 3, both sides of x² + 9 ≥ 6x equal 18. What remains to prove?

The inequality for every real x / That equality is possible

**Example**　Put everything on one side. The difference is x² − 6x + 9 = (x − 3)². A real square cannot be negative, so the inequality holds for all real x. The square is zero exactly at 3.

**Common mistake**　Substitution already establishes equality. Try writing the difference as a square to cover every other value.

**Try it**　In a three-part problem, B uses A while C uses only the original data. If A stalls, what can you still prove? Then mark those dependencies on a local diagnostic problem.

**Starting hint**　Draw an arrow only when a later part needs an earlier result. Which part has no incoming arrow?

**Check your approach**　Solve C using the original data. Write “Assuming the result of A…” before B and name the exact result you need. Keep A marked unfinished. On your own diagram, check that every arrow points from a result to a part that actually uses it.

Keep the evidence for each claim. The same habit will help you trace a prediction back to its input.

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

**Quick check**　Both files have two rows and the same IDs in order. What could still be wrong?

**Reasoning**　The predictions could be swapped. If A should receive 80 and B should receive 95, the rows (A, 95) and (B, 80) pass both file checks. Trace one known ID from the model output to the reopened file.

#### Trace a prediction back to its input

Give every row an identity before you transform it. Keep raw inputs unchanged, put the working notebook in its own project and save each mock and submission separately. Try tracing one exported row backwards through the prediction, processed features and original observation. A mismatch anywhere on that path can invalidate a plausible score.

A notebook remembers earlier commands. If cell 2 cleans a table loaded in cell 4, running the cells out of order can make a broken program look complete. Restart with an empty session and run from the top. The first undefined name identifies a dependency. Move the load above the operation that needs it, restart and check the output again.

##### Keep enough evidence to repeat a result

Use an experiment log to answer “What changed?” Record the hypothesis, code and data versions, random seed, split, metric, result and export location. A rise from 0.68 to 0.82 after changing both the model and split leaves two possible explanations. Test the new model on the old split before crediting it with the gain.

Use the error log for a different question. “What should I do differently next time?” Record the problem, first wrong step, marks lost, correction and a fresh test of the same idea. Group repeats by cause to decide what to repair first.

**Predict**　The template asks for IDs 7 then 9. Your file has two rows, 9 then 7. What should you compare next?

The number of rows / The ordered IDs

**Example**　Compare positions. Row one contains 9 where the template expects 7. If you knew the order mattered, inspect the sort or join. If you thought any order worked, revisit how the scorer matches predictions.

**Common mistake**　Both files have length two. Read the first ID in each to expose the mismatch.

**Try it**　You suspect an export sorted the IDs without moving their predictions. Design one two-row test that would fail even though the row count is correct.

**Starting hint**　Start with the larger ID first and give each ID a different prediction. Write the pairs before sorting.

**Check your approach**　Start with (9, 0.8) and (7, 0.2). Sorting whole rows gives (7, 0.2) and (9, 0.8). Sorting just the IDs gives (7, 0.8) and (9, 0.2). Both files pass an ID-order check. Comparing the prediction for ID 7 catches the error.

Record the first check that failed. That gives you a small, specific skill to practise again.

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

Apply the chain rule one link at a time. Squaring has slope 2r. A unit change in w changes the residual by x, so the weight slope is 2rx. A unit change in b changes it by one, giving slope 2r. At x = 3 and r = −2 these slopes are −12 and −4.

##### How do several trips contribute?

A gradient lists each parameter’s slope. Consider two trips of lengths 1 and 3 with residuals 2 and −1. Their weighted sum is 1 × 2 + 3 × (−1) = −1. For mean squared error, multiply by 2 for squaring and divide by 2 for averaging. The longer trip wins. The weight slope is −1.

Put n trips in the rows of X and d features in its columns. Transposing X lets each feature take a dot product with the residuals r. Collecting those sums gives the mean squared error (MSE) gradient $2X^\top r/n$. For half the mean square, drop the factor two.

##### What changes when the target is a class?

Now change the question. Will the delivery be late? Let y be 1 for late and 0 for on time. A score z can be any real number. The sigmoid $p=1/(1+e^{-z})$ converts it to a probability between zero and one. At z = 0 both outcomes are equally likely. Raising z makes the denominator smaller and p larger.

Cross-entropy charges the negative natural logarithm of the probability assigned to the observed outcome. The natural log asks which power of e gives that probability. If y = 1, moving p from 1/2 to 1/4 raises the charge from ln 2 to ln 4. If y = 0, use the probability 1−p instead.

##### How does probability turn into a weight gradient?

Follow just one path first. The slope of ln u is 1/u. For y = 1 the loss is $-\ln p$ with slope −1/p. How fast does p move? Write $u=1+e^{-z}$. Its slope is $-e^{-z}$ and the slope of 1/u with respect to u is $-1/u^2$. Multiplying gives $e^{-z}/u^2=p(1-p)$ because $1-p=e^{-z}/u$.

Multiply the two links. For a late delivery the score slope is $(-1/p)p(1-p)=p-1$. For an on-time delivery the loss is $-\ln(1-p)$ with slope $1/(1-p)$, so the score slope is p. Both cases give p−y. A final link takes us from z back to w. Since z = wx + b, multiply by x.

**Predict**　A model predicts wx + b with x = 3, w = b = 0 and target 1. Which change raises its prediction more?

Add 0.1 to b / Add 0.1 to w

**Example**　Raising w adds three times as much as raising b by the same amount. For squared loss the residual is −1, giving weight slope 2 × (−1) × 3 = −6. For logistic loss p = 0.5, so the slope is (0.5 − 1) × 3 = −1.5. Both favour a small increase.

**Common mistake**　The intercept adds 0.1 once. The weight change acts on all three units of x, adding 0.3.

**Try it**　Reset w = b = 0 and y = 1. At x = 2, find the weight and bias slopes for squared error and logistic cross-entropy. Predict which slopes change at x = 4.

**Starting hint**　Find how the score changes with each parameter. Then multiply each change by the loss slope at that score.

**Check your approach**　At x = 2 the linear prediction is zero. Squared error gives slopes (−4, −2) for (w, b). The logistic probability is 0.5, giving slopes (−1, −0.5). At x = 4 these become (−8, −2) and (−2, −0.5). Only the weight slopes double. With w = 0 the score stays fixed, and increasing b by h still raises it by h.

A slope tells you which way to move. Now decide how far to go without overshooting.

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

A nonzero gradient points uphill most steeply in Euclidean distance. Gradient descent subtracts a multiple of it. For $L(w)=(w-2)^2$, the slope is twice the displacement from 2. Subtracting a quarter of the slope halves the distance. Starting at 1 gives 1.5, then 1.75. With step size 0.001 the first move is only 0.002.

With a whole dataset, full gradient descent computes the mean slope across all rows. Stochastic gradient descent (SGD) estimates it from a randomly chosen row or minibatch. A uniformly sampled batch gives the right average direction in expectation. A particular batch can still push the full loss uphill. Compare the trend over multiple updates.

##### When can a local minimum settle the question?

Connect two points on a loss graph with a straight segment. If the graph never rises above the segment for any pair, the loss is convex. A local minimum must then be global. Otherwise even a short move from that minimum toward a lower point would reduce the loss.

A residual that is linear in the parameters plus a constant is called affine. Its square is convex, and averaging convex losses preserves convexity. Squaring an arbitrary convex function can fail. For $(w^2-1)^2$ the loss at −1 and 1 is zero, but at their midpoint it rises to one.

##### Why might we prefer a smaller weight?

Regularization rewards smaller weights. Adding the L2 penalty $2w^2$ to $(w-3)^2$ gives slope 6w−6, moving the minimum from 3 to 1. The L1 penalty $2|w|$ instead adds 2 to the right-hand slope and subtracts 2 on the left. The minimum becomes 2.

Why can L1 remove a feature entirely? Add the same L1 penalty to $(w-0.5)^2$. Just left of zero the total slope is −3. Just right it is 1. Either way, moving away from zero increases the loss. The best weight is exactly zero.

To check a derivative numerically, evaluate the loss a distance h to either side and divide the difference by 2h. The interval spans both offsets. This centred difference helps catch a missing factor or a reversed sign before training.

**Predict**　At w = 1 the slope of (w − 2)² is −2. Which step size reaches the minimum in one update?

0.5 / 1.5

**Example**　Use new weight = old weight − step size × slope. With step size 0.5, you get 1 − 0.5 × (−2) = 2. With 1.5 you land at 4 and loss rises from 1 to 4. Verify the slope independently using (0.81 − 1.21)/0.2 = −2.

**Common mistake**　The update subtracts a negative slope. A step size of 1.5 moves three units when you need only one.

**Try it**　For L = (w − 2)² + b², draw the contour through (1,1). Take one step of size 0.5 and check the b slope by perturbing b by ±0.1.

**Starting hint**　Write the contour as a distance from its centre. For the slope check, change just one coordinate.

**Check your approach**　At (1,1) the loss is 2, so draw a circle centred at (2,0) with radius √2. The gradient is (−2,2). Subtracting half of it lands at the centre. Holding w = 1 fixed, the centred b slope is (2.21 − 1.81)/0.2 = 2.

When you fit a classifier, ask how changing the loss changes the boundary you learn.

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

A support vector machine (SVM) scores a point by $w\cdot x+b$. Its boundary contains all points scoring zero. Slide along it and the score stays fixed. Your movement has zero dot product with w, so w points across the boundary.

Walk one unit in the direction of a nonzero w. The score rises by $\|w\|$. To travel from score −1 to +1, you must gain two score units. The gap between these parallel planes is therefore $2/\|w\|$.

Code the labels as −1 and +1. Multiplying each score by its label makes correct predictions positive on both sides. On separable data, require every signed score to be at least one. These are the hard-margin constraints. Minimizing $\|w\|^2/2$ now gives the widest allowed gap. The closest points can pin the boundary in place.

##### What if perfect separation is impossible?

If two identical inputs have opposite labels the hard constraints cannot both hold. Give each row an allowance, called slack, equal to its shortfall below one or zero if there is no shortfall. Add $C\sum_i\xi_i$ to the objective. Larger C makes shortfalls more costly. A positive point can have a positive score below one and still use some slack.

Each constraint has a nonnegative multiplier measuring its influence at the optimum. A point safely beyond its margin has multiplier zero. Points with nonzero multipliers are support vectors. In a soft-margin model they can include misclassified points.

**Predict**　A point labelled positive scores 0.5. The boundary is at score 0 and its margin line is at +1. Where is it?

Wrong side of the boundary / Correct side, inside the margin

**Example**　With w = (2,0) and b = −2, score zero means x₁ = 1. At x₁ = 1.25 the score is 0.5. Divide by the weight length 2 to get distance 0.25. Slack measures the shortfall in score units, 1 − 0.5 = 0.5.

**Common mistake**　Use the sign to classify first. Only then compare the signed score with one to measure the shortfall.

**Try it**　With score 2x₁ − 2, draw the lines scoring −1 and +1. Move a positive example from x₁ = 1.25 to 0.75. At which position is it misclassified?

**Starting hint**　Solve once for each margin line. To decide the class, compare the score with zero.

**Check your approach**　The margin lines lie at x₁ = 0.5 and 1.5. At x₁ = 0.75 the positive point scores −0.5 and needs slack 1.5. It now lies on the wrong side of the decision boundary, whereas at 1.25 it was correct with insufficient margin.

A straight margin works here. How could the same rule separate a ring from its centre?

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D03 | D03-1 | Hyperplane | Required | D03.2 | Reviewed |
| D03 | D03-1 | hard margin | Required | D03.P3 | Reviewed |
| D03 | D03-1 | soft margin | Required | D03.P3 | Reviewed |
| D03 | D03-1 | C | Required | D03.3, D03.P3 | Reviewed |
| D03 | D03-1 | support vectors | Required | D03.2 | Reviewed |
| D03 | D03-1 | Apply the section check | Required |  | Reviewed |

### D03-2 · Prove a kernel works

Practice sequence D03.1, D03.P1, D03.2, D03.P4, D03.P5, D03.P6 · Advanced · Requires Constrained minimization and squares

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

##### Can every similarity table be a kernel?

Collect the pairwise values into a Gram matrix. Swapping two arguments leaves a dot product unchanged, so the table must be symmetric. More strongly, for any real coefficients c, the quadratic form $c^\top Kc$ is the squared length of $\sum_i c_i\phi(x_i)$. This property is called positive semidefiniteness (PSD).

To see the equality, expand the squared length as a dot product of the weighted sum with itself. Pair i with j to get one term $c_i c_j K_{ij}$. A single negative result rules out the proposed kernel.

##### A smaller problem with a known answer

Why switch from weights to constraints? First minimize t²/2 subject to t ≥ 2. The unconstrained minimum at zero is forbidden. On the allowed side the smallest cost is 2, attained at t = 2. We can use this known answer to test a new method.

Subtract a nonnegative multiple of the surplus t−2 from the cost. For any allowed t this can only lower the cost. With multiplier 1 the new expression is (t−1)²/2 + 1.5. Even allowing every real t, it never falls below 1.5. That gives a valid lower bound on the original cost.

With multiplier 2 it becomes (t−2)²/2 + 2. This bound reaches 2, exactly the feasible cost. The goal is to choose multipliers that make the lower bound as high as possible.

##### One multiplier for each training example

In the classifier each training row has its own constraint. Write the margin surplus of row i as $s_i=y_i(w\cdot\phi_i+b)-1$. Subtract $\sum_i\alpha_i s_i$ from the hard-margin objective, with every multiplier nonnegative. For feasible weights every surplus is nonnegative, so this expression gives a lower bound after minimizing over w and b. We want the strongest such bound.

Stationarity means setting the derivatives with respect to w and b to zero. The weight derivative gives $w=\sum_i\alpha_i y_i\phi_i$. If the coefficient of b were nonzero, sending b far enough in one direction would drive the expression down without limit. A finite bound therefore requires $\sum_i\alpha_i y_i=0$.

##### Where did the original weights go?

To see the cancellation, collect the terms involving w. They are half its squared length minus its dot product with the weighted sum. That sum now equals w itself. Substitution leaves $\sum_i\alpha_i-\|w\|^2/2$. Expand the squared length using the Gram matrix. The resulting dual objective is $\sum_i\alpha_i-\frac12\sum_{i,j}\alpha_i\alpha_j y_i y_j K_{ij}$.

For the soft margin, each slack variable enters with coefficient $C-\alpha_i$. The surplus constraint has already been absorbed into the expression, but slack must still be nonnegative. A negative coefficient would allow arbitrarily large slack to drive the expression down without limit, so require $\alpha_i\le C$.

After training, substitute w into the prediction rule. The score is $\sum_i\alpha_i y_i K(x_i,x)+b$. Its sign predicts the class. Its magnitude is not a calibrated probability.

**Predict**　The similarity matrix has rows [1,2] and [2,1]. Both diagonals are positive and the matrix is symmetric. Is that enough?

No, test a weighted combination / Yes, those checks suffice

**Example**　For c = (1,−1), the matrix gives Kc = (−1,1). Thus cᵀKc = −2. A true feature map could only give a squared length, $\|\sum_i c_i\phi(x_i)\|^2 \ge 0$. For example, (1 + xz)² passes because it is the dot product of features (1, √2x, x²) and (1, √2z, z²).

**Common mistake**　The diagonal terms contribute 1 + 1. With coefficients 1 and −1, the off-diagonal terms subtract four. That gives a negative result.

**Try it**　On paper, use K(x,z) = (1+xz)² for the numbers −1, 0 and 1. Build the first row and predict the other two. Then open D03.1 for a different task. Its three vectors are (1,0), (0,1) and (1,1). What replaces xz?

**Starting hint**　Pair the first input with each column in turn. For vectors, combine matching coordinates before adding one.

**Check your approach**　Pair −1 with each number to get products 1, 0, −1. Add one before squaring. The rows are [4,1,0], [1,1,1] and [0,1,4]. In D03.1 replace the scalar product xz by the dot product of the two vectors. For instance, the last vector has squared length 2, so its diagonal entry is (1+2)² = 9. A symmetric answer still needs a proof that its quadratic form cannot be negative.

Once a kernel is valid, you still have to choose the scale at which points look similar.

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

Practice sequence D03.3, D03.P2, D03.P7 · Intermediate · Requires Squared distance

**Quick refresher**　How far apart are (1,2) and (4,6)? Which number would you use for squared distance?

**Reasoning**　Subtract coordinate by coordinate to get 3 and 4. The sum of squares is 9 + 16 = 25. The distance is 5. If a formula already asks for squared distance, use 25 directly.

#### How local should an example’s influence be?

Suppose you want to estimate the temperature at a park using nearby weather stations. A station across the road should probably count more than one far away. The choice that matters is how rapidly influence fades with distance.

A radial basis function, or RBF, gives a similarity of 1 at zero distance. As distance grows, similarity falls toward zero. The parameter gamma controls how quickly. With a large gamma even a small move can leave the neighbourhood of a training point. This lets a classifier draw tiny regions around individual examples, including examples that were labelled incorrectly.

There is a second choice. The parameter C controls the cost of violating the margin. Try three choices for gamma and three for C. Pair every gamma with every C to make nine combinations. Give each combination the same training and validation examples, so an easier split cannot make one setting look better.

**Quick check**　Suppose just one feature changes from kilometres to metres. What happens to its contribution to squared Euclidean distance?

**Reasoning**　A difference of 1 becomes 1,000. Its squared contribution grows from 1 to 1,000,000 and can dominate the other features. Fit a scaler on the training fold and reuse those same parameters on validation.

#### Read a grid one comparison at a time

The radial basis function (RBF) kernel assigns similarity $K(x,z)=\exp(-\gamma\|x-z\|^2)$. Equal points have similarity one. At distance $1/\sqrt{\gamma}$ the exponent reaches −1 and the similarity is about 0.37. Increasing gamma makes the same influence fade over a shorter distance.

The classifier sums positive and negative contributions from support vectors. Several nearby positives can create a small positive region even when negative examples surround them. Before interpreting that shape, check the units. A feature measured in thousands can dominate a feature measured in tenths. Learn the scaling from the training rows of each fold.

##### How do we compare settings fairly?

Make a grid of C values down the rows and gamma across the columns. Move across one row to vary locality alone. Move down a column to vary the penalty alone. Keep the validation folds fixed. Rising training accuracy alongside falling validation accuracy suggests the boundary may be fitting individual examples.

**Predict**　Two points are 2 units apart. If γ rises from 0.25 to 1 in an RBF kernel, what happens to their similarity?

It falls / It rises

**Example**　The exponents are −0.25 × 2² = −1 and −1 × 2² = −4. Similarity falls from about 0.368 to 0.018, roughly one twentieth as large. At distance zero, both settings give exp(0) = 1.

**Common mistake**　The exponent is negative. A larger γ makes it more negative at every nonzero distance.

**Try it**　On the D03.3 grid, hold C fixed and compare two γ values first. Record training and validation accuracy. Then choose among all nine settings using the same validation split.

**Starting hint**　Write C beside each row of your results table and γ above each column. Which comparisons vary only γ?

**Check your approach**　Suppose the two settings score 100% and 92% on training, then 81% and 87% on validation. Their gaps are 19 and 5 percentage points. The second wins this pair. Compare its validation accuracy with the other seven before selecting a setting. Save both C and γ with the winning score. Keep the test set untouched.

Compare training and validation together. A tighter fit can make predictions worse on new rows.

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

##### From probability to an average outcome

Expectation is a probability-weighted average. If X is 0 with probability 0.75 and 2 otherwise, its mean is 0.5. Its mean square is 1. Variance measures the mean squared distance from the mean. Expanding the square gives $E[X^2]-E[X]^2$, here 0.75. An indicator takes only 0 and 1, so squaring leaves it unchanged and its variance is p−p².

**Predict**　There are 6 signals from class A and 9 from B. A card shows a signal. Which denominator gives the probability of A?

All 10 cards in A / All 15 signals

**Example**　Inside the signal group, 6 of 15 cards are A, giving 0.4. In the full deck A also has 4 quiet cards and B has 21. Before seeing the signal, A had just 10 of 40 cards, or 0.25.

**Common mistake**　Restrict the deck to what you observed. Starting with the A cards answers the reverse question.

**Try it**　Of the 25 quiet cards, four belong to A. Find P(A given quiet). Then combine that answer with P(A given signal) using the frequencies of quiet and signal cards.

**Starting hint**　Make a two-by-two table. Circle the cards still possible after hearing “quiet” before choosing a denominator.

**Check your approach**　Among quiet cards the probability is 4/25 = 0.16. Weight each conditional probability by how often its group occurs. This gives (15/40)(6/15) + (25/40)(4/25) = 10/40 = 0.25. As a check, count the ten A cards directly.

Keep the odds 6 to 9. A second clue will change them by a factor you can calculate.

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

##### How do we handle a category we have never seen?

Where did those rates come from? A category absent in a small sample would make an entire product zero. Laplace smoothing adds one count for every possible category. For two outcomes, add one to the observed hits and two to the total. For k categories the denominator increases by k.

##### What if the common cause is hidden?

In the fork S ← H → T, both features depend on the hidden class H. Sum the class contributions to remove H. Here $P(S,T)=(4.5+2.25)/40$. Pooling classes can make features dependent even when they are independent within each class.

Reverse the arrows to get a collider A → C ← B. Suppose either switch lights the lamp C. Once you know the lamp is on, learning that A is off tells you B must be on.

**Predict**　A binary feature occurs on 8 of 10 A cards. With add-one smoothing, what is its new denominator?

11 / 12

**Example**　The smoothed rate of T for A is 9/12. For B, 7 hits among 30 become 8/32. The first rate is three times the second. Assuming independence given the class, multiply the signal odds 6/9 by 3. Odds of 2 to 1 give probability 2/3 for A.

**Common mistake**　One count goes to present and one to absent. The total grows by two even though the hit count grows by one.

**Try it**　Remove the T evidence and explain the difference. Draw a fork and a collider. For each, decide what observing the middle node changes.

**Starting hint**　Undo the last likelihood multiplier. Then follow the arrowheads along each three-node path.

**Check your approach**　Removing the evidence about T leaves the signal alone, so the probability of A falls from 2/3 to 6/15. In a fork X ← C → Y, observing C blocks the path. In a collider X → C ← Y, observing C opens the path. For example, if the lamp is on and one switch is off, the other must be on.

Before combining clues in a classifier, ask whether one simply repeats the other.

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

##### What does backward compute?

Follow one scalar through the tensor. A computation graph records which operations connect a parameter to the loss. Autograd follows the links backwards. For a shared bias, each row sends a contribution to the same parameter. The contributions add. If you already took the mean loss, the factor of 1/B has already entered each contribution.

**Predict**　For z = wx + b and loss z², take x = 3, w = 2 and b = −1. Which parameter gets the larger gradient magnitude?

They are equal / The weight

**Example**　First calculate z = 2 × 3 − 1 = 5. Squaring gives a local slope of 2z = 10. A small weight change is multiplied by x = 3, so its gradient is 30. A bias change passes straight through, giving 10. Check these two gradient fields after backward.

**Common mistake**　Both receive the slope of the square, but the path through w also multiplies by x.

**Try it**　One grayscale image has 28 × 28 pixels. Predict the flattened shapes for batches of 1 and 17. A program returns a single vector of length 13,328. Which axis disappeared?

**Starting hint**　Label each axis before flattening. Which axis must still identify a particular image?

**Check your approach**　Expect [1,784] and [17,784]. A single vector of length 13,328 still contains every pixel, but flattening from axis 0 has merged the examples. With one image that mistake can hide behind the correct number of pixels.

Look for those same roles in a layer. Each weight multiplies an input, while each bias adds once.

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

**Quick check**　The same 784-to-64 layer receives sixteen images instead of eight. How many weights and hidden responses does it have now?

**Reasoning**　The layer still stores 784 × 64 = 50,176 weights and 64 biases. Each of the sixteen rows uses those weights, so the hidden output now contains 16 × 64 = 1,024 responses. The final layer will return sixteen rows of ten scores.

#### Follow one label through the network

A Dataset answers an indexing question. Ask for item i and it returns one image and its label, perhaps the integer 7. A DataLoader chooses indices, retrieves pairs and stacks them. A batch of eight gives an image tensor [8,1,28,28] and a target vector [8]. Split the indices first. Shuffle the training indices without breaking the image–label pairs.

PyTorch calls a reusable part of a model a module. Create learnable layers once, in the constructor of an nn.Module. This registers them so the optimizer can find their parameters. Define the route through the layers in forward. Calling model(x) runs that route. Constructing a fresh layer inside forward would lose the weights learned on previous calls.

##### Follow a single image through the layers

Flatten to 784 coordinates. Linear(784,64) computes 64 weighted sums plus biases for each image. ReLU replaces negative responses by zero. Linear(64,10) converts the remaining responses into ten raw scores called logits. Reusing both layers across all rows is what lets an update from one example affect the next.

For label 7, CrossEntropyLoss reads column 7, the eighth column when counting from one. It handles the conversion from logits to log probabilities internally. Passing probabilities into it would normalize twice. Keep the model, inputs and targets on the same device. For the CPU lab, move the model to CPU and keep the returned tensors from x.to("cpu") and y.to("cpu").

**Predict**　Eight images enter a classifier with ten classes. Which output belongs with eight integer labels in PyTorch?

Eight rows of ten scores / Ten rows of eight scores

**Example**　The first layer stores 64 × 784 weights and 64 biases regardless of batch size. The final layer produces [8,10] raw logits. CrossEntropyLoss pairs each row with one integer label from 0 to 9. Applying softmax first would change the loss.

**Common mistake**　Match each label to its image. The first dimension must still count eight examples after the last layer.

**Try it**　Inspect one batch from each of D05.2 (seeded tensors) and D05.3 (FashionMNIST). Compare input shape, target dtype and possible labels. Which layer in the image model would reject 783 features?

**Starting hint**　Print the shapes of the batch and the first layer’s weights. Which dimensions must agree for multiplication?

**Check your approach**　D05.2 uses rows with 20 features and three possible labels (0, 1, 2). D05.3 uses images shaped [B,1,28,28] and ten possible labels (0 through 9). Both use torch.long targets of shape [B]. Flattening the images gives 784 features per row. A row of 783 fails at the first Linear layer expecting 784.

Now that one batch has valid scores and labels, follow the update and decide which weights to keep.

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

One pass through the training examples is an epoch. Call model.train() first. For each ordinary minibatch, clear old gradients with optimizer.zero_grad(), run the model and calculate mean loss. Call loss.backward() to compute gradients. Only optimizer.step() applies them. Inspect a nonzero gradient and its weight before and after that step.

SGD subtracts the learning rate times the gradient. Adam also remembers a smoothed direction and squared magnitude for each coordinate. Compare learning rates with the starting weights and batches fixed. Then try weight decay, which discourages large parameters. Keeping these changes separate makes a failed run easier to interpret.

##### What changes at validation time?

For validation use model.eval() to change the behaviour of layers such as dropout and batch normalization. Use torch.no_grad() to avoid storing a backward graph. To average losses, multiply each batch mean by its row count, sum, then divide by the total row count. This prevents a short final batch from receiving the same influence as a full one.

Save the weights as soon as the validation loss improves. A reference to a live model can follow later updates. Serialize its state or copy the tensors, then load the chosen state into a fresh instance of the same architecture. Compare outputs in evaluation mode on a fixed input before the final test.

**Predict**　Validation losses in order are 0.62, 0.49 and 0.54. Which checkpoint should you reload if lower is better?

Epoch two / Epoch three

**Example**　The smallest loss is 0.49, so save epoch two. The seeded demonstration keeps weights in memory. Check for a finite loss and a [2,10] output. In the FashionMNIST project, save the winning weights to model.pt and load them with weights_only=True.

**Common mistake**　The last weights reflect more updates. Only epoch two achieved the lowest observed validation loss.

**Try it**　In the D05.3 FashionMNIST project, reload model.pt into a fresh copy of the model. Compare its logits with the saved epoch’s logits on the same two images in evaluation mode. If they differ, what should you inspect first?

**Starting hint**　Save the exact two input tensors and a copy of the scores before reloading. Compare one row at a time.

**Check your approach**　Start with the saved weights, the exact input tensors and whether the model is in evaluation mode. Random augmentation or active dropout can change outputs even when the file loads. A successful reload reproduces the same logits to numerical tolerance on the same input. Matching only the winning class is weaker because different scores can give the same winner. A successful shape check on random images says nothing about accuracy on real ones.

Save the recipe as well as the weights. Tomorrow the preprocessing itself will learn from training rows.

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

Even filling a blank can leak information. Suppose missing travel times get the median, the middle value after sorting. Include tomorrow’s journeys and tomorrow can change the value you insert today.

Draw a line at the prediction date. Learn the replacement value on the earlier side, then apply the same value on both sides. In a pipeline, fitting means learning settings like this. Transforming means using the settings you already learned.

**Quick check**　What if the goal is to predict delays on entirely new routes?

**Reasoning**　Keep entire routes out of training for that evaluation. Otherwise the model could recognize a route it has already seen.

#### Fit a recipe that can travel to a new row

What must be new at prediction time? Keep IDs for matching rows and set the target aside. For independent rows, stratification keeps class proportions similar. To predict for new patients, keep each person in one split. For new regions, hold out regions. For forecasts, train on the past. Respect these boundaries before balancing classes.

##### Which rows may teach us the missing value?

Consider training incomes 2, 4 and one missing value. The median of the observed training incomes is 3. Including a held-out income of 100 changes the median to 4. The validation row has now altered a training input even though its label was hidden. This is why the split comes before fitting a transformation.

##### How do the columns meet again?

A ColumnTransformer sends numeric and categorical columns through separate recipes. Fill missing numbers with training medians, then scale for distance models. Give missing categories a label. One-hot encoding makes a column for each known category and marks a match with 1. Join columns in their learned order. Refit the recipe inside each training fold.

**Predict**　The training amounts are 2, 4 and 6. Validation contains 100 and a missing amount. If the pipeline uses median imputation, what fills the gap?

5 / 4

**Example**　The middle training value is 4. Store that number when fitting, then use it unchanged on validation rows. For the next fold, start again with that fold’s training rows. In scikit-learn, fit the pipeline on training data and call predict on held-out data.

**Common mistake**　Including 100 shifts the median to 5 and lets a held-out row influence preparation. Fit on the three training amounts.

**Try it**　Draw raw rows → split → fit branches → concatenate → predictor. Trace a missing amount and an unseen category through validation.

**Starting hint**　Mark each operation as learning a value or applying one. Which of those operations may read validation rows?

**Check your approach**　Use the saved median and scaling parameters for a missing validation amount. With one-hot encoding and handle_unknown set to ignore, a new category produces zeros in that feature’s category block. It must not create a new column or move the others.

Freeze the split and the preprocessing recipe. You can now compare models on exactly the same rows.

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

**Quick check**　Accuracy rises by 0.12 on a fold of 25 cases and falls by 0.10 on a fold of 100. Does the average accuracy improve?

**Reasoning**　Giving the two folds equal weight gives (0.12 − 0.10)/2 = 0.01. By case, the first fold gains three correct predictions and the second loses ten. The combined change is −7/125 = −0.056. State which average answers your question.

#### What would each model have to learn?

Rain alone adds no delay. Rush hour alone adds none. Together they add five minutes. Adding separate effects predicts zero even when both happen. Instead multiply their 0/1 indicators. Only a rainy rush hour gives 1. Give that product weight 5. When many such features overlap, regularization discourages extreme coefficients.

A tree can first split on rain, then ask about rush hour only on the rainy branch. A forest trains many randomized trees and averages predictions or class probabilities. Averaging helps most when the trees make different errors. Boosting builds models in sequence. For squared loss each new tree can learn a correction to the current residuals.

##### What counts as a nearby example?

For a distance baseline, k-nearest neighbours takes a vote among nearby training rows. A support vector machine (SVM) uses the margin learned on D03. Standardize numeric inputs inside each training fold so a feature’s units do not dictate the geometry. Give all candidates identical validation rows and a common metric.

Subtract baseline scores from candidate scores one fold at a time. Gains of +0.12, −0.02 and −0.01 average to +0.03. One split supplies the whole advantage. Check class counts and subgroup errors there. Choosing the winner uses those validation scores, so reserve fresh data to estimate the performance of the selected recipe.

**Predict**　Two equally large folds change by +10 and −4 percentage points. What change should you report on average?

+3 percentage points / +6 percentage points

**Example**　Correct counts move from 70 to 80 out of 100 and from 80 to 76 out of 100. Subtract within each fold, then average. The gain is (0.10 − 0.04)/2 = 0.03. Inspect the second fold before assuming every group benefited.

**Common mistake**　Six is the sum across two folds. Divide by two before reporting a typical change.

**Try it**　One row is missing its amount. Another has the training median. After imputation the values match. What extra feature could tell these rows apart? Test it on matched folds.

**Starting hint**　Pause just before filling the blank. What fact about the original row will disappear?

**Check your approach**　If the median is 20, pair the filled amount with a flag computed before filling. The missing row becomes (20,1) and the observed row (20,0). Refit on identical training folds with and without the flag. Subtract the baseline score on each matching validation fold. A mixture of gains and losses deserves investigation before keeping the feature.

State exactly what your evidence supports. A positive average alone cannot establish improvement for every group.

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

A ⇒ B fails only when A is true and B false. This matches ¬A ∨ B. A clause joins literals (variables or their negations) with OR. Conjunctive normal form (CNF) joins clauses with AND.

To reach CNF, first push negations inward. By De Morgan’s rules, ¬(A ∨ B) means ¬A ∧ ¬B. Then distribute OR over AND. For example, A ∨ (B ∧ C) becomes (A ∨ B) ∧ (A ∨ C).

##### Combining clauses to prove a claim

Resolution combines two clauses with opposite occurrences of a variable. Given A and ¬A ∨ B, the second clause must obtain its truth from B. Add ¬B as the negated goal and resolve once more. Nothing remains in the last clause. An OR with no possible true literal is false, proving that a counterexample is impossible.

**Predict**　Suppose A or B is true, and either A is false or C is true. Which conclusion survives both cases for A?

B and C / B or C

**Example**　If A is true, ¬A ∨ C forces C. If A is false, A ∨ B forces B. Those cases cover every possibility, so B ∨ C follows. Resolution records this result by cancelling the complementary pair A and ¬A.

**Common mistake**　Try A true, B false and C true. Both premises hold even though B fails.

**Try it**　For premises A and A ⇒ B, prove B by refutation. Label each clause as premise, rewrite, negated goal or resolvent. Give an assignment showing why A ⇒ B alone cannot establish B.

**Starting hint**　To disprove entailment, look for a row where the premise holds and the conclusion fails.

**Check your approach**　A and A ⇒ B are premises. Rewrite the rule as ¬A ∨ B. Resolving it with A gives B. For a refutation add ¬B as the negated goal and resolve with B to obtain the empty clause. Without the separate premise A, the assignment A false, B false satisfies the rule while falsifying B.

Next replace a letter with a statement about an object. Keep track of which object the proof concerns.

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

**Predict**　Every bird is an animal and Pip is a bird. Which fact should you add to prove the target by contradiction?

Pip is not an animal / Pip is not a bird

**Example**　Write the rule as ¬Bird(x) ∨ Animal(x). Substitute Pip for x. Resolving with Bird(Pip) leaves Animal(Pip). Resolve this with the negated goal ¬Animal(Pip). The resulting empty clause means there is no way for all the assumptions to hold together.

**Common mistake**　Denying the given fact produces a trivial conflict. Deny the conclusion you actually want to prove.

**Try it**　Use Bird(kiwi), Bird(x) ⇒ Animal(x) and Animal(y) ⇒ NeedsFood(y). Write the two-step proof. Which clause would you add for a refutation?

**Starting hint**　Substitute the individual’s name before using each rule. For refutation, write the opposite of the desired conclusion.

**Check your approach**　Substitute x = kiwi in the first rule to obtain Animal(kiwi). With y = kiwi the second rule gives NeedsFood(kiwi). For a refutation add ¬NeedsFood(kiwi). Resolving that clause with the derived fact yields the empty clause.

Carry the same substitution through every line, just as a search must preserve the identity of a state.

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

Practice sequence D08.1, D08.P1, D08.P2, D08.P5, D08.P7 · Intermediate · Requires Nonnegative edge costs

**Quick refresher**　A route has costs 2, 0 and 5. Could extending it reduce the amount already paid?

**Reasoning**　Its cost is 7. Every permitted next cost is at least zero, so extending the route cannot make it cheaper. A different route to the same place could still cost less. Keep those two claims separate.

#### Which unfinished route deserves attention next?

Imagine a map where each road has a travel time. You know where you started, but the cheapest way to another town may involve several stops. Keep a list of places you have reached and still want to investigate. This list is the frontier.

A direct road to A takes four minutes. Going via B takes one minute per leg. When you explore B, change two things in A’s record together. The best known cost drops to two and the previous stop becomes B.

Dijkstra’s algorithm prioritizes the smallest cost already paid. A* adds an estimate of what remains. This estimate is called a heuristic. A straight-line distance can help estimate remaining road distance because a road cannot be shorter than the straight line between its endpoints.

**Quick check**　Why keep the previous stop as well as the cost?

**Reasoning**　Starting at the goal and following those records backward reconstructs the actual route. A total alone does not identify the roads.

#### Separate the queue key from the best known cost

Keep a table g of the cheapest route found so far to each state. Relaxing an edge means comparing the stored cost with the candidate cost through the current state. On improvement, update the parent and cost and push a fresh queue entry. When an older entry comes out with a worse stored route, discard it.

##### Which route comes out first?

Dijkstra orders the queue by g for nonnegative edge costs. A* orders it by $f=g+h$, where h estimates the remaining cost. A heuristic is admissible when it never exceeds the true remaining cost. Assume h is zero at the goal. A generated goal supplies a candidate. Stop when a current goal entry is removed at minimum priority.

##### Why can we trust a popped state?

Consistency requires $h(u)\le c(u,v)+h(v)$ on every edge. Add g(u) to both sides. The priority computed along this path cannot fall on the next step.

Suppose a cheaper path to the popped state existed. Its first unexpanded point would be waiting with priority at most the cheaper path’s final priority. Both paths end with the same h, so the expensive entry could not come first. With an admissible but inconsistent estimate, reopen a state when its cost improves.

##### How do we reproduce the trace?

Use a fixed tie rule, such as alphabetical order after equal priority. This makes traces reproducible. A different tie rule can change how many states you expand even if the optimal cost stays the same.

**Predict**　A costs 4 directly. Going to B costs 1 and B to A costs 1. Should the first entry for A be final?

No, replace its cost with 2 / Yes, A was discovered first

**Example**　Take h(A) = 2, h(B) = 3 and h(G) = 0. The queue holds A(4,6) and B(1,4), where entries show (cost, priority). B leaves first. Its edge improves A to (2,4). The last edge from A to G costs 3, so the route costs 5.

**Common mistake**　Discovery only gives one route. Add the two edges through B and compare their sum with 4.

**Try it**　Use S → A (4), S → B (1), B → A (1), A → G (3). Set h = 0 and push a new entry on every improvement. List every queue removal, including stale entries. Which entry do you skip and why?

**Starting hint**　Keep the queue and the best cost so far in separate columns. Check the cost again when an entry comes out.

**Check your approach**　With a fresh entry for each improvement, the pop order is S(0), B(1), A(2), A(4), G(5). The second A is stale because its cost 4 exceeds the recorded 2. Discard it without expanding its edges. The route reconstructed from the best costs is S → B → A → G.

Replacing a route was safe because both paths reached A. Next ask when a whole branch can be discarded.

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

Practice sequence D08.2, D08.3, D08.P3, D08.P4, D08.P6, D08.P8 · Intermediate · Requires Min and max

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

##### From skipping moves to ruling out values

In games we prune a choice that cannot improve our score. In a constraint satisfaction problem (CSP) we remove a value that cannot belong to any solution under our current assumptions. The values left for a variable form its domain.

Minimum remaining values (MRV) picks an unassigned variable with the smallest domain. A poor guess there often fails quickly. Forward checking removes incompatible values from neighbouring domains as soon as we make the guess.

##### Can each remaining value find a partner?

Arc consistency also prunes before guessing. A value in X needs at least one compatible value in Y to survive the directed check X against Y. AC-3 maintains a queue of these checks. If Y loses a value, other variables may have lost their only support in Y. Revisit those incoming arcs.

Take A ≠ B and B ≠ C, with A and B initially allowed 1 or 2 and C fixed at 2. B loses 2, so A loses 1. An empty domain proves the branch impossible. Surviving domains still need a joint assignment. When you backtrack, restore every deletion made by that branch.

**Predict**　MAX can already guarantee 6. The next MIN branch contains 4 and a hidden number. Can any hidden number make MAX prefer this branch?

Yes, if it exceeds 6 / No

**Example**　MIN(6,8) guarantees MAX a score of 6. MIN(4,?) can give at most 4. Skip that last leaf. For constraints, try X < Y < Z with domains {1,2,3}. Because Z cannot exceed 3, remove 3 from Y. Now revisit which values X can take.

**Common mistake**　MIN can still choose 4 even if its other option is 100. Compare the best possible branch value with the guarantee.

**Try it**　MAX now examines MIN(4,?) before MIN(6,8). How many leaves must it read? Then give each of X, Y and Z the domain {1,2,3} and justify each deletion needed for X < Y < Z.

**Starting hint**　Write MAX’s best guaranteed value before entering each branch. For the chain, ask which neighbours can support each value.

**Check your approach**　Starting with MIN(4,?) forces you to read both leaves because there is no earlier guarantee. Its value is at most 4. In MIN(6,8), seeing 6 still leaves open a better guarantee, so you must also read 8. That makes four leaves rather than three. For X < Y < Z, first drop 1 from Y and Z because neither could have a smaller neighbour. Drop 3 from X and Y because neither could have a larger neighbour. Now Y can only be 2, so remove 2 from X and Z. The unique assignment is (1,2,3).

For every skipped branch or deleted value, name the bound or constraint that made the decision safe.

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

**Quick check**　What are accuracy, recall and precision for a filter that never flags anything?

**Reasoning**　It gets 90 of 100 messages right, so accuracy is 90%. Recall is 0/10 = 0%. Precision would be 0/0 because there are no flagged messages. If software reports zero, state that convention explicitly.

#### Read several metrics from the same four counts

Put the true class on each row of a confusion matrix and the predicted class on each column. Correct predictions lie on the diagonal. Accuracy divides that diagonal total by the number of examples. For the positive class, precision divides true positives by all predicted positives. Recall divides them by all actual positives.

Call a correctly flagged case a true positive (TP), a false alarm a false positive (FP) and a missed case a false negative (FN). F1 is the harmonic mean of precision and recall. Its denominator counts both the flagged cases and the actual positives. True positives occur in both counts, giving $2TP/(2TP+FP+FN)$.

##### How much should a rare class count?

Treat each class in turn as positive. Macro F1 gives each class equal weight. Weighted F1 uses the number of true examples in each class. If a denominator is zero, disclose the convention used by your code.

##### Which errors appear as the threshold falls?

Lower a classification threshold gradually. Each new positive prediction either catches a real positive or creates a false alarm. Recall cannot fall. Precision can move either way. The receiver operating characteristic (ROC) curve plots recall against the false-positive rate, the fraction of actual negatives flagged. A precision–recall curve instead plots precision against recall.

Area under the ROC curve (AUC) has a useful interpretation. Choose a positive and a negative uniformly. A correct ranking earns one, a tie earns half and a reversal earns zero. The average across all such pairs equals the area.

##### Why does class balance matter?

With ten positives and 990 negatives, catching all ten positives alongside ten false alarms gives recall one and a false-positive rate near 0.01. But only half the alerts are useful. A ranking score such as ROC AUC can obscure this workload. Calibration asks another question. Among comparable cases assigned 0.8, do roughly eight in ten turn out positive?

**Predict**　Ranked labels are positive, negative, positive, negative. How many of the four positive–negative pairs put the positive first?

Two / Three

**Example**　Use scores 0.9 positive, 0.8 negative, 0.7 positive, 0.1 negative. Three wins in four pairs give ROC AUC of 3/4. Average precision follows recall instead. Each positive adds 1/2 to recall. The precisions there are 1 and 2/3, giving (1 + 2/3)/2 = 5/6.

**Common mistake**　The highest positive beats both negatives. The lower positive still beats the last negative.

**Try it**　Use scores 0.9 positive, 0.8 negative, 0.7 positive and 0.1 negative. With threshold 0.6, find each class’s F1. Why can a model that never detects positives still achieve 99% accuracy?

**Starting hint**　Make one confusion table. For the second F1, read it again with the other class as the target.

**Check your approach**　The first three scores predict positive. For positives, two hits, one false alarm and no misses give F1 = 4/5. For negatives, one hit, no false alarms and one miss give F1 = 2/3. In a separate set with 99 negatives and one positive, always predicting negative gets 99 of 100 right and misses the only positive.

You can now measure ranking. Check whether the examples used to measure it resemble future cases.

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

##### What information was available at training time?

Then check selection. Choosing features using every label before cross-validation lets held-out answers influence the model. Use an outer split for assessment. Choose features and tune settings on inner training folds only. Apply the chosen recipe once to the outer held-out rows.

For time series, train on weeks 1–2 to predict week 3, then weeks 1–3 to predict week 4. This is forward chaining. Refit transforms at every cutoff. Only use labels already available then.

Repeatedly missing the same pattern suggests high bias. Large changes across comparable training samples suggest high variance. First check who was tested. A shift in the population can also move the score.

**Predict**　A clinic wants to predict outcomes for new people. Several rows come from each patient. What should stay together?

All rows for a patient / All rows with the same label

**Example**　A model may recognize a returning patient from a measurement pattern. Hold out everyone belonging to the validation group. The same principle applies to labels and time. Select features inside the training fold and exclude information recorded after the prediction date.

**Common mistake**　Stratifying by label can still put the same person in both groups. A model could then recognize them.

**Try it**　For repeated patients, feature selection using all labels and a random split across time, trace the information leak. Predict the likely effect and redraw each evaluation.

**Starting hint**　For each design, name one fact the model would lack at deployment. Trace where it enters training.

**Check your approach**　For new patients, hold out entire patients so the model cannot recognize a familiar person. Select features inside each training fold so held-out labels cannot guide the choice. For forecasting, train on earlier rows and validate on later ones. Each leak can inflate the score. Repeating the comparison measures how much it mattered.

Write down what must be unseen before trusting any comparison, including training curves in later labs.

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

**Quick check**　How much larger is the cross-entropy loss if the first flower is correct instead of the second?

**Reasoning**　The losses are −ln(1/4) and −ln(3/4). Subtracting gives ln(3) ≈ 1.10. The less probable class costs more because the negative logarithm decreases as the assigned probability increases.

#### Why stack two layers?

A multilayer perceptron (MLP) is a network of successive layers. An affine layer multiplies by weights and adds a bias. If you stack two affine layers without an activation, expansion gives $X(W_1W_2)+(b_1W_2+b_2)$. That is still one affine map. Adding hidden units alone would not let this network bend its decision boundary.

ReLU supplies a bend. It passes a positive input through and replaces a negative one with zero. Different inputs can now activate different sets of hidden units. For a batch with B rows, d input features and h hidden units, $XW_1+b_1$ has B rows and h columns. Call the values before ReLU A and those after it H.

##### Turn the hidden responses into a loss

For one binary decision the sigmoid maps a single score to $1/(1+e^{-z})$. For K mutually exclusive classes, compute K logits per row with $Z=HW_2+b_2$. Softmax compares scores within the same row. Normalizing down columns instead would make a prediction depend on other examples in the batch.

Cross-entropy for a single true class is the negative natural logarithm of its predicted probability. A probability near one costs little. Halving that probability adds ln 2 to the loss each time. This is why an extremely confident error can dominate a batch.

**Predict**　A flower produces class scores 0 and ln 3. Before normalizing, which pair of numbers should you use?

0 and 3 / 1 and 3

**Example**　The first weight is 0.5, x = 2 and the biases are zero. ReLU passes 2 × 0.5 = 1, so output weights [0, ln 3] give scores [0, ln 3]. Divide the exponentials 1 and 3 by their total, 4. For class two the loss is −ln(0.75) ≈ 0.288.

**Common mistake**　Softmax exponentiates every score. A score of zero contributes exp(0) = 1 to the denominator.

**Try it**　Keep the first weight at 0.5, zero biases and output weights [0, ln 3]. Change x from 2 to −2. Trace both logits and predict which gradient path closes.

**Starting hint**　Evaluate the hidden input before applying ReLU. Which parameters can still change a logit when the activation is zero?

**Check your approach**　At x = −2, the hidden input is −1, so the single ReLU outputs zero. With zero output biases both logits are zero, giving probabilities 1/2 each. The hidden weight receives no gradient through the closed gate. Output biases can still change.

Keep the probabilities and the hidden value. They are exactly the quantities the backward pass needs.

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

Trace the loss back to one output score. For correct class c, negative log probability simplifies to $L=\ln(\sum_j e^{z_j})-z_c$. The log term contributes $e^{z_k}/\sum_j e^{z_j}$ to the slope for score k. That is the probability of k. Subtract 1 only for the correct class.

Stack the predictions in P. The target matrix Y has a one in each correct column and zeros elsewhere. Averaging the loss over B examples gives the score gradient $G=(P-Y)/B$. Each row sums to zero. This matches the fact that adding a constant to all scores leaves their probabilities unchanged.

##### Which rows contribute to one weight?

Follow the weight connecting hidden unit j to class k. In row i, its effect on the score is $H_{ij}$. Multiply by the score’s loss gradient $G_{ik}$ and sum over rows. This gives entry (j,k) of $H^\top G$. A bias acts on a constant 1, so simply sum G down each column.

##### How does a hidden unit receive credit?

Each hidden unit affects several scores. Add those paths using the original output weights to get $GW_2^\top$. ReLU passes this signal where A was positive. Elsewhere set it to zero, including at the corner by convention. Call the result D. Then $dW_1=X^\top D$. Sum D down each column for the hidden biases.

Saturated sigmoid units create a different obstacle. At output p the derivative is p(1−p), at most 0.25 and just 0.0099 at p = 0.99. Four sigmoid stages on one scalar path with unit weights pass at most 1/256 of an incoming slope. Large weights and multiple paths can change this estimate.

**Predict**　With softmax and cross-entropy, the correct class has probability 0.75. What is the loss slope with respect to that class’s score for one example?

−0.25 / +0.75

**Example**　Subtract the target [0,1] from [0.25,0.75] to get [0.25,−0.25]. Follow both paths back through weights [0, ln 3]. Their sum is 0.25 × 0 − 0.25 × ln 3. The hidden input was positive, so ReLU passes the slope unchanged. Multiply by x = 2 to get −0.5 ln 3.

**Common mistake**　The log of the normalizing sum contributes 0.75. The true score is also subtracted once. Raising it should reduce loss.

**Try it**　For x = 2, zero biases, output weights [0, ln 3] and true class two, perturb the first weight around 0.5 by ±0.00001. Compare your numerical slope with autograd. What explains its sign?

**Starting hint**　Increase the first weight slightly. Track the probability of the true class before considering the sign of the loss change.

**Check your approach**　The correct class has probability 3/4, so its logit slope is 3/4 − 1 = −1/4. The active ReLU passes the factor 2 ln 3 back to the first weight. The product is −(ln 3)/2 ≈ −0.5493. Increasing that weight helps the correct class. Compare autograd with the centred difference in double precision to reduce rounding error.

Check the sign with a small perturbation before trusting an entire matrix of derivatives.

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

**Quick check**　Suppose the second piece is twice as large as the first. Should you still divide each mean loss by two?

**Reasoning**　Weight the means by 1/3 and 2/3 so that every row has the same influence. Keep the parameters fixed through both backward passes. An early optimizer step would evaluate the second gradient at different weights.

#### What survives between batches?

A training step changes two kinds of values. Backward writes gradients into buffers. The optimizer then reads those buffers and changes the parameters. For an ordinary step set train mode, clear gradients, run the forward pass, compute the loss, call backward and finally step. A second backward call adds to what is already in the buffers.

Suppose two consecutive batches would produce slopes 2 and −1 at their respective weights. Leaving the first gradient in place makes the second step use +1. The sign has reversed. To accumulate on purpose, hold weights fixed, clear once, weight each microbatch mean by its fraction of examples, call backward for each and step once at the end.

##### Why can two smaller batches behave differently?

There is another kind of state. Dropout randomly masks training activations. Batch normalization uses batch statistics in training and usually maintains estimates for evaluation. Two small forward passes can produce different activations from one large forward pass. Correcting the average loss alone cannot undo this.

For validation, switch to evaluation mode and disable gradient recording. Keep the same inputs for comparisons. Check a copy of both the weights and running statistics before and after evaluation. Switch back to training mode before the next update.

**Predict**　Two equal-sized pieces of one batch give mean gradients 2 and 6. What should the combined mean gradient be?

8 / 4

**Example**　Weight each piece by its fraction of the total. Half of 2 plus half of 6 gives 4. Two ordinary backward calls without scaling accumulate 8. Even correct scaling may produce different results with batch statistics or dropout.

**Common mistake**　Backward accumulates the two gradients. To optimize a mean, give each equal-sized piece half the weight.

**Try it**　Run validation twice on the same saved batch. Which parameters and running statistics should stay fixed? If the outputs change, isolate the first difference.

**Starting hint**　Compare the input, stored model state and output separately. Which one changes first on a second pass?

**Check your approach**　Weights, biases and batch-normalization running statistics should stay fixed. Use evaluation mode and disable gradient tracking. If weights change, check for an optimizer step. If statistics change, inspect model mode. If only outputs change, try the exact same transformed tensor twice and check for active dropout.

A scaling mistake changes the effective step size. Eliminate it before comparing optimizers.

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

##### How do you distinguish a real improvement from luck?

Repeat with matched seeds. Validation gains of +0.04 and −0.02 average to +0.01. Reporting both prevents the mean from hiding a reversal. Compare checkpoints selected by the same rule and verify that the saved model reproduces its validation predictions.

At the phase checkpoint, name the first missing skill. A correct derivation with a broken implementation needs a small executable test. An implementation that runs but cannot be justified needs a short written argument. Keep recovery work outside the timed rehearsals.

**Predict**　Training loss falls while validation loss rises from 0.4 to 0.7. Which explanation would you investigate first?

Failure to fit training data / Overfitting

**Example**　Start with the checkpoint at validation loss 0.4. Compare its predictions with the later checkpoint on the same inputs in evaluation mode. If both training and validation losses explode immediately instead, try a smaller learning rate.

**Common mistake**　The training loss is improving. Inspect the widening gap and verify that the validation procedure stayed fixed.

**Try it**　Choose one failed skill from the diagnostic. Cover your solution, change one input and retry the first step that failed. What observation would distinguish your new reasoning from the old one?

**Starting hint**　Choose a new input on which the original mistake and your proposed repair predict different outcomes.

**Check your approach**　Suppose the mistake was averaging batch means equally. Keep the means at 2 and 6 but change the batch sizes to 3 and 1. Equal weighting still gives 4, while the four examples give (3 × 2 + 1 × 6)/4 = 3. That difference tests your repair. For a proof gap, revisit D07 and try to construct a counterexample.

Keep the split fixed and save the baseline. That will let you interpret score changes in the first practical mock.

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

For training targets 0, 0 and 9, predict their mean 3 or median 0. The squared errors total 54 versus 81. Absolute errors total 12 versus 9. The mean minimizes squared error. A median minimizes absolute error. Fit these constants on training rows, then score them on held-out rows.

##### How will the baseline be scored?

Root mean squared error (RMSE) restores the target’s units. For errors 1 and 3 it is $\sqrt{(1+9)/2}=\sqrt5$. Lower is better. In classification, higher macro F1 is better and each class counts equally. ROC AUC measures ranking. A constant score ties every pair, earning 0.5 if both classes occur.

Freeze the split unit, feature rules and metric before tuning. Record class frequencies and missing fractions on the development data. A missing value may be informative, but first check whether the fact that it is missing was knowable at the prediction date.

**Predict**　Training targets are 1, 3 and 5. The held-out target is 7. Which constant minimizes training squared error?

4 / 3

**Example**　The training mean is (1 + 3 + 5)/3 = 3. On the held-out row, absolute error is abs(7 − 3) = 4. A column recorded after the outcome might reduce that to zero, but it would be missing when the prediction is needed.

**Common mistake**　The value 4 uses all four rows. Keep the held-out answer out of the fitted constant.

**Try it**　Before rehearsal, build one seeded baseline. Reload its ordered export. What evidence would make you reject the split even if the score looked strong?

**Starting hint**　Write what must be new at prediction time. Check whether the same person, event or outcome already appears in training.

**Check your approach**　A baseline has served its purpose if you can regenerate its predictions, score them with the intended metric and identify one way an apparently better score might be invalid. Check for a repeated group, a future observation or a target-derived column.

Once the baseline works, preserve its predictions and change only one part of the recipe.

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

##### Isolate the change you intend to keep

Ask a narrow question about the strongest workable baseline. Does a missingness indicator help? Hold depth fixed while testing it. Then restore the reference configuration and change only the depth limit. Compare paired differences. An improvement concentrated in one unusual fold deserves a closer look at its groups and missing values.

After selection, refit the complete recipe on the rows the task allows. Freeze the preprocessing along with the predictor. Keep the holdout score separate from the evidence used to select the model. If the more ambitious pipeline cannot produce a verified file before the deadline, keep the valid baseline available.

**Predict**　The template requests IDs 8 then 3. Your rows are (3,20) and (8,40). Which prediction belongs first?

40 / 20

**Example**　Index the predictions by ID. Reading in template order gives (8,40) followed by (3,20). Even if your matched validation RMSE fell from 4 to 3.8, the improvement only reaches the scorer if you preserve those pairs.

**Common mistake**　Sorting only the ID column would leave 20 beside the wrong example. Move each prediction with its ID.

**Try it**　Use the five planned blocks of 25, 45, 75, 90 and 35 minutes. In the final block, reload the saved file. What checks should pass before it replaces your baseline?

**Starting hint**　Pick one row whose prediction you know. Follow its ID from the saved template through a fresh read of the export.

**Check your approach**　Reload the file from disk. Check column names and order, unique expected IDs where required, row count, prediction type and finite values. In a clean session the saved recipe should reproduce predictions on known input rows before you trust its unseen output.

A reliable export keeps each prediction attached to its ID. On Day 13, follow the same ID through cleaning and check which values were available at dispatch.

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

**Pass evidence**　Clean a table without leaking information, design prediction-time features and verify a paired error comparison on held-out depots.

| Timeline paragraph | Where to verify instruction or practice |
|---|---|
| 152 | D13-1 |
| 153 | D13-1 |
| 154 | D13-2 |
| 155 | D13-2 |
| 156 | D13-1, D13-2 |

### D13-1 · Clean a delivery log without leakage

Practice sequence D13.6, D13.7, D13.P7, D13.P9 · Intermediate · Requires D06 · training and validation rows

**Quick refresher**　The complete export contains yesterday’s arrival time. Can the dispatcher use it to predict that same trip at departure?

**Reasoning**　Rewind the row to departure. The arrival has yet to happen. You can use it later to calculate the label, but feeding it into the prediction would reveal the outcome.

#### What could the dispatcher have known?

A customer asks how long a parcel will take. The van is about to leave. You know the planned route, the number of stops and the weather. You can make an estimate now, then compare it with the actual journey later.

An export made at the end of the week puts all those facts in one row. It might even include the final average speed. A model using that speed looks brilliant in testing because someone has already measured how long the trip took.

Draw a line through the moment the van leaves. To the left, list what you can observe. To the right, put what arrives later. Repeat this for each input, including every ingredient of a calculated column. Using information across that line is one form of data leakage.

**Quick check**　The route was planned yesterday but corrected after delivery. Which version belongs in the training row?

**Reasoning**　Use the snapshot available at dispatch. If only the corrected route survives, leave it out until you can reconstruct the original. An early creation date does not guarantee an early value.

#### Turn a messy export into one trustworthy row per prediction

##### Start with a key and a question

Write the prediction in one sentence. “At dispatch, estimate minutes until delivery for each parcel carried by a new courier.” A row now has a meaning. A parcel identifier is its key. The difference between delivery and dispatch times is the target. Both timestamps need compatible time zones and units.

Count rows, distinct keys, missing values and common category spellings before changing anything. Compare the smallest and largest measurements with the units promised by the source. Keep the raw export untouched. Record how many rows each rule changes so you can explain why the cleaned version differs.

##### When two rows disagree

Suppose P7 appears twice. If the export repeated an identical record, keep one. If one entry says 2 km and the other says 20 km, keeping the first makes file order decide reality. Check the source. When you cannot resolve a conflict, set it aside and report which cases you excluded.

##### Which rows should travel together?

Two different parcels can share a courier. If a courier appears on both sides of a random split, a model might recognize familiar routes. To estimate performance on new couriers, assign whole couriers to folds. For next month’s traffic, use earlier dates for training and later dates for validation.

A fold is one turn at holding out part of the data. Choose the split that matches the real question. Then check it directly. For new couriers the intersection of training and validation courier IDs should be empty. Keep these IDs for checking even when you exclude them from the model.

##### Read the units before reading the numbers

“ 800 M ” and “0.8 km” describe the same distance. Trim surrounding spaces, normalize case, separate the number from its unit and convert metres to kilometres. Stripping every letter first would turn 800 metres into 800 kilometres. A fixed conversion such as dividing by 1000 requires no training data.

A question mark, an empty cell and a negative route length need attention. Check the data dictionary for special codes. A negative distance is impossible here. A negative temperature is perfectly plausible. Preserve a reason for each failed conversion. A genuine zero must survive unless the source defines it as a missing code.

##### How can a model use an empty cell?

Imagine three known training distances of 2, 4 and 12 km. A simple replacement for a gap is the median, the middle observed value after sorting. Here it is 4 km. Replacing an unknown value with an estimate is called imputation. It makes a numeric input usable but does not recover the actual distance.

First create a missingness flag. A measured 4 becomes the pair (4, 0). An unknown distance becomes (4, 1). If gaps occur mostly when scanners are overloaded, the flag may help predict delays. If a new depot has different equipment, that relationship can break.

##### Fit the median on each training fold

Learn the median separately inside each training fold. Apply it unchanged to that fold’s validation rows. A held-out value of 100 would change the pooled median to 8. Even without seeing any labels you would have let the evaluation rows influence the fitted rule. If every training value is missing, use a predefined fallback or omit that feature.

##### How much should you trust an extreme value?

A distance of 600 km could be a unit error or a legitimate long journey. Check the original record before removing it. If confirmed, keep a raw copy. Compare a transformation with the original and check long journeys separately. Automatically deleting hard cases can make validation look easier than deployment.

Scaling is another learned transformation. Subtracting the training mean and dividing by the training standard deviation puts measurements on comparable scales. It helps when a method uses distances. For a constant column there is no spread to divide by. Drop it or use a transformer that safely handles zero variance.

##### Give categories stable meanings

A depot is a name. Encoding north, east and west as 1, 2 and 3 would suggest an ordering and equal gaps. One-hot encoding instead gives each category a column. With columns north, east, west, a parcel from east becomes (0, 1, 0). An ordered rating can use ranks if the ordering really carries meaning.

Normalize names with an explicit rule, then learn a vocabulary on the training rows. Freeze its order. Reserve an OTHER column for rare or unseen names and decide how to handle blanks. A new category cannot receive a reliable learned weight merely because you created a new column for it.

##### Test the pipeline on three tricky rows

In a pipeline, the training call learns statistics and column meanings. The validation call only applies them. Check the resulting row count, key order, column order, units and remaining gaps. Make a tiny test containing a new category, a missing value and a real zero. Trace all three before fitting a model.

**Predict**　Training contains 2 km, 6000 m and a blank. Validation contains 100 km. What fills the blank?

6 km / 4 km

**Example**　The training distances are 2 km, 6000 m and one blank. After conversion the observed values are 2 and 6. Their median is halfway between them, so the blank becomes 4 with flag 1. A measured validation distance of 4 km keeps flag 0. A validation gap gets 4 with flag 1, even if the other validation trips are very long.

**Common mistake**　Six is the middle value only if the held-out trip joins the fit. Convert the training units first and average the two middle observations.

**Try it**　Training distances are 500 m, 2 km and ?. Validation distances are 120 km and −4 km. Write the repaired validation pairs and one assertion that would catch a broken cleaning rule.

**Starting hint**　Convert the training distances to kilometres first. Decide which entries are invalid before estimating a replacement.

**Check your approach**　The observed training values are 0.5 and 2 km. Their midpoint is 1.25. Keep (120, 0) pending a unit check and use (1.25, 1) for the invalid negative. Replacing 120 with 200 must leave the fill unchanged. Also check that the two validation keys remain in order.

A clean number can still be a poor description of a route. Next, turn those measurements into features that make useful differences easier to learn.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D13 | D13-1 | Prediction time | Required | D13.6, D13.P8 | Reviewed |
| D13 | D13-1 | Duplicate records | Required | D13.6 | Reviewed |
| D13 | D13-1 | Units and missing values | Required | D13.7, D13.P9 | Reviewed |
| D13 | D13-1 | Categorical encoding | Required | D13.P7 | Reviewed |
| D13 | D13-1 | Apply the section check | Required |  | Reviewed |

### D13-2 · Engineer features and measure their value

Practice sequence D13.8, D13.9, D13.10, D13.P8 · Intermediate · Requires Clean numeric columns and a validation split

**Quick refresher**　How many stops per kilometre are there on a 4 km route with 10 stops?

**Reasoning**　Divide the number of stops by the number of kilometres. The rate is 2.5 stops per kilometre. Multiplying by 4 km returns the original ten stops, which checks both the direction and the units.

#### Why can two equally long routes take different amounts of time?

One van drives 6 km to deliver two parcels. A second drives 6 km and stops at twelve addresses. Every stop takes time to park, walk and scan. A model given only distance must make the same prediction for both vans.

Adding the planned stop count gives the model another fact. Dividing that count by distance gives it a different way to use facts it already has. The first van makes about 0.33 stops per kilometre. The second makes 2. This derived measurement describes how tightly packed the route is.

Feature engineering means choosing or constructing the inputs a model sees. Begin with an explanation of what might change the outcome. Turn that explanation into a measurement, then design a comparison that could show you were wrong.

**Quick check**　Can the model calculate stop density if the driver records the actual stop count only at the end?

**Reasoning**　Use the planned stop count and planned distance available at dispatch. If no count exists then, test a different feature. A good explanation cannot make an unavailable input usable.

#### Choose a transformation that matches the pattern

##### Keep the scale behind a rate

Two stops in 1 km and twenty stops in 10 km both give 2 stops per kilometre. One trip still involves much more work. Start with the original measurements and add density as a candidate. This lets the model use both the amount of work and how closely the stops are spaced.

When distance is zero, a rate has no defined value. Record that fact, leave the ratio missing and apply a training-only fallback. Dividing by a tiny number instead can create an enormous artificial feature. Very short real routes also deserve a check for unstable ratios.

##### Compress a long tail

Suppose most vans carry fewer than ten parcels and a few carry hundreds. A histogram would stretch far to the right. If the first few parcels add the most overhead, try $z=\ln(1+x)$ for a nonnegative count $x$. In Python, log1p computes this directly. Zero stays zero.

Going from 0 to 9 parcels increases the transformed value by $\ln 10$. Going from 9 to 99 adds the same amount because 100 divided by 10 is also 10. A straight line in the transformed count can therefore express diminishing increases in minutes. Check whether this shape fits the problem.

##### What changes when the van fills up?

Another choice is a bin, such as “requires a second van” above a capacity of 40. A binary indicator can describe a sudden jump. Binning alone throws away differences within each bin. Keep the original count when those differences still matter. If you choose boundaries from data, fit them within training folds.

##### Put time on a circle

A raw hour column puts 23 and 0 far apart. Imagine the hand of a 24-hour clock starting at the right and turning counterclockwise. At hour $h$ it has travelled the fraction $h/24$ of a full turn. In radians its angle is $\theta=2\pi h/24$. Use both coordinates $(\cos\theta,\sin\theta)$.

Midnight is (1, 0), 06:00 is (0, 1), noon is (−1, 0) and 18:00 is (0, −1). Either coordinate by itself merges distinct times. The pair keeps nearby times close across midnight. One pair gives a linear model one smooth daily wave. Separate peak-hour indicators may better capture two sharp rush periods.

##### Let one input change another’s effect

Imagine a dry route takes 10 minutes outside rush hour and 15 during it. Rain adds 2 minutes on an empty road. If the effects simply add, a rainy rush-hour trip should take 17 minutes. Suppose it takes 23. Where could those six extra minutes enter a linear model?

Write $r=1$ for rain and $p=1$ for peak traffic, with zero for absence. Multiplying these flags makes $rp$ equal one only when both conditions hold. The model $10+2r+5p+6rp$ fits the four cases. The rain effect is now 2 minutes off peak and 8 at peak. This dependence is called an interaction.

##### Choose one interaction to test

The model still multiplies each input by a weight and adds the results. The new input itself is nonlinear. The same idea lets a squared distance term capture a curve. Adding every possible square and product creates many columns, especially with categories. Start with one hypothesis you can explain.

##### Build history without borrowing future outcomes

A courier’s recent average delivery time might capture local knowledge. For each row, collect only journeys whose outcomes were reported before that dispatch. A van that left earlier might still be on the road. Sort by when the information arrived and test the exact cutoff with a hand-built example.

A category average of the target creates a similar trap. A depot with a single parcel would reveal that parcel’s answer. For independent rows, build training encodings using other folds and fit the final map on training data for validation. Respect group and time restrictions throughout. Use a training fallback for unfamiliar depots.

##### Run a comparison you can interpret

Write a baseline with the cleaned inputs. Freeze the split, model settings and metric. Add one candidate, refit both pipelines on each training fold and predict the very same held-out rows. Keeping the pairs together prevents a change in route difficulty from looking like an improvement in the model.

For delivery time, mean absolute error is $\mathrm{MAE}=\frac{1}{n}\sum_i|y_i-\hat y_i|$. Each row contributes its miss in minutes, regardless of direction. Subtract candidate MAE from baseline MAE within each fold. A positive difference means the new feature reduced error.

Look at individual differences before averaging. Check rare routes, missing readings and new depots. If one fold accounts for the whole gain, find out why. Repeated experiments can tune you to the validation set. Freeze the final choices before assessing them once on untouched data.

**Predict**　At one depot MAE changes from 4 to 5 minutes. What gain should you report?

−1 minute / +1 minute

**Example**　Three equally sized depots have baseline errors of 6, 4 and 5 minutes. With the feature they become 4, 5 and 3. The gains are 2, −1 and 2 minutes, averaging one minute. The second depot got worse. Check its input quality and route mix before recommending a rollout.

**Common mistake**　Gain is baseline error minus new error. A larger error means the candidate made this depot worse.

**Try it**　An experiment adds a log count and a rush-hour interaction while changing the model and split. Validation error falls by two minutes. Design a smaller experiment that isolates the interaction.

**Starting hint**　Write down both recipes side by side. Cross out every difference except the feature you want to test.

**Check your approach**　Keep a fixed split and a fixed model. Fit both versions with the same raw inputs and logged count. Add only the product to the second. Compare the two errors on each held-out group. To test whether the log matters too, repeat the pair without it.

Distance also depends on representation. In clustering, changing the units of one feature can change which points end up together.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D13 | D13-2 | Rates and transformations | Required | D13.8 | Reviewed |
| D13 | D13-2 | Cyclic time | Required | D13.8 | Reviewed |
| D13 | D13-2 | Interactions | Required | D13.9 | Reviewed |
| D13 | D13-2 | Paired validation | Required | D13.9, D13.10 | Reviewed |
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

Practice sequence D14.1, D14.P4, D14.P8, D14.P10 · Intermediate · Requires Squared distance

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

##### What actually gets smaller after a move?

Start with points 0, 2 and 8 and centres 0 and 8. The first group contains 0 and 2. Moving its centre to 1 cuts its squared error from 4 to 2. Neither step can increase SSE. Different starts can still settle at different costs, so compare several starts on the same scale.

**Predict**　For 0, 2, 3 and 9 the initial centres are 0 and 4. Ties go left. After one update the centres are 1 and 6. Which centre gets 3 now?

The left centre / The right centre

**Example**　Initially [0,2] and [3,9] have means 1 and 6. Their midpoint is 3.5, so 3 moves left. The new means are 5/3 and 9. Their midpoint is 16/3. No point crosses this time, so the assignments are stable.

**Common mistake**　Recompute distances after moving the centres. Three is now two units from 1 and three from 6.

**Try it**　Use [0,2,3,9], initial centres 0 and 4, and send ties left. Draw the first two boundaries. What happens if every point and centre is multiplied by 100? What if only one of several features changes scale?

**Starting hint**　Mark the midpoint before moving either centre. After assigning every point, recompute both means together.

**Check your approach**　The first boundary is (0 + 4)/2 = 2. Sending the tie left gives groups [0,2] and [3,9], with means 1 and 6. Their boundary is 3.5, so 3 moves left. Scaling everything by 100 moves the boundaries to 200 and 350 without changing assignments. Scaling just one feature can change which centre is closest.

A point near the dividing line changes groups abruptly. How could you keep track of uncertainty about that assignment?

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D14 | D14-1 | Distance | Required | D14.1 | Reviewed |
| D14 | D14-1 | scaling | Required | D14.P4 | Reviewed |
| D14 | D14-1 | SSE | Required | D14.1, D14.P10, D14.P8 | Reviewed |
| D14 | D14-1 | centroids | Required | D14.1, D14.P10, D14.P8 | Reviewed |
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

Which machine filled the bag? Its hidden label has prior probability $\pi_k$ for machine k. The density $f_k(x)$ measures probability per unit of weight near x. For a narrow interval of width h, machine k assigns it probability approximately $f_k(x)h$.

Expectation–maximization (EM) alternates between estimating memberships and updating the machines. In the E-step, apply Bayes’ rule. Divide each $\pi_k f_k(x)$ by the sum across machines. The common width h cancels. Contributions 0.06 and 0.02 give responsibilities 0.75 and 0.25. Each row sums to one because exactly one machine filled the bag.

##### How far should each centre move?

In the maximization step, read down a column. For fixed Gaussian variance the new mean minimizes $\sum_i r_i(x_i-\mu)^2$. Setting its derivative to zero gives $\mu=\sum_i r_i x_i/\sum_i r_i$. A bag with responsibility 0.75 supplies three quarters of its value to the numerator and three quarters of a count to the denominator. Update both means from the same table.

##### Where does the exponential come from?

Both machines have prior 0.5 and variance 4, so their density factors are proportional to $e^{-(x-\mu)^2/8}$. The 8 is twice the variance. Divide both contributions by the first to get its share $r=1/(1+\exp(((x-a)^2-(x-b)^2)/8))$. Here a and b are the current means. Only these means change.

The likelihood multiplies the densities assigned to all the observed bags. Each exact EM iteration preserves or increases this product. Different initial means can still lead to different local optima. Compare several starts. The optional derivation below explains the guarantee.

**Predict**　A bag is exactly on target, so its deviation x is 0. Two equally likely Gaussian machines have mean deviations 0 and 4, both with variance 4. What share goes to the first machine?

More than half but less than one / Exactly one

**Example**　Variance 4 gives a denominator of 2 × 4 = 8 in the exponent. At x = 0 the squared distances to the means are 0 and 16. Dividing by the first contribution leaves exp(−16/8) for the second. Their relative sizes are 1 and exp(−2). The first share is 1/(1 + exp(−2)) ≈ 0.881. Across 0, 1, 4 and 5 the weighted total is about 1.445 and the effective count is 1.77848. Divide before rounding to get 0.81249.

**Common mistake**　The second Gaussian still assigns positive density near zero. Both machines contribute to the denominator.

**Try it**　Use 0, 1, 4 and 5 with means 0 and 4, equal priors and variance 4. After updating both means, which observation changes its first-machine responsibility most? Compare with the trace.

**Starting hint**　Subtract the two first-machine shares for each observation. Compare the sizes of the changes regardless of direction.

**Check your approach**　Compare the first-machine entries in the two columns of the trace. At x = 4 the first share changes from about 0.1192 to 0.2197, the largest movement. It stays below one half, so hard assignment hides the change. Before updating the means, check that the two columns’ effective counts sum to four.

Keep both responsibilities when clusters overlap. Next compare what happens when the groups curve around one another.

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

**Quick check**　Keep the minimum neighbour count fixed. If the radius grows until every point can reach every other point directly, what happens?

**Reasoning**　If there are enough points to meet the minimum, every point is now a core point and all belong to one cluster. If even the whole dataset is too small to meet the minimum, every point stays noise.

#### Can a cluster bend around another one?

Use identical points and axes in all three plots. Two K-means centres divide the plane along a straight perpendicular bisector. A full-covariance Gaussian mixture can stretch and tilt its ellipses and express uncertainty near overlaps. Neither a centre nor an ellipse follows a thin crescent well.

##### Find neighbours along a curve

DBSCAN asks where a path can travel through dense neighbourhoods. Draw a radius ε around each point. A point is core if its neighbourhood contains at least the chosen minimum count, including itself here. Connect core points within ε. Each connected component forms the backbone of a cluster.

A non-core point within reach of a core point is a border point. It can join a cluster but cannot join two core components together. A border shared by two components may be assigned according to traversal order. Anything left is noise. Label −1 means unassigned, so the isolated dot in the plot is not a third cluster.

**Predict**　For points 0, 0.1, 0.2 and 2, use radius 0.25 and minimum count 3 including the point itself. What happens to 2 in DBSCAN?

It joins its nearest cluster / It remains noise

**Example**　The first three points all count three neighbours including themselves. Point 2 counts only itself. At radius 2 every point can reach the others, so the noise joins the cluster. Two forced centroids would assign every point from the start.

**Common mistake**　A nearest centre always exists in K-means. DBSCAN needs a nearby core point and none lies within 0.25 of 2.

**Try it**　Run the comparison on identical rows. Change scaling alone, then radius alone. Inspect noise separately and explain when hard labels obscure overlap.

**Starting hint**　Draw a radius around a point near the gap. Count neighbours again after changing only one setting.

**Check your approach**　Compare the same points before and after scaling at fixed ε. Then hold that scaling fixed and vary ε. Count noise points separately and check whether the two arms merge. Hard labels conceal how close a point is to an alternative group. For a mixture model, compare shares of 0.51 and 0.99 for the winning group. Both lead to the same hard choice.

Before interpreting a cluster plot, check which distances were lost when the data were projected onto the page.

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

Principal component analysis (PCA) seeks the axis that preserves the most variation. Subtract each training column’s mean to get X. Project onto unit direction v. The coordinates Xv have mean zero, so their sample variance is their squared length divided by n−1. This equals $v^\top C v$ for covariance matrix $C=X^\top X/(n-1)$.

Start in two dimensions with centred points (±2,0) and (0,±1). For a unit direction (a,b), the projected squared lengths sum to $8a^2+2b^2=2+6a^2$. This is largest when the ruler lies horizontally. The cross term vanishes because the two coordinate columns have dot product zero.

##### What if the best direction is tilted?

An eigenvector u satisfies $Cu=\lambda u$. For a unit u, its eigenvalue λ is the variance along that axis. A symmetric covariance matrix has perpendicular unit eigenvectors forming an eigenbasis.

Express your chosen unit direction v in that basis. Its squared coordinates are nonnegative and sum to one. Projected variance is therefore a weighted average of eigenvalues. No average can beat the largest, so choose that eigenvector.

##### Recover the same axes using SVD

Singular value decomposition (SVD) writes $X=U\Sigma V^\top$. In the reduced form, U has perpendicular unit columns. This makes $U^\top U=I$, leaving $X^\top X=V\Sigma^2V^\top$. Columns of V give principal directions. Square each singular value and divide by n−1 for its sample variance.

**Predict**　Four centred points lie at (±2,0) and (0,±1). How much variance survives projection onto the horizontal axis?

Two thirds / 80%

**Example**　The horizontal sum of squares is 4 + 4 = 8. The vertical sum is 1 + 1 = 2. The shared variance divisor cancels, giving 8/(8 + 2) = 80%. Projecting onto the horizontal axis drops both vertical points to the origin. Mean squared reconstruction error is (0 + 0 + 1 + 1)/4 = 0.5 per row.

**Common mistake**　Adding lengths gives two thirds. Variance compares squared lengths, so a displacement of two contributes four times as much as one.

**Try it**　The centred points are (−2,0), (2,0), (0,1) and (0,−1). Project them onto the horizontal axis, then restore the mean (3,1). Which original points become indistinguishable? Why could that matter for clustering?

**Starting hint**　Write each centred point as a horizontal part plus a vertical part. Which pairs share the part you keep?

**Check your approach**　The centred points (0,1) and (0,−1) both project to (0,0). Their original coordinates were (3,2) and (3,0). Both reconstruct as (3,1). The other reconstructions are (1,1) and (5,1). A clustering method using only the projection can no longer distinguish the first pair.

Use reconstruction error to describe what your projection discarded before you cluster the compressed points.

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

Practice sequence D15.1, D15.P5, D15.P7, D15.P9 · Intermediate · Requires Weighted averages

**Quick refresher**　A move pays 4 with probability 1/4 and zero otherwise. What would you expect per move over many repeats?

**Reasoning**　Weight each outcome by its probability. The result is 1, although a single move never pays 1. Later the quantity being averaged will include both immediate reward and the value of what happens next.

#### Why can a move be valuable when it pays nothing immediately?

Imagine a robot in room A. It can wait or move to room B. From B it can enter the goal and collect five points. Moving from A to B earns nothing immediately, yet that move puts the robot within reach of the reward.

The robot’s current situation is its state. A choice it can make is an action. The transition describes where the action takes it, and a policy tells it which action to choose in each state. The return adds up the rewards from following those choices, often giving less weight to rewards further away.

With a discount factor of 0.8, five points received one step later are worth four now. To estimate the value of moving to B, add the immediate reward of zero to 0.8 times the value of B. Repeating this calculation lets information about the goal travel back to earlier states.

**Quick check**　Why does the first sweep in the diagram leave A at zero?

**Reasoning**　Every state reads the old table. During that sweep the old estimate for B is still zero. A sees the newly learned five on the next sweep.

#### Write the recurrence in the order decisions happen

A Markov decision process (MDP) describes repeated choices. A policy chooses actions from states. The environment returns a reward and a successor state. A useful state must capture everything relevant to that prediction. If a door needs a key, your location alone cannot tell you whether opening it will work.

The discounted return is $r_1+\gamma r_2+\gamma^2r_3+\cdots$. Pull out the first reward. Everything else is γ times another return starting one step later. This is the same smaller-problem structure used in dynamic programming. Receiving 2 now and 6 one step later is worth 5 at γ = 0.5.

##### Work backwards from the next state

For each possible action, average the immediate reward and discounted successor value over the possible outcomes. Only then choose the best action. With t denoting the next state, the Bellman optimality equation is $V^*(s)=\max_a\sum_t P(t\mid s,a)[r(s,a,t)+\gamma V^*(t)]$. Taking the best action separately inside each random outcome would give the agent advance knowledge.

Value iteration starts with estimates and repeats this update. In a synchronous sweep, read every successor from the old table. Write all new values into a different table and swap only when the sweep is complete.

**Predict**　A leads to B for no reward. B leads to the goal for 5. All values start at zero. With discount 0.8, what is A worth after one synchronous sweep?

0 / 4

**Example**　Read the old table (0,0). A earns 0 + 0.8 × 0 while B earns 5 on entering the goal. Only the second sweep sees the new 5, giving A a value of 0.8 × 5 = 4. Waiting pays zero.

**Common mistake**　Using 4 would read the new value of B in the same sweep. Every update must read the previous table.

**Try it**　In A → B → goal, only entering the goal pays 5. Add an immediate exit at A worth 3. After B has value 5, which discount makes the choices tie? Verify it with the demonstration.

**Starting hint**　Write the return from each action separately. How many steps elapse before each reward arrives?

**Check your approach**　After the value at B has reached 5, the route through B is worth 5γ. Exiting immediately gives 3. The actions tie at γ = 0.6. Above that the route wins, and below it the immediate reward wins. On the first sweep the exit can look better simply because the goal reward has yet to propagate.

The table used every transition. Now learn from just the one transition a robot actually sees.

Python demonstration in [demos.json](src/curriculum/demos.json) under `D15-1`.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D15 | D15-1 | States | Required | D15.P7 | Reviewed |
| D15 | D15-1 | actions | Required |  | Reviewed |
| D15 | D15-1 | transitions | Required | D15.P5 | Reviewed |
| D15 | D15-1 | rewards | Required | D15.P5 | Reviewed |
| D15 | D15-1 | policy | Required | D15.P7 | Reviewed |
| D15 | D15-1 | discount | Required | D15.1 | Reviewed |
| D15 | D15-1 | Bellman | Required | D15.1, D15.P9 | Reviewed |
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

One action pays 2 and ends. Another pays 1 and returns to the same state. Always repeating the second gives $V=1+\gamma V$, so $V=1/(1-\gamma)$ when the discount is below one. That is 4 at γ = 0.75 and 4/3 at γ = 0.25.

With a known map, average rewards and future values under the current policy. Switch to actions that improve those values and evaluate again. Repeating this cycle is policy iteration.

##### Replace the map with a single observation

Without a map, store Q(s,a), an estimate of the return from taking a in s and then acting optimally. In Q-learning one observed transition supplies a target. For a continuing transition take the reward plus γ times the largest Q at the successor.

For a terminal transition use just the reward. A training time limit can stop a simulation even when the underlying task continues. In that case the last observed state can still have future value. Move a fraction α of the gap from the old estimate toward that target.

##### How can you tell if the policy improved?

The update estimates the best continuation even when the next action you actually try is exploratory. An ε-greedy agent picks a uniformly random action with probability ε and otherwise takes a greedy action. With four choices, one best action and ε = 0.2, the best action is chosen with probability 0.8 + 0.2/4 = 0.85.

**Predict**　Q is 2, reward is 1, the discount is 0.5 and the best next estimate is 6. With learning rate 0.25, what is the new Q?

4 / 2.5

**Example**　The target is 1 + 0.5 × 6 = 4. Take a quarter of the gap, giving 2 + 0.25 × (4 − 2) = 2.5. If the reward ended the episode, the target would be 1 and the update would move down to 1.75.

**Common mistake**　Four is the target. The gap is two and this update closes only a quarter of it.

**Try it**　For returns 0, 4, 4, 4, compute the three rolling averages of length two. Which detail gets harder to see? Then decide how to evaluate a policy without exploratory moves.

**Starting hint**　List the two episode numbers under each plotted mean. Which episodes influence two neighbouring points?

**Check your approach**　Plot episode returns as well as a rolling mean. Returns 0, 4, 4, 4 give three overlapping pairs (0,4), (4,4) and (4,4). Their means are 2, 4 and 4. Only the first return dropped out when the curve rose. The two windows share a result, so they are dependent even if the episodes are independent. To test the learned policy, turn off exploration, compare actions with the solved grid and repeat from several seeds.

Separate the target from the update in your code. That same distinction will help you debug gradient steps.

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

**Quick check**　For scores of 1,002 and 1,000, what does subtracting the maximum do to the probability of the first class?

**Reasoning**　The new scores are 0 and −2. The first probability is 1/(1 + exp(−2)) ≈ 0.881. Both original exponentials were divided by the same positive factor, so the ratio stays the same without evaluating exp(1,002).

#### Build the forward pass so you can reverse it

Use rows for examples. Let X have shape [B,d], the first weight matrix [d,h] and the second [h,3]. Compute $Z=XW_1+b_1$, $H=\max(0,Z)$ and $S=HW_2+b_2$. Keep X, the mask recording where Z > 0, H and the original output weights. They are the values the backward pass will need.

Subtract the row maximum from all three scores in each row. In NumPy use S.max(axis=1, keepdims=True) so the result has shape [B,1]. Every exponential in that row is multiplied by the same factor, which cancels on normalization. At least one shifted score is zero, so the denominator includes a one.

##### Recover the loss without losing precision

Call the shifted row u. Its loss is $\ln(\sum_j e^{u_j})-u_c$ for correct column c. Compute this expression directly. Taking a logarithm after rounding a very small probability to zero can produce an infinite loss. Average the row losses once.

Copy the probability matrix, subtract one in each true column and divide by B to obtain G. The output gradients are $H^\top G$ and the column sums of G. Compute $D=GW_2^\top$ and zero the entries whose cached mask is false. The input-layer gradients are $X^\top D$ and the column sums of D. Only now may you change the weights.

**Predict**　All three logits are 1000. What happens to softmax if you subtract 1000 from each one?

Each probability stays at one third / All probabilities become zero

**Example**　The three shifted scores are zero. Each exponential is one, so loss is ln 3. If class one is correct, subtract [1,0,0] from the probability row. The gradient [−2/3,1/3,1/3] sums to zero because shifting every score together cannot change the loss.

**Common mistake**　Zero logits become ones after exponentiation. The three equal terms still share one unit of probability.

**Try it**　For three equal scores and true class one, write the gradient of a single row. Sum it. If the sum is wrong, which line of your NumPy implementation should you inspect?

**Starting hint**　Begin with the probability row. Which column changes when you subtract the one-hot target?

**Check your approach**　Start with three copies of 1/3 and subtract one in the true column. The row [−2/3, 1/3, 1/3] sums to zero. If yours does not, inspect the normalization axis and the target index. If the output is correct but an earlier layer fails, check the saved ReLU mask and the original output weights.

A shared shift should leave loss unchanged. Use this as a quick check before testing each derivative.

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

##### When the derivative checks out, what else could fail?

Shuffle training indices once per epoch. For each minibatch, divide by its own row count and compute all gradients before taking the SGD step. Accumulate batch loss times batch size, then divide by the total example count. Plot this mean alongside held-out loss. For three classes, take the index of the largest score across each row to measure accuracy.

**Predict**　A centred difference crosses ReLU at zero and returns 0.5. Your implementation returns 0. What should you do first?

Test again away from the corner / Replace the derivative everywhere by 0.5

**Example**　At zero, ReLU gives h and 0 at the two endpoints. The centred slope is h/(2h) = 0.5 even though the derivative at zero is undefined. Try 0.02 with h = 0.01. Both endpoints are positive. The slope is (0.03 − 0.01)/0.02 = 1.

**Common mistake**　The interval straddles two slopes. Move both endpoints to the positive side to test the ordinary derivative.

**Try it**　Run the three-cloud example at several step sizes. Is the worst discrepancy confined to a corner, shared across all coordinates or visible only for very small steps? Use that pattern to choose your next check.

**Starting hint**　Record both perturbed losses and the sign of each hidden input. Did either perturbation cross a ReLU bend?

**Check your approach**　If a perturbation crosses zero at a ReLU, retry away from the bend. If only tiny steps fail, the two losses may round to the same number. Try a larger step and double precision. A common factor across many coordinates suggests a missing batch average. A single failing column suggests an index error.

Before training a larger network, check a small input whose output you can work out by hand.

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

**Quick check**　With four inputs and a two-entry filter, what changes if the stride increases from one to two without padding?

**Reasoning**　Number the inputs from 1 to 4. Stride one visits (1, 2), (2, 3) and (3, 4). Stride two visits (1, 2) and (3, 4). The filter keeps its two weights even though the output shrinks.

#### Count the windows separately from the weights

A convolutional neural network (CNN) reuses a small grid of weights called a filter. Padding width W by p on each side leaves W+2p positions. A width-k filter without dilation can start anywhere from 0 through W+2p−k. Stride s visits 0, s, 2s and so on. Counting the first window gives $\lfloor(W+2p-k)/s\rfloor+1$ outputs. Repeat for height.

On [2,1,4,3], multiply each adjacent pair by [1,−1] and add. This gives 1, −3, 1. Neural network libraries normally slide the stored weights in this order, a convention called cross-correlation. With stride two only the first and third windows remain.

##### How many parameters travel across the image?

In an ordinary convolution, a single output filter reads every input channel at once. With C input channels, a square k by k filter has $k^2C$ weights and usually one bias. Multiply by the number of filters to count trainable parameters. Reusing these weights at many positions increases computation without increasing that count.

Max pooling slides a window too, but simply returns the largest value in each window of each channel. It has no learned weights. It preserves evidence that a feature fired nearby while discarding some information about its exact position.

**Predict**　Eight filters each cover a 3 × 3 patch of an RGB image. With one bias per filter, how many learned parameters are there?

80 / 224

**Example**　One filter needs 3 × 3 × 3 + 1 = 28 parameters. Eight use 224 and produce eight channels. To see how weights are reused, slide [−1,1] across [1,4,2,7]. Each window subtracts its first entry from its second, giving 3, −2 and 5.

**Common mistake**　Each patch has three channels. A filter needs 27 weights before adding its bias, even when it produces a single output channel.

**Try it**　An 8 × 8 image has eight feature channels. Apply 2 × 2 max pooling with stride 2 and no padding. Predict the height, width and channel count.

**Starting hint**　Draw one channel as a grid. Count the valid window starts along a single edge before considering the other channels.

**Check your approach**　Eight pixels along each spatial axis give four nonoverlapping windows of width two. There are sixteen output positions per channel. Pooling never combines the eight channels, so the output has eight maps of size 4 × 4.

Reusing weights lets a feature appear in many places. Whether a transformed image keeps its label is a separate question.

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

##### How do you test whether augmentation helped?

For a permitted pretrained encoder, match the normalization it was trained with. Freeze its feature extractor and train a new classification head. Save the best validation checkpoint. Then test whether updating some encoder weights helps on the same split. Changing the augmentation at the same time would obscure the reason for any improvement.

Read a confusion matrix by true-class rows. Eight correct boots out of ten and 72 correct shirts out of 90 both give recall 0.8. Divide each row by its own total and inspect the largest off-diagonal fraction to find which categories get confused.

**Predict**　A row for ten actual shirts contains eight predictions of shirt and two of coat. Which metric can you calculate from that row alone?

Shirt precision / Shirt recall

**Example**　Shirt recall is 8/(8 + 2) = 0.8. Suppose training accuracy is 0.99 and validation accuracy 0.72. Before adding flips to reduce overfitting, check that a flipped example still belongs to its original class. Compare the shirt row again after training.

**Common mistake**　Precision also needs the coats and other garments wrongly predicted as shirts. Those appear in other rows.

**Try it**　Compare the same validation images before and after adding one training augmentation. Which class lost the most recall? Inspect two changed predictions before blaming the model.

**Starting hint**　Group images by true label. For each group, pair the old and new predictions by image ID.

**Check your approach**　For each true class, divide the number correct by the number of validation images of that class. Subtract old recall from new recall. The most negative change identifies the largest drop. If none is negative, report that. Inspect the changed images for lost details and verify that class names still match output columns.

Keep the meaning of each row explicit. Text models also depend on a stable mapping from observations to columns.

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

##### Give rare words more weight

Term frequency (TF) counts appearances in one document. Inverse document frequency (IDF) rewards rarity across documents. For N training pages, let df count pages containing the word. Multiply its raw count by $\ln(N/df)$ to get TF-IDF.

A word on every page gets weight zero because ln 1 = 0. Fit vocabulary and frequencies on training text. If every query term has zero weight, its vector has zero length. Choose a fallback before dividing by that length for cosine similarity.

##### What changes when word order matters?

A bigram language model asks a different question. Given the previous token, what comes next? If “very” precedes red three times and blue once, their estimated probabilities are 3/4 and 1/4. With three possible successors including green, add one to every count. Now the probabilities are 4/7, 2/7 and 1/7. The added mass lets the model handle an unseen transition.

Try counting “helpful” and “not helpful” after removing “not”. Both rows now look identical. Neither logistic regression nor Naive Bayes can recover the missing distinction. Keeping the negation and adding a “not helpful” bigram gives the model a way to recognize the phrase.

**Predict**　One word occurs twice on a single page of a three-page collection. What goes in the denominator of N/df?

1 / 2

**Example**　With raw term counts the weight is 2 ln(3/1). In a language model you count possible next words instead. Suppose the prefix appears twice and four successors are possible. Add one to every count. A previously unseen successor gets probability 1/(2 + 4).

**Common mistake**　Count pages for document frequency. The repeated word changes only the within-page count.

**Try it**　Use raw term counts, IDF = ln(number of documents / documents containing the word) and no vector normalization. In “red fish” and “blue fish”, find the weights of “red” and “fish” in the first document. What changes if “red” appears twice there?

**Starting hint**　Keep separate counts for occurrences on this page and pages containing the word. Which count changes on repetition?

**Check your approach**　Red has weight ln 2 and fish has weight zero. Repeating red on its original page doubles its weight to 2 ln 2. The number of documents containing it has stayed at one.

Counts tell you how often a word appears. To distinguish its meanings, look at the words around it.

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

“Bank” starts with the same fixed embedding in “river bank” and “bank loan”. Attention mixes in the neighbouring words. A query describes what we seek. Keys describe the available evidence. Values contain what we can use. For n tokens and width d, $QK^\top$ has n rows of requests and n columns of sources.

##### How much weight should each word receive?

A sum of d independent terms of variance one has standard deviation √d. Divide scores by √d to control their scale. Apply softmax across each row and mix the values with those weights. For prediction, set future scores to negative infinity before softmax. Future tokens then get zero weight and allowed tokens share the whole mass.

**Predict**　Two attention weights are 0.25 and 0.75 with values 2 and 6. The second token is forbidden. What should the output be?

0.5 / 2

**Example**　The scores 0 and ln 3 give weights 1/4 and 3/4. Before masking the average is 2/4 + 18/4 = 5. Masking the second score leaves weights [1,0] and output 2. Only zeroing its value gives 2/4 = 0.5.

**Common mistake**　Zeroing the value leaves three quarters of the weight wasted. Exclude the forbidden score before normalizing.

**Try it**　Keep the scaled scores 0 and ln 3 but swap the values to 6 and 2. Predict the output. If the second token is in the future, what should the output become? Would setting its score to zero work?

**Starting hint**　Make a table with one row per token. Put the score and the value in different columns before applying the mask.

**Check your approach**　The scores still give weights 1/4 and 3/4, so the output is 6/4 + 6/4 = 3. Masking the second score with negative infinity leaves weights 1 and 0, giving 6. Replacing it with zero would give equal scores, hence an output of 4. A zero score still contributes exp(0) = 1.

Masking stops future words leaking into a prediction. During evaluation, keep related examples from leaking across the split.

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

##### Establish a score you can reproduce

Save a simple point of comparison. Try a linear classifier on normalized pixels or training-only word counts. Record clean validation scores and keep the final partition sealed. A richer candidate such as a CNN or a model with character sequences should answer a specific question about errors in the baseline.

**Predict**　A classifier predicts negative for all nine negatives and one positive. How many actual positives does it recover?

None / Nine out of ten

**Example**　All nine negatives are correct and the positive is missed. Accuracy is 9/10 but positive recall is 0/1. If a grouped validation set contains no positives at all, the denominator becomes zero. Report recall as unmeasurable there.

**Common mistake**　Nine out of ten describes overall accuracy. Restrict the denominator to the one actual positive for recall.

**Try it**　Plan 35 minutes for inspection, 60 for a baseline and 90 for a candidate. Before training, name two examples that must stay in the same split and check whether every class appears in validation.

**Starting hint**　Find two rows with a shared source. Count independent sources per class as well as individual rows.

**Check your approach**　Keep two crops of one photo together, or two messages from one template. Count distinct sources and examples per class in each split. If a class has no validation examples, you cannot estimate its recall there. Revisit the split before comparing your baseline and candidate. The three blocks use 185 minutes, leaving 115 of the 300 minutes.

Preserve the class order with the model so you can repeat this check after reloading.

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

For the next 65 minutes, freeze the checkpoint and copy the validation inputs. Change only the prescribed fraction of pixels or tokens. Match by ID. Count correct answers that became wrong and wrong answers that became correct. A net score hides how often those changes cancel.

Examine a newly wrong example. Does it belong to a short document, an unusually dark image or a rare class? State one proposed mechanism and what evidence would contradict it. A text containing only unknown terms can become an all-zero count vector. A linear classifier with that input must rely on its intercept.

##### What must be in the handoff?

Reserve 50 minutes to deliver the selected run within the five-hour schedule. Save the preprocessing, class order, seed, model and a few validation IDs with decoded predictions. In a fresh session rebuild the input pipeline and compare both numerical outputs and class names. Matching indices alone cannot detect a changed label map.

**Predict**　A model outputs [0.8,0.2] in training order [dog,cat]. Reloading assigns [cat,dog]. What changed?

The probability values / The decoded label

**Example**　The largest number is still in column zero. In the original mapping it meant dog. Alphabetical reloading calls it cat. Save the training label order and decode a known example after loading to catch the mismatch.

**Common mistake**　The two numbers stayed fixed. The name attached to column zero changed, so the same maximum now names a different animal.

**Try it**　After submission, reload the checkpoint and verify a known label. Then count predictions that changed in each direction under one controlled stress test. What information would a single accuracy difference hide?

**Starting hint**　Build a two-by-two table of correct and incorrect outcomes before and after the change. Inspect both off-diagonal cells.

**Check your approach**　If five correct answers become wrong and five wrong answers become correct, accuracy stays fixed even though ten predictions changed. A concise technical report gives the split unit and class counts, baseline, one change, clean and stressed scores, cost and a remaining failure. State whether you selected the model before the stress test. A stress score used for tuning needs fresh evidence before it can support a final robustness claim.

After verifying that the score is reproducible, ask how much confidence the sample size justifies.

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

Practice sequence D20.1, D20.P5, D20.P6, D20.P8, D20.P1, D20.P2 · Advanced · Requires Expectation and logarithms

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

##### What causes prediction error?

Fit the same method on different training sets. At one input, call the mean prediction m and true mean target t. Split error into deviation from m, bias m−t and target noise. The first and last average to zero. With independent fresh noise, cross terms vanish. Expected squared error equals variance plus squared bias plus noise variance.

Suppose two equally likely fits predict 2 and 6 for a noiseless target of 3. Their mean is 4, squared bias is 1 and variance is 4. Directly averaging the squared errors gives (1+9)/2 = 5. This calculation separates a systematic miss from sensitivity to training data.

##### How much evidence is enough?

Now assume losses in [0,1] and n independent examples from one distribution (i.i.d.). Ordinary unbounded squared loss fails this requirement. For a fixed predictor, Hoeffding’s inequality bounds the chance of an absolute risk gap over ε by $2e^{-2n\varepsilon^2}$. The factor of two covers deviations in either direction.

##### What if you choose the best of many models?

For M candidates fixed independently of the evaluation sample, apply the union bound. Imagine circling the samples where each model misses by more than ε. Adding up the failure probabilities can count an overlap twice, but it cannot undercount the chance of at least one failure. Multiply the single-model bound by M.

All models can share the same evaluation rows. The simultaneous guarantee covers even the model selected from this fixed set. We choose a tolerance ε for the error and a budget δ for the probability of exceeding it. This is the idea behind a probably approximately correct (PAC) guarantee.

**Predict**　A bound contains −2nε² on the left of a ≤ sign. When you divide by −2ε² with ε positive, what happens?

The inequality stays the same / The inequality reverses

**Example**　Start from $2M e^{-2n\varepsilon^2}\le\delta$. Divide by 2M and take natural logs. Then $-2n\varepsilon^2\le\ln(\delta/(2M))$. Dividing by the negative coefficient reverses the sign. Using $-\ln(x)=\ln(1/x)$ gives $n\ge\ln(2M/\delta)/(2\varepsilon^2)$.

**Common mistake**　Try −6 ≤ −2. Dividing both sides by −2 gives 3 ≥ 1. Your result should put a lower limit on sample size.

**Try it**　For M = 10, δ = 0.05 and ε = 0.1, solve the inequality for n. Explain why searching extra rules after seeing scores changes the calculation.

**Starting hint**　Start from the upper bound on the failure probability. Watch the inequality direction when dividing by a negative number.

**Check your approach**　The required count is ln(400)/0.02 ≈ 299.57. Round up to 300. This is a sufficient sample size under the stated assumptions. It is not a minimum that every learning task requires. Searching additional models outside the original set loses that particular guarantee.

More candidate models cost more evidence. How can you describe the flexibility of a family with infinitely many settings?

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D20 | D20-1 | Population risk | Required | D20.P8, D20.P5 | Reviewed |
| D20 | D20-1 | empirical risk | Required | D20.P5 | Reviewed |
| D20 | D20-1 | bias–variance | Required |  | Reviewed |
| D20 | D20-1 | Hoeffding | Required | D20.1 | Reviewed |
| D20 | D20-1 | union bound | Required | D20.1, D20.P6 | Reviewed |
| D20 | D20-1 | PAC | Required | D20.1 | Reviewed |
| D20 | D20-1 | Apply the section check | Required |  | Reviewed |

### D20-2 · Test capacity

Practice sequence D20.2, D20.P4, D20.3, D20.4, D20.P3, D20.5, D20.P7 · Intermediate · Requires Binary labels

**Quick refresher**　Two points can each receive label 0 or 1. How many ways can you label the pair?

**Reasoning**　Choose twice, independently. The four possibilities are 00, 01, 10 and 11. To realize all of them a model family can use a different member for each pattern.

#### How many different patterns can a rule express?

Place two dots on a number line. A classifier puts a cutoff somewhere and predicts one for dots to its right and zero for dots to its left. Move the cutoff from left to right. The predicted pair changes from (1, 1) to (0, 1) to (0, 0).

There are four possible ways to give two dots binary labels. The missing pair is (1, 0). Once the left dot is to the right of the cutoff, the right dot must be there too. No amount of training can make this particular family of rules express the missing pair.

A family shatters a set of points if it can express every labelling of that set, allowing a different rule for each labelling. VC dimension asks for the largest size of a set the family can shatter. It describes flexibility before we choose a particular trained rule.

**Quick check**　Can these thresholds shatter one dot? What does the missing two-dot pattern tell you about VC dimension?

**Reasoning**　Put the cutoff on either side of one dot to produce both labels. For any two distinct ordered dots the pattern (1, 0) is impossible. So one point can be shattered and no pair can. The VC dimension is 1.

#### What can a model express, and what does its score mean?

A classifier family shatters a set if it can realize every binary labelling of those points. Its Vapnik–Chervonenkis (VC) dimension is the largest such size, or infinite if unbounded. For a lower bound, exhibit one set. For an upper bound, rule out every set of the next size.

Suppose thresholds shattered three points. Then every labelling of any two would be possible. Simply choose an arbitrary label for the third point and restrict the resulting classifier to the pair. That contradicts the missing pattern above. The same reasoning rules out every larger set, so the VC dimension is one.

##### Can a perfect ranking still give poor probabilities?

Greater capacity can reduce systematic error while increasing sensitivity to which sample you received. Even perfect classification at one threshold leaves another issue open. Discrimination asks whether positives rank above negatives. Calibration asks whether the predicted chances match observed frequencies.

A claim about future frequencies depends on the sampling process. Repeated examples from the same subject provide less independent evidence than their row count suggests. A change in population can also alter the fraction positive in a score range. Report the count and population behind each bin.

**Predict**　Two classifiers rank all positives above all negatives. Can their probability estimates still differ in quality?

Yes / No, a perfect ranking settles it

**Example**　For labels [1,1,0,0], compare [0.9,0.9,0.2,0.2] with [0.6,0.6,0.4,0.4]. Both classify perfectly at 0.5. The first set is closer to the observed frequencies 1 and 0. Four examples are too few to establish future calibration.

**Common mistake**　Preserve the order but move all scores close to 0.5. The labels still rank perfectly while confidence changes.

**Try it**　With labels [1,1,0,0], compare scores [0.9,0.9,0.2,0.2] and [0.6,0.6,0.4,0.4]. Which model has the smaller mean squared probability error? What can four rows tell you about future calibration?

**Starting hint**　First calculate one squared error for each distinct score. Then ask how many examples support each estimated frequency.

**Check your approach**　Average squared differences from the labels. The first model gives (0.01 + 0.01 + 0.04 + 0.04)/4 = 0.025. The second gives 0.16. That comparison holds on this sample. For each bin of predicted scores, compare the average predicted probability with the observed fraction positive. Include the number of independent groups. Separate a tiny bin with a noisy estimate from a persistent discrepancy across many independent examples.

To reason about uncertainty, specify the event and the evidence behind each probability.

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

Practice sequence D21.1, D21.2, D21.4, D21.P5, D21.P3, D21.P4, D21.P7, D21.P2 · Advanced · Requires D04 conditional probability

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

Fix observed values. For each hidden variable, multiply all factors mentioning it, then sum over its values. This is variable elimination. Here 0.2 × 0.9 + 0.8 × 0.1 = 0.26. The first state’s posterior is 0.18/0.26. Summing before multiplying would mix incompatible states.

##### Why does the order of elimination matter?

Eliminating a binary node joined to three binary neighbours may involve 16 assignments before summation. A binary leaf joined to a single binary neighbour needs only four. The distributive law lets you change the order without changing the answer. Choose an order that avoids large intermediate tables.

##### When can an observation change the answer?

For d-separation, inspect every path. An observed middle node closes a chain or fork. A collider has two incoming arrows. It closes its path unless it or a descendant is observed. If all paths close, conditional independence follows. An open path permits dependence, though particular probabilities can still cancel its effect.

A node’s Markov blanket consists of its parents, its children and the other parents of its children. Once these are observed, the factors involving the node have no other unknown arguments. This is why more distant observations cannot add information about it given its blanket.

**Predict**　Given A = 1, two independent switches each turn on with probability 0.8. A lamp lights if either is on. What is the probability of light?

0.96 / 0.64

**Example**　Let A be a fair bit. Given A, switches B and C are independent, each on with probability 0.8 if A = 1 and 0.2 otherwise. Let D mean either is on. The two lighting probabilities are 1 − 0.2² = 0.96 and 1 − 0.8² = 0.36. With equal priors the posterior is 0.96/(0.96 + 0.36) = 8/11.

**Common mistake**　The product 0.8 × 0.8 counts only both on. The lamp fails only when both switches are off.

**Try it**　Use a fair bit A. Conditional on A, switches B and C independently turn on with probability 0.8 if A is 1, otherwise 0.2. D is their OR. List the eight joint rows. Which paths between B and C are open before and after observing D?

**Starting hint**　Make four rows for each value of A. Multiply the two conditional factors within each row before applying the OR rule.

**Check your approach**　In B,C order 00, 01, 10, 11 the joint probabilities for A = 0 are 0.32, 0.08, 0.08, 0.02. For A = 1 they are 0.02, 0.08, 0.08, 0.32. Only 00 gives D = 0. Each row of four sums to 0.5. The fork through A stays open. Observing D also opens the collider path through D.

Carry the normalized posterior forward. In a hidden chain it becomes the starting belief for the next prediction.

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

Practice sequence D21.3, D21.P8, D21.5, D21.P1, D21.P6 · Intermediate · Requires Total probability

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

##### What did the new observation tell us?

Next use the observation. Multiply each predicted probability by the likelihood of the observed symbol in that state. Add the products. This total is the probability of the new observation given the past. Divide by it to recover a state distribution. A zero total means the model gave the observation no support. Check the data and model before dividing.

The probability of the entire observation sequence is the product of the successive totals. Many small factors can round to zero in floating point. Normalize each forward row and add the logarithms of its totals to compute the log likelihood without forming that tiny product.

**Predict**　The first state has probability 0.8. Either state persists with probability 0.75. Before observing anything new, what is the first state’s next probability?

0.65 / 0.60

**Example**　Equal priors times likelihoods [0.8,0.2] give [0.4,0.1]. Dividing by 0.5 gives [0.8,0.2]. Predict one step to get [0.65,0.35]. Multiply by the same likelihoods for a fresh observation. The new weights [0.52,0.07] sum to 0.59. Normalize only after combining both contributions.

**Common mistake**　Staying contributes 0.60. Switching from the other state adds 0.2 × 0.25 = 0.05.

**Try it**　A second observation gives unnormalized weights [0.52,0.07]. Normalize them. The first observation had probability 0.5. Find the probability of observing both symbols and explain why it differs from the posterior.

**Starting hint**　Keep the sum of the weights in the margin. What question does that sum answer before you divide by it?

**Check your approach**　The second posterior is (52/59, 7/59). It sums to one and describes the hidden state after both observations. The probability of seeing the two observations in order is 0.5 × 0.59 = 0.295. These answers refer to different events.

When several paths reach one state, decide whether you need their total probability or the cheapest route.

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

Practice sequence D22.1, D22.3, D22.P1, D22.P2, D22.P3, D22.P5, D22.P8 · Intermediate · Requires D08 frontier

**Quick refresher**　One frontier entry has paid 5 and estimates 2 left. Another has paid 2 and estimates 6 left. Which comes first?

**Reasoning**　Dijkstra compares the amounts already paid and chooses the second. A* adds each estimate and compares 7 with 8, choosing the first. A queue priority is a scheduling decision, not the cost actually paid.

#### What do we give up to search a large maze faster?

Imagine exploring a maze with a notebook. Each unfinished route needs space for its location and cost. A method that keeps every promising alternative may eventually fill the notebook. A method that keeps only the most promising route might throw away the only way around a wall.

Measure three things separately. How expensive was the route found? How many positions did the algorithm expand by examining their neighbours? How many records did it have to store at its busiest moment? A search can be excellent on one measure and disappointing on another.

A beam search keeps a limited number of candidates at each level. Iterative deepening takes another approach. Search within a cost limit, return to the start and try again with a larger limit. It can revisit positions, trading extra computation for a smaller working memory.

**Quick check**　Two solvers use the same maze. One counts every queue removal and the other counts only expanded states. Is the comparison fair?

**Reasoning**　A stale entry can be removed without expanding a state. Agree on the counting rule, tie order and goal test. Check that both paths are legal and have the same optimal cost before comparing expansion counts.

#### Which routes does the search keep?

On a four-neighbour grid with unit costs, Manhattan distance adds the absolute row and column gaps. One step closes at most one unit, proving consistency. A* adds this estimate to cost already paid. Dijkstra uses zero for the estimate. Compare optimal costs before expansion counts.

##### Trade memory for repeated work

Iterative deepening A* (IDA*) saves memory by repeating depth-first search under a g+h limit. Avoid cycles on the current path. If limit 6 cuts off branches at 9, 8 and 11, try 8 next. A limit of 7 would uncover nothing new.

Beam search keeps a fixed number of candidates at each depth. It can lose a detour forever. Weighted A* changes priority instead. With g = 1, exact remaining cost 3 and weight 1.5, priority is 5.5. A goal costing 5 can win before the optimal route costing 4. Priority no longer guarantees a lower bound.

**Predict**　A width-one beam keeps A and discards B. A is a dead end and only B reaches the goal. What happens without backtracking?

B is tried automatically / The search fails

**Example**　Both A and B cost one step from S. A looks closer but leads nowhere. B needs two more steps to reach the goal. A width-one beam loses that route. IDA* can revisit B on a later pass once the bound reaches 3, assuming admissible estimates and no other pruning.

**Common mistake**　The beam discarded B altogether. A priority queue that retained B could still explore it.

**Try it**　Run both priority searches on the same seeded mazes with identical tie rules. If one finds no path, what must you check before comparing expansion counts?

**Starting hint**　Pick a small maze and trace reachable cells by hand. Make sure the two searches allow the same moves.

**Check your approach**　For each fixed maze, compare whether a route exists, its cost and the number of expanded states. Equal costs with different tied paths are acceptable. A disagreement about reachability calls for checking neighbour generation and pruning before comparing speed.

Before comparing speed, establish whether the search preserves every route required for a valid plan.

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

Practice sequence D22.2, D22.4, D22.5, D22.P4, D22.P6, D22.P7, D22.P9 · Advanced · Requires D08 pruning

**Quick refresher**　In a game, two branches can pay 3 or 7. What would justify using 3 rather than an average?

**Reasoning**　A minimizing opponent who can choose freely can force 3. A random event with equal chances gives expected value 5. First identify who or what controls the branch.

#### Who decides what happens after your next move?

Imagine a robot choosing between a short path through a doorway and a longer path around it. The door might be controlled by an opponent, by a random mechanism or by a switch the robot can reach. Each description calls for different reasoning.

Against an opponent who sees your choice and wants the worst for you, evaluate the least favourable response. For a random door with known probabilities, multiply each possible result by its probability and add. If you control the switch, include flipping it as an action and record when that action is allowed.

Drawing the branches makes these assumptions visible. Label each branching point with who or what selects the next branch. Work backward from the outcomes. A choice you control takes the best available value, an adversary takes the worst, and a chance event takes a weighted average when the goal is expected payoff.

**Quick check**　Can an expected value of five arise even if no outcome pays five?

**Reasoning**　Yes. Equal chances of zero and ten average to five. The average describes repeated outcomes, while an individual outcome is still zero or ten.

#### Choose a backup rule that fits the source of uncertainty

A safe door pays 4. Another pays 0 or 10. An adversary can force 0, so take 4. A fair draw averages 5, so a robot maximizing expected reward takes the risk. Alpha–beta can stop at the adversary’s 0. A chance node still needs the other outcome or a bound on its contribution.

##### What if the tree is too large to explore?

Monte Carlo tree search (MCTS) samples continuations. Pick a route by balancing high rewards against unexplored doors. Expand one branch, simulate the rest and update each visited choice. Two visits averaging 5 earned 10. Another reward of 2 brings the mean to (10+2)/3 = 4. A rare failure may still go unseen.

##### Finding a better route and checking that it works

Hill climbing keeps small changes that improve a route. It can stall when every single change hurts but a pair would help. Restart elsewhere to escape a local optimum. To decide whether the route is legal, use D08 constraint checks to discard unsupported choices.

A STRIPS action lists preconditions, additions and deletions. Moving adds At(B) and deletes At(A). Ignoring deletions keeps both locations available. With positive preconditions and goals and nonnegative costs, every original plan remains feasible. The cheapest relaxed plan therefore costs at most the real minimum.

**Predict**　A robot must unlock a door in B and finish back in A. A relaxed move adds At(B) without deleting At(A). Which action can the relaxed plan skip?

Returning from B / Unlocking the door

**Example**　Pick up the key in A, move to B, unlock, then return. Each action costs one. Ignoring deletions keeps At(A) true during the move. The relaxed plan costs 3 and the real one 4. The relaxation gives a lower bound because it makes the task easier.

**Common mistake**　The relaxed move preserves the original location. It still does nothing to establish the unlocked goal.

**Try it**　The robot must finish in A with the door unlocked. It can only unlock in B. What if leaving B locks the door? Then try giving three pairwise unequal variables just two values. Can AC-3 alone detect this contradiction?

**Starting hint**　Inspect the last action needed to reach A. For the constraint triangle, distinguish a partner on one edge from a complete assignment.

**Check your approach**　Every return to A now deletes the unlocked fact. Unlocking requires being in B, so the two goals cannot hold together. Ignoring deletions would hide the impossibility. In the constraint example each value in {0,1} has a different partner in each adjacent domain. Yet after assigning two different values there is no third one left. Local support alone cannot certify a joint solution.

Use a relaxed cost as a lower bound. Verify the actual deliverable against the original requirements.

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

##### Decide what a valid submission must contain

Write down the metric direction and the exact output columns. Keep an untouched ID list. Before investing in a stronger model, use the baseline to verify the route from raw input through preprocessing to the requested file. A successful fit is only one part of that route.

**Predict**　A sensor model will serve entirely new sites. Which split tests that promise?

Randomly hold out readings / Hold out entire sites

**Example**　If a new site has a persistent sensor offset, nearby readings from that site can reveal it. Reserve entire sites and compute RMSE on their rows. Keep the site and row identifiers outside the predictor to match results and inspect errors.

**Common mistake**　Two readings from one site share its conditions. Seeing that site during training makes the test easier than deployment.

**Try it**　Budget 35 minutes for the contract and 55 for a saved, valid baseline. Verify that permuting two IDs fails your export check.

**Starting hint**　Keep an untouched copy of the template. Compare the saved file against that copy instead of another sorted list.

**Check your approach**　A useful test fails for the right reason. Swap two distinct IDs in a copy of the export while keeping row count and prediction range unchanged. The ordered comparison should fail. If order is irrelevant under the actual brief, test that the ID-to-prediction mapping is unchanged instead.

Keep site IDs for evaluation even if the model never sees them. They let you inspect where errors concentrate.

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

**Quick check**　The residuals are 3, 3, −3 and −3 degrees. The first two come from site A and the last two from B. What does the pooled mean hide?

**Reasoning**　The pooled signed mean is zero, while the site means are +3 and −3. The root mean squared error is √((9 + 9 + 9 + 9)/4) = 3 degrees. The magnitude alone cannot tell you which site has the positive bias.

#### Which change deserves the credit?

Use 75 minutes for two comparisons against the same saved baseline. Keep the split, seed, metric and IDs fixed. Change one component at a time. If the final candidate combines two changes, measure that combination too. Their gains may interact.

##### What changed on the same examples?

Use the next 70 minutes to understand failures. For a regression, subtract the observed target from the prediction and group these signed residuals by site. Record group sizes and mean absolute error alongside mean residual. For classification, inspect recall by true class and compare examples newly right and newly wrong.

Trace one failure from row to export. Check conversions for wrong units and numerical slopes for incorrect derivatives. A leak calls for a new split. A compute limit calls for a smaller model. A missed deadline calls for an earlier fallback export. Which change would have prevented the first error?

##### Which result can you deliver reliably?

Reserve the final 35 minutes for delivery. Reload the selected artifact and reproduce the output. Prefer the saved valid baseline if the stronger candidate cannot be reproduced. Include the limitation when explaining your choice.

**Predict**　Using prediction minus target, one site has errors +3 and +3. Another has −3 and −3. What does the overall signed mean tell you?

Every prediction is accurate / The biases cancel

**Example**　The signed mean is (3 + 3 − 3 − 3)/4 = 0. Each squared error is 9, so RMSE is 3. Report overprediction at the first site and underprediction at the second. With only two observations per site, check fresh rows before claiming a persistent pattern.

**Common mistake**　The sum is zero even though each prediction misses by three. Examine magnitude and direction separately.

**Try it**　If errors are +3, +3 at one site and −3, −3 at another, compute each site’s mean error and overall RMSE. Which result would you show someone investigating a site-specific offset?

**Starting hint**　Make two columns for each site, one for signed errors and one for squares. Which column preserves direction?

**Check your approach**　With prediction minus observation, site means of +3 and −3 indicate overprediction and underprediction respectively. Overall signed error averages to zero, but RMSE = √((9 + 9 + 9 + 9)/4) = 3. Show both site means to identify the direction of each offset. Check more examples before treating it as persistent.

Use the same subgroup check when a recommendation system reports one impressive average.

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

Practice sequence D24.1, D24.4, D24.P3, D24.P7, D24.P8, D24.P1 · Advanced · Requires D18 dot products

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

##### Turn a table of scores into a sequence of vectors

Apply softmax across the n keys separately for each query. The output $\mathrm{softmax}(QK^\top/\sqrt d)V$ has one row per query and one column per value coordinate. For n tokens attending to one another there are n² scores and each dot product costs order d. Doubling sequence length quadruples the number of scores in a dense implementation.

##### Can we learn before anyone labels the data?

Self-supervision can hide a token and train an encoder to recover it from context. Keep the answer out of the input. To transfer that encoder, freeze it and train a prediction head on labelled examples. Then update part of the encoder too. Compare both with a local baseline on identical splits.

**Predict**　Two keys have scaled scores 0 and ln 3. Their values are 1 and 5. What does the query receive?

4 / 3

**Example**　The queries have width 4. Divide the first raw row [0, 2 ln 3] by √4 = 2. Exponentiating gives [1,3], hence weights [1/4,3/4]. The first output is 1/4 + 15/4 = 4. The second query is all zeros, so the scores tie and its output is 3.

**Common mistake**　Three would give both values the same weight. The second key receives three times the weight of the first.

**Try it**　Use attention rows [1/4,3/4] and [1/2,1/2]. Replace the scalar values by (1,0) and (5,8). Predict both outputs before changing the code. How would you test whether a pretrained encoder helps?

**Starting hint**　Compute the first coordinate for both rows before mixing the second coordinate. Reuse each row’s weights.

**Check your approach**　Mix each coordinate with the same weights. Row one is (4,6) because 3/4 of 8 is 6. Row two averages the vectors to give (3,4). The two outputs each have two coordinates. For the transfer test, compare a frozen pretrained encoder and a frozen randomly initialized copy with identical head training, labelled rows and evaluation splits. Use several seeds. An advantage suggests the learned features help on this task.

A weighted average describes what the model combines. Evaluation asks whose outcomes that average may conceal.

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

Practice sequence D24.3, D24.P2, D24.2, D24.5, D24.P4, D24.P5, D24.P6, D24.P9 · Intermediate · Requires Matrix factors and rates

**Quick refresher**　A reader likes two of five suggested books. There are eight relevant books in all. Which denominator measures coverage of the relevant books?

**Reasoning**　Recall divides by all eight relevant books, giving 2/8. Precision asks about the five suggestions, giving 2/5. A model’s internal dot product ranks books, while these rates evaluate the resulting choices.

#### What might a single performance number hide?

Imagine recommending books from a table where each row is a reader and each column is a book. Most entries are blank. A blank could mean the reader has never seen the book. Treating every blank as dislike would quietly change the meaning of the data.

Give each reader and book a short vector. Their dot product estimates the match. Ratings can reveal a shared taste without genre labels. For a new reader there are no ratings yet. This is the cold-start problem.

Now evaluate the recommendations. An overall success rate mixes frequent readers with newcomers. Break down the results by available history and count how many relevant books each group actually received. Identical numbers of recommendations can still leave one group missing most of its relevant books.

**Quick check**　Both groups received four recommendations. Does that guarantee equal recall?

**Reasoning**　No. If each group had four relevant books, retrieving four for one group and one for the other gives recalls of 100 percent and 25 percent.

#### What can a recommendation score conceal?

A recommender can give each user and book a short vector of learned preferences or attributes. Their dot product predicts a rating. This is matrix factorization. A new user has no history from which to estimate a personal vector. In this cold-start case compare a popularity fallback with one using permitted metadata. Inspect how each treats newcomers.

##### What can a model learn by rebuilding a reading history?

The same reading history can train an autoencoder. Encode which books a reader chose as a shorter vector, then decode it to reconstruct the choices. Compare the reconstructed list with the original. A system that remembers popular books could reconstruct most entries yet lose the reader’s one rare interest. Test whether it can rank a held-out book highly.

##### What would make the ranking more reliable?

Suppose recommendations vary wildly with the training sample. Bagging trains models on resampled rows and averages their predictions. If the errors differ, averaging can reduce that variation. If instead all models underrate the same books, consider boosting. Each new model tries to correct the combined prediction so far. Compare on the same held-out readers.

Does a high score depend on popularity? Shuffle that column and measure the score drop. If two columns duplicate popularity, shuffle them together using the same permutation. The drop measures the model’s reliance under this perturbation. It cannot tell you what would happen if you made a book more popular.

##### Who benefits from the recommendations?

To audit outcomes, define the denominator first. Selection rate divides all selected cases by the group size. Recall divides correctly selected positives by the number of actual positives. Equal selection rates can coexist with unequal recall. Report uncertainty for small groups and avoid publishing rare attribute combinations that could identify a person even after names are removed.

**Predict**　Two groups each receive four recommendations out of ten items. Can you conclude that they have equal recall?

No, count the relevant items reached / Yes, both received four

**Example**　Reader factors (2,1) and book factors (1,3) give a score of 5 by dot product. Now check who benefits. Each group sees four recommendations among ten books. A receives three of its four relevant books. B receives one of its two. Use those counts in the comparison below.

**Common mistake**　Four out of ten measures selection. Recall divides relevant recommendations by all relevant items in that group.

**Try it**　Each group receives four recommendations among ten books. A gets three of four relevant books, B gets one of two. Compare selection, recall, pooled recall and equally weighted mean recall. Which group has more influence on pooled recall?

**Starting hint**　Write the denominator beside every fraction. For a pooled rate, combine the underlying counts before dividing.

**Check your approach**　Both selection rates are 4/10. Recall is 3/4 for A and 1/2 for B. Pooled recall is (3 + 1)/(4 + 2) = 4/6. A contributes four of the six relevant books, so its recall has twice the weight of B’s. Giving the groups equal weight yields (3/4 + 1/2)/2 = 5/8.

When choosing a repair, measure what went wrong in the affected group before ranking fixes.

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

##### Which repair will recover the most marks?

Rank the causes by recoverable marks. Select up to three and reconstruct each before opening the reference. Write the incorrect rule you were using, its replacement and a small input on which the two rules disagree. The last step turns an intention to be careful into a testable repair.

**Predict**　Three independent sign errors lost two marks each. One omitted argument lost five. If both fixes cost the same and recover all marks, which comes first?

The recurring sign error / The five-mark omission

**Example**　Three separate sign errors cost 3 × 2 = 6 marks. If all three instead followed from one early mistake, count only marks a correction could actually recover. For a squared residual, check that your sign convention also reaches its derivative.

**Common mistake**　The largest single loss need not be the largest recoverable total. Count independent losses once each.

**Try it**　If you reverse the definition of the residual throughout a squared loss calculation, does the final weight gradient change? Give a numerical example that would catch an inconsistent sign.

**Starting hint**　Write the residual and its derivative side by side. Reverse the convention in both columns.

**Check your approach**　At x = 2 and target 3, let the prediction be wx with w = 1. The residual and its slope are −1 and 2. Reversing the convention gives 1 and −2. Either way the gradient of the square is 2 × residual × slope = −4. Reversing only one sign would give +4.

Turn the leading cause into a new test that would fail if the old rule were still in use.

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

##### How do you know the repair will last?

Use the same idea for dimensions. Multiplying [4,3] by [3,2] gives [4,2]. Reversing the order makes the inner dimensions 2 and 4 disagree. A test with equal square matrices would never expose that mistake.

On the two-hour plan, use 35 minutes for the audit, 45 for two retests and 40 to start the rebuild. Carry the remaining 20 minutes forward. With 270 minutes, allow 60–75 per skill and consolidate the retests in the remaining block. Keep unfinished work visible.

**Predict**　A batch of three has mean 2. A batch of one has mean 6. What is the mean over the four examples?

4 / 3

**Example**　The first three rows contribute 3 × 2 = 6. The final row contributes 1 × 6 = 6. Divide 12 by four rows to get 3. The result is closer to 2 because three quarters of the rows came from that batch.

**Common mistake**　Averaging the two means directly gives the lone example the same influence as three examples. Recover the totals first.

**Try it**　Hide the example. Keep means 2 and 6 and change the group sizes to 2 and 4 respectively. Predict which mean the result is closer to before you calculate. Apply the same retest principle to your selected repairs.

**Starting hint**　Turn each mean back into a total using its group size. Count how many observations contributed overall.

**Check your approach**　With batch means 2 and 6 and sizes 2 and 4, the overall mean is (4+24)/6 = 14/3. Equal weighting would give 4. The true value must sit closer to 6, because that batch contains twice as many rows.

Check the repair on a new input. Record what changed and what you would check first if the same mistake returned.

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

Practice sequence D26.1, D26.2, D26.3, D26.4, D26.5, D26.P1, D26.P2, D26.P3 · Intermediate · Requires D01 · written reasoning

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

##### Which part deserves another attempt?

A question worth 12 marks in 30 minutes averages 2.5 minutes per mark. Ten minutes stuck on a two-mark lemma is a reason to reassess. Write exactly what is missing, state what would follow if it were true and move to an independent part. On returning, a precise missing inequality is easier to attack than an empty page.

**Predict**　Part B uses a lemma from part A. You can apply the lemma but cannot prove it yet. What preserves the reasoning you do have?

Treat A as proved without comment / State the assumption and solve B conditionally

**Example**　Write “Assuming the bound from A” and use it to work B. Mark the missing proof on your outline. If a later part needs only B, continue under the same assumption. Return to A during the proof slot.

**Common mistake**　An unmarked assumption hides the gap. State exactly which result B relies on so the later steps can be checked.

**Try it**　On a blank outline, mark a result needed by a later part. Suppose its proof stalls. Write one claim you can check directly and one conclusion that still depends on the missing proof.

**Starting hint**　Draw arrows from the shared result to each dependent part. Which calculation could a reader verify under an explicit assumption?

**Check your approach**　For example, label A as the unproved claim “Every route costs at least 12.” In B, verify an actual route costs 12. In C, write “If A holds, the route in B is optimal because it attains the lower bound.” The route cost is independently checkable. The optimality claim remains conditional.

During review, find the first unsupported implication before rewriting the whole proof.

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

**Predict**　A student claims that −2x ≤ −6 means x ≤ 3. Which test value exposes the mistake?

4 / 3

**Example**　Substitute 4. The original inequality reads −8 ≤ −6, which is true. The proposed x ≤ 3 rejects it. Dividing by a negative reverses the order, so the correct solution is x ≥ 3.

**Common mistake**　Both proposed directions include the boundary. A point strictly to one side can distinguish them.

**Try it**　Solve −3x ≤ 12. Choose a value that distinguishes the correct direction from the reversed one. Why does the boundary alone fail?

**Starting hint**　Place the boundary on a number line. Try a point strictly on one side in the original inequality.

**Check your approach**　Dividing by −3 gives x ≥ −4. Test zero. The original says 0 ≤ 12, which is true. The mistaken rule x ≤ −4 would reject zero. At x = −4 both rules agree, so checking equality alone cannot detect this error.

Take the first unsupported step to your next repair session. Change one assumption and solve again without opening the original answer.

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

**Quick check**　A halfway update takes 4 to 5 with a target of 2. Which quick check catches the error before you redo the arithmetic?

**Reasoning**　A halfway update must lie between 2 and 4. Getting 5 means the estimate moved away from its target. Check the order of subtraction. The correct change is half of (2 − 4), giving 4 − 1 = 3.

#### Recall the condition that makes a formula true

Choose up to ten persistent errors. In the first 25 minutes, derive the formulas behind them from their defining operations. A gradient follows a chain of local slopes. A probability divides one compatible weight by the total weight. A value recurrence separates the first reward from the remaining return.

Reconstruct one example from each group. A gradient must have the same shape as its parameter. A probability row must be nonnegative and sum to one. A discounted return must reduce to the immediate reward at γ = 0. These are fast ways to reject an impossible answer. Passing them alone does not prove correctness.

##### Decide what still needs practice

Use 35 minutes on one unresolved proof. State the claim with its quantifiers, try the smallest admissible case and identify the step that remains general. Use a lemma or invariant to justify it, or construct a counterexample if the statement fails. Record the first step you would still need help to reproduce.

**Predict**　The reward is 2, discount 0.5 and best next value 6. From Q = 4 with learning rate 0.5, what is the new nonterminal estimate?

5 / 4.5

**Example**　The target is 2 + 0.5 × 6 = 5. Go halfway from 4 to 5 to get 4.5. If the reward ends the episode, the target is simply 2 and the update lands halfway between 4 and 2, at 3.

**Common mistake**　Five is the target. The estimate moves only halfway from 4 toward it.

**Try it**　With reward 2, discount 0.5, current Q = 4 and step size 0.5, double the best next value from 6 to 12. Recompute both the continuing and terminal updates.

**Starting hint**　Write two targets before updating either estimate. Which target can depend on the next state?

**Check your approach**　With a successor value of 12 the continuing target is 2 + 0.5 × 12 = 8. Moving halfway from 4 gives 6. The terminal target stays at 2 and the update stays at 3, because no future rewards can follow the terminal state.

Use a changed condition such as termination to test whether you remembered the rule or just the number.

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

##### What belongs on the final checklist?

Keep the last 5–65 minutes of the 90–150 minute session for light review and logistics. Check the organizers’ current instructions on libraries, hardware, AI assistance, internet access and reference sheets. Confirm travel and meeting arrangements, pack the permitted materials and protect rest.

**Predict**　The model loads without error. Which test can catch reversed class columns?

Decode a known row and verify the class / Check that the file exists

**Example**　Suppose a known cat should decode from column zero. Check that the saved mapping and the exported header both give that column the same meaning. A single row can expose a reversal. Check the full ID order separately.

**Common mistake**　File presence tests storage. Send a known example through the entire pipeline to test its meaning.

**Try it**　Choose one unresolved concern and name the smallest test that would expose it. Verify your files and backups, then check the schedule, permitted tools and charger.

**Starting hint**　Choose a specific failure you might miss on a normal run. What is the smallest input on which you know the correct result?

**Check your approach**　A useful final list pairs each remaining concern with a small action. For a fragile export, verify a known row and the complete template order. For a fragile proof, state the missing assumption aloud and try a boundary case. Leave major new topics for a later session.

Finish with a clean run, a verified output and a short list of any checks you still cannot explain.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D27 | D27-2 | Readiness | Required | D27.P2 | Reviewed |
| D27 | D27-2 | workflow rehearsal | Required | D27.2, D27.P4 | Reviewed |
| D27 | D27-2 | camp logistics | Required | D27.P2 | Reviewed |
| D27 | D27-2 | Camp rules | Required |  | Reviewed |
| D27 | D27-2 | Apply the section check | Required |  | Reviewed |
| D27 | D27-2 | Meet the day pass condition | Required |  | Reviewed |
