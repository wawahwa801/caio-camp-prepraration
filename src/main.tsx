import {Scratch} from './Scratch'
import {foundations} from './curriculum/foundations'
const MathPreview=lazy(()=>import('./NotePreview'))
import {LeakageOrder} from './LeakageOrder'
import {Planner,Priorities} from './Planner'
import {projectFor} from './labs'
import {divider,submittedSource} from './Experiments'
import {HandCalculation,CalculationCheck} from './curriculum/HandCalculation'
import {calculationSchema} from './curriculum/calculations'
import {Runner,request} from './Runner'
import type {SimulationRecord} from './Simulation'
import {lazy,Suspense,useMemo} from 'react'
const LabSetup=lazy(()=>import('./LabSetup'))
const Simulation=lazy(()=>import('./Simulation').then(m=>({default:m.Simulation})))
import {createRoot} from 'react-dom/client'
import {useState,useEffect,useRef} from 'react'
import {Clip,Passage,Quotes,ReviewPanel} from './StudyTools'
import {Search} from './Search'
import {retryDays,studyKey,gradedEntry,marksLost,type Review,type Entry} from './study'
import {BackupPanel} from './BackupPanel'
import {formulas,pages,titleOf} from './notebookData'
import {Notebook} from './Notebook'
import {startBackup} from './backup'
import {startRetake,store,localCopy} from './store'
import {days,lessons,readings,objectives,schedule,phases,mockDays,isPractice,studyIntro} from './course'
import type {EditorEvent} from './contracts'
import './style.css'

const items = days.flatMap(day=>day.blocks.map(({title,slug,problems})=>{
  const lesson=lessons.find(l=>l.problem.id===problems[0])!
  return {day,title,lesson,...lesson.problem,url:'#/day/'+day.id.slice(1)+'/'+slug+'/'+lesson.problem.id}
}))
const groups=new Set(items.flatMap(x=>x.projectId&&x.projectId!==x.id?[x.projectId]:[]))
function sharedSource(group:string,previous?:Map<string,string>){
  return items.filter(x=>x.projectId===group).map(x=>
    '# '+x.id+' · '+x.title+'\n'+(previous?.get(key(x.id,'Editor'))??x.lesson.starter)
  ).join(divider)
}
const first=items.find(x=>x.id==='D05.1')!
const sequence=items.filter(x=>!isPractice(x.id))
const tabs=['Learn','Editor','Solution','Notes','Review'] as const
type Tab=typeof tabs[number]
const key=(id:string,tab:Tab|'Project'|'Runs'|'Assessment')=>'v1/'+id+'/'+tab
const root=createRoot(document.getElementById('root')!)

async function start(){
  await startBackup()
  const {records}=await localCopy()
  const resume=records['v1/resume']
  const values=new Map<string,string>()
  const journal=new Map<string,Entry>()
  let damaged=false
  for(const [k,value] of Object.entries(records)){
    if(!k.startsWith('v1/study/')){
      values.set(k,value)
      continue
    }
    try {
      const entry:Entry=JSON.parse(value)
      if(studyKey(entry)!==k || (entry.kind!=='quote' && entry.kind!=='review')) throw Error()
      journal.set(k,entry)
    } catch { damaged=true }
  }
  for(const group of groups){
    const k=key(group,'Editor')
    if(!values.has(k)&&items.some(x=>x.projectId===group&&values.has(key(x.id,'Editor')))){
      values.set(k,sharedSource(group,values))
    }
  }
  if(!items.some(x=>x.url===location.hash)){
    const last=items.find(x=>x.url===resume)??first
    const target=resumeTarget(last,Array.from(journal.values()))
    history.replaceState(null,'',target.url)
  }
  let mock:SimulationRecord|undefined
  for(const day of mockDays){
    const key='v1/mock/'+day
    if(!records[key]) continue
    try{
      const parsed=JSON.parse(records[key])
      if(parsed.version!==1||parsed.day!==day||!Number.isFinite(parsed.deadline)||!parsed.answers) throw Error()
      if(!parsed.finishedAt) mock=parsed
    } catch{values.delete(key);damaged=true}
  }
  root.render(<App initial={values} journal={journal} damaged={damaged} initialMock={mock}/>)
}

