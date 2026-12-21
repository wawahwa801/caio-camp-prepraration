# Timeline teaching inventory

Each row inherits its prerequisite, outcome, worked example, derivation, ungraded check and evidence from the section linked by its anchor. Block order determines the reading sequence. Only the practice column denotes an exercise connection. A blank leaves the concept with its embedded check and no claimed bank match. Reviewed rows are anchored to the tested section snapshots in timeline-evidence.json. See TIMELINE-REVIEW.md for the scope and limitations. Line numbers count Timeline paragraphs including blank lines.

The source is [inventory.json](src/curriculum/inventory.json). Run `node chapters.mjs --write` to regenerate. See [exercise coverage](COVERAGE.md) for individual priorities, difficulty and assessed outputs.

## D01 · Timeline 56–60

**Pass evidence**　A baseline mathematical diagnostic and five highest-impact weak areas. Pass criterion: you know exactly what stopped you on each attempted question.

| Timeline paragraph | Where to verify instruction or practice |
|---|---|
| 56 | D01-1 |
| 57 | D01-1 |
| 58 | D01-2 |
| 59 | D01-2 |
| 60 | D01-1, D01-2 |

### D01-1 · Read a multipart paper

Practice sequence D01.1, D01.2, D01.P1, D01.P2, D01.P4 · Introductory · Requires Basic algebra

#### What does a complete answer look like?

Imagine a question asks for the smallest possible cost of a trip. You find a route that costs 12. You have shown that a trip costing 12 exists. Someone else might still find a route costing 10. What would settle the argument?

Suppose every route has to cross a bridge costing at least 5 and take a ferry costing at least 7. These are separate charges and all other costs are nonnegative. Every route must therefore cost at least 12. This is a lower bound, a number the cost cannot fall below. Together with your route it proves the minimum is exactly 12.

Read the parts of a paper as a chain of smaller requests. “Construct” asks for the route. “Show that no cheaper route exists” asks for the argument about all routes. If you get stuck constructing one, you can still explain the lower bound. Mark which facts you have proved and which you are assuming.

**Quick check**　Would a route costing 14 settle the question?

**Reasoning**　It would put the minimum somewhere from 12 to 14. A cheaper route might still exist.

#### How it works

A scientific answer must explain why a claim follows. Scan the verbs first. If part (b) uses the bound in (a), state that assumption and continue even when (a) is unfinished. Label the gap so a marker can assess the rest.

“For every” and “there exists” ask for different evidence. One working input proves existence. One failing input disproves a universal claim. To prove that a bound is sharp, establish it for every allowed input, then exhibit one that reaches it. These are separate steps worth writing on separate lines.

**Example**　For a real x, (x−3)²≥0 proves x²+9≥6x. Substitution at 3 proves equality is attainable. Testing 3 alone would miss the universal claim.

**Outcome and check**　Spend 20 minutes mapping the rounds and guide, then 40 on two unseen multipart R12 problems without notes. Offline, use the local diagnostic and record the route. Underline the first unsupported line in each part.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D01 | D01-1 | Paper triage | Required | D01.P1 | Reviewed |
| D01 | D01-1 | scientific justification | Required | D01.3 | Reviewed |
| D01 | D01-1 | partial credit | Required | D01.3, D01.P4 | Reviewed |
| D01 | D01-1 | diagnostic | Required | D01.P2 | Reviewed |
| D01 | D01-1 | Apply the section check | Required |  | Reviewed |

### D01-2 · Audit a practical result

Practice sequence D01.3, D01.P3, D01.P5 · Introductory · Requires Reading a table

#### How could a good prediction end up on the wrong row?

A teacher hands back two quizzes with scores of 80 and 95. Both scores are correct, but the names are missing. Even a perfect calculation is useless until someone can connect each score to the right student. A prediction file has the same problem.

A dataset is a table of examples. Each row usually describes one example, and each column records something about it. An identifier, or ID, tells you which example the row belongs to. The target is the answer you want to predict. A model is a rule that uses information available about a row to estimate that answer.

Start a practice run with just two rows whose correct answers you can track by hand. Keep the original file untouched. Save the instructions and the output separately, then reopen the output as a fresh table. Follow one ID from the input all the way through. Write down the first place where its value or position differs from what you expected.

**Quick check**　Both files contain two rows. What could still be wrong?

**Reasoning**　One ID could appear twice while another is missing. Check for duplicates before comparing the set and order of IDs.

#### How it works

A practical submission has to run again and produce one prediction per requested ID. Keep raw inputs separate from notebooks, mock attempts and exported submissions. Give each attempt its own folder with seed, metric and run order. Create separate theory, practical notebook, mock and submission folders. In the error log record source, part, time spent, marks, cause, repair and retest date. In the experiment log pair each hypothesis with a seed, split, metric and result.

An audit needs a proposed cause and a check that could disprove it. If a validation score changes from .68 to .82 after changing both the split and the model, the gain has no identifiable cause. Keep the original split and rerun only the new model. File the question, attempt and blocker together. In a separate run log record the code version, data version, seed, split, metric and output path so you can recover the experiment without relying on memory.

Imagine a notebook that loads a table in cell 4 and cleans it in cell 2. It can appear to work after you run those cells out of order. Restart with an empty session and run top to bottom. The first undefined variable identifies the earliest missing dependency. Move the load before the cleaning step and repeat from an empty session.

**Example**　Expected IDs [7,9] and output [9,7] pass a length check but fail order. Knowing the contract and sorting incorrectly is execution error. Assuming order never matters is a conceptual gap.

**Outcome and check**　Spend 20 minutes recording cause, lost marks and a changed-input retest for each miss. Use the last 10 to set up folders and rank five weaknesses by recoverable marks.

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

**Pass evidence**　Derive the gradient without peeking and independently check it numerically.

| Timeline paragraph | Where to verify instruction or practice |
|---|---|
| 63 | D02-1, D02-2 |
| 64 | D02-1, D02-2 |
| 65 | D02-1, D02-2 |
| 66 | D02-1, D02-2 |

### D02-1 · Follow a residual

Practice sequence D02.1, D02.2, D02.P3, D02.P7 · Intermediate · Requires Dot products

#### How does changing one weight change a mistake?

Suppose a delivery service charges a fixed fee plus a price per kilometre. Let x be the distance, w the price per kilometre and b the fixed fee. Our prediction is wx + b. The numbers w and b are parameters, the parts of the rule we can adjust as we learn from past deliveries.

For a trip of 3 km, try w = 2 and b = 1. We predict 7. If the actual charge was 9, the prediction minus the actual charge is −2. This signed difference is the residual. Squaring it gives a loss of 4. Squaring keeps an overestimate on one trip from cancelling an underestimate on another. Averaging these squares gives mean squared error, or MSE.

Raise w by 0.1 and leave b alone. The prediction rises by 0.3, the residual becomes −1.7 and the loss falls to 2.89. Distance magnifies the effect of the price change. The chain rule tracks these two links separately, from price to prediction and from prediction to loss.

**Quick check**　What happens if we raise b by 0.1 instead?

**Reasoning**　Every trip costs 0.1 more, regardless of distance. For this trip the new residual is −1.9 and the loss is 3.61.

#### How it works

A partial derivative moves one parameter. Multiply rates along a path and add across rows. For r=Xw−y each row contributes 2rᵢxᵢ to squared error. Here xᵢ is a feature vector, w holds weights and y holds targets. Stack rows and average to obtain 2Xᵀr/n. For logistic p=1/(1+exp(−z)), differentiate −y log p−(1−y)log(1−p) to get (p−y)/(p(1−p)). Multiplying by p(1−p) leaves p−y.

Take one row with x=3 and prediction wx+b. Increasing w by a small amount h increases the residual r by 3h. Squaring changes the loss by (r+3h)²−r²=6rh+9h². Divide by h and let h approach zero. The slope is 6r. A bias change instead adds h to r, giving slope 2r. This explains both factors in the chain rule.

**Example**　With x=3, y=1, w=0 and zero bias, the MSE slope is −6 and logistic slope is −1.5. For d inputs and k outputs, Xᵀ times n×k errors returns d×k.

**Outcome and check**　Redo both slopes for x=2. Explain why the bias gradient omits x.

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

#### How far should an adjustment take us?

Picture a graph with one adjustable weight along the bottom and the penalty for mistakes up the side. Training means looking for a low point on this graph. At your current position the slope tells you which way the curve rises and how steeply. A negative slope means that moving a little to the right reduces the penalty.

Consider the bowl $L(w)=(w-2)^2$. At w = 1, moving a tenth to the left gives a loss of 1.21. Moving a tenth to the right gives 0.81. Across a distance of 0.2 the loss changed by −0.4. Dividing gives a slope estimate of −2. Using values on both sides like this is called a centered difference.

Gradient descent subtracts the slope multiplied by a positive number called the learning rate. Subtracting a negative number moves us right. At a rate of 0.25 the first move is 0.5. At the new position, measure the slope again. The curve is flatter now, so keeping the same learning rate produces a smaller move.

**Quick check**　Where does the second step land?

**Reasoning**　At 1.5 the slope is −1. Subtracting 0.25 times −1 takes us to 1.75, halfway across the remaining gap.

#### How it works

Full descent averages all rows. SGD samples a row or batch, gaining cheaper noisy updates. A convex graph lies below each chord, so a lower point would imply immediate downhill movement from any proposed local minimum. Multiple valleys break that guarantee. L2 adds 2λw to the slope. L1 adds λ sign(w) away from zero and permits any slope in [−λ,λ] at zero, allowing exact zeros. At rate .25 on the bowl below, starting at 1 gives 1.5 then 1.75. Each step halves the distance to 2. At rate .001 the first move is only .002, so even a safe step can waste the budget.

For $f(w)=(w-3)^2$, adding $2w^2$ gives derivative $6w-6$, so the L2 optimum is $w=1$. Adding $2|w|$ instead gives slopes $2(w-3)+2$ for positive $w$ and $2(w-3)-2$ for negative $w$. The optimum is $2$. If the data term were $(w-.5)^2$, the slopes at zero would straddle zero and L1 would set the weight exactly to zero. This kink explains sparsity. Squaring or averaging convex residual losses preserves convexity. A neural network with weights multiplied across layers can have negative curvature in some joint parameter directions even if each layer is affine in its own weights.

For loss w² the slope is 2w. A step of size η gives the next weight (1−2η)w. Start at 4. With η=.75 the weights are 4, −2, 1. The sign alternates while the loss falls. At η=1 the magnitude never changes. Convexity alone cannot rescue an oversized step.

**Example**　For L=(w−2)² at w=1 the centered slope is (0.81−1.21)/0.2=−2. Step size .5 lands at 2. Size 1.5 overshoots to 4 and raises loss.

**Outcome and check**　Sketch the second coordinate by adding b². Draw level sets and verify one slope without notes.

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

**Pass evidence**　Complete four kernel/SVM calculations accurately.

| Timeline paragraph | Where to verify instruction or practice |
|---|---|
| 69 | D03-1, D03-2, D03-3 |
| 70 | D03-1, D03-2, D03-3 |
| 71 | D03-1, D03-2, D03-3 |
| 72 | D03-1, D03-2, D03-3 |

### D03-1 · Separate two classes

Practice sequence D03.P3 · Intermediate · Requires Dot product and Euclidean length

#### Why leave space between two classes?

Imagine sorting fruit using weight and sweetness. Each fruit becomes a point on a sheet of paper, with one measurement on each axis. A straight line can serve as a decision boundary. On one side we predict one kind of fruit, and on the other side we predict the other kind.

Suppose many lines separate every training point correctly. A line passing very close to a fruit could change its prediction after a tiny measurement error. A support vector machine looks for a wide clear strip between the two classes. The closest points constrain how far the edges of that strip can move. These points help determine the boundary.

To describe the line with numbers, multiply each measurement by its weight, add the results and include a constant offset. Call the result a score. Zero marks the boundary. Positive and negative scores tell us the side. For a meaningful distance, divide the magnitude of the score by the length of the weight vector.

**Quick check**　What if every weight and the offset are doubled?

**Reasoning**　Every score doubles, but the zero line stays put. The weight vector also doubles in length, so the geometric distances stay the same.

#### How it works

The normal w points across the plane w·x+b=0. Moving t units along w/‖w‖ changes score by t‖w‖. Hence the planes at ±1 are 2/‖w‖ apart. Fix labels y=±1 and minimize ‖w‖²/2 subject to y score≥1. Tight points touch the margin. Soft margins allow shortfalls ξ≥0 at cost CΣξ. Large C makes violations expensive. A constraint multiplier measures the cost of tightening a constraint. In the dual below, each nonnegative multiplier weights a margin constraint. At an optimum a strictly satisfied constraint has multiplier zero.

A score tells you which side of the boundary a point occupies. Multiplying every weight and the bias by ten leaves that boundary unchanged but multiplies the score by ten. Divide by the length of the weight vector to recover a distance independent of this choice of scale. A positive example with score .4 is classified correctly yet lies inside the unit margin.

**Example**　For w=(2,0), b=−2 the boundary is x₁=1. A positive at 1.25 scores .5 and needs ξ=.5. Its signed distance is .25.

**Outcome and check**　Draw both rails. Move the positive to .75 and distinguish a margin violation from a classification error.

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

#### How can a straight boundary separate a curved pattern?

Place three observations on a number line. The points −2 and 2 belong to one class, and 0 belongs to another. A single cut cannot put both ends on one side while leaving the middle on the other. The useful information here is how far a point is from zero.

Give each observation an extra measurement, its square. The points now have coordinates (−2, 4), (0, 0) and (2, 4). A horizontal line at height 2 separates the classes. This recipe for turning an input into a new list of measurements is a feature map.

A dot product pairs up two lists, multiplies matching entries and adds the products. For (1, 2) and (3, 4) it gives 3 + 8 = 11. Some learning methods only need these pairwise comparisons. A kernel calculates the dot product of mapped inputs directly. To justify a proposed kernel, one option is to exhibit a map whose dot product gives exactly the proposed formula.

**Quick check**　Why does the polynomial map below use a square root of two?

**Reasoning**　The two middle entries multiply to give 2xz, the cross term in the expansion of $(1+xz)^2$.

#### How it works

Index examples by i and j. Write φᵢ for the mapped input, yᵢ for its label and Kᵢⱼ for the dot product of two mapped inputs. Subtract Σαᵢ(yᵢ(w·φᵢ+b)−1) from the hard objective, with α≥0. Stationarity gives w=Σαᵢyᵢφᵢ and Σαᵢyᵢ=0. Substitution gives the dual to maximize, $\sum_i\alpha_i-\frac12\sum_{i,j}\alpha_i\alpha_j y_i y_j K_{ij}$. Slack adds the cap αᵢ≤C. Only nonzero coefficients contribute to the score ΣαᵢyᵢK(xᵢ,x)+b. Its sign predicts class. It has no probability scale. A sign change on a line cuts it only once. If ±1 are positive and 0 negative, a linear threshold on x² at .5 separates them. This is a curved decision rule in the original coordinates. In the general polynomial kernel (x·z+c)ᵈ, a nonnegative offset c and positive integer degree d produce a sum of weighted feature products.

A Gram matrix records all pairwise dot products, including each vector with itself. For vectors u and v, expand the squared length of au+bv. You get a²(u·u)+2ab(u·v)+b²(v·v). That is the matrix quadratic form, and a squared length cannot be negative. Checking individual entries for positivity would miss this argument.

**Example**　For (1+xz)² use φ(x)=(1,√2x,x²). Swapping arguments preserves the dot product. For any finite sample cᵀKc=‖Σcᵢφᵢ‖²≥0. Symmetry alone fails for [[1,2],[2,1]] because c=(1,−1) gives −2.

**Outcome and check**　Fill the D03.1 matrix editor. Independently rebuild the displayed matrix for −1,0,1. Recover w for linear inputs −1,+1 with matching signs and both α=.5.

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

#### How local should an example’s influence be?

Suppose you want to estimate the temperature at a park using nearby weather stations. A station across the road should probably count more than one far away. The choice that matters is how rapidly influence fades with distance.

