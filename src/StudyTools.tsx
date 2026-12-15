import {useEffect,useState} from 'react'
import type {Problem} from './contracts'
import {correctRetry,intervals,retryDays,deadline,gradedEntry,marksLost,variant,type Entry,type Highlight,type Review} from './study'
import './study.css'

type Save=(entry:Entry)=>void
export function locate(text:string,h:Highlight){
  if(text.slice(h.start,h.end)===h.quote) return h.start
  const context=h.before+h.quote+h.after
  const at=text.indexOf(context)
  if(at>=0 && at===text.lastIndexOf(context)) return at+h.before.length
  return text.indexOf(h.quote)===text.lastIndexOf(h.quote)?text.indexOf(h.quote):-1
}
export function Passage({block,text,quotes}:{block:string,text:string,quotes:Highlight[]}){
  const ranges=quotes.filter(q=>q.block===block).map(q=>{
    const start=locate(text,q)
    return {start,end:start+q.quote.length,id:q.id}
  }).filter(r=>r.start>=0)
  const cuts=[...new Set([0,text.length,...ranges.flatMap(r=>[r.start,r.end])])].sort((a,b)=>a-b)
  return <p data-block={block}>{cuts.slice(0,-1).map((a,i)=>{
    const value=text.slice(a,cuts[i+1])
    const active=ranges.filter(r=>r.start<=a&&a<r.end)
    return active.length?<mark key={a} data-ids={active.map(r=>r.id).join(' ')}>{value}</mark>:value
  })}</p>
}

export function Clip({problem,save,quotes,headings}:{problem:Problem,save:Save,quotes:Highlight[],headings:{key:string;title:string}[]}){
  const [heading,assign]=useState('')
  const [replace,target]=useState('')
  const [clip,setClip]=useState<Highlight>()
  const [message,report]=useState('')
  useEffect(()=>{
    function changed(){
      const selection=window.getSelection()
      if(!selection?.rangeCount || !selection.toString().trim()) return
      const range=selection.getRangeAt(0)
      const node=range.startContainer
      const p=(node instanceof Element?node:node.parentElement)?.closest<HTMLElement>('[data-block]')
      if(!p || !p.contains(range.endContainer)){
        setClip(undefined)
        return
      }
      const prefix=range.cloneRange()
      prefix.selectNodeContents(p)
      prefix.setEnd(range.startContainer,range.startOffset)
      const start=prefix.toString().length
      const quote=range.toString(),end=start+quote.length,text=p.textContent!
      setClip({kind:'quote',id:crypto.randomUUID(),problemId:problem.id,source:problem.solutionId,
        block:p.dataset.block!,start,end,quote,before:text.slice(Math.max(0,start-32),start),
        after:text.slice(end,end+32),annotation:''})
      report('')
    }
    document.addEventListener('selectionchange',changed)
    return ()=>document.removeEventListener('selectionchange',changed)
  },[problem.id,problem.solutionId])
  return <div className="clip">
    <button disabled={!clip} onClick={()=>{
      const existing=quotes.find(q=>q.id===replace)
      save(existing?{...clip!,id:existing.id,annotation:existing.annotation,heading:existing.heading}:{...clip!,heading:heading||undefined})
      target('')
      setClip(undefined)
      window.getSelection()?.removeAllRanges()
      report(existing?'Highlight reattached':'Added to Notes')
    }}>{replace?'Reattach highlight':'Add to notes'}</button>
    {clip&&!replace&&<select aria-label="Note heading" value={heading} onChange={e=>assign(e.target.value)}>
      <option value="">This lesson</option>
      {headings.map(h=><option key={h.key} value={h.key}>{h.title}</option>)}
    </select>}
    {quotes.length>0&&<select aria-label="Highlight destination" value={replace} onChange={e=>target(e.target.value)}>
      <option value="">New highlight</option>
      {quotes.map(q=><option key={q.id} value={q.id}>Replace · {q.quote.slice(0,36)}</option>)}
    </select>}
    <small>{message|| (clip?'“'+clip.quote.slice(0,48)+'”':'Select text in one lesson paragraph')}</small>
  </div>
}

