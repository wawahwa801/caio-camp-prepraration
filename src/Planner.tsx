import {orderKey,studyDays,studyTasks} from './studyOrder'
import {shortRoutes} from './alignment'
import {useRef,useState} from 'react'
import {days,lessons,mockDays,schedule} from './course'
import {skillId} from './skills'
import {marksLost,type Review} from './study'

const minimum:Record<string,number>={D18:75,D25:120,D27:90}
export function studyPlan(id:string,values:Map<string,string>):[number,string][]{
  if((id==='D25'||id==='D27')&&carry25(values)){
    const total=plannedMinutes(id,values)
    if(id==='D27')return [[60,'D25.3 · Reserved rebuild'],...schedule[id].slice(0,3),[total-145,'Corrections and logistics']]
    if(available(id,values)>=80)return [[35,'D25.1 · Audit'],[45,'D25.2 · Retakes'],[total-80,'Prepare rebuild for D27 and attend official sessions']]
  }
  return basePlan(id,values)
}
function basePlan(id:string,values:Map<string,string>):[number,string][]{
  const minutes=Number(values.get('v1/budget/'+id))
  if(!minimum[id]||!minutes||minutes===days.find(d=>d.id===id)?.minutes) return schedule[id]
  if(id==='D18'&&minutes===90) return [[35,'D18.1 · Sparse features'],[40,'D18.2 · Attention'],[15,'Review and corrections']]
  if(id==='D18'&&minutes===75) return [[35,'D18.1 · Sparse features'],[40,'D18.2 · Attention']]
  if(id==='D27') return [...schedule[id].slice(0,3),[minutes-85,'Corrections and logistics']]
  if(id==='D25'){
    const plan:[number,string][]=[[35,'D25.1 · Audit'],[45,'D25.2 · Retakes'],[Math.min(60,minutes-80),'D25.3 · Rebuild'+(minutes<140?' · carry '+(140-minutes)+' min forward':'')]]
    if(minutes>140)plan.push([minutes-140,'Corrections and optional work'])
    return plan
  }
  return schedule[id]
}
export function plannedMinutes(id:string,values:Map<string,string>){
  return basePlan(id,values).reduce((sum,[n])=>sum+n,0)
}

export function available(id:string,values:Map<string,string>){
  return Math.max(0,plannedMinutes(id,values)-Number(values.get('v1/session/'+id)??0))
}
export function carry25(values:Map<string,string>){
  return values.get('v1/settings/carry25')==='D27'&&available('D25',values)<140&&available('D27',values)>=145
}
export function reviewMinutes(id:string,values:Map<string,string>){
  if(mockDays.has(id)||id==='D18'&&plannedMinutes(id,values)<=90)return 0
  const reserved=lessons.reduce((sum,{problem:p})=>
    sum+(p.id.startsWith(id+'.')&&p.priority!=='Enrichment'?p.minutes:0),0)
  return Math.max(0,available(id,values)-reserved-(id==='D27'&&carry25(values)?60:0))
}
export function eligible(t:{id:string;minutes:number;day:{id:string}},values:Map<string,string>){
  const day=t.day.id
  if(mockDays.has(day))return available(day,values)>=plannedMinutes(day,values)
  if(day==='D18'&&plannedMinutes(day,values)<=90&&!['D18.1','D18.2'].includes(t.id))return false
  return available(day,values)>=t.minutes
}
export function routeFor<T extends {id:string;minutes:number;priority:string;day:{id:string}}>(
 tasks:T[],current:string,values:Map<string,string>,complete:(id:string)=>boolean){
  tasks=studyTasks(tasks,values)
  const index=tasks.findIndex(t=>t.id===current&&t.priority!=='Enrichment')
  const start=index>=0?index:Math.max(0,tasks.findIndex(t=>t.day.id===current.slice(0,3)))
  const left=[...tasks.slice(start),...tasks.slice(0,start)].filter(t=>t.priority!=='Enrichment'&&!complete(t.id))
  const slots=allocateOrdered(tasks,values)
  if(carry25(values)){
    // Place the rebuild just before D27, even if the resume list wraps around.
    const deferred=left.findIndex(t=>t.id==='D25.3')
    if(deferred>=0){
      const [block]=left.splice(deferred,1)
      const position=left.findIndex(t=>t.day.id==='D27')
      const wrap=left.findIndex(t=>tasks.indexOf(t)<start)
      left.splice(position>=0?position:wrap>=0?wrap:left.length,0,block)
    }
  }
  return {left,slots,next:left.find(t=>slots.has(t.id))}
}

// Reserve planned minutes in course order, including work already credited.
// No wall-clock or activity history enters the calculation.
type PlannedTask={id:string;minutes:number;priority:string;day:{id:string}}
export function allocation(tasks:PlannedTask[],values:Map<string,string>){
  return allocateOrdered(studyTasks(tasks,values),values)
}
function allocateOrdered(tasks:PlannedTask[],values:Map<string,string>){
  const remaining=new Map<string,number>()
  const slots=new Set<string>()
  for(const t of tasks){
    const d=t.id==='D25.3'&&carry25(values)?'D27':t.day.id
    if(t.priority==='Enrichment'||!eligible({...t,day:{id:d}},values))continue
    const left=remaining.get(d)??available(d,values)
    if(t.minutes>left)continue
    slots.add(t.id)
    remaining.set(d,left-t.minutes)
  }
  return slots
}

