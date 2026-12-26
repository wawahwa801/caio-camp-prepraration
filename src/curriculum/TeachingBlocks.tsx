import {PythonEditor} from '../PythonEditor'
import {useState,type ReactNode} from 'react'
import {LessonText} from '../LessonText'
import {request,stopRun} from '../Runner'
import type {Result} from '../Experiments'

export function Figure({caption,children}:{caption:string;children:ReactNode}){
  return <figure className="teaching-figure">{children}<figcaption>{caption}</figcaption></figure>
}

export function Equation({tex}:{tex:string}){
  return <div className="chapter-equation"><LessonText text={'$'+tex+'$'}/></div>
}

export function Matrix({values}:{values:number[][]}){
  return <Equation tex={'\\begin{bmatrix}'+values.map(row=>row.join('&')).join('\\\\')+'\\end{bmatrix}'}/>
}

export function TraceTable({caption,columns,rows,heat=false}:{
  caption:string;columns:string[];rows:(string|number)[][];heat?:boolean
}){
  return <div className="table-scroll" tabIndex={0}>
    <table><caption>{caption}</caption><thead><tr>{columns.map(c=><th scope="col" key={c}>{c}</th>)}</tr></thead>
      <tbody>{rows.map(([label,...values])=><tr key={label}>
        <th scope="row">{label}</th>
        {values.map((v,i)=><td key={i} style={heat?{background:'rgba(27,132,137,'+v+')',color:'white'}:undefined}>{v}</td>)}
      </tr>)}</tbody>
    </table>
  </div>
}

function Filter(){
  const [offset,setOffset]=useState(0)
  const x=[1,4,2,7]
  return <Figure caption="The same two weights slide one place at a time. Subtract the left sample from the right to obtain 3, −2 and 5.">
    <div className="filter-strip">{x.map((n,i)=><span key={i}>{i===offset||i===offset+1?<mark>{n}</mark>:n}</span>)}</div>
    <label>Window start <input type="range" min={0} max={2} value={offset}
      onChange={e=>setOffset(Number(e.target.value))}/></label>
    <output aria-live="polite"> {x[offset+1]} − {x[offset]} = {x[offset+1]-x[offset]}</output>
  </Figure>
}

export function Illustration({anchor}:{anchor:string}){
  switch(anchor){
    case 'D03-2':return <Figure caption="Both axes follow −1, 0, 1. Mirror the upper triangle across the diagonal, then check the middle row against the constant feature.">
      <Equation tex="K_{ij}=(1+x_i x_j)^2"/>
      <Matrix values={[-1,0,1].map(x=>[-1,0,1].map(z=>(1+x*z)**2))}/>
    </Figure>
    case 'D03-3':return <TraceTable heat caption="RBF similarity at the same distances" columns={['Distance','γ = 0.25','γ = 1']}
      rows={[0,1,2,3].map(distance=>[distance,...[.25,1].map(gamma=>Math.exp(-gamma*distance**2).toFixed(4))])}/>
    case 'D04-2':return <TraceTable caption="Normalize only after combining the evidence" columns={['Class','Signal count','Rate of T','Weight','Share']}
      rows={[['A',6,'3/4','4.5','2/3'],['B',9,'1/4','2.25','1/3'],['Total',15,'—','6.75','1']]}/>
    case 'D07-2':return <TraceTable caption="A refutation in two steps" columns={['Step','Parents','Result']}
      rows={[['Set x = Pip','¬Bird(x) ∨ Animal(x) and Bird(Pip)','Animal(Pip)'],['Deny the goal','Animal(Pip) and ¬Animal(Pip)','Empty clause □']]}/>
    case 'D15-2':return <TraceTable caption="The update starts at 2 in both cases" columns={['Transition','Target','Correction','New Q']}
      rows={[['Continues','1 + 0.5 × 6 = 4','0.25 × (4−2)','2.5'],['Ends','1','0.25 × (1−2)','1.75']]}/>
    case 'D22-1':return <TraceTable caption="A cut by cost can be revisited on a later pass" columns={['Node','Paid','Estimate','Sum','At limit 2']}
      rows={[['A',1,1,2,'Explore, dead end'],['B',1,2,3,'Defer to limit 3']]}/>
    case 'D08-1':return <TraceTable caption="A* frontier after each expansion, in order of f = g + h" columns={['Expanded','Next (g, f)','Other (g, f)']}
        rows={[['S','B (1, 4)','A (4, 6)'],['B','A (2, 4)','—'],['A','G (5, 5)','—']]}/>
    case 'D10-1':return <Equation tex="L=-\log p_2"/>
    case 'D17-1':return <Filter/>
    case 'D24-1':return <Figure caption="Each row sums to one. With values 1 and 5, the first query returns 4 and the second returns 3. Darker cells have less weight.">
      <TraceTable heat caption="Attention weights after row softmax" columns={['Query','Key 1','Key 2']}
        rows={[['First',.25,.75],['Second',.5,.5]]}/>
    </Figure>
    default:return null
  }
}

