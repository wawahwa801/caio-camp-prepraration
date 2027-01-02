import {ScientificArchive,retiredQuestion} from './ScientificArchive'
import {WorkedSolution} from './WorkedSolution'
import './support.css'
import {Fragment} from 'react'
import {edited,labIssue,writtenIssue,testSummary} from './mockEvidence'
import {boxGuide} from './curriculum/boxGuide'
import {Release} from './Release'
import {Transfer} from './curriculum/Transfer'
import {validMix} from './mix.mjs'
import {validPaper} from './paper.mjs'
import {Diagnostic} from './Diagnostic'
import {Variant,VariantMenu,papers,type Paper} from './Variants'
import {modules} from './curriculum/breadth/Breadth'
import {FoundationsIntro} from './curriculum/FoundationsIntro'
import {Evidence} from './Evidence'
import {campPriority,practicalEvidence,shortRoutes} from './alignment'
import {Notation} from './Notation'
import {savedPlace,useReading} from './reading'
import type {RubricFeedback} from './Runner'
import {PythonEditor} from './PythonEditor'
import {OfficialMock} from './OfficialMock'
import {TeachingStep, chapterFor, reveal} from './curriculum/Chapter'
import {LessonText} from './LessonText'
import {checkpointSkills,readingAt,rehearsal,resourceGuide,markingGuide} from './curriculum/preparation'
import {Scratch} from './Scratch'
import {TimelineDivider} from './TimelineDivider'
import {foundations} from './curriculum/foundations'
const Guide=lazy(()=>import('./StudySupport').then(m=>({default:m.Guide})))
const Practice=lazy(()=>import('./Practice'))
const MathPreview=lazy(()=>import('./NotePreview'))
import {LeakageOrder} from './LeakageOrder'
import {Competition} from './Competition'
import {PhaseMap,RequiredList,Recall} from './StudyMap'
import {validMini} from './miniTheoryRecord.mjs'
import {studyDays,studyTasks} from './studyOrder'
import {reviewMinutes,routeFor,Planner,Priorities,studyPlan,plannedMinutes,Tradeoffs,trade} from './Planner'
import {projectFor} from './labs'
import {delaysFor,unlockedAt,matchesTest} from './access'
import {divider,fresh,submittedSource} from './Experiments'
import {HandCalculation,CalculationCheck,calculationEvidence,numbersVerified} from './curriculum/HandCalculation'
import {Runner,request} from './Runner'
import {sessions} from './practicePlan'
import type {SimulationRecord} from './Simulation'
import {lazy,Suspense} from 'react'
const Syllabus=lazy(()=>import('./curriculum/priority/Syllabus').then(m=>({default:m.Syllabus})))
const LabSetup=lazy(()=>import('./LabSetup'))
const Simulation=lazy(()=>import('./Simulation').then(m=>({default:m.Simulation})))
import {createRoot} from 'react-dom/client'
import {useState,useEffect,useLayoutEffect,useMemo,useRef} from 'react'
import {Clip,Passage,ReviewPanel} from './StudyTools'
import {Search} from './Search'
import {retryDays,studyKey,gradedEntry,marksLost,type Review,type Entry} from './study'
import {BackupPanel} from './BackupPanel'
import {pages,titleOf,inRetest} from './notebookData'
import {QuestionReference} from './QuestionReference'
const Notebook=lazy(()=>import('./Notebook').then(m=>({default:m.Notebook})))
import {startBackup} from './backup'
import {startRetake,store,localCopy} from './store'
import {days,lessons,readings,objectives,phases,mockDays,isPractice,studyIntro} from './course'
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
const first=items.find(x=>x.id==='D01.1')!
const sequence=items.filter(x=>!isPractice(x.id)||x.priority!=='Enrichment')
const tabs=['Learn','Editor','Solution','Notes','Review'] as const
type Tab=typeof tabs[number]
const key=(id:string,tab:Tab|'Project'|'Runs'|'Assessment')=>'v1/'+id+'/'+tab
const root=createRoot(document.getElementById('root')!)