A radial basis function, or RBF, gives a similarity of 1 at zero distance. As distance grows, similarity falls toward zero. The parameter gamma controls how quickly. With a large gamma even a small move can leave the neighbourhood of a training point. This lets a classifier draw tiny regions around individual examples, including examples that were labelled incorrectly.

There is a second choice. The parameter C controls the cost of violating the margin. Try three choices for gamma and three for C. Pair every gamma with every C to make nine combinations. Give each combination the same training and validation examples, so an easier split cannot make one setting look better.

**Quick check**　Why rescale measurements before computing distance?

**Reasoning**　A distance of one kilometre becomes 1,000 in metres. Without rescaling, the choice of unit alone could make that feature dominate the comparison.

#### How it works

The RBF kernel exp(−γ‖x−z‖²) decays to 1/e at distance 1/√γ. A large scale feature can dominate distance, so estimate scaling on training rows. Hold the split fixed to isolate C and γ.

RBF similarity is $K(x,z)=\exp(-\gamma\|x-z\|^2)$. A kernel score adds weighted similarities to support vectors and an offset. A positive support vector contributes positively and a negative support vector subtracts influence nearby. Thus a local island of positives can be surrounded by negatives without a straight boundary. At distance 2, changing $\gamma$ from .25 to 1 lowers similarity from about .368 to .018. Compare gamma values with the same scaling and folds so the effect is separable from the effect of changing $C$.

To isolate the effect of one setting, read across a row with C fixed. A narrow kernel gives almost no similarity between distant points. If training accuracy rises while validation accuracy falls, the boundary may be fitting isolated points. Compare the same validation rows each time so a change of sample cannot explain the gap.

**Example**　At distance 2, γ=.25 gives .368 while γ=1 gives .018. A model with near-perfect training and weak validation may be fitting isolated points.

**Outcome and check**　Use D03.3 to cross three C values with three gamma values. Record both scores per cell, justify one validation choice and repeat four hand calculations unaided.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D03 | D03-3 | RBF | Required | D03.3, D03.P7 | Reviewed |
| D03 | D03-3 | gamma | Required | D03.3, D03.P7 | Reviewed |
| D03 | D03-3 | validation grid | Required | D03.3 | Reviewed |
| D03 | D03-3 | Apply the section check | Required |  | Reviewed |
| D03 | D03-3 | Meet the day pass condition | Required |  | Reviewed |

## D04 · Timeline 75–77

**Pass evidence**　Calculate a posterior and explain precisely why P(A|B,C) need not equal P(A|B).

| Timeline paragraph | Where to verify instruction or practice |
|---|---|
| 75 | D04-1, D04-2 |
| 76 | D04-1, D04-2 |
| 77 | D04-1, D04-2 |

### D04-1 · Restrict a joint table

Practice sequence D04.1, D04.P3, D04.P4, D04.P6 · Introductory · Requires Fractions

#### Which cases belong in the denominator?

Picture 40 cards. Each has a letter, A or B, and a second mark, signal or quiet. A joint table is a way of sorting these cards into four piles. The cell for A and signal counts only cards carrying both marks.

Suppose six cards are A with a signal and four are A and quiet. If you draw from the whole deck, ten of forty cards are A. Adding across the two piles removes the distinction between signal and quiet. This is called marginalizing over the mark.

Now someone tells you the drawn card has a signal. Set every quiet card aside. If nine B cards also have a signal, there are fifteen possible cards left. Six of those fifteen are A. The information changed the group you are drawing from, even though the original table stayed the same.

**Quick check**　Is the chance of a signal given A also six out of fifteen?

**Reasoning**　Given A, you keep the ten A cards. Six have a signal, so the answer is six out of ten. The same six cards appear in both calculations.

#### How it works

Joint cells count intersections. Sum a row to remove the column variable. Conditioning restricts the denominator to the observed event. Thus P(A given S)=P(S given A)P(A)/P(S). For a binary indicator its mean is p and variance E[X²]−p²=p(1−p).

Expectation weights a value by its probability. If a count $X$ equals 0 or 2 with probabilities .75 and .25, $E[X]=.5$ and $E[X^2]=1$. The variance is $E[X^2]-E[X]^2=.75$. Conditioning changes the weights. If evidence changes the probability of 2 to .5, the conditional expectation becomes 1. In a network, marginalization likewise sums over the hidden cases with their probabilities before conditioning on the observed evidence.

Turn the table into people. Among 100 people suppose 20 have condition A, 12 of those test positive and another 8 without A test positive. Among people with A the positive fraction is 12/20. Among positive tests the fraction with A is also 12/20 here by coincidence. Add ten false positives. Only the second denominator changes, to 30.

**Example**　Among 40 cases A has 6 signals and 4 quiet, B has 9 signals and 21 quiet. P(A)=.25 but P(A given signal)=6/15=.4.

**Outcome and check**　Recompute for quiet and average the two posteriors with their event frequencies.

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

#### How should a second clue change our belief?

Imagine two boxes of coloured tiles. You choose a box at random, then draw a tile, replace it, mix and draw again. You can see the colours, but the identity of the box is hidden. Each colour gives you evidence about which box was chosen.

Box A produces red with probability 0.8 and box B with probability 0.2. Start with equal chances for the boxes. After one red, the weights are 0.5 × 0.8 = 0.4 and 0.5 × 0.2 = 0.1. Divide each by their sum to get probabilities 0.8 and 0.2. These updated beliefs become the starting point for the next draw.

Given the box, replacing and mixing makes the draws independent. Without knowing the box, the first red makes a second red more plausible. This distinction matters when a classifier multiplies evidence from several features. Two measurements of the very same event could make the prediction much too confident.

**Quick check**　What if the second tile is blue and red and blue are the only colours?

**Reasoning**　The weights become 0.8 × 0.2 and 0.2 × 0.8. They are equal, so the two boxes are equally likely again.

#### How it works

In S←H→T the hidden class H screens off the features when their conditional joint factors. Sum over H to obtain P(S,T). In A→C←B even independent causes can become dependent when C is observed. If C means at least one cause, ruling out A forces B. To remove a hidden class sum the two joint masses. For the preceding signal counts and the new feature, P(S,T)=(6×.75+9×.25)/40=.16875. Dividing the A term by this total gives the same answer as updating odds.

Suppose two equally common classes independently produce two positive signals with probabilities .8 per signal in one class and .2 in the other. Both signals occur with probability .5×.8²+.5×.2²=.34. Multiplying the two marginal probabilities gives .25. The shared hidden class explains why independence within each class fails after pooling.

**Example**　For binary T, add one to both counts. Observing 8 hits among 10 A and 7 among 30 B gives likelihoods 9/12 and 8/32. Starting from signal odds 6:9, multiply by 3 to get 2:1 and posterior 2/3.

**Outcome and check**　Remove the T evidence and explain the difference. Draw both graphs and circle the conditioned nodes.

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

**Pass evidence**　Run a standalone notebook and rebuild the training loop unaided in a fresh copy. Train, evaluate and save a model.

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

#### How do you read a tensor’s shape?

Start with a small black-and-white picture. Each pixel has a brightness, so you could write the picture as a table of numbers. Stacking several pictures adds another direction in which you can count. A tensor is an array of numbers organized along axes like these.

In the image convention used here, a shape of [8, 1, 28, 28] means eight images, one colour channel per image, 28 rows and 28 columns. Pick one image, then its only channel, then a row and a column. You have arrived at a single brightness value.

A batch is the group of examples the model processes together. Many operations apply the same rule to every example. Adding one number to all pixels is possible because the library treats that number as if it were repeated where needed. This automatic matching of shapes is called broadcasting.

**Quick check**　What changes if the images have red, green and blue channels?

**Reasoning**　The shape becomes [8, 3, 28, 28]. The second axis grows while the number of examples stays eight.

#### How it works

FashionMNIST batches have axes example, channel, height, width. Flatten from axis 1 to preserve B. A bias [10] broadcasts across [B,10] because trailing dimensions match. Autograd records operations on tracked tensors and accumulates derivatives along every path.

Write a tiny batch of two single-channel 2 by 2 images. Its shape is [2,1,2,2]. Each image supplies four numbers, so flattening from axis 1 yields two rows of four. A layer with three output units needs four weights per unit and three biases. Its output has shape [2,3] even if the images are identical.

**Example**　For z=wx+b then L=z², x=3,w=2,b=−1 gives z=5 and gradients 30 and 10. A shared bias receives the sum over rows before mean reduction.

**Outcome and check**　Predict the shape for B=1 and B=17. Find the bug if flattening yields one vector of length 13328.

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

#### Where do the ten class scores come from?

Imagine sorting small photographs of clothing into ten categories. A human might look for sleeves or a heel. A neural network starts with brightness values and learns combinations of them that help distinguish the categories.

Flatten one 28 by 28 image by reading each row in order. This gives 784 numbers. One hidden unit multiplies each number by a learned weight, adds up the products and adds a bias. A ReLU then keeps positive results and replaces negative ones with zero. Using 64 units gives 64 different responses to the same image.

The last layer combines those responses into ten scores called logits. Each position has a fixed meaning, such as coat or sandal. During training the target tells us the index of the correct category. The same network processes every image, so what it learns from one pair of shoes can help with the next.

**Quick check**　Does doubling the batch size double the learned weights?

**Reasoning**　The same weights are reused. The output grows from eight rows of ten scores to sixteen rows of ten scores.

#### How it works

A Dataset returns an image and class by index. A DataLoader collates samples and shuffles training indices. Split training indices once for validation. Assign layers to nn.Module attributes so parameters register. Calling the model runs forward. Flatten, apply Linear(784,64), ReLU and Linear(64,10). Keep model parameters, images and integer targets on the same device. For this CPU lab use model.to("cpu") and assign x, y = x.to("cpu"), y.to("cpu"). Moving only x leaves the loss unable to compare GPU predictions with CPU targets on an accelerator.

Follow one training pair. The dataset returns an image and integer label 7. The loader stacks labels into a vector of length B. The network supplies ten raw scores per image. Cross-entropy uses 7 as a column index and computes the negative log probability for that class. Passing probabilities through a second softmax changes that loss.

**Example**　The first layer stores 64×784 weights and 64 biases. A batch of 8 produces [8,10] raw logits. CrossEntropyLoss takes those logits and eight integer class indices in [0,9]. A second softmax changes the loss.

**Outcome and check**　Use the shared D05 project. Inspect one batch before fitting, check target dtype and range, and explain which layer would reject 783 features.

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

#### Why might an earlier version of a model be better?

Think of someone practising with a set of flashcards. Eventually they may recognize each card by a mark in the corner. Their practice score improves even though they struggle with fresh cards. We need a way to notice this during training.

One epoch is a pass through the training examples. For each batch we predict, measure the loss, compute gradients and let the optimizer adjust the parameters. After an epoch, use a separate validation set to see how the current parameters handle examples that did not supply gradients.

Suppose validation loss falls for two epochs and rises at the third. If lower loss is the goal, the second version is the best observed so far. Save a checkpoint, a copy of its parameter values, when the improvement occurs. Continuing to train changes the live model, so keeping another name for that same object will lose the earlier values.

**Quick check**　Why keep a separate final test set?

**Reasoning**　Choosing an epoch already uses information from validation. A fresh test set lets you evaluate the chosen version without selecting it on that same evidence.

#### How it works

In train mode clear gradients, compute mean loss, backpropagate and step. SGD subtracts learning rate times gradient. Adam rescales with running first and second moments. Compare rates before adding weight decay to discourage large weights. Use eval for dropout and batch statistics, no_grad for validation memory. Weight batch means by row count.

After one batch, verify that the parameter changed and that the labels are integer class indices. After an evaluation pass, verify that the parameter stayed fixed. Dropout stops randomly zeroing activations in evaluation mode, while disabling gradient recording saves autograd memory. Neither operation performs the other. Save the best validation weights at the time they win, then reload them into the same architecture. If validation losses go .52, .44, .48, restore epoch 2 even though epoch 3 finished last. Adjust weight decay or learning rate in separate runs.

Suppose validation loss at three epochs is .8, .5, .7. Save the parameters when the loss reaches .5. Saving a reference to the live model lets epoch three change what you meant to preserve. Serialize the state immediately or copy it, reload it into a fresh model and check predictions on a fixed batch in evaluation mode.

**Example**　Validation losses .62,.49,.54 select epoch two. Save state_dict immediately when loss improves. Reload into the same architecture before the one final test. A live reference to the training model keeps changing. The demo uses an in-memory file to avoid changing your project. On seeded random images expect finite loss and a 2×10 output, with no useful accuracy guarantee. In the FashionMNIST project save the best state to model.pt and load it with weights_only=True.

**Outcome and check**　Rebuild the loop in a blank notebook, leaving the shared project intact. Train, reload and compare predictions in eval mode. Record a shape failure and its repair.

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

**Pass evidence**　Valid full-length output, no target leakage, reproducible CV estimates and documented comparisons.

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

#### What will the model know when it makes a prediction?

Imagine predicting tomorrow’s bus delay. You have the timetable and past journeys. The actual arrival time will only exist after the journey. A model trained with that column might look almost perfect because the table already contains the answer. This is data leakage.

A subtler version happens when filling gaps in the table. Suppose you decide to replace missing travel times with the median, the middle of the sorted values. You must first learn that median from data. Even though no one supplied the answer column, future journeys could influence this choice if you use the whole table.

Draw a line at the prediction date. Learn the replacement value on the earlier side, then apply the same value on both sides. In a pipeline, fitting means learning settings like this. Transforming means using the settings you already learned.

**Quick check**　What if the goal is to predict delays on entirely new routes?

**Reasoning**　Keep entire routes out of training for that evaluation. Otherwise the model could recognize a route it has already seen.

#### How it works

Separate IDs and target before fitting. Stratify independent rows for rare labels, keep repeated people together, block neighboring locations for spatial transfer and train on the past for forecasts. ColumnTransformer sends numeric columns to median imputation and scaling, categories to imputation and one-hot encoding with unknowns ignored.

Suppose training incomes are 2, 4 and one missing value. A training-only median fills the gap with 3. If the validation income of 100 joins the fit, the median becomes 4. The training row now depends on data it should never have seen. Fit the imputer inside each fold and reuse its stored value when transforming held-out rows.

**Example**　A fold seeing [2,4,6] learns median 4. A held-out 100 must leave it at 4. Fit the entire pipeline afresh on each training fold.

**Outcome and check**　Draw raw rows → split → fit branches → concatenate → predictor. Trace a missing amount and an unseen category through validation.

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

#### How can you tell whether a new model actually helped?

Two runners compare times. One ran downhill and the other ran uphill. A faster time tells you little about which runner would win on the same course. Comparing models on different validation rows has the same difficulty.

Divide the examples into groups called folds. For each round, keep one fold for scoring and train on the others. Repeat until each fold has had a turn. Fit the preprocessing again inside each round. Record which rows went into every fold so the next model can run the same course.

Start with a simple reference model, called a baseline. For a score where higher is better, subtract its score from the new score on each matching fold. A positive difference means a gain on that particular group. Look at the individual differences before averaging them.

**Quick check**　If one fold gains 0.12 and another loses 0.10, what should you report?

**Reasoning**　The average gain is 0.01. Report both differences too, because the direction of the change depends on which examples were held out.

#### How it works

Regularized linear models shrink coefficients. Forests average randomized trees to reduce variance. Boosting adds trees that correct current errors. Freeze folds and metric. Tune within training data and reserve an untouched estimate to limit selection optimism. For an additional comparison, k-nearest neighbors votes among the closest training points. An SVM separates classes by margin. Scale numeric columns inside each fold for either distance-sensitive method. Compare both against the same linear reference.

A regularized linear model adds feature effects, so two features must be explicitly crossed to represent their interaction. A tree can split on one feature only within a branch defined by another. A forest averages many decorrelated trees. Boosting fits successive models to improve the current predictions. Scaled k-nearest neighbors predicts from nearby training rows, while a kernel SVM compares weighted similarities to support vectors. Keep fold indices fixed, fit every transformation inside each fold and justify added cost with both mean and fold-by-fold scores.

Pair the scores before averaging. Suppose a new model beats the baseline by .12, −.02 and −.01 on three folds. The mean gain is .03, yet one split supplies the entire benefit. Examine that split for a rare class or duplicated group before claiming the improvement will generalize.

