import {useRef,useState} from 'react'
import {days,lessons,mockDays,schedule} from './course'
import {skillId} from './skills'
import {marksLost,type Review} from './study'

const minimum:Record<string,number>={D18:75,D25:120,D27:90}
export function studyPlan(id:string,values:Map<string,string>):[number,string][]{
  const minutes=Number(values.get('v1/budget/'+id))
  if(!minimum[id]||!minutes) return schedule[id]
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

type Block={id:string;url:string;minutes:number;priority:string;day:{id:string};title:string}
const dateIndex=(iso:string)=>Date.parse(iso+'T00:00:00Z')/86400000
function today(){
  const date=new Date()
  return Math.floor(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000)
}
export function Planner({blocks,current,done,values,edit,open}:{
  blocks:Block[];current:string;done:Set<string>;values:Map<string,string>
  edit:(key:string,value:string)=>void;open:(url:string)=>void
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
  function go(id:string){
    const block=due.find(x=>x.day.id===id)??blocks.find(x=>x.day.id===id)!
    dialog.current?.close()
    open(block.url)
  }
  const limit=start?Math.min(index,days.length-1):days.findIndex(d=>d.id===current)
  const backlog=due.filter(x=>Number(x.day.id.slice(1))<=limit+1)
  const next=backlog[0]?.day.id
  const plan=days.find(x=>x.id===next)
  const available=(id:string)=>Math.max(0,plannedMinutes(id,values)-Number(values.get('v1/session/'+id)??0))
  const budget=plan?Math.min(available(plan.id),target?available(target.id):Infinity):0
  let remaining=budget
  const preview=backlog.filter(x=>x.day.id===next).map(x=>{
    remaining-=x.minutes
    return {...x,defer:remaining<0}
  })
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
            .map(n=><option value={n} key={n}>{n} minutes</option>)}
        </select>
      </label>}
      {minimum[chosen]&&<ol>{studyPlan(chosen,values).map(([n,label])=><li key={label}>{label} · {n} min</li>)}</ol>}
      {chosen==='D18'&&total<=90&&<p>Defer the lab and synthesis. Finish them later for the full checkpoint.</p>}
      <label>Official session minutes within this day
        <input type="number" min={0} max={day.minutes} value={values.get(minutesKey)??''} placeholder="0"
          onChange={e=>{if(e.target.validity.valid) edit(minutesKey,e.target.value)}}/>
      </label>
      <p>{Math.max(0,total-official)} of {total} minutes available for personal practice.</p>
      <button onClick={()=>go(chosen)}>Open {chosen}</button>
      <h2>Catch-up preview</h2>
      {!plan?<p>No required backlog through this day.</p>:<>
        <p>{backlog.length} unfinished required blocks. Defer enrichment first. Start with {next} only, with {budget} minutes available.</p>
        {plan.id==='D25'||plan.id==='D27'?<ol>{studyPlan(plan.id,values).map(([n,label])=>{
          remaining-=n
          return <li key={label}>{label} · {n} min {remaining<0&&'· defer'}</li>
        })}</ol>:mockDays.has(plan.id)?<p>Keep this rehearsal together. Reserve its full allotted time before starting.</p>:
          <ol>{preview.map(x=><li key={x.id}>{x.id} · {x.title} · {x.minutes} min {x.defer&&'· defer'}</li>)}</ol>}
        <button onClick={()=>go(plan.id)}>Resume {plan.id}</button>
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
