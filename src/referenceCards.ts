// A question can share a rule with a later exercise while retaining its original notebook source.
export const cards:Record<string,{math:string;reading:string}>={}
function card(ids:string[],math:string,reading:string){
  for(const id of ids){
    if(cards[id])throw Error('Duplicate question reference '+id)
    cards[id]={math,reading}
  }
}
card(["D01.1"],String.raw`r_i=w x_i+b-y_i,\quad \partial_\theta r_i^2=2r_i\partial_\theta r_i`,
  "The residual is prediction minus observation. For a slope, changing w changes the prediction by xᵢ per unit. For a bias the rate is one. Average after differentiating.")
card(["D01.2","D08.P5","D26.3"],String.raw`(f,\ t,\ v)`,
  "Read f as priority, t as the tie key and v as the node. Compare left to right. Record a new entry when a better path is found and check whether old entries are stale.")
card(["D01.3"],String.raw`E[(X-c)^2]=\operatorname{Var}(X)+(E[X]-c)^2`,
  "The first term describes spread around the mean. Only the second term moves when you change the constant prediction c.")
card(["D01.P1","D27.4"],String.raw`T_{\rm free}=T_{\rm total}-T_{\rm reserved}`,
  "Subtract the time you must protect first. When two steps share a prerequisite, draw their dependencies and count the setup once.")
card(["D01.P2","D25.4"],String.raw`P\Rightarrow Q\quad\text{fails when}\quad P\land\neg Q`,
  "A counterexample must satisfy every assumption P while breaking the conclusion Q. For a strict inequality, test equality at the boundary.")
card(["D01.P3","D11.3","D11.P6","D12.3","D23.3"],String.raw`\Delta_i=s_{B,i}-s_{A,i}`,
  "Pair the two scores using the same split or seed i. State which direction is better and inspect the individual differences before reporting a mean.")
card(["D01.P4","D25.P1"],String.raw`x\longrightarrow f(x)\longrightarrow g(f(x))`,
  "Check the first transformation using the given input. Then test the second operation with the corrected intermediate result to distinguish a new mistake from a propagated one.")
card(["D01.P5","D27.2","D27.P4"],String.raw`(\text{inputs},\ \text{code},\ \text{seed})\longrightarrow\text{artifact}`,
  "A clean run starts without old variables. Reopen the new artifact and check its contents before replacing the last verified copy.")
card(["D02.1"],String.raw`\nabla_w\frac{\|Xw-y\|^2}{n}=\frac{2}{n}X^\top(Xw-y)`,
  "X has n rows and d columns. The residual has n entries, so multiplying by the transpose returns d derivatives. Keep the factor 2 unless the loss includes a half.")
card(["D02.2"],String.raw`p=\sigma(w^\top x+b),\quad\nabla_w L=(p-y)x`,
  "For binary cross-entropy, p is the predicted probability and y is the class label. A positive residual pushes the score down on a gradient descent step.")
card(["D02.3"],String.raw`v^\top H v\geq 0\quad\text{for every }v`,
  "The Hessian H collects second derivatives. This expression tests curvature along direction v. Convexity needs the test throughout the convex domain.")
card(["D02.P1","D02.P6"],String.raw`e_{t+1}=(1-\eta k)e_t`,
  "For a quadratic with curvature k, e is distance with sign from the minimum. A negative multiplier flips sides. Its magnitude must be below one for contraction.")
card(["D02.P2"],String.raw`S_\lambda(a)=\operatorname{sign}(a)\max(|a|-\lambda,0)`,
  "For half squared distance to a plus an absolute-value penalty, shrink the magnitude and keep the sign. Check the corner using the interval of possible slopes at zero.")
card(["D02.P3"],String.raw`L=-\ln p_{\rm true}`,
  "Use the probability assigned to the actual class. Halving it increases the loss by ln 2, even if the predicted label stays the same.")
card(["D02.P4","D16.4","D16.P3","D27.3"],String.raw`f'(x)\approx\frac{f(x+h)-f(x-h)}{2h}`,
  "Change one coordinate only and hold the data fixed. The two points are 2h apart. A step crossing a corner can disagree with the local derivative.")
card(["D02.P5"],String.raw`E[g_I]=\sum_i p_i g_i`,
  "The sampler picks row i with probability pᵢ. Compare the weighted sum with the desired uniform mean. A row sampled twice as often contributes twice as often.")
card(["D02.P7","D10.P1","D10.P3"],String.raw`\frac{dL}{dw}=\sum_j\frac{\partial L}{\partial u_j}\frac{\partial u_j}{\partial w}`,
  "Each use of the shared parameter w creates a path through a value uⱼ. Multiply derivatives along one path, then add across uses.")
card(["D02.P8"],String.raw`L=\frac1n\sum_i\ell_i+\lambda R(w)`,
  "Average the example losses and add the model penalty at its stated scale. Duplicating every row should leave this objective unchanged.")
card(["D03.1","D03.P6"],String.raw`K_{ij}=\phi(x_i)^\top\phi(x_j)`,
  "Map each object to the same feature coordinates. A dot product of binary indicators counts shared memberships. The Gram matrix has one row and column per object.")
card(["D03.2","D03.P4"],String.raw`w=\sum_i\alpha_i y_i x_i,\quad m=\frac{y(w^\top x+b)}{\|w\|_2}`,
  "The coefficient sets the size of each contribution and the label sets its sign. Divide by the nonzero norm for geometric distance. Leave the score unscaled for hinge loss.")
card(["D03.3","D03.P7"],String.raw`K(x,z)=\exp(-\gamma\|x-z\|^2)`,
  "Gamma scales squared distance, so changing a distance unit also changes the appropriate gamma. C controls the penalty for margin violations. Keep validation rows fixed when tuning both.")
card(["D03.P1"],String.raw`\det\begin{pmatrix}a&b\\b&c\end{pmatrix}=ac-b^2`,
  "Choose the same pair of row and column indices. One negative principal determinant rules out positive semidefiniteness. Passing one pair alone proves little.")
card(["D03.P2","D03.P3"],String.raw`\xi_i=\max(0,1-y_i f(x_i))`,
  "With labels ±1, compare the signed score to one. A correctly classified point can still need slack if it lies inside the margin.")