**Example**　F1 pairs (.7,.8) and (.8,.76) give changes +.10 and −.04. The mean gain .03 hides a regression. Inspect per-class misses and subgroup denominators.

**Outcome and check**　Add a missingness indicator alone. Log hypothesis, seed, runtime, folds and outcome. Refit and compare exported IDs with the template in order, including duplicates.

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

**Pass evidence**　Three complete resolution proofs, including one by contradiction. Explain how to negate a query when showing KB entails Q: add ¬Q to KB and derive contradiction.

| Timeline paragraph | Where to verify instruction or practice |
|---|---|
| 105 | D07-1, D07-2 |
| 106 | D07-2 |
| 107 | D07-1, D07-2 |
| 108 | D07-1, D07-2 |

### D07-1 · Prove entailment

Practice sequence D07.1, D07.2, D07.P3, D07.P5 · Intermediate · Requires Boolean OR and negation

#### When does a conclusion have to be true?

Suppose the only rule is “If it rains, the path gets wet.” You see a wet path. Can you conclude that it rained? Imagine a dry morning when the sprinkler ran. The rule still holds and the path is wet, yet the conclusion is false.

In logic a possible world assigns true or false to each basic statement. A premise is a statement we agree to accept. To test an argument, keep only worlds where every premise holds. If the conclusion holds in every remaining world, the premises entail it. A single surviving world where it fails is a counterexample.

Write R for rain and W for wet. The rule forbids just one combination, rain with a dry path. Saying “either there is no rain or the path is wet” rules out exactly that combination. This is why an implication can be rewritten using OR.

**Quick check**　What follows if the path is dry and the rule holds?

**Reasoning**　Rain would force the path to be wet. That possibility is excluded, so it did not rain.

#### How it works

Satisfiable means true under some assignment. Valid means true under all. Entailment requires the conclusion in every model of the premises. Replace A⇒B with ¬A∨B and distribute OR across AND to get CNF, an AND of clauses.

To prove B from A and A⇒B, ask whether the premises could coexist with ¬B. The implication rules out exactly the case A true and B false, so write it as ¬A∨B. Resolve with A to obtain B. Resolving B with ¬B leaves an empty clause, which no assignment satisfies. This contradiction rules out every counterexample.

**Example**　Resolve A∨B with ¬A∨C to infer B∨C. If A holds then C must hold, otherwise B must. This case split proves soundness.

**Outcome and check**　Label each clause as premise, rewrite, negated goal or resolvent. Give a satisfying assignment that shows A⇒B alone cannot entail B.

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

#### How does a general rule apply to one object?

“Every bird is an animal” applies to many possible objects. “Pip is a bird” is about one particular object. To connect them, we need to see how the name Pip fits into the general rule.

A predicate is a statement with spaces for objects. Bird(x) says that whatever x stands for is a bird. In the general rule, x must stand for the same object each time it appears. Replacing every x with Pip gives the statement that if Pip is a bird, Pip is an animal.

Unification finds replacements that make two expressions match. Once they match, you can use the known fact about Pip to discharge the condition. In a written proof, record the two lines you used and the replacement you made so another reader can check the inference.

**Quick check**　Can Pair(x, x) match Pair(Pip, Jo) if the names are distinct constants?

**Reasoning**　No. Matching the first position fixes x as Pip. That same choice fails in the second position.

#### How it works

A substitution replaces a variable consistently. Unification seeks substitutions making two terms identical. P(x,x) cannot match P(a,b) for distinct constants. Rename variables in different rules apart.

Take $\neg P(x)\lor Q(x)$ and $P(a)$. The substitution $x\mapsto a$ makes the complementary literals match and leaves $Q(a)$. Apply the substitution to the entire clause, including the surviving literal. Standardize variables apart when two clauses use the same spelling for unrelated variables. To prove entailment by contradiction, add $\neg Q(a)$, resolve it with the result and reach the empty clause. An assignment satisfying the original facts does not itself prove the entailment.

Read the rule “every bird is an animal” as ¬Bird(x)∨Animal(x). With Bird(kiwi), substitute kiwi for x throughout the clause. The opposite Bird literals cancel and leave Animal(kiwi). Using the substitution on just one occurrence would wrongly claim that every object is an animal.

**Example**　From ¬Bird(x)∨Animal(x) and Bird(t), substitute x=t and resolve to Animal(t). Add ¬Animal(t) to derive the empty clause, impossible under any assignment.

**Outcome and check**　Write three proofs with parent clauses and substitutions. Use a direct inference, a two-rule chain and a refutation by negating the query.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D07 | D07-2 | Substitution | Required | D07.3, D07.P6 | Reviewed |
| D07 | D07-2 | unification | Required | D07.3, D07.P6, D07.P2 | Reviewed |
| D07 | D07-2 | contradiction | Required | D07.1 | Reviewed |
| D07 | D07-2 | annotated proofs | Required | D07.P4 | Reviewed |
| D07 | D07-2 | Apply the section check | Required |  | Reviewed |
| D07 | D07-2 | Meet the day pass condition | Required |  | Reviewed |

## D08 · Timeline 111–114

**Pass evidence**　Manually trace A* and g/f values. work one alpha-beta pruning tree. prune CSP domains using arc consistency.

| Timeline paragraph | Where to verify instruction or practice |
|---|---|
| 111 | D08-1, D08-2 |
| 112 | D08-1, D08-2 |
| 113 | D08-1, D08-2 |
| 114 | D08-1, D08-2 |

### D08-1 · Order a frontier

Practice sequence D08.1, D08.P5, D08.P7 · Intermediate · Requires Nonnegative edge costs

#### Which unfinished route deserves attention next?

Imagine a map where each road has a travel time. You know where you started, but the cheapest way to another town may involve several stops. Keep a list of places you have reached and still want to investigate. This list is the frontier.

For each place, record the cheapest cost found so far and the previous stop on that route. Suppose the direct road to A takes four minutes. Reaching B takes one minute, and B has a one-minute road to A. Once you investigate B, you can replace the record for A with a cost of two and a predecessor of B.

Dijkstra’s algorithm prioritizes the smallest cost already paid. A* adds an estimate of what remains. This estimate is called a heuristic. A straight-line distance can help estimate remaining road distance because a road cannot be shorter than the straight line between its endpoints.

**Quick check**　Why keep the previous stop as well as the cost?

**Reasoning**　Starting at the goal and following those records backward reconstructs the actual route. A total alone does not identify the roads.

#### How it works

Dijkstra prioritizes paid cost g. A* adds h, an estimate bounded above by true remaining cost for admissibility. Consistency requires h(u)≤cost(u,v)+h(v) on every edge with zero at goal. Then f cannot fall along a path. With inconsistent estimates reopen improved states.

Imagine a direct edge from start to goal costing 9 and a path through A costing 2 then 3. The direct edge puts the goal in the frontier immediately. With h=0, A comes out first and lowers the goal cost to 5. Stop when the cheapest valid goal entry is removed. An old entry for cost 9 can then be ignored.

**Example**　S→A costs 4, S→B costs 1, B→A costs 1 and A→G costs 3. With h(A)=2,h(B)=3 the frontier holds A(4,6), B(1,4) as (g,f). Expand B, replace A by (2,4), then reach G(5,5).

**Outcome and check**　Repeat with h=0 and alphabetical ties. Explain why accepting the first generated path to a state can fail.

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

#### How can we safely skip part of a search?

Imagine choosing one of two envelopes. Each contains two numbered cards. After you choose an envelope, an opponent picks the card you receive and wants your number to be as small as possible. You want the largest number you can guarantee.

The first envelope holds 6 and 8. The opponent can leave you with 6. In the second envelope you see a 4 and one hidden card. Even if that card is 100, the opponent can still give you 4. You already know enough to choose the first envelope.

A game tree draws each choice as a branch. At your turn take the larger guaranteed result. At the opponent’s turn take the smaller one. Cutting off a branch when it cannot change the decision is called pruning. In a constraint puzzle we can also discard choices early, this time by showing that no legal completion uses them.

**Quick check**　If the visible card in the second envelope were 7, could you skip the other card?

**Reasoning**　A hidden 9 would make the second envelope better. A hidden 2 would make it worse. You need more information.

#### How it works

At MAX retain a lower bound α, at MIN an upper bound β. Stop a branch once β≤α. In a constraint graph MRV picks the smallest remaining domain. Forward checking removes incompatible neighbor values after assignment. Arc consistency tests support even before committing. AC-3 stores directed arcs in a queue. If revising Y against Z shrinks Y, requeue X against Y because X may have lost its last supporting value. An empty domain ends the branch. Otherwise backtrack by restoring the domain changes when a guess fails.

Suppose $A\ne B$, $B\ne C$, and the domains are $A=\{1,2\}$, $B=\{1,2\}$, $C=\{2\}$. Revising $B$ against $C$ removes 2. Revising $A$ against the updated $B$ then removes 1. Forward checking after assigning $C=2$ would prune its immediate neighbors. AC-3 revisits arcs after a domain shrinks, which propagates the second removal. MRV chooses the next variable by remaining domain size. A wiped-out domain forces backtracking.

At a MAX root, one completed branch already guarantees 6. The next branch belongs to MIN. Its first leaf is 4. Whatever the remaining leaves say, MIN can still choose 4 or less. MAX will keep the earlier branch, so reading the rest cannot change the root choice. Count those unread leaves as pruned.

**Example**　MAX over MIN(6,8) and MIN(4,?) can ignore ? because 4≤6. For X<Y<Z with domains {1,2,3}, Y<Z removes Y=3, forcing X=1 and eventually Y=2,Z=3.

**Outcome and check**　Reverse the tree order and recount leaves. Draw both constraint edges and justify each deletion.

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

**Pass evidence**　Diagnose three deliberately flawed experiment designs. For every flaw state (i) what leaks or shifts, (ii) why a score would be biased, and (iii) an appropriate corrected split and fitting process.

| Timeline paragraph | Where to verify instruction or practice |
|---|---|
| 117 | D09-1, D09-2 |
| 118 | D09-2 |
| 119 | D09-2 |
| 120 | D09-1, D09-2 |

### D09-1 · Sweep the threshold

Practice sequence D09.1, D09.P3, D09.P4, D09.P5, D09.P8 · Intermediate · Requires Counts and fractions

#### What counts as a good prediction?

A spam filter gives each message a score. The threshold is the score at which you decide to send a message to the spam folder. Lowering it catches more possible spam, but it can also hide messages you wanted to read.

Imagine 100 messages, ten of them spam. The filter flags twelve messages and eight of those are spam. Write the four counts down. It catches eight spam messages, misses two, incorrectly flags four ordinary messages and correctly leaves 86 alone. Arranging these counts by actual and predicted class gives a confusion matrix.

Precision asks how many flagged messages really were spam, or 8 out of 12. Recall asks how much of the actual spam we caught, or 8 out of 10. The numerators match because both questions count successful catches. Each question uses a different population for comparison.

**Quick check**　What would a filter that never flags anything score?

**Reasoning**　It correctly handles 90 of 100 messages, yet catches zero of the ten spam messages. Accuracy alone can hide a complete failure on the smaller class.

#### How it works

Divide true positives by predicted positives for precision and by actual positives for recall. F1=2TP/(2TP+FP+FN). Average class F1 equally for macro or by true class frequency for weighted. Accuracy counts all correct rows.

Thresholding the same score at several levels traces a curve. ROC uses false positives divided by actual negatives horizontally and recall vertically. Precision–recall uses recall horizontally and precision vertically. With ten positives and 990 negatives, ten true positives and ten false positives give recall 1 and false-positive rate about .01, yet precision is only .5. AUC summarizes ranking. Calibration instead asks whether cases assigned .7 occur about 70 percent of the time. A monotone rescaling may preserve the ranking while changing calibration.

A threshold turns a score into a decision. Lowering it adds predicted positives. Each added row moves either from false negative to true positive or from true negative to false positive. Recall therefore cannot fall on a fixed set with positives, while precision depends on which kind of row was added.

**Example**　Descending scores .9+, .8−, .7+, .1− give ROC points (0,0),(0,.5),(.5,.5),(.5,1),(1,1). Trapezoids give .75. Precision at the two recall increases is 1 and 2/3, so stepwise PR area is 5/6. Calibration asks whether about 80% of .8 forecasts occur.

**Outcome and check**　Move the threshold below .7 and compute both class F1 scores. Explain why all-negative predictions on 99 negatives and one positive look accurate.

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

#### Why might a good validation score disappear next month?

Suppose a speech recognizer sees ten recordings from each of a hundred speakers. A random split of recordings can put the same voice on both sides. Recognizing a familiar voice may make the validation task easier than understanding a brand-new speaker.

Decide what should be unfamiliar at evaluation time. To measure performance on new speakers, assign whole speakers to folds. To measure performance on later recordings, train on earlier dates and evaluate on later ones. These answer different questions even if they start with exactly the same files.

Now imagine next month’s recordings come from outdoor microphones instead of quiet rooms. The population of inputs has changed. This is a form of distribution shift. Compare results by recording environment to see where the model struggles, and check how well the validation examples represent future use.

**Quick check**　Would repeating the original random split ten times fix the speaker problem?

**Reasoning**　Each repetition still allows familiar voices on both sides. Repetition can measure variation in the score while preserving the original flaw.

#### How it works

Bias is systematic prediction error. Variance measures sensitivity to resampling training data. Cross-validation rotates held-out folds to estimate performance. A shift in population can defeat every random fold. GroupKFold holds each subject out as a unit. For forward chaining train on weeks 1–2 to predict week 3, then train on weeks 1–3 to predict week 4. Refit every transform at each cutoff.

Suppose ten images come from each patient. A random image split may let a model recognize a familiar patient by scanner artifacts. To estimate performance on new patients, assign whole patients to folds. To estimate performance at a new hospital, hold out whole hospitals. State the intended deployment before choosing the split.

**Example**　Repeated people across folds reward memorization. Selecting features using all labels rewards chance correlations. Randomly mixing future and past hides drift. All three can inflate the reported score.

**Outcome and check**　For each flaw identify the information path, predict the direction of error and redraw the evaluation using groups, nested selection or chronological folds.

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

**Pass evidence**　Compute a tiny MLP's activations, logits and loss. then derive derivatives of every parameter by hand. Check matrix dimensions and sign.

| Timeline paragraph | Where to verify instruction or practice |
|---|---|
| 123 | D10-1, D10-2 |
| 124 | D10-1, D10-2 |
| 125 | D10-2 |
| 126 | D10-1, D10-2 |

### D10-1 · Compute two layers

Practice sequence D10.1, D10.P4, D10.P6 · Intermediate · Requires Matrix multiplication

#### How does a network turn measurements into probabilities?

Suppose we want to distinguish two types of flower. An early layer might combine petal length and width into a single response. A later layer could treat a strong response as evidence for one flower and weak evidence for the other. Training determines which combinations are useful.

Follow one input through this process. Multiply 2 by a weight of 0.5 and add a bias of zero. The result is 1. ReLU passes it through unchanged. This intermediate result is called a hidden activation because it is produced inside the network, between the input and the prediction.

Now imagine the two output scores are 0 and ln 3. Softmax turns each score into a positive weight by exponentiating it. The exponential undoes the natural logarithm, so the weights are 1 and 3. Dividing by their total gives probabilities of one quarter and three quarters.

**Quick check**　If the first flower is correct, why is the loss larger?

**Reasoning**　Cross-entropy for one labelled example takes the negative logarithm of the probability assigned to the correct class. A probability of 0.25 incurs a greater penalty than 0.75.

#### How it works

Use row batches. XW₁+b₁ gives hidden preactivations. ReLU clips negatives, sigmoid maps a scalar to 1/(1+exp(−x)). For exclusive classes normalize exponentials across logits. Cross-entropy for a single correct class is minus its log probability.

A logit is an unrestricted score. For two classes with logits 0 and ln 3 the exponential weights are 1 and 3. Their sum is 4, so the probabilities are .25 and .75. If the second class is correct the loss is −ln .75. Increasing its logit increases its share and decreases that loss.

