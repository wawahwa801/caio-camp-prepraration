import {useState} from 'react'
import type {Project} from './Experiments'
import {snapshot} from './Experiments'
import {request} from './Runner'

type Variables=Record<string,string>
type Frame={name:string;size:number[];columns:{name:string;dtype:string;missing:number;summary?:string}[];rows:(string|null)[][]}
export type Replay={
 steps:{line:number;event:string;values:Variables}[]
 variables:Variables;layers:string[][];metrics:[string,number][];frames:Frame[];csv:string;limited?:boolean
}
function VariablesList({values}:{values:Variables}){
 return <dl>{Object.entries(values).map(([name,value])=><div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
}
function FrameView({frame:f}:{frame:Frame}){
 const [query,filter]=useState('')
 const [order,sort]=useState({column:-1,dir:1})
 const rows=f.rows.map((row,i)=>({row,i})).filter(({row})=>row.some(v=>(v??'missing').toLowerCase().includes(query.toLowerCase())))
 if(order.column>=0)rows.sort((a,b)=>{
   const x=a.row[order.column]??'',y=b.row[order.column]??''
   return order.dir*(x&&y&&Number.isFinite(+x)&&Number.isFinite(+y)?+x-+y:x.localeCompare(y))
 })
 return <details><summary>{f.name} · {f.size.join(' × ')}</summary>
  <small>Column summaries use all rows. Filter and sort the first {f.rows.length} rows and {f.columns.length} columns. Long cells are shortened.</small>
  <details><summary>Column profiles</summary>{f.columns.map((c,i)=><p key={i}><b>{c.name}</b> · {c.dtype} · {c.missing} missing · {c.summary}</p>)}</details>
  <label>Filter preview<input value={query} onChange={e=>filter(e.target.value)}/></label>
  <div className="csv-table" tabIndex={0}><table><thead><tr><th>Row</th>{f.columns.map((c,i)=><th key={i}><button onClick={()=>sort({column:i,dir:order.column===i?-order.dir:1})}>{c.name}{i===order.column?order.dir>0?' ↑':' ↓':''}</button></th>)}</tr></thead>
  <tbody>{rows.map(({row,i})=><tr key={i}><th>{i+1}</th>{row.map((v,j)=><td key={j}>{v??<mark>missing</mark>}</td>)}</tr>)}</tbody></table></div>
  {!rows.length&&<p>No matching rows.</p>}
 </details>
}
function Curves({points}:{points:Replay['metrics']}){
 const names=[...new Set(points.map(p=>p[0]))]
 const [name,choose]=useState(names[0])
 if(!points.length)return <p>Use report("loss", float(loss), 0, direction="min") once per epoch to graph loss.</p>
 const series=points.filter(p=>p[0]===name).map(p=>p[1])
 const low=Math.min(...series),high=Math.max(...series)
 const path=series.map((v,i)=>[10+300*i/Math.max(1,series.length-1),high===low?54:98-88*(v-low)/(high-low)])
 return <><label>Training metric <select value={name} onChange={e=>choose(e.target.value)}>{names.map(n=><option key={n}>{n}</option>)}</select></label>
 <svg viewBox="0 0 320 110" role="img" aria-label={name+' by report number'}><path d="M10 10 V98 H310" stroke="currentColor" opacity=".4" fill="none"/><polyline points={path.map(p=>p.join(',')).join(' ')} fill="none" stroke="#258f85" strokeWidth="2"/>
 {path.map(([x,y],i)=><circle key={i} cx={x} cy={y} r="2.5" fill="currentColor"><title>Report {i+1} · {series[i]}</title></circle>)}</svg>
 <p>{series.length} reports · first {series[0]} · last {series.at(-1)} · range {low} to {high}</p></>
}
function Results({data,source}:{data:Replay;source:string}){
 const [i,jump]=useState(0)
 const step=data.steps[i]
 return <>
 <h4>Step replay</h4>
 {step?<><div className="controls">
  <button disabled={!i} onClick={()=>jump(i-1)}>Previous step</button>
  <button disabled={i+1>=data.steps.length} onClick={()=>jump(i+1)}>Next step</button>
  <input type="range" aria-label="Replay step" min={0} max={data.steps.length-1} value={i} onChange={e=>jump(+e.target.value)}/>
 </div>
 <p aria-live="polite">{i+1}/{data.steps.length} · {step.event==='line'?'Before line':'Leaving scope at line'} {step.line}</p>
 <pre>{source.split('\n')[step.line-1]}</pre><VariablesList values={step.values}/>
 </>:<p>No captured step. Choose an executable line in main.py.</p>}
 {data.limited&&<small>Some observations were omitted to keep the preview small.</small>}
 <details><summary>Final variables and tensor shapes</summary><VariablesList values={data.variables}/>
 {data.layers.map(([layer,x,y],i)=><p key={i}>{i+1} · {layer} · {x} → {y}</p>)}</details>
 {data.frames.map((f,i)=><FrameView frame={f} key={i}/>)}
 <details><summary>Training curves</summary><Curves points={data.metrics}/></details>
 <p>CSV preview check · {data.csv} Use Test for the task rules.</p>
 </>
}
export function LabInspector({id,source,project,busy,setBusy}:{id:string;source:string;project:Project;busy:boolean;setBusy:(v:boolean)=>void}){
 const [line,breakAt]=useState('')
 const [state,save]=useState<{key:string;data?:Replay;message:string}>()
 const [running,run]=useState(false)
 const key=()=>JSON.stringify([snapshot(source,project),project.mode,project.notebook,line])
 const count=source.split('\n').length
 async function inspect(){
   setBusy(true);run(true);save(undefined)
   try{
     const r=await request({action:'replay',project:id,source,files:project.files,mode:project.mode,line:Number(line)})
     save({key:key(),data:r.replay,message:r.status==='ok'?'':r.message||r.output?.slice(-900)||'Replay stopped.'})
   }finally{run(false);setBusy(false)}
 }
 return <div className="lab-inspector">
  <p>Runs trusted main.py and helpers in a temporary project with fresh data. Notebook cells run together as one script. Previous files and live variables stay separate. No marks or saved history.</p>
  <small>Capture up to 80 steps from the first 100,000 main.py trace events, 10 locals per step, 45 final variables, 60 layer calls, four DataFrames and 300 report values. Large values show samples. To graph training, call report("loss", float(loss), 0, direction="min") once per epoch.</small>
  <label>Breakpoint line in main.py (blank for all)<input type="number" min="1" max={count} value={line} onChange={e=>breakAt(e.target.value)}/></label>
  <button disabled={busy||!source.trim()||!!line&&(!Number.isInteger(+line)||+line<1||+line>count)} onClick={inspect}>Run for inspection</button>
  {running&&<span role="status"> Collecting steps…</span>}
  {state&&<><button onClick={()=>save(undefined)}>Clear inspection</button>
    {state.key!==key()?<p>Draft or breakpoint changed. Run for inspection again.</p>:<>
      {state.message&&<pre role="alert">{state.message}</pre>}
      {state.data&&<Results data={state.data} source={source}/>}
    </>}</>}
 </div>
}