card(["D03.P5"],String.raw`r^2=x_1^2+x_2^2`,
  "The radius removes angle. Compare how a threshold on this new feature looks in the original plane.")
card(["D04.1","D21.1"],String.raw`P(A\mid B)=\frac{P(A,B)}{\sum_a P(a,B)}`,
  "Normalize by adding the joint probabilities for all possible values of A while keeping the evidence B fixed. Divide each joint probability by that total. If the total is positive, the answers sum to one.")
card(["D04.2","D18.P3"],String.raw`P(w\mid c)=\frac{n_{wc}+1}{N_c+V}`,
  "Add one count for every possible symbol. V is vocabulary size, N is the total count in the class and n counts occurrences of this symbol there.")
card(["D04.3","D21.2"],String.raw`A\to C\leftarrow B`,
  "Both arrowheads meet at the collider C. Observing C or one of its descendants can open this path. Check any other paths separately.")
card(["D04.P1","D26.2"],String.raw`O(A\mid e)=O(A)\frac{P(e\mid A)}{P(e\mid\neg A)}`,
  "Odds are probability divided by its complement. Each likelihood ratio compares the same observation under two hypotheses. Multiplying separate ratios requires conditional independence under both.")
card(["D04.P2","D16.P2"],String.raw`\log\sum_i e^{z_i}=m+\log\sum_i e^{z_i-m},\quad m=\max_i z_i`,
  "Subtracting the largest score keeps exponentials at most one. Add the shift back for log-sum-exp. For normalized probabilities the common factor cancels.")
card(["D04.P3"],String.raw`\operatorname{Var}(X)=E[X^2]-E[X]^2`,
  "Square the outcomes before averaging for the first term. Square the mean for the second. Variance has squared units and is unchanged by adding a constant.")
card(["D04.P4","D04.P6"],String.raw`P(A\mid B)=\frac{n(A\cap B)}{n(B)}`,
  "Restrict the table to B first. Pool raw counts across disjoint groups before dividing when the groups differ in size.")
card(["D04.P5","D04.P7","D26.P4"],String.raw`P(A,B\mid C)=P(A\mid C)P(B\mid A,C)`,
  "Dropping A from the second factor requires conditional independence. A copy of an observation adds no new information once you know the original.")
card(["D05.1","D17.P3"],String.raw`P=(d_{in}+1)d_{out}`,
  "Each output neuron has one weight per input feature and one bias. Batch size changes how many times the weights are used, never how many are learned.")
card(["D05.2","D11.2","D11.P4"],String.raw`g=\nabla_\theta L,\qquad\theta'=\theta-\eta g`,
  "θ holds the weights, L is loss and g is its gradient with respect to θ. Plain SGD subtracts the gradient scaled by the learning rate η. Adam also uses moving averages of gradients and squared gradients.")
card(["D05.3","D05.P2","D11.P1"],String.raw`\bar m=\frac{\sum_b n_b m_b}{\sum_b n_b}`,
  "Weight each batch mean m by its actual number of examples n. A final batch of two should count half as much as one of four.")
card(["D05.4","D17.P7"],String.raw`Z\in\mathbb R^{B\times C},\quad y_i\in\{0,\ldots,C-1\}`,
  "Each row is one example and each column is one class. Test the whole label map, including classes absent from the current batch.")
card(["D05.5"],String.raw`L_t^\star=\min_{s\le t}L_{{\rm val},s}`,
  "For loss minimization with zero improvement threshold, compare the current validation loss to the previous best. Keep separate counters for best epoch and consecutive misses.")
card(["D05.P1"],String.raw`\frac{dL}{dw}=\frac{dL}{dh}\frac{dh}{dw}`,
  "Trace each path from w to the loss and add the contributions. A detached value still enters the forward calculation, but automatic differentiation stops at that edge. Recomputing with a slightly different w can still change its value.")
card(["D10.P2","D16.1"],String.raw`\frac{dL}{dz}=\frac{dL}{dh}\,\mathbf1[z>0]`,
  "For h equal to ReLU of z, a negative input blocks this path. A positive input passes the incoming derivative unchanged. State your convention at zero.")
card(["D05.P3"],String.raw`\operatorname{device}(x)=\operatorname{device}(b)`,
  "Elementwise tensor operations need compatible devices as well as shapes. Check newly created constants and buffers before moving an entire batch.")
card(["D05.P4"],String.raw`v_t=\beta v_{t-1}+g_t`,
  "Momentum carries a fraction β of the previous buffer into this step. Check whether the stated rule includes the learning rate inside or outside the velocity.")
card(["D05.P5"],String.raw`(B,1)-(B,)\longrightarrow(B,B)`,
  "Align shapes from the right. A size-one axis can expand to match its partner. A column and a vector can accidentally compare every pair.")
card(["D05.P6"],String.raw`P_{\rm trainable}=\sum_{\theta:\ \mathrm{trainable}}\mathrm{size}(\theta)`,
  "Compare the parameters you expect with the ones the optimizer receives. A layer can run in the forward pass without being registered as a child module.")
card(["D06.2"],String.raw`z=\frac{x-\mu_{\rm train}}{\sigma_{\rm train}}`,
  "For each numeric column, fill gaps using the training median before learning the mean μ and standard deviation σ. StandardScaler uses scale 1 for a constant column. Learn categories from the same training fold. Refit both branches for each split.")
card(["D06.1","D12.2","D12.P5","D18.3","D18.P4"],String.raw`T=\operatorname{fit}(X_{\rm train}),\qquad X'_{\rm val}=T(X_{\rm val})`,
  "T represents a learned transformation, such as a scaler or vocabulary. Fit a fresh copy on each training fold and reuse that copy unchanged on its validation fold.")
card(["D06.3","D09.P3"],String.raw`F_{1,\rm macro}=\frac1C\sum_c\frac{2TP_c}{2TP_c+FP_c+FN_c}`,
  "Treat each class in turn as positive. TP counts correct positives, FP false alarms and FN misses. Average class scores equally and state how you handle an empty denominator.")
card(["D06.4","D12.5","D23.5","D27.P2"],String.raw`\mathrm{ID}_{\rm out}[i]=\mathrm{ID}_{\rm template}[i]`,
  "Check length before comparing rows. Equal sets alone miss order and duplicates. Read the exported file back and inspect headers, missing entries and allowed labels.")