function retiredRoute(url?:string){
  return url?.startsWith('#/day/13/')&&retiredQuestion(url.split('/').at(-1)!)
    ?items.find(x=>x.day.id==='D13'):undefined
}
async function start(){
  await startBackup()
  const {records}=await localCopy()
  const resume=records['v1/resume']
  const values=new Map<string,string>()
  const journal=new Map<string,Entry>()
  let damaged=false
  for(const [k,value] of Object.entries(records)){
    if(k.startsWith('v1/miniTheory/')){
      try{if(!validMini(JSON.parse(value)))damaged=true}
      catch{damaged=true}
    }
    if(k.startsWith('v1/mix/')){
      try{if(!validMix(k,JSON.parse(value)))throw Error()}
      catch{damaged=true;continue}
    }
    if(k.startsWith('v1/variant/')){
      try{if(!validPaper(k,JSON.parse(value)))throw Error()}
      catch{damaged=true;continue}
    }
    if(!k.startsWith('v1/study/')){
      values.set(k,value)
      continue
    }
    try {
      const entry:Entry=JSON.parse(value)
      if(studyKey(entry)!==k || (entry.kind!=='quote' && entry.kind!=='review')) throw Error()
      if(retiredQuestion(entry.problemId)) values.set(k,value)
      else journal.set(k,entry)
    } catch { damaged=true }
  }
  for(const group of groups){
    const k=key(group,'Editor')
    if(!values.has(k)&&items.some(x=>x.projectId===group&&values.has(key(x.id,'Editor')))){
      values.set(k,sharedSource(group,values))
    }
  }
  if(!items.some(x=>x.url===location.hash)){
    const imported=Object.keys(records).some(k=>k.startsWith('v1/private/'))
    const last=retiredRoute(location.hash)??retiredRoute(resume)??items.find(x=>x.url===resume)??(imported?items.find(x=>x.id==='D05.1')!:first)
    // Reopen an explicitly chosen optional workspace without recommending it as required work.
    const entries=Array.from(journal.values())
    const project=projectFor(last.id)
    const target=last.priority==='Enrichment'&&!independent(last.id,entries)&&(values.has(key(last.id,'Assessment'))||
      !!values.get(key(last.id,'Learn'))?.trim()||!!values.get('v1/'+last.id+'/Scratch')?.trim()||
      !!values.get(key(project,'Editor'))?.trim()||values.has(key(project,'Project')))
      ?last:resumeTarget(last,entries,values)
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

const referenceCache=new WeakMap<Map<string,string>,Map<string,string[]>>()
function referencesFor(id:string,values:Map<string,string>){
  let index=referenceCache.get(values)
  if(!index){
    index=new Map()
    for(const {key,mix} of sessions(values))if(mix.done)for(const task of mix.tasks){
      const keys=index.get(task.id)??[]
      keys.push(key)
      index.set(task.id,keys)
    }
    referenceCache.set(values,index)
  }
  return index.get(id)??[]
}
type AssessmentRecord={alternativeFor?:string;alternative?:string;round?:number;retest?:{exposedSets?:string[];workspaceId?:string;working?:string;answer:string;source:string;project?:string;runs?:string};outsideHelp?:boolean;hints:number; unlocked?:number; solutionViewed?:boolean;feedbackUsed?:boolean; attempts:{manualCheck?:string;environment?:string;evidenceIssue?:string;artifact?:string;csv?:string;alternative?:string;verifiedTest?:boolean;working?:string;decision?:'done'|'error';check?:string;id?:string;answer:string; code:string; assisted:boolean; surrendered:boolean; at:string; credit:Record<string,number>}[]}
function Assessment({saveEvidence,workspaceSource,workspace,runs:history,cleared,values,solution,openSolution,check,item,answer,code,record,save,onGrade,busy,setBusy}: {saveEvidence:(value:string)=>void;workspaceSource:string;workspace:typeof fresh;runs:import('./Experiments').Entry[];cleared:boolean;values:Map<string,string>;solution:boolean;openSolution:()=>void;check?:string;busy:boolean;setBusy:(v:boolean)=>void;onGrade:(a:AssessmentRecord['attempts'][number])=>void;item:typeof items[number];answer:string;code:string;record:AssessmentRecord;save:(v:string)=>void}){
  const round=record.round??0
  const latest=record.attempts.slice(round).at(-1)
  const practice=record.retest
  const exposedSets=referencesFor(item.id,values)
  const revealed=exposedSets.some(k=>!practice?.exposedSets?.includes(k))
  const starter=item.lesson.starter?(projectFor(item.id)===item.id?item.lesson.starter:sharedSource(projectFor(item.id))):''
  const working=practice?practice.working:values.get('v1/'+item.id+'/Scratch')
  const id=item.id
  const source=practice?.source??workspaceSource
  const project=practice?JSON.parse(practice.project??'null')??fresh:workspace
  const environment=starter?project.mode+' · '+(project.notebook?'notebook':'script'):undefined
  const verificationKey=()=>JSON.stringify([practice?.workspaceId,environment,source,Object.entries(project.files).sort(([a],[b])=>a.localeCompare(b))])
  const outdated=!!record.alternative&&record.alternativeFor!==verificationKey()
  const runs:import('./Experiments').Entry[]=practice?JSON.parse(practice.runs??'[]'):history
  const test=runs.find(run=>run.task===id&&run.action==='test')
  const matched=test&&matchesTest(test,id,source,project)?test:undefined
  const artifact=practicalEvidence[id]?values.get('v1/evidence/'+id):undefined
  const csv=id==='D12.5'&&matched?.status==='ok'?matched.csv:undefined
  if(practice){
    answer=practice.answer
    code=submittedSource(practice.source,practice.project)
  }
  if(item.lesson.starter)check=matched&&['ok','failed'].includes(matched.status)?testSummary(matched.status,matched.diagnostic?.label??matched.check??matched.dataset):undefined
  const hasEvidence=(text:string,program:string,scratch?:string)=>!!(text.trim()||scratch?.trim()||(program.trim()&&program.trim()!==starter.trim()))
  const calculation=calculationEvidence(id,answer,working,item.prompt)
  const hasWork=calculation?.hasWork??hasEvidence(answer,code,working)
  // Keep partial attempts for review. Only complete, frozen evidence can earn full credit.
  function evidenceIssue(){
    if(practicalEvidence[id]){
      if(writtenIssue(answer,item.prompt))return 'Include a written report.'
      if(!artifact?.startsWith('checked\n')||writtenIssue(artifact.slice(8),item.prompt))
        return 'In Practical readiness, identify your artifact, describe the verification result and confirm the checks.'
      if(id==='D12.5'&&!csv)return 'Test this version of D12.5 and save a matching submission.csv.'
      if(id!=='D12.5')return ''
    }
    if(item.lesson.starter){
      if(!edited(source,starter,project))return 'Edit the starter with executable code.'
      const issue=labIssue(runs,id,source,project,starter)
      if(!issue&&!matched)return 'Test the current dataset again.'
      if(issue&&!test&&id!=='D12.5'&&outdated)return 'External verification does not match this draft. Test this version or repeat the external check and update your description.'
      if(issue&&!test&&id!=='D12.5'&&(record.alternative??'').trim().split(/\s+/).length>=6&&!writtenIssue(record.alternative??'',item.prompt))return ''
      return issue
    }
    if(calculation)return calculation.issue
    if(working?.trim()&&!writtenIssue(working,item.prompt))return ''
    return writtenIssue(answer,item.prompt)
  }
  const issue=hasWork?evidenceIssue():'Enter an answer.'
  const missing=latest&&(latest.evidenceIssue??(latest.decision?'':'Submit again to verify this earlier draft.'))
  const frozen=latest&&!latest.decision?calculationEvidence(id,latest.answer,latest.working,item.prompt):undefined
  const needsReview=frozen?.review&&!missing
  const approved=!needsReview||!!latest?.manualCheck&&latest.manualCheck.trim().split(/\s+/).length>=6&&!writtenIssue(latest.manualCheck,item.prompt)
  const submittedWork=latest&&!missing&&!frozen?.issue&&approved&&hasEvidence(latest.answer,latest.code,latest.working)
  function revise(fields:Partial<NonNullable<AssessmentRecord['retest']>>){
    const state=recordRef.current
    if(state.retest)update({...state,retest:{...state.retest,...fields}})
  }
  function restart(){
    const resetEvidence=artifact?.startsWith('checked\n')
    if(!confirm('Begin a full retest without earlier answers? Saved submissions and your original workspace stay intact.'+
      (resetEvidence?' Your evidence notes stay saved. Repeat the practical checks for the new attempt.':'')))return
    if(resetEvidence)saveEvidence('draft\n'+artifact!.slice(8))
    elapsed.current=0
    showFeedback('')
    update({attempts:record.attempts,round:record.attempts.length,retest:{exposedSets,workspaceId:crypto.randomUUID(),answer:'',source:starter},hints:0})
  }
  const outsideHelp=record.outsideHelp??false
  function declareHelp(){
    if(outsideHelp)return
    const attempts=latest&&!latest.decision
      ?[...record.attempts.slice(0,-1),{...latest,assisted:true}]
      :record.attempts
    update({...record,outsideHelp:true,attempts})
  }
  const [feedback,showFeedback]=useState<string|RubricFeedback>('')
  const [reviewLine,setReviewLine]=useState(1)
  async function reviewWork(work:string,kind:'code'|'reasoning'){
    if(!work.trim()||busy) return
    const lines=work.split('\n')
    const offset=work.length>2200?Math.max(0,Math.min(lines.length-1,Math.trunc(reviewLine)-1)):0
    const submitted=lines.slice(offset).join('\n').slice(0,2200)
    if(!submitted.trim()){showFeedback('Choose a starting line with content.');return}
    const attemptId=latest?.id
    const rubric=item.rubric.map(r=>r.criterion).join('\n').slice(0,500)
    setBusy(true)
    showFeedback('Checking local reviewer…')
    try{
      const response=await request({action:'review',task:item.prompt.slice(0,800),
        rubric,work:submitted,kind,truncated:submitted.length<work.length})
      if(!container.current||recordRef.current.attempts.at(-1)?.id!==attemptId) return
      const note=response.feedback
      if(note&&note.quote&&note.comment&&rubric.split('\n').includes(note.criterion)&&
          submitted.split('\n')[note.line-1]===note.quote){
        update({...recordRef.current,feedbackUsed:true})
        showFeedback({...note,line:note.line+offset})
      }else showFeedback(response.message??'Local feedback unavailable.')
    }finally {setBusy(false)}
  }
  const recordRef=useRef(record)
  recordRef.current=record
  const container=useRef<HTMLElement>(null)
  const delays=delaysFor(item)
  const elapsed=useRef((delays[(record.unlocked??0)-1]??0)*60000)
  useEffect(()=>{
    let visible=false
    let last=performance.now()
    function reset(){last=performance.now()}
    document.addEventListener('visibilitychange',reset)
    const observer=new IntersectionObserver(entries=>{
      visible=entries.at(-1)?.isIntersecting??false
      reset()
    })
    const question=container.current?.closest('[data-question]')
    if(question) observer.observe(question)
    const timer=window.setInterval(()=>{
      const now=performance.now(), delta=now-last
      last=now
      if(!visible||document.visibilityState!=='visible'||delta>2500||document.querySelector('dialog[open]')) return
      elapsed.current+=delta
      const unlocked=unlockedAt(delays,elapsed.current)
      const current=recordRef.current
      if(unlocked>(current.unlocked??0)){
        const next={...current,unlocked}
        update(next)
      }
    },1000)
    return ()=>{
      clearInterval(timer)
      observer.disconnect()
      document.removeEventListener('visibilitychange',reset)
    }
  },[item.id])
  function update(next:AssessmentRecord){recordRef.current=next;save(JSON.stringify(next))}
  function submit(surrendered:boolean){
    if(surrendered&&!confirm('End this attempt and reveal the solution? Confirm the outcome on the Solution tab.')) return
    const credit=surrendered?Object.fromEntries(item.rubric.map(r=>[r.id,0])):{}
    showFeedback('');setReviewLine(1)
    const attempt={id:crypto.randomUUID(),answer,code,check,environment,artifact,csv,alternative:test||outdated?undefined:record.alternative,evidenceIssue:issue,verifiedTest:check?.startsWith('Passed · '),working,assisted:revealed||outsideHelp||!!record.feedbackUsed||record.hints>0||surrendered||!!record.solutionViewed||record.attempts.slice(round).some(a=>a.surrendered),surrendered,at:new Date().toISOString(),credit}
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
    if(!latest||decision==='done'&&!submittedWork) return
    const confirmed={...latest,assisted:latest.assisted||(!latest.decision&&revealed),id:latest.id??crypto.randomUUID(),decision}
    update({...record,attempts:[...record.attempts.slice(0,-1),confirmed]})
    onGrade(confirmed)
  }
  const verified=latest&&item.type!=='code'&&numbersVerified(item.id,latest.answer)
  const solutionUnlocked=!!latest&&(record.solutionViewed||latest.surrendered||(record.unlocked??0)>=3||verified)
  function surrender(){
    if(!latest||!confirm('Surrender this submission? It will count as assisted. Confirm your marks below to schedule a retry.')) return
    const ended={...latest,assisted:true,surrendered:true,decision:undefined,
      credit:Object.fromEntries(item.rubric.map(c=>[c.id,latest.credit[c.id]??0]))}
    update({...record,solutionViewed:true,attempts:[...record.attempts.slice(0,-1),ended]})
  }
  return <section className="assessment" ref={container}>
    <h3>Practice and assessment</h3>
    {practice&&<>
      <p>Independent retest · Solve again from scratch. Earlier submissions stay in Review. Using help marks this attempt assisted.</p>
      {item.id==='D06.1'&&<LeakageOrder answer={answer} edit={answer=>revise({answer})}/>}
      {starter&&<Runner retest={practice.workspaceId??'legacy-'+item.id.replace('.','-')+'-'+round} key={round} id={item.id} source={practice.source} edit={source=>revise({source})}
        busy={busy} setBusy={setBusy} workspace={practice.project} update={project=>revise({project})}
        history={practice.runs} save={runs=>revise({runs})}/>}
      <HandCalculation id={item.id} answer={answer} edit={answer=>revise({answer})}/>
      {latest?.decision&&<button disabled={busy} onClick={()=>update({...record,retest:undefined,alternative:undefined,alternativeFor:undefined,solutionViewed:true})}>Return to original workspace</button>}
    </>}
    {cleared&&(latest?.decision||revealed||!practice&&!latest&&mockDays.has(item.id.slice(0,3))&&values.has('v1/mock/'+item.id.slice(0,3)))&&
     <button disabled={busy} onClick={restart}>Start independent retest</button>}
    {item.type==='code'&&<p>Passing a test verifies only the listed outputs. Check your training procedure, held-out results, saved files and reasoning before confirming marks.</p>}
    {item.type==='code'&&<p>{check?'Current draft · Automated checks only · '+check:'Use Test for the listed checks. Unavailable or interrupted tests carry no marks.'}</p>}
     {revealed&&<p>Practice revealed the reference solution. This submission counts as assisted. Start a fresh retest to demonstrate independence.</p>}
    <label><input type="checkbox" checked={outsideHelp} disabled={outsideHelp} onChange={declareHelp}/> I used outside help</label>
    <small>{latest?.decision?'Applies to your next submission.':'Applies to the current unconfirmed submission and any revisions.'} Start a fresh retest to clear assistance.</small>
    {item.hints.slice(0,record.hints).map((hint,i)=><p key={i}>Hint {i+1}: <LessonText text={hint}/></p>)}
    <div className="controls">
      {record.hints<item.hints.length&&<button disabled={(record.unlocked??0)<=record.hints} onClick={()=>update({...record,hints:record.hints+1})}>Show hint {record.hints+1}</button>}
      {item.lesson.starter&&!test&&id!=='D12.5'&&<details><summary>Verified outside the IDE?</summary>
        <label>External verification · identify the run, expected result and observed result
          <textarea maxLength={1500} value={record.alternative??''} onChange={e=>update({...record,alternative:e.target.value,alternativeFor:e.target.value?verificationKey():undefined})}/>
        </label><p>Only use this if you tested this exact program elsewhere. Describe the check in at least six words. This is your own declaration.</p></details>}
      {hasWork&&issue&&<small role="status">{issue} You can submit partial work for review. Full credit requires a response of your own.</small>}
      <button disabled={busy||!hasWork} onClick={()=>submit(false)}>Submit attempt</button>
      <button disabled={busy} onClick={()=>submit(true)}>Give up and see solution</button>
    </div>
    <button className="inline-action" aria-expanded={solution} onClick={openSolution}>Solution</button>
    {solution&&<><h3>Final review</h3>{!latest&&<p>Submit your response above first.</p>}</>}
    {latest&&<>
      <p>Submitted {new Date(latest.at).toLocaleString()} · {latest.assisted?'Assisted':'Unaided'}{latest.surrendered?' · Gave up':''}</p>
      {solution&&(latest.answer!==answer||latest.code!==code||(latest.environment&&latest.environment!==environment)||(latest.working??'')!==(working??''))&&<p role="alert">Your draft has changed. This decision applies to the submitted version. Submit again in Learn to use your changes.</p>}
      <details open={solution}><summary>Submitted response{latest.environment?' · '+latest.environment:''}</summary><blockquote>{latest.answer||'(No written response)'}</blockquote>{latest.code&&<pre>{latest.code}</pre>}</details>
      {solution&&latest.alternative&&<blockquote>External verification · {latest.alternative}</blockquote>}
      {solution&&practicalEvidence[id]&&<section><h4>Frozen practical evidence</h4>
        <p>Report · {latest.answer.trim().split(/\s+/).filter(Boolean).length} words · target {id==='D12.5'?'100':id==='D19.5'?'250–350':'200'} words</p>
        <blockquote>{latest.artifact?.split('\n').slice(1).join('\n')||'No artifact recorded.'}</blockquote>
        {latest.csv&&<details><summary>Frozen submission.csv</summary><pre>{latest.csv}</pre></details>}
        {latest.artifact!==artifact&&<p>Evidence has changed since submission. Submit again to include your new checks.</p>}
      </section>}
      {latest.working&&<details open={solution}><summary>Submitted working</summary><Suspense><MathPreview text={latest.working} values={values}/></Suspense></details>}
      {!solution&&<button onClick={openSolution}>Review in Solution</button>}
      {solution&&solutionUnlocked&&!record.solutionViewed&&
        <button onClick={()=>update({...record,solutionViewed:true})}>Compare solution</button>}
      {solution&&!solutionUnlocked&&<p>Keep working with the question visible in Learn. Surrender to compare early with assistance.</p>}
      {solution&&!solutionUnlocked&&<button disabled={busy} onClick={surrender}>Surrender and reveal reference</button>}
      {solution&&record.solutionViewed&&item.id==='D03.2'&&<p>Alternative check: compute each weighted, signed dot product with the query, sum them and add the bias once.</p>}
      {solution&&record.solutionViewed&&<section className="reference"><h3>Reference solution</h3><WorkedSolution text={item.lesson.solution} mistake={item.lesson.mistake}/><Transfer id={item.id}/></section>}
      {solution&&<p>Automatic checks cover only the listed results. Review written reasoning yourself.</p>}
      {latest.check&&<p>Submitted version · Automatic check · {latest.check}</p>}
      {item.id==='D06.1'&&<p>Workflow order · {latest.answer.startsWith('Workflow · C → B → D → A\n')?'Correct':'Check your sequence'}</p>}
      {!latest.surrendered&&<CalculationCheck key={latest.id} id={item.id} answer={latest.answer}/>}
      {!latest.surrendered&&(solutionUnlocked||latest.verifiedTest)&&<details><summary>Optional local feedback</summary>
        <p>Ollama selects a rubric item and a line from up to 2,200 characters of your submission. Use the guided checks below and verify your work against the solution. Feedback never changes marks. Receiving feedback marks later attempts as assisted.</p>
        {Math.max(latest.answer.length,latest.code?.length??0)>2200&&<label>Start long excerpts at line
          <input type="number" min={1} disabled={busy} value={reviewLine} onChange={e=>{setReviewLine(Math.max(1,Number(e.target.value)));showFeedback('')}}/>
          Short submissions are reviewed from the beginning. Line numbers refer to the frozen response.
        </label>}
        <div className="controls">
          <button disabled={busy||!latest.answer.trim()} onClick={()=>reviewWork(latest.answer,'reasoning')}>Review reasoning locally</button>
          {item.type==='code'&&<button disabled={busy||!(latest.code??"").trim()} onClick={()=>reviewWork(latest.code,'code')}>Review code locally</button>}
        </div>
        <div aria-live="polite">{typeof feedback==='string'?feedback: <div className="rubric-feedback">
          <b>Rubric · {feedback.criterion}</b>
          <blockquote>Line {feedback.line}<pre>{feedback.quote}</pre></blockquote>
          <p>{feedback.comment}</p>
          {feedback.hint&&<p><strong>Next step</strong>　{feedback.hint}</p>}
          {feedback.check&&<p><strong>Try this</strong>　{feedback.check}</p>}
          <button onClick={()=>showFeedback('')}>Dismiss feedback</button>
        </div>}</div>
      </details>}
      {solution&&<>
      <h3>Self-assessment</h3>{!latest.decision&&<p>Provisional marks. Progress changes only after confirmation.</p>}<p>{markingGuide}</p>
      {item.rubric.map((c,i)=><label key={c.id} ><LessonText text={solutionUnlocked?c.criterion:'Criterion '+(i+1)}/> <select aria-label={solutionUnlocked?c.criterion:'Criterion '+(i+1)} value={latest.credit[c.id]??''} onChange={e=>score(c.id,e.target.value)}><option value="" disabled>Choose credit</option><option value="0">0</option><option value="1">1</option><option value="2">2</option></select></label>)}
      <p>{Object.keys(latest.credit).length===item.rubric.length?`Total: ${Object.values(latest.credit).reduce((a,b)=>a+b,0)} / ${item.rubric.reduce((a,b)=>a+b.max,0)}`:'Score all criteria to see your total.'}</p>
      <p>Compare the saved response with the reference. Checks and local feedback are advisory. Award full marks to confirm completion or record missing marks for a retry.</p>
      <div className="controls">
        {needsReview&&record.solutionViewed&&<label>One or more entries differ from the numerical check. Correct them in Learn or explain why the submitted result is equivalent. Use at least six words.
          <textarea aria-label="Justify an equivalent calculation" maxLength={1000} value={latest.manualCheck??''}
            onChange={e=>update({...record,attempts:[...record.attempts.slice(0,-1),{...latest,manualCheck:e.target.value}]})}/>
        </label>}
        {latest.decision&&latest.manualCheck&&<blockquote>Manual check · {latest.manualCheck}</blockquote>}
        {!submittedWork&&!needsReview&&<p>{missing||frozen?.issue} Submit a correction before confirming completion. You can still record missed marks for a retry.</p>}
        <button disabled={!submittedWork||!record.solutionViewed||!item.rubric.every(c=>latest.credit[c.id]===c.max)} onClick={()=>decide('done')}>Confirm done</button>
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

function independent(id:string,entries:Entry[],includeAssisted=false){
  const reviews=entries.filter((e):e is Review=>e.kind==='review'&&e.problemId===id)
  return !reviews.some(e=>e.due)&&reviews.some(e=>!e.ungraded&&!marksLost(e.grade)&&(includeAssisted||!e.attempt.assisted))
}
function resumeTarget(last:typeof items[number],entries:Entry[],values:Map<string,string>){
  return routeFor(sequence,last.id,values,id=>independent(id,entries)).next??last

}

function revealActiveProblem(){
  const target=document.getElementById('active-problem')
  const extension=target?.closest<HTMLDetailsElement>('details.lesson-extension')
  if(extension)extension.open=true
  target?.focus({preventScroll:true})
  target?.scrollIntoView({block:'start'})
}

function Extension({step,active,children}:{step:typeof items[number];active:boolean;children:React.ReactNode}){
  const panel=useRef<HTMLDetailsElement>(null)
  useLayoutEffect(()=>{if(active&&panel.current)panel.current.open=true},[active])
  return <details ref={panel} className="lesson-extension" id={'extension-'+step.id}>
    <summary>Extension · {step.id} · {step.title} · {step.id==='D25.4'?'60–130':step.id==='D27.4'?'20–65':step.minutes} min</summary>
    <small>Optional enrichment · outside required completion</small>
    {children}
  </details>
}

function App({initial,journal,damaged,initialMock}:{initial:Map<string,string>,journal:Map<string,Entry>,damaged:boolean,initialMock?:SimulationRecord}){
  const [records,setRecords]=useState(journal)
  const [route,navigate]=useState(location.hash)
  const [tab,setTab]=useState<Tab>('Learn')
  const lessonScroll=useRef(0)
  const demoStates=useRef(new Map<string,import('./curriculum/TeachingBlocks').DemoState>())
  const lessonDetails=useRef<string[]>([])
  const [initialNote,setInitialNote]=useState<{key:string;visit:number}>()
  const noteOrigin=useRef('')
  const searchAnchor=useRef<string|undefined>(undefined)
  function select(next:Tab){
    if(tab==='Learn'&&next!=='Learn') lessonScroll.current=window.scrollY
    if(next==='Notes'&&tab!=='Notes'){
      lessonScroll.current=window.scrollY
      noteOrigin.current=location.hash
      lessonDetails.current=Array.from(document.querySelectorAll('.daily-lesson details'))
        .map((el,i)=>el.hasAttribute('open')?String(i):'').filter(Boolean)
    }
    if(next==='Learn'&&tab==='Notes'&&noteOrigin.current===location.hash) requestAnimationFrame(()=>{
      document.querySelectorAll<HTMLDetailsElement>('.daily-lesson details')
        .forEach((el,i)=>el.open=lessonDetails.current.includes(String(i)))
      window.scrollTo(0,lessonScroll.current)
    })
    setTab(next)
    const target={Editor:'#active-problem .inline-editor',Solution:'#active-problem .assessment',Review:'.review-work',Notes:'.notebook',Learn:''}[next]
    if(target) requestAnimationFrame(()=>{
      const section=document.querySelector<HTMLElement>(target)
      if(!section) return
      section.tabIndex=-1
      section.focus({preventScroll:true})
      section.scrollIntoView({block:'start'})
    })
  }
  const [values,setValues]=useState(initial)
  const [runnerBusy,setRunnerBusy]=useState(false)
  const [pending,setPending]=useState(0)
  const [failed,setFailed]=useState(false)
  const [collapsed,collapse]=useState(false)
  const [timelineWidth,setTimelineWidth]=useState<number>()
  // Choose a position when opening so rotating the screen keeps a drawing mounted.
  const [tools,toggleTools]=useState<false|'inline'|'side'>(false)
  const [width,resize]=useState(32)
  const [practiceOpen,setPracticeOpen]=useState(false)
  const home=useRef<HTMLDialogElement>(null)
  const intro=useRef<HTMLDialogElement>(null)
  const [syllabusOpened,openSyllabus]=useState(false)
  const [variant,setVariant]=useState<Paper|undefined>(()=>papers(initial).find(p=>!p.finished))
  const [mock,setMock]=useState(initialMock)
  const [archive,setArchive]=useState('')
  const [mockOpen,setMockOpen]=useState(!!initialMock&&!initialMock.finishedAt)
  const item=items.find(x=>x.url===route)??first
  const {id,day}=item
  const calendar=studyDays(values)
  const dayIndex=calendar.indexOf(day)
  const previousDay=items.find(x=>x.day===calendar[dayIndex-1])
  const nextDay=items.find(x=>x.day===calendar[dayIndex+1])
  const closedDay=mockDays.has(day.id)||['D01','D25','D27'].includes(day.id)
  const [revealedDay,revealDay]=useState('')
  const hideTeaching=(closedDay||day.id==='D11')&&revealedDay!==day.id
  function save(k:string,value:string){
    store.write(k,value).catch(()=>setFailed(true))
  }
  useEffect(()=>store.subscribe(event=>{
    setPending(n=>n+(event.type==='pending'?1:-1))
  }),[])
  useEffect(()=>{
    function change(){
      const url=items.find(x=>x.url===location.hash)?.url??retiredRoute(location.hash)?.url??first.url
      if(location.hash!==url) history.replaceState(null,'',url)
      inlineRoute.current=''
      window.scrollTo(0,0)
      lessonScroll.current=0
      navigate(url);setTab(history.state?.notes?'Notes':history.state?.review?'Review':'Learn')}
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
  function checkedArtifact(id:string){
    const saved=values.get('v1/evidence/'+id)
    if(!saved?.startsWith('checked\n'))return false
    const raw=values.get(key(id,'Assessment'))
    if(!raw)return true
    const assessment:AssessmentRecord=JSON.parse(raw)
    const latest=assessment.attempts.slice(assessment.round??0).at(-1)
    // Preserve records from releases that predate frozen artifacts.
    return latest?.evidenceIssue===undefined||latest.artifact===saved&&latest.decision==='done'&&!latest.assisted
  }
  const entries=all.filter(e=>e.problemId===id)
  const defaultDays=retryDays(values.get('v1/settings/retryDays'))
  const mistakes=all.filter((e):e is Review=>e.kind==='review'&&(!!e.ungraded||marksLost(e.grade)>0))
  const queue=mistakes.filter(e=>e.due).sort((a,b)=>a.due.localeCompare(b.due))
  const checkpoint=queue.filter(e=>e.problemId.startsWith('D11.'))
  const quotes=entries.filter(e=>e.kind==='quote')
  const reviews=entries.filter(e=>e.kind==='review')
  const retrying=tab==='Review'&&reviews.some(e=>e.checks.length&&!e.checks.at(-1)?.grade)
  const wasRetrying=useRef(retrying)
  useLayoutEffect(()=>{
    if(wasRetrying.current&&!retrying&&tab==='Review'){
      document.querySelector<HTMLElement>('#active-problem .review-work')?.focus()
    }
    wasRetrying.current=retrying
  },[retrying,tab])
  function record(entry:Entry){
    const k=studyKey(entry)
    setRecords(prev=>new Map(prev).set(k,entry))
    save(k,JSON.stringify(entry))
  }
  function status(problemId:string){
    const results=all.filter((e):e is Review=>e.kind==='review'&&e.problemId===problemId)
    if(independent(problemId,all)) return 'Independent'
    const saved=values.get(key(problemId,'Assessment'))
    if(results.length||values.get('v1/'+problemId+'/Scratch')?.trim()) return 'Practising'
    if(saved){
      try{
        const a:AssessmentRecord=JSON.parse(saved)
        if(a.hints||a.attempts.length) return 'Practising'
      }catch{return 'Practising'}
    }
    const project=projectFor(problemId)
    if(values.get(key(problemId,'Learn'))||values.get(key(problemId,'Editor')))return 'Practising'
    if(project!==problemId){
      const runs=values.get(key(project,'Runs'))
      if(runs&&JSON.parse(runs).some((r:{task?:string})=>r.task===problemId))return 'Practising'
    }
    return 'New'
  }
  const ordered=useMemo(()=>studyTasks(sequence,values),[calendar])
  const counts=useMemo(()=>calendar.map(d=>{
    const group=ordered.filter(x=>x.day===d&&x.priority!=='Enrichment')
    const done=group.filter(x=>independent(x.id,all)).length
    const finished=group.filter(x=>independent(x.id,all,true)).length
    return {group,done,finished,pct:Math.round(100*finished/group.length)+'%'}
  }),[records,calendar,ordered])
  const chapterClips=useMemo(()=>Array.from(records.values()).filter(e=>e.kind==='quote').filter(q=>q.block.startsWith(day.id+'-')),[records,day.id])
  const required=counts[dayIndex].group
  const complete=counts[dayIndex].done
  const {slots,next}=routeFor(sequence,id,values,target=>independent(target,all))
  const resume=next??item
  const passage=(block:string,text:string)=><Passage block={block} text={text} quotes={quotes}/>
  useEffect(()=>{
    const current=document.querySelector<HTMLElement>('nav [aria-current]')
    const rail=current?.closest('nav')
    if(!current||!rail||collapsed)return
    function position(link:HTMLElement,container:HTMLElement){
      const box=link.getBoundingClientRect(),railBox=container.getBoundingClientRect()
      if(box.left<railBox.left||box.right>railBox.right)
        container.scrollLeft+=box.left-railBox.left-(railBox.width-box.width)/2
      if(box.top<railBox.top||box.bottom>railBox.bottom)
        container.scrollTop+=box.top-railBox.top-railBox.height/3
    }
    const observer=new ResizeObserver(()=>position(current,rail))
    observer.observe(rail)
    return ()=>observer.disconnect()
  },[id,collapsed,mockOpen,variant])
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
  const foundation=
    <details key={day.id} className="foundation recap">
      <summary>Quick review · {concept}</summary>
      <h3>What you need</h3>{passage('basics',basics)}
      <h3>How it works</h3>{passage('method',method)}
    </details>
  const blocks=chapterFor(day.id).blocks
  const flow=blocks.flatMap(section=>[
    {kind:'concept' as const,section},
    ...section.problems.map(problem=>({kind:'practice' as const,step:items.find(x=>x.id===problem)!}))
  ])
  const steps=flow.flatMap(node=>node.kind==='practice'?[node.step]:[])
  const cases=useRef(new Map<string,number>())
  const [supportDay,setSupportDay]=useState('')
  useEffect(()=>setSupportDay(''),[day.id,tab,hideTeaching])
  const [readThrough,setReadThrough]=useState(false)
  const controls=useMemo(()=>({busy:runnerBusy,setBusy:setRunnerBusy,states:demoStates.current,cases:cases.current}),[runnerBusy])
  const notes=tab==='Notes'
  const readingLesson=!notes&&!retrying
  const reading=useReading(day.id,readingLesson&&!mockOpen&&!variant,route,revealDay)
  function openProblem(url:string){
    select('Learn')
    if(route!==url){
      focusQuestion.current=true
      location.hash=url
    }else requestAnimationFrame(()=>revealActiveProblem())
  }
  function openDay(url:string,catchUp=false){
    if(catchUp){openProblem(url);return}
    const target=items.find(x=>x.url===url)!
    reading.save()
    select('Learn')
    const place=savedPlace(target.day.id)
    const destination=items.find(x=>x.id===place?.section&&x.day===target.day)?.url??url
    if(target.day===day&&readingLesson&&place)return
    if(location.hash===destination){window.scrollTo(0,0);return}
    reading.pending.current=target.day.id
    location.hash=destination
  }
  // Only explicit links move the viewport. Editing updates the resume target in place.
  const focusQuestion=useRef(false)
  const inlineRoute=useRef('')
  const focusPosition=useRef<{node:HTMLElement;top:number}|null>(null)
  useLayoutEffect(()=>{
    const anchor=focusPosition.current
    focusPosition.current=null
    if(anchor?.node.isConnected){
      // Closing the previous answer panel can move the new input before the click lands.
      window.scrollBy(0,anchor.node.getBoundingClientRect().top-anchor.top)
    }
  },[route])
  useEffect(()=>{
    if(inlineRoute.current===route){
      inlineRoute.current=''
      return
    }
    if(reading.restored.current===route&&!searchAnchor.current)return
    if(searchAnchor.current){
      reveal(searchAnchor.current)
      searchAnchor.current=undefined
    }else if((focusQuestion.current||steps.find(x=>!isPractice(x.id))!==item)&&tab==='Learn'){
      focusQuestion.current=false
      const target=document.getElementById('active-problem')
      target?.focus({preventScroll:true})
      target?.scrollIntoView({block:'start'})
    }
  },[route])
  const skipTools=<button className="skip-tools" onClick={()=>document.querySelector<HTMLElement>('aside')?.focus()}>Skip to study tools</button>
  const histories=new Map<string,import('./Experiments').Entry[]>()
  const headings=pages(items,values).filter(n=>!n.privateKey).map(n=>({key:n.key,title:titleOf(n),id:n.topic?.id}))
  // Both layouts edit the same draft. Retest working lives with its own answer.
  function scratchpad(){
    const field=key(id,'Assessment')
    const assessment:AssessmentRecord|undefined=JSON.parse(values.get(field)??'null')
    const retest=assessment?.retest
    const regular='v1/'+id+'/Scratch'
    return <Scratch key={id+'-'+(retest?.workspaceId??(retest?'legacy':'original'))}
      id={id} values={values} edit={edit} retest={!!retest}
      value={(retest?retest.working:values.get(regular))??''}
      change={working=>retest
        ?edit(field,JSON.stringify({...assessment,retest:{...retest,working}}))
        :edit(regular,working)}/>
  }
  function practice(problem:typeof item){
    const active=problem.url===route
    const item=problem
    const {id,lesson}=problem
    const position=steps.filter(x=>!isPractice(x.id)).indexOf(item)
    function activate(event:React.SyntheticEvent<HTMLElement>){
      if(active||!readingLesson)return
      const node=event.currentTarget
      focusPosition.current={node,top:node.getBoundingClientRect().top}
      inlineRoute.current=item.url
      history.replaceState(null,'',item.url)
      navigate(item.url)
      setTab('Learn')
    }
    const entries=all.filter(e=>e.problemId===id)
    const quotes=entries.filter(e=>e.kind==='quote')
    const reviews=entries.filter(e=>e.kind==='review')
    const passage=(block:string,text:string)=><Passage id={id.slice(0,3)+'-box-'+id+'-'+block} block={block} text={text} quotes={quotes}/>
    const [reading,url]=readings[lesson.reading]
    const guide=readingAt(id,lesson.reading)
    const projectId=projectFor(id)
    const adapted=/^D08\.P[123]$/.test(id)
    const closedBook=hideTeaching&&(closedDay||id==='D11.2')
    const imported=values.get('v1/private/'+id)
    function grade(a:AssessmentRecord['attempts'][number]){
      const attempt={id:a.id!,problemId:id,submittedAt:a.at,assisted:a.assisted,response:{answer:a.answer,source:a.code,...(a.check?{check:a.check}:{}),...(a.working?{working:a.working}:{})}}
      const grade={attemptId:attempt.id,rubricVersion:1,credit:a.credit,max:item.rubric.reduce((n,c)=>n+c.max,0)}
      const fresh=gradedEntry(item,attempt,grade,item.title,values.get(key(id,'Review'))??'',defaultDays)
      const previous=reviews.find(e=>e.id===attempt.id)
      const due=previous&&marksLost(previous.grade)>0&&marksLost(grade)>0?previous.due:fresh.due
      record({...fresh,...previous,attempt,grade,due,selfAssessed:true})
    }
    const field=key(id,'Learn')
    const source=values.get(key(projectId,'Editor'))??(projectId===id?lesson.starter??'':sharedSource(projectId))
    const workspace=values.get(key(projectId,'Project'))
    const responseCode=submittedSource(source,workspace)
    const historyText=values.get(key(projectId,'Runs'))
    if(historyText&&!histories.has(projectId)) histories.set(projectId,JSON.parse(historyText))
    const runs=histories.get(projectId)??[]
    const project=workspace?JSON.parse(workspace):fresh
    const tested=runs.find(run=>matchesTest(run,id,source,project))
    const check=tested&&(tested.status==='ok'||tested.status==='failed')?testSummary(tested.status,tested.diagnostic?.label??tested.check??tested.dataset):undefined
    const originalDraft=!!(values.get('v1/'+id+'/Scratch')?.trim()||values.get(key(id,'Learn'))?.trim()||values.get(key(projectId,'Editor'))?.trim())
    const assessment:AssessmentRecord|undefined=values.has(key(id,'Assessment'))?
      JSON.parse(values.get(key(id,'Assessment'))!):undefined
    const retry=assessment?.retest
    const hasDraft=retry?!!(retry.working?.trim()||retry.answer.trim()||retry.source.trim()!==(projectId===id?lesson.starter??'':sharedSource(projectId)).trim()):originalDraft
    const mixedHelp=referencesFor(id,values).some(k=>!retry?.exposedSets?.includes(k))
    const usedHelp=!!(mixedHelp||assessment?.outsideHelp||assessment?.feedbackUsed||assessment?.hints||assessment?.solutionViewed||assessment?.attempts.slice(assessment.round??0).some(a=>a.surrendered))
    const role=boxGuide(id)
    const example=passage('example',lesson.example)
    const method=<>
      {passage('explanation',lesson.explanation)}
      <h3>{lesson.step}</h3>
      {passage('walkthrough',lesson.walkthrough)}
      {role==='task'
        ?<details className="box-help"><summary>See a worked example</summary>{example}</details>
        :<><h3>Worked example</h3>{example}</>}
    </>
    const walkthrough=<div data-guide={role}>
      <details><summary>Quick refresher</summary>
        <p>Prerequisites — {lesson.prerequisites}</p>
        {passage('refresher',lesson.refresher)}</details>
      {role==='review'
        ?<details className="box-help"><summary>Review the method · {lesson.step}</summary>{method}</details>
        :<><h3>{role==='task'?'How to approach this task':'Key idea'}</h3>{method}</>}
      <details><summary>Optional reading · {lesson.reading} · {guide.section}</summary>
        <a href={url+guide.fragment} target="_blank" rel="noreferrer">{reading} ↗</a>
        <p>{guide.access}. Offline alternative — {guide.offline}.</p>
      </details>
    </div>
    return <div className="practice" key={id} id={active?'active-problem':undefined} tabIndex={-1}
      data-step={id} onFocusCapture={activate} onClickCapture={activate}>
        <div className="step-heading">
          <small>{isPractice(id)?(item.priority==='Enrichment'?'Optional practice':item.priority+' practice'):'Problem '+(position+1)+' of '+steps.filter(x=>!isPractice(x.id)).length} · {status(id)}</small>
          <h2>{item.title}</h2>
        </div>
        <div className="workspace-bar">
          <button aria-expanded={active&&!!tools} onClick={()=>toggleTools(active&&tools?false:matchMedia('(max-width:1100px)').matches?'inline':'side')}>Math scratchpad</button>
          {active&&tools==='side'&&<label>Panel width <input type="range" min="22" max="46" value={width} onChange={e=>resize(Number(e.target.value))}/></label>}
        </div>
        {active&&tools==='inline'&&readingLesson&&scratchpad()}
        <article aria-label={id+' · '+item.title}>
          <h3><b>{id}</b>　{item.priority}　·　{id==='D25.4'?'60–130':id==='D27.4'?'20–65':item.minutes} min　·　{item.difficulty}</h3>
          {readingLesson&&<Diagnostic id={id} go={!retry&&(assessment?.attempts.length||reviews.length)?followLesson:undefined}/>}
          {readingLesson&&campPriority[id]&&<p className="camp-note">Now required for camp progress · originally {item.sourceLabel}. Previous marks stay unchanged.</p>}
          {readingLesson&&shortRoutes[day.id]&&id===day.id+'.5'&&<details className="short-route">
            <summary>15-minute option · {shortRoutes[day.id][0]}</summary>
            <p>{shortRoutes[day.id][1]}</p>
            <p>Spend five minutes tracing the example, five changing a number and five explaining your result. This can free {trade(day.id,values).free} minutes in your current plan. Keep the full exercise below for deeper practice.</p>
          </details>}
          {readingLesson&&practicalEvidence[id]&&<Evidence id={id} complete={checkedArtifact(id)&&independent(id,all)} value={values.get('v1/evidence/'+id)} save={v=>edit('v1/evidence/'+id,v)}/>}
          {readingLesson&&<section key={id}>
            <h2>{lesson.objective}</h2>
            <div hidden={closedBook}>{walkthrough}</div>
            {adapted&&<p className="credit">Adapted from Eljakim Schrijvers, IAIO Training (January 2026), §8.11 p. 177, exercise {id.at(-1)}. Changed inputs, rules and analysis.
              <a href={readings.R4[1]+'#page=177'} target="_blank" rel="noreferrer">Original ↗</a>
              <a href="https://creativecommons.org/licenses/by-nc/4.0/" target="_blank" rel="noreferrer">CC BY-NC 4.0 ↗</a></p>}
            <Clip active={active} key={id} problem={item} quotes={quotes} save={record}
              headings={headings.filter(n=>n.id!==id)}/>
            <h3>Your turn</h3>
          </section>}
          {!retrying&&<>
          <div data-question tabIndex={-1}>
          {passage('prompt',item.prompt)}
          {readingLesson&&!closedBook&&!assessment?.retest&&<QuestionReference id={id} quotes={quotes}/>}
          {imported&&!assessment?.retest&&<details><summary>Imported response · ungraded</summary>
            <blockquote>{imported}</blockquote><small>Saved privately with {id}. Your current draft stays separate.</small>
          </details>}
          {id==='D03.3'&&<a href={readings.R18[1]} target="_blank" rel="noreferrer">R18 · SVM guide ↗</a>}
          {['D19.5','D23.5'].includes(id)&&<a href={items.find(x=>x.id===day.id+'.4')!.url}>
            Return to {day.id}.4 to export or score your final submission
          </a>}
          {!assessment?.retest&&<>
          {id==='D06.1'&&<LeakageOrder answer={values.get(field)??''} edit={v=>edit(field,v)}/>}
          <div className={lesson.starter?"inline-editor lab":"inline-editor"}>
            {lesson.starter?<h3>Python workspace</h3>:<small>Optional scratch code</small>}
            <button onClick={()=>{select('Editor');requestAnimationFrame(()=>document.querySelector<HTMLTextAreaElement>('#active-problem .inline-editor textarea')?.focus())}}>Editor</button>
            {lesson.starter?<Runner key={id} id={id} source={source}
              reference={readingLesson&&!closedBook?<QuestionReference id={id} expanded editor/>:undefined}
            busy={runnerBusy} setBusy={setRunnerBusy} workspace={workspace} update={v=>edit(key(projectId,'Project'),v)}
            history={values.get(key(projectId,'Runs'))} save={v=>edit(key(projectId,'Runs'),v)}
            edit={v=>editor({type:'edit',file:'main.py',projectId,source:v})}/>:active&&tab==='Editor'&&
              <label>main.py<PythonEditor aria-label="main.py" className="code" spellCheck={false} value={source}
                onChange={e=>edit(key(projectId,'Editor'),e.target.value)}/></label>}
          </div>
          {lesson.starter&&<h3>Explain your result</h3>}
          <HandCalculation id={id} answer={values.get(field)??''} edit={v=>edit(field,v)}/>
          </>}
          <Assessment saveEvidence={v=>edit('v1/evidence/'+id,v)} workspaceSource={source} workspace={project} runs={runs} cleared={!reviews.some(e=>e.due)&&!independent(id,all)} values={values} solution={active&&tab==='Solution'} openSolution={()=>select('Solution')} check={check} key={id} busy={runnerBusy} setBusy={setRunnerBusy} onGrade={grade} item={item} answer={values.get(key(id,'Learn'))??''} code={responseCode} record={assessment??{hints:0,attempts:[]}} save={v=>edit(key(id,'Assessment'),v)}/>
          </div>
          <details key={'exit-'+id}><summary>Exit check</summary><p><LessonText text={lesson.exit}/></p></details>
          <button className="inline-action" aria-expanded={active&&tab==='Review'} onClick={()=>select(active&&tab==='Review'?'Learn':'Review')}>Review</button>
          </>}
          {active&&tab==='Review'&&<section className="review-work" tabIndex={-1}>
            {!retrying&&<label>Error log<textarea aria-label="Error log" placeholder="What went wrong? What will you check next time?"
              value={values.get(key(id,'Review'))??''} onChange={e=>edit(key(id,'Review'),e.target.value)}/></label>}
            <ReviewPanel openSolution={()=>select('Solution')} hasDraft={hasDraft} usedHelp={usedHelp} days={defaultDays} setDays={n=>edit('v1/settings/retryDays',String(n))} key={id} problem={item} title={item.title} entries={reviews}
            response={{answer:retry?.answer??values.get(key(id,'Learn'))??'',source:retry?submittedSource(retry.source,retry.project):responseCode,...(retry?.working?{working:retry.working}:{})}}
            misconception={lesson.mistake} fix={values.get(key(id,'Review'))??''} save={record}/></section>}
        </article>
        {skipTools}
    </div>
  }
  function explore(anchor:string){
    home.current?.close()
    const dest=items.find(x=>x.day.id===anchor.slice(0,3))!
    select('Learn')
    if(dest.url===route)requestAnimationFrame(()=>reveal(anchor+'-more'))
    else{searchAnchor.current=anchor+'-more';location.hash=dest.url}
  }
  function followLesson(target:string){
    const d=target.slice(0,3)
    revealDay(d)
    select('Learn')
    if(day.id===d)requestAnimationFrame(()=>reveal(target))
    else{searchAnchor.current=target;location.hash=items.find(x=>x.day.id===d)!.url}
  }
  if(variant)return <><BackupPanel hidden/><small role={failed?'alert':undefined}>{failed?'Browser save failed. Copy your work before leaving.':pending?'Saving…':'Saved locally'}</small><Variant key={variant.deadline} paper={variant} edit={edit} exit={()=>setVariant(undefined)}/></>
  if(mockOpen&&mock) return <><header><strong><b>✦</b> CAIO</strong><small role={failed?"alert":undefined}>{failed?'Save failed · copy your work':pending?'Saving…':'Saved locally'}</small></header>
    <BackupPanel hidden/><Suspense fallback={<p>Opening simulation…</p>}><Simulation initial={mock} questions={sequence.filter(x=>x.day.id===mock.day)}
      save={next=>{
        for(const [id,help] of Object.entries(next.help??{})){
          if(!help||mock.help?.[id])continue
          const attemptId='mock-'+next.deadline+'-'+id.replace('.','-')
          const previous=all.find(e=>e.kind==='review'&&e.problemId===id&&e.attempt.id===attemptId)
          if(previous?.kind==='review')record({...previous,attempt:{...previous.attempt,assisted:true}})
        }
        setMock(next)
        edit(archive||'v1/mock/'+next.day,JSON.stringify(next))
      }}
      grade={(problemId,state,source)=>{
        const q=items.find(x=>x.id===problemId)!
        const attemptId='mock-'+state.deadline+'-'+problemId.replace('.','-')
        const attempt={id:attemptId,problemId,submittedAt:new Date(state.finishedAt!).toISOString(),assisted:!!state.help?.[problemId],
          response:{answer:state.answers[problemId]??'',source,mode:'Simulation'}}
        const grade={attemptId,rubricVersion:1,credit:state.credit![problemId],max:q.rubric.reduce((n,c)=>n+c.max,0)}
        const entry=gradedEntry(q,attempt,grade,q.title,'',defaultDays)
        const previous=records.get(studyKey(entry))
        record({...entry,...(previous?.kind==='review'?previous:{}),attempt,grade,selfAssessed:true,
          due:previous?.kind==='review'&&marksLost(previous.grade)&&marksLost(grade)?previous.due:entry.due})
      }} exit={anchor=>{setArchive('');setMockOpen(false);if(anchor)followLesson(anchor)}}/></Suspense></>
  const simulationKey='v1/mock/'+day.id
  const historyKeys=[simulationKey,...Array.from(values.keys()).filter(k=>k.startsWith(simulationKey+'/')).sort().reverse()].filter(k=>values.has(k))
  const simulationType=day.id==='D26'?'theory':'practical'
  return <>
    <header className="guide-bar"><strong><b>✦</b> CAIO</strong>
      <button className="timeline-toggle" aria-expanded={!collapsed} aria-controls="timeline" onClick={()=>collapse(!collapsed)}>{collapsed?'Show timeline':'Hide timeline'}</button>
      <button onClick={()=>{home.current?.showModal();home.current?.scrollTo(0,0)}}>Home</button>
      <button disabled={runnerBusy} onClick={()=>setPracticeOpen(true)}>Practice hub</button>
      {practiceOpen&&<Suspense fallback={<span>Opening practice…</span>}><Practice review={openReview} items={items} values={values} edit={edit} reviews={all.filter((e):e is Review=>e.kind==='review')}
        close={()=>setPracticeOpen(false)} problem={openProblem} lesson={followLesson} busy={runnerBusy} setBusy={setRunnerBusy}
        status={failed?'Save failed. Copy your response.':pending?'Saving…':'Saved locally'}/></Suspense>}
      <dialog ref={home} className="home-panel" aria-label="Study overview">
        <div className="dialog-heading"><h2>Study overview</h2>
          <button onClick={()=>home.current?.close()}>Close</button>
        </div>
        <button className="resume-study" onClick={()=>{home.current?.close();openProblem(resume.url)}}>Resume {resume.id} · {resume.title}</button>
        <p>{resume.day.id} checkpoint · {resume.day.passRule}</p>
        <h3>Required practice · {counts.reduce((n,c)=>n+c.done,0)} of {counts.reduce((n,c)=>n+c.group.length,0)} independent</h3>
        <PhaseMap calendar={calendar} counts={counts} values={values} open={d=>{
          home.current?.close()
          openDay(items.find(x=>x.day===d)!.url)
        }}/>
        <button onClick={()=>{home.current?.close();intro.current?.showModal()}}>D00 · Foundations of AI and agents · optional</button>
        <Release busy={runnerBusy} setBusy={setRunnerBusy}/>
        <section className="readiness"><h3>Practical readiness · {Object.keys(practicalEvidence).filter(id=>independent(id,all)&&checkedArtifact(id)).length} / 3 self-checked</h3>
          <p>Progress counts your grades. Readiness also needs evidence from your final run.</p>
          {Object.keys(practicalEvidence).map(id=><button key={id} onClick={()=>{home.current?.close();openProblem(items.find(x=>x.id===id)!.url)}}>
            {id} · {!checkedArtifact(id)?'Record evidence':!independent(id,all)?'Independent credit needed':'Self-checked'}
          </button>)}
        </section>
        <details><summary>What counts toward completion?</summary>
          <p>Earn full credit without assistance and clear outstanding retries. Priority and Core count. Enrichment is optional. The fifteen former extensions below now count toward camp progress. Earlier grades and timed papers are unchanged.</p>
          {sequence.filter(x=>campPriority[x.id]).map(x=><button key={x.id} onClick={()=>{
            home.current?.close();openProblem(x.url)
          }}>{x.id} · {x.priority} · {x.title} · {status(x.id)}{practicalEvidence[x.id]?
            (checkedArtifact(x.id)?' · evidence recorded':' · evidence needed'):''}</button>)}
        </details>
        <Tradeoffs values={values}/>
        <details><summary>Stage 2 · optional applications by day</summary>
          <p>Start with a retry or the next rehearsal. Use only available time after official sessions. Your D18 compact route stays unchanged.</p>
          {Object.entries(modules).map(([anchor,[name,minutes]])=>{
            const d=anchor.slice(0,3)
            const available=reviewMinutes(d,values)
            const reason=available<minutes?'Defer · '+available+' min after required work and lectures':queue.some(q=>q.problemId.startsWith(d+'.'))?'Review a missed skill':calendar.slice(dayIndex).find(x=>x.id===d||mockDays.has(x.id))?.id===d?'Before next mock':'Optional'
            return <button key={anchor} onClick={()=>explore(anchor)}>{d} · {name} · {minutes} min · {reason}</button>
          })}
        </details>
        <h3>Corrections due now</h3>
        {queue.filter(e=>Date.parse(e.due)<=Date.now()).map(e=><button key={e.id} onClick={()=>{home.current?.close();openReview(e)}}>{e.problemId} · {e.skill}</button>)}
        {!queue.some(e=>Date.parse(e.due)<=Date.now())&&<p>No corrections due.</p>}
        <OfficialMock/>
        <h3>Local simulations</h3>
        {days.filter(d=>mockDays.has(d.id)).map(d=><button key={d.id} onClick={()=>{
          home.current?.close();location.hash=sequence.find(x=>x.day===d)!.url;select('Learn');window.scrollTo(0,0)
        }}>{d.id} · {d.title} · {d.minutes} min · {values.has('v1/mock/'+d.id)?'Review':'Open practice'}</button>)}
      </dialog>
      {!syllabusOpened?<button onClick={()=>openSyllabus(true)}>Syllabus</button>:
       <Suspense fallback={<button disabled>Opening syllabus…</button>}><Syllabus tasks={sequence} current={id} values={values} edit={edit}
        reviews={all.filter((e):e is Review=>e.kind==='review')} mistakes={mistakes} progress={status}
        go={target=>{
          if(target==='D00'){intro.current?.showModal();return}
          reading.save()
          if(target.includes('.')){openProblem(items.find(x=>x.id===target)!.url);return}
          followLesson(target)
        }}/></Suspense>}
      <Planner blocks={sequence} current={day.id} done={new Set(sequence.filter(x=>independent(x.id,all)).map(x=>x.id))}
        values={values} edit={edit} open={openDay}/>
      <Search values={values} note={key=>{
        // The notebook may have switched pages since the previous search.
        setInitialNote(previous=>({key,visit:(previous?.visit??0)+1}))
        select('Notes')
      }} items={()=>items.map(x=>({...x,status:status(x.id),retest:inRetest(values,x.id)}))} open={(url,anchor)=>{
        if(anchor) revealDay(anchor.split('-')[0])
        if(location.hash!==url){
          searchAnchor.current=anchor
          location.hash=url
        }
        select('Learn')
        window.scrollTo(0,0)
        if(route===url) requestAnimationFrame(()=>anchor?reveal(anchor):revealActiveProblem())
      }}/>
      <div className="tabs" role="group" aria-label="Study views">
        <button aria-pressed={!notes} onClick={()=>select('Learn')}>Learn</button>
        <button aria-pressed={notes} onClick={()=>{if(!notes)setInitialNote(undefined);select('Notes')}}>Notes</button>
      </div>
      <small role={failed?"alert":undefined}>{failed?'Save failed · copy your work':pending?'Saving…':'Saved locally'}</small></header>
    <div className={'layout'+(collapsed?' folded':'')+(tools==='side'&&readingLesson?' tools':'')}
      style={{'--tool-width':width+'%','--timeline-width':timelineWidth&&timelineWidth+'px'} as React.CSSProperties}>
      {skipTools}
      <nav id="timeline" aria-label="Timeline">

        {calendar.map((d,i)=><section key={d.id}>
          {phases[d.id]&&<h3>{phases[d.id]}</h3>}
          <a className="day" aria-current={d===day?'page':undefined}
            onClick={e=>{
              if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
              e.preventDefault();openDay(e.currentTarget.hash)
            }}
            href={items.find(x=>x.day===d)!.url}><b>{d.id}</b> {d.title}<span className="day-meter"
              title={counts[i].finished+' of '+counts[i].group.length+' required completed, including assisted · '+counts[i].done+' independent'}
              aria-label={counts[i].pct+' completed including assisted'} data-percent={counts[i].pct} style={{'--done':counts[i].pct} as React.CSSProperties}/></a>
        </section>)}
      </nav>
      <TimelineDivider collapsed={collapsed} toggle={collapse} resize={setTimelineWidth}/>
      <FoundationsIntro dialog={intro} battery={items.find(x=>x.id==='D15.P7')!.url}/>
      <div className={readingLesson&&tools!=='side'?'study-sheet wrap-lesson':'study-sheet'}>
      {dayTools()}
      <main>
        {notes?<h1>Concept notes</h1>:<>
        <h3 className="day-caption">{day.id} · {complete} of {required.length} independent · {plannedMinutes(day.id,values)} min</h3>
        <h1>{day.title}</h1>
        {['D19','D23'].includes(day.id)&&<p>The timed IDE tests {day.id==='D19'?'text classification with a saved model.joblib':'the sensor dataset'}. Choose this route for local lab marks. Other paper options need separate manual verification.</p>}
        {day.id==='D01'&&readingLesson&&<button onClick={()=>intro.current?.showModal()}>Before D01 · Open optional D00 foundations</button>}
        {readingLesson&&<div className="lesson-actions">
          <select aria-label="Jump within this day" value="" onChange={e=>{
            const target=e.target.value
            if(target==='checkpoint')reveal('day-checkpoint')
            else if(target.startsWith('#'))openProblem(target)
            else if(target)followLesson(target)
          }}>
            <option value="" disabled>Jump to…</option>
            {!hideTeaching&&<optgroup label="Lesson">
              {blocks.map(b=><option key={b.anchor} value={b.anchor}>{b.title}</option>)}
            </optgroup>}
            <optgroup label="Problems">
              {steps.map(q=><option key={q.id} value={q.url}>{q.id} · {q.title}{q.priority==='Enrichment'?' (optional)':''}</option>)}
            </optgroup>
            <option value="checkpoint">Day checkpoint</option>
          </select>
          {reading.arrived&&<button className="back-to-start restored" onClick={reading.fromTop}>Start from the top</button>}
          <button className="show-day-tools" aria-controls="day-tools" onClick={()=>{
            const panel=document.querySelector('aside')
            panel?.focus({preventScroll:true})
            panel?.scrollIntoView({block:'start'})
          }}>Day tools</button>
          <Notation day={day.id} key={day.id}/></div>}
        {!retrying&&mockDays.has(day.id)&&<OfficialMock key={'bank-'+day.id} part={simulationType}/>}
        {readingLesson&&mockDays.has(day.id)&&<VariantMenu key={day.id} day={day.id} values={values} edit={edit} open={setVariant} busy={runnerBusy}/>}
        {readingLesson&&['D07','D21'].includes(day.id)&&<button onClick={()=>explore('D18-1')}>D18 · Grammar and sequence inference</button>}
        {readingLesson&&day.id==='D16'&&<button onClick={()=>explore('D10-2')}>D10 · Recurrent gradient paths</button>}
        {readingLesson&&day.id==='D18'&&<button onClick={()=>explore('D24-1')}>D24 · Full transformer block</button>}
        {readingLesson&&day.id==='D23'&&<button onClick={()=>{
          revealDay(day.id)
          requestAnimationFrame(()=>reveal('D23-2'))
        }}>Open alternative delivery rehearsal · untimed</button>}
        {readingLesson&&<div className="day-intro">
          <p>{studyIntro(day.id)??objectives[day.id]}</p>
          {day.id>='D19'&&<Competition key={day.id} day={day.id} values={values} edit={edit}
            open={target=>openProblem(items.find(q=>q.id===target)!.url)} queue={queue} review={openReview}/>}
          <RequiredList key={'required-'+day.id} tasks={required} slots={slots} values={values}
            done={target=>independent(target,all)} open={openProblem}/>
          {mockDays.has(day.id)&&<p className="camp-note">Use the timed block for the paper. Read worked examples and review mistakes outside that block.</p>}
          {(closedDay||day.id==='D11')&&<button className="day-explanations" aria-expanded={!hideTeaching}
            onClick={()=>revealDay(hideTeaching?day.id:'')}>
            {hideTeaching?'Show day explanations after your attempt':'Hide day explanations'}
          </button>}
          <div hidden={hideTeaching}>{foundation}
            {!hideTeaching&&tab==='Learn'&&<details className="support" key={'support-'+day.id}
              onToggle={e=>setSupportDay(e.currentTarget.open?day.id:'')}>
              <summary>Study tools · optional</summary>
              {supportDay===day.id&&<Suspense fallback={<small>Opening study tools…</small>}>
                <Guide day={day.id} tasks={ordered} due={queue.map(q=>q.problemId)} done={(target,help)=>independent(target,all,help)}/>
              </Suspense>}
            </details>}
            <label className="example-mode"><input type="checkbox" checked={readThrough} onChange={e=>setReadThrough(e.target.checked)}/> Show all worked steps as I read</label>
          </div>
        </div>}

        {mockDays.has(day.id)&&<p>Local practice · {day.minutes<300?'Shortened rehearsal':'Full rehearsal'} · {day.minutes} min planned · Untimed practice with study aids</p>}
        {!retrying&&tab==='Learn'&&rehearsal[day.id]&&<details key={'example-'+day.id} className="foundation">
          <summary>Before the mock · offline worked example</summary>
          {rehearsal[day.id].map((text,i)=><p key={i}>{text}</p>)}
        </details>}
        {!retrying&&mockDays.has(day.id)&&<section className="mock-start"><p>Timed {simulationType} simulation · {day.minutes} minutes. The {steps.filter(x=>isPractice(x.id)).length} optional questions stay outside the timed paper. Simulation answers are saved separately.</p>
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
        {!retrying&&day.id==='D13'&&<ScientificArchive values={values}/>}
        </>}
        {notes?<article>
          {tab==='Notes'&&<Suspense fallback={<p>Opening Notes…</p>}><Notebook save={record} back={(problem,block)=>{
            if(block?.match(/^D\d\d-\d+-example$/)){
              const key='worked-'+block.slice(0,-8)
              if(!cases.current.has(key))cases.current.set(key,-1)
            }
            const source=items.find(x=>x.id===problem)!
            if(problem!==id){history.pushState({},'',source.url);navigate(source.url)}
            revealDay(source.day.id)
            select('Learn')
          }} key={initialNote?.visit} initialNote={initialNote?.key} id={id} items={items} values={values} quotes={all.filter(e=>e.kind==='quote')} edit={edit} open={url=>{
            if(url!==location.hash) history.pushState({notes:true},'',url)
            navigate(url)
            select('Notes')
            document.querySelector('main')?.scrollIntoView()
          }}/></Suspense>}
        </article>:retrying?practice(item):<div className="daily-lesson" key={day.id}>
          {flow.map(node=>node.kind==='concept'
            ?<Fragment key={node.section.anchor}>
               <TeachingStep quotes={chapterClips} readThrough={readThrough} section={node.section} hidden={hideTeaching} controls={controls}/>
               {!hideTeaching&&<Clip chapter={node.section.anchor} active problem={items.find(x=>x.id===node.section.problems[0])!}
                 quotes={chapterClips.filter(q=>q.block.startsWith(node.section.anchor+'-'))} save={record} headings={headings}/>}
             </Fragment>
            :node.step.priority==='Enrichment'
              ?<Extension key={node.step.id} step={node.step} active={node.step.id===id}>{practice(node.step)}</Extension>
              :practice(node.step))}
          <div className="day-finish"><h2 id="day-checkpoint" tabIndex={-1}>Day checkpoint</h2><p>{chapterFor(day.id).pass}</p>
            {!hideTeaching&&<Recall day={day.id} go={followLesson}/>}
            <button onClick={()=>{reading.fromTop();document.querySelector<HTMLButtonElement>('.guide-bar .tabs button')?.focus({preventScroll:true})}}>Back to top ↑</button>
          </div>
        </div>}
        <footer onClick={e=>{
          const link=(e.target as Element).closest('a')
          if(link?.hash.startsWith('#/day/')&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){e.preventDefault();openDay(link.hash)}
        }}>{!notes&&previousDay&&<a href={previousDay.url}>← Previous day</a>}
          {tab!=='Learn'?<button onClick={()=>{
            select('Learn')
            requestAnimationFrame(()=>{
              document.querySelector<HTMLElement>('.tabs button')?.focus({preventScroll:true})
              window.scrollTo(0,lessonScroll.current)
            })
          }}>Back to lesson</button>:null}
          {!notes&&nextDay&&<a className="next" href={nextDay.url}>Next day · {nextDay.day.title} →</a>}</footer>
      </main>
      </div>
    </div>
  </>

  function dayTools(){
    return <aside id="day-tools" tabIndex={-1}>
        {readingLesson&&<button className="return-from-tools" onClick={()=>{
          const trigger=document.querySelector<HTMLButtonElement>('.show-day-tools')
          trigger?.focus({preventScroll:true})
          trigger?.scrollIntoView({block:'center'})
        }}>Return to {day.id} ↑</button>}
        {tools==='side'&&readingLesson&&scratchpad()}
        <details><summary>Lesson outline</summary>
          {['basics','method','explanation','example','prompt'].map((part,i)=><button key={part} onClick={()=>{
            if(i<4) revealDay(day.id)
            select('Learn')
            requestAnimationFrame(()=>{
              const block=document.querySelector<HTMLElement>((i<2?'':'#active-problem ')+'[data-block="'+part+'"]')
              for(let parent=block?.parentElement;parent;parent=parent.parentElement)
                if(parent instanceof HTMLDetailsElement)parent.open=true
              block?.scrollIntoView({block:'center'})
            })
          }}>{['Prerequisites','Method','Explanation','Example','Question'][i]}</button>)}
          <h3>Today's problems</h3>
          {steps.map(x=><a key={x.id} className="problem-link" href={x.url}
            aria-current={x===item?'location':undefined} onClick={event=>{
              if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return
              select('Learn')
              if(x===item) requestAnimationFrame(()=>revealActiveProblem())
              else focusQuestion.current=true
            }}>{x.id} · {x.title}{x.priority==='Enrichment'?' (optional)':''}</a>)}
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
          <small>{item.priority}{item.sourceLabel!==item.priority?' · source '+item.sourceLabel:''}</small><p>{day.passRule}</p><p>Time includes study and practice. Defer Enrichment first if you need more time.</p></details>
        <details key={day.id} open={['D11','D18','D25','D27'].includes(day.id)}><summary>Study plan</summary>
          <p>{studyIntro(day.id)??objectives[day.id]}</p>
          {day.id==='D11'&&!retrying&&<details>
            <summary>Eight unaided checks and recovery exercises</summary>
            <p>Use the final 30 minutes in place of the optimizer comparison. Allow three minutes per check and six minutes to log misses. Use the recovery links outside timed work.</p>
            {checkpointSkills.map(([name,prior,repair,task])=><p key={name}><b>{name}</b> — {task}<br/>
              Review <a href={items.find(i=>i.id===prior)!.url}>{prior}</a> · Retry <a href={items.find(i=>i.id===repair)!.url}>{repair}</a></p>)}
          </details>}
          {day.id==='D18'&&plannedMinutes(day.id,values)<=90&&<p>Save the token counts, TF-IDF vector and cosine first. Then save the scaled scores, attention weights and output. Return to D18.3–5 later for the full day.</p>}
          <p>These blocks share {plannedMinutes(day.id,values)} minutes with the exercises. Personal practice has {Math.max(0,plannedMinutes(day.id,values)-Number(values.get('v1/session/'+day.id)??0))} minutes after official sessions.</p>
          <ol>{studyPlan(day.id,values).map(([minutes,topic])=><li key={topic}>{topic} · {minutes} min</li>)}</ol>
        </details>
        {damaged&&<p role="alert">Some study records could not be read. The originals remain in this browser. Use Backups and restore to preview an earlier verified copy.</p>}
        {queue.length>0&&<section className="queue"><h3>Pending retries</h3>
          {queue.map(e=><button key={e.id} onClick={()=>openReview(e)}>{e.problemId} · {e.skill} · {Date.parse(e.due)<=Date.now()?'Due now':new Date(e.due).toLocaleDateString()}</button>)}
        </section>}
        {!retrying&&mistakes.length>0&&<details className="mistakes">
          <summary>Error history ({mistakes.length})</summary>
          {mistakes.slice().sort((a,b)=>b.attempt.submittedAt.localeCompare(a.attempt.submittedAt)).map(e=>
            <button key={e.id} onClick={()=>openReview(e)}>{e.problemId} · {e.skill} · {e.due?'Pending':'Passed'} · {new Date(e.attempt.submittedAt).toLocaleDateString()}</button>)}
        </details>}
        {day.id==='D12'&&checkpoint.length>0&&<section>
          <h3>D11 checkpoint repairs</h3>
          <p>Use the review window outside the simulation.</p>
          {checkpoint.map(e=><div key={e.id}>
            <button onClick={()=>openReview(e)}>{e.problemId} · {e.skill}</button>
            {e.rubric?.filter(c=>e.grade.credit[c.id]<c.max).map(c=>
              <p key={c.id}><LessonText text={c.criterion}/> · {c.max-e.grade.credit[c.id]} marks to recover</p>)}
          </div>)}
        </section>}
        {day.id==='D27'&&<section>
          <h3>Theory checklist</h3>
          <p>Reconstruct a derivative, a Bayes update and a kernel calculation. Trace search, logic, EM and a decision rule.</p>
          <h3>Practical checklist</h3>
          <p>Trace the split and preprocessing from memory. Reload a saved prediction file and verify its IDs and shape. Confirm that the baseline export still works.</p>
          <Priorities queue={queue}/>
          <h3>Unresolved corrections by marks lost</h3>
          {[...queue].sort((a,b)=>marksLost(b.grade)-marksLost(a.grade)).slice(0,10).map(e=><button key={e.id} onClick={()=>openReview(e)}>{e.problemId} · {e.skill}</button>)}
          {!queue.length&&<p>No pending corrections.</p>}
        </section>}
        {day.id==='D25'&&<Priorities queue={queue}/>}
        <section aria-label="Offline readiness">
          <h3>Offline readiness</h3>
          <div>Browser · {failed?'Save failed. Copy your work.':pending?'Saving…':'Saved in this browser'}</div>
          <BackupPanel/>
          <Suspense fallback={null}><LabSetup day={day.id} busy={runnerBusy} setBusy={setRunnerBusy}/></Suspense>
        </section>
        <details key={'sources'+day.id}><summary>Day resources</summary>
          {day.resources.map(ref=><a key={ref} href={readings[ref as keyof typeof readings][1]} target="_blank" rel="noreferrer">{ref} · {readings[ref as keyof typeof readings][0]} ↗<small> {resourceGuide[ref][0]} · {resourceGuide[ref][1]}</small></a>)}
        </details>
        <h3>Saved drafts</h3>
        {items.filter(x=>x.day===day&&tabs.some(t=>values.get(key(t==='Editor'?projectFor(x.id):x.id,t)))).map(x=><a href={x.url} key={x.id} onClick={()=>select('Learn')}>{x.id} · {x.title}</a>)}
        <p>They do not count as completed work.</p>
      </aside>
  }
}
