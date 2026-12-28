import {useState} from 'react'
import {Check,Slider} from './Tools'
import {TraceTable} from '../TeachingBlocks'

export function Counts(){
 const [fp,set]=useState(8)
 return <>
 <h3>From individual outcomes to a posterior</h3>
 <p>Choose one parcel uniformly from 100. The outcome space Ω contains 100 IDs. An event is a subset, such as all damaged parcels D. A random variable assigns each ID a number, for example its weight X. The statement X &gt; 2 kg defines an event.</p>
 <p>Probabilities are nonnegative and P(Ω) = 1 for the full sample space. Add probabilities directly only for disjoint events. A parcel with signal S is either damaged or undamaged. This split counts each parcel once, so P(S) = P(S ∩ D) + P(S ∩ Dᶜ).</p>
 <p>For a discrete variable we can assign probability to a single value. For a continuous density we measure area. Uniform weight on [0, 2] kg has density 0.5 per kg. The interval from 1 to 1.5 kg has probability 0.5 × 0.5 = 0.25. Exactly 1 kg has probability zero.</p>
 <p>Restrict the population to D. The fraction signalling is P(S | D) = P(S ∩ D)/P(D). Multiplying back gives P(D)P(S | D) = P(D ∩ S) = P(S)P(D | S). Divide by P(S) to get Bayes’ rule. With zero signals the count ratio is undefined. Do not report zero as an estimate.</p>
 <p>Initially both the damaged group and the signal group contain 20 parcels. Predict which denominator will grow if ten extra intact parcels trigger the alarm.</p>
 <Slider name="False positives" max={80} value={fp} set={set}/>
 <TraceTable caption="Parcel counts" columns={['Actual','Signal','Quiet','Total']} rows={[['Damaged',12,8,20],['Intact',fp,80-fp,80],['All',12+fp,88-fp,100]]}/>
 <p>Sensitivity = 12/20. Posterior damage given a signal = 12/{12+fp} ≈ {(12/(12+fp)).toFixed(3)}. At 18 false alarms it falls to 0.4. The first equality was a coincidence of group sizes.</p>
 <Check ask="Of 200 parcels, 30 are damaged. Of those, 18 signal. Another 12 intact parcels signal. Derive the posterior from the joint in both orders. What if six more intact parcels signal?">The joint is (30/200)(18/30) = (30/200)P(D | S). The posterior is 18/30, then 18/36. The sensitivity remains 18/30. Continue with D04.P6 and D04.P7.</Check>
 </>
}
export function Bayes(){
 return <><h3>Why counting words gives a linear decision</h3>
 <p>Imagine a bag of messages. First choose class c with probability πc. Then, conditional on class and length, draw tokens independently with probabilities θcj. Each occurrence contributes one factor. With counts xj the likelihood is proportional to ∏ θcj raised to their respective counts xj. The multinomial ordering factor is identical across classes. Drop it when comparing scores.</p>
 <p>Logarithms preserve order and turn products into sums. Score(c) = log πc + Σj xj log θcj. Subtract B from A. The intercept is log(πA/πB), and coefficient j is log(θAj/θBj). A positive difference chooses A. If the prior odds are 1/3 and the likelihood ratio is 2 per token, two occurrences give odds 4/3. One gives only 2/3.</p>
 <p>Copying one measured feature into two columns falsely squares its evidence. An unseen token with a zero count wipes out the entire product. Add one count per vocabulary term and add vocabulary size to the denominator. An imbalanced training population changes the intercept even with identical likelihoods. Check each issue separately.</p>
 <p>Independence means P(A ∩ B) = P(A)P(B). Conditional independence requires that equality within each relevant class. Suppose two sensors fire independently at rate 0.9 on damaged items and 0.1 on intact ones. With equal class sizes each fires half the time, but both fire with probability (0.81 + 0.01)/2 = 0.41, greater than 0.25. They share a cause even though their errors are independent within each class.</p>
 <Check ask="Use base-two logs. Prior odds are 1/4. Two independent observations have likelihood ratios 8 and 1/2. What breaks if the second is computed entirely from the first?">−2 + 3 − 1 = 0, a tie. A deterministic copy violates the conditional independence step. Use the joint likelihood or keep only the original observation.</Check></>
}
export function Chain(){
 const [n,set]=useState(2)
 let a=1
 const rows=[]
 for(let i=0;i<=n;i++){
  rows.push([i,a.toFixed(4),(1-a).toFixed(4)])
  a=.9*a+.4*(1-a)
 }
 return <><h3>Move probability before looking at evidence</h3>
 <p>Imagine 100 machines, all running. Each step 90% of running machines keep running. Of stopped machines 40% restart. Each row describes the next state given the current one, so the transition rows are (0.9, 0.1) and (0.4, 0.6). Multiply a row distribution on the right by this matrix.</p>
 <p>After one step the distribution is (0.9, 0.1). The next running mass is 0.9 × 0.9 + 0.1 × 0.4 = 0.85. The remaining 0.15 is stopped. Summing to one checks conservation. Starting from stopped should give the second row, which checks orientation.</p>
 <Slider name="Transition steps" value={n} max={8} set={set}/>
 <TraceTable caption="Expected proportions before any observation" columns={['Step','Running','Stopped']} rows={rows}/>
 <p>A noisy indicator adds an observation. Multiply each predicted mass by the probability of that reading in its state, then divide by the sum. Reusing a reading twice would count the same evidence twice.</p>
 <details><summary>Extension · stationary distribution</summary>Solve a = 0.9a + 0.4(1 − a). The invariant row is (0.8, 0.2).</details>
 <Check ask="Start stopped. Find both next rows. After two transitions a light is twice as likely when running. Update.">The rows are (0.4, 0.6) and (0.6, 0.4). Weighting gives (1.2, 0.4) up to scale. Normalizing gives (0.75, 0.25).</Check></>
}