card(["D06.5","D21.P4"],String.raw`P(A\cup B)=P(A)+P(B)-P(A\cap B)`,
  "Adding two totals counts their overlap twice. Subtract it once. For independent events the overlap probability is the product of the two probabilities.")
card(["D06.P1"],String.raw`n_{c,\rm fold}\approx n_c/K`,
  "For independent rows, divide each class count across K folds as evenly as possible. If whole groups must move together, count how many distinct groups can supply that class before choosing K.")
card(["D09.2","D12.P2","D19.1","D19.P1","D19.P2","D20.4","D23.P2"],String.raw`G_{\rm train}\cap G_{\rm val}=\varnothing`,
  "G contains identities that must stay together, such as people, templates or overlapping source windows. Split on the underlying unit and verify zero shared identities.")
card(["D06.P2"],String.raw`\min(n_L,n_R)\geq m`,
  "Count the rows arriving at each child. A split can have high gain yet be illegal if either leaf is smaller than the minimum m.")
card(["D06.P3"],String.raw`d^2=\sum_j\left(\frac{x_j-z_j}{s_j}\right)^2`,
  "Each positive scale s changes the cost of distance along one coordinate. Divide before squaring, using the same fitted scale for both points.")
card(["D06.P4"],String.raw`F_{t+1}(x)=F_t(x)+\eta h_t(x)`,
  "The next learner h predicts a correction. Multiply it by the learning rate before adding it to the old prediction.")
card(["D06.P5"],String.raw`z=\sum_j w_j x_j`,
  "Each position j stands for a particular training category. Equal vector widths cannot guarantee that weights and category columns still correspond.")
card(["D06.P6"],String.raw`\bar y_{-i}=\frac{S-y_i}{n-1}`,
  "S is the group sum before excluding the current row. Remove that row from both the sum and count. A singleton needs a fallback learned without its target.")
card(["D07.1","D07.P4"],String.raw`(A\lor p),\ (B\lor\neg p)\ \vdash\ A\lor B`,
  "Resolve one complementary pair. Keep the remaining literals from both clauses. Label the parents so every proof step can be checked.")
card(["D07.2","D07.P3"],String.raw`K\models q\iff K\land\neg q\text{ is unsatisfiable}`,
  "Try to make the premises true and the conclusion false together. With n Boolean variables, the full table has 2ⁿ rows.")
card(["D07.3","D07.P2","D07.P6"],String.raw`\theta=\{x\mapsto t\}`,
  "A substitution replaces every occurrence of x by the same term t. Check repeated positions for conflicts and reject a term containing x itself.")
card(["D07.P1"],String.raw`\neg\forall x\,P(x)\iff\exists x\,\neg P(x)`,
  "Negation swaps each quantifier it crosses. A single witness can disprove a universal claim.")
card(["D07.P5"],String.raw`A\lor(B\land C)\equiv(A\lor B)\land(A\lor C)`,
  "Use “only if” to identify the necessary condition. Replace the implication first, then distribute OR over AND.")
card(["D08.1","D08.P7"],String.raw`c'(u,v)=c(u,v)+h(v)-h(u)`,
  "Compare the drop in heuristic h with the edge cost c. Sum along a path and notice which intermediate terms cancel.")
card(["D08.2","D08.P3"],String.raw`\alpha\geq\beta`,
  "Alpha is a lower bound for MAX and beta an upper bound for MIN. Once they meet, remaining children cannot improve the relevant choice.")
card(["D08.3","D08.P4","D08.P6"],String.raw`D'_X=\{x\in D_X:\exists y\in D_Y,\ C(x,y)\}`,
  "Keep a candidate x if it has a supporting y. Shrinking a domain can remove earlier support, so revisit affected arcs. Local support alone cannot certify a whole assignment.")
card(["D08.P1"],String.raw`\text{FIFO}\ \text{or}\ \text{LIFO}`,
  "A queue removes the oldest item and a stack removes the newest. Mark the end you remove from and distinguish discovering a node from expanding it.")
card(["D08.P2","D22.P1"],String.raw`h(v)\le h^*(v)`,
  "An admissible estimate cannot exceed the cheapest remaining cost. Compare with a known shortest path. The maximum of valid lower bounds is still a lower bound.")
card(["D08.P8"],String.raw`D_{\rm after\ undo}=D_{\rm before\ trial}`,
  "A domain D is the set of values still allowed. Two names for one mutable set see the same removals. Check the contents before the next branch starts, including values ruled out only by the previous choice.")
card(["D22.4"],String.raw`x^*=\arg\min_{x\ {\rm unassigned}}|D_x|`,
  "MRV chooses the variable with the fewest legal values. Save the affected domains before trying a value and restore them on failure.")
card(["D19.2"],String.raw`P_c=\frac{M_{cc}}{\sum_i M_{ic}},\qquad R_c=\frac{M_{cc}}{\sum_j M_{cj}}`,
  "Read a confusion matrix M with true classes in rows and predictions in columns. Divide correct predictions on the diagonal by column totals for precision P and row totals for recall R. Report how you handle an empty row or column.")
card(["D09.1","D09.P7"],String.raw`\mathrm{recall}=\frac{TP}{TP+FN}`,
  "Among all actual positives, count the fraction detected. Accuracy weights each class recall by its prevalence. Balanced accuracy gives the classes equal weight.")
card(["D20.3"],String.raw`\Delta_i=s_{{\rm train},i}-s_{{\rm valid},i}`,
  "For a higher-is-better score, compare training and held-out performance within fold i. Use the same folds for every C. In logistic regression, increasing C weakens regularization. Look for a widening gap as training performance rises.")
card(["D09.3","D16.P5","D20.P5"],String.raw`\Delta_{\rm loss}=L_{\rm valid}-L_{\rm train}`,
  "Compare the same loss at the same training step. For an accuracy gap, reverse the subtraction. Check several splits before assigning a cause.")
card(["D09.P1","D12.P1"],String.raw`R(+)=C_{FP}(1-p),\quad R(-)=C_{FN}p`,
  "For calibrated positive probability p and zero cost for correct decisions, compare the two expected costs. At equality state your tie rule.")
