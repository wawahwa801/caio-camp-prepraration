import {useState} from 'react'
import {Check} from '../stage/Tools'

type Worked=[title:string,setup:string,steps:string,trap:string,ask:string,answer:string]
const worked:Record<string,Worked>={
 'D08-1':[
  'When two visits to the same room are different',
  'Draw three rooms in a line, A, B and C. Start in A. A key in B opens C. The goal is any state in C. A state needs two fields, room and key possession. Generate moves to adjacent rooms on demand, omitting the locked move. Picking up the key is a separate action.',
  'The root (A, no) has child (B, no). Its children are (A, no) and (B, yes). The first repeats a state, the second unlocks (C, yes). A graph stores each state once. A search tree can contain many paths to it. With two choices per step the full tree through depth three has 1 + 2 + 4 + 8 = 15 nodes. Each extra independent key doubles the upper bound on states.',
  'A visited set keyed only by room rejects the pickup. If the door follows a clock, include its phase too. Iterative deepening reruns depth-first search at limits 0, 1, 2 and 3 with fresh path checks. A greedy queue instead chooses the smallest estimated remaining cost and can ignore an expensive prefix.',
  'Add a second key and a door alternating open and shut. Bound distinct states. How many complete binary tree nodes through depth four? A direct goal costs 12 and a two-step route costs 1 + 1. What happens with greedy search using exact remaining costs and stopping on pop?',
  'At most 3 × 4 × 2 = 24 states. The tree has 31 nodes. Greedy pops the direct goal with estimate zero before the intermediate node with estimate one. The accumulated costs would reverse that choice under A*.'
 ],
 'D07-1':[
  'Starting with facts or with a question',
  'Let P mean powered, L mean lit and V mean visible. Start with P and rules P implies L, L implies V. Ask whether V follows. Each rule can add a conclusion when all its premises are known.',
  'Forward chaining starts the agenda with P, adds L, then adds V. Backward chaining starts with V, requests L and then P. Finding P in the facts closes both pending goals. Store visited goals to avoid looping on a cycle.',
  'Observing V alone does not prove L. Some other cause might also make an object visible.',
  'Replace the second rule with “L and clear imply V”. With only P as a fact, where does each method stop?',
  'Forward inference saturates at P and L. Backward inference can discharge L but lacks clear. V remains unproved, which differs from proving its negation.'
 ],
 'D09-1':[
  'Three ways to describe the same errors',
  'For each case subtract the prediction from the observed target to get a residual. Mean absolute error (MAE) averages magnitudes. Mean squared error (MSE) averages squares. The coefficient of determination (R²) subtracts the ratio of model squared error to constant-mean squared error from one.',
  'Observe 1 and 3, predict 1 and 5. Residuals are 0 and −2. MAE = 2/2 = 1, MSE = 4/2 = 2. Predicting the observed mean 2 gives total squared error 2, so R² = 1 − 4/2 = −1. Negative values flag a worse fit than this reference.',
  'Averaging signed residuals can hide large errors. A constant target gives a zero reference denominator, so the raw R² formula is undefined even if software supplies a finite default.',
  'Change the predictions to 2 and 2. Which quantity becomes zero? What if both targets are also 2?',
  'MAE and MSE are both 1. R² and mean signed error are zero. With constant, perfectly predicted targets both losses vanish and the raw ratio becomes 0/0.'
 ],
 'D03-2':[
  'Why a kernel can stand in for coordinates',
  'Let x and z be real inputs. A feature map φ sends x to the two coordinates (1, x²). A kernel K returns the dot product of two mapped points. For a list of inputs xᵢ, put those products into a matrix G with entry Gᵢⱼ = K(xᵢ,xⱼ).',
  'Multiplying coordinates gives K(x,z) = 1 + x²z². For inputs 1 and 2, G has rows (2,5) and (5,17). For any real weights cᵢ, expanding the squared length of the weighted sum gives cᵀGc = ‖Σᵢ cᵢφ(xᵢ)‖² ≥ 0. This proves positive semidefiniteness for every sample. Weights (2,−1) give (1,−2) and squared length 5.',
  'Symmetry alone cannot certify a kernel. A symmetric matrix can have a negative quadratic form.',
  'Replace the plus in K by a minus. Can a single input rule out this candidate?',
  'At x = 2 the diagonal entry becomes 1 − 16 = −15, impossible for a squared length. One coefficient equal to 1 witnesses the failure.'
 ],
 'D14-2':[
  'From counts to soft counts in EM',
  'For a coin with heads probability p, independent heads, heads, tails have likelihood p²(1−p). Differentiating its log gives 2/p − 1/(1−p), zero at p = 2/3. Both endpoints give zero likelihood and the log is strictly concave inside. A hidden group replaces exact counts with expected counts.',
  'Take two Gaussian groups with fixed common positive variance. Let xᵢ be observation i and rᵢ its current probability of belonging to group A. Multiply each group density by its prior weight and divide A’s product by their sum. This expectation step turns products .06 and .02 into .75. Holding these probabilities fixed, the mean m minimizes Σᵢ rᵢ(xᵢ−m)². Set its derivative 2Σᵢ rᵢ(m−xᵢ) to zero. The maximizing update is m = Σᵢ rᵢxᵢ / Σᵢ rᵢ. The main example holds both mixture weights fixed. In this extension we also learn the weights. The same coin argument gives a new group weight equal to its average responsibility.',
  'For observations 2 and 6 with responsibilities .75 and .25, the mean is (1.5 + 1.5)/1 = 3 and the weight is .5. Dividing the numerator by two loses the distinction between sample size and group mass.',
  'Change the second responsibility to .75. Recompute both parameters. What if both responsibilities vanish?',
  'The mass is 1.5, the weighted sum is 6, so the mean is 4 and the weight is .75. Zero mass leaves the mean unidentified. Flag the empty component and restart or reinitialize it explicitly.'
 ],
 'D10-2':[
  'Follow one error backward',
  'Use one input x, incoming weight w, hidden activation h = max(0, wx), output weight v, prediction z = vh and target y. The loss L = (z−y)²/2 measures half the squared error. At x = 2, w = 3, v = 2 and y = 9, h = 6, z = 12 and L = 4.5.',
  'Each derivative asks how much the next quantity changes for a tiny increase. The loss slope at z is z−y = 3. Multiplying by h gives the slope for v, 18. Multiplying the output slope by v gives the hidden slope, 6. The positive activation has slope one, so the slope for w is 6 × 1 × x = 12.',
  'Updating v before computing the hidden slope would mix two networks. Save all derivatives at the original weights before updating either one.',
  'Change w to −3 and keep the same target. Does a large loss guarantee a useful update?',
  'The hidden unit is off. The loss rises to 40.5 but the v derivative contains h = 0 and the w derivative contains the zero gate slope. Neither weight moves.'
 ],
 'D15-1':[
  'Where the discount enters a Bellman backup',
  'Let s be a state and a an action. Write r for the immediate reward, t for the next state, V(t) for its estimated future return and γ for the per-step discount. Splitting the first reward off a discounted sum leaves r + γV(t). Average this quantity over outcomes to value a.',
  'With γ = .5, an action equally likely to give (r,V) = (2,6) or (0,2) is worth (5 + 1)/2 = 3. A second action terminates with reward 4. An optimality backup takes the larger value, 4. A fixed policy picking each action equally instead gives (3 + 4)/2 = 3.5.',
  'Choosing the best action separately after seeing a random outcome uses information unavailable at decision time. Average the outcomes of each action before comparing actions.',
  'Raise the discount to .9. Which action wins and at what discount are they tied?',
  'The uncertain action has value 1 + 4γ = 4.6. The terminal action stays at 4. They tie at γ = .75.'
 ],
 'D21-1':[
  'Eliminate an unseen cause',
  'Let H be a hidden switch with on probability .2, E a sensor firing and T a test passing. Given H, the two readings are independent. Their probabilities are .9 and .8 when on, .1 and .3 when off. We observe E and want the probability of T.',
  'The two ways to observe E have masses .2 × .9 = .18 and .8 × .1 = .08. Summing eliminates H and gives .26. Weight each branch by its chance of T to get joint mass .18 × .8 + .08 × .3 = .168. Dividing by .26 gives approximately .6462.',
  'Using the original .2 as the weight after observing E ignores evidence. Multiplying sensor probabilities within each branch requires the stated conditional independence.',
  'Make the sensor equally likely to fire in both states, with probability .4. What prediction survives?',
  'The common factor .4 cancels. The prediction returns to .2 × .8 + .8 × .3 = .4. An uninformative reading leaves the prior mixture intact.'
 ],
 'D20-1':[
  'One guarantee for every candidate',
  'Let M count a fixed finite set of rules. For each rule compare its mean loss on n independent, identically distributed examples with its population mean. Assume each loss lies in [0,1]. Choose an error tolerance ε above zero and an allowed failure probability δ between zero and one.',
  'By the two-sided Hoeffding inequality one rule exceeds the tolerance with probability at most 2 exp(−2nε²). Adding these bounds over rules gives 2M exp(−2nε²), even when their errors are dependent. Set this at most δ. Taking natural logs and dividing by −2n reverses the inequality, giving ε² ≥ ln(2M/δ)/(2n). For M = 5, δ = .05 and n = 500 the smallest certified radius is √(ln(200)/1000) ≈ .0728.',
  'A rule chosen after comparing all five still has this guarantee. Quietly searching thousands of other rules and counting only the winner invalidates the argument.',
  'How many examples suffice for radius .05 with the same five rules? What changes if loss ranges from 0 to 2?',
  'Round ln(200)/.005 upward to 1060. For twice the range divide losses by two and target .025 on that scale. Round ln(200)/.00125 upward to 4239.'
 ]
}