export function Quotes({quotes,save,back}:{quotes:Highlight[],save:Save,back:()=>void}){
  return <>{quotes.map(q=><section className="entry" key={q.id}>
    <blockquote>{q.quote}</blockquote>
    <label>Annotation<input value={q.annotation} onChange={e=>save({...q,annotation:e.target.value})}/></label>
    <button onClick={()=>{
      back()
      requestAnimationFrame(()=>{
        const target=Array.from(document.querySelectorAll<HTMLElement>('mark')).find(m=>m.dataset.ids?.split(' ').includes(q.id))
        if(!target){window.alert('The source changed. The original quote is still in Notes.');return}
        for(let parent=target.parentElement;parent;parent=parent.parentElement){
          if(parent instanceof HTMLDetailsElement) parent.open=true
        }
        target.scrollIntoView({block:'center'})
        target.tabIndex=-1
        target.focus({preventScroll:true})
      })
    }}>Jump to source</button>
  </section>)}</>
}

export function ReviewPanel({problem,title,response,fix,entries,save,days,setDays,usedHelp,hasDraft}:{
  problem:Problem,title:string,response:Record<string,string>,fix:string,entries:Review[],save:Save,days:number,setDays:(n:number)=>void;usedHelp:boolean;hasDraft:boolean
}){
  const [credit,setCredit]=useState<Record<string,number>>({})
  const [assisted,assist]=useState(usedHelp)
  const [submitted,submit]=useState(false)
  const next=entries.reduce((n,e)=>n+e.checks.length,0)
  const max=problem.rubric.reduce((total,r)=>total+r.max,0)
  const ordered=entries.slice().sort((a,b)=>b.attempt.submittedAt.localeCompare(a.attempt.submittedAt))
  const active=ordered.find(e=>e.checks.length&&!e.checks.at(-1)?.grade)
  function suggestion(e:Review){
    if(problem.id==='D03.2') return {
      cause:'I treated a raw score as confidence.',fix:'Check whether the classifier was calibrated before interpreting probabilities.'
    }
    const missed=problem.rubric.find(r=>(e.grade.credit[r.id]??0)<r.max)
    const cause=problem.type==='code'?'I missed an input or output check.':
      problem.type==='calculation'?'I lost track of a sign, unit or denominator.':'I skipped an assumption or justification.'
    return {cause,fix:missed?.criterion??problem.rubric[0].criterion}
  }
  if(active) return <RecordView next={next} entry={active} save={save} suggestion={suggestion(active)}/>
  return <>
    <div className="controls">
      <button onClick={()=>{
        const id=crypto.randomUUID()
        const attempt={id,problemId:problem.id,response,assisted:usedHelp,submittedAt:new Date().toISOString()}
        const grade={attemptId:id,rubricVersion:1,max:0,credit:{}}
        save({...gradedEntry(problem,attempt,grade,title,fix,days),ungraded:true,due:deadline(days)})
      }}>Log an ungraded mistake</button>
      <label>Default retry interval <select value={days} onChange={ev=>setDays(retryDays(ev.target.value))}>
        {intervals.map(n=><option key={n} value={n}>{n} {n===1?'day':'days'}</option>)}
      </select></label>
    </div>
    <section className="entry">
      <button disabled={!hasDraft||submitted} onClick={()=>submit(true)}>Record a self-assessment</button>
      {!submitted&&<p>{hasDraft?'Submit the current draft for rubric scoring.':'Write a response or edit the code before scoring your work.'}</p>}
      {submitted&&<>
      {problem.rubric.map(r=><label key={r.id}>{r.criterion}
        <select value={credit[r.id]??0} onChange={e=>setCredit({...credit,[r.id]:Number(e.target.value)})}>
          {Array.from({length:r.max+1},(_,i)=><option key={i} value={i}>{i} / {r.max}</option>)}
        </select></label>)}
      <label><input type="checkbox" disabled={usedHelp} checked={assisted} onChange={e=>assist(e.target.checked)}/> Used help</label>
      <button onClick={()=>{
        const id=crypto.randomUUID()
        const attempt={id,problemId:problem.id,response,assisted,submittedAt:new Date().toISOString()}
        const grade={attemptId:id,rubricVersion:1,max,credit:Object.fromEntries(problem.rubric.map(r=>[r.id,credit[r.id]??0]))}
        save({...gradedEntry(problem,attempt,grade,title,fix,days),selfAssessed:true})
        setCredit({})
        assist(usedHelp)
        submit(false)
      }}>Save assessment</button>
      </>}
    </section>
    {ordered.map(entry=><RecordView next={next} key={entry.id} entry={entry} save={save} suggestion={suggestion(entry)}/>)}
  </>
}