card(["D09.P2"],String.raw`\mathrm{precision}=\frac{TP}{TP+FP},\quad\mathrm{FPR}=\frac{FP}{FP+TN}`,
  "Precision conditions on a positive prediction. The false-positive rate conditions on an actual negative. Their denominators change differently with prevalence.")
card(["D09.P4"],String.raw`AP=\sum_k(R_k-R_{k-1})P_k`,
  "Read thresholds from highest score down. Each increase in recall R receives the precision P at that threshold. Group tied scores together.")
card(["D09.P5","D20.P3"],String.raw`\mathrm{AUC}=\frac{W+T/2}{n_+n_-}`,
  "Compare positive and negative examples in pairs. W counts strict wins and T ties. Ranking can stay unchanged even when probabilities become less accurate.")
card(["D09.P6","D23.P4"],String.raw`t_{\rm available}\le t_{\rm cutoff}`,
  "Record when a measurement or label became available. A past event can still have an unavailable outcome at the forecast origin.")
card(["D09.P8"],String.raw`\text{gap}_b=|\bar p_b-\bar y_b|`,
  "Within bin b, compare the mean forecast with the fraction of actual positives. Use the bin size when averaging gaps over examples.")
card(["D09.P9"],String.raw`\sum_{k=1}^K\mathbf1[i\in V_k]=1`,
  "For ordinary K-fold validation, each row i must appear in exactly one validation set V. Count occurrences per ID as well as total slots.")
card(["D10.1","D10.P7"],String.raw`h=\max(0,z),\quad\frac{dL}{dz}=\mathbf1[z>0]\frac{dL}{dh}`,
  "Trace the preactivation z first. A positive input opens the ReLU gate. For a residual block, add the derivative along the identity path separately.")
card(["D10.2","D16.P4"],String.raw`L=\log\sum_j e^{z_j}-z_y,\quad\partial_{z_i}L=p_i-\mathbf1[i=y]`,
  "The index y names the true class. This is negative log probability, so its gradient has the opposite sign to log probability. The components sum to zero.")
card(["D10.3","D10.P5"],String.raw`\frac{dx_T}{dx_0}=\prod_{t=1}^T\frac{dx_t}{dx_{t-1}}`,
  "Each factor is a local slope on one path. A repeated magnitude below one shrinks the signal exponentially. Track sign separately.")
card(["D10.P4"],String.raw`p=\frac{1}{1+e^{-z}},\quad p'=p(1-p)`,
  "The logit z is log odds. The derivative is largest when p is halfway between zero and one.")
card(["D10.P6"],String.raw`p_i=\frac{\exp z_i}{\sum_j\exp z_j}`,
  "Choose the competing entries j first. Each group on the normalization axis must sum to one.")
card(["D11.1"],String.raw`g_{\rm stored}\leftarrow g_{\rm stored}+\nabla_\theta L_{\rm batch}`,
  "Trace two backward calls. What was already stored before each one? Track the model’s training mode and gradient recording separately. For one class per example, match B rows of C logits with B class indices in the range 0 through C − 1.")
card(["D11.P2","D11.P5"],String.raw`m_{\rm new}=(1-a)m_{\rm old}+a m_{\rm batch}`,
  "The mixing weight a controls how much the new batch changes the running mean. Evaluation normally uses stored statistics. Disabling gradients alone does not freeze them.")
card(["D11.P3"],String.raw`g_{\rm buffer}\leftarrow g_{\rm buffer}+g_{\rm batch}`,
  "A backward call adds to the current buffer. Mark every reset and keep the buffer separate from the parameter it will update.")
card(["D12.1"],String.raw`\hat p_c=n_c/n`,
  "Divide the training count for class c by the training size. A majority baseline uses the largest training count and predicts without looking at validation labels.")
card(["D12.4"],String.raw`\Delta R=R_{\rm trial}-R_{\rm base},\quad R=\frac{TP}{TP+FN}`,
  "Treat the minority class as positive. TP counts detected minority examples and FN counts missed ones. Compare recall on identical folds, change one factor per trial and record runtime and overall score alongside it.")
card(["D12.P4","D23.4"],String.raw`e_g=\frac{\#\text{errors in group }g}{n_g}`,
  "Report the group size alongside each error rate. A global improvement can hide a worse outcome in one group. Compare matched rows across runs.")
card(["D12.P3"],String.raw`x\mapsto(\tilde x,\mathbf1[x\text{ missing}])`,
  "A fill value can also be a real observation. A separate indicator preserves that distinction. Freeze the meaning and order of every feature column.")
card(["D12.P6"],String.raw`N_{\rm joined}=\sum_k n_L(k)n_R(k)`,
  "An inner join pairs every matching left row with every matching right row for key k. Check whether each key was meant to be unique.")
card(["D26.P3"],String.raw`v^\top X^\top Xv=\|Xv\|_2^2`,
  "A nonzero vector mapped to zero is a null direction. Moving along it leaves predictions unchanged. Full column rank rules out those directions.")
card(["D15.P9"],String.raw`Q_{\rm loop}=r+\gamma p V(S)`,
  "The immediate reward r is paid once. Only the probability p of returning to S multiplies its future value when the other branch terminates. Compare with stopping before accepting a fixed point.")
card(["D14.P10","D14.1"],String.raw`J=\sum_i\|x_i-\mu_{z_i}\|^2`,
  "The assignment z chooses a center for each point. With assignments fixed, recompute each nonempty center as the mean of its points. Recheck assignments afterward.")
card(["D20.P8"],String.raw`P(|\bar X-p|\ge\epsilon)\le\frac{p(1-p)}{n\epsilon^2}`,
  "For n independent Bernoulli observations, the sample mean has variance p(1−p)/n. Chebyshev divides it by the squared tolerance. A probability bound above one is uninformative.")
card(["D26.6"],String.raw`D_{\rm select}\cap D_{\rm evaluate}=\varnothing`,
  "The winning configuration was chosen using the selection scores. Estimate its performance on untouched examples or in an outer validation loop.")
card(["D13.6"],String.raw`t_{\rm available}\le t_{\rm predict}`,
  "Check when each ingredient of a feature became available. The outcome may arrive later because it is used only for training labels.")
