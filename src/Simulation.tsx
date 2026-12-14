import {useEffect,useRef,useState} from 'react'
import type {Problem} from './contracts'
import {Runner,stopRun} from './Runner'
import {labs} from './labs'
import {divider,submittedSource} from './Experiments'

export type SimulationRecord={
  version:1; day:string; deadline:number; finishedAt?:number; answers:Record<string,string>
  source?:string; workspace?:string; runs?:string; credit?:Record<string,Record<string,number>>
}
type Question=Problem&{title:string;lesson:{solution:string;mistake:string;starter?:string}}
export function Simulation({initial,questions,save,exit,grade}:{
  initial:SimulationRecord; questions:Question[]; save:(record:SimulationRecord)=>void; exit:()=>void
  grade:(id:string,state:SimulationRecord,source:string)=>void
}){
  const [record,setRecord]=useState(initial)
  const [now,setNow]=useState(Date.now())
  const [busy,setBusy]=useState(false)
  const labsHere=questions.filter(q=>labs[q.id])
  const [task,choose]=useState(labsHere[0]?.id)
  const current=useRef(record)
  const source=record.source??labsHere.map(q=>'# '+q.id+'\n'+q.lesson.starter).join(divider)
  function commit(fields:Partial<SimulationRecord>){
    const next={...current.current,...fields}
    current.current=next
    setRecord(next)
    save(next)
    return next
  }
  function edit(fields:Partial<SimulationRecord>){
    if(!current.current.finishedAt&&Date.now()<current.current.deadline) commit(fields)
  }
  function finish(){
    if(current.current.finishedAt) return
    if(labsHere.length) void stopRun()
    commit({finishedAt:Math.min(Date.now(),current.current.deadline)})
  }
  useEffect(()=>{
    function tick(){
      setNow(Date.now())
      if(Date.now()>=current.current.deadline) finish()
    }
    tick()
    const timer=window.setInterval(tick,1000)
    return ()=>clearInterval(timer)
  },[])
  const finished=!!record.finishedAt||now>=record.deadline
  const seconds=Math.max(0,Math.ceil((record.deadline-now)/1000))
  const remaining=[Math.floor(seconds/3600),Math.floor(seconds%3600/60),seconds%60].map(n=>String(n).padStart(2,'0')).join(':')
  const snapshot=submittedSource(source,record.workspace)
  const max=questions.flatMap(q=>q.rubric).reduce((n,r)=>n+r.max,0)
  const scored=Object.values(record.credit??{}).flatMap(c=>Object.values(c)).reduce((n,x)=>n+x,0)
  return <main className="mock-session">
    <h1>{record.day} · {labsHere.length?'Practical':'Theory'} simulation</h1>
    {!finished?<><p role="status">Time remaining: {remaining}</p>
      <p>Only simulation drafts are available. Submit any unfinished work before leaving.</p>
      {questions.map(q=><section key={q.id}><h2>{q.id} · {q.title}</h2><p>{q.prompt}</p>
        <label>Answer for {q.id}<textarea value={record.answers[q.id]??''}
          onChange={e=>edit({answers:{...current.current.answers,[q.id]:e.target.value}})}/></label>
      </section>)}
      {task&&<section>
        <label>Shared simulation project <select value={task} disabled={busy} onChange={e=>choose(e.target.value)}>
          {labsHere.map(q=><option key={q.id} value={q.id}>{q.id} · {q.title}</option>)}
        </select></label>
        <Runner key={task} simulation id={task} source={source} edit={source=>edit({source})}
          workspace={record.workspace} update={workspace=>edit({workspace})}
          history={record.runs} save={runs=>edit({runs})} busy={busy} setBusy={setBusy}/>
      </section>}
      <button onClick={()=>{if(confirm('Submit this simulation, including any unfinished answers?')) finish()}}>Submit simulation</button>
    </>:<>
      <p>Simulation submitted. Your answers are frozen. Score each criterion to send missed marks to Review.</p>
      <h2>Marks recorded · {scored} / {max}</h2>
      {labsHere.length>0&&<details><summary>Submitted project</summary><pre>{snapshot}</pre></details>}
      {questions.map(q=><section key={q.id}><h2>{q.id} · {q.title}</h2><p>{q.prompt}</p>
        <h3>Your answer</h3><blockquote>{record.answers[q.id]||'No written answer submitted.'}</blockquote>
        <details><summary>Reference and marking criteria</summary><p>{q.lesson.solution}</p><p>Common mistake: {q.lesson.mistake}</p>
          {q.rubric.map(c=><label key={c.id}>{c.criterion} <select value={record.credit?.[q.id]?.[c.id]??''} onChange={e=>{
            const marks={...record.credit?.[q.id],[c.id]:Number(e.target.value)}
            const next=commit({credit:{...record.credit,[q.id]:marks}})
            if(q.rubric.every(r=>r.id in marks)) grade(q.id,next,snapshot)
          }}>
            <option value="" disabled>Choose marks</option>
            {Array.from({length:c.max+1},(_,i)=><option key={i} value={i}>{i} / {c.max}</option>)}
          </select></label>)}
        </details>
      </section>)}
      <button onClick={exit}>Return to lessons</button>
    </>}
  </main>
}
