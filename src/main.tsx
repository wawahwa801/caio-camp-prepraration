import {Runner} from './Runner'
import {createRoot} from 'react-dom/client'
import {useState,useEffect,useRef} from 'react'
import {Clip,Passage,Quotes,ReviewPanel} from './StudyTools'
import {Search} from './Search'
import {studyKey,gradedEntry,marksLost,type Review,type Entry} from './study'
import {store,studyRecords} from './store'
import {days,lessons,readings,objectives,schedule} from './course'
import type {EditorEvent} from './contracts'
import './style.css'

const items = days.flatMap(day=>day.blocks.map(({title,slug,problems})=>{
  const lesson=lessons.find(l=>l.problem.id===problems[0])!
  return {day,title,lesson,...lesson.problem,url:'#/day/'+day.id.slice(1)+'/'+slug+'/'+lesson.problem.id}
}))
const tabs=['Learn','Editor','Notes','Review'] as const
type Tab=typeof tabs[number]
const key=(id:string,tab:Tab|'Runs'|'Assessment')=>'v1/'+id+'/'+tab
const root=createRoot(document.getElementById('root')!)

async function start(){
  const resume=await store.read('v1/resume')
  const values=new Map<string,string>()
  await Promise.all(items.flatMap(({id})=>[...tabs,'Runs' as const,'Assessment' as const].map(async tab=>{
    const k=key(id,tab)
    const saved=await store.read(k)
    if(saved!==undefined) values.set(k,saved)
  })))

  const journal=new Map<string,Entry>()
  let damaged=false
  for(const [k,value] of await studyRecords()){
    try {
      const entry:Entry=JSON.parse(value)
      if(studyKey(entry)!==k || (entry.kind!=='quote' && entry.kind!=='review')) throw Error()
      journal.set(k,entry)
    } catch { damaged=true }
  }
  if(!items.some(x=>x.url===location.hash)){
    const last=items.find(x=>x.url===resume)??items[0]
    const target=resumeTarget(last,Array.from(journal.values()))
    history.replaceState(null,'',target.url)
  }
  root.render(<App initial={values} journal={journal} damaged={damaged}/>)
}