card(["D13.7"],String.raw`m=\operatorname{median}\{x_i:i\in T,\ x_i\ \text{observed}\}`,
  "T contains only training rows. Convert valid readings to the same unit before computing the middle value. Flag missing readings before filling them.")
card(["D13.8"],String.raw`d=s/k,\quad z=\ln(1+x),\quad \theta=2\pi h/24`,
  "Divide stops s by positive kilometres k. Transform a nonnegative count x with the natural log. The angle for hour h gives the pair cosine and sine.")
card(["D13.9"],String.raw`\hat y=b+w_1r+w_2p+w_3rp`,
  "The product of the rain and peak flags is one when both are on. Compare held-out mean absolute errors before and after adding this input.")
card(["D13.10"],String.raw`E=(1-p)E_{\rm old}+pE_{\rm new}`,
  "Use the expected share p of new-site deliveries. Compute both models under the same mix before subtracting errors.")
card(["D13.P7"],String.raw`x_j=\mathbf{1}\{c=j\}`,
  "Each frozen column j lights up when the mapped category c matches it. Apply the rare and missing rules before encoding.")
card(["D13.P8"],String.raw`H(t)=\{i:t_{\rm reported,i}<t\}`,
  "Restrict the history to outcomes already reported at prediction time t. Count those rows before dividing their total duration.")
card(["D13.P9"],String.raw`\bar x=\frac{1}{n}\sum_i x_i,\quad x_{\rm capped}=\min(x,c)`,
  "A large value changes the mean even if the middle observation stays fixed. Cap at c only after checking the units and testing the effect.")
card(["D14.P9"],String.raw`N_k=\sum_i r_{ik},\quad \pi_k=\frac{N_k}{n},\quad \mu_k=\frac{\sum_i r_{ik}x_i}{N_k}`,
  "Each point i contributes its responsibility r for component k as a fractional count. Divide by the total number of points n for the mixture weight. Divide the weighted sum of locations by the component count for the center, provided that count is positive.")
card(["D14.2","D14.P3"],String.raw`r_{ik}=\frac{\pi_k p(x_i\mid k)}{\sum_j\pi_j p(x_i\mid j)}`,
  "The prior π weights the density of each component. Responsibility r is the fractional membership of point i in component k. Each row sums to one. Sum down a column to get a component’s effective count.")
card(["D14.3"],String.raw`s=\frac{b-a}{\max(a,b)}`,
  "For a nonsingleton cluster, a is mean distance to other members. b is the smallest mean distance to a different cluster. State how noise and degenerate distances are handled.")
card(["D14.4","D14.P5"],String.raw`z=(x-\mu)^\top v,\quad \hat x=\mu+zv`,
  "Subtract the training mean before projecting on unit direction v. The scalar z is a coordinate. Add the mean back when reconstructing the point.")
card(["D14.5"],String.raw`\mu_k'=\frac{\sum_i r_{ik}x_i}{\sum_i r_{ik}},\quad\pi_k'=\frac1n\sum_i r_{ik}`,
  "First compute responsibilities with the old parameters. Then update means and priors from those same weights. A zero effective count needs special handling.")
card(["D14.P1","D14.P6"],String.raw`N_\epsilon(x)=\{z:d(x,z)\le\epsilon\}`,
  "The closed neighborhood includes the center itself and points exactly on the boundary. Compare its count with the minimum required for a core point.")
card(["D14.P2","D14.P7"],String.raw`\lambda_i=\frac{s_i^2}{n-1}`,
  "For centered data with n rows, square the singular value s to obtain a sample covariance eigenvalue after division by n−1. Use a fraction of the total variance to compare components.")
card(["D14.P4"],String.raw`(s x-s y)^2=s^2(x-y)^2`,
  "Rescaling one feature changes its contribution to squared distance quadratically. Compare per-feature contributions before adding.")
card(["D14.P8","D27.P1"],String.raw`\bar x=\frac{\sum_g n_g\bar x_g}{\sum_g n_g}`,
  "Recover each group total by multiplying the mean by the count. Sum totals and divide by the combined count.")
card(["D15.P1"],String.raw`V^\pi(s)=E_\pi[r+\gamma V^\pi(s')\mid s]`,
  "First follow policy π exactly, even where another action looks better. A terminal move has no future reward. Once the values are known, try one different action and use the original policy’s values for everything after it.")
card(["D15.1","D15.3","D15.P5"],String.raw`(TV)(s)=\max_a E[r+\gamma V(s')\mid s,a]`,
  "Average successor returns within each action, then choose the largest action value. A synchronous update reads the old values everywhere. An entry reward is counted once.")
card(["D15.2","D15.4","D15.P2","D15.P8"],String.raw`Q'\!=Q+\alpha(y-Q),\qquad y=r+\gamma\max_b Q(s',b)`,
  "Alpha controls how far the estimate moves toward target y. Q-learning uses the best next action. SARSA uses the sampled one. At a true terminal state use only r.")
card(["D15.5","D15.P3"],String.raw`\|TV-TW\|_\infty\le\gamma\|V-W\|_\infty`,
  "The infinity norm is the largest absolute state difference. For a discount below one, future changes shrink geometrically. Distinguish a single sweep from the sum of remaining changes.")
card(["D15.P4"],String.raw`G=\sum_{t=0}^\infty\gamma^t r=\frac{r}{1-\gamma}`,
  "This geometric series assumes the same reward continues forever and the discount lies between zero inclusive and one exclusive.")
card(["D15.P6"],String.raw`P(a_{\rm best})=1-\epsilon+\epsilon/K`,
  "With K actions and a unique best one, uniform exploration can also pick the greedy choice. Check the probabilities sum to one.")
card(["D15.P7"],String.raw`P(s',r\mid s,a)`,
  "A state should retain enough history to predict the next state and reward from an action. Look for two histories with identical observations but different consequences.")
card(["D16.2"],String.raw`Z=XW+b,\quad \nabla_W L=X^\top\nabla_Z L`,
  "For rows of inputs, transpose the input batch to pair each input feature with each output derivative. The weight gradient must match W. Sum bias contributions across rows.")
card(["D16.3"],String.raw`P_{ic}=\frac{e^{Z_{ic}-m_i}}{\sum_j e^{Z_{ij}-m_i}},\quad m_i=\max_j Z_{ij}`,
  "Rows index examples and columns index classes. Keep one maximum per row. After normalization each row sums to one, even with large logits.")
