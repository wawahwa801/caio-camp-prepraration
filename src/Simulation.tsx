import {Diagnostic} from './Diagnostic'
import {LessonText} from './LessonText'
import {markingGuide} from './curriculum/preparation'
import {useMemo,useEffect,useRef,useState} from 'react'
import type {Problem} from './contracts'
import {Runner,stopRun,request} from './Runner'
import {labs} from './labs'
import {labIssue,sameProject,writtenIssue,guidance} from './mockEvidence'
import {fresh,divider,submittedSource,type Entry} from './Experiments'

export type SimulationRecord={
  version:1; day:string; deadline:number; finishedAt?:number; answers:Record<string,string>
  confirmed?:Record<string,boolean>; source?:string; workspace?:string; runs?:string; holdout?:number; credit?:Record<string,Record<string,number>>
}
type Question=Problem&{title:string;lesson:{solution:string;mistake:string;starter?:string}}
export function Simulation({initial,questions,save,exit,grade}:{
  initial:SimulationRecord; questions:Question[]; save:(record:SimulationRecord)=>void; exit:(anchor?:string)=>void
  grade:(id:string,state:SimulationRecord,source:string)=>void
}){
  const [record,setRecord]=useState(initial)
  const [now,setNow]=useState(Date.now())
  const [busy,setBusy]=useState(false)
  const [error,setError]=useState('')
  const labsHere=questions.filter(q=>labs[q.id])
  const [task,choose]=useState(labsHere[0]?.id)
  const current=useRef(record)
  const starter=labsHere.map(q=>'# '+q.id+'\n'+q.lesson.starter).join(divider)
  const source=record.source??starter
  const project=useMemo(()=>record.workspace?JSON.parse(record.workspace):fresh,[record.workspace])
  const runs=useMemo<Entry[]>(()=>record.runs?JSON.parse(record.runs):[],[record.runs])
  const issue=(q:Question)=>labs[q.id]?labIssue(runs,q.id,source,project,starter):
    writtenIssue(record.answers[q.id]??'',q.prompt)
  const submitted=(q:Question)=>!issue(q)
  function full(q:Question){return q.rubric.every(c=>record.credit?.[q.id]?.[c.id]===c.max)}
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
  // Use the last successful export frozen with the mock, even after a later failed run.

  const submission=runs.find(e=>e.csv&&e.status==='ok'&&labsHere.some(q=>q.id===e.task))
  async function scoreSubmission(){
    if(!submission||!record.finishedAt||busy||record.holdout!==undefined) return
    setBusy(true)
    try {
      const result=await request({action:'score',project:submission.task,
        mode:submission.project?.mode??'quick',source:submission.csv})
      if(result.holdout===undefined){
        setError(result.message??result.output??'Unable to score the frozen CSV.')
      }else {
        setError('')
        commit({holdout:result.holdout})
      }
    }finally{setBusy(false)}
  }
  const max=questions.flatMap(q=>q.rubric).reduce((n,r)=>n+r.max,0)
  const scored=Object.values(record.credit??{}).flatMap(c=>Object.values(c)).reduce((n,x)=>n+x,0)
  const completed=questions.filter(q=>(!record.confirmed||record.confirmed[q.id])&&q.rubric.every(c=>record.credit?.[q.id]?.[c.id]!==undefined)).length
  return <main className="mock-session">
    <h1>{record.day} · {labsHere.length?'Practical':'Theory'} simulation</h1>
    {!finished?<><p role="timer" aria-live="off">Time remaining: {remaining}</p>
      <p>Only simulation drafts are available. Submit any unfinished work before leaving.</p>
      <p>These checks verify submission evidence. Judge correctness and reasoning against the rubric after submission.</p>
      {questions.map(q=><section key={q.id}><h2>{q.id} · {q.title}</h2><p><LessonText text={q.prompt}/></p>
        <Diagnostic id={q.id}/>{!labs[q.id]&&<p>{guidance(q.id)}</p>}<label>Answer for {q.id}<textarea value={record.answers[q.id]??''}
          onChange={e=>edit({answers:{...current.current.answers,[q.id]:e.target.value}})}/></label>
      </section>)}
      {task&&<section>
        <label>Shared simulation project <select value={task} disabled={busy} onChange={e=>choose(e.target.value)}>
          {labsHere.map(q=><option key={q.id} value={q.id}>{q.id} · {q.title}</option>)}
        </select></label>
        <Runner key={task} deadline={record.deadline} remaining={remaining} id={task} source={source} edit={source=>edit({source})}
          workspace={record.workspace} update={workspace=>edit({workspace})}
          history={record.runs} save={runs=>edit({runs})} busy={busy} setBusy={setBusy}/>
      </section>}
      <section aria-label="Submission checklist"><h2>Submission checklist</h2>
        <p>Partial submissions are allowed. For full lab credit, pass Test for each task on the final shared project.</p>
        <ul>{questions.map(q=><li key={q.id}>{q.id} — {issue(q)||(labs[q.id]?'Current project passed Test':'Response recorded')}</li>)}</ul>
        {!!labsHere.length&&<p>{!submission?'No saved CSV export.':sameProject(submission,source,project)?
          'CSV matches the current project.':'Last successful CSV is from a different project version. Export again to replace it.'}</p>}
      </section>
      <button onClick={()=>{if(confirm('Submit this simulation, including any unfinished answers?')) finish()}}>Submit simulation</button>
    </>:<>
      <p>Simulation submitted. Your answers are frozen. Score each criterion to send missed marks to Review.</p>
      <h2>{completed===questions.length?`Self-assessed total · ${scored} / ${max}`:`Self-assessment · ${completed} of ${questions.length} questions scored`}</h2>
      {labsHere.length>0&&<section>
        {submission?<><p>Last saved submission · {submission.dataset} · {submission.task}</p>
          <details><summary>Code that produced the frozen CSV ({submission.project?.mode??'quick'})</summary>
            <p>{sameProject(submission,source,project)?'Matches submitted project':'Different from submitted project'}</p>
            <pre>{submittedSource(submission.source,JSON.stringify(submission.project))}</pre>
          </details>
          <a download="submission.csv" href={'data:text/csv;charset=utf-8,'+encodeURIComponent(submission.csv!)}>Download frozen CSV</a>
          {record.holdout===undefined?<button disabled={busy} onClick={scoreSubmission}>Score frozen submission</button>:
            <p>Final holdout macro F1 · {record.holdout.toFixed(4)} · Separate from rubric marks</p>}
          {error&&<pre role="alert">{error}</pre>}
        </>:<p>No successful CSV export was saved. Score the method using the rubric.</p>}
      </section>}
      {labsHere.length>0&&<details><summary>Submitted project</summary><pre>{snapshot}</pre></details>}
      <p>These checks verify submission evidence. Judge correctness and reasoning against the rubric after submission.</p>
      {questions.map(q=><section key={q.id}><h2>{q.id} · {q.title}</h2><p><LessonText text={q.prompt}/></p>
        <Diagnostic id={q.id} go={exit}/><h3>Your answer</h3><blockquote>{record.answers[q.id]||'No written answer submitted.'}</blockquote>
        <details><summary>Reference and marking criteria</summary><p>{markingGuide}</p><p><LessonText text={q.lesson.solution}/></p><p>Common mistake: <LessonText text={q.lesson.mistake}/></p>
          {q.rubric.map(c=><label key={c.id}><LessonText text={c.criterion}/> <select value={record.credit?.[q.id]?.[c.id]??''} onChange={e=>{
            const marks={...record.credit?.[q.id],[c.id]:Number(e.target.value)}
            const confirmed=record.confirmed??Object.fromEntries(questions.map(x=>[x.id,x.rubric.every(r=>record.credit?.[x.id]?.[r.id]!==undefined)]))
            commit({credit:{...record.credit,[q.id]:marks},confirmed:{...confirmed,[q.id]:false}})

          }}>
            <option value="" disabled>Choose marks</option>
            {Array.from({length:c.max+1},(_,i)=><option key={i} value={i}>{i} / {c.max}</option>)}
          </select></label>)}
          {!submitted(q)&&<p>{issue(q)} Full credit requires submission evidence. You can assign missing marks and send it to Review.</p>}
          <button disabled={!q.rubric.every(c=>record.credit?.[q.id]?.[c.id]!==undefined)||(full(q)&&!submitted(q))}
            onClick={()=>{if(!full(q)||submitted(q))grade(q.id,commit({confirmed:{...record.confirmed,[q.id]:true}}),snapshot)}}>
            {q.rubric.every(c=>record.credit?.[q.id]?.[c.id]===c.max)?'Confirm done':'Send to error log'}
          </button>
          {record.confirmed?.[q.id]&&<p role="status">Assessment confirmed</p>}
        </details>
      </section>)}
      <button disabled={busy} onClick={()=>exit()}>Return to lessons</button>
    </>}
  </main>
}
