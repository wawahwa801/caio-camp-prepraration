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
    case 'D08-1':return <>
      <Figure caption="Two paths lead to A. Going through B costs 2 instead of 4. Both copies of A represent the same state.">
        <pre>{'S\n├─4→ A ─3→ G\n└─1→ B ─1→ A ─3→ G'}</pre>
      </Figure>
      <TraceTable caption="A* frontier after each expansion, in order of f = g + h" columns={['Expanded','Next (g, f)','Other (g, f)']}
        rows={[['S','B (1, 4)','A (4, 6)'],['B','A (2, 4)','—'],['A','G (5, 5)','—']]}/>
    </>
    case 'D10-1':return <Figure caption="Both logits share the hidden value 1. On the backward pass their contributions add at the shared node.">
      <pre>{'x = 2 → × 0.5 → ReLU → 1\n                       ├─ × 0    → 0\n                       └─ × ln 3 → ln 3\nsoftmax → (0.25, 0.75) → loss ≈ 0.288'}</pre>
      <Equation tex="L=-\log p_2"/>
    </Figure>
    case 'D17-1':return <Filter/>
    case 'D24-1':return <Figure caption="Each row sums to one. With values 1 and 5, the first query returns 4 and the second returns 3. Darker cells have less weight.">
      <TraceTable heat caption="Attention weights after row softmax" columns={['Query','Key 1','Key 2']}
        rows={[['First',.25,.75],['Second',.5,.5]]}/>
    </Figure>
    default:return null
  }
}

const prompts:Record<string,[string,string]>={
  'D05-3':['How many logits will two images produce?', 'Expect a finite best loss and a 2 by 10 tensor after reload. Random images test the loop only. Change the batch size and inspect the final shape.'],
  'D10-2':['Will increasing the first weight raise or lower loss?', 'Both slopes should be close to −0.5493. Reduce h and watch for cancellation.'],
  'D14-3':['Which model will leave the isolated sample unassigned?', 'Look for DBSCAN label −1 once and two groups of 80. Increase the radius and inspect the groups again.'],
  'D15-1':['Which state receives reward on the first sweep?', 'The first update gives [0, 5], then [4, 5]. Change both discounts to 0.6 and compare.'],
  'D16-2':['How small should the largest gradient discrepancy be?', 'Expect a maximum error below 0.000001 and a lower final loss. Try a larger finite difference.'],
  'D21-1':['Which cause should be more likely after D?', 'Enumeration gives 8/11. Change the success rate for the first cause and recompute the normalization.'],
  'D22-1':['Can the expansion counts differ on equal-cost paths?', 'Costs match on every seed, including unreachable cases. Compare the second entries, then vary wall density.'],
  'D24-1':['Which query will give the larger output?', 'Expect 4 and 3. Double the first query and check which output changes.']
}
export type DemoState={source:string;prediction:string;observation:string;result?:Result;running?:boolean}
export type DemoControls={busy:boolean;setBusy:(running:boolean)=>void;states:Map<string,DemoState>}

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
    <p>Ungraded. Each run starts a fresh Python process. This scratch code lasts until reload. Your graded files stay separate.</p>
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