card(["D16.5"],String.raw`L=-\frac1B\sum_i\log p_{i,y_i}`,
  "Select the probability of the true class for each of B examples. Compare mean losses at matched epochs and use a separate validation curve for each width.")
card(["D16.P1"],String.raw`\theta_1=\theta_2,\ g_1=g_2\ \Longrightarrow\ \theta'_1=\theta'_2`,
  "Equal parameters stay equal under identical deterministic updates. Check both incoming and outgoing connections before claiming a symmetry.")
card(["D16.P6","D19.P4"],String.raw`x_{\rm saved}\overset{?}{=}x_{\rm before}`,
  "A second name can refer to the same storage. Compare a true copy with the live object after a small in-place change.")
card(["D16.P7"],String.raw`P_{i,y_i}`,
  "Pair row i with the label from that same row. One label per row should yield a vector with one entry per example.")
card(["D17.P2"],String.raw`P_{\rm filters}=\sum_j k_{h,j}k_{w,j}c_j`,
  "Count the height, width and number of input channels connected to each output filter j. A depthwise filter sees one channel. A pointwise filter sees all channels at one position. Add the counts of the two stages and check whether biases are present.")
card(["D17.P6"],String.raw`P_{\rm local}=H_{\rm out}W_{\rm out}P_{\rm shared}`,
  "First count the weights and biases needed to produce all channels at one output location. A convolution reuses those parameters at every location. A locally connected layer needs a fresh set for each location.")
card(["D17.1"],String.raw`P=C_{\rm out}(k_h k_w C_{\rm in}+b)`,
  "For an ordinary ungrouped convolution, b is one with bias and zero without. Shared filters are counted once. For depthwise filtering, count only the connected inputs per filter.")
card(["D17.2","D17.3"],String.raw`n_{\rm out}=\left\lfloor\frac{n+2p-k}{s}\right\rfloor+1`,
  "Track height and width separately. Here n is input size, p padding per side, k window size and s stride. This assumes unit dilation and floor rounding. Pool each channel separately.")
card(["D17.4","D17.P5"],String.raw`y(Tx)\overset{?}{=}y(x)`,
  "Ask whether the transformed example still deserves its label. A change in appearance can preserve shape and still change meaning. Keep validation images clean.")
card(["D17.5"],String.raw`[B,C,H,W]\longrightarrow[B,C H W]\longrightarrow[B,K]`,
  "B counts images, C channels and K classes. Keep the image axis when flattening. Check the final score width and whether the loss expects raw logits.")
card(["D17.P1"],String.raw`r'=r+(k-1)j,\quad j'=js`,
  "The receptive field r is measured in original pixels. Adjacent positions are j pixels apart. Use the old jump before multiplying by stride s.")
card(["D17.P4"],String.raw`Y_{ij}=\sum_{u,v} K_{uv} X_{i+u,j+v}`,
  "Slide the filter over one patch at a time. For cross-correlation keep its orientation, multiply corresponding entries and sum.")
card(["D18.1"],String.raw`\mathrm{idf}(t)=1+\ln\frac{N+1}{df(t)+1}`,
  "N counts documents and df counts documents containing the term. Repeated occurrences within one document change term frequency. Multiply the two weights before comparing vectors.")
card(["D18.2","D18.4","D24.1","D24.4"],String.raw`A=\operatorname{softmax}_{\rm keys}\!\left(\frac{QK^\top}{\sqrt{d_k}}+M\right),\quad O=AV`,
  "Each query row compares with every key. Divide by the square root of key width. M adds zero on allowed entries and negative infinity on blocked ones. Each valid row sums to one.")
card(["D18.5"],String.raw`E\in\mathbb R^{V\times d}`,
  "A vocabulary of V types has one row per type. Looking up a token returns d coordinates. Similarity depends on how the vectors were learned.")
card(["D18.P1"],String.raw`\cos(u,v)=\frac{u^\top v}{\|u\|_2\|v\|_2}`,
  "Normalize both nonzero vectors to compare direction. A raw dot product also rewards length.")
card(["D18.P2","D18.P5"],String.raw`f(x)=f(x')\ \Longrightarrow\ g(f(x))=g(f(x'))`,
  "If a representation erases a difference, a deterministic downstream classifier cannot recover it. Count the minority labels among examples sharing each representation.")
card(["D18.P6"],String.raw`N_{\rm pairs}=\sum_s\max(0,L_s-1)`,
  "A sentence of length L has one fewer adjacent pair than tokens when nonempty. Count within each sentence to avoid artificial boundary pairs.")
card(["D18.P7"],String.raw`\bar e=\frac{\sum_i m_i e_i}{\sum_i m_i}`,
  "Use a mask m equal to one on real tokens and zero on padding. Check for an empty sequence before dividing.")
card(["D19.3","D19.5"],String.raw`h^*=\arg\max_h s_{\rm valid}(h)`,
  "For a higher-is-better metric, select on validation results. Freeze that choice before reporting a separate holdout score. Keep the fitted preprocessing with the model.")
card(["D19.4"],String.raw`\Delta s=s_{\rm perturbed}-s_{\rm original}`,
  "Use the same fitted model, validation examples and metric for both scores. Change only a copy of the inputs. With a higher-is-better metric, a negative change measures how much performance fell. Record the random seed to reproduce the comparison.")
card(["D19.P5"],String.raw`\Delta_{\rm acc}=\frac{n_{\rm recovered}-n_{\rm broken}}{N}`,
  "Compare the same N examples before and after corruption. A recovery changes wrong to right. A break changes right to wrong. Accuracy alone hides both counts.")
card(["D19.P3"],String.raw`P(\hat Y=Y)=\sum_c p_c q_c`,
  "For independent draws multiply the true class fraction p by the guess probability q for each class. Add the mutually exclusive match events.")
card(["D19.P6"],String.raw`\text{throughput}=\frac{\text{items}}{\text{elapsed time}}`,
  "Distinguish a per-batch transfer from a per-example cost. Include the number of batches and use the same time units throughout.")
