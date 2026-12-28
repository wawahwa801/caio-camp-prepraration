import {useLayoutEffect,useRef,useState} from 'react'
import {audit,chapters,version} from './audit'
import {units} from './Priority'
import {available,reviewMinutes,routeFor} from '../../Planner'
import type {Review} from '../../study'
import './syllabus.css'

type Task={id:string;day:{id:string};priority:string;minutes:number;title:string}
type Row=typeof audit[number]
type Props={
 tasks:Task[];current:string;values:Map<string,string>;edit:(k:string,v:string)=>void
 reviews:Review[];mistakes:Review[];progress:(id:string)=>string;go:(target:string)=>void
}
const states=['Unattempted','Attempted','Attempted with help','Independent success','Retry due','No scored check']
const normalize=(s:string)=>s.toLowerCase().replace(/[-–—]/g,' ').trim()
function matches(row:Row,query:string){
 const q=normalize(query).replace(/^(id\s*|#)(?=\d)/,'')
 if(/^\d+$/.test(q))return row.id===+q
 const text=normalize([row.title,row.alias,...row.anchors,...row.questions].join(' '))
 return q.split(/\s+/).every(word=>text.includes(word))
}
function Note({row,values,edit}:Pick<Props,'values'|'edit'>&{row:Row}){
 const key='v1/notebook/syllabus-'+version+'-'+row.id
 const raw=values.get(key)
 let page={title:row.id+' · '+row.title,folder:'Syllabus',text:''}
 if(raw){
  try{page=JSON.parse(raw)}
  catch{return <p>Unable to read this note. Restore it from a backup.</p>}
 }
 return <label>Shared with Notes · {page.title}
 <textarea value={page.text} onChange={e=>edit(key,JSON.stringify({...page,text:e.target.value}))}/></label>
}
// Match the published titles only. Exercises are local applications.
const webinars=[
 ['2026 · Zindi ML workflow','D06-2','D06.4'],
 ['2026 · AI ethics','D24-2-stage','D24.3'],
 ['2026 · Bayesian learning','D04-1-stage','D26.2'],
 ['2025 · Statistical learning','D20-1','D20.1'],
 ['2024 · 1 · AI foundations','D00','D15.P7'],
 ['2024 · 2 · Social consequences','D20-2-case','D24.3'],
 ['2024 · 3 · Kernels','D03-2-derive','D03.1'],
 ['2024 · 4 · Data preparation','D06-1','D06.2'],
 ['2024 · 5 · Generative deployment','D24-2-images','D24.4'],
 ['2024 · 6 · Supervision','D02-1','D02.1'],
 ['2024 · 7 · Search','D08-1','D08.1'],
 ['2024 · 8 · Evaluation','D09-1','D09.1'],
 ['2024 · 9 · Reinforcement','D15-1','D15.2'],
 ['2024 · 10 · Zindi orientation','D12-1','D12.5'],
 ['2024 · 11 · Unsupervised methods','D14-1','D14.1']
]
function Camp({tasks,current,values,mistakes,progress,go,webinarsOpen}:Props&{webinarsOpen:boolean}){
 const required=tasks.filter(t=>t.priority!=='Enrichment')
 const {left,next}=routeFor(tasks,current,values,id=>progress(id)==='Independent')
 const budget=(day:string)=>available(day,values)
 const repeats=new Map<string,Review[]>()
 for(const r of mistakes){
  const key=r.skillId||r.skill
  repeats.set(key,[...repeats.get(key)??[],r])
 }
 const frequent=[...repeats.values()].filter(g=>g.length>=2)
 const done=required.length-left.length
 return <>
 <h3>Camp preparation · {done} of {required.length} independent</h3>
 <p>{current.slice(0,3)} · {budget(current.slice(0,3))} min planned after official sessions. Estimates reserve required exercises in course order.</p>
 {left.length>0&&next!==left[0]&&<p>{left[0].id} is deferred under the current plan. The exercise takes {left[0].minutes} min. Its day has {budget(left[0].day.id)} min before other required exercises. Reschedule it before counting that day complete.</p>}
 {next?<><button data-target={next.id} onClick={()=>go(next.id)}>Continue {next.id} · {next.title} · {next.minutes} min</button>
 <p>Skipping leaves {done}/{required.length} complete. Solving independently and clearing retries brings you to {done+1}/{required.length}. Optional activities below carry no credit.</p></>:<p>{left.length?'No remaining task fits its day. Review the planner.':'All required exercises are complete.'}</p>}
 {frequent.length>0&&<><h3>Repeated errors</h3>{frequent.map(g=><button key={g[0].skillId||g[0].skill} data-target={g.at(-1)!.problemId} onClick={()=>go(g.at(-1)!.problemId)}>{g[0].skill} · {g.length} attempts with errors · {g.filter(x=>x.due).length} retries pending</button>)}</>}
 <details id="webinars" open={webinarsOpen}><summary>IAIO webinar guide · 15 sessions</summary>
 <p><a href="https://iaio-official.org/webinars/" target="_blank" rel="noreferrer">Official webinar list</a> · reviewed 20 December 2026. Use the titles to prioritize theory. The two Zindi entries cover workflow. Local exercises, dataset handling and submission drills are broader preparation. The pairings do not predict exam content.</p>
 {webinars.map(([title,lesson,practice])=><div key={title}><h4>{title}</h4>
 <button data-target={lesson} onClick={()=>go(lesson)}>Lesson · {lesson}</button>
 <button data-target={practice} onClick={()=>go(practice)}>Practice · {practice}{practice==='D24.4'?' · attention component only':''}</button></div>)}
 </details>
 <h3>Optional review · 3 h 45 min</h3>
 <p>Use existing review time after official sessions and required work. Reserve 15 minutes for the syllabus audit and 20 for readiness. Each suggestion assumes you choose it alone. Keep timed days intact and move optional work to another review slot.</p>
 {['3.7 · Transfer cases · 90 min','3.3 · Probability and graphs · 55 min','3.4 · Generation · 45 min'].map((title,i)=>
 <div className="unit-list" key={title}><h4>{title}</h4>
 {units.slice([0,7,11][i],[7,11,13][i]).map(u=><button key={u.anchor} data-target={u.anchor} onClick={()=>go(u.anchor)}>{u.anchor.slice(0,3)} · {u.title} · {u.minutes} min{reviewMinutes(u.anchor.slice(0,3),values)<u.minutes?' · Schedule separately':''}</button>)}</div>)}
 <h4>3.9 · Personal readiness</h4>
 <p>Try five fresh medium theory problems. Aim for four complete arguments, three valid extended practical submissions and a PyTorch loop written unaided. Check the last two rehearsals for leakage and format errors. Derive a gradient, kernel, Bayes update and Bellman backup. Retest repeated errors on a changed problem in a later session.</p>
 <p>These are personal targets. Only the organizers set selection criteria.</p>
 </>
}

export function Syllabus(props:Props){
 const dialog=useRef<HTMLDialogElement>(null)
 const [visible,show]=useState(false),[returning,back]=useState(false),[full,mode]=useState(false)
 const [query,search]=useState(''),[filters,setFilters]=useState<Record<string,string>>({})
 const scroll=useRef(0),last=useRef('')
 const expanded=useRef(new Set<number>())
 const leaving=useRef(false)
 const {reviews,progress,values,edit}=props
 useLayoutEffect(()=>{open()},[])
 function open(){
  show(true)
  dialog.current!.showModal()
 }
 useLayoutEffect(()=>{
  if(!visible)return
  const panel=dialog.current!
  const origin=last.current&&panel.querySelector<HTMLElement>(last.current)
  if(origin)origin.focus({preventScroll:true})
  else panel.querySelector('button')?.focus({preventScroll:true})
  panel.scrollTop=scroll.current
 },[visible])
 function go(target:string){
  const panel=dialog.current!
  leaving.current=true
  const topic=document.activeElement?.closest<HTMLElement>('[data-topic]')?.dataset.topic
  last.current=(document.activeElement?.closest("#webinars")?"#webinars ":topic?'[data-topic="'+topic+'"] ':'')+'[data-target="'+target+'"]'
  scroll.current=panel.scrollTop
  panel.close()
  back(true)
  props.go(target)
 }
 function status(id:string){
  const history=reviews.filter(r=>r.problemId===id)
  if(history.some(r=>r.due))return states[4]
  const current=progress(id)
  if(current==='Independent')return states[3]
  if(history.some(r=>r.attempt.assisted))return states[2]
  const saved=values.get('v1/'+id+'/Assessment')
  if(saved){
   try{
    const a=JSON.parse(saved)
    if(a.hints||a.feedbackUsed||a.outsideHelp||a.solutionViewed||a.attempts?.some((attempt:{assisted:boolean})=>attempt.assisted))return states[2]
   }catch{return states[1]}
  }
  return current==='New'?states[0]:states[1]
 }
 function filter(name:string,options:string[]){
  return <label>{name}<select aria-label={name} value={filters[name]??''} onChange={e=>setFilters({...filters,[name]:e.target.value})}><option value="">All</option>
  {options.map(v=><option key={v}>{v}</option>)}</select></label>
 }
 function directory(){
  const requiredIds=new Set(props.tasks.filter(t=>t.priority!=='Enrichment').map(t=>t.id))
  const optionalOnly=(row:Row)=>row.depth==='A'&&row.questions.length>0&&!row.questions.some(id=>requiredIds.has(id))
  const rows=audit.filter(row=>(!filters.Optional||optionalOnly(row))&&matches(row,query)&&(!filters.Chapter||filters.Chapter===row.chapter)&&
   (!filters.Depth||filters.Depth===row.depth)&&(!filters.Instruction||filters.Instruction===row.coverage)&&
   (!filters.Progress||(row.questions.length?row.questions.some(q=>status(q)===filters.Progress):filters.Progress===states[5])))
  return <>
  <p><a href="https://www.iaiocanada.com/participate/Syllabus.pdf" target="_blank" rel="noreferrer">3.8 · CAIO syllabus</a> · {version}. A means derive, calculate, implement where applicable and diagnose failure. B means explain, trace and adapt. C means recognize, apply once and name a limitation. Coverage refers to teaching at that depth. Progress describes individual related exercises only.</p>
  <div className="audit-controls">
  <label>Find a topic<input type="search" value={query} onChange={e=>search(e.target.value)} placeholder="ID, concept, synonym or D12"/></label>
  {filter('Chapter',chapters)}{filter('Depth',['A','B','C'])}{filter('Instruction',['Covered','Partial','Missing'])}{filter('Progress',states)}
  <label><input type="checkbox" checked={!!filters.Optional} onChange={e=>setFilters({...filters,Optional:e.target.checked?'yes':''})}/> Priority topics with optional practice only ({audit.filter(optionalOnly).length})</label>
  <button onClick={()=>{search('');setFilters({})}}>Reset filters</button></div>
  {filters.Optional&&<p>Use the independent check under each topic before opening its exercise. Replace an extension with a weak area. For a 65-minute sample across several days, use D04.P7, D07.P4, D09.P5 and D14.P9.</p>}
  <p role="status">{rows.length} of {audit.length} topics</p>
  {rows.map(row=><div className="audit-row" key={row.id} data-topic={row.id}>
   <small>{row.chapter} · {row.parent?'Part of '+row.parent:'Unit'} · {row.depth} · {row.coverage}</small>
   <h4>{row.id} · {row.title}</h4>
   {row.gap&&<p>{row.gap==='Deferred'?'Deferred from camp preparation. No dedicated lesson.':row.gap}</p>}
   {row.anchors.map(a=><button key={a} data-target={a} onClick={()=>go(a)}>{a} · {units.find(u=>u.anchor===a)?.title??'Lesson'}</button>)}
   {row.scope&&<p>Scope · {row.scope}</p>}
   {!!row.questions.length&&<small>Related practice · progress applies to each exercise only</small>}
   {row.questions.map(q=><button key={q} data-target={q} onClick={()=>go(q)}>{q} · {status(q)}</button>)}
   {!row.questions.length&&<small> No scored check</small>}
   <details open={expanded.current.has(row.id)} onToggle={e=>{
    if(e.currentTarget.open)expanded.current.add(row.id)
    else expanded.current.delete(row.id)
   }}><summary>Evidence and shared notes</summary>
    <p>Prerequisite · {row.requires}. {row.example&&'Worked example · '+row.example}</p>
    {row.check&&<p>Independent check · {row.check}</p>}
    {row.reason&&<details><summary>Check your reasoning · ungraded</summary><p>{row.reason}</p></details>}
    <p>Related IDs · {[...new Set([...row.related,...(row.parent?[row.parent]:[]),...audit.filter(r=>r.parent===row.id).map(r=>r.id)])].join(', ')||'See chapter'}</p>
    <Note row={row} values={values} edit={edit}/>
   </details>
  </div>)}
  </>
 }
 return <>
 <button onClick={open}>Syllabus</button>
 {returning&&!visible&&<button className="return-syllabus" onClick={open}>↩ Back to syllabus</button>}
 <dialog className="syllabus" ref={dialog} aria-label="Syllabus" onClose={()=>{
   show(false)
   if(!leaving.current){scroll.current=0;back(false);last.current=''}
   leaving.current=false
  }}>
 <div className="audit-head"><button onClick={()=>dialog.current!.close()}>Close</button>
 <button aria-pressed={!full} onClick={()=>{mode(false);dialog.current!.scrollTop=0}}>Camp preparation</button>
 <button aria-pressed={full} onClick={()=>{mode(true);dialog.current!.scrollTop=0}}>Complete syllabus</button></div>
 <div className="audit-body">
 {visible&&(!full?<Camp {...props} go={go} webinarsOpen={last.current.startsWith("#webinars ")}/>:directory())}
 </div>
 </dialog>
 </>
}