export function catchUpDay<T extends {day:{id:string};id:string;minutes:number}>(
 backlog:T[],values:Map<string,string>,todayMinutes:number){
  return backlog.find(t=>eligible(t,values)&&todayMinutes>=(mockDays.has(t.day.id)?plannedMinutes(t.day.id,values):t.minutes))?.day.id
}
export function trade(id:string,values:Map<string,string>){
  const scheduled=lessons.filter(l=>l.problem.id.startsWith(id+'.'))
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
      <li>D14 · up to 20 min for the D04 count table and a preview of D21</li>
      <li>D15 · up to 25 min for the D07 proof and D08 frontier</li>
      <li>D16 · up to 40 min for D06 tree and neighbor comparisons</li>
      <li>D18 · up to 35 min for the D09 regression audit</li>
      <li>D24 · up to 30 min for the shared ethics lesson</li>
    </ul>
    <p>On D23 choose the original sensor session or open day explanations for the delivery rehearsal. Either occupies the 270-minute slot. Only the original questions earn camp credit.</p>
    <p>Reserve required practice and official sessions first. Replace one extension with a 15-minute demonstration only if it fits. These estimates assume you planned the longer work. No time is added to your calendar.</p>
    {rows.map(x=><p key={x.id}>{x.id}.5 · {shortRoutes[x.id][0]} · {x.estimate} min full · {x.free} min released{x.shortfall>0?' · short route needs '+x.shortfall+' more min':''}</p>)}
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
  const calendar=studyDays(values)
  const fixed=calendar===days
  function setCalendarValue(key:string,value:string){
    // Pin the displayed order before the first date or reservation is entered.
    if(!values.has(orderKey))edit(orderKey,fixed?'fixed':'theory')
    edit(key,value)
  }
  const target=calendar[index]
  const day=days.find(d=>d.id===chosen)!
  const total=plannedMinutes(chosen,values)
  const minutesKey='v1/session/'+day.id
  const official=Number(values.get(minutesKey)??0)
  const repairBudget=Math.ceil((140+official)/5)*5
  const unfinished=blocks.filter(x=>!done.has(x.id)&&x.priority!=='Enrichment')
    .map(x=>x.id==='D25.3'&&carry25(values)?{...x,day:days.find(d=>d.id==='D27')!}:x)
  const due=studyTasks(unfinished,values)
  const deferredLanguage=blocks.filter(x=>['D18.3','D18.4'].includes(x.id)&&!done.has(x.id))
  const slots=allocation(blocks,values)
  function go(id:string,catchUp=false){
    const block=(catchUp?preview.find(x=>!x.defer):due.find(x=>x.day.id===id&&slots.has(x.id)))??blocks.find(x=>x.day.id===id)!
    dialog.current?.close()
    open(block.url,catchUp)
  }
  const limit=start?Math.min(index,calendar.length-1):calendar.findIndex(d=>d.id===current)
  const backlog=due.filter(x=>calendar.findIndex(d=>d.id===x.day.id)<=limit)
  const first=backlog[0]?.day.id
  const feasible=catchUpDay(backlog.filter(x=>slots.has(x.id)),values,target?available(target.id,values):Infinity)
  const next=feasible??first
  const plan=days.find(x=>x.id===next)
  const dayBudget=(id:string)=>available(id,values)
  const budget=plan?Math.min(dayBudget(plan.id),target?dayBudget(target.id):Infinity):0
  let remaining=budget
  const preview=backlog.filter(x=>x.day.id===next).map(x=>{
    const defer=!slots.has(x.id)||remaining<x.minutes
    if(!defer)remaining-=x.minutes
    return {...x,defer}
  })
  remaining=budget
  return <>
    <button onClick={()=>{refresh(today());choose(current);dialog.current?.showModal()}}>Choose day</button>
    <dialog className="planner" aria-label="Study calendar" ref={dialog}>
      <button className="close" onClick={()=>dialog.current?.close()}>Close</button>
      <h2>Study calendar</h2>
      <label>First study date<input type="date" value={start} onChange={e=>setCalendarValue('v1/settings/start',e.target.value)}/></label>
      <div className="controls">
        <button disabled={!target} onClick={()=>go(target.id)}>Jump to today</button>
        {target?.id??(!start?'Set a start date to enable calendar jumps.':index<0?'The course starts later.':'All lessons remain available.')}
      </div>
      <details className="final-order" open={current>='D24'}>
        <summary>Final sessions · {fixed?'Repair first':'Theory first'}</summary>
        <label>Final session order
          <select value={fixed?'fixed':'theory'} onChange={e=>edit(orderKey,e.target.value)}>
            <option value="theory">Theory first · D26 → D25 → D27</option>
            <option value="fixed">Fixed dates · D25 → D26 → D27</option>
          </select>
        </label>
        <p>{fixed?'Session 26 keeps the five-hour paper. Use D25.4 for an earlier proof and D27.3 to correct a mock error.':'Session 25 is the five-hour paper. Session 26 uses its mistakes for repairs.'} Lesson IDs, budgets and official minutes stay with their lessons. Check reservations after switching.</p>
        {Number(values.get('v1/session/D26'))>0&&<p role="alert">D26 needs a separate uninterrupted 300-minute slot.</p>}
      </details>
      <label>Study day<select value={chosen} onChange={e=>choose(e.target.value)}>
        {calendar.map(d=><option key={d.id} value={d.id}>{d.id} · {d.title}</option>)}
      </select></label>
      {minimum[chosen]&&<label>Study budget
        <select value={total} onChange={event=>edit('v1/budget/'+chosen,event.target.value)}>
          {(chosen==='D18'?[75,90,270]:Array.from({length:(day.minutes-minimum[chosen])/5+1},(_,i)=>minimum[chosen]+5*i))
            .map(n=><option value={n} key={n} disabled={n<official}>{n} minutes{n<official?' · below lecture time':''}</option>)}
        </select>
      </label>}
      {minimum[chosen]&&<ol>{studyPlan(chosen,values).map(([n,label])=><li key={label}>{label} · {n} min</li>)}</ol>}
      {plannedMinutes('D18',values)<=90&&!!deferredLanguage.length&&<section>
        <h3>Deferred D18 work · {deferredLanguage.reduce((n,x)=>n+x.minutes,0)} minutes</h3>
        <p>Defer the lab and synthesis during the short session. Open either task directly later or restore the full D18 budget to include these tasks in automatic planning. Official sessions keep their reserved time.</p>
        {deferredLanguage.map(x=><button key={x.id} onClick={()=>{dialog.current?.close();open(x.url,true)}}>Open {x.id} · {x.title} · {x.minutes} min</button>)}
        <button onClick={()=>{edit('v1/budget/D18','270');choose('D18')}}>Restore full D18 budget</button>
      </section>}
      <label>Official session minutes within this day
        <input type="number" min={0} max={total} value={values.get(minutesKey)??''} placeholder="0"
          onChange={e=>{if(e.target.validity.valid) setCalendarValue(minutesKey,e.target.value)}}/>
      </label>
      {official>total&&<p role="alert">Your saved lecture takes {official} minutes. Increase the budget or correct the lecture time. No personal work fits.</p>}
      <p>{Math.max(0,total-official)} of {total} minutes available for personal practice.</p>
      {chosen==='D25'&&total-official<140&&<section>
        <p>The three required repairs need 140 personal minutes. Keep the rebuild here if possible to leave D27 light.</p>
        {repairBudget<=day.minutes&&<button onClick={()=>{
          edit('v1/budget/D25',String(repairBudget))
          if(values.get('v1/settings/carry25'))edit('v1/settings/carry25','')
        }}>Allow {repairBudget} minutes on D25</button>}
      </section>}
      {mockDays.has(chosen)&&official>0&&<p>Reserve a separate uninterrupted {total}-minute slot for this mock.</p>}
      {(available('D25',values)<140&&!done.has('D25.3')||values.get('v1/settings/carry25')==='D27')&&<section>
        <h3>Deferred rebuild · D25.3</h3>{done.has('D25.3')&&<p>Rebuild completed. Uncheck the reservation to release the planned time.</p>}
        <p>Keep D26 free for the paper. A full rebuild needs 60 minutes in addition to the 85 required on D27. This replaces optional corrections and leaves the calendar length unchanged.</p>
        <label><input type="checkbox" checked={values.get('v1/settings/carry25')==='D27'} disabled={available('D27',values)<145&&!values.get('v1/settings/carry25')}
          onChange={e=>edit('v1/settings/carry25',e.target.checked?'D27':'')}/> Reserve 60 minutes on D27</label>
        {available('D27',values)<145&&<p>Reservation unavailable. Allow at least 145 personal minutes on D27 or schedule the rebuild separately.</p>}
        {carry25(values)&&<p>D25.3 is reserved before D27 review. {available('D27',values)-145} minutes remain for corrections.</p>}
        <button onClick={()=>{dialog.current?.close();open(blocks.find(t=>t.id==='D25.3')!.url,true)}}>Open deferred rebuild</button>
      </section>}
      <Tradeoffs values={values}/>
      <button onClick={()=>go(chosen)}>Open {chosen}</button>
      <h2>Catch-up preview</h2>
      {!plan?<p>No required backlog through this day.</p>:<>
        <p>{backlog.length} unfinished required blocks. {feasible?'Start with '+next+' only, with '+budget+' minutes available.':'No remaining block fits. Reserve a separate session.'}</p>
        {first!==next&&<p>{first} stays on your backlog. Its remaining work does not fit the available time.</p>}
        {mockDays.has(plan.id)?<p>Keep this rehearsal together. Reserve its full allotted time before starting.</p>:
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