**Example**　With x=2, w₁=.5, b₁=0, hidden output is 1. Output weights [0,ln 3] and zero biases give probabilities [.25,.75]. Class two costs −ln(.75)≈.288.

**Outcome and check**　Draw X → affine → ReLU → affine → loss. Replace x with −2 and predict which gradient path closes.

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

#### Which earlier weights contributed to the error?

Think back to a hidden unit whose output feeds two class scores. A small change in its output can affect the loss along both routes. To decide how to adjust the unit, we need to account for each route, including its sign.

Start at the prediction. If the second class is correct, the desired probabilities are [0, 1]. Subtracting those targets from [0.25, 0.75] gives [0.25, −0.25]. For softmax with cross-entropy, these are the slopes of the loss with respect to the two raw scores. Lowering the first score or raising the second would help.

To move one layer back, multiply each slope by the weight connecting the hidden unit to that score. Add the results. A connection of weight zero carries no change back along that route. A positive ReLU input passes the resulting slope through, and the original input scales the weight derivative.

**Quick check**　Why did we save the hidden unit’s input during the forward calculation?

**Reasoning**　It tells us which side of the ReLU bend we used. On the negative side a small input change leaves the output at zero.

#### How it works

Write loss as log Σexp(z) minus the correct logit. Differentiation gives G=(P−Y)/B for batch mean. Then dW₂=HᵀG, D=(GW₂ᵀ) masked by positive hidden inputs, dW₁=XᵀD. Sum G and D over rows for bias gradients. A sigmoid derivative is p(1−p), at most .25 and only .0099 at p=.99. Four such layers with unit weights transmit at most 1/256 of a scalar upstream gradient. Saturated units shrink it further.

For logits $z$, the per-example loss is $-\sum_k y_k z_k+\log\sum_k e^{z_k}$ when the target row sums to one. Differentiating gives $p_k-y_k$. For $Z=XW+b$ with $n$ rows, the mean-loss weight derivative is $X^\top(P-Y)/n$. The bias derivative sums those rows and divides by $n$. For a hidden layer multiply by the next weight transpose and apply the activation derivative elementwise. The sigmoid derivative $s(1-s)$ is at most .25 and becomes small near 0 and 1, so repeatedly multiplying these factors can suppress an early gradient.

For one example, differentiating log of the exponential sum with respect to score j gives exp(zⱼ) divided by that sum. This is the predicted probability. Subtracting the correct score removes one only in its own column. The resulting derivatives sum to zero, as adding the same constant to all scores leaves probabilities unchanged.

**Example**　For the preceding example G=[.25,−.25], D=−.25 ln 3 and dW₁=−.5 ln 3. With widths d,h,k the gradients are h×k and d×h, biases k and h.

**Outcome and check**　Check one weight by perturbing the loss both ways. Compare with autograd and explain the sign.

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

**Pass evidence**　One clean working notebook and your own explanation of the loop.

| Timeline paragraph | Where to verify instruction or practice |
|---|---|
| 129 | D11-1, D11-2 |
| 130 | D11-1, D11-2 |
| 131 | D11-1 |
| 132 | D11-1, D11-2 |

### D11-1 · Rebuild from invariants

Practice sequence D11.1, D11.2, D11.P2, D11.P3, D11.P5 · Intermediate · Requires D05 training

#### What must happen between two training batches?

Imagine keeping a running total on a calculator. You finish one calculation and begin the next without clearing the display. The new answer includes a contribution you may have forgotten. Gradient buffers in PyTorch behave in a similar way.

For an ordinary update, clear the old gradients. Run the model on the batch and measure how far the predictions are from the targets. Calling backward adds a gradient to each participating parameter’s buffer. Only when the optimizer takes a step do those stored directions change the parameters.

Sometimes you want the running total. If a large batch will not fit in memory, split it into two equal pieces. Divide each piece’s mean loss by two before calling backward. Keep the buffers between pieces and step once at the end. This gives each row the same weight when the individual computations are independent.

**Quick check**　Why does stepping after the first piece change the calculation?

**Reasoning**　The second piece would see different weights. Its gradient would be measured at a new position on the loss surface.

#### How it works

Every update needs gradients of the intended batch at the current weights. Clear stale gradients. For two equal microbatches, halve each mean loss before backward and step once. Batch normalization uses batch statistics in training and normally running estimates in evaluation. Dropout randomly masks training activations.

A gradient buffer accumulates contributions until cleared. If two successive batches give gradients 2 and −1, forgetting to clear the first makes the second step use +1, reversing the intended direction. For intentional accumulation over unequal batches, weight each mean loss by its share of the total example count.

**Example**　Gradients 2 and 6 average to 4. Two unscaled backward calls accumulate 8. Batch statistics and dropout can still make microbatches differ from one large forward pass.

**Outcome and check**　From blank cells rebuild training and validation. Check that evaluation changes neither parameters nor running statistics.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D11 | D11-1 | Blank loop | Required | D11.2 | Reviewed |
| D11 | D11-1 | dropout | Required | D11.1, D11.P2 | Reviewed |
| D11 | D11-1 | batch normalization | Required | D11.1, D11.P5, D11.P2 | Reviewed |
| D11 | D11-1 | gradient accumulation | Required | D11.P3 | Reviewed |
| D11 | D11-1 | Apply the section check | Required |  | Reviewed |

### D11-2 · Find the failed skill

Practice sequence D11.3, D11.P1, D11.P4, D11.P6 · Intermediate · Requires Controlled experiments

#### What does a training curve tell you to try next?

A training curve records how the loss changes as a model learns. Draw epochs along the horizontal axis and loss up the vertical axis. Put training and validation loss on the same scale so you can compare their directions.

If the training curve barely moves, first check whether the model can learn a tiny fixed batch. Repeating that batch makes it easier to inspect inputs, labels, gradients and weight changes. A failure here is a reason to inspect the learning loop before running a large comparison.

If training improves while validation steadily deteriorates, the model may be fitting details that do not transfer. Check the split and evaluation settings. Then try one change, such as selecting an earlier epoch. Keep the data and scoring procedure fixed so the effect is interpretable.

**Quick check**　Two runs use different optimizers and different data splits. Can you credit the optimizer for a gain?

**Reasoning**　Either change could explain the difference. Repeat the comparison on matched splits with the same starting weights and training budget.

#### How it works

Freeze initialization, data order, split and budget. Run a baseline and change only learning rate. Compare optimizers and dropout in separate pairs so an effect has one candidate cause.

On one frozen validation split, compare the original optimizer against a second optimizer while holding model initialization, preprocessing and data order fixed. Repeat with another seed before attributing a small gap to the optimizer. If the gains are .04 and −.02, report both plus their .01 average. Compare the saved best checkpoints. Separately diagnose a stale gradient by testing that the next backward pass starts with cleared gradients.

Changing learning rate and dropout together creates two possible explanations. Give two runs identical starting weights and batches, changing only the rate. Then start a new pair at a fixed rate and change dropout. Repeat across seeds if the difference is comparable to random variation.

**Example**　If validation loss rises from .4 to .7 while training loss falls, investigate overfitting. If both explode immediately, try a smaller step first.

**Outcome and check**　Without notes trace search, Gram PSD, Bayes, gradients and a short proof. Rebuild a pipeline, detect leakage and train a model. Route coding and validation gaps to D12 review and written gaps to D13 review outside the clocks.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D11 | D11-2 | Optimizer comparison | Required | D11.3 | Reviewed |
| D11 | D11-2 | controlled runs | Required | D11.3, D11.P6 | Reviewed |
| D11 | D11-2 | phase checkpoint | Required | D11.P4 | Reviewed |
| D11 | D11-2 | recovery | Required | D11.P4 | Reviewed |
| D11 | D11-2 | Apply the section check | Required |  | Reviewed |
| D11 | D11-2 | Meet the day pass condition | Required |  | Reviewed |

## D12 · Timeline 141–149

**Pass evidence**　A correct, reproducible pipeline and a final output that can actually be graded.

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

#### What would a useful first attempt look like?

Imagine a table of apartments and their monthly rents. Your task is to predict a number for a new apartment. Before looking for patterns, specify what one row represents, when the prediction is made and how an error will be scored. These choices define the task.

A useful first attempt can ignore every apartment feature and predict the average training rent for everyone. This baseline gives a score you can reproduce by hand. If a complex model performs worse, you have a concrete reason to inspect the data or the implementation.

The scoring rule affects what makes a good constant. Squared error makes large misses especially expensive and is minimized by the mean. Absolute error measures distance directly and is minimized by a median. A few very high rents can pull these two choices apart.

**Quick check**　For rents of 1, 2 and 12 in hundreds, which constant gives smaller total absolute error?

**Reasoning**　The median 2 gives 1 + 0 + 10 = 11. The mean 5 gives 4 + 3 + 7 = 14.

#### How it works

Inspect schema, missing fractions, timestamps, target frequencies and prediction-time availability. Freeze split unit and metric direction. RMSE penalizes large errors and is minimized. Macro F1 gives rare classes equal weight and is maximized.

Macro F1 weights class-level F1 equally. Accuracy counts all correct rows equally. RMSE takes the square root of mean squared residuals and gives large regression misses extra weight. On residuals 1 and 3, RMSE is $\sqrt{5}$. AUC examines ranking over thresholds. State whether higher or lower is better, how a constant baseline performs and why the chosen split represents future cases. Keep the sealed split closed until the final pipeline is chosen.

A constant baseline reveals what the metric rewards. For targets 0, 0, 9 the mean 3 minimizes squared error, whereas the median 0 minimizes absolute error. At prediction 3 the absolute errors total 12. At prediction 0 they total 9. Fit the constant on training rows only, then score it on validation rows.

**Example**　For targets 1,3,5 the training mean 3 predicts a held-out 7 with absolute error 4. A post-outcome column giving zero error violates the prediction contract.

**Outcome and check**　Before rehearsal, create a seeded baseline and an ordered sample export. Write down what would invalidate the split.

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

#### How do you get from one useful score to a reliable submission?

Suppose your first model predicts a trip duration from distance. You suspect the hour of departure will help because of rush hour. Make a second version using that one extra feature. Save each version’s predictions on the same unseen trips.

Compare errors trip by trip. If the new feature helps in rush hour and hurts at night, an overall average may conceal both effects. Record the score, the direction in which it improves and the kinds of trip where it changed. This gives you a reason for your next experiment.

Once you choose a recipe, refitting means learning its settings again from the data allowed for the final fit. Treat exporting as another calculation to verify. Keep the trip ID beside each prediction, align the rows to the requested order, write the file and read it back.

**Quick check**　Why can sorting predictions by size be dangerous?

**Reasoning**　Sorting only the values breaks the connection to the trip IDs. Plausible numbers can end up attached to entirely different journeys.

#### How it works

Compare regularized linear, forest and boosting models on common folds. Test an indicator and a depth limit separately. Select using development scores, refit the chosen pipeline on permitted rows and keep holdout scoring separate from method review. Record runtime, class errors, mean and standard deviation of the fold scores. For RMSE values 3 and 5 the mean is 4 and population standard deviation 1. Compare paired differences across folds before attributing a gain to tuning. If time runs short submit the verified baseline.

Suppose the sample file lists IDs 8, 3 and the model predicts in order 3, 8. Equal row counts do not protect against swapped answers. Pair predictions with IDs first, check each ID appears exactly once and reorder by the sample file. Reload the exported file and check the ordered ID column again.

**Example**　An RMSE fall from 4 to 3.8 beats a rise to 4.1. A duplicated ID can invalidate either result even when counts match.

**Outcome and check**　Use 25,45,75,90 and 35 minutes for inspection, baseline, comparison, experiments and finalization. Verify schema, IDs, order and finite predictions. After submission rerun from a clean start.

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

**Pass evidence**　A self-contained written solution or meaningful partial derivation for every attempted question.

| Timeline paragraph | Where to verify instruction or practice |
|---|---|
| 152 | D13-2 |
| 153 | D13-1 |
| 154 | D13-2 |
| 155 | D13-1, D13-2 |
| 156 | D13-1, D13-2 |

### D13-1 · Build a partial proof

Practice sequence D13.1, D13.2, D13.3, D13.4, D13.P1, D13.P2, D13.P3 · Intermediate · Requires Implication

#### How do you prove a loop works for any input length?

Read the numbers 7, 3, 5 and 2 from left to right. You are allowed to keep just one number. If the goal is to return the smallest, you can keep 7, replace it with 3, ignore 5 and finally store 2.

Now imagine stopping after an arbitrary number of entries. What can you promise about the number you hold? It is the smallest of all entries read so far. A statement that stays true at a chosen point on every pass through a loop is called an invariant.

A proof needs three links. The first entry is the smallest of the one entry you have seen. If the promise holds before reading another entry, comparing it with the stored minimum preserves the promise. Once every entry has been read, the promise covers the whole list. The trace suggested the argument, and the argument covers any nonempty finite list.

**Quick check**　Where would this proof fail for an empty list?

**Reasoning**　There would be no first entry to initialize the stored value. Require a nonempty input or specify how to handle that case separately.

#### How it works

Scan dependencies and expected marks. Isolate a lemma, a smaller claim that unlocks later parts. For an invariant prove it holds initially and survives one update before using it at termination.

For a running sum, claim that after k updates the accumulator equals the sum of the first k inputs. At k=0 both sides are zero. If the claim holds at k, adding the next input gives the first k+1 sum. At termination k equals the input length, so the invariant now gives the requested result, including for an empty list.

**Example**　A running minimum starts at the first element. Taking min(previous,next) preserves the minimum of the processed prefix, proving correctness when the prefix is full.

**Outcome and check**　Give the empty-input assumption. If a lemma stalls, label it unproved, use it conditionally and move on.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D13 | D13-1 | Triage | Required |  | Reviewed |
| D13 | D13-1 | lemmas | Required | D13.P2 | Reviewed |
| D13 | D13-1 | invariants | Required | D13.P1 | Reviewed |
| D13 | D13-1 | partial proofs | Required | D13.P3 | Reviewed |
| D13 | D13-1 | Apply the section check | Required |  | Reviewed |

### D13-2 · Review a scientific round

Practice sequence D13.5, D13.P4, D13.P5, D13.P6 · Intermediate · Requires Proof structure

#### How can a marked paper tell you what to practise?

Suppose two students lose the same number of marks on a question about the shortest route. One never finds a route. The other finds the correct route but gives no reason that every alternative is at least as long. Their next practice tasks should differ.

Read your solution as a sequence of claims. Underline the first one a reader could reasonably challenge. Did you understand what the question asked? Did you choose a useful representation? Did you justify the step, or did an arithmetic error spoil an otherwise correct argument?

Choose a new question that needs the same missing skill in a different setting. A student who omitted the lower bound might practise proving a minimum cost in a scheduling problem. Record how long the reasoning takes without the original solution in view.

**Quick check**　Why keep the unfinished work from a timed attempt?

**Reasoning**　It can show that you had the right idea but ran out of time, which calls for a different repair from learning the idea for the first time.

#### How it works

Choose the official R12 paper or the local set. Keep records distinct. Reserve 210 minutes for attempts and 60 for analysis. Timebox hard parts so later independent claims get an attempt. Replace familiar material with an unseen guide or CS188 exam problem if available. Record the replacement separately. A memorized solution cannot measure independent reasoning.

For a claim about a minimum, separate the lower bound from the witness attaining it. If you prove every value is at least 5 but cannot construct equality, keep that proof and say what remains. Conversely, an example of 5 only establishes an upper bound on the minimum. Allocate early time to independent parts and revisit dependent ones after recording their missing lemma. In review label each lost mark by first cause and rewrite the first unsupported step.

Mark each claim as given, proved or assumed. If part two uses an unfinished bound from part one, copy the exact inequality and label the dependency. During review, check whether part two follows even if you never recovered part one. This separates a missing lemma from a second reasoning error.

**Example**　Claiming the best value from one candidate earns different feedback from proving a bound but missing equality. The first lacks justification, the second is incomplete.