function RecordView({entry:e,save,suggestion,next}:{next:number;entry:Review,save:Save,suggestion:{cause:string;fix:string}}){
  const lost=marksLost(e.grade)
  const last=e.checks.at(-1)
  const pending=last&&!last.grade
  const update=(changes:Partial<Review>)=>save({...e,...changes})
  return <section id={'review-'+e.id} tabIndex={-1} className="entry">
    <h3>{e.ungraded?'Ungraded mistake':<>{e.selfAssessed?'Self-assessed':'Graded'} · {e.grade.max-lost}/{e.grade.max} · {e.attempt.assisted?'Assisted':'Unaided'} · {lost} marks lost</>}</h3>
    {pending?<form onSubmit={event=>{
      event.preventDefault()
      if(!last.draft.trim()) return
      const correct=correctRetry(last.draft,last.answer)
      const grade={attemptId:e.id+'-'+e.checks.length,rubricVersion:1,max:1,credit:{answer:Number(correct)}}
      update({checks:[...e.checks.slice(0,-1),{...last,grade,submittedAt:new Date().toISOString()}],
        due:correct?'':deadline(e.days)})
    }}>
      <label>{last.prompt}<input type="number" step="any" required value={last.draft} onChange={event=>
        update({checks:[...e.checks.slice(0,-1),{...last,draft:event.target.value}]})}/></label>
      {!Number.isInteger(last.answer)&&<small>Enter a decimal within 0.0001.</small>}
      <button>Check retry</button>
    </form>:<>
      {last?.grade&&<p>{marksLost(last.grade)?'Try again':'Correct'} · Answer {last.answer}</p>}
      <details><summary>Original submission · {new Date(e.attempt.submittedAt).toLocaleString()}</summary>
        <p>{e.prompt}</p><small>{e.source} · {e.attempt.id}</small>
        {Object.entries(e.attempt.response).map(([key,value])=><blockquote key={key}>{key} — {value}</blockquote>)}
        {!e.ungraded&&e.rubric&&<>
          <h4>Rubric v{e.grade.rubricVersion}</h4>
          <ul>{e.rubric.map(c=><li key={c.id}>{c.criterion} · {e.grade.credit[c.id]??0} / {c.max}</li>)}</ul>
        </>}
        {e.checks.map((c,i)=><p key={i}>{c.prompt} You entered {c.draft}. Answer {c.answer}.</p>)}
      </details>
      {(lost>0||e.ungraded)&&<>
        <label>What led to this mistake?<input value={e.explanation??''} onChange={ev=>update({explanation:ev.target.value})}/></label>
        <button onClick={()=>update({cause:e.cause||suggestion.cause,fix:e.fix||suggestion.fix})}>Suggest cause and fix for empty fields</button>
        <label>Cause<input placeholder="What went wrong?" value={e.cause} onChange={ev=>update({cause:ev.target.value})}/></label>
        <label>Skill<input value={e.skill} onChange={ev=>update({skill:ev.target.value})}/></label>
        <label>One-line fix<input value={e.fix} onChange={ev=>update({fix:ev.target.value})}/></label>
        {e.due&&<label>Retry due {new Date(e.due).toLocaleDateString()}
          <select value={e.days} onChange={ev=>{
            const days=Number(ev.target.value)
            update({days,due:deadline(days)})
          }}>{intervals.map(n=><option key={n} value={n}>In {n} {n===1?'day':'days'}</option>)}</select>
        </label>}
        <button onClick={()=>update({checks:[...e.checks,variant(e.problemId,next)]})}>Start skill retry</button>
      </>}
    </>}
  </section>
}
