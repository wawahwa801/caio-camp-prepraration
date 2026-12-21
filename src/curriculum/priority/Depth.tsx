import {useState} from 'react'
import {Check,Slider} from '../stage/Tools'

function Field(){
 const [drop,set]=useState(false)
 const n=drop?30718:32561, positives=drop?7650:7841
 return <details className="stage-one" id="D12-1-field">
 <summary>Extension · Field audit · who does cleaning remove?</summary>
 <p>Imagine reporting the fraction of records above the income threshold. A blank occupation is easy to drop. First predict whether doing so changes the answer. Use the training file only in Day 12 Full mode. The figures below also work offline without a download.</p>
 <p>In the prepared UCI Adult training split, 191 of 1,843 rows with missing occupation have target 1 (10.36%). Among recorded occupations the count is 7,650 of 30,718 (24.90%). These are unweighted historical sample proportions. They cannot tell us that an occupation caused an income difference.</p>
 <label><input type="checkbox" checked={drop} onChange={e=>set(e.target.checked)}/> Drop missing occupations</label>
 <p aria-live="polite">{positives} / {n} = {(100*positives/n).toFixed(2)}% positive · {32561-n} rows excluded</p>
 <p>Run this snippet in a scratch copy of the D12 editor. ID identifies a row. Leaving it in the comparison would make every profile look unique. Using target to group rows would leak the outcome.</p>
 <pre style={{whiteSpace:'pre-wrap',overflowWrap:'anywhere'}}>{`import pandas as pd
a = pd.read_csv("train.csv")
print(a.groupby(a.occupation.isna()).target.agg(["size","sum","mean"]))
x = a.drop(columns=["ID","target"])
print(x.duplicated().sum(), x.duplicated(keep=False).sum())
groups = x.groupby(list(x), dropna=False).ngroup()
from sklearn.model_selection import GroupShuffleSplit
split = GroupShuffleSplit(n_splits=1, test_size=.2, random_state=7)
tr, va = next(split.split(x, groups=groups))
assert set(groups.iloc[tr]).isdisjoint(groups.iloc[va])`}</pre>
 <p>There are 25 repeats beyond first occurrences and 49 rows involved. That means 24 repeated profiles. Two people can share a profile. For D12.1, compare the usual split with this stricter unseen-profile experiment. Fit preprocessing inside each training fold and compare macro F1 and recall for missing occupations on validation. Keep the official test file sealed.</p>
 <Check ask="A colleague removes all 49 rows before evaluating. What changes? How would you check for repeated people?">The target population now excludes common profiles. Keep the rows together and report the change in validation performance. A verified person or household key would permit a stronger split. This file has no such guarantee. Seek independent validation on the intended population before deployment.</Check>
 <p>Source · Becker and Kohavi, UCI Adult, DOI 10.24432/C5XW20, CC BY 4.0. Counts use the guide’s renamed columns, binary labels and normalized missing values.</p>
 </details>
}
function Sampling(){
 const [rate,set]=useState(1)
 return <details className="stage-one" id="D21-1-sampling">
 <summary>Extension · Monte Carlo inference · what if no samples survive?</summary>
 <p>To estimate P(rain | alarm), simulate from the joint model and keep only trials with the alarm on. Divide rainy survivors by all survivors. Before you run a simulation, estimate how many rows the denominator will contain.</p>
 <Slider name="Alarm probability (%)" min={1} max={20} value={rate} set={set}/>
 <button onClick={()=>set(1)}>Reset alarm probability</button>
 <p aria-live="polite">In 100 independent trials expect {rate} survivors. Chance of zero survivors = (1 − {rate}/100)¹⁰⁰ ≈ {(100*(1-rate/100)**100).toFixed(3)}%.</p>
 <p>With no survivors the ratio is undefined. Instead sample rain from its prior, fix the alarm on and weight each sample by the alarm probability given its weather. With two rainy draws weighted 0.04 each and eight dry draws weighted 0.005 each, the estimate is 0.08 / 0.12 = 2/3. A handful of heavy weights can still make this unstable.</p>
 <Check ask="Keep the same draws but double the dry alarm rate. Does the posterior rise?">The rainy mass stays 0.08 while dry mass grows to 0.08. The estimate falls to 1/2 because an alarm is now less diagnostic.</Check>
 </details>
}
export function Depth({anchor}:{anchor:string}){
 if(anchor==='D12-1')return <Field/>

 const example=examples[anchor]
 if(!example)return null
 const [title,body,question,solution]=example
 return <>{anchor==='D21-1'&&<Sampling/>}<details id={anchor+'-reasoning'} className="stage-one">
  <summary>Extension · {title}</summary><p>{body}</p>
  <Check ask={question}>{solution}</Check>
 </details></>
}