**Outcome and check**　After submission classify lost marks as concept, incomplete derivation, arithmetic or sign, or justification. Rewrite two weak arguments from assumptions to conclusion.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D13 | D13-2 | Official and local routes | Optional route |  | Reviewed |
| D13 | D13-2 | time allocation | Required | D13.P4 | Reviewed |
| D13 | D13-2 | missed marks | Required | D13.P6 | Reviewed |
| D13 | D13-2 | Unseen replacement | Required | D13.P5 | Reviewed |
| D13 | D13-2 | Apply the section check | Required |  | Reviewed |
| D13 | D13-2 | Meet the day pass condition | Required |  | Reviewed |

## D14 · Timeline 159–167

**Pass evidence**　Two manual update iterations, a working clustering comparison, and a coherent derivation of one update.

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

#### How can a model find groups without an answer key?

Imagine choosing two pickup points on a long street. People walk to whichever point is nearer. You know where everyone lives, but nobody has told you which group each person belongs to. Discovering groups from the measurements themselves is called clustering.

K-means alternates between two easier decisions. With pickup points fixed, assign every person to the nearer one. With assignments fixed, move each pickup point to the average location of its group. The group average is called its centroid. Moving a centroid can change who is closest to it, so repeat the assignments.

Why use an average? For locations 0 and 4, a pickup point at 0 gives squared distances totalling 16. At 2 the total is 4 + 4 = 8. The mean minimizes this sum for a fixed group. This particular objective places extra weight on long walks.

**Quick check**　Could everyone simply choose a pickup point once?

**Reasoning**　After moving the points, a person near the old dividing line may be closer to the other group. Their assignment needs another look.

#### How it works

Imagine two overlapping clouds. A point near both centers can flip labels after a tiny movement. K-means minimizes the sum of squared distances to assigned centers. Assign each point to its nearest center. Differentiating a cluster sum gives 2Σ(μ−x)=0, so update to its mean. Each step can only lower or preserve the objective.

For points 0, 2 and 8 with centers 0 and 8, assign 2 to the first center. The new centers are 1 and 8. The sum of squared distances falls from 4 to 2. Moving a center to the mean minimizes the squared distances for that fixed group. Reassigning to the nearest center can only keep or reduce the total again.

**Example**　On [0,2,3,9] start at 0 and 4, ties left. The boundary 2 moves to 3.5 after means 1 and 6. Now 3 moves left. Means 5/3 and 9 give boundary 16/3. Different starts can yield different stable partitions.

**Outcome and check**　Draw each split and attempt D14.1. Predict what happens when one feature measured in meters changes to centimeters.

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

#### What if a point could plausibly belong to either group?

Suppose two machines fill bags of flour. One tends to fill a little less than the other, and both vary from bag to bag. Someone mixes the bags and loses the machine labels. A weight near the middle could easily have come from either machine.

A mixture model describes how often each machine is used and which weights are typical for it. For a particular bag, multiply each machine’s share by its density at the observed weight. Density describes how concentrated its outputs are near that value. Divide each result by the sum to get the machine’s responsibility for that bag.

A responsibility of 0.8 gives the bag a weight of 0.8 when estimating the first machine’s average. It contributes the remaining 0.2 to the other average. Alternate between estimating responsibilities and revising the machine parameters. This is the idea behind expectation maximization, or EM.

**Quick check**　If both machines have identical densities at this weight, must the responsibilities be equal?

**Reasoning**　Only if the machines are used equally often. With equal densities, the responsibilities reduce to their original shares.

#### How it works

A hidden label chooses component k with probability πₖ. Its density measures probability per unit distance. Bayes divides each prior times density by their sum. Weighted densities .12 and .08 give .60 for the first component. For point x and densities f, $r_k=\frac{\pi_k f_k(x)}{\sum_j\pi_j f_j(x)}$. In the E-step compute these responsibilities. In the M-step minimize weighted squared distance, giving μ=Σrx/Σr. Keep equal priors and variance 4 fixed here.

Given current parameters, responsibilities are the conditional probabilities of the latent components. For each observation normalize $\pi_k N(x_i\mid\mu_k,\Sigma_k)$ across components. Averaging the complete-data log likelihood under those weights gives the optimization target for the M-step. Jensen’s inequality yields a lower bound on observed log likelihood that touches it at the old parameters. Raising this bound during an exact M-step cannot reduce observed likelihood. This argument compares successive steps only. Different starts can reach different stationary points, and a Gaussian covariance collapsing on one observation can cause degeneracy. Use a variance floor and compare fits.

If two components give weighted densities .06 and .02 at one point, their sum .08 is the mixture density there. Divide each contribution by .08. The point supplies .75 of an observation to one component and .25 to the other. Add these fractional counts down a column to get the denominator of its new weighted mean.

**Example**　Use observations 0, 1, 4 and 5. Start the means a and b at 0 and 4. For each x use r=1/(1+exp(((x−a)²−(x−b)²)/8)). First weights sum to 1.77848 and weighted values sum to 1.4450 approximately. Use 1−r for the other center. Exact EM tightens a lower bound at the current posterior then maximizes that bound. Likelihood cannot decrease, but the bound touches locally and different starts may lead to different peaks.

**Outcome and check**　Before uncovering the trace predict which point changes most. Calculate both E and M steps twice by hand. Check your prediction against the trace.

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

#### What makes two observations part of the same group?

Picture two crescent-shaped paths traced by walkers. Two people on the same path can be far apart in a straight line, yet a chain of nearby walkers connects them. A method that assigns everyone to the closest centre can slice across the paths.

DBSCAN starts with a different question. Around each point, draw a neighbourhood of radius ε. Count the observations inside, including the point itself in the convention used here. A point with enough neighbours is a core point. Nearby core points can connect into a cluster that bends around a curve.

A point within reach of a core can join the cluster even if its own neighbourhood is sparse. Such a border point cannot extend the chain on its own. Points left outside every cluster are marked as noise. In the plots, follow one crescent from end to end and watch where its assigned group changes.

**Quick check**　What happens if the radius becomes very large?

**Reasoning**　Separate paths may become connected through dense neighbourhoods and merge into a single cluster.

#### How it works

Standardize by subtracting each feature mean and dividing by its nonzero standard deviation. K-means favors compact groups. A Gaussian mixture can fit tilted ellipses and report uncertainty. DBSCAN grows clusters from core points with enough neighbors within radius ε, counting themselves. Reachable fringe points can be borders. Unreached points are noise.

Draw a ball of radius ε around a point. In DBSCAN a core point has at least the minimum count inside that ball, including itself under the usual convention. Connected chains of core points can bend around a crescent. A nearby border point joins a cluster but cannot extend the chain on its own.

**Example**　With ε=.25 and minimum count 3, points 0,.1,.2 form a core group. An isolated 2 is noise. Increasing ε to 2 joins everything. Two forced centroids would assign every point.

**Outcome and check**　Run the comparison on identical rows. Change scaling alone, then radius alone. Inspect noise separately and explain when hard labels obscure overlap.

Python demonstration in [demos.json](src/curriculum/demos.json) under `D14-3`.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D14 | D14-3 | Clustering comparison | Required | D14.3 | Reviewed |
| D14 | D14-3 | DBSCAN | Required | D14.P6 | Reviewed |
| D14 | D14-3 | noise | Required | D14.P6 | Reviewed |
| D14 | D14-3 | Apply the section check | Required |  | Reviewed |

### D14-4 · Recover a principal direction

Practice sequence D14.4, D14.5, D14.P1, D14.P2, D14.P5, D14.P7 · Intermediate · Requires Matrix products

#### How much of a picture can one number preserve?

Imagine a long thin cloud of points tilted diagonally across a page. You want to describe each point using just one number. Lay a ruler through the middle of the cloud and record where each point falls when projected straight onto the ruler.

A ruler along the cloud’s long direction keeps distant points distinguishable. Turning it across the short direction makes many projections nearly coincide. Principal component analysis, or PCA, looks for the direction where the projected coordinates have the greatest variance, a measure of spread around their mean.

First subtract the average of each feature so the centre is at the origin. For a unit direction, the dot product gives a signed distance along the ruler. Multiply that coordinate by the direction to reconstruct a point on the line. The perpendicular gap to the original point is the reconstruction error in distance.

**Quick check**　If we keep only the horizontal coordinate of the centered point (2, 3), what is lost?

**Reasoning**　The reconstruction is (2, 0). Its vertical error has magnitude 3, contributing 9 to squared reconstruction error.

#### How it works

Subtract the column means. For a unit direction v the projected sample variance is vᵀXᵀXv/(n−1). In the covariance eigenbasis this is a weighted average of eigenvalues, maximized along the largest. If X=UΣVᵀ then XᵀX=VΣ²Vᵀ, so right singular vectors give those axes.

For centered points (−2,0), (2,0), (0,−1), (0,1), the horizontal projections have squared sum 8 and the vertical ones 2. The cross-products vanish. A unit direction (a,b) therefore captures 8a²+2b² before dividing by three. Since a²+b²=1, this equals 2+6a² and peaks on the horizontal axis.

**Example**　Centered rows (±2,0),(0,±1) give XᵀX=diag(8,2). Singular values √8 and √2 imply 80% retained. Projecting onto horizontal and multiplying back yields (±2,0) and two origins. Squared error totals 2, or .5 per row.

**Outcome and check**　Add back a mean of (3,1). For a new curved dataset choose a method and name the plot or stability evidence that would change your choice.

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

**Pass evidence**　Compute a small MDP manually and reproduce it in Python.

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

#### Why can a move be valuable when it pays nothing immediately?

Imagine a robot in room A. It can wait or move to room B. From B it can enter the goal and collect five points. Moving from A to B earns nothing immediately, yet that move puts the robot within reach of the reward.

The robot’s current situation is its state. A choice it can make is an action. The transition describes where the action takes it, and a policy tells it which action to choose in each state. The return adds up the rewards from following those choices, often giving less weight to rewards further away.

With a discount factor of 0.8, five points received one step later are worth four now. To estimate the value of moving to B, add the immediate reward of zero to 0.8 times the value of B. Repeating this calculation lets information about the goal travel back to earlier states.

**Quick check**　Why does the first sweep in the diagram leave A at zero?

**Reasoning**　Every state reads the old table. During that sweep the old estimate for B is still zero. A sees the newly learned five on the next sweep.

#### How it works

A state records what matters for future transitions. A policy picks an action. The environment samples a next state and reward. Split discounted return into first reward plus γ times remaining return. Taking expectations and choosing the best action yields V*(s)=maxₐ Σₜ P(t given s,a)[r(s,a,t)+γV*(t)].

Receiving 2 now and 6 one step later is worth 2+.5×6=5 when γ=.5. For a random next state, average its continuation value using the transition probabilities for the chosen action. Compare those action averages only after summing over outcomes. Maximizing separately for each random outcome would assume advance knowledge of the future.

**Example**　In grid A→B→goal only entering goal pays 5. Waiting pays zero. Start values at zero. Synchronous sweeps with γ=.8 give (0,5) then (4,5). A smaller discount favors nearby rewards.

**Outcome and check**　Reproduce the two sweeps in Python. Add immediate exit for 3 at A. Find where the preferred action switches.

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

#### How can the robot learn without a map?

Suppose the robot has no list of possible destinations or rewards. It must try a move and observe what happens. Record a number for each pair of state and action. This Q-value estimates the return from taking that move and then choosing good actions afterward.

One experience gives a rough target. Add the reward just observed to the discounted best Q-value at the next state. If the episode has ended, there is no next action and the target is simply the reward. Compare the target with the old estimate to find the prediction error.

Moving only partway toward the target helps when the same action can produce different outcomes. An estimate of 2 and a target of 4 disagree by 2. A learning rate of one quarter adds half a point. Future experiences can move the estimate again.

**Quick check**　Why try a move whose estimate is currently low?

**Reasoning**　A move tried only once may have had an unlucky outcome. Occasional exploration gives the robot evidence it would miss by always choosing its current favourite.

#### How it works

Policy iteration evaluates a fixed policy then improves it greedily using a model. Q-learning samples transitions instead. Move Q toward r+γ max Q(next), using only r at termination. Epsilon-greedy acts randomly with probability ε to discover alternatives. Average returns over adjacent groups of episodes. For [0,4,4,4], pairs give 2 and 4. This increase can result from finding the goal once more often. Repeat with new seeds before calling the policy stable.

For a fixed policy, sum the one-step reward plus discounted successor value over transitions and the action probabilities of that policy. If action a always yields 2 and ends, its value is 2. If b yields 1 and returns to the same state, always choosing b gives $V=1+\gamma V$. At $\gamma=.75$ that is 4, and at .25 it is $4/3$. Policy improvement compares the actions using the evaluated continuation. Value iteration folds evaluation and maximization into repeated backups. Q-learning instead uses sampled transitions, with no continuation term on a terminal step.

Start with Q=2. Observe reward 1 and a next state whose best action is worth 6. With γ=.5 the target is 4. At learning rate .25 move a quarter of the gap, reaching 2.5. For a terminal transition there is no next action. The target becomes 1 and the same update from 2 reaches 1.75.

**Example**　With old Q=2, target 4 and learning rate .25 the update gives 2.5. A rising mean episode return can hide occasional exploratory losses.

**Outcome and check**　Compare the learned greedy action with the grid calculation. Plot rolling returns across seeds and evaluate separately with exploration off.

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

**Pass evidence**　Numerical gradients agree closely away from nondifferentiable points and loss falls on an easy dataset.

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

#### Why can a correct formula break in code?

A computer can store only a limited range of numbers. A softmax calculation asks for the exponential of each score. With three scores of 1,000, those exponentials can overflow even though symmetry tells us each class should receive exactly one third of the probability.

Imagine dividing every entry of a list of positive weights by the same positive number. Each entry shrinks, but its share of the total stays the same. For example, 20 and 80 give the same shares as 1 and 4. Subtracting a constant before exponentiating has exactly this common scaling effect.

Choose the largest score in each row as the constant. The largest shifted score is zero, so its exponential is 1. All other exponentials lie between zero and one. Keep the row dimension when computing the maximum so that each example gets its own shift.

**Quick check**　What do scores of 1,002 and 1,000 become?

**Reasoning**　Subtracting 1,002 leaves 0 and −2. The first class still has the larger score and the difference is still 2.

#### How it works

For B examples, d inputs, h hidden units and three classes use X[B,d] → Z[B,h] → H[B,h] → S[B,3]. Subtract each row maximum before exponentiation. It cancels from the normalized ratio. Compute mean log-sum-exp of shifted scores minus shifted target scores.

The entry in row i and hidden column j equals the dot product of input row i with weight column j, plus bias j. With five inputs and four hidden units the first weight matrix has shape [5,4]. A batch of seven rows produces [7,4]. The same four biases affect all seven rows, so their derivatives collect contributions down the batch axis.

**Example**　Scores [1000,1000,1000] become zeros and cost ln 3. Backpropagate (P−Y)/B, sum bias gradients by column and multiply by transposed activations for weights. Use the original output weights for hidden gradients.

**Outcome and check**　Implement the NumPy example without autograd. Check every bias as well as both weight matrices.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D16 | D16-1 | NumPy graph | Required | D16.1, D16.P6 | Reviewed |
| D16 | D16-1 | stable softmax | Required | D16.P4 | Reviewed |
| D16 | D16-1 | mean loss | Required | D16.P4 | Reviewed |
| D16 | D16-1 | full gradients | Required | D16.2 | Reviewed |
| D16 | D16-1 | Apply the section check | Required |  | Reviewed |

### D16-2 · Test every coordinate

Practice sequence D16.3, D16.4, D16.5, D16.P1, D16.P2, D16.P3, D16.P5, D16.P7 · Advanced · Requires Centered differences

#### How can you check a derivative you implemented yourself?

Imagine a model with hundreds of weights. The loss goes down during training, but one bias gradient could still have the wrong sign. We can check a specific entry by treating the rest of the network as a calculator that returns one loss.

Choose one weight. Increase it by a small amount ε and record the loss. Restore the original, decrease it by the same amount and record the second loss. The two trial weights are 2ε apart. Divide the difference in losses by that distance to estimate the slope, then restore the weight again.

Use the same examples and the same random choices for both evaluations. Otherwise the difference might come from a changed input. Compare this estimate with the corresponding entry from backpropagation. If they disagree, try several step sizes and inspect whether any ReLU changed sides.

