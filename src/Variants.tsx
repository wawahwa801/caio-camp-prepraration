import {useEffect,useRef,useState} from 'react'
import {request,stopRun} from './Runner'
import {PythonEditor} from './PythonEditor'

const brief:Record<string,[string,string,string]>={
 D12:['Regression warm-up','warmup','Build a median baseline then compare a linear pipeline on chronological folds.'],
 D19:['Image classification','images','Classify synthetic 8 × 8 grayscale strips. Columns p0…p63 are row-major pixels from 0 to 255. Labels are 0 horizontal and 1 vertical. Split 96 training images before fitting class means. Save centroids.npy with shape (2,64), reload and classify the 24 test images by nearest mean. Output ID,label in template order. Report validation accuracy and one failure mode.'],
 D23:['Delivery challenge','trip-paper','Compare a linear and a tree pipeline on expanding windows. Diagnose residuals and reproduce the final export.'],
 D26:['Fresh written set','written','Show all assumptions and intermediate steps.']
}
const starter=`import pandas as pd
import numpy as np
train = pd.read_csv('train.csv')
test = pd.read_csv('test.csv')
out = pd.read_csv('sample_submission.csv')
assert test.ID.equals(out.ID)
print(train.shape, test.shape, train.columns)
# Fit using training rows only. Fill out in template order.
# out.to_csv('submission.csv', index=False)`
export type Paper={day:string;deadline:number;finished?:number;questions:string[];rubric:string[];answer:string;source:string;output?:string;csv?:string;checkpoint?:string;score?:number;submittedCode?:string}
export function papers(values:Map<string,string>){
 return Array.from(values).filter(([k])=>k.startsWith('v1/variant/')).map(([,v])=>JSON.parse(v) as Paper).sort((a,b)=>b.deadline-a.deadline)
}
function questions(day:string,n:number){
 const intro=brief[day][2]
 if(day==='D26')return [
 'Differentiate (w − '+n+')² + w², locate the minimum and check curvature.',
 'Among '+(10*n)+' readings, '+n+' are faults. All faults and 3 normal readings trigger an alert. Reverse the conditioning and quantify false alarms.',
 'Give an explicit feature map for K(x,z) = ('+n+' + xz)². Prove it is positive semidefinite.',
 'S→G costs '+(n+4)+', S→A costs 1 and A→G costs '+n+'. Compare BFS and uniform cost. Give an admissible heuristic and justify it.',
 'A classifier has '+(n+4)+' true positives, 3 false positives and 2 misses. Compute precision, recall and F1. Defend a threshold change if misses cost ten times as much.',
 'A new device doubles every measured distance and drops one in '+n+' observations. Design a test for robustness of an RBF classifier. Derive a compensating kernel scale, discuss missingness and propose a leakage-free split.'
 ]
 return [intro,...(day==='D19'?[]:['Predict minutes for T1 through T8 in ID,minutes format, range 5–90. Training includes day, km and district. The post-arrival signature column is withheld to avoid leakage. Handle missing distances and new districts.']), 'Record a baseline, validation choices, error analysis, reproducibility steps and one risk to an affected group.']
}
type Props={values:Map<string,string>;edit:(k:string,v:string)=>void}
export function VariantMenu({day,values,edit,open,busy}:Props&{day:string;busy:boolean;open:(p:Paper)=>void}){
 const history=papers(values).filter(p=>p.day===day)
 const minutes=['D19','D26'].includes(day)?300:270
 const seen='v1/seen/'+day
 const [label,set]=useState('')
 const ids=values.get(seen)?.split('\n')??[]
 return <details className="variant-menu" key={day}><summary>Alternative practice and seen tasks</summary>
 {['D13','D26'].includes(day)&&<><p>Use a fresh official paper first. Record only a public task identifier after seeing it. Opening the Question Bank records no result.</p>
 <label>Official task ID<input maxLength={60} value={label} onChange={e=>set(e.target.value)}/></label>
 <button disabled={!label.trim()||ids.includes(label.trim())} onClick={()=>{edit(seen,[...ids,label.trim()].join('\n'));set('')}}>Mark seen</button>
 <p>Seen · {ids.join(', ')||'none'}</p></>}
 {brief[day]&&<><p>{brief[day][0]} · {minutes} min · {minutes===300?'full':'shortened'} · separate local attempt. Original grades stay unchanged.</p>
 <button disabled={busy} onClick={()=>{
   if(!confirm('Start '+minutes+' minutes now? Your deadline continues across reloads.'))return
   const next:Paper={day,deadline:Date.now()+minutes*60000,questions:questions(day,history.length+3),answer:'',source:day==='D26'?'':starter,
    rubric:day==='D26'?['Correct derivations','Verified calculations','Justified assumptions','Failure analysis']:['Valid split and baseline','Controlled comparison','Reproducible output','Risk and limitations']}
   edit(key(next),JSON.stringify(next));open(next)
 }}>Start {brief[day][0]}</button>
 {history.map((p,i)=><button key={p.deadline} disabled={busy} onClick={()=>open(p)}>Review {brief[day][0]} #{history.length-i} · {p.questions.length} tasks seen</button>)}</>}
 </details>
}
const key=(p:Paper)=>'v1/variant/'+p.day+'/'+p.deadline
export function Variant({paper,edit,exit}:{paper:Paper;edit:Props['edit'];exit:()=>void}){
 const ref=useRef(paper)
 const [now,time]=useState(Date.now()),[busy,set]=useState(false)
 const [notice,report]=useState('')
 const p=ref.current,[title,project]=brief[p.day]
 function save(fields:Partial<Paper>){
  ref.current={...ref.current,...fields}
  edit(key(p),JSON.stringify(ref.current))
 }
 function finish(){
  if(ref.current.finished)return
  if(project!=='written')void stopRun()
  save({finished:Math.min(Date.now(),p.deadline)})
 }
 useEffect(()=>{
  if(p.finished)return
  const tick=()=>{time(Date.now());if(Date.now()>=p.deadline)finish()}
  tick()
  const t=setInterval(tick,500)
  return ()=>clearInterval(t)
 },[p.finished])
 async function run(){
  set(true)
  try{
   const r=await request({project,action:p.finished?'variant-score':'run',source:p.finished?p.csv:p.source,mode:'quick',simulation:!p.finished,deadline:p.deadline})
   if(p.finished){if(r.holdout!==undefined)save({score:r.holdout});else report(r.message??'Scoring failed')}
   else if(!ref.current.finished&&Date.now()<p.deadline)save({output:((r.output??'')+' '+(r.message??'')).trim()||r.status,...(r.status==='ok'&&r.csv?{csv:r.csv,checkpoint:r.checkpoint,submittedCode:p.source}:{})})
  }finally{set(false)}
 }
 return <main className="mock-session">
 <h1>{p.day} · {title}</h1>
 {!p.finished&&<p role="timer">Seconds remaining · {Math.max(0,Math.ceil((p.deadline-now)/1000))}</p>}
 <ol>{p.questions.map(q=><li key={q}>{q}</li>)}</ol>
 <label>Attempt report<textarea readOnly={!!p.finished} value={p.answer} onChange={e=>{if(Date.now()<p.deadline)save({answer:e.target.value})}}/></label>
 {project!=='written'&&<>
 <PythonEditor className="code" aria-label="Variant Python" value={p.source} readOnly={!!p.finished} onChange={e=>{if(Date.now()<p.deadline)save({source:e.target.value})}}/>
 {!p.finished&&<button disabled={busy} onClick={run}>Run variant</button>}
 {busy&&!p.finished&&<button onClick={()=>void stopRun()}>Stop variant</button>}
 <pre>{p.output}</pre>
 {p.csv&&<><p>Last valid submission retained. {p.submittedCode!==p.source&&'Current code differs from the submitted run.'}</p>
 <a href={'data:text/csv;charset=utf-8,'+encodeURIComponent(p.csv)} download="submission.csv">Submission CSV</a>
 <a href={'data:text/plain;charset=utf-8,'+encodeURIComponent(p.submittedCode!)} download="submitted.py">Submitted script</a>
 {p.checkpoint&&<a href={'data:application/octet-stream;base64,'+p.checkpoint} download="centroids.npy">Image checkpoint</a>}
 {p.finished&&<button disabled={busy} onClick={run}>Score frozen submission</button>}</>}
 {p.score!==undefined&&<p>{project==='images'?'Accuracy':'MAE in minutes'} · {p.score.toFixed(4)}</p>}{notice}</>}
 {p.finished?<><h3>Frozen attempt · self-review</h3><ol>{p.rubric.map(r=><li key={r}>{r}</li>)}</ol>
 {project==='written'&&<details><summary>Compare reasoning after submission</summary>
 {(() => {
  const n=Number(p.questions[0].match(/− (\d+)/)?.[1])
  return <ol><li>Set 4w − {2*n} to zero. The minimum is {n/2} because the second derivative is 4.</li>
  <li>Fault given alert is {n}/{n+3}. The false-positive rate among normal readings is 3/{9*n}.</li>
  <li>Use features [{n}, √{2*n} x, x²]. Their dot product gives the kernel. Every Gram quadratic form is a squared norm.</li>
  <li>BFS takes one edge for cost {n+4}. Uniform cost takes two for {n+1}. Zero is an admissible lower bound.</li>
  <li>Precision {n+4}/{n+7}, recall {n+4}/{n+6}, F1 {2*n+8}/{2*n+13}. Compare ten times misses plus false positives on validation data.</li>
  <li>Doubling distances quadruples squared distances. Divide γ by four. Hold out entire devices, compare missingness across conditions and fit imputation only on training rows.</li></ol>
 })()}</details>}
 <button disabled={busy} onClick={exit}>Return to guide</button></>:<button onClick={()=>{if(confirm('Freeze this attempt now?'))finish()}}>Submit variant</button>}
 </main>
}
