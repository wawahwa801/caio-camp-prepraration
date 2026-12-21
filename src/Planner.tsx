import {shortRoutes} from './alignment'
import {useRef,useState} from 'react'
import {days,lessons,mockDays,schedule,isPractice} from './course'
import {skillId} from './skills'
import {marksLost,type Review} from './study'

const minimum:Record<string,number>={D18:75,D25:120,D27:90}
export function studyPlan(id:string,values:Map<string,string>):[number,string][]{
  const minutes=Number(values.get('v1/budget/'+id))
  if(!minimum[id]||!minutes||minutes===days.find(d=>d.id===id)?.minutes) return schedule[id]
  if(id==='D18'&&minutes===90) return [[60,'D18.1 · Sparse features'],[30,'D18.2 · Cosine and attention']]
  if(id==='D18'&&minutes===75) return [[35,'D18.1 · Sparse features'],[40,'D18.2 · Attention']]
  if(id==='D27') return [...schedule[id].slice(0,3),[minutes-85,'Corrections and logistics']]
  if(id==='D25'){
    const extra=minutes-120
    const add=Math.floor(extra/4)
    const plan:[number,string][]=[[20,'Triage'],[35+add,'First skill'],[35+add,'Second skill'],[30+add,'Third skill']]
    if(extra) plan.push([extra-3*add,'Retest and consolidate'])
    return plan
  }
  return schedule[id]
}
export function plannedMinutes(id:string,values:Map<string,string>){
  return studyPlan(id,values).reduce((sum,[n])=>sum+n,0)
}

export function available(id:string,values:Map<string,string>){
  return Math.max(0,plannedMinutes(id,values)-Number(values.get('v1/session/'+id)??0))
}
export function reviewMinutes(id:string,values:Map<string,string>){
  if(mockDays.has(id)||id==='D18'&&plannedMinutes(id,values)<=90)return 0
  const reserved=lessons.reduce((sum,{problem:p})=>
    sum+(p.id.startsWith(id+'.')&&!isPractice(p.id)&&p.priority!=='Enrichment'?p.minutes:0),0)
  return Math.max(0,available(id,values)-reserved)
}
export function eligible(t:{id:string;minutes:number;day:{id:string}},values:Map<string,string>){
  const day=t.day.id
  if(mockDays.has(day))return available(day,values)>=plannedMinutes(day,values)
  if(day==='D18'&&plannedMinutes(day,values)<=90&&!['D18.1','D18.2'].includes(t.id))return false
  return available(day,values)>=t.minutes
}
export function routeFor<T extends {id:string;minutes:number;priority:string;day:{id:string}}>(
 tasks:T[],current:string,values:Map<string,string>,complete:(id:string)=>boolean){
  const index=tasks.findIndex(t=>t.id===current)
  const start=index>=0?index:Math.max(0,tasks.findIndex(t=>t.day.id===current.slice(0,3)))
  const left=[...tasks.slice(start),...tasks.slice(0,start)].filter(t=>t.priority!=='Enrichment'&&!complete(t.id))
  return {left,next:left.find(t=>eligible(t,values))}
}

export function catchUpDay<T extends {day:{id:string};id:string;minutes:number}>(
 backlog:T[],values:Map<string,string>,todayMinutes:number){
  return backlog.find(t=>eligible(t,values)&&todayMinutes>=(mockDays.has(t.day.id)?plannedMinutes(t.day.id,values):t.minutes))?.day.id
}
export function trade(id:string,values:Map<string,string>){
  const scheduled=lessons.filter(l=>l.problem.id.startsWith(id+'.')&&!isPractice(l.problem.id))
  const required=scheduled.reduce((n,{problem:p})=>n+(p.priority==='Enrichment'?0:p.minutes),0)
  const available=Math.max(0,plannedMinutes(id,values)-Number(values.get('v1/session/'+id)??0))
  const estimate=scheduled.find(l=>l.problem.id===id+'.5')!.problem.minutes
  const slot=Math.max(0,Math.min(estimate,available-required))
  return {estimate,free:Math.max(0,slot-15),shortfall:Math.max(0,required+15-available)}
}

export function Tradeoffs({values}:{values:Map<string,string>}){
  const rows=Object.keys(shortRoutes).map(id=>({id,...trade(id,values)}))
  return <details><summary>Short demonstrations · up to {rows.reduce((n,x)=>n+x.free,0)} min available</summary>
    <p>The 27 days keep their original lengths. Try D00 before D01 as an optional introduction. The following practice slots let you revisit the new material without extending the calendar. Use only the minutes actually released below.</p>
    <ul>
      <li>D14 · up to 40 min for the D04 count table and D21 chain</li>
      <li>D15 · up to 40 min for the D07 proof and D08 frontier</li>
      <li>D16 · up to 40 min for D06 tree and neighbor comparisons</li>
      <li>D18 · up to 35 min for the D09 regression audit</li>
      <li>D24 · up to 45 min for the shared ethics lesson</li>
    </ul>
    <p>On D23 choose the original sensor session or open day explanations for the delivery rehearsal. Either occupies the 270-minute slot. Only the original questions earn camp credit.</p>
    <p>Reserve required practice and official sessions first. Replace one extension with a 15-minute demonstration only if it fits. These estimates assume you planned the longer work. No time is added to your calendar.</p>
    {rows.map(x=><p key={x.id}>{x.id}.5 · {shortRoutes[x.id][0]} · {x.estimate} min full · {x.free} min released{x.shortfall>0?' · short route needs '+x.shortfall+' more min':''}</p>)}
  </details>
}