type AssessmentRecord={hints:number; unlocked?:number; solutionViewed?:boolean;feedbackUsed?:boolean; attempts:{working?:string;decision?:'done'|'error';check?:string;id?:string;answer:string; code:string; assisted:boolean; surrendered:boolean; at:string; credit:Record<string,number>}[]}
function Assessment({values,solution,openSolution,check,item,answer,code,saved,save,onGrade,busy,setBusy}: {values:Map<string,string>;solution:boolean;openSolution:()=>void;check?:string;busy:boolean;setBusy:(v:boolean)=>void;onGrade:(a:AssessmentRecord['attempts'][number])=>void;item:typeof items[number];answer:string;code:string;saved?:string;save:(v:string)=>void}){
  const [record,setRecord]=useState<AssessmentRecord>(()=>{
    try { return saved?JSON.parse(saved):{hints:0,attempts:[]} } catch { return {hints:0,attempts:[]} }
  })
  const latest=record.attempts.at(-1)
  const [outsideHelp,markHelp]=useState(false)
  const [feedback,showFeedback]=useState('')
  async function reviewWork(work:string){
    if(!work.trim()||busy) return
    setBusy(true)
    showFeedback('Checking local reviewer…')
    try{
      const response=await request({action:'review',task:item.prompt.slice(0,800),
        rubric:item.rubric.map(r=>r.criterion).join('\n').slice(0,500),work:work.slice(0,2200)})
      if(!container.current) return
      if(response.feedback){
        update({...recordRef.current,feedbackUsed:true})
        showFeedback(response.feedback)
      }else showFeedback(response.message??'Local feedback unavailable.')
    }finally {setBusy(false)}
  }
  const recordRef=useRef(record)
  recordRef.current=record
  const container=useRef<HTMLElement>(null)
  const elapsed=useRef(0)
  const delays={Introductory:[1,3,5],Intermediate:[2,5,10],Advanced:[3,8,15],Olympiad:[5,12,25]}[item.difficulty]
  useEffect(()=>{
    if(solution) return
    let visible=false
    const observer=new IntersectionObserver(entries=>{visible=entries[0]?.isIntersecting??false})
    const question=container.current?.closest('article')?.querySelector('[data-question]')
    if(question) observer.observe(question)
    let last=performance.now()
    const timer=window.setInterval(()=>{
      const now=performance.now(), delta=now-last
      last=now
      if(!visible||document.visibilityState!=='visible'||delta>2500) return
      elapsed.current+=delta
      const unlocked=delays.filter(minutes=>elapsed.current>=minutes*60000).length
      const current=recordRef.current
      if(unlocked>(current.unlocked??0)){
        const next={...current,unlocked}
        recordRef.current=next
        setRecord(next)
        save(JSON.stringify(next))
      }
    },1000)
    return ()=>{clearInterval(timer);observer.disconnect()}
  },[item.id,solution])
  function update(next:AssessmentRecord){recordRef.current=next;setRecord(next);save(JSON.stringify(next))}
  function submit(surrendered:boolean){
    if(surrendered&&!confirm('End this attempt and reveal the solution? Confirm the outcome on the Solution tab.')) return
    const credit=surrendered?Object.fromEntries(item.rubric.map(r=>[r.id,0])):{}
    showFeedback('')
    const attempt={id:crypto.randomUUID(),answer,code,check,working:values.get('v1/'+item.id+'/Scratch'),assisted:outsideHelp||!!record.feedbackUsed||record.hints>0||surrendered||!!record.solutionViewed||record.attempts.some(a=>a.surrendered),surrendered,at:new Date().toISOString(),credit}
    update({...record,attempts:[...record.attempts,attempt]})
    if(surrendered) openSolution()
  }
  function score(id:string,value:string){
    const attempts=record.attempts.slice()
    attempts[attempts.length-1]={...latest!,decision:undefined,credit:{...latest!.credit,[id]:Number(value)}}
    const scored=attempts[attempts.length-1]
    scored.id??=crypto.randomUUID()
    update({...record,attempts})
  }
  function decide(decision:'done'|'error'){
    if(!latest) return
    const confirmed={...latest,id:latest.id??crypto.randomUUID(),decision}
    update({...record,attempts:[...record.attempts.slice(0,-1),confirmed]})
    onGrade(confirmed)
  }
  const solutionUnlocked=!!latest&&(record.solutionViewed||latest.surrendered||(record.unlocked??0)>=3||(item.rubric.every(c=>latest.credit[c.id]===c.max)))
  return <section className="assessment" ref={container}>
    {solution?<><h3>Final review</h3>{!latest&&<p>Submit your response in Learn first.</p>}</>:<>
    <h3>Practice and assessment</h3>
    {item.type==='code'&&<p>{check?'Current project · '+check:'Use Test in Editor to attach an automatic check for this project before submitting.'}</p>}
    <label><input type="checkbox" checked={outsideHelp} onChange={event=>markHelp(event.target.checked)}/> I used outside help</label>
    {item.hints.slice(0,record.hints).map((hint,i)=><p key={i}>Hint {i+1}: {hint}</p>)}
    <div className="controls">
      {record.hints<item.hints.length&&<button disabled={!latest&&(record.unlocked??0)<=record.hints} onClick={()=>update({...record,hints:record.hints+1})}>Show hint {record.hints+1}</button>}
      <button disabled={busy||!(answer.trim()||code.trim()||values.get('v1/'+item.id+'/Scratch')?.trim())} onClick={()=>submit(false)}>Submit attempt</button>
      <button disabled={busy} onClick={()=>submit(true)}>Give up and see solution</button>
    </div>
    </>}
    {latest&&<>
      <p>Submitted {new Date(latest.at).toLocaleString()} · {latest.assisted?'Assisted':'Unaided'}{latest.surrendered?' · Gave up':''}</p>
      {solution&&(latest.answer!==answer||latest.code!==code||(latest.working??'')!==(values.get('v1/'+item.id+'/Scratch')??''))&&<p role="alert">Your draft has changed. This decision applies to the submitted version. Submit again in Learn to use your changes.</p>}
      <details open={solution}><summary>Submitted response</summary><blockquote>{latest.answer||'(No written response)'}</blockquote>{latest.code&&<pre>{latest.code}</pre>}</details>
      {latest.working&&<details open={solution}><summary>Submitted working</summary><Suspense><MathPreview text={latest.working} values={values}/></Suspense></details>}
      {!solution&&<button onClick={openSolution}>Review in Solution</button>}
      {solution&&solutionUnlocked&&!record.solutionViewed?<details onToggle={e=>{if(e.currentTarget.open&&!recordRef.current.solutionViewed) update({...recordRef.current,solutionViewed:true})}}><summary>Compare solution</summary><p>{item.lesson.solution}</p><p>Common mistake: {item.lesson.mistake}</p></details>:solution&&!record.solutionViewed&&<p>Continue working in Learn until the timer unlocks the reference, or finish your attempt now.</p>}
      {solution&&!record.solutionViewed&&<button onClick={()=>update({...record,solutionViewed:true})}>Finish attempt and reveal reference</button>}
      {solution&&record.solutionViewed&&<section className="reference"><h3>Reference solution</h3><p>{item.lesson.solution}</p><p>Common mistake · {item.lesson.mistake}</p></section>}
      {latest.check&&<p>Automatic check · {latest.check}</p>}
      {item.id==='D06.1'&&<p>Workflow order · {latest.answer.startsWith('Workflow · C → B → D → A\n')?'Correct':'Check your sequence'}</p>}
      {!latest.surrendered&&<CalculationCheck id={item.id} answer={latest.answer}/>}
      {!latest.surrendered&&<details><summary>Optional local feedback</summary>
        <p>Ollama reviews the task, rubric and first 2,200 characters of the submitted answer or code you choose. Suggestions can be wrong. They never change marks. Receiving feedback marks later attempts as assisted.</p>
        <div className="controls">
          <button disabled={busy||!latest.answer.trim()} onClick={()=>reviewWork(latest.answer)}>Review reasoning locally</button>
          {item.type==='code'&&<button disabled={busy||!latest.code.trim()} onClick={()=>reviewWork(latest.code)}>Review code locally</button>}
        </div>
        <p aria-live="polite">{feedback}</p>
      </details>}
      {solution&&<>
      <h3>Self-assessment</h3><p>Score each criterion: 2 for complete, 1 for partial, 0 for absent or incorrect.</p>
      {item.rubric.map(c=><label key={c.id} >{c.criterion} <select aria-label={c.criterion} value={latest.credit[c.id]??''} onChange={e=>score(c.id,e.target.value)}><option value="" disabled>Choose credit</option><option value="0">0</option><option value="1">1</option><option value="2">2</option></select></label>)}
      <p>{Object.keys(latest.credit).length===item.rubric.length?`Total: ${Object.values(latest.credit).reduce((a,b)=>a+b,0)} / ${item.rubric.reduce((a,b)=>a+b.max,0)}`:'Score all criteria to see your total.'}</p>
      <p>Compare the saved response with the reference. Checks and local feedback are advisory. Award full marks to confirm completion or record missing marks for a retry.</p>
      <div className="controls">
        <button disabled={!record.solutionViewed||!item.rubric.every(c=>latest.credit[c.id]===c.max)} onClick={()=>decide('done')}>Confirm done</button>
        <button disabled={!record.solutionViewed||!item.rubric.every(c=>c.id in latest.credit)||!item.rubric.some(c=>latest.credit[c.id]<c.max)} onClick={()=>decide('error')}>Send to error log</button>
      </div></>}
      {latest.decision&&<p role="status">{latest.decision==='error'?'A retry is scheduled. Open Review for details.':latest.assisted?'Completed with help.':'Confirmed done.'}</p>}
    </>}
  </section>
}
async function launch(){
  if(!navigator.locks) return start()
  await navigator.locks.request('caio-study-profile',{ifAvailable:true},async lock=>{
    if(!lock){
      root.render(<main><h1>Study guide already open</h1><p>Close the other tab before resuming here.</p>
        <button onClick={()=>location.reload()}>Try again</button></main>)
      return
    }
    const closed=new Promise<void>(resolve=>window.addEventListener('pagehide',()=>resolve(),{once:true}))
    window.addEventListener('pageshow',event=>{if(event.persisted) location.reload()})
    await start()
    await closed
  })
}
launch().catch(()=>root.render(<p>Unable to open saved work. Allow browser storage and reload.</p>))