**Quick check**　Why can an extremely small step give a slope of zero?

**Reasoning**　Both evaluations may round to the same stored loss. Their computed difference then vanishes even if the exact mathematical values differ.

#### How it works

Perturb one scalar by ±ε with every other parameter fixed. Compare the loss difference divided by 2ε with the analytic gradient before updating. Track absolute error near zero and relative error elsewhere. Shuffle training indices once per epoch. For each batch use its own row count in the mean gradient and update all parameters together. Accumulate loss times batch size and divide by the total row count. Plot this value by epoch beside loss on a fixed held-out set, using argmax predictions for accuracy. A widening gap suggests overfitting.

For one parameter, save its exact value, evaluate your mean loss at offsets $+\epsilon$ and $-\epsilon$ on the same fixed batch, restore the parameter, then divide the loss difference by $2\epsilon$. Compare against the corresponding analytic derivative and inspect both absolute and relative error. With loss $w^2$ at 2, offsets ±.01 give a difference of .08 and derivative 4. If the perturbation crosses a ReLU kink, run a second check away from zero.

A central difference samples the same loss at slightly larger and smaller parameter values. Restore the original value before testing the next coordinate. If the two perturbations switch a ReLU on and off, the interval crosses a corner where a unique slope may not exist. Inspect the preactivation before declaring a backpropagation bug.

**Example**　At zero ReLU has centered slope .5 while a backward convention may give 0. Very small ε can round both losses to the same float. Try float64 and several steps away from kinks.

**Outcome and check**　Train on three separated clouds. Verify falling loss, inspect class predictions and record the worst coordinate and step size.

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

**Pass evidence**　Explain CNN shape/parameter math and generate reliable image predictions.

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

#### How does a filter recognize an edge anywhere in an image?

Read four brightness values from left to right, 1, 4, 2 and 7. To detect a sudden change, subtract each pixel from the next one. The first pair rises by 3, the second falls by 2 and the third rises by 5. The sign tells you the direction of the change.

You just used the filter [−1, 1]. Multiply the left entry of each pair by −1 and the right entry by 1, then add them. Sliding the same two numbers across the row means the detector can recognize a rise wherever it occurs. This reuse is called weight sharing.

In an image, the window has height and width and usually spans several colour channels. A filter combines a small patch into one response. Arranging responses at their window locations produces a feature map. The stride tells you how many positions to move the window each time.

**Quick check**　Why did four inputs produce only three responses?

**Reasoning**　There are three complete adjacent pairs. A fourth window would need an extra value beyond the right edge, which padding could supply.

#### How it works

Padding p adds p positions on each side. A kernel of width k fits at starts 0 through W+2p−k. Counting starts spaced by stride s gives floor((W+2p−k)/s)+1 at unit dilation. Apply independently to height. For C input channels and F output channels, each output filter spans all inputs. A k by k filter therefore needs k²C weights plus one bias. Multiply by F to count the layer, independent of image area.

Try a one-dimensional input [2,1,4,3] and filter [1,−1]. With stride one the three windows give 1, −3 and 1 using the cross-correlation convention of neural network libraries. The same two weights detect a change anywhere. With stride two only the first and third windows remain.

**Example**　Filter [−1,1] over [1,4,2,7] yields 3,−2,5. Each 3×3 RGB filter has 27 weights and one bias reused everywhere. Eight filters produce eight channels with 224 parameters.

**Outcome and check**　Trace the windows. Apply 2×2 max pooling with stride 2 to an 8×8×8 feature map and explain why channel count stays fixed.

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

#### Which image changes should leave the answer alone?

A photograph of a shoe remains a photograph of a shoe when it shifts a few pixels. Training with small random shifts gives a model more chances to learn that the exact position is unimportant. Creating these variations is called data augmentation.

Choose transformations by asking what determines the label. A horizontal flip might be harmless for a shirt, while flipping a road sign could change the direction it indicates. Keep validation images under a consistent evaluation procedure so that score changes can be traced to the model.

Normalization serves a different purpose. It puts pixel channels on comparable numerical scales by subtracting an average and dividing by a measure of spread. Learn any dataset-specific statistics from training images. Use those same numbers when preparing a new image for the saved model.

**Quick check**　A model does well on most clothing but confuses shirts and coats. Where should you look?

**Reasoning**　Inspect the corresponding rows of the confusion matrix and a few misclassified images. Check whether cropping removed details such as sleeves or hems.

#### How it works

Estimate normalization on training images. Randomize only label-preserving training transforms. Use deterministic validation on disjoint subjects. Compare an MLP and a CNN on identical indices. Shared local features can reduce parameter count. Try pretrained features only if allowed and feasible.

Use deterministic normalization on validation and test data. In training, rotate or crop only when labels still mean the same thing. A vertical flip could change the meaning of a digit or orientation label. Fit normalization statistics on training data. For a pretrained backbone, match its expected normalization, replace the head for the new classes, train the head first and unfreeze only if validation supports it. Preserve a baseline checkpoint and inspect per-class confusions before changing augmentation.

A confusion matrix row holds examples of one true class. If 8 of 10 boots are correct and 72 of 90 shirts are correct, both recalls are .8 despite different counts. Divide each row by its own total to compare class behavior, then inspect the largest off-diagonal fraction for a systematic confusion.

**Example**　Training accuracy .99 with validation .72 suggests overfitting. A confusion row [8,2] for class zero means recall .8. Check whether a flip changes the class itself.

**Outcome and check**　Reload the best checkpoint, verify the class map and compare confusion rows before and after one augmentation.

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

**Pass evidence**　A text classifier and correctly computed small TF-IDF, cosine similarity and attention examples.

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

### D18-1 · Use the 90-minute core

Practice sequence D18.1, D18.P3, D18.P4, D18.P6 · Intermediate · Requires Counts and logarithms

#### How can a short sentence become a row of numbers?

Take the sentence “blue birds fly.” Split it into three units called tokens. For this example each token is a word. Choose a vocabulary in a fixed order, such as birds, blue, fly and red. Counting the words gives the row [1, 1, 1, 0].

This representation is called a bag of words because reordering the sentence leaves the counts unchanged. “Dogs chase cats” and “cats chase dogs” reveal the cost of losing order. A bigram records two adjacent tokens together, so “dogs chase” and “cats chase” now occupy different columns.

Some terms appear almost everywhere in a collection and tell us little about which document we are reading. TF-IDF combines how often a term occurs in this document with a weight that falls as more documents contain the term. Count documents containing the term only once each, even if it repeats on a page.

**Quick check**　If a word occurs five times on a single page of a three-page collection, what are its counts?

**Reasoning**　Its raw term frequency on that page is five. Its document frequency across the collection is one.

#### How it works

Spend 60 minutes on tokenization and weighting. Split text into tokens, count occurrences and retain adjacent pairs as bigrams to distinguish word order. Use raw count times ln(N/df) to downweight ubiquitous terms. A language model predicts the next token from context. For either compact route use 35 minutes here and 40 on D18.2. With 90 minutes keep the last 15 for review.

A bigram model estimates the next token from the preceding token by counting successors. If red occurs after very three times and blue once, their unsmoothed probabilities are .75 and .25. With a vocabulary of red, blue and green, add-one smoothing gives counts 4, 2, 1 over total 7, allowing a previously unseen successor. Estimate counts and vocabulary from training text only. TF-IDF instead describes a document with sparse weighted counts. Explain why its unigram vector loses order while a bigram feature can retain a local phrase.

Take two documents, “red fish” and “blue fish”. Under unsmoothed inverse document frequency ln(N/df), fish appears in both documents and receives weight zero. Red appears in one and receives ln 2. A query containing only fish becomes a zero vector here, so define a fallback before computing cosine similarity.

**Example**　In three documents a token appearing twice in one document only scores 2 ln 3. After a prefix seen twice, add-one smoothing across four possible successors gives an unseen successor 1/6.

**Outcome and check**　Use the remaining 30 minutes for cosine and attention below. Defer the implementation to a buffer block on a short day.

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

#### How does the surrounding sentence change a word’s meaning?

Compare “the bank approved a loan” with “the river flooded its bank.” A vocabulary lookup can give the word bank the same starting numbers in both sentences. A reader uses the neighbouring words to decide which sense fits.

An embedding represents a token using a short list of learned numbers, a vector. Imagine drawing two such vectors as arrows from the origin. Cosine similarity compares their directions. Arrows pointing the same way score 1 even if one is longer. Perpendicular arrows score zero.

Attention lets a token gather information from others. It computes a relevance score for each allowed token, converts the scores into weights that sum to one, then mixes the information carried by those tokens. This gives the representation of bank a way to reflect loan in one sentence and river in the other.

**Quick check**　Why hide later words when training a next-word predictor?

**Reasoning**　At prediction time those words do not exist yet. Letting the model read them during training would give it clues unavailable when generating text.

#### How it works

An embedding represents a token by coordinates. Cosine divides a dot product by both lengths. Contextual vectors mix values using query-key similarity. For n tokens Q,K are n×d and V is n×v. Row softmax of QKᵀ/√d gives n×n weights. For a next-token model, replace scores for future keys with negative infinity before row softmax. Their exponentials become zero. The first row of a two-token causal example has weights [1,0]. Otherwise the model can read the answer during training.

For a query with scaled scores 0 and ln 3, exponentiate and normalize to obtain weights .25 and .75. Values 2 and 6 give a contextual output of 5. Masking the second position before normalization gives all the weight to the first and output 2. Zeroing the second value after normalization would instead give .5.

**Example**　Vectors (1,0),(1,1) have cosine 1/√2. Scaled scores [0,ln 3] weight values 2 and 6 by .25 and .75, yielding 5.

**Outcome and check**　Fit vocabulary within training only. Compare sparse logistic regression, which learns discriminative weights, with multinomial Naive Bayes, which adds class log likelihoods. Inspect negation and unseen words.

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

**Pass evidence**　Working final solution, reproducibility, and no leakage. Treat five hours as a hard stop.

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

#### What counts as a genuinely new image or sentence?

Imagine photographing the same ten objects from ten angles each. You now have a hundred files but only ten physical objects. If nearly identical photographs appear on both sides of a split, a model can recognize a scratch on a familiar object and appear unusually capable.

Decide what kind of novelty the evaluation should measure. To recognize new objects, group all views of one object together. For text, several posts could quote a single article or come from the same author. Keep related examples together when that relationship would give away the answer.

After assigning groups, count the examples of each class in each split. A fold missing an entire class cannot tell you how reliably the model finds that class. Compare with a simple rule that always chooses the most common training label.

**Quick check**　Why split before creating extra image variations?

**Reasoning**　A crop and its original share most of their content. Keeping all training variations on the training side prevents a near copy from reaching validation.

#### How it works

Use a fresh image or text task. Count classes per partition. Group by subject for images or template for text to avoid near duplicates. Freeze transforms or vocabulary from training. Save a simple baseline before trying a CNN or richer n-grams.

If each original picture has several crops, a random crop split can put the same background in training and validation. Group by original image before generating crops. Count distinct groups and labels on each side. If a class has only one group, report that an independent within-class validation estimate is unavailable.

**Example**　Nine negatives and one positive let a constant classifier score .9 accuracy with zero positive recall. A group split with no validation positives cannot measure that recall.

**Outcome and check**　Allocate 35 minutes to inspection, 60 to baseline and 90 to a stronger candidate. Write the metric and split rationale before starting.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D19 | D19-1 | Image split | Required | D19.P1 | Reviewed |
| D19 | D19-1 | text split | Required | D19.P2 | Reviewed |
| D19 | D19-1 | class balance | Required | D19.1, D19.P3 | Reviewed |
| D19 | D19-1 | baseline | Required | D19.2, D19.P3 | Reviewed |
| D19 | D19-1 | Apply the section check | Required |  | Reviewed |

### D19-2 · Preserve the selected run

Practice sequence D19.3, D19.4, D19.5, D19.P4, D19.P5, D19.P6 · Intermediate · Requires Held-out evaluation

#### What exactly needs to survive when you save a model?

Imagine opening a saved classifier and receiving the numbers [0.9, 0.1]. Which animal did it recognize? The answer depends entirely on what the first column meant during training. The learned weights alone cannot tell the reader how you named that column.

A usable model includes the recipe that converts a raw file into numbers, the learned parameters and the mapping from output positions to labels. For text, changing the order of the vocabulary can change the input before the first calculation. For images, changing the channel order can do the same.

Set aside one known input as a reference. Record its prepared shape, its scores and its decoded label. Reload the saved files in a fresh session and compare each stage. The earliest disagreement narrows the search for the fault.

**Quick check**　The scores match but the animal name changes. What should you inspect first?

**Reasoning**　Compare the saved class order with the order used to decode the scores. The model already reproduced its numerical output.

#### How it works

Use 65 minutes for controlled experiments and 50 to finalize. Select checkpoints on validation only. Keep preprocessing, class ordering, seed and model together. Stop at five hours. Summarize the split unit, class counts, baseline, one isolated change, selected validation score, resource cost and remaining failure. Check a short text containing only unseen terms. With a frozen vocabulary its zero vector leaves a linear classifier reliant on its intercept.

Compare the previous and new classifier on the same held-out IDs and record the difference in predictions. A gain for a frequent class can hide a failure on a rare class. Inspect examples newly wrong and newly correct and test one suspected cause, such as document length or image contrast. Keep raw examples in the local analysis. Report aggregate failure counts and save a model plus preprocessing configuration and label map so that the submission can be rebuilt.

Save a small fixed set of validation IDs with their predictions and class names. After restarting, reconstruct preprocessing, reload the weights and predict those IDs again. Equal numeric indices with a different class order still describe different predictions. Compare decoded names as well as indices.

**Example**　If image labels [cat,dog] reload alphabetically after training with [dog,cat], both columns reverse. Good validation scores cannot repair this export.

**Outcome and check**　After submission reload and reproduce sample predictions. Inspect errors by class and compare one controlled change on identical examples.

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

**Pass evidence**　Derive a simple learning bound, detect an invalid validation procedure and explain capacity versus performance.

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

#### How much should we trust an error rate measured on a sample?

A classifier makes mistakes on two of ten examples. Another test gives 200 mistakes in a thousand examples. Both measured error rates are 20 percent. Intuitively, a single unusual example could change the first result much more than the second.

The average loss on the examples we actually observed is empirical risk. The average we would expect over fresh examples from the population is population risk. We can calculate the first directly. The second is usually unknown, so we ask how likely the two are to differ by more than an amount we care about.

Choose a tolerance ε, perhaps 0.05 for five percentage points of error. Choose a failure probability δ, the maximum chance of exceeding that tolerance that we are prepared to allow. A concentration bound connects these choices to sample size under stated assumptions. Independent examples drawn from the same distribution are central to the calculation below.

**Quick check**　Would copying each of ten examples a hundred times give the same evidence as a thousand independent examples?

**Reasoning**　The copies repeat the same ten outcomes. They add no independent observations, so the larger sample size cannot be used in that bound.

#### How it works

Population risk averages future loss. Empirical risk averages observed loss. For squared error add and subtract the mean fitted prediction. Centered cross terms vanish in expectation, leaving squared bias, model variance and irreducible noise.

At a fixed input let two equally likely training sets yield predictions 2 and 6 for a noiseless target 3. Their mean prediction is 4. Squared bias is (4−3)²=1 and variance is the average of (2−4)² and (6−4)², which is 4. Direct mean squared error is (1+9)/2=5, matching the sum. Independent zero-mean observation noise adds its variance.

**Example**　For a fixed rule, iid loss in [0,1] has two-sided Hoeffding tail ≤2exp(−2nε²). Sum the bounds over M prespecified rules because any failure is covered by that union. Requiring 2M exp(−2nε²)≤δ gives $n\ge\frac{\ln(2M/\delta)}{2\varepsilon^2}$.

**Outcome and check**　For M=10, δ=.05 and ε=.1 verify 300 examples suffice. Explain why searching extra rules after seeing scores changes the calculation.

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

#### How many different patterns can a rule express?

Place two dots on a number line. A classifier puts a cutoff somewhere and predicts one for dots to its right and zero for dots to its left. Move the cutoff from left to right. The predicted pair changes from (1, 1) to (0, 1) to (0, 0).