type AssessmentRecord={hints:number; unlocked?:number; attempts:{id?:string;answer:string; code:string; assisted:boolean; surrendered:boolean; at:string; credit:Record<string,number>}[]}
function Assessment({item,answer,code,saved,save,onGrade}:{onGrade:(a:AssessmentRecord['attempts'][number])=>void;item:typeof items[number];answer:string;code:string;saved?:string;save:(v:string)=>void}){
  const [record,setRecord]=useState<AssessmentRecord>(()=>{
    try { return saved?JSON.parse(saved):{hints:0,attempts:[]} } catch { return {hints:0,attempts:[]} }
  })
  const latest=record.attempts.at(-1)
  const recordRef=useRef(record)
  recordRef.current=record
  const container=useRef<HTMLElement>(null)
  const elapsed=useRef(0)
  const delays={Introductory:[1,3,5],Intermediate:[2,5,10],Advanced:[3,8,15],Olympiad:[5,12,25]}[item.difficulty]
  useEffect(()=>{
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
  },[item.id])
  function update(next:AssessmentRecord){recordRef.current=next;setRecord(next);save(JSON.stringify(next))}
  function submit(surrendered:boolean){
    if(surrendered&&!confirm('End this attempt, reveal the solution and schedule a retry?')) return
    const credit=surrendered?Object.fromEntries(item.rubric.map(r=>[r.id,0])):{}
    const attempt={id:crypto.randomUUID(),answer,code,assisted:record.hints>0||surrendered||record.attempts.some(a=>a.surrendered),surrendered,at:new Date().toISOString(),credit}
    update({...record,attempts:[...record.attempts,attempt]})
    if(surrendered) onGrade(attempt)
  }
  function score(id:string,value:string){
    const attempts=record.attempts.slice()
    attempts[attempts.length-1]={...latest!,credit:{...latest!.credit,[id]:Number(value)}}
    const scored=attempts[attempts.length-1]
    scored.id??=crypto.randomUUID()
    update({...record,attempts})
    if(item.rubric.every(r=>r.id in scored.credit)) onGrade(scored)
  }
  const solutionUnlocked=!!latest&&(latest.surrendered||(record.unlocked??0)>=3||(item.rubric.every(c=>latest.credit[c.id]===c.max)))
  return <section className="assessment" ref={container}>
    <h3>Practice and assessment</h3>
    {item.hints.slice(0,record.hints).map((hint,i)=><p key={i}>Hint {i+1}: {hint}</p>)}
    <div className="controls">
      {record.hints<item.hints.length&&<button disabled={(record.unlocked??0)<=record.hints} onClick={()=>update({...record,hints:record.hints+1})}>Show hint {record.hints+1}</button>}
      <button onClick={()=>submit(false)}>Submit attempt</button>
      <button onClick={()=>submit(true)}>Give up and see solution</button>
    </div>
    {latest&&<>
      <p>Submitted {new Date(latest.at).toLocaleString()} · {latest.assisted?'Assisted':'Unaided'}{latest.surrendered?' · Gave up':''}</p>
      <details><summary>Submitted response</summary><blockquote>{latest.answer||'(No written response)'}</blockquote>{latest.code&&<pre>{latest.code}</pre>}</details>
      {solutionUnlocked?<details><summary>Compare solution</summary><p>{item.lesson.solution}</p><p>Common mistake: {item.lesson.mistake}</p></details>:<p>The solution unlocks after more time with the question.</p>}
      <h3>Self-assessment</h3><p>Score each criterion: 2 for complete, 1 for partial, 0 for absent or incorrect.</p>
      {item.rubric.map(c=><label key={c.id} >{c.criterion} <select disabled={latest.surrendered} aria-label={c.criterion} value={latest.credit[c.id]??''} onChange={e=>score(c.id,e.target.value)}><option value="" disabled>Choose credit</option><option value="0">0</option><option value="1">1</option><option value="2">2</option></select></label>)}
      <p>{Object.keys(latest.credit).length===item.rubric.length?`Total: ${Object.values(latest.credit).reduce((a,b)=>a+b,0)} / ${item.rubric.reduce((a,b)=>a+b.max,0)}`:'Score all criteria to see your total.'}</p>
      <p>Completed scores appear in Review. Add a cause and a fix there for any lost marks.</p>
    </>}
  </section>
}
start().catch(()=>root.render(<p>Unable to open saved work. Allow browser storage and reload.</p>))

function independent(id:string,entries:Entry[]){
  const reviews=entries.filter((e):e is Review=>e.kind==='review'&&e.problemId===id)
  return !reviews.some(e=>e.due)&&reviews.some(e=>!marksLost(e.grade)&&!e.attempt.assisted)
}
function resumeTarget(last:typeof items[number],entries:Entry[]){
  if(!independent(last.id,entries)) return last
  return items.find(x=>x.priority!=='Enrichment'&&!independent(x.id,entries))??last
}

