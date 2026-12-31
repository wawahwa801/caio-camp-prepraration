import {WorkedSolution} from './WorkedSolution'
import {CsvPreview} from './CsvPreview'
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
  help?:Record<string,boolean>; artifact?:Record<string,string>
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
  const [verified,verify]=useState<Record<string,boolean>>({})
  const reports:Record<string,[number,number]>={'D12.5':[100,100],'D19.5':[250,350],'D23.5':[200,200]}
  function bundle(id:string){
    const [min,max]=reports[id]
    const count=record.answers[id]?.trim().split(/\s+/).filter(Boolean).length??0
    const csv=submission&&sameProject(submission,source,project)
    return <p>Report · {count} words {count<min||count>max?'· Check requested length':''} · {csv?(submission.matchesSample?'CSV matches the sample exactly. Verify your model output':'Matching submission.csv saved'):record.artifact?.[id]?.trim()?'External artifact declared':'Artifact missing'}. Verify the results and reproduction steps yourself. File format alone cannot establish model quality.</p>
  }
  function issue(q:Question){
    const id=q.id
    const issues=[]
    if(labs[id])issues.push(labIssue(runs,id,source,project,starter))
    if(!labs[id]||reports[id])issues.push(writtenIssue(record.answers[id]??'',q.prompt))
    if(reports[id]&&!(submission&&sameProject(submission,source,project))&&
       (id==='D12.5'||!record.artifact?.[id]?.trim()))issues.push('Save a matching CSV or identify the required artifact.')
    return issues.filter(Boolean).join(' ')
  }
  const submitted=(q:Question)=>!issue(q)&&(!reports[q.id]||verified[q.id])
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
    if(!sameProject(submission,source,project)&&!confirm('Score the older frozen CSV? It came from a different project version.'))return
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
  const confirmed=record.confirmed??Object.fromEntries(questions.map(x=>[x.id,x.rubric.every(r=>record.credit?.[x.id]?.[r.id]!==undefined)]))
  const completed=questions.filter(q=>(!record.confirmed||record.confirmed[q.id])&&q.rubric.every(c=>record.credit?.[q.id]?.[c.id]!==undefined)).length
  return <main className="mock-session">
    <h1>{record.day} · {labsHere.length?'Practical':'Theory'} simulation</h1>
    {!finished?<><p role="timer" aria-live="off">Time remaining: {remaining}</p>
      {['D19','D23'].includes(record.day)&&<p>Local Test uses {record.day==='D19'?'the text pipeline and a saved model.joblib. Compare three controlled runs in your report':'the sensor dataset'}. Other paper routes require separate manual verification and cannot pass this local Test.</p>}
      <p>Only simulation drafts are available. Submit any unfinished work before leaving.</p>
      <p>These checks verify submission evidence. Judge correctness and reasoning against the rubric after submission.</p>
      {questions.map(q=><section key={q.id}><h2>{q.id} · {q.title}</h2><p><LessonText text={q.prompt}/></p>
        <Diagnostic id={q.id}/>{!labs[q.id]&&<p>{guidance(q.id)}</p>}<label>Answer for {q.id}<textarea value={record.answers[q.id]??''}
          onChange={e=>edit({answers:{...current.current.answers,[q.id]:e.target.value}})}/></label>
        {reports[q.id]&&<>{bundle(q.id)}{q.id!=='D12.5'&&<label>Alternative model or prediction file and verification result
          <input value={record.artifact?.[q.id]??''} onChange={e=>edit({artifact:{...record.artifact,[q.id]:e.target.value}})}/></label>}</>}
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
          {!sameProject(submission,source,project)&&<p role="alert">This frozen CSV came from an earlier project version. Scoring uses that file.</p>}
          <details><summary>Code that produced the frozen CSV ({submission.project?.mode??'quick'})</summary>
            <p>{sameProject(submission,source,project)?'Matches submitted project':'Different from submitted project'}</p>
            <pre>{submittedSource(submission.source,JSON.stringify(submission.project))}</pre>
          </details>
          <><CsvPreview csv={submission.csv!} matchesSample={submission.matchesSample}/><a download="submission.csv" href={'data:text/csv;charset=utf-8,'+encodeURIComponent(submission.csv!)}>Download frozen CSV</a></>
          {record.holdout===undefined?<button disabled={busy} onClick={scoreSubmission}>Score frozen submission</button>:
            <p>Final holdout macro F1 · {record.holdout.toFixed(4)} · Separate from rubric marks</p>}
          {error&&<pre role="alert">{error}</pre>}
        </>:<p>No successful CSV export was saved. Score the method using the rubric.</p>}
      </section>}
      {labsHere.length>0&&<details><summary>Submitted project</summary><pre>{snapshot}</pre></details>}
      <p>These checks verify submission evidence. Judge correctness and reasoning against the rubric after submission.</p>
      {questions.map(q=><section key={q.id}><h2>{q.id} · {q.title}</h2><p><LessonText text={q.prompt}/></p>
        <Diagnostic id={q.id} go={exit}/><h3>Your answer</h3><blockquote>{record.answers[q.id]||'No written answer submitted.'}</blockquote>
        {reports[q.id]&&<>{bundle(q.id)}<p>{record.artifact?.[q.id]}</p></>}
        <details><summary>Reference and marking criteria</summary><p>{markingGuide}</p><WorkedSolution text={q.lesson.solution} mistake={q.lesson.mistake}/>
          {q.rubric.map(c=><label key={c.id}><LessonText text={c.criterion}/> <select value={record.credit?.[q.id]?.[c.id]??''} onChange={e=>{
            const marks={...record.credit?.[q.id],[c.id]:Number(e.target.value)}
            commit({credit:{...record.credit,[q.id]:marks},confirmed:{...confirmed,[q.id]:false}})

          }}>
            <option value="" disabled>Choose marks</option>
            {Array.from({length:c.max+1},(_,i)=><option key={i} value={i}>{i} / {c.max}</option>)}
          </select></label>)}
          <label><input type="checkbox" checked={!!record.help?.[q.id]} disabled={!!record.help?.[q.id]} onChange={()=>commit({help:{...record.help,[q.id]:true},confirmed:{...confirmed,[q.id]:false}})}/> I used help on {q.id}</label>
          {record.help?.[q.id]&&<p>Confirm your marks to record assisted work. Use a fresh lesson retest for independent credit.</p>}
          {reports[q.id]&&<label><input type="checkbox" checked={!!verified[q.id]} onChange={e=>verify({...verified,[q.id]:e.target.checked})}/> I checked the reported results against the saved artifact and verified the required tests and explanation.</label>}
          {!!issue(q)&&<p>{issue(q)} Full credit requires submission evidence. You can assign missing marks and send it to Review.</p>}
          <button disabled={!q.rubric.every(c=>record.credit?.[q.id]?.[c.id]!==undefined)||(full(q)&&!submitted(q))}
            onClick={()=>{if(!full(q)||submitted(q))grade(q.id,commit({confirmed:{...confirmed,[q.id]:true}}),snapshot)}}>
            {q.rubric.every(c=>record.credit?.[q.id]?.[c.id]===c.max)?'Confirm done':'Send to error log'}
          </button>
          {record.confirmed?.[q.id]&&<p role="status">Assessment confirmed</p>}
        </details>
      </section>)}
      <button disabled={busy} onClick={()=>exit()}>Return to lessons</button>
    </>}
  </main>
}
