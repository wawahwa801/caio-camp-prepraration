import {useState} from 'react'
import {phases} from './course'
import type {Day} from './contracts'
import {plannedMinutes,carry25} from './Planner'
import {recall} from './curriculum/recall'
import {chapterFor} from './curriculum/Chapter'
import './studyMap.css'

type Task={id:string;title:string;url:string;minutes:number}
type Progress={group:Task[];done:number}
type Settings={values:Map<string,string>}

export function PhaseMap({calendar,counts,values,open}:Settings&{
  calendar:Day[];counts:Progress[];open:(day:Day)=>void
}){
  const [expanded,expand]=useState('')
  const starts=Object.keys(phases)
  return <div className="overview">
    {starts.map((start,i)=>{
      const begin=calendar.findIndex(d=>d.id===start)
      const end=calendar.findIndex(d=>d.id===starts[i+1])
      const days=calendar.slice(begin,end<0?undefined:end)
      const progress=counts.slice(begin,begin+days.length)
      const done=progress.reduce((n,p)=>n+p.done,0)
      const total=progress.reduce((n,p)=>n+p.group.length,0)
      const visible=expanded===start
      return <section key={start} className={visible?'expanded-phase':''}>
        <button className="phase-toggle" aria-label={phases[start]} aria-expanded={visible} aria-controls={'phase-'+start}
          onClick={()=>expand(visible?'':start)}>{phases[start]}</button>
        <progress aria-label={phases[start]} value={done} max={total}/>
        <small>{done} / {total} independent</small>
        <div className="phase-days" id={'phase-'+start} hidden={!visible}>
          {days.map((d,j)=><button key={d.id} onClick={()=>open(d)}>
            <span>Session {begin+j+1} · {plannedMinutes(d.id,values)} min</span>
            <span>{d.id} · {d.title}</span>
            <small>{progress[j].done}/{progress[j].group.length} independent</small>
          </button>)}
        </div>
      </section>
    })}
  </div>
}

export function RequiredList({tasks,slots,values,done,open}:Settings&{
  tasks:Task[];slots:Set<string>;done:(id:string)=>boolean;open:(url:string)=>void
}){
  const minutes=tasks.reduce((n,t)=>n+t.minutes,0)
  function status(t:Task){
    if(done(t.id))return 'Independent'
    if(!slots.has(t.id))return 'Deferred'
    if(t.id==='D25.3'&&carry25(values))return 'Reserved on D27'
    return 'Planned'
  }
  const deferred=tasks.filter(t=>!done(t.id)&&!slots.has(t.id)).length
  return <details className="required-list">
    <summary>Required exercises · {minutes} min{deferred>0&&<span> · {deferred} deferred</span>}</summary>
    <small>Estimates share the day’s budget. Use Choose day to adjust time.</small>
    {tasks.map(t=><button key={t.id} onClick={()=>open(t.url)}>
      <span>{t.id} · {t.title}</span>
      <small>{t.minutes} min · {status(t)}</small>
    </button>)}
  </details>
}

export function Recall({day,go}:{day:string;go:(target:string)=>void}){
  const [answer,choose]=useState<number>()
  const check=recall[day]
  const title=chapterFor(day).blocks.find(b=>b.anchor===check.anchor)!.title
  return <section className="recall" aria-labelledby="recall-heading">
    <h3 id="recall-heading">One more case · ungraded</h3>
    <p id="recall-question">{check.question}</p>
    <div role="group" aria-labelledby="recall-question">
      {check.options.map((text,i)=><button key={text} aria-pressed={answer===i} onClick={()=>choose(i)}>{text}</button>)}
    </div>
    <div role="status">{answer!==undefined&&<p><b>{answer===check.correct?'Correct. ':'Check the reasoning. '}</b>{check.reason}</p>}</div>
    {answer!==undefined&&<div className="controls">
      <button onClick={()=>go(check.anchor)}>Revisit · {title}</button>
      <button onClick={e=>{
        e.currentTarget.closest('.recall')?.querySelector<HTMLButtonElement>('[aria-pressed]')?.focus()
        choose(undefined)
      }}>Try again</button>
    </div>}
  </section>
}