const activities=['Reading','Exercises','Camp lectures','Debugging','Corrections']
function TimeLog({day,total,values,edit}:{day:string;total:number;values:Map<string,string>;edit:(key:string,value:string)=>void}){
 const key='v1/time/'+day
 const entries:string[]=values.has(key)?JSON.parse(values.get(key)!):activities.map(()=>'')
 const sum=(fields:string[])=>fields.reduce((n,v)=>n+Number(v),0)
 const actual=sum(entries)
 const complete=entries.every(Boolean)
 const logs=days.flatMap(d=>{
  const raw=values.get('v1/time/'+d.id)
  if(!raw)return []
  const fields:string[]=JSON.parse(raw)
  return fields.every(Boolean)?[{id:d.id,delta:sum(fields)-plannedMinutes(d.id,values)}]:[]
 })
 const overrun=logs.length?Math.ceil(logs.reduce((n,d)=>n+Math.max(0,d.delta),0)/logs.length):0
 return <details><summary>Actual study time · {logs.length} days recorded</summary>
 <p>Enter minutes once per activity, including zero. Try a theory day, a lab and a compact day. These local totals compare with your current plan. They do not deduct time or change grades.</p>
 {activities.map((label,i)=><label key={label}>{label} · actual minutes
 <input type="number" min={0} max={1440} value={entries[i]} onChange={e=>{
  if(!e.target.validity.valid)return
  const next=entries.slice()
  next[i]=e.target.value
  edit(key,JSON.stringify(next))
 }}/></label>)}
 <p role="status">{actual} of {total} min · {complete?actual>total?(actual-total)+' min over plan. Move optional extensions to a later review slot.':(total-actual)+' min spare.':'Fill all five fields to compare days.'}</p>
 {logs.length>0&&<ul>{logs.map(d=><li key={d.id}>{d.id} · {d.delta>0?'+':''}{d.delta} min vs plan</li>)}</ul>}
 {logs.length>=3&&<p>Reserve {overrun} min for overruns based on your average extra time. Suggested optional time on {day} after required work and planned sessions · {Math.max(0,reviewMinutes(day,values)-overrun)} min. Keep mock days intact.</p>}
 </details>
}

