import {useEffect,useState} from 'react'
import type {Problem} from './contracts'
import {deadline,gradedEntry,marksLost,variant,type Entry,type Highlight,type Review} from './study'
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
        target.closest('details')?.setAttribute('open','')
        target.scrollIntoView({block:'center'})
        target.tabIndex=-1
        target.focus({preventScroll:true})
      })
    }}>Jump to source</button>
  </section>)}</>
}

export function ReviewPanel({problem,title,response,fix,entries,save}:{
  problem:Problem,title:string,response:Record<string,string>,fix:string,entries:Review[],save:Save
}){
  const [credit,setCredit]=useState<Record<string,number>>({})
  const [assisted,assist]=useState(false)
  const max=problem.rubric.reduce((total,r)=>total+r.max,0)
  const ordered=entries.slice().sort((a,b)=>b.attempt.submittedAt.localeCompare(a.attempt.submittedAt))
  const active=ordered.find(e=>e.checks.length&&!e.checks.at(-1)?.grade)
  if(active) return <RecordView entry={active} save={save}/>
  return <>
    <details className="entry"><summary>Record a self-assessment</summary>
      {problem.rubric.map(r=><label key={r.id}>{r.criterion}
        <select value={credit[r.id]??0} onChange={e=>setCredit({...credit,[r.id]:Number(e.target.value)})}>
          {Array.from({length:r.max+1},(_,i)=><option key={i} value={i}>{i} / {r.max}</option>)}
        </select></label>)}
      <label><input type="checkbox" checked={assisted} onChange={e=>assist(e.target.checked)}/> Used help</label>
      <button onClick={()=>{
        const id=crypto.randomUUID()
        const attempt={id,problemId:problem.id,response,assisted,submittedAt:new Date().toISOString()}
        const grade={attemptId:id,rubricVersion:1,max,credit:Object.fromEntries(problem.rubric.map(r=>[r.id,credit[r.id]??0]))}
        save({...gradedEntry(problem,attempt,grade,title,fix),selfAssessed:true})
        setCredit({})
        assist(false)
      }}>Save assessment</button>
    </details>
    {ordered.map(entry=><RecordView key={entry.id} entry={entry} save={save}/>)}
  </>
}

function RecordView({entry:e,save}:{entry:Review,save:Save}){
  const lost=marksLost(e.grade)
  const last=e.checks.at(-1)
  const pending=last&&!last.grade
  const update=(changes:Partial<Review>)=>save({...e,...changes})
  return <section className="entry">
    <h3>{e.selfAssessed?'Self-assessed':'Graded'} · {e.grade.max-lost}/{e.grade.max} · {e.attempt.assisted?'Assisted':'Unaided'}</h3>
    {pending?<form onSubmit={event=>{
      event.preventDefault()
      if(!last.draft.trim()) return
      const correct=Number(last.draft)===last.answer
      const grade={attemptId:e.id+'-'+e.checks.length,rubricVersion:1,max:1,credit:{answer:Number(correct)}}
      update({checks:[...e.checks.slice(0,-1),{...last,grade,submittedAt:new Date().toISOString()}],
        due:correct?'':deadline(e.days)})
    }}>
      <label>{last.prompt}<input type="number" required value={last.draft} onChange={event=>
        update({checks:[...e.checks.slice(0,-1),{...last,draft:event.target.value}]})}/></label>
      <button>Check retry</button>
    </form>:<>
      {last?.grade&&<p>{marksLost(last.grade)?'Try again':'Correct'} · Answer {last.answer}</p>}
      <details><summary>Original submission · {new Date(e.attempt.submittedAt).toLocaleString()}</summary>
        <p>{e.prompt}</p>
        {Object.entries(e.attempt.response).map(([key,value])=><blockquote key={key}>{key} — {value}</blockquote>)}
        {e.checks.map((c,i)=><p key={i}>{c.prompt} You entered {c.draft}. Answer {c.answer}.</p>)}
      </details>
      {lost>0&&<>
        <label>Cause<input placeholder="What went wrong?" value={e.cause} onChange={ev=>update({cause:ev.target.value})}/></label>
        <label>Skill<input value={e.skill} onChange={ev=>update({skill:ev.target.value})}/></label>
        <label>One-line fix<input value={e.fix} onChange={ev=>update({fix:ev.target.value})}/></label>
        {e.due&&<label>Retry due {new Date(e.due).toLocaleDateString()}
          <select value={e.days} onChange={ev=>{
            const days=Number(ev.target.value)
            update({days,due:deadline(days)})
          }}>{[1,3,7,14].map(n=><option key={n} value={n}>In {n} {n===1?'day':'days'}</option>)}</select>
        </label>}
        {/^(D05|D06)\./.test(e.problemId)?<button onClick={()=>update({checks:[...e.checks,variant(e.problemId,e.checks.length)]})}>Start skill retry</button>:
          e.due&&<>
            <p>Redo the missed step without notes and record your correction above.</p>
            <button disabled={!e.fix.trim()} onClick={()=>update({due:''})}>Mark correction reviewed</button>
          </>}
      </>}
    </>}
  </section>
}