const prompts:Record<string,[string,string]>={
  'D02-2':['Will the loss fall if the step size rises from 0.25 to 1.5?', 'At 0.25 the slope −2 takes w from 1 to 1.5. Loss falls from 1 to 0.25. Set rate to 1.5. The same slope takes w past 2 to 4 and loss rises to 4.'],
  'D06-1':['Will the value 100 or the new route change the fitted columns?', 'The training median is 3. The first validation row becomes [3,0,0] because bike has no column. The second becomes [100,0,1]. Change 100 to 1000. A change in the first row would be evidence that validation rows can influence one another.'],
  'D17-1':['What changes when you remove the padding?', 'With padding one, two images yield eight maps each, first 8 by 8 and then 4 by 4. Set padding to zero. They shrink to 6 by 6 and then 3 by 3. Both layers have 224 trainable parameters because the filters are reused. No training is needed to check these shapes.'],
  'D18-1':['Can the first classifier give the two reviews different probabilities?', 'The word guide is unseen in training and disappears in both runs. Dropping not also makes the two rows identical, so the probabilities must match. Keeping not separates them. The four toy sentences illustrate a mechanism and give no estimate of accuracy on real reviews.'],
  'D05-3':['How many logits will two images produce?', 'Two rows of ten logits give twenty scores. The assertion compares all twenty with the scores saved at the best epoch. Equal shapes alone could hide the wrong checkpoint. Random images test the loop only.'],
  'D10-2':['Will increasing the first weight raise or lower loss?', 'All three slopes should be close to −0.5493. The loss is ln(1 + exp(−z)), called softplus at −z. Set w0 to 0. The numerical probe now crosses the ReLU corner and averages two different slopes. Autograd uses the slope zero at the corner.'],
  'D14-3':['Which model will leave the isolated sample unassigned?', 'Look for DBSCAN label −1 once and two groups of 80. Increase the radius and inspect the groups again.'],
  'D15-1':['Which state gets a positive value on the first sweep?', 'The first update gives [0, 5], then [4, 5]. Set exit_reward to 3. Compare discounts 0.5 and 0.8. Watch A switch from the exit to the route through B on the second sweep at 0.8.'],
  'D16-2':['How small should the largest gradient discrepancy be?', 'Look for an error below 0.000001, the coordinate responsible and a lower final loss. Increase h to 0.1. A probe can now cross a ReLU corner. Correct training classifications alone cannot verify derivatives or generalization.'],
  'D21-1':['Does seeing D = 1 favour A = 1 or A = 0?', 'The two buckets hold P(A = 0, D = 1) = 0.18 and P(A = 1, D = 1) = 0.48. Divide 0.48 by their sum, 0.66, to get 8/11. Set both child rates to 0.5 and the evidence tells you nothing about A.'],
  'D22-1':['Can the expansion counts differ on equal-cost paths?', 'Costs match on every seed, including unreachable cases. Compare the second entries, then vary wall density.'],
  'D24-1':['Which query will give the larger output?', 'Expect 4 and 3. Double the first query. Its weight ratio changes from 3 to 9, giving (1 + 9 × 5)/10 = 4.6. The second row still gives 3.']
}
export type DemoState={source:string;prediction:string;observation:string;result?:Result;running?:boolean}
export type DemoControls={busy:boolean;setBusy:(running:boolean)=>void;states:Map<string,DemoState>;cases:Map<string,number>}

export function CodeBlock({anchor,code,controls}:{anchor:string;code:string;controls:DemoControls}){
  const {states,busy,setBusy}=controls
  const [state,render]=useState<DemoState>(()=>states.get(anchor)??{source:code,prediction:'',observation:''})
  function update(patch:Partial<DemoState>){
    const next={...(states.get(anchor)??state),...patch}
    states.set(anchor,next)
    render(next)
  }
  async function run(){
    setBusy(true)
    update({running:true,result:undefined})
    try{
      const result=await request({action:'run',project:anchor,mode:'quick',source:state.source})
      update({result})
    }finally{update({running:false});setBusy(false)}
  }
  const [predict,interpret]=prompts[anchor]
  const {result}=state
  return <details className="chapter-demo"><summary>Python demonstration</summary>
    <p>Ungraded. Each run starts a fresh Python process. This scratch code lasts until reload. Your graded files stay separate. Running an example resets live notebook variables. Rerun setup cells when you return.</p>
    {anchor==='D02-2'&&<details>
      <summary>Reading Python for the first time</summary>
      <p><code>def loss(w)</code> names a calculation with input w. The indented line returns the result each time you call it. Two stars mean a power, so <code>(w - 2)**2</code> squares a difference.</p>
      <p>Read an assignment from right to left. Python computes the expression and stores it under the name on the left. Change only <code>rate</code> for your second run. The original w stays available because the result has its own name, <code>new_w</code>.</p>
    </details>}
    <label>{predict}<input placeholder="Your prediction" value={state.prediction} onChange={e=>update({prediction:e.target.value})}/></label>
    <PythonEditor aria-label="Example Python" rows={10} spellCheck={false} disabled={state.running} value={state.source}
      onChange={e=>update({source:e.target.value,result:undefined})}/>
    <div className="controls">
      <button disabled={busy||!state.source.trim()} onClick={run}>Run example</button>
      {state.running&&<button onClick={()=>void stopRun()}>Stop example</button>}
      <button disabled={busy} onClick={()=>update({source:code,result:undefined})}>Reset example</button>
    </div>
    <div aria-live="polite">{state.running?'Running example…':result&&<>
      <pre>{result.message??result.output??result.status}</pre>
      {result.plot&&<img alt="Comparison of the three fitted partitions" src={'data:image/png;base64,'+result.plot}/>}
      {result.status!=='ok'&&<p>Check the local Python setup or use the worked result below.</p>}
    </>}</div>
    <label>What changed, and why?<input value={state.observation} onChange={e=>update({observation:e.target.value})}/></label>
    <details><summary>Interpret the output</summary><p>{interpret}</p></details>
    <details><summary>Original source</summary><pre><code>{code}</code></pre></details>
  </details>
}