card(["D20.1","D20.P1","D26.4"],String.raw`P\!\left(\max_{h\in H}|\hat R_h-R_h|>\epsilon\right)\le 2|H|e^{-2n\epsilon^2}`,
  "For a fixed finite class and independent identically distributed examples with losses in [0,1], compare this two-sided bound with failure budget δ. Solve for the requested quantity and round a sample size up.")
card(["D20.2","D20.P4"],String.raw`\text{binary labelings of }n\text{ points}=2^n`,
  "To prove shattering, exhibit one point set on which every labeling is realizable. For an upper bound, rule out every larger configuration.")
card(["D20.5"],String.raw`\mathrm{Brier}=\frac1n\sum_i(p_i-y_i)^2`,
  "For binary outcomes, compare the predicted probability with the observed zero or one. A confident error contributes more than a cautious one.")
card(["D20.P2"],String.raw`E[(Y-\hat f)^2]=\mathrm{bias}^2+\mathrm{variance}+\mathrm{noise}`,
  "At a fixed input and with independent test noise, separate systematic error from training-set variation and irreducible response variance.")
card(["D20.P6"],String.raw`\sum_i\delta_i\le\delta`,
  "Each event receives a failure allowance. Their sum must fit inside the total budget. The union bound does not require independence.")
card(["D20.P7"],String.raw`R_{\rm target}=\sum_g p_{\rm target}(g)R_g`,
  "Combine group risks using deployment proportions. This assumes each group’s measured risk transfers to that population.")
card(["D21.3"],String.raw`\alpha_t(j)\propto P(o_t\mid j)\sum_i\alpha_{t-1}(i)T_{ij}`,
  "Predict into destination j by summing over previous states i. Multiply by the likelihood of today’s observation and normalize across destinations.")
card(["D21.4"],String.raw`f(x)=\sum_z\prod_k f_k(x,z)`,
  "Fix observed variables first. Multiply the factors that depend on the variable z before summing it out. Check the remaining axes and normalize the final query.")
card(["D21.5"],String.raw`E[N_{\rm kept}]=N\,P(e)`,
  "N counts independent proposals. A rare evidence event e leaves few accepted samples. Report the retained count with the estimate.")
card(["D21.P1"],String.raw`\delta_t(j)=P(o_t\mid j)\max_i\delta_{t-1}(i)T_{ij}`,
  "Viterbi keeps the strongest path into each destination. Save the maximizing predecessor at each step and trace back from the best final state.")
card(["D21.P2","D21.P5"],String.raw`\text{entries}=\prod_{v\in S}|D_v|`,
  "S is the union of variables in the joined factors. Each distinct variable contributes its domain size once. Count the product before eliminating a variable.")
card(["D21.P3"],String.raw`\mathrm{MB}(X)=\mathrm{Pa}(X)\cup\mathrm{Ch}(X)\cup\mathrm{CoPa}(X)`,
  "List the parents, children and other parents of those children. Remove duplicates and the node X itself.")
card(["D21.P6"],String.raw`\log P(o_{1:T})=\sum_t\log c_t`,
  "Here c is the sum before normalizing each forward update. If a library stores reciprocal scales, reverse the sign. Independent repetitions add log likelihoods.")
card(["D21.P7"],String.raw`N_{\rm free}=(K-1)\prod_j d_j`,
  "Each parent configuration needs a probability row over K outcomes. Its last entry is determined by the row sum. The d values count possible parent states.")
card(["D21.P8"],String.raw`p' = pT,\qquad \sum_j T_{ij}=1`,
  "For row probabilities, row i describes destinations from source i. With a column distribution use the transpose. Verify total probability after the step.")
card(["D22.1"],String.raw`h=|r-r_g|+|c-c_g|`,
  "On a unit-cost four-neighbor grid each move changes one coordinate by one. Check the lower bound again if diagonal movement or cheaper edges are allowed.")
card(["D22.2","D22.P9"],String.raw`E[U]=\sum_s P(s)U(s)`,
  "Average outcomes at chance nodes and maximize at decision nodes. Decide whether a choice comes before or after the observation.")
card(["D22.3","D22.P8"],String.raw`f_w(n)=g(n)+w\,h(n)`,
  "g is cost paid and h estimates remaining cost. A weight of zero gives uniform-cost ordering. Compare path cost and expansions separately.")
card(["D22.5","D22.P4"],String.raw`\text{lower bound}\le C^*\le\text{feasible plan cost}`,
  "A valid plan gives an upper bound. Justify a lower bound independently and check each action’s prerequisites, especially facts consumed earlier.")
card(["D22.P2"],String.raw`g_{\rm new}(v)=g(u)+c(u,v)`,
  "Compare the proposed path cost with the best recorded cost for v. An inconsistent heuristic can make a cheaper path arrive after expansion.")
card(["D22.P3"],String.raw`B_{\rm next}=\min\{f(n): f(n)>B\}`,
  "Among nodes cut off at the current contour B, keep the smallest exceeded score. An empty set means there is no higher contour to try.")
card(["D22.P5"],String.raw`\text{kept}=\min(k,\text{candidates})`,
  "Rank all candidates at the relevant depth. A beam of width k discards the rest even if a discarded path might later look better.")
card(["D22.P6"],String.raw`s=\bar x+\frac1{\sqrt N}`,
  "In this simplified rule, the empirical mean rewards success and the bonus favors fewer visits. Check the rule for unvisited children before dividing.")
card(["D22.P7"],String.raw`P(\text{at least one success})=1-(1-p)^k`,
  "For k independent restarts with the same success probability p, multiply the failure probabilities first. Check the cases k equal to one and p equal to zero.")
card(["D27.1"],String.raw`(m\times k)(k\times n)\longrightarrow m\times n`,
  "After the closed-book round, check each product. Name the axes, identify the shared dimension k and verify the output shape. For a probability distribution, label the axis that sums to one. For an update, compare the shapes on both sides.")
card(["D23.1"],String.raw`G_{\rm train}\cap G_{\rm val}=\varnothing`,
  "If you need to predict for new sites or people, let G be the set of group IDs in each split. The empty intersection means no group appears in both. For future observations, check time order separately. Match the baseline and model on the same split and metric.")
card(["D25.3"],String.raw`\text{input}\longrightarrow\text{operation}\longrightarrow\text{output}`,
  "Write the shape and meaning at each arrow. Try a tiny input with a predictable result and specify a failure that the check would detect.")