There are four possible ways to give two dots binary labels. The missing pair is (1, 0). Once the left dot is to the right of the cutoff, the right dot must be there too. No amount of training can make this particular family of rules express the missing pair.

A family shatters a set of points if it can express every labelling of that set, allowing a different rule for each labelling. VC dimension asks for the largest size of a set the family can shatter. It describes flexibility before we choose a particular trained rule.

**Quick check**　Can these thresholds shatter one dot?

**Reasoning**　Yes. Put the cutoff on one side of the dot for label zero and on the other for label one. Since every ordered pair misses a labelling, the dimension is one.

#### How it works

Shattering requires realizing every binary labeling of one set. VC dimension is the largest size that can be shattered. More capacity can reduce approximation bias while increasing sample sensitivity. For outcomes [1,1,0,0] the scores [.9,.9,.2,.2] and [.6,.6,.4,.4] both classify perfectly at .5 and rank every positive first. The second set is farther from each observed group frequency. A uniform bound can be loose because it pays for every candidate even when their failures coincide.

To show thresholds on a line shatter one point, place the threshold on either side to obtain both labels. To show they cannot shatter two ordered points, require positive on the left and negative on the right for rules that label everything above the threshold positive. This labeling is impossible, so the VC dimension is one. Counting parameters alone does not prove shattering. In a finite class, Hoeffding controls each fixed hypothesis and a union bound adds their failure probabilities. A confidence guarantee is over repeated training samples under the sampling assumptions.

A threshold classifier that predicts 1 to the right of its cutoff can label a single point either way. On two ordered points it cannot give 1 to the left point and 0 to the right. Every larger set contains such a pair. Its VC dimension is therefore one, even though the cutoff has infinitely many possible values.

**Example**　Right-facing thresholds shatter one point by moving past it. Two ordered points cannot realize positive then negative, so VC dimension is one.

**Outcome and check**　Revisit D19. Check observed frequencies within confidence bins. Explain why repeated subjects or a changed population can make those frequencies misleading.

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

**Pass evidence**　A clear factorization, a correct conditional probability, and an HMM forward calculation.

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

#### When can learning one fact change what another fact means?

Imagine a lamp that lights whenever either of two independent switches is on. Before you look at the lamp, learning that the first switch is off tells you nothing about the second. Now suppose you see the lamp glowing. If the first switch is off, the second must be on.

A Bayesian network uses a dot for each uncertain quantity and arrows to show which other quantities enter its probability rule. For the lamp, both arrows point into the same dot. This meeting point is a collider. Observing it can make the incoming variables informative about one another.

To calculate a probability when a switch is hidden, list its possible states. For each state multiply the relevant probabilities along that complete assignment. Add the results for the alternatives compatible with what you observed. This summing away of a hidden variable is the central operation in elimination.

**Quick check**　If both switches are independently on half the time, how often does the lamp glow?

**Reasoning**　Only the off-off combination leaves it dark. That happens one quarter of the time, so the lamp glows three quarters of the time.

#### How it works

In A→B, A→C, B→D←C the joint is P(A)P(B given A)P(C given A)P(D given B,C). A node’s blanket contains parents, children and their other parents. Conditioning blocks a chain or fork at its middle. A collider opens when it or a descendant is observed. Eliminating a binary node with three binary neighbors can form a table with 16 entries before summation. A leaf needs only four. Sum out leaves early when this avoids joining independent branches. The final marginal is unchanged.

The Markov blanket of a node consists of its parents, its children and the other parents of its children. Conditioning on it shields that node from the rest of the network. In $A\to C\leftarrow B$, an unobserved collider blocks the path from A to B. Observing C or a descendant can open it. For elimination, multiply every factor containing the hidden variable, sum its values and retain the resulting factor. Check a tiny result by summing the full joint over all hidden assignments.

To remove a hidden variable, multiply the factors containing it before summing over its possible values. If the two states contribute .2×.9 and .8×.1 to the same evidence, the evidence probability is .26. The posterior of the first state is .18/.26. Adding each factor separately would pair terms belonging to different states.

**Example**　Take fair A, independent B,C given A with success rates .8 each when A=1 and .2 otherwise. D is their OR. Sum out B,C via the complement. P(D given A)=.96 or .36. Hence P(A=1 given D=1)=.96/1.32=8/11.

**Outcome and check**　Enumerate all eight A,B,C rows to check. List B’s blanket and track both paths between B and C before and after observing D.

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

#### How do we track something we cannot observe directly?

Suppose you work in a windowless room. Each morning you see whether a colleague carries an umbrella. Rain is the hidden state. The umbrella is an observation that gives imperfect evidence about the weather.

A hidden Markov model separates two questions. How likely is rain today given yesterday’s weather? That is a transition probability. How likely is an umbrella given today’s weather? That is an emission probability. The direction matters because the chance of carrying an umbrella on a wet day is different from the chance of rain on seeing an umbrella.

First predict today’s weather using yesterday’s beliefs and the transition probabilities. Next multiply each possible weather state’s probability by how well it explains today’s observation. Finally divide by the sum so the updated probabilities total one. This repeated update is called filtering.

**Quick check**　If the colleague always carries an umbrella whatever the weather, what changes on seeing one?

**Reasoning**　Both states receive the same multiplier. After normalization the probabilities are exactly the ones you predicted before looking.

#### How it works

An HMM transitions between hidden states, then emits evidence. Predict by multiplying the previous row distribution by the transition matrix. Multiply elementwise by observation likelihoods and normalize. Each normalizer is the conditional probability of that observation. Repeated products of small probabilities can round to zero. Renormalize every forward row and add the logarithms of the saved masses to obtain the log likelihood.

Suppose the predicted state probabilities are .6 and .4 and an observation has likelihoods .2 and .9. Multiplying gives .12 and .36. Their sum .48 is the probability of this observation given the past. Divide by .48 to get the updated distribution (.25,.75). Keep the normalizing sum if you also need the likelihood of the whole sequence.

**Example**　Start [.5,.5], emissions [.8,.2] give [.4,.1], total .5, posterior [.8,.2]. With .75 probability of staying, predict [.65,.35]. Repeat the emission to get [.52,.07], total .59.

**Outcome and check**　Normalize the second row. Verify joint observation probability .5×.59 and explain the difference from the final posterior.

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

**Pass evidence**　Explain optimality assumptions and why different heuristics change behavior.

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

#### What do we give up to search a large maze faster?

Imagine exploring a maze with a notebook. Each unfinished route needs space for its location and cost. A method that keeps every promising alternative may eventually fill the notebook. A method that keeps only the most promising route might throw away the only way around a wall.

Measure three things separately. How expensive was the route found? How many positions did the algorithm expand by examining their neighbours? How many records did it have to store at its busiest moment? A search can be excellent on one measure and disappointing on another.

A beam search keeps a limited number of candidates at each level. Iterative deepening takes another approach. Search within a cost limit, return to the start and try again with a larger limit. It can revisit positions, trading extra computation for a smaller working memory.

**Quick check**　Why give every algorithm the very same generated maze?

**Reasoning**　A different wall layout changes the difficulty. Reusing the layout lets you attribute differences in search effort to how the algorithms explore it.

#### How it works

On unit four-neighbor grids Manhattan distance changes by at most one per step, proving consistency. Admissibility alone bounds remaining cost. Dijkstra uses zero. IDA* repeats depth-first searches with increasing f cutoffs. Beam search keeps only a fixed number per layer and may discard the only route. At weight 1.5 the priority g+1.5h can overestimate total cost. A direct goal costing 5 can beat a queued route with g=1 and exact remaining cost 3 because its priority is 5.5. Stopping there loses the optimal cost 4.

In iterative deepening A*, cut a branch when g+h exceeds the current bound. If a pass with bound 6 first exceeds it at values 9, 8 and 11 on different branches, the next bound is 8. A bound of 7 would visit no new node. Repeating the shallower work saves the memory of a full priority queue.

**Example**　A width-one beam follows a promising cul-de-sac and loses the detour. IDA* raises its threshold to the smallest exceeded value so it can revisit that detour.

**Outcome and check**　Generate seeded mazes once. Run both priority searches on each with identical ties. Compare path costs, expansions and unreachable cases.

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

#### Who decides what happens after your next move?

Imagine a robot choosing between a short path through a doorway and a longer path around it. The door might be controlled by an opponent, by a random mechanism or by a switch the robot can reach. Each description calls for different reasoning.

Against an opponent who sees your choice and wants the worst for you, evaluate the least favourable response. For a random door with known probabilities, multiply each possible result by its probability and add. If you control the switch, include flipping it as an action and record when that action is allowed.

Drawing the branches makes these assumptions visible. Label each branching point with who or what selects the next branch. Work backward from the outcomes. A choice you control takes the best available value, an adversary takes the worst, and a chance event takes a weighted average when the goal is expected payoff.

**Quick check**　Can an expected value of five arise even if no outcome pays five?

**Reasoning**　Yes. Equal chances of zero and ten average to five. The average describes repeated outcomes, while an individual outcome is still zero or ten.

#### How it works

Alpha-beta prunes bounded adversarial choices. Expectimax weights chance outcomes by probability. Monte Carlo tree search selects a promising branch, expands, simulates and backs up returns. Hill climbing improves a local objective but can stall. Random restarts explore other basins. A STRIPS action has required facts, additions and deletions. Ignoring deletions keeps more facts available. For positive preconditions and goals and nonnegative costs every original plan still works, so the cheapest relaxed plan is a lower bound.

In Monte Carlo tree search, select a path by trading average reward against uncertainty, expand a new child, simulate a continuation and back up its reward and visit count. If an action had two rollouts averaging .5, a third reward of 1 changes its mean to $2/3$. Compare this sample-based estimate with expectimax using known chance probabilities. For classical planning, an action is legal only when its preconditions hold. Apply its add and delete effects to obtain the successor state. Ignoring delete effects gives a relaxed planning problem that can suggest a heuristic.

A delete effect removes a fact that an action makes false. Moving from A to B adds At(B) and removes At(A). In the delete relaxation both facts remain available, so later actions can use either position. With nonnegative action costs and positive preconditions and goals, every real plan still works there. The optimal relaxed cost is consequently a lower bound.

**Example**　A fair chance between 0 and 10 has value 5 versus worst case 0. A sure 4 wins only under the pessimistic comparison. In planning, pickup requires being at the key and adds holding. Unlock requires holding and being at the door and deletes locked.

**Outcome and check**　Trace pickup, move and unlock. In a CSP use AC-3 to requeue incoming arcs when a domain shrinks. Explain why nonempty domains alone cannot prove feasibility.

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

**Pass evidence**　Valid complete output, credible measurement of improvements and fewer repeated errors than previous mock.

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

#### How should you choose a task for a practice round?

Suppose you can build an image classifier quickly but keep losing marks when working with sensor tables. Your next round is a chance to find out exactly where the table workflow breaks down. Choose a task that exposes that difficulty and has an outcome you can verify.

Imagine sensors from several buildings. Each row records a time, a building ID and measurements. The target is the room temperature an hour later. If you want to predict for a new building, a random selection of rows can give away patterns specific to that building.

Write one sentence describing a successful prediction. For example, given measurements available now at a previously unseen building, estimate the next hour’s temperature in degrees. That sentence tells you which inputs are allowed, what must be held apart and which units the errors should use.

**Quick check**　Why keep the building ID even if you exclude it as a model input?

**Reasoning**　You still need it to keep buildings separate during splitting and to check whether the errors concentrate at one site.

#### How it works

Rank domains by repeated lost marks. Pick an unfamiliar task in the weakest one. Define prediction unit, split, metric direction, unavailable features and required file columns before tuning.

Write a prediction contract before choosing a model. For tomorrow’s demand, one row might represent one shop and date. Yesterday’s count is available when predicting, tomorrow’s receipts are unavailable. Split chronologically and use the previous week’s matching weekday as a baseline. Missing history needs a fallback fitted on earlier dates.

**Example**　For a new-site sensor task, random rows share site effects. Hold out sites, minimize RMSE and preserve row IDs outside the feature matrix.

**Outcome and check**　Budget 35 minutes for the contract and 55 for a saved, valid baseline. Verify that permuting two IDs fails your export check.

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

#### How can errors cancel while every prediction is wrong?

Suppose a thermometer reads three degrees too high in one building and three degrees too low in another. With equal numbers of readings, the average signed error is zero. Someone using either thermometer still gets a consistently misleading answer.

For each row subtract the actual temperature from the prediction. A positive residual means the prediction overshot. A negative one means it fell short. Keep the sign when looking for systematic bias, then take absolute values or squares when measuring typical error size.

Group the residuals by building and compare them with a baseline on the same rows. If a new feature reduces error at one site while increasing it elsewhere, inspect what the feature measures at each location. The finding suggests an investigation. It cannot establish the cause by itself.

**Quick check**　What is the root mean squared error for residuals of 3, 3, −3 and −3?

**Reasoning**　Each square is 9. Their mean is 9 and its square root is 3, so the error is three degrees despite the zero signed mean.

#### How it works

Use 75 minutes for two changes against the same baseline, 70 for errors and 35 for the final artifact. Signed residuals expose systematic direction. Confusion rows reveal class-specific misses. Trace a failing row from raw features to output. Distinguish a code bug, incorrect formula, invalid experiment, compute limit and poor time allocation. Each calls for a different fix. Retest the earliest failure before changing model complexity.

Record the baseline seed, split, metric, model and output before each isolated change. In regression, examine signed residuals by group. A near-zero average can hide equal positive and negative errors. In classification use per-class recall and a confusion matrix. Keep a simple valid fallback. If a slower model improves one fold but fails memory limits or produces a malformed export, submit the reproducible valid artifact and include the tradeoff in the postmortem.

Define residual as prediction minus observation. Errors of +5 and −5 average to zero but have mean absolute error 5. If the signs consistently separate two regions, aggregate bias hides a local problem. Compare both regions on the original validation rows before accepting a global score improvement.

**Example**　Residuals +3,+3,−3,−3 average zero but two sites with opposite errors each have absolute mean bias 3. Check counts before attributing a pattern to the model.

**Outcome and check**　Reload the chosen model, reproduce the file and explain each changed score. Compare recurring errors with D12 and D19.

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

**Pass evidence**　Compute attention manually, work a latent-factor prediction, compare fairness criteria and state limitations.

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

#### What are queries, keys and values actually doing?

Read “The mug fell from the shelf and it broke.” To interpret it, you might look back at mug and shelf and decide which is more relevant. Attention gives a model a way to gather different amounts of information from several words at once.

For a single attention head, each token produces three vectors. A query describes what information the current position seeks. A key describes what another position can match. A value carries the information that position can contribute. Comparing one query with each key gives a row of scores.

Large scores can make softmax concentrate almost all the weight on a single position. Scaling by the square root of the key width helps control the typical size of the scores. After softmax the weights sum to one. Multiply each value by its weight and add to obtain the output for this query. Repeat with another query to get another row.

**Quick check**　If two keys match equally well and their scalar values are 2 and 8, what is the output?

**Reasoning**　With only those two available, each gets half the weight. The result is 5, even though neither position supplied that value.

#### How it works

Independent unit-variance, zero-mean coordinate products have variance one. Summing d gives variance d, so divide by √d to stabilize softmax. Each of n queries compares with n keys. Scores need n² entries and dot products cost order n²d. With queries Q, keys K and values V the output is $\mathrm{softmax}(QK^\top/\sqrt{d})V$, normalizing across each row.

Self-supervision creates targets from inputs, for example hiding a word and scoring its reconstruction. Transfer learning reuses the resulting representation for a different target. A small classifier can freeze the encoder and train a new prediction head. Fine-tuning changes some encoder weights as well and costs more compute. Compare a frozen encoder, fine-tuning and a local simple baseline on the same split because pretraining may miss the target domain.

With three tokens, two query coordinates and four value coordinates, multiplying a [3,2] query matrix by transposed keys [2,3] gives nine scores. Each row asks how one token should combine three values. Normalize across the three columns before multiplying by [3,4]. The output has four coordinates per token.

**Example**　At d=4 raw scores [0,2 ln 3] become [0,ln 3]. Values [1,5] yield 4. Doubling sequence length quadruples dense scores.

