import {useState} from 'react'

type Trial={change:string;ask:string;choices:string[];correct:number;why:string;trap:string}
const trials:Record<string,{title:string;scene:string;rounds:Trial[]}>={
 'D06-1':{title:'Choose the validation boundary',scene:'A bus makes ten trips per day. The log has a row per trip and a route identifier. Decide what the model will actually have to predict.',rounds:[
  {change:'Tomorrow on existing routes',ask:'Which validation set best imitates deployment?',choices:['Random trips from all days','The last week of trips','One random route across all days'],correct:1,why:'Train on earlier weeks and move the cutoff forward. Seeing the same route again is realistic. Seeing tomorrow’s traffic while fitting the model is not.',trap:'Match the order of events. Splitting by route answers a different question about unfamiliar routes.'},
  {change:'Previously unseen routes in the same period',ask:'Now the dates are comparable. What must remain together?',choices:['Every trip on the same route','Trips with the same delay','One trip per day'],correct:0,why:'Keep a route entirely inside one fold. A model that memorizes route identity cannot use that shortcut on the held-out routes. Fit the imputer again on each training fold.',trap:'Different trips can share information through their route. A date boundary alone can still let the model recognize the route.'}
 ]},
 'D08-1':{title:'Change one estimate in the queue',scene:'Two routes are waiting. A has already cost 3 and B has cost 5. The true remaining costs are 5 from A and 1 from B. Both reach the same goal.',rounds:[
  {change:'Ignore the remaining cost',ask:'With h = 0 which node leaves the queue first?',choices:['A','B','The goal'],correct:0,why:'The queue compares 3 with 5. A comes out first even though its full journey costs 8. The goal reached through A must still compete with B in the queue.',trap:'The algorithm cannot use the true remaining cost unless you supply it. Finding a route to the goal does not settle its cost.'},
  {change:'Use estimates h(A) = 4 and h(B) = 1',ask:'Both estimates are lower bounds. Which node comes out first now?',choices:['A','B','They tie'],correct:1,why:'A has priority 3 + 4 = 7 and B has 5 + 1 = 6. Expanding B can place the goal at cost 6 ahead of A. A useful lower bound changes the work needed.',trap:'Compare total estimates, including what you already paid. A smaller g alone no longer wins.'}
 ]},
 'D10-2':{title:'Follow one gradient through a gate',scene:'A positive input x = 2 feeds h = max(0, wx). The two logits are 0 and h. For cross-entropy the slope at the second logit is its probability p minus its target y. Predict the sign of the derivative with respect to w.',rounds:[
  {change:'w = 0.5, second class correct',ask:'h = 1 and p ≈ 0.73. Which sign reaches w?',choices:['Negative','Zero','Positive'],correct:0,why:'The gate is open. Multiply (0.73 − 1) by 1 and then by 2 to get about −0.54. Subtracting this negative slope increases w, raising the correct logit.',trap:'Distinguish the derivative from the update. A negative derivative means moving right reduces the loss locally.'},
  {change:'Keep the input and weight. Switch the target to the first class.',ask:'The prediction has not changed. What sign reaches w now?',choices:['Negative','Zero','Positive'],correct:2,why:'Now y = 0 for the second class. The derivative is about 0.73 × 2 = 1.46. Gradient descent lowers w. The target changed the incoming error, while the gate stayed open.',trap:'Write the target for the second logit specifically. The first class being correct makes this target zero.'},
  {change:'Restore the second target and set w = −0.5',ask:'Both logits are zero. Does a prediction error still reach w?',choices:['Negative','Zero','Positive'],correct:1,why:'The output error is 0.5 − 1 = −0.5, but the preactivation is −1. The local ReLU derivative is zero, so the product is zero. This example alone cannot reopen the unit.',trap:'Follow the full chain. The output can be wrong while the gradient at an earlier weight is zero.'}
 ]},
 'D14-2':{title:'Read a responsibility table',scene:'For the bag at x = 0, machine A receives weight 0.8808 in the first E-step and 0.8546 in the second.',rounds:[
  {change:'Freeze the first E-step',ask:'How much weight goes to machine B?',choices:['0.8546','0.1192','0.0262'],correct:1,why:'There are only two possible sources. In the same iteration their shares add to 1, so B gets 1 − 0.8808 = 0.1192.',trap:'The trace follows A across time. Its second column of responsibilities is another estimate for A.'},
  {change:'Advance to the second E-step',ask:'How did B’s share change?',choices:['It increased by 0.0262','It fell by 0.0262','It stayed fixed'],correct:0,why:'B now gets 1 − 0.8546 = 0.1454. Subtract 0.1192 to get 0.0262. The observation stayed put while the fitted means moved.',trap:'Track the same machine at both steps. If A loses a share, B gains that share.'}
 ]},
 'D24-2':{title:'Choose a denominator before comparing groups',scene:'Group A has 100 applicants, 20 qualified and 15 qualified selections. B has 200 applicants, 20 qualified and 10 qualified selections. Nobody unqualified is selected.',rounds:[
  {change:'Compare all applicants',ask:'What are the two selection rates?',choices:['75% and 50%','15% and 5%','15% and 10%'],correct:1,why:'Divide 15 by 100 and 10 by 200. This asks how often an applicant is selected, regardless of qualification.',trap:'Write the population in the denominator before dividing. The two applicant pools have different sizes.'},
  {change:'Compare qualified applicants only',ask:'What gap separates true positive rates?',choices:['10 percentage points','25 percentage points','50 percentage points'],correct:1,why:'Among qualified applicants A selects 15/20 and B selects 10/20. The difference is 0.25. Neither rate alone tells you why the gap occurred.',trap:'Condition on the actual positive class. Dividing by all applicants would measure a different event.'}
 ]}
}
export function DecisionLab({anchor}:{anchor:string}){
 const [index,set]=useState(0),[choice,pick]=useState<number>()
 const lab=trials[anchor]
 if(!lab)return null
 const trial=lab.rounds[index]
 return <details className="decision-lab">
  <summary>{lab.title}</summary><p>{lab.scene}</p>
  <div aria-live="polite"><b>Step {index+1} of {lab.rounds.length} · {trial.change}</b><p>{trial.ask}</p></div>
  <div className="controls">{trial.choices.map((answer,i)=><button key={answer} aria-pressed={choice===i} onClick={()=>pick(i)}>{answer}</button>)}</div>
  <p role="status">{choice===undefined?'Predict first, then explain your choice.':choice===trial.correct?'Correct. '+trial.why:trial.trap+' Try another answer.'}</p>
  <button disabled={choice!==trial.correct} onClick={()=>{set((index+1)%lab.rounds.length);pick(undefined)}}>{index===lab.rounds.length-1?'Repeat the comparison':'Change one condition'}</button>
 </details>
}