function App({initial,journal,damaged}:{initial:Map<string,string>,journal:Map<string,Entry>,damaged:boolean}){
  const [records,setRecords]=useState(journal)
  const [route,navigate]=useState(location.hash)
  const [tab,select]=useState<Tab>('Learn')
  const [values,setValues]=useState(initial)
  const [pending,setPending]=useState(0)
  const [failed,setFailed]=useState(false)
  const item=items.find(x=>x.url===route)??items[0]
  const {id,day,lesson}=item
  const [reading,url]=readings[lesson.reading]
  const index=items.indexOf(item)
  function save(k:string,value:string){
    store.write(k,value).catch(()=>setFailed(true))
  }
  useEffect(()=>store.subscribe(event=>{
    setPending(n=>n+(event.type==='pending'?1:-1))
  }),[])
  useEffect(()=>{
    function change(){
      const url=items.find(x=>x.url===location.hash)?.url??items[0].url
      if(location.hash!==url) history.replaceState(null,'',url)
      window.scrollTo(0,0)
      navigate(url);select(history.state?.review?'Review':'Learn')}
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
  const queue=all.filter(e=>e.kind==='review').filter(e=>e.due).sort((a,b)=>a.due.localeCompare(b.due))
  const quotes=entries.filter(e=>e.kind==='quote')
  const reviews=entries.filter(e=>e.kind==='review')
  const retrying=tab==='Review'&&reviews.some(e=>e.checks.length&&!e.checks.at(-1)?.grade)
  function record(entry:Entry){
    const k=studyKey(entry)
    setRecords(prev=>new Map(prev).set(k,entry))
    save(k,JSON.stringify(entry))
  }
  function grade(a:AssessmentRecord['attempts'][number]){
    const attempt={id:a.id!,problemId:id,submittedAt:a.at,assisted:a.assisted,response:{answer:a.answer,source:a.code}}
    const grade={attemptId:attempt.id,rubricVersion:1,credit:a.credit,max:item.rubric.reduce((n,c)=>n+c.max,0)}
    const fresh=gradedEntry(item,attempt,grade,item.title,values.get(key(id,'Review'))??'')
    const previous=reviews.find(e=>e.id===attempt.id)
    const due=previous&&marksLost(previous.grade)>0&&marksLost(grade)>0?previous.due:fresh.due
    record({...fresh,...previous,grade,due,selfAssessed:true})
  }
  function status(problemId:string){
    const results=all.filter((e):e is Review=>e.kind==='review'&&e.problemId===problemId)
    if(results.some(e=>e.due)) return 'Retry pending'
    if(independent(problemId,all)) return 'Independent'
    if(results.length) return 'Practising'
    return ['Learn','Editor'].some(t=>values.get(key(problemId,t as Tab)))?'Draft':'New'
  }
  const required=items.filter(x=>x.day===day&&x.priority!=='Enrichment')
  const complete=required.filter(x=>independent(x.id,all)).length
  const resume=resumeTarget(item,all)
  const passage=(block:string,text:string)=><Passage block={block} text={text} quotes={quotes}/>
  const field=key(id,tab)
  const label={Learn:'Your answer',Editor:'main.py',Notes:'Lesson notes',Review:'Error log'}[tab]
  return <>
    <header><strong><b>✦</b> CAIO</strong> Study guide
      <Search items={items.map(x=>({...x,status:status(x.id)}))} open={url=>{
        if(location.hash!==url) location.hash=url
        select('Learn')
        window.scrollTo(0,0)
      }}/>
      <small role="status">{failed?'Save failed · copy your work':pending?'Saving…':'Saved locally'}</small></header>
    <div className="layout">
      <nav aria-label="Timeline"><h3>Foundation repair</h3>
        {days.map(d=><section key={d.id}>
          <a className="day" href={items.find(x=>x.day===d)!.url}><b>{d.id}</b> {d.title}</a>
          {d===day&&items.filter(x=>x.day===d).map((x,i)=>
            <a key={x.id} aria-current={x===item?'page':undefined} href={x.url}>0{i+1}　{x.title}</a>)}
        </section>)}
      </nav>
      <main>
        <h3>{day.id}　/　{day.title}　·　{day.minutes} min</h3>
        <h1>{item.title}</h1>
        <div className="tabs">{tabs.map(t=><button key={t} aria-pressed={tab===t} onClick={()=>select(t)}>{t}</button>)}</div>
        <article>
          <h3><b>{id}</b>　{item.priority}　·　{item.minutes} min　·　{item.difficulty}</h3>
          {tab==='Learn'&&<section key={id}>
            <h2>{lesson.objective}</h2>
            <details><summary>Quick refresher</summary>{passage('refresher',lesson.refresher)}</details>
            {passage('explanation',lesson.explanation)}
            <h3>Worked example</h3>
            {passage('example',lesson.example)}
            <details><summary>Optional reading</summary>
              <a href={url} target="_blank" rel="noreferrer">{lesson.reading} · {reading} ↗</a>
            </details>
            <Clip key={id} problem={item} save={record}/>
            <h3>Your turn</h3>
          </section>}
          {!retrying&&<>
          <div data-question>
          <p>{item.prompt}</p>
          {tab==='Editor'&&!lesson.starter&&<p>Scratch draft for this exercise.</p>}
          {tab==='Review'&&<><blockquote>{values.get(key(id,'Learn'))||'No written answer yet.'}</blockquote><p>What went wrong? What will you check next time?</p></>}
          <label>{label}
            <textarea className={tab==='Editor'?'code':''} spellCheck={tab!=='Editor'}
              placeholder={tab==='Editor'?'# Write Python here':'Write here…'} value={values.get(field)??(tab==='Editor'?lesson.starter:'')??''}
              onChange={e=>tab==='Editor'?editor({type:'edit',file:'main.py',projectId:id,source:e.target.value}):edit(field,e.target.value)}/>
          </label>
          {tab==='Editor'&&lesson.starter&&<Runner key={id} id={id} source={values.get(field)??lesson.starter}
            history={values.get(key(id,'Runs'))} save={v=>edit(key(id,'Runs'),v)} restore={v=>edit(field,v)}/>}
          {tab==='Learn'&&<Assessment key={id} onGrade={grade} item={item} answer={values.get(key(id,'Learn'))??''} code={values.get(key(id,'Editor'))??lesson.starter??''} saved={values.get(key(id,'Assessment'))} save={v=>edit(key(id,'Assessment'),v)}/>}
          </div>
          {tab==='Learn'&&<details key={'exit-'+id}><summary>Exit check</summary><p>{lesson.exit}</p></details>}
          </>}
          {tab==='Notes'&&<Quotes quotes={quotes} save={record} back={()=>select('Learn')}/>}
          {tab==='Review'&&<ReviewPanel key={id} problem={item} title={item.title} entries={reviews}
            response={{answer:values.get(key(id,'Learn'))??'',source:values.get(key(id,'Editor'))??lesson.starter??''}}
            fix={values.get(field)??''} save={record}/>}
        </article>
        <footer>{index>0&&<a href={items[index-1].url}>← Previous</a>}
          {tab!=='Learn'?<button onClick={()=>select('Learn')}>Back to lesson</button>:
          items[index+1]&&<a className="next" href={items[index+1].url}>Next · {items[index+1].title} →</a>}</footer>
      </main>
      <aside>
        <section className="progress">
          <h3>Required practice</h3>
          <progress aria-label="Independent required problems" max={required.length} value={complete}/>
          <div>{complete} of {required.length} independent</div>
          {resume!==item&&<a href={resume.url}>Resume {resume.id} →</a>}
        </section>
        <details open><summary>Day checkpoint</summary><p>{day.passRule}</p><p>Time includes study and practice. Defer Enrichment first if you need more time.</p></details>
        <details key={day.id}><summary>Study plan</summary>
          <p>{objectives[day.id]}</p>
          <p>These blocks share the same {day.minutes} minutes as the exercises.</p>
          <ol>{schedule[day.id].map(([minutes,topic])=><li key={topic}>{topic} · {minutes} min</li>)}</ol>
        </details>
        {damaged&&<p role="alert">Some study records could not be read. The originals remain in this browser.</p>}
        {queue.length>0&&<section className="queue"><h3>Pending retries</h3>
          {queue.map(e=><button key={e.id} onClick={()=>{
            const target=items.find(x=>x.id===e.problemId)
            if(!target) return
            if(location.hash!==target.url) history.pushState({review:true},'',target.url)
            navigate(target.url)
            select('Review')
            document.querySelector('main')?.scrollIntoView()
          }}>{e.problemId} · {e.skill} · {new Date(e.due).toLocaleDateString()}</button>)}
        </section>}
        <h3>Saved drafts</h3>
        {items.filter(x=>x.day===day&&tabs.some(t=>values.get(key(x.id,t)))).map(x=><a href={x.url} key={x.id} onClick={()=>select('Learn')}>{x.id} · {x.title}</a>)}
        <p>Drafts stay in this browser. They do not count as completed work.</p>
      </aside>
    </div>
  </>
}