const cases:Record<string,[string,string,string]>={
 'D14-4':['PCA before clustering','A sensor fleet sends 100 readings per device. A two-dimensional plot looks clean. Will the groups transfer to unseen devices?',
 'Hold out entire devices. Fit scaling, PCA and cluster centers on training devices. Project validation readings with those frozen transforms and assign to the nearest center. Compare mean squared distance in the same original standardized space after inverse projection against a no-PCA baseline. Also check stability across training seeds. A smaller projected error can simply mean that important directions were discarded.'],
 'D21-1':['Evidence and costly decisions','A detector has sensitivity .9 and false-alarm rate .1. One in twenty parts is faulty. A missed fault costs 8 units and stopping a good part costs 1. Production runs differ by week. Should a positive stop the line?',
 'Among 200 parts expect 9 true and 19 false alerts. The posterior is 9/28. Stopping costs 19/28 per alert versus 72/28 for continuing. Stop. Evaluate mean cost per part on later weeks with threshold fixed on earlier weeks. Recheck the prior after a supplier change.'],
 'D16-2':['Debug a stalled classifier','A network predicts the majority class on every visit. Training loss is flat and patients return repeatedly. Decide how to detect a failed repair.',
 'Hold out patients. Balanced accuracy gives a constant binary predictor .5 when both classes occur. Inspect class counts, overfit a tiny training batch, then compare one analytic gradient with a centered difference away from a ReLU kink. A nonzero gradient with unchanged weights suggests a missing optimizer step. Retest a single fix on validation patients.'],
 'D24-2':['The suspicious improvement','After adding a follow-up code recorded a week after intake, validation accuracy rises from 81% to 97%. The system decides at intake. Rare urgent cases are costly to miss.',
 'Freeze features at intake. The new code leaks the future even if the split is chronological. Hold out later arrivals and exclude returning people already used in training for a new-person target. Compare urgent-case recall at fixed review capacity and inspect missed cases by group. Lock the threshold before final evaluation.']
}
function Case({data:[title,ask,answer]}:{data:[string,string,string]}){
 const [metric,setMetric]=useState('')
 const [split,setSplit]=useState('')
 return <details className="stage-one"><summary>Extension · {title} · optional 8 min</summary>
 <p>{ask}</p><div className="transfer"><p>Defend both choices to unlock the comparison. Copy your reasoning into Notes before leaving.</p>
 <label>Metric and why it fits<textarea value={metric} onChange={e=>setMetric(e.target.value)}/></label>
 <label>Split and what it protects against<textarea value={split} onChange={e=>setSplit(e.target.value)}/></label>
 {metric.trim()&&split.trim()&&<details><summary>Compare decisions</summary><p>{answer}</p></details>}</div></details>
}
export function Extensions({anchor}:{anchor:string}){
 const lesson=worked[anchor]
 return <>
 {lesson&&<details className="stage-one" id={anchor+'-derive'}><summary>Extension · {lesson[0]} · optional 7 min</summary>
 <p>{lesson[1]}</p><p>{lesson[2]}</p><p>{lesson[3]}</p>
 {anchor==='D14-2'&&<details><summary>Why can an exact EM step improve the fit but miss the best solution?</summary>
  <p>The likelihood multiplies the mixture densities at the observations. Maximizing its log lets us add instead of multiply. For one observation let a and b be the two positive weighted densities. Its contribution is ln(a+b).</p>
  <p>Fix the old responsibility r between zero and one. Rewrite a+b as r(a/r) + (1−r)(b/(1−r)). The logarithm is concave, so the log of that weighted average is at least the weighted average of the logs. This is Jensen’s inequality.</p>
  <p>At the old parameters r = a/(a+b), so both quantities inside the average equal a+b. The lower bound is exact there. Keeping r fixed and improving the bound in the M-step therefore cannot lower the observed log likelihood. Sum this argument over all observations.</p>
  <p>Each step compares two consecutive fits. A different starting point may lead to a higher peak. If you also estimate variances, guard against a component shrinking around one observation by imposing a positive variance floor.</p>
 </details>}
 <Check ask={lesson[4]}><p>{lesson[5]}</p></Check></details>}
 {cases[anchor]&&<Case key={anchor} data={cases[anchor]}/>}
 </>
}