function independent(id:string,entries:Entry[]){
  const reviews=entries.filter((e):e is Review=>e.kind==='review'&&e.problemId===id)
  return !reviews.some(e=>e.due)&&reviews.some(e=>!e.ungraded&&!marksLost(e.grade)&&!e.attempt.assisted)
}
function resumeTarget(last:typeof items[number],entries:Entry[]){
  if(!independent(last.id,entries)) return last
  const start=items.indexOf(last)
  return [...items.slice(start),...items.slice(0,start)].find(x=>x.priority!=='Enrichment'&&!independent(x.id,entries))??last
}

function App({initial,journal,damaged,initialMock}:{initial:Map<string,string>,journal:Map<string,Entry>,damaged:boolean,initialMock?:SimulationRecord}){
  const [records,setRecords]=useState(journal)
  const [route,navigate]=useState(location.hash)
  const [tab,select]=useState<Tab>('Learn')
  const [values,setValues]=useState(initial)
  const [runnerBusy,setRunnerBusy]=useState(false)
  const [pending,setPending]=useState(0)
  const [failed,setFailed]=useState(false)
  const [collapsed,collapse]=useState(false)
  const [tools,toggleTools]=useState(false)
  const [width,resize]=useState(32)
  const home=useRef<HTMLDialogElement>(null)
  const [mock,setMock]=useState(initialMock)
  const [archive,setArchive]=useState('')
  const [mockOpen,setMockOpen]=useState(!!initialMock&&!initialMock.finishedAt)
  const item=items.find(x=>x.url===route)??first
  const {id,day,lesson}=item
  const [reading,url]=readings[lesson.reading]
  const track=isPractice(id)?items.filter(x=>isPractice(x.id)&&x.day===day):sequence
  const index=track.indexOf(item)
  const projectId=projectFor(id)
  const adapted=/^D08\.P[123]$/.test(id)
  const closedBook=mockDays.has(day.id)||['D01','D25','D27'].includes(day.id)||id==='D11.2'
  const extras=items.filter(x=>x.day===day&&isPractice(x.id))
  function save(k:string,value:string){
    store.write(k,value).catch(()=>setFailed(true))
  }
  useEffect(()=>store.subscribe(event=>{
    setPending(n=>n+(event.type==='pending'?1:-1))
  }),[])
  useEffect(()=>{
    function change(){
      const url=items.find(x=>x.url===location.hash)?.url??first.url
      if(location.hash!==url) history.replaceState(null,'',url)
      window.scrollTo(0,0)
      navigate(url);select(history.state?.notes?'Notes':history.state?.review?'Review':'Learn')}
    window.addEventListener('hashchange',change)
    return ()=>window.removeEventListener('hashchange',change)
  },[])
  useEffect(()=>{save('v1/resume',item.url)},[item])
  function edit(k:string,value:string){
    setValues(previous=>new Map(previous).set(k,value))
    save(k,value)
  }
  function editor(event:Extract<EditorEvent,{type:'edit'}>){
    edit(key(event.projectId,'Editor'),event.source)
  }
  const all=Array.from(records.values())
  const entries=all.filter(e=>e.problemId===id)
  const defaultDays=retryDays(values.get('v1/settings/retryDays'))
  const imported=values.get('v1/private/'+id)
  const mistakes=all.filter((e):e is Review=>e.kind==='review'&&(!!e.ungraded||marksLost(e.grade)>0))
  const queue=mistakes.filter(e=>e.due).sort((a,b)=>a.due.localeCompare(b.due))
  const checkpoint=queue.filter(e=>e.problemId.startsWith('D11.'))
  const quotes=entries.filter(e=>e.kind==='quote')
  const reviews=entries.filter(e=>e.kind==='review')
  const retrying=tab==='Review'&&reviews.some(e=>e.checks.length&&!e.checks.at(-1)?.grade)
  function record(entry:Entry){
    const k=studyKey(entry)
    setRecords(prev=>new Map(prev).set(k,entry))
    save(k,JSON.stringify(entry))
  }
  function grade(a:AssessmentRecord['attempts'][number]){
    const attempt={id:a.id!,problemId:id,submittedAt:a.at,assisted:a.assisted,response:{answer:a.answer,source:a.code,...(a.working?{working:a.working}:{})}}
    const grade={attemptId:attempt.id,rubricVersion:1,credit:a.credit,max:item.rubric.reduce((n,c)=>n+c.max,0)}
    const fresh=gradedEntry(item,attempt,grade,item.title,values.get(key(id,'Review'))??'',defaultDays)
    const previous=reviews.find(e=>e.id===attempt.id)
    const due=previous&&marksLost(previous.grade)>0&&marksLost(grade)>0?previous.due:fresh.due
    record({...fresh,...previous,grade,due,selfAssessed:true})
  }
  function status(problemId:string){
    const results=all.filter((e):e is Review=>e.kind==='review'&&e.problemId===problemId)
    if(independent(problemId,all)) return 'Independent'
    if(results.length||values.has(key(problemId,'Assessment'))) return 'Practising'
    return ['Learn','Editor'].some(t=>values.get(key(t==='Editor'?projectFor(problemId):problemId,t as Tab)))?'Practising':'New'
  }
  const required=items.filter(x=>x.day===day&&x.priority!=='Enrichment')
  const complete=required.filter(x=>independent(x.id,all)).length
  const resume=resumeTarget(item,all)
  const passage=(block:string,text:string)=><Passage block={block} text={text} quotes={quotes}/>
  useEffect(()=>{
    const current=document.querySelector<HTMLElement>('nav [aria-current]')
    const rail=current?.closest('nav')
    if(current&&rail) {
      const offset=current.getBoundingClientRect().top-rail.getBoundingClientRect().top
      if(offset<0||offset+current.offsetHeight>rail.clientHeight) rail.scrollTop+=offset-rail.clientHeight/3
    }
  },[id])
  const field=key(id,tab)
  const source=values.get(key(projectId,'Editor'))??(projectId===id?lesson.starter??'':sharedSource(projectId))
  const workspace=values.get(key(projectId,'Project'))
  const responseCode=submittedSource(source,workspace)
  const historyText=values.get(key(projectId,'Runs'))
  const runs=useMemo<import('./Experiments').Entry[]>(()=>historyText?JSON.parse(historyText):[],[historyText])
  const tested=runs.find(run=>run.task===id&&run.action==='test'&&submittedSource(run.source,JSON.stringify(run.project))===responseCode&&!!run.project?.notebook===!!(workspace&&JSON.parse(workspace).notebook)&&run.project?.mode===(workspace?JSON.parse(workspace).mode:'quick'))
  const check=tested&&(tested.status==='ok'||tested.status==='failed')?(tested.status==='ok'?'Passed':'Needs work')+' · '+(tested.check??tested.dataset):undefined
  const hasDraft=!!(values.get('v1/'+id+'/Scratch')?.trim()||values.get(key(id,'Learn'))?.trim()||values.get(key(projectId,'Editor'))?.trim())
  const assessment:AssessmentRecord|undefined=tab==='Review'&&values.has(key(id,'Assessment'))?
    JSON.parse(values.get(key(id,'Assessment'))!):undefined
  const usedHelp=!!(assessment?.feedbackUsed||assessment?.hints||assessment?.solutionViewed||assessment?.attempts.some(a=>a.surrendered))
  function openReview(e:Review){
    const target=items.find(x=>x.id===e.problemId)
    if(!target) return
    if(location.hash!==target.url) history.pushState({review:true},'',target.url)
    navigate(target.url)
    select('Review')
    requestAnimationFrame(()=>{
      const record=document.getElementById('review-'+e.id)
      if(record) record.focus()
      else document.querySelector('main')?.scrollIntoView()
    })
  }
  const [concept,basics,method]=foundations[day.id]
  const walkthrough=<>
    <section className="foundation">
      <h2>{concept}</h2>
      <h3>What you need</h3>{passage('basics',basics)}
      <h3>How it works</h3>{passage('method',method)}
    </section>
    <details><summary>Quick refresher</summary>{passage('refresher',lesson.refresher)}</details>
    {passage('explanation',lesson.explanation)}
    {formulas[id]&&<details><summary>Formula and notation</summary>
      <Suspense fallback="Opening formula…"><MathPreview text={formulas[id]} values={values}/></Suspense>
    </details>}
    <h3>Worked example</h3>
    {passage('example',lesson.example)}
    <h3>What to produce</h3>
    <p>{item.type==='code'?'Submit the project and a short account of the result.':item.type==='calculation'?'Show your intermediate steps and justify the final result.':'State your assumptions and show how they lead to your conclusion.'}</p>
    <ul>{item.rubric.slice(1,3).map(c=><li key={c.id}>{c.criterion}</li>)}</ul>
    <details><summary>Optional reading</summary>
      <a href={id==='D03.1'?url+'#page=92':url} target="_blank" rel="noreferrer">{lesson.reading} · {reading} {id==='D03.1'?'§4.6.4, p. 92':''} ↗</a>
    </details>
  </>
  const label={Learn:'Your answer',Editor:'main.py',Solution:'Solution',Notes:'Lesson notes',Review:'Error log'}[tab]
  if(mockOpen&&mock) return <><header><strong><b>✦</b> CAIO</strong><small role="status">{failed?'Save failed · copy your work':pending?'Saving…':'Saved locally'}</small></header>
    <BackupPanel hidden/><Suspense fallback={<p>Opening simulation…</p>}><Simulation initial={mock} questions={sequence.filter(x=>x.day.id===mock.day)}
      save={next=>{setMock(next);edit(archive||'v1/mock/'+next.day,JSON.stringify(next))}}
      grade={(problemId,state,source)=>{
        const q=items.find(x=>x.id===problemId)!
        const attemptId='mock-'+state.deadline+'-'+problemId.replace('.','-')
        const attempt={id:attemptId,problemId,submittedAt:new Date(state.finishedAt!).toISOString(),assisted:false,
          response:{answer:state.answers[problemId]??'',source,mode:'Simulation'}}
        const grade={attemptId,rubricVersion:1,credit:state.credit![problemId],max:q.rubric.reduce((n,c)=>n+c.max,0)}
        const entry=gradedEntry(q,attempt,grade,q.title,'',defaultDays)
        const previous=records.get(studyKey(entry))
        record({...entry,...(previous?.kind==='review'?previous:{}),grade,selfAssessed:true,
          due:previous?.kind==='review'&&marksLost(previous.grade)&&marksLost(grade)?previous.due:entry.due})
      }} exit={()=>{setArchive('');setMockOpen(false)}}/></Suspense></>
  const simulationKey='v1/mock/'+day.id
  const historyKeys=[simulationKey,...Array.from(values.keys()).filter(k=>k.startsWith(simulationKey+'/')).sort().reverse()].filter(k=>values.has(k))
  const simulationType=day.id==='D26'||day.id==='D13'?'theory':'practical'
  return <>
    <header><strong><b>✦</b> CAIO</strong> Study guide
      <button aria-pressed={collapsed} onClick={()=>collapse(!collapsed)}>{collapsed?'Show timeline':'Hide timeline'}</button>
      <button onClick={()=>home.current?.showModal()}>Home</button>
      <dialog ref={home} aria-label="Study overview">
        <button style={{float:'right'}} onClick={()=>home.current?.close()}>Close</button>
        <h2>Study overview</h2>
        <div className="overview">{Object.entries(phases).map(([start,name],i)=>{
          const end=Object.keys(phases)[i+1]??'D28'
          const group=sequence.filter(x=>x.day.id>=start&&x.day.id<end&&x.priority!=='Enrichment')
          const done=group.filter(x=>independent(x.id,all)).length
          return <section key={start}>{name}<progress value={done} max={group.length}/><small>{done} / {group.length} independent</small></section>
        })}</div>
        <button onClick={()=>{home.current?.close();location.hash=resume.url;select('Learn');window.scrollTo(0,0)}}>Resume {resume.id} · {resume.title}</button>
        <p>{resume.day.id} checkpoint · {resume.day.passRule}</p>
        <h3>Corrections due now</h3>
        {queue.filter(e=>Date.parse(e.due)<=Date.now()).map(e=><button key={e.id} onClick={()=>{home.current?.close();openReview(e)}}>{e.problemId} · {e.skill}</button>)}
        {!queue.some(e=>Date.parse(e.due)<=Date.now())&&<p>No corrections due.</p>}
        <h3>Mocks</h3>
        {days.filter(d=>mockDays.has(d.id)).map(d=><button key={d.id} onClick={()=>{
          home.current?.close();location.hash=sequence.find(x=>x.day===d)!.url;select('Learn');window.scrollTo(0,0)
        }}>{d.id} · {d.title} · {d.minutes} min · {values.has('v1/mock/'+d.id)?'Review':'Open practice'}</button>)}
      </dialog>
      <Planner blocks={sequence} current={day.id} done={new Set(sequence.filter(x=>independent(x.id,all)).map(x=>x.id))}
        values={values} edit={edit} open={url=>{location.hash=url;select('Learn');window.scrollTo(0,0)}}/>
      <Search items={items.map(x=>({...x,status:status(x.id)}))} open={url=>{
        if(location.hash!==url) location.hash=url
        select('Learn')
        window.scrollTo(0,0)
      }}/>
      <small role="status">{failed?'Save failed · copy your work':pending?'Saving…':'Saved locally'}</small></header>
    <div className={'layout'+(collapsed?' folded':'')+(tools?' tools':'')} style={{'--tool-width':width+'%'} as React.CSSProperties}>
      <nav aria-label="Timeline">
        {days.map(d=><section key={d.id}>
          {phases[d.id]&&<h3>{phases[d.id]}</h3>}
          <a className="day" href={items.find(x=>x.day===d)!.url}><b>{d.id}</b> {d.title}</a>
          {d===day&&items.filter(x=>x.day===d&&!isPractice(x.id)).map((x,i)=>
            <a key={x.id} aria-current={x===item?'page':undefined} href={x.url}>0{i+1}　{x.title}</a>)}
          {d===day&&extras.length>0&&<details key={d.id} open={isPractice(id)}>
            <summary>Extra practice ({extras.length})</summary>
            {extras.map(x=><a key={x.id} aria-current={x===item?'page':undefined} href={x.url}>{x.title}</a>)}
          </details>}
        </section>)}
      </nav>
      <main>
        <h3>{day.id}　/　{day.title}　·　{day.id==='D25'?'120–270':day.id==='D27'?'90–150':day.minutes} min</h3>
        <h1>{item.title}</h1>
        {isPractice(id)&&<a className="return" href={items.find(x=>x.day===day)!.url}>← Scheduled work · Extra practice is outside the day budget</a>}
        {mockDays.has(day.id)&&<p>{day.minutes<300?'Shortened rehearsal':'Full rehearsal'} · {day.minutes} min planned · Untimed practice with study aids</p>}
        {!retrying&&mockDays.has(day.id)&&<section className="mock-start"><p>Timed {simulationType} simulation · {day.minutes} minutes. Simulation answers are separate from practice.</p>
          <button disabled={runnerBusy} onClick={()=>{
            const existing=values.get(simulationKey)
            if(existing){setMock(JSON.parse(existing));setMockOpen(true);return}
            if(!confirm(`Start the ${day.minutes}-minute ${simulationType} simulation? The deadline continues while the app is closed.`)) return
            const next:SimulationRecord={version:1,day:day.id,deadline:Date.now()+day.minutes*60000,answers:{}}
            setMock(next);edit(simulationKey,JSON.stringify(next));setMockOpen(true)
          }}>{values.has(simulationKey)?'Review':'Start'} {simulationType} simulation</button>
          {historyKeys.length>0&&<>
            <button disabled={runnerBusy||pending>0||failed} onClick={async()=>{
              if(!confirm('Keep the previous attempt and start a fresh timed simulation?')) return
              const previous=values.get(simulationKey)!
              const next:SimulationRecord={version:1,day:day.id,deadline:Date.now()+day.minutes*60000,answers:{}}
              try{
                const serialized=JSON.stringify(next)
                const archived=await startRetake(simulationKey,previous,serialized)
                setValues(current=>new Map(current).set(archived,previous).set(simulationKey,serialized))
                setMock(next)
                setMockOpen(true)
              }catch{
                setFailed(true)
                alert('Retake could not be saved. The previous submission is unchanged. Check storage and reload.')
              }
            }}>Retake simulation</button>
            <details><summary>Compare attempts ({historyKeys.length})</summary>
              {historyKeys.map((k,i)=>{
                const entry:SimulationRecord=JSON.parse(values.get(k)!)
                const marks=sequence.filter(x=>x.day===day).flatMap(x=>x.rubric.map(c=>({max:c.max,value:entry.credit?.[x.id]?.[c.id]})))
                const score=(!entry.confirmed||sequence.filter(x=>x.day===day).every(x=>entry.confirmed?.[x.id]))&&marks.every(m=>m.value!==undefined)?marks.reduce((a,m)=>a+m.value!,0)+' / '+marks.reduce((a,m)=>a+m.max,0):'Scoring incomplete'
                return <button key={k} disabled={runnerBusy} onClick={()=>{setArchive(k);setMock(entry);setMockOpen(true)}}>
                  Attempt {historyKeys.length-i} · {new Date(entry.finishedAt!).toLocaleString()} · {score}{entry.holdout!==undefined&&' · F1 '+entry.holdout.toFixed(4)}
                </button>
              })}
            </details>
          </>}</section>}
        {!retrying&&day.id==='D13'&&<details key={day.id}><summary>Choose the official paper or this practice set</summary>
          <p>{studyIntro(day.id)}</p><a href={readings.R12[1]} target="_blank" rel="noreferrer">R12 · Open official paper ↗</a>
          <label>Official paper · attempted parts, marks and corrections
            <textarea value={values.get('v1/D13/official')??''} onChange={e=>edit('v1/D13/official',e.target.value)}/>
          </label>
          <p>Official results stay separate from local practice scores.</p>
        </details>}
        <div className="tabs">{tabs.map(t=><button key={t} aria-pressed={tab===t} onClick={()=>select(t)}>{t}</button>)}</div>
        <div className="workspace-bar">
          <button aria-expanded={tools} onClick={()=>toggleTools(!tools)}>Math scratchpad</button>
          {tools&&<label>Panel width <input type="range" min="22" max="46" value={width} onChange={e=>resize(Number(e.target.value))}/></label>}
        </div>
        <article>
          <h3><b>{id}</b>　{item.priority}　·　{id==='D25.4'?'60–130':id==='D27.4'?'20–65':item.minutes} min　·　{item.difficulty}</h3>
          {tab==='Learn'&&<section key={id}>
            {lesson.objective!==item.title+'.'&&<h2>{lesson.objective}</h2>}
            {closedBook?<details><summary>Study notes and example · open after your attempt</summary>{walkthrough}</details>:walkthrough}
            {adapted&&<p className="credit">Adapted from Eljakim Schrijvers, IAIO Training (January 2026), §8.11 p. 177, exercise {id.at(-1)}. Changed inputs, rules and analysis.
              <a href={readings.R4[1]+'#page=177'} target="_blank" rel="noreferrer">Original ↗</a>
              <a href="https://creativecommons.org/licenses/by-nc/4.0/" target="_blank" rel="noreferrer">CC BY-NC 4.0 ↗</a></p>}
            <Clip key={id} problem={item} quotes={quotes} save={record}
              headings={pages(items,values).filter(n=>!n.privateKey&&n.topic?.id!==id).map(n=>({key:n.key,title:titleOf(n)}))}/>
            <h3>Your turn</h3>
          </section>}
          {!retrying&&tab!=='Notes'&&<>
          <div data-question>
          {tab==='Learn'?passage('prompt',item.prompt):<p>{item.prompt}</p>}
          {tab==='Learn'&&imported&&<details><summary>Imported response · ungraded</summary>
            <blockquote>{imported}</blockquote><small>Saved privately with {id}. Your current draft stays separate.</small>
          </details>}
          {id==='D03.3'&&<a href={readings.R18[1]} target="_blank" rel="noreferrer">R18 · SVM guide ↗</a>}
          {['D19.5','D23.5'].includes(id)&&<a href={items.find(x=>x.id===day.id+'.4')!.url}>
            Return to {day.id}.4 to export or score your final submission
          </a>}
          {tab==='Learn'&&id==='D06.1'&&<LeakageOrder answer={values.get(field)??''} edit={v=>edit(field,v)}/>}
          {tab==='Editor'&&!lesson.starter&&<p>Scratch draft for this exercise.</p>}
          {tab==='Review'&&<><blockquote>{values.get(key(id,'Learn'))||'No written answer yet.'}</blockquote><p>What went wrong? What will you check next time?</p></>}
          {tab!=='Solution'&&(tab==='Editor'&&lesson.starter?<Runner key={id} id={id} source={source}
            busy={runnerBusy} setBusy={setRunnerBusy} workspace={workspace} update={v=>edit(key(projectId,'Project'),v)}
            history={values.get(key(projectId,'Runs'))} save={v=>edit(key(projectId,'Runs'),v)}
            edit={v=>editor({type:'edit',file:'main.py',projectId,source:v})}/>:
          tab==='Learn'&&calculationSchema(id)?
            <HandCalculation id={id} answer={values.get(field)??''} edit={v=>edit(field,v)}/>:
          <label>{label}
            <textarea className={tab==='Editor'?'code':''} spellCheck={tab!=='Editor'}
              placeholder={tab==='Editor'?'# Write Python here':'Write here…'} value={values.get(field)??(tab==='Editor'?lesson.starter:'')??''}
              onChange={e=>tab==='Editor'?editor({type:'edit',file:'main.py',projectId:id,source:e.target.value}):edit(field,e.target.value)}/>
          </label>)}
          {(tab==='Learn'||tab==='Solution')&&<Assessment values={values} solution={tab==='Solution'} openSolution={()=>select('Solution')} check={check} key={id} busy={runnerBusy} setBusy={setRunnerBusy} onGrade={grade} item={item} answer={values.get(key(id,'Learn'))??''} code={responseCode} saved={values.get(key(id,'Assessment'))} save={v=>edit(key(id,'Assessment'),v)}/>}
          </div>
          {tab==='Learn'&&<details key={'exit-'+id}><summary>Exit check</summary><p>{lesson.exit}</p></details>}
          </>}
          {tab==='Notes'&&<Quotes quotes={quotes} save={record} back={()=>select('Learn')}/>}
          {tab==='Notes'&&<Notebook key={id} id={id} items={items} values={values} quotes={all.filter(e=>e.kind==='quote')} edit={edit} open={url=>{
            if(url!==location.hash) history.pushState({notes:true},'',url)
            navigate(url)
            select('Notes')
            document.querySelector('main')?.scrollIntoView()
          }}/>}
          {tab==='Review'&&<ReviewPanel openSolution={()=>select('Solution')} hasDraft={hasDraft} usedHelp={usedHelp} days={defaultDays} setDays={n=>edit('v1/settings/retryDays',String(n))} key={id} problem={item} title={item.title} entries={reviews}
            response={{answer:values.get(key(id,'Learn'))??'',source:responseCode}}
            fix={values.get(field)??''} save={record}/>}
        </article>
        <footer>{index>0&&<a href={track[index-1].url}>← Previous</a>}
          {tab!=='Learn'?<button onClick={()=>select('Learn')}>Back to lesson</button>:
          track[index+1]&&<a className="next" href={track[index+1].url}>Next · {track[index+1].title} →</a>}</footer>
      </main>
      <aside>
        {tools&&<Scratch key={id} id={id} values={values} edit={edit}/>}
        <details><summary>Lesson outline</summary>
          {['basics','method','explanation','example','prompt'].map((part,i)=><button key={part} onClick={()=>{
            select('Learn')
            requestAnimationFrame(()=>{
              const block=document.querySelector<HTMLElement>('[data-block="'+part+'"]')
              const section=block?.closest('details')
              if(section) section.open=true
              block?.scrollIntoView({block:'center'})
            })
          }}>{['Prerequisites','Method','Explanation','Example','Question'][i]}</button>)}
          <button onClick={()=>select('Notes')}>Open lesson notes</button>
        </details>
        <section className="progress">
          <h3>Required practice</h3>
          <div>{id} · {status(id)}</div>
          <progress aria-label="Independent required problems" max={required.length} value={complete}/>
          <div>{complete} of {required.length} independent</div>
          {reviews.some(e=>!e.ungraded)&&<div>Full credit on {reviews.filter(e=>!e.ungraded&&!marksLost(e.grade)).length} of {reviews.filter(e=>!e.ungraded).length} graded attempts</div>}
          {resume!==item&&<a href={resume.url}>Resume {resume.id} →</a>}
        </section>
        <details open><summary>Day checkpoint</summary>
          <small>{isPractice(id)?'Enrichment':'Timeline priority'}</small><p>{day.passRule}</p><p>Time includes study and practice. Defer Enrichment first if you need more time.</p></details>
        <details key={day.id} open={['D11','D18','D25','D27'].includes(day.id)}><summary>Study plan</summary>
          <p>{studyIntro(day.id)??objectives[day.id]}</p>
          <p>These blocks share the same {day.minutes} minutes as the exercises.</p>
          <ol>{schedule[day.id].map(([minutes,topic])=><li key={topic}>{topic} · {minutes} min</li>)}</ol>
        </details>
        {damaged&&<p role="alert">Some study records could not be read. The originals remain in this browser.</p>}
        {queue.length>0&&<section className="queue"><h3>Pending retries</h3>
          {queue.map(e=><button key={e.id} onClick={()=>openReview(e)}>{e.problemId} · {e.skill} · {Date.parse(e.due)<=Date.now()?'Due now':new Date(e.due).toLocaleDateString()}</button>)}
        </section>}
        {!retrying&&mistakes.length>0&&<details className="mistakes">
          <summary>Error history ({mistakes.length})</summary>
          {mistakes.slice().sort((a,b)=>b.attempt.submittedAt.localeCompare(a.attempt.submittedAt)).map(e=>
            <button key={e.id} onClick={()=>openReview(e)}>{e.problemId} · {e.skill} · {e.due?'Pending':'Passed'} · {new Date(e.attempt.submittedAt).toLocaleDateString()}</button>)}
        </details>}
        {['D12','D13'].includes(day.id)&&checkpoint.length>0&&<section>
          <h3>D11 checkpoint repairs</h3>
          <p>Use the review window outside the simulation.</p>
          {checkpoint.map(e=><button key={e.id} onClick={()=>openReview(e)}>{e.problemId} · {e.skill}</button>)}
        </section>}
        {day.id==='D25'&&<Priorities queue={queue}/>}
        <BackupPanel/>
        <Suspense fallback={null}><LabSetup day={day.id} busy={runnerBusy} setBusy={setRunnerBusy}/></Suspense>
        <details key={'sources'+day.id}><summary>Day resources</summary>
          {day.resources.map(ref=><a key={ref} href={readings[ref as keyof typeof readings][1]} target="_blank" rel="noreferrer">{ref} · {readings[ref as keyof typeof readings][0]} ↗</a>)}
        </details>
        <h3>Saved drafts</h3>
        {items.filter(x=>x.day===day&&tabs.some(t=>values.get(key(t==='Editor'?projectFor(x.id):x.id,t)))).map(x=><a href={x.url} key={x.id} onClick={()=>select('Learn')}>{x.id} · {x.title}</a>)}
        <p>They do not count as completed work.</p>
      </aside>
    </div>
  </>
}
