import {useRef,useState} from 'react'
import {days,mockDays} from './course'
import {marksLost,type Review} from './study'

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
  const budget=plan?Math.max(0,plan.minutes-Number(values.get('v1/session/'+next)??0)):0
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
      <label>Official session minutes within this day
        <input type="number" min={0} max={day.minutes} value={values.get(minutesKey)??''} placeholder="0"
          onChange={e=>{if(e.target.validity.valid) edit(minutesKey,e.target.value)}}/>
      </label>
      <p>{day.minutes-official} of {day.minutes} minutes available for personal practice.</p>
      <button onClick={()=>go(chosen)}>Open {chosen}</button>
      <h2>Catch-up preview</h2>
      {!plan?<p>No required backlog through this day.</p>:<>
        <p>{backlog.length} unfinished required blocks. Defer enrichment first. Start with {next} only, with {budget} minutes available.</p>
        {mockDays.has(plan.id)?<p>Keep this rehearsal together. Reserve its full allotted time before starting.</p>:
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
    const key=skill.toLowerCase()
    const group=totals.get(key)??{skill,lost:0,count:0}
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
