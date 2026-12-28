import {CsvPreview} from '../../CsvPreview'
import {useState,type ReactNode} from 'react'
import {PythonEditor} from '../../PythonEditor'
import {request,stopRun} from '../../Runner'
import type {DemoControls} from '../TeachingBlocks'
import type {Result} from '../../Experiments'

const scratch=new Map<string,string>()
export function clearChecks(el:Element|null){
 el?.querySelectorAll('.transfer textarea').forEach(field=>scratch.delete(field.getAttribute('aria-label')??''))
}
export function Check({ask,children}:{ask:string;children:ReactNode}){
 return <div className="transfer"><b>Try independently</b><p>{ask}</p>
 <textarea defaultValue={scratch.get(ask)} onChange={e=>scratch.set(ask,e.target.value)} aria-label={ask} placeholder="Ungraded · copy your reasoning into Notes before leaving"/>
 <details><summary>Compare reasoning</summary>{children}</details></div>
}
export function Slider({name,value,min=0,max,set}:{name:string;value:number;min?:number;max:number;set:(n:number)=>void}){
 return <label>{name} · {value}<input type="range" min={min} max={max} value={value} onChange={e=>set(+e.target.value)}/></label>
}
export function Toggle({name,value,set}:{name:string;value:boolean;set:(n:boolean)=>void}){
 return <button aria-pressed={value} onClick={()=>set(!value)}>{name} · {value?'on':'off'}</button>
}
export function Lab({controls,id,sample}:{controls:DemoControls;id:string;sample:string}){
 const {states,setBusy,busy}=controls
 const delivery=id==='delivery'
 const [state,render]=useState(()=>states.get(id)??{source:'',prediction:'',observation:''})
 function patch(data:Partial<typeof state>){
   const next={...state,...data}
   states.set(id,next);render(next)
 }
 const result=state.result
 async function run(score=false){
   setBusy(true)
   try{
    const response:Result=await request({action:score?'delivery-score':'run',project:id,mode:'quick',source:score?result!.csv!:state.source})
    patch({result:score?{...result!,holdout:response.holdout,message:response.message}:response})
   }finally{setBusy(false)}
 }
 return <div className="stage-lab">
 <h4>Independent Python practice</h4>
 <p>Use the local Python runner. A run starts a fresh process. Scratch work lasts until reload. Download your work before leaving.</p>
 <PythonEditor aria-label={id+' Python'} rows={10} value={state.source} disabled={busy} onChange={e=>patch({source:e.target.value,result:undefined})}/>
 <button disabled={busy||!state.source.trim()} onClick={()=>run()}>Run practice</button>
 {busy&&<button onClick={()=>void stopRun()}>Stop practice</button>}
 <a download={id+'.py'} href={'data:text/plain;charset=utf-8,'+encodeURIComponent(state.source)}>Download script</a>
 {result&&<><pre>{result.output}{result.message}</pre>
 {result.plot&&<img alt="Residuals by prediction, time and district" src={'data:image/png;base64,'+result.plot}/>}
 {delivery&&result.csv&&<><CsvPreview csv={result.csv}/><a download="submission.csv" href={'data:text/csv;charset=utf-8,'+encodeURIComponent(result.csv)}>Download submission</a>
 <button disabled={busy} onClick={()=>run(true)}>Evaluate final CSV</button>
 {result.holdout!==undefined&&<p>Held-out MAE · {result.holdout.toFixed(3)} min</p>}</>}</>}
 <details><summary>Reveal worked Python</summary><pre>{sample}</pre>
 <button disabled={busy} onClick={()=>{if(!state.source||confirm('Replace your practice draft?'))patch({source:sample,result:undefined})}}>Load worked code</button></details>
 </div>
}