card(["D23.2"],String.raw`N_{\rm rows}=N_{\rm IDs}=N_{\rm predictions}`,
  "Start from the full list of IDs, including rows with incomplete features. Check distinct IDs and valid predictions separately. Counts alone cannot verify order.")
card(["D23.P1"],String.raw`E=\frac{\sum_i|\hat y_i-y_i|}{\sum_i y_i}`,
  "For nonnegative demand with positive total, add the absolute errors before dividing. A zero-demand row can contribute error without a per-row division by zero.")
card(["D23.P3"],String.raw`k=tS+s`,
  "With zero-based indices and time as the outer loop, each time slot t contains S stations. The station index s changes fastest. Test the transition between two slots.")
card(["D23.P5"],String.raw`\left|\sum_i e_i\right|\le\sum_i|e_i|`,
  "Opposite signed errors can cancel. Compare the signed average with an absolute error and break both down by group.")
card(["D23.P6"],String.raw`r_i=\frac{\hat y_i}{y_i}`,
  "Compare ratios on rows with nonzero actuals. A nearly constant multiplier suggests a scale mismatch. Check the units before changing the model.")
card(["D24.2"],String.raw`\hat r_{ui}=p_u^\top q_i`,
  "Multiply matching coordinates of user vector p and item vector q, then sum. Include biases only if specified. Evaluate error on observed entries.")
card(["D24.3","D24.P2"],String.raw`P(\hat Y=1\mid G=g),\qquad P(\hat Y=1\mid Y=1,G=g)`,
  "The first rate uses everyone in a group. The second restricts the denominator to actual positives. Compare the same rate across groups.")
card(["D24.5"],String.raw`P_{\rm train}=\sum_{\theta\ {\rm unfrozen}}\mathrm{size}(\theta)`,
  "Count only parameters updated during training. Frozen layers still perform computation. Compare the number of adjustable weights with the amount of labeled data.")
card(["D24.P1"],String.raw`F(PX)=P F(X)`,
  "P reorders rows. Check how the queries, keys and values move together. Positional features or an unchanged causal mask can break this property.")
card(["D24.P3"],String.raw`j\le i`,
  "In self-attention the key index j cannot exceed the query index i under a causal mask. Remove future positions before normalizing the weights.")
card(["D24.P4"],String.raw`\operatorname{Var}(\bar e)=\sigma^2/m`,
  "For m independent errors with the same variance, averaging reduces variance. A common bias survives and correlated errors weaken the reduction.")
card(["D24.P5"],String.raw`\text{total}=n\bar x`,
  "Multiply each released mean by its own group size before comparing overlapping totals. Check whether a small change in membership exposes an individual value.")
card(["D24.P6"],String.raw`\operatorname{rank}(AB)\le\min(\operatorname{rank}A,\operatorname{rank}B)`,
  "A linear bottleneck limits the dimension of the reconstruction. Compare this upper bound with the number of independent directions in the data.")
card(["D24.P7"],String.raw`N_{\rm scores}=B H L_q L_k`,
  "Count one score per query-key pair in each head and batch element. Multiply entries by bytes per entry for storage. Doubling both lengths quadruples the count.")
card(["D24.P8"],String.raw`x_{\rm hidden}\longrightarrow\text{correlated feature}\longrightarrow\hat y`,
  "Trace every path to the prediction. Hiding one token may leave an exact copy or a derived feature visible. Test whether the shortcut survives a changed context.")
card(["D24.P9"],String.raw`\hat r_{ui}=\mu+b_i`,
  "For a new user without a learned vector, a global mean plus an item bias is one fallback. Estimate both from available training observations only.")
card(["D25.1","D25.P3"],String.raw`r_s=\frac{\text{misses on skill }s}{\text{opportunities for }s}`,
  "Compare missed marks with exposure. A frequently attempted skill can produce many errors despite a low error rate. Count each unresolved loss once.")
card(["D25.2"],String.raw`x\longrightarrow x',\qquad f(x)\longrightarrow f(x')`,
  "Change the numbers x while keeping the underlying rule f and its assumptions intact. After the unaided attempt, check the reasoning at the step that caused the original error. Recompute the answer for the new inputs before comparing.")
card(["D25.P4"],String.raw`f_A(x)\ne f_B(x)`,
  "Choose a fresh input where the competing methods predict different results. Predict before checking and explain which assumption makes the outcomes diverge.")
card(["D25.P2"],String.raw`E[M]=\sum_i p_i m_i`,
  "Each repair has a success probability p and recoverable marks m. Enumerate feasible sets under the time limit when tasks cannot be split.")
card(["D26.1"],String.raw`(X^\top X+\lambda I)w=X^\top y`,
  "For half squared loss plus half the squared weight norm times λ, I has one row and column per parameter. Test uniqueness by evaluating the quadratic form on a nonzero direction.")
card(["D26.5"],String.raw`L=\frac1B\sum_i L_i,\quad\nabla L=\frac1B\sum_i\nabla L_i`,
  "Track where the batch average enters backpropagation. Dividing once in the loss and again in a layer makes gradients too small.")
card(["D26.P1"],String.raw`2M\le\sum_{j=1}^3 e_j`,
  "For a three-voter binary majority to be wrong, at least two votes must be wrong. Compare total model errors with twice the number M of majority failures.")
card(["D26.P2"],String.raw`|A\cup B|\le |A|+|B|`,
  "At each step count only newly covered elements. Compare the remaining uncovered portion of an optimal pair with the best single gain.")
card(["D26.P5"],String.raw`a<b,\ c<0\quad\Longrightarrow\quad ac>bc`,
  "Multiplying by a negative reverses order. Check the sign before dividing and handle a possible zero divisor separately.")
card(["D26.P6"],String.raw`f(x)=f(y)\Longrightarrow g(f(x))=g(f(y))`,
  "Find two different inputs with the same pooled representation. A deterministic decoder sees exactly the same input for both.")
card(["D27.P3"],String.raw`\sum_{i\ne j}a_{ij}=2\sum_{i<j}a_{ij}\quad(a_{ij}=a_{ji})`,
  "Each unordered pair occurs twice in the ordered sum. Check the diagonal separately before including all indices.")