// Each example changes one assumption before asking for a second derivation.
const examples:Record<string,[string,string,string,string]>={
 'D02-1':['Why the intercept and slope move differently',
 'A prediction misses by +2 at x = 3. Increasing the intercept by a small amount h changes the error to 2 + h. Squaring gives 4 + 4h + h², so the initial rate is 4. Increasing the slope instead gives 2 + 3h and an initial rate of 12. Average these contributions across rows before updating either parameter.',
 'A second row misses by −2 at x = 0. What cancels for mean squared loss?',
 'The intercept contributions 4 and −4 cancel. The slope gradient is (12 + 0)/2 = 6. A positive step size decreases the slope. A zero average residual can coexist with a large slope error.'],
 'D03-1':['From margin constraints to a kernel prediction',
 'Place a negative point at −1 and a positive point at 1. Requiring signed scores of at least one gives w − b ≥ 1 and w + b ≥ 1. Adding yields w ≥ 1. The shortest feasible weight is 1 with b = 0. In the hard-margin Lagrangian, differentiating with respect to b forces the signed multipliers to sum to zero. Differentiating with respect to w gives w = Σαᵢyᵢxᵢ. The two multipliers must therefore both equal 1/2. Substituting into the score needs only dot products, which is where kernels enter.',
 'Move both points twice as far from zero. What changes in the optimal weight and multipliers?',
 'Now 2w ≥ 1 gives w = 1/2 and b = 0. With equal multipliers, w = 4α gives α = 1/8. The boundary stays at zero, but the geometric margin doubles.'],
 'D04-1':['Which observations belong in the denominator?',
 'Of 100 samples, 20 are faulty. A sensor flags 16 faulty and 8 good samples. Once you observe a flag, only the 24 flagged rows are possible. The posterior is 16/24. In symbols, divide P(fault and flag) by P(flag). Substituting P(flag given fault) × P(fault) in the numerator produces Bayes’ rule.',
 'The same sensor sees 1,000 items with 1% faults. Keep both conditional flag rates. What fraction of flags indicate faults?',
 'Expect 8 true flags and 99 false ones. The new fraction is 8/107. Repeating the same flag in another column adds no independent evidence.'],
 'D06-1':['When a neighborhood becomes empty',
 'Suppose each independent feature lies in the central half of its range with probability 1/2. A point lands in the central box in ten dimensions with probability (1/2)¹⁰. Among 1,024 rows expect one neighbor there. With two more nuisance coordinates the expected count falls to 1/4. Standardization fixes units but cannot create local examples.',
 'Three neighbors have target values 1, 1 and 0. Compare a majority vote, mean prediction and a tree that isolates those rows.',
 'Classification votes for class 1. Regression predicts 2/3. A tree leaf holding these rows has Gini impurity 1 − (2/3)² − (1/3)² = 4/9. Splitting into pure leaves removes that impurity on training data. Validate on fresh rows before trusting the extra split.'],
 'D07-1':['What can a proof system actually infer?',
 'Suppose checked(x) and signed(x) together imply ready(x). Facts checked(A) and signed(B) cannot fire the rule because x must bind consistently. Backward chaining from ready(A) exposes the missing subgoal signed(A). Forward chaining reaches the same answer by exhausting the facts. In an open world, failure to prove readiness leaves the truth unknown.',
 'Add signed(A) and a rule ready(x) implies checked(x). How do you avoid an infinite loop? Could a similarity score replace the signature?',
 'Derive ready(A) once. Deduplicate facts on the agenda and track active subgoals during recursive search. A learned similarity is useful for retrieving candidates. It cannot certify an explicit signature without a rule giving it that meaning.'],
 'D08-1':['A cheap path hidden behind an expensive first guess',
 'S reaches G for 6 or A for 2. A reaches G for 2. Take h(A) = 2 and h(G) = 0. Greedy search sorts by the estimate alone and takes G. Uniform cost sorts by paid cost and expands A. A* adds the two, so A has priority 4 and G has 6. Relaxing the edge from A replaces the old cost of G with 4.',
 'What happens if you stop as soon as G is generated? How does a depth limit of one affect this example?',
 'Generation accepts 6 prematurely. Under the usual nonnegative costs and consistent heuristic, stop when the goal leaves the priority queue at its best cost. A one-edge depth limit excludes the cheaper path. Iterative deepening by depth favors fewest edges and needs equal edge costs for a cheapest-path guarantee.'],
 'D14-2':['Why soft assignments still give a mean',
 'A component receives weights 0.9 and 0.3 for points 2 and 10. Its weighted squared error is 0.9(2 − μ)² + 0.3(10 − μ)². Setting its derivative to zero balances the pulls, giving μ = (1.8 + 3)/1.2 = 4. The denominator is the effective membership. In the next E step the new mean changes the likelihoods and therefore changes membership.',
 'Swap the two weights. Find the new mean and mixture weight if these are the only observations.',
 'The mean becomes (0.6 + 9)/1.2 = 8. Total membership stays 1.2, so the mixture weight remains 1.2/2 = 0.6. A component with no membership needs explicit handling before division.'],
 'D15-1':['Evaluate a policy before changing it',
 'At a single state, waiting earns 1 and returns to the state. Exiting earns 3 and terminates. With discount 1/2 the always-wait policy has value V = 1 + V/2, so V = 2. A one-step improvement compares 2 for waiting with 3 for exiting. Re-evaluate the exit policy at 3. Waiting once now gives 2.5, so exiting remains optimal.',
 'Raise the discount to 0.8. Does the exit policy survive an improvement step?',
 'Waiting once then exiting gives 1 + 0.8 × 3 = 3.4, so switch. Waiting forever is worth 5. Value iteration instead repeatedly applies the maximum backup without solving a fixed policy first.'],
 'D20-2':['How validation becomes training data',
 'Imagine ten unrelated models, each with a 5% chance of looking excellent by luck. With independent evaluations the chance at least one looks excellent is 1 − 0.95¹⁰ ≈ 40%. Selecting that model makes its reported validation score optimistic. Real candidates often share data, so the independence calculation illustrates the mechanism without predicting your exact risk.',
 'A learner selects the feature set on every row and then cross-validates. Where should selection happen? What if the best fold is reported?',
 'Fit feature selection inside each training fold. Use inner folds to choose settings and outer folds to estimate the entire procedure. Report all outer results. Picking the best fold reintroduces selection bias even if every fit was isolated.'],
 'D21-1':['From a probability table to an action',
 'A forecast gives rain probability 0.3. Cancelling costs 4 regardless of weather. Continuing costs 12 in rain and zero otherwise. Expected costs are 4 and 3.6. Continuing minimizes expected cost even though the rainy outcome is painful. The switch occurs at 12p = 4.',
 'A safety requirement doubles the cost of rain. At what probability do the actions tie? What assumption makes a linear cost comparison valid?',
 'The new threshold is 4/24 = 1/6. At 0.3 cancel. Linear comparison assumes utility decreases proportionally with cost. If severe losses are unacceptable, specify a different utility or a hard constraint.'],
 'D24-2':['Test what a learned feature recognizes',
 'A classifier succeeds on 95 of 100 images. Every positive training example has a watermark. Move the watermark to negative test images while holding image content fixed. If predicted classes follow the mark, the model is using a shortcut. A learned hidden vector can encode that mark even when no feature is explicitly named watermark.',
 'Why might deleting one hidden coordinate fail? Design a stronger evaluation.',
 'Several units may encode the same pattern. Compare paired predictions with and without the mark on unseen subjects. Report error by class and source, then repeat on a new camera. Check that editing the image did not itself introduce a distinct artifact.']
}
