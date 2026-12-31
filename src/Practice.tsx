import {WorkedSolution} from './WorkedSolution'
import {useRef,useState,useEffect,useMemo} from 'react'
import {alternative,blocks,blockFor,category,draw,evidence,examined,priorities,sessions,type Question,type Mix,type Task} from './practicePlan'
import {categories} from './mix.mjs'
import {CsvPreview} from './CsvPreview'
import {LessonText} from './LessonText'
import {PythonEditor} from './PythonEditor'
import {request} from './Runner'
import {practicalEvidence} from './alignment'
import type {Review} from './study'
import {formulas,inRetest} from './notebookData'
import './practice.css'

type Props={
 items:Question[];values:Map<string,string>;reviews:Review[];edit:(key:string,value:string)=>void
 close:()=>void;review:(entry:Review)=>void;problem:(url:string)=>void;lesson:(anchor:string)=>void
 busy:boolean;setBusy:(busy:boolean)=>void;status:string
}
export default function Practice({items,values,reviews,edit,close,review,problem,lesson,busy,setBusy,status}:Props){
 const dialog=useRef<HTMLDialogElement>(null)
 useEffect(()=>{dialog.current?.showModal()},[])
 const history=sessions(values)
 const [key,select]=useState('')
 const [filter,search]=useState('')
 const [output,show]=useState<Record<string,{text:string;plot?:string;csv?:string}>>({})
 const preview=useMemo(()=>Object.fromEntries(['Mixed','Written','Calculation','Coding','Single coding'].map(mode=>[mode,draw(mode,items,values,reviews)])),[history.length])
 const minutes=(m:Mix)=>m.tasks.reduce((sum,t)=>sum+(lookup(t.id)?.minutes??0),0)
 const active=history.find(h=>h.key===key)
 const draft=history.find(h=>!h.mix.done)
 const tasks=history.flatMap(h=>h.mix.tasks)
 const seen=(id:string)=>examined(id,values,reviews)||tasks.some(t=>t.id===id)
 const lookup=(id:string)=>items.find(q=>q.id===id)!
 function change(k:string){select(k);show({});dialog.current?.scrollTo(0,0)}
 function save(id:string,mix:Mix){edit(id,JSON.stringify(mix))}
 function open(q:Question){close();problem(q.url)}
 function learn(anchor:string){close();lesson(anchor)}
 function actions(id:string){
   if(!lookup(id))return <p>{id} is unavailable in this edition.</p>
   const correction=reviews.find(r=>r.problemId===id&&r.due)
   const b=blockFor(id),other=alternative(id,items,seen)
   return <div className="controls">
     {correction?<button onClick={()=>{close();review(correction)}}>Retry {id} in Review</button>:
       <button onClick={()=>open(lookup(id))}>Review {id}</button>}
     {b&&<button onClick={()=>learn(b.anchor)}>Refresher and example · {b.title}</button>}
     {other&&<button onClick={()=>open(other)}>Try {other.id} · {other.title}{seen(other.id)?' (repeat)':''}</button>}
   </div>
 }
 const ranked=priorities(reviews)
 const correction=ranked[0]
 const unresolved=reviews.filter(r=>r.due)
 const needs=tasks.filter((t,i)=>t.rating==='Review'&&tasks.findIndex(x=>x.id===t.id&&x.rating)===i)
 const state=(id:string)=>evidence(id,reviews,tasks,values)
 const relevant=[...new Set([...unresolved.map(r=>r.problemId),...needs.map(t=>t.id),'D05.2','D05.3','D10.2','D14.2'])].filter(id=>formulas[id]&&!inRetest(values,id))
 const mix=active?.mix
 const repeat=(t:Task)=>t.repeat||examined(t.id,values,reviews)
 function patch(i:number,fields:Partial<Task>){
   if(mix)save(key,{...mix,tasks:mix.tasks.map((t,j)=>j===i?{...t,...fields}:t)})
 }
 async function run(t:Task){
   setBusy(true)
   try{
    const result=await request({action:'run',project:'mixed-practice',scratch:key.slice(7)+'-'+t.id.replace('.','-'),source:t.answer,mode:'quick'})
    show(old=>({...old,[t.id]:{text:result.message||result.output||result.status,plot:result.plot,csv:result.csv}}))
   }finally{setBusy(false)}
 }
 return <dialog ref={dialog} className="practice-hub" aria-label="Practice and readiness" onCancel={e=>{e.preventDefault();if(!busy)close()}}>
   <div className="controls">
    {mix&&<button disabled={busy} onClick={()=>change('')}>Practice overview</button>}
    <button disabled={busy} onClick={close}>Close practice</button>
    <small role="status">{status}</small>
   </div>
   {mix?<><h2>{mix.done?'Review your decisions':'Blind practice'}</h2>
     <small>{minutes(mix)} min estimated</small><p>{mix.done?'Compare each response with the rubric. Your self-checks stay separate from lesson marks.':'Write down why your method fits before solving. Save and leave at any point. Submitting freezes your work and reveals the reference solutions.'}</p>
     {mix.tasks.map((t,i)=>{
      const q=lookup(t.id)
      if(!q)return <section key={t.id}><h3>{t.id} · Retired exercise</h3><p>{t.reason}</p><pre>{t.answer||"Skipped"}</pre></section>
      return <section key={t.id}>
       <h3>{mix.done?q.id+' · '+q.title:'Question '+(i+1)}{(mix.done?t.repeat:repeat(t))?' · Previously encountered':''}</h3>
       <p><LessonText text={q.prompt}/></p>
       {mix.done?<>
        <h4>Your reasoning and response</h4><p>{t.reason||'No method recorded'}</p><pre>{t.answer||'Skipped'}</pre>
        <h4>Reference solution</h4><WorkedSolution text={q.lesson.solution} mistake={q.lesson.mistake}/>
        <ul>{q.rubric.map(c=><li key={c.id}><LessonText text={c.criterion}/></li>)}</ul>
        <label>Self-check for question {i+1}<select value={t.rating??''} onChange={e=>patch(i,{rating:e.target.value as Task['rating']||undefined})}>
         <option value="">Pending</option><option value="Review">Needs review</option>
         {t.answer.trim()&&<option value="Solved">Solved{t.help?' with help':''}</option>}
         {!(t.rating==='Transfer'?t.repeat:repeat(t))&&!t.help&&t.answer.trim()&&t.reason.trim()&&<option value="Transfer">Unfamiliar, correct on every criterion and unaided</option>}
        </select></label>
        {t.rating==='Review'&&<label>Error category<select value={t.category??''} onChange={e=>patch(i,{category:e.target.value||undefined})}><option value="">Choose a category</option>{categories.map(c=><option key={c}>{c}</option>)}</select></label>}
        {actions(t.id)}
       </>:<>
        <label>Why this approach? <textarea rows={2} maxLength={30000} value={t.reason} onChange={e=>patch(i,{reason:e.target.value})}/></label>
        {q.type==='code'?<>
         <PythonEditor aria-label="Python response" rows={10} disabled={busy} maxLength={30000} value={t.answer} onChange={e=>{patch(i,{answer:e.target.value});show({...output,[t.id]:{text:''}})}}/>
         <button disabled={busy||!t.answer.trim()} onClick={()=>run(t)}>Run scratch code</button>
         {busy&&<button onClick={()=>void request({action:'stop'})}>Stop scratch code</button>}
         <small>Each run starts a fresh Python process. Files stay with this question. Print results, draw a plot or write submission.csv to inspect your work. No automatic grading.</small>
         <pre aria-live="polite">{output[t.id]?.text}</pre>
         {output[t.id]?.plot&&<img style={{maxWidth:'100%'}} alt="Scratch figure" src={'data:image/png;base64,'+output[t.id].plot}/>}
         {output[t.id]?.csv&&<CsvPreview csv={output[t.id].csv!}/>}
        </>:<label>Your response<textarea rows={5} maxLength={30000} value={t.answer} onChange={e=>patch(i,{answer:e.target.value})}/></label>}
        <label><input type="checkbox" checked={t.help} onChange={e=>patch(i,{help:e.target.checked})}/> I used help or recognized this problem</label>
       </>}
      </section>
     })}
     {!mix.done&&<button disabled={busy} onClick={()=>{
       if(mix.tasks.some(t=>!t.answer.trim())&&!confirm('Freeze this set with unanswered questions?'))return
       save(key,{...mix,tasks:mix.tasks.map(t=>({...t,repeat:repeat(t)})),done:true});dialog.current?.scrollTo(0,0)
     }}>{mix.tasks.length===1?'Submit and reveal solution':'Submit and reveal all three'}</button>}
   </>:<>
    <h2>Practice and readiness</h2>
    <h3>What to try next</h3>
    {correction?<><p>{correction.id} · {correction.open.length?correction.open.length+' unresolved attempt(s), '+correction.failed+' failed skill checks. Rebuild the first missing step, then try a different application.':'You used help and have no independent pass recorded yet. Cover the example and rebuild it.'}</p>{actions(correction.id)}</>:
     needs.length?<><p>You marked this mixed response for review.</p>{actions(needs[0].id)}</>:<p>No outstanding corrections recorded. Choose a fresh mix to see which methods you can select without a chapter heading.</p>}
    <details><summary>Readiness diagnostic · two Core and two enrichment problems · {['D04.P7','D07.P4','D09.P5','D14.P9'].reduce((sum,id)=>sum+lookup(id).minutes,0)} min</summary>
      <p>D09.P5 and D14.P9 count towards completion. D04.P7 and D07.P4 are optional. Choose your method first, solve without notes, then explain which assumption could change your answer. These use the existing lesson grades.</p>
      {[
        ['D04.P7','What information would a genuinely new observation add?'],
        ['D07.P4','Can you reach the same conclusion by starting at the goal?'],
        ['D09.P5','Can a threshold separate two identical scores?'],
        ['D14.P9','What if one component receives zero total weight?']
      ].map(([id,prompt])=><div key={id}>
        <button onClick={()=>open(lookup(id))}>{id} · {lookup(id).minutes} min</button> {state(id)}
        <details><summary>After solving</summary><p>{prompt}</p></details>
      </div>)}
    </details>
    <h3>Blind practice</h3>
    <p>Choose a single coding problem or a three-question set. Times are estimates. New items come first. Previously attempted items are marked. Each set and your drafts stay in local backups. These checks never change course grades.</p>
    {draft?<button onClick={()=>change(draft.key)}>Resume set {draft.mix.order}</button>:
     <div className="set-options">{Object.entries(preview).map(([mode,plan])=><div key={mode}><button onClick={()=>{
       const id='v1/mix/'+crypto.randomUUID()
       save(id,{...plan,order:(history[0]?.mix.order??0)+1,tasks:plan.tasks.map(t=>({...t,repeat:t.repeat||seen(t.id)}))});change(id)
     }}>{mode==='Single coding'?'One coding problem':mode+' set'}</button> <small>{minutes(plan)} min</small></div>)}</div>}
    {history.filter(h=>h.mix.done).map(h=><button key={h.key} onClick={()=>change(h.key)}>Review set {h.mix.order} · {h.mix.mode}</button>)}
    <details><summary>Patterns in unresolved errors · {unresolved.length+needs.length}</summary>
     <p>Correct suggested categories in the original Review panel. Original submissions are preserved.</p>
     {[...categories,'Unclassified'].map(c=>{
       const group=unresolved.filter(r=>category(r)===c)
       const ids=[...group.map(r=>r.problemId),...needs.filter(t=>(t.category||'Unclassified')===c).map(t=>t.id)]
       return ids.length?<section key={c}><h4>{c} · {ids.length}</h4>
        {group.some(r=>!r.category)&&<small>Includes suggested classifications</small>}
        {[...new Set(ids)].map(id=><div key={id}>{actions(id)}</div>)}</section>:null
     })}
    </details>
    <details><summary>Concept evidence · {blocks.length} lesson sections</summary>
     <p>Each label describes just the exercise beside it. Transfer requires a first encounter, recorded reasoning and an explicit unaided self-check against the solution. A section is never certified by one answer.</p>
     <label>Find a concept<input value={filter} onChange={e=>search(e.target.value)}/></label>
     {blocks.filter(b=>[b.anchor,b.title,...b.topics,...b.problems].join(' ').toLowerCase().includes(filter.trim().toLowerCase())).map(b=>
       <details key={b.anchor}><summary>{b.anchor} · {b.title}</summary>
        {b.problems.map(id=><p key={id}><button onClick={()=>open(lookup(id))}>{id} · {lookup(id).title}</button> {state(id)}</p>)}
       </details>)}
    </details>
    <details><summary>Before an official mock</summary>
      <p>{unresolved.length} unresolved course corrections. {needs.length} mixed responses need another look. No official score is predicted.</p>
      {ranked.filter(r=>r.open.length&&lookup(r.id)).slice(0,5).map(r=><button key={r.id} onClick={()=>open(lookup(r.id))}>{r.id} · {r.failed} missed retries</button>)}
      {Object.keys(practicalEvidence).map(id=><p key={id}>{id} · {state(id)} · {values.get('v1/evidence/'+id)?.startsWith('checked\n')?'rebuild self-checked':'rebuild evidence pending'}</p>)}
      <details><summary>Review relevant formulas before you start</summary>{relevant.map(id=><p key={id}>{id} · <LessonText text={formulas[id]}/></p>)}</details>
      {['Check the official instructions, permitted resources and deadline.','Verify the backup and run Offline lab setup.','Run a tiny program from a clean kernel and reopen an exported file.','Close notes, references and AI tools before starting.'].map(text=><label key={text}><input type="checkbox"/> {text}</label>)}
    </details>
   </>}
 </dialog>
}