type Block={id:string;url:string;minutes:number;priority:string;day:{id:string};title:string}
const dateIndex=(iso:string)=>Date.parse(iso+'T00:00:00Z')/86400000
function today(){
  const date=new Date()
  return Math.floor(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000)
}
export function Planner({blocks,current,done,values,edit,open}:{
  blocks:Block[];current:string;done:Set<string>;values:Map<string,string>
  edit:(key:string,value:string)=>void;open:(url:string,catchUp:boolean)=>void
}){
  const dialog=useRef<HTMLDialogElement>(null)
  const [chosen,choose]=useState(current)
  const [now,refresh]=useState(today)
  const start=values.get('v1/settings/start')??''
  const index=now-dateIndex(start)
  const target=days[index]
  const day=days.find(d=>d.id===chosen)!
  const total=plannedMinutes(chosen,values)
  const minutesKey='v1/session/'+day.id
  const official=Number(values.get(minutesKey)??0)
  const due=blocks.filter(x=>!done.has(x.id)&&x.priority!=='Enrichment')
  function go(id:string,catchUp=false){
    const block=(catchUp?preview.find(x=>!x.defer):due.find(x=>x.day.id===id&&eligible(x,values)))??blocks.find(x=>x.day.id===id)!
    dialog.current?.close()
    open(block.url,catchUp)
  }
  const limit=start?Math.min(index,days.length-1):days.findIndex(d=>d.id===current)
  const backlog=due.filter(x=>Number(x.day.id.slice(1))<=limit+1)
  const first=backlog[0]?.day.id
  const feasible=catchUpDay(backlog,values,target?available(target.id,values):Infinity)
  const next=feasible??first
  const plan=days.find(x=>x.id===next)
  const dayBudget=(id:string)=>available(id,values)
  const budget=plan?Math.min(dayBudget(plan.id),target?dayBudget(target.id):Infinity):0
  let remaining=budget
  const preview=backlog.filter(x=>x.day.id===next).map(x=>{
    const defer=!eligible(x,values)||remaining<x.minutes
    if(!defer)remaining-=x.minutes
    return {...x,defer}
  })
  remaining=budget
  return <>
    <button onClick={()=>{refresh(today());choose(current);dialog.current?.showModal()}}>Choose day</button>
    <dialog className="planner" aria-label="Study calendar" ref={dialog}>
      <button className="close" onClick={()=>dialog.current?.close()}>Close</button>
      <h2>Study calendar</h2>
      <label>First study date<input type="date" value={start} onChange={e=>edit('v1/settings/start',e.target.value)}/></label>
      <div className="controls">
        <button disabled={!target} onClick={()=>go(target.id)}>Jump to today</button>
        {target?.id??(!start?'Set a start date to enable calendar jumps.':index<0?'The course starts later.':'All lessons remain available.')}
      </div>
      <label>Study day<select value={chosen} onChange={e=>choose(e.target.value)}>
        {days.map(d=><option key={d.id} value={d.id}>{d.id} · {d.title}</option>)}
      </select></label>
      {minimum[chosen]&&<label>Study budget
        <select value={total} onChange={event=>edit('v1/budget/'+chosen,event.target.value)}>
          {(chosen==='D18'?[75,90,270]:Array.from({length:(day.minutes-minimum[chosen])/5+1},(_,i)=>minimum[chosen]+5*i))
            .map(n=><option value={n} key={n} disabled={n<official}>{n} minutes{n<official?' · below lecture time':''}</option>)}
        </select>
      </label>}
      {minimum[chosen]&&<ol>{studyPlan(chosen,values).map(([n,label])=><li key={label}>{label} · {n} min</li>)}</ol>}
      {chosen==='D18'&&total<=90&&<p>Defer the lab and synthesis. Finish them later for the full checkpoint.</p>}
      <label>Official session minutes within this day
        <input type="number" min={0} max={total} value={values.get(minutesKey)??''} placeholder="0"
          onChange={e=>{if(e.target.validity.valid) edit(minutesKey,e.target.value)}}/>
      </label>
      <TimeLog day={day.id} total={total} values={values} edit={edit}/>
      {official>total&&<p role="alert">Your saved lecture takes {official} minutes. Increase the budget or correct the lecture time. No personal work fits.</p>}
      <p>{Math.max(0,total-official)} of {total} minutes available for personal practice.</p>
      {chosen==='D25'&&total-official<140&&<p>Use the short session for targeted repairs. The three required exercises need 140 minutes in total. Carry unfinished work forward.</p>}
      {mockDays.has(chosen)&&official>0&&<p>Reserve a separate uninterrupted {total}-minute slot for this mock.</p>}
      <Tradeoffs values={values}/>
      <button onClick={()=>go(chosen)}>Open {chosen}</button>
      <h2>Catch-up preview</h2>
      {!plan?<p>No required backlog through this day.</p>:<>
        <p>{backlog.length} unfinished required blocks. {feasible?'Start with '+next+' only, with '+budget+' minutes available.':'No remaining block fits. Reserve a separate session.'}</p>
        {first!==next&&<p>{first} stays on your backlog. Its remaining work does not fit the available time.</p>}
        {plan.id==='D25'||plan.id==='D27'?<ol>{studyPlan(plan.id,values).map(([n,label])=>{
          remaining-=n
          return <li key={label}>{label} · {n} min {remaining<0&&'· defer'}</li>
        })}</ol>:mockDays.has(plan.id)?<p>Keep this rehearsal together. Reserve its full allotted time before starting.</p>:
          <ol>{preview.map(x=><li key={x.id}>{x.id} · {x.title} · {x.minutes} min {x.defer&&'· defer'}</li>)}</ol>}
        <button disabled={!preview.some(x=>!x.defer)||mockDays.has(plan.id)&&budget<plannedMinutes(plan.id,values)} onClick={()=>go(plan.id,true)}>Resume {plan.id}</button>
      </>}
      <p>This preview does not move deadlines or mark any work complete.</p>
    </dialog>
  </>
}

export function Priorities({queue}:{queue:Review[]}){
  const totals=new Map<string,{skill:string;lost:number;count:number}>()
  for(const e of queue){
    const skill=e.skill.trim().replace(/\s+/g,' ')||e.problemId
    const custom=skill!==lessons.find(l=>l.problem.id===e.problemId)?.title
    const key=custom?'custom/'+skill.toLowerCase():e.skillId??skillId(e.problemId)
    const label=custom||key===e.problemId?skill:key.replaceAll('-',' ')
    const group=totals.get(key)??{skill:label,lost:0,count:0}
    group.lost+=marksLost(e.grade)
    group.count++
    totals.set(key,group)
  }
  const ranked=[...totals.values()].sort((a,b)=>b.lost-a.lost||b.count-a.count).slice(0,3)
  return <section><h3>Top skills to retest</h3>
    {ranked.length?<ol>{ranked.map(({skill,lost,count})=><li key={skill}>
      {skill} · {lost?lost+' marks lost':'ungraded'} · {count} {count===1?'entry':'entries'}
    </li>)}</ol>:<p>No unresolved mistakes logged.</p>}
  </section>
}
