import {useState} from 'react'
import {TraceTable} from '../TeachingBlocks'
import {Check,Slider,Toggle} from '../stage/Tools'
export function Bandit(){
 const [n,set]=useState(8),[negative,flip]=useState(false),[terminal,end]=useState(false)
 const rewards=[[1,0,1,0,0,1,1,0],[0,1,1,1,0,1,1,1]]
 function play(policy:number){
  const count=[0,0],sum=[0,0],moves=[]
  for(let i=0;i<n;i++){
   const score=count.map((c,j)=>c?sum[j]/c+(policy===2?Math.sqrt(2*Math.log(i)/c):0):Infinity)
   const a=i<2?i:policy===1&&[.9,.8,.12,.7,.05,.6,.9,.8][i]<.2?1:Number(score[1]>score[0])
   const r=rewards[a][count[a]++]
   sum[a]+=r
   moves.push('AB'[a]+r)
  }
  return [moves.join(' '),count.join('/'),sum.map((s,j)=>count[j]?(s/count[j]).toFixed(2):'—').join('/'),(.25*count[0]).toFixed(2)]
 }
 return <><p>Two buttons deliver independent rewards. Pulling one changes the reward distribution but leaves the next choice unchanged. True means are 0.5 and 0.75. Sample A then B once. Greedy chooses the larger sample mean, breaking ties toward A. With ε = 0.2 explore uniformly when the draw is below 0.2. The fixed exploration draws here select B on rounds 3 and 5. UCB adds √(2 ln t / visits) after t pulls to favor rarely tested actions.</p>
 <p>Fixed reward tapes by pull are A 10100110 and B 01110111. Predict what happens after the misleading first pair. Expected cumulative regret adds 0.25 each time you pick A, regardless of the reward actually drawn.</p>
 <Slider name="Pulls" min={1} max={8} value={n} set={set}/>
 <TraceTable caption="Letter followed by observed reward" columns={['Rule','History','Counts','Means','Regret']} rows={['Greedy','ε-greedy','UCB'].map((s,i)=>[s,...play(i)])}/>
 <p>If A disables B for two turns, immediate averages are inadequate. Include remaining lockout in the state and value future rewards. A policy can directly parameterize probabilities. For action a, log π(a) = zₐ − log Σ exp(zⱼ). Differentiating gives 1 − π(a) on its own logit and −π(j) on another. Advantage is return minus a baseline.</p>
 <Toggle name="Negative advantage" value={negative} set={flip}/>
 <p>At probability 0.6, the derivative is 0.4. Multiply by {negative?'−2':'2'} for ascent contribution {negative?'−0.8':'0.8'}. An actor changes logits. A critic estimates the baseline, for example value 3 against return 5.</p>
 <h3>A replay update</h3><p>A network outputs one Q value per action. Replay stores state, action B, reward 2, next state and termination flag. Random batches reduce sequential correlation. A periodically copied target network slows target drift. Suppose next target outputs are [3, 5], current B predicts 4 and discount is 0.9.</p>
 <Toggle name="True terminal" value={terminal} set={end}/>
 <p>Target 2 + 0.9 × {terminal?0:1} × 5 = {terminal?2:6.5}. Half squared error {terminal?2:3.125}. With learning rate 0.1 a direct output parameter moves to {terminal?3.8:4.25}. A shared network backpropagates that error through its weights. A time limit can still permit bootstrapping as in D15.P8.</p>
 <Check ask="After A pays 0 and B pays 1, which does greedy choose? For chosen probability 0.25 and advantage −4, find the ascent contribution. For reward 1, discount 0.5 and best next value 8, find both targets.">B. The contribution is −4 × 0.75 = −3. The continuing target is 5 and the terminal target is 1.</Check></>
}
export function Strategy(){
 const [temperature,set]=useState(2),[visits,step]=useState(0)
 const chance=Math.exp(-2/temperature)
 return <><h3>Which delivery route should you choose?</h3>
 <p>Safe pays 4 utility tokens in either weather. Express pays 10 on a clear day and 0 otherwise. Clear probability is ½. Expectimax averages chance outcomes then maximizes, choosing express at 5 versus 4. A decision maker valuing √reward prefers safe at 2 versus √10/2. Worst-case minimax also chooses safe because 4 exceeds 0. Perfect weather information lets you take express only when clear, averaging 7. Its expected value is 2 above the best uninformed reward.</p>
 <TraceTable caption="Coordinating depots · row and column rewards, stars mark best responses" columns={['Row / column','North','South']} rows={[['North','3★, 3★','0, 0'],['South','0, 0','2★, 2★']]}/>
 <p>Both diagonal pairs are Nash equilibria. Neither player gains by switching alone. Neither action dominates because the best response depends on the other depot. If one player instead wants matching choices and the other wants different choices, every pair gives someone a profitable switch. There is no pure equilibrium.</p>
 <h3>Search a rugged cost surface</h3>
 <p>Locations 0 through 7 have costs [6, 3, 5, 4, 2, 1, 4, 7]. At 1, greedy descent stops. Restarting at 4 leads to 5. Tabu search can move to 2 despite higher cost and forbid an immediate return. Annealing accepts improvement and sometimes accepts a cost increase Δ with probability exp(−Δ/T).</p>
 <Slider name="Temperature" min={1} max={6} value={temperature} set={set}/>
 <p>From 1 to 2 the increase is 2. Probability {chance.toFixed(3)} against draw 0.30 → {chance>.30?'accept':'reject'}. Cooling makes escapes less likely. A genetic search instead selects low-cost parents 001 and 100 from candidates 000, 001, 100 and 111. Cross after the first bit to get 101 and 000. Flipping the last bit of 101 yields 100. Mutation can lose a good solution. Preserve an elite copy.</p>
 <h3>One Monte Carlo tree search iteration · D22.P6</h3>
 <p>Keep all rewards in root-player units. Safe has two visits and total 8. Express has two visits and total 10. Select by mean + √(2 ln(parent visits)/child visits), visiting untried actions first. Chance nodes sample weather without maximizing. A minimizing opponent would favor lower root values.</p>
 <Slider name="MCTS step" max={4} value={visits} set={step}/>
 <pre>{['Root N=4, total=18','Select express · 5 + 1.177 beats 4 + 1.177','Expand express → unvisited weather sample','Rollout · clear, collect 10','Backup · clear sample 1/10 (visits/total), express 3/20, root 5/28'][visits]}</pre>
 <Check ask="Is the updated express mean exact? After cooling to 1 would draw 0.3 permit the costly move? Against South which depot do you choose?">20/3 exceeds the exact value 5 because of a favorable sample. At temperature 1, exp(−2) ≈ 0.135 rejects. South earns 2 versus 0.</Check></>
}
export function Plans(){
 return <><p>Extend D22.5 by decomposing deliver into prepare, transport and hand over. Prepare consists of packing a box and printing a label. If these need different resources, either order works. A partial order requires both before loading and leaves their relative order free.</p>
 <pre>{`F0  box, printer, van-free
     ↓ pack       ↓ print
F1  packed       labeled       van-free
         ↘           ↓          ↙
A1              load
F2          loaded, van-busy
(:action load
 :parameters (?v - van)
 :precondition (and (packed) (labeled) (free ?v))
 :effect (and (loaded ?v) (not (free ?v))))`}</pre>
 <p>Loading needs a packed, labeled parcel and free van. It consumes availability. Two couriers loading different parcels into one single-slot van interfere because each deletes the other’s precondition. Mark those actions mutually exclusive. A planning graph alternates fact and action layers, including persistence actions. GraphPlan searches backward for mutually compatible actions achieving each goal and recurses on their preconditions. If extraction fails, expand another layer.</p>
 <p>If a road is unexpectedly blocked, replan from the observed state. If the closure was anticipated, a conditional plan may already specify the detour. For recurring uncertain failures, a policy maps states to actions using transition probabilities and expected return. Continuous monitoring checks whether the plan remains feasible after each action. A one-shot plan assumes execution will proceed as predicted.</p>
 <Check ask="Recover a legal schedule for two parcels and one van. What changes if the printer fails?">Pack both while printing one label at a time. Load and deliver one parcel, free the van and then load the second. Concurrent loads are mutex. If printing fails, use an available backup branch or replan. Use the D22 maze and CSP tasks to encode blocked routes and exclusive slots.</Check></>
}