**Outcome and check**　Implement the example. Hide a token to create a self-supervised target from the data itself. Explain how transferring the encoder can help a smaller labeled task.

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

#### What might a single performance number hide?

Imagine recommending books from a table where each row is a reader and each column is a book. Most entries are blank. A blank could mean the reader has never seen the book. Treating every blank as dislike would quietly change the meaning of the data.

One approach learns a short vector for each reader and each book. The dot product estimates how well they match. A shared preference can emerge from many ratings even if nobody explicitly labelled a genre. A brand-new reader has no such history, which creates the cold-start problem.

Now evaluate the recommendations. An overall success rate mixes frequent readers with newcomers. Break down the results by available history and count how many relevant books each group actually received. Identical numbers of recommendations can still leave one group missing most of its relevant books.

**Quick check**　Both groups received four recommendations. Does that guarantee equal recall?

**Reasoning**　No. If each group had four relevant books, retrieving four for one group and one for the other gives recalls of 100 percent and 25 percent.

#### How it works

An autoencoder compresses inputs then reconstructs them. A recommender predicts ratings by user-item dot products. New users lack learned factors, so use metadata or a fallback. Bagging averages diverse resampled fits to reduce variance. Boosting sequentially corrects errors. A feature can appear unimportant when a correlated substitute remains. Measure the validation change after permuting a feature, then permute both substitutes together. Neither result proves causation. For a user without history a popularity fallback can overrepresent an already dominant group.

An autoencoder learns latent features by reconstructing the input through a bottleneck. Low reconstruction error alone says little about downstream accuracy. For privacy, remove identifiers and consider combinations of attributes that might still identify someone. A table containing one member in a rare group exposes an individual outcome even if names were removed. Aggregate or suppress small groups and explain uncertainties. Fairness statistics describe group behavior under a chosen denominator. Equal selection rates can coexist with different true-positive rates. Neither feature attribution nor parity establishes a causal explanation.

Suppose group A has 90 positives and misses 9 while group B has 10 positives and misses 5. Pooled recall is 86/100. Separately the recalls are .9 and .5. The larger group dominates the aggregate. Always name the denominator for a rate and show its count before interpreting a difference.

**Example**　Factors (2,1) and (1,3) predict 5. Two groups each select 4 of 10 and have four actual positives. If true positives are 4 and 1, selection parity holds while equal opportunity fails with recalls 1 and .25.

**Outcome and check**　Compare both rates. Explain why feature importance does not establish cause. Report aggregate limitations and avoid exposing private examples or tiny identifiable groups.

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

**Pass evidence**　Three previously persistent errors demonstrably corrected.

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

#### Which mistake is worth fixing first?

Imagine reading three marked solutions. One has the wrong final probability, another has a backwards gradient, and a third predicts the wrong class. These may seem unrelated until you notice that in each case you swapped the meaning of the two class columns.

Work backward from the marked error until you reach the first step that was wrong. Write the skill needed at that step in words you could act on, such as “identify the positive class before indexing the scores.” This makes repeated mistakes easier to recognize across different questions.

Estimate how many marks a successful repair could recover and how much practice it would take. Count each lost mark once, even if an early mistake affected several later lines. A recurring two-mark error can justify more time than an unusual difficult question.

**Quick check**　How would you test the class-column repair?

**Reasoning**　Try an unfamiliar example with the column order reversed. Name the positive label and its column before reading any probability.

#### How it works

Group misses by skill and cause. Estimate recoverable marks per attempt, sum across repetitions and select the top three. Reconstruct the earliest wrong step before opening a solution. Use the review ranking to choose actual cases.

Suppose two mistakes in matrix dimensions each cost two recoverable marks, while one notation slip costs three. Grouping by cause gives dimensions four marks and notation three. If the same wrong dimension also caused a later arithmetic error, count each lost mark once. Repair the earliest cause and retest with new dimensions.

**Example**　Three lost signs worth two each outrank one five-mark omission if both are fully recoverable. A sign error in r² may start with reversing the residual but leaving its derivative unchanged.

**Outcome and check**　For each selected skill write the first invalid line, a corrected rule and one next-time action.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D25 | D25-1 | Recurring skills | Required | D25.1, D25.P3 | Reviewed |
| D25 | D25-1 | recoverable marks | Required | D25.1 | Reviewed |
| D25 | D25-1 | first error | Required | D25.P1 | Reviewed |
| D25 | D25-1 | Apply the section check | Required |  | Reviewed |

### D25-2 · Retest without cues

Practice sequence D25.2, D25.3, D25.4, D25.P2, D25.P4 · Intermediate · Requires Ranked mistakes

#### How do you tell understanding from remembering the answer?

Suppose you have just corrected a question about averaging two batches. The worked answer is still vivid. Repeating its numbers immediately may show that you remember the steps, even if the reason for weighting each batch is still unclear.

Rebuild the idea using individual observations. A group of two with mean 3 contributes a total of 6. A group of four with mean 9 contributes 36. Together that makes 42 across six observations, so the mean is 7. Averaging 3 and 9 directly would give the smaller group as much influence as the larger one.

Close the solution and try a version about two classes of different sizes. Change which group has the higher mean. Explain why the combined mean should lie closer to the larger group’s mean before calculating. Return later and repeat the reasoning without a hint.

**Quick check**　When would averaging the two means directly be safe?

**Reasoning**　Equal group sizes give both means equal weight. Equal means also happen to give the same answer regardless of the group sizes.

#### How it works

Use the selected study plan. With two hours, spend 35 minutes auditing errors, 45 retaking two questions and 40 starting the rebuild. Finish its remaining 20 minutes in a later slot. Include a changed-input retest and one-line postmortem in each. Defer longer rebuilds, formula review and note cleanup. With 270 minutes, allow 60–75 per skill and consolidate the retests in the remaining time.

If repeated mistakes arise from summing probabilities instead of conditioning, reconstruct the denominator using a count table with new values. Explain why those counts cover all cases consistent with the evidence. Solve a variant with notes closed and compare the reasoning as well as the number. Record the specific rule that prevents recurrence. When time is short, do this for the highest-loss skills first and move formula recall to the remaining block.

A useful retest changes the surface details while preserving the rule. After repairing a transposed matrix, try multiplying [4,3] by [3,2] and then reverse the order. The first yields [4,2]. The second fails because 2 and 4 differ. Explaining both cases checks whether the rule transfers.

**Example**　If the original error was averaging batch means equally, reteach by counting rows. Means 2 and 6 with sizes 3 and 1 give (6+6)/4=3.

**Outcome and check**　Hide the example and change sizes to 2 and 4. Retest all three skills on unfamiliar values and require unaided evidence for each correction.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D25 | D25-2 | Reteaching | Required | D25.P4 | Reviewed |
| D25 | D25-2 | retest | Required | D25.2 | Reviewed |
| D25 | D25-2 | time tradeoff | Required | D25.P2 | Reviewed |
| D25 | D25-2 | Apply the section check | Required |  | Reviewed |
| D25 | D25-2 | Meet the day pass condition | Required |  | Reviewed |

## D26 · Timeline 300–307

**Pass evidence**　Sustained concentration, clear multi-part proofs and no preventable format issues.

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

#### How do you make a five-hour paper feel manageable?

When you open a long paper, the first difficult question can absorb as much time as you give it. A short scan gives you a chance to notice that later questions may contain several parts you can already solve. Five hours gives you 300 minutes to distribute.

During the scan, look for an entry point in each problem. Can you define the variables, draw the graph, compute a small example or state a lemma that would settle the rest? Mark independent parts that remain possible even if an earlier proof stalls.

Before leaving a question, write a short note about what you have established and what remains open. For example, “I have a construction of cost 12. I still need a lower bound.” That note will save you from reconstructing the entire attempt when you return.

**Quick check**　If you reserve the last 30 minutes for checking, when should new work stop?

**Reasoning**　At minute 270, or four hours and thirty minutes after the start. Use that boundary when deciding whether to begin another long argument.

#### How it works

Before closing notes decide how to allocate effort. Scan 0–20 minutes. Secure accessible parts from 20–180. Use 180–270 for harder arguments and partial results. Reserve 270–300 for checks. For an external rehearsal choose five or six unseen multipart problems covering optimization, inference, search or constraints, kernels, evaluation and an unfamiliar synthesis. Replace recognized questions before the clock starts. Record the source and marking criteria separately from the local simulation.

A time budget protects independent marks. If a question offers 12 marks in 30 minutes, its average cost is 2.5 minutes per mark. After ten minutes stalled on a two-mark lemma, record the missing claim, identify parts that can use it conditionally and move on. Revisit the claim during the reserved harder-problem period.

**Example**　If a proof blocks a numerical application, mark the lemma as assumed and complete the application conditionally. Return to the lemma during the hard window.

**Outcome and check**　Rehearse marking dependencies on a blank outline. Close all aids before starting the separate five-hour paper.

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

#### What should you look for when rereading a proof?

After working on a problem for a long time, it is easy to read what you intended to write. Try reading each line as a claim made by someone else. Identify the rule that permits the move from the previous line.

For example, multiplying an inequality by a negative number reverses its direction. Picture 2 and 5 on a number line. The point 2 is on the left. Reflect both through zero and −2 is now on the right of −5. Multiplication by a negative number includes this reflection.

A quick way to investigate a suspicious answer is to test a value on each side of its boundary in the original statement. If the result disagrees, trace the calculation to the first invalid move. Repair the argument there and follow its consequences through later parts.

**Quick check**　Why is testing only the boundary value weak?

**Reasoning**　Both directions of a non-strict inequality include equality. A point away from the boundary can distinguish the two proposed answers.

#### How it works

Compare each implication with its assumptions. Separate missing proof from arithmetic, reversed inequalities and ambiguous notation. Record a chapter and a changed-input retest per error.

On the final read, annotate each claim with a cited assumption or prior result. Distinguish equality from a bound and check whether the direction flips when multiplying by a negative number. In a multi-part problem, circle every requested subpart, then match each to a line of the submission. After the timer, classify missed credit by missing premise, invalid step, arithmetic, notation or timing and rehearse the weak step on fresh values.

When reviewing a bound, mark the first implication that fails. For example, multiplying x≤3 by a negative coefficient gives −2x≥−6. Substituting x=1 disproves the reversed conclusion immediately. Record the sign condition and retest with a different multiplier before rereading the full solution.

**Example**　Dividing −2x≤−6 without reversing gives x≤3. Substituting 4 into the original exposes the mistake. Revisit logarithm inequalities in D20.

**Outcome and check**　Route gradient signs to D02, proof gaps to D13 and probability notation to D04. Rewrite the first broken line and verify the repair.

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

**Pass evidence**　You can explain your planned contest workflow and execute the fundamental checks from memory.

| Timeline paragraph | Where to verify instruction or practice |
|---|---|
| 310 | D27-1, D27-2 |
| 311 | D27-1, D27-2 |
| 312 | D27-2 |
| 313 | D27-1, D27-2 |

### D27-1 · Recall from first principles

Practice sequence D27.1, D27.P1, D27.P3 · Intermediate · Requires Review history

#### What can you rebuild if a formula slips your mind?

Imagine remembering that Q-learning adjusts an old estimate after a move but forgetting where the learning rate goes. Start with the meaning of the quantities. You have a prediction, a new target and a decision about how far to trust the new evidence.

Suppose the estimate is 4 and the episode ends with reward 2. The target is 2 because there are no more rewards. The correction needed to reach that target is 2 minus 4, which is −2. Taking half the correction gives 4 + 0.5 × (−2) = 3.

Now replace the numbers with names. The new estimate equals the old estimate plus the learning rate times the difference between target and old estimate. Test extreme learning rates. A rate of zero should preserve what you knew. A rate of one should take the new target completely.

**Quick check**　If your formula gives 5 for the halfway update, what went wrong?

**Reasoning**　Five is farther from the target than the starting value. Check whether you subtracted the target from the estimate and moved in the wrong direction.

#### How it works

Choose the ten most persistent errors. For 25 minutes derive updates from a slope, probabilities from normalized weights and recurrences from a first step. Check dimensions and boundary cases. Spend 35 minutes on one unresolved proof using a lemma, invariant or counterexample.

Reconstruct a formula from what must stay true. Probabilities from nonnegative weights must sum to one, so divide each by the positive total. A gradient step must have the same shape as its parameter. A discounted return must reduce to the immediate reward when γ=0. Test these conditions before comparing with your reference sheet.

**Example**　For terminal Q-learning the future return is zero. Starting at 4 with reward 2 and rate .5 gives 3. Bootstrapping a terminal estimate invents reward.

**Outcome and check**　Recall descent, MSE, softmax gradient, RBF, joint factorization, Bellman, Q-learning, EM weights, attention and cross-entropy. Mark uncertain steps beside the theory list.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D27 | D27-1 | Persistent errors | Required | D27.P1 | Reviewed |
| D27 | D27-1 | formula derivation | Required | D27.1 | Reviewed |
| D27 | D27-1 | proofs | Required | D27.3, D27.P3 | Reviewed |
| D27 | D27-1 | Apply the section check | Required |  | Reviewed |

### D27-2 · Close the preparation loop

Practice sequence D27.2, D27.3, D27.4, D27.P2, D27.P4 · Introductory · Requires Saved artifacts

#### What would convince you that you can do this independently?

Imagine sitting down at a fresh computer with your project files and no running notebook. Which steps depend on something you did yesterday? A variable left in memory or a file stored outside the project can make a familiar workflow feel complete until you try to repeat it.

Rehearse a small task from start to finish. Open the input, explain what one row means, create a valid split, fit a simple model and export a prediction. Close the session. Open the result independently and check a known row, the column meanings and the number of predictions.

Do the same for a written argument. Start from the definitions, justify the key step and test a boundary case. Record any point where you needed a hint. That gives you a short, specific review list. Check the current instructions for the actual event before deciding what materials to bring.

**Quick check**　What if the program runs successfully but the known row is wrong?

**Reasoning**　Trace the row through preprocessing, model output and label decoding. A successful run establishes that the instructions executed. The row check tests what they produced.

#### How it works

Use 25 minutes to rehearse split → train → validate → reload → export from memory. Reserve the final 5–65 minutes for light review and camp logistics. Keep the full session within 90–150 minutes. Leave major new topics for later. Personal targets include four of five unseen medium proofs, three valid practical artifacts, an unaided training loop and two final mocks without leakage or format mistakes. Track partial, correct and retested work separately. Confirm permitted libraries, hardware, AI assistance, internet and reference sheets directly with the organizers. Pack official materials, check travel and meeting arrangements, and plan normal sleep. Prioritize open fundamentals and independent loops over new specialist topics.

Open a fresh copy of a previously completed project, run its preprocessing and prediction path on a small sample, and validate the output schema, ID order, label map and saved artifact. Separately explain a reference formula by naming each variable and testing it on small inputs. Keep the most persistent unresolved mistakes beside the checklist. Use current organizer instructions for permitted tools and logistics, and finish with enough time to rest.

Rehearse a small failure before packing up. Suppose a saved model expects columns in order age, income but the new file puts income first. The matrix shape still matches, so a dimension check passes. Restore the saved feature order and compare predictions for a few known rows. Include that check in the final export routine.

**Example**　A model may reload successfully while reversed class columns invalidate predictions. Check one known row and the full template order before calling the workflow ready.

**Outcome and check**　Pair unresolved mistakes with theory and practical readiness lists. Confirm schedule, permitted tools, charger, local files and backups. Count organizer sessions toward study time, record unclear steps and protect rest.

| Day | Block | Concept or skill | Priority | Practice | Review |
|---|---|---|---|---|---|
| D27 | D27-2 | Readiness | Required | D27.P2 | Reviewed |
| D27 | D27-2 | workflow rehearsal | Required | D27.2, D27.P4 | Reviewed |
| D27 | D27-2 | camp logistics | Required | D27.P2 | Reviewed |
| D27 | D27-2 | Camp rules | Required |  | Reviewed |
| D27 | D27-2 | Apply the section check | Required |  | Reviewed |
| D27 | D27-2 | Meet the day pass condition | Required |  | Reviewed |
