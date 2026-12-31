import {useState,lazy,Suspense} from 'react'
import {LessonText} from './LessonText'
import {concepts,conceptFor} from './concepts'
import stories from './curriculum/reasoning.json'
import independent from './curriculum/mastery.json'
import readiness from './curriculum/readiness.json'
import {chapterFor} from './curriculum/Chapter'
const Models=lazy(()=>import('./Models').then(m=>({default:m.Models})))

// A short route through earlier lessons. The links are suggestions, never locks.
const prior:Record<string,string>={
 D02:'01',D03:'02',D04:'01',D05:'02',D06:'04 05',D07:'01',D08:'07',D09:'04 06',D10:'02 05',
 D11:'05 10',D12:'06 09',D13:'06 09 12',D14:'02 04',D15:'04 08',D16:'10 11',D17:'05 16',
 D18:'06 16',D19:'09 18',D20:'04 09',D21:'04 07',D22:'08 15',D23:'12 19',D24:'09 18',
 D25:'20 23',D26:'20 22',D27:'25 26'
}
type Task={id:string;url:string;title:string;priority:string}
type Props={day:string;tasks:Task[];due:string[];done:(id:string,assisted?:boolean)=>boolean}
export function reviewChoice(tasks:Task[],due:string[],done:Props['done']){
 const open=tasks.filter(t=>!done(t.id))
 const retry=open.find(t=>due.includes(t.id))
 if(retry)return {task:retry,why:'A correction is still open. Redo the first step that lost marks.'}
 const assisted=open.find(t=>done(t.id,true))
 if(assisted)return {task:assisted,why:'Try this again independently before reviewing the solution.'}
 return {task:open[0],why:open.length?'Start with the first required exercise you have yet to finish.':'Your linked work is complete. Try an unfamiliar case without cues.'}
}
export function Guide({day,tasks,due,done}:Props){
 const [view,show]=useState('Review')
 const links=(prior[day]?.split(' ')??[]).map(n=>'D'+n)
 const path=[...links,day]
 const required=path.flatMap(d=>tasks.filter(t=>t.id.startsWith(d+'.')&&t.priority!=='Enrichment'))
 const {task,why}=reviewChoice(required,due,done)
 const [query,search]=useState('')
 const relevant=new Set(tasks.filter(t=>t.id.startsWith(day+'.')).map(t=>conceptFor(t.id)))
 const terms=concepts.filter(c=>query.trim()?[c.title,c.group,...c.points].join(' ').toLowerCase().includes(query.trim().toLowerCase()):relevant.has(c.id))
 return <>
  <div className="controls">{['Review','Guided example','Glossary','Experiments'].map(v=><button key={v} aria-pressed={v===view} onClick={()=>show(v)}>{v}</button>)}</div>
  {view==='Experiments'&&<Suspense fallback={<p>Preparing experiments…</p>}><Models day={day}/></Suspense>}
  {view==='Review'&&<>
    <p>{why} {task&&<a href={task.url}>{task.id} · {task.title}</a>}</p>
    <small>{links.length?'Earlier ideas feeding into today’s lesson':'Start here'} · expand for a quick prerequisite check</small>
    {path.map(d=>{
      const b=chapterFor(d).blocks[0],r=readiness[b.anchor as keyof typeof readiness]
      const group=required.filter(t=>t.id.startsWith(d+'.'))
      return <details key={d}><summary>{d===day?'Today · ':''}{d} · {b.title} · {group.filter(t=>done(t.id)).length}/{group.length} independent</summary>
        <p>{b.requires}</p><p><LessonText text={r.question}/></p>
        <details><summary>Check the prerequisite</summary><LessonText text={r.reason}/></details>
        {d!==day&&group[0]&&<a href={group[0].url}>Revisit {d}</a>}
      </details>
    })}
  </>}
  {view==='Guided example'&&<Fade day={day}/>}
  {view==='Glossary'&&<>
    <label>Find a concept<input type="search" placeholder="Search all concepts" value={query} onChange={e=>search(e.target.value)}/></label>
    <small>{query.trim()?'Matching notes':'Concepts in this lesson'}</small>
    {!terms.length&&<p>Try a shorter term or clear the search.</p>}
    {terms.map(c=><details key={c.id}><summary>{c.title}</summary><ul>{c.points.map(t=><li key={t}>{t}</li>)}</ul></details>)}
  </>}
 </>
}
function Fade({day}:{day:string}){
 const [step,set]=useState(0)
 const [answer,write]=useState('')
 const [choice,pick]=useState<number>()
 const [seen,reveal]=useState(false)
 const [help,hint]=useState(false)
 const story=Object.entries(stories).find(([k])=>k.startsWith(day+'-'))![1]
 const challenge=Object.entries(independent).find(([k])=>k.startsWith(day+'-'))![1][0]
 const next=()=>{set((step+1)%4);write('');pick(undefined);reveal(false);hint(false)}
 return <div className="fade-practice">
   <small>Ungraded · temporary scratch work · leaving this example clears its scratch work</small>
   <h4>{step+1}/4 · {['Follow the reasoning','Rebuild the key step','Change one assumption','Try another problem'][step]}</h4>
   {step<3&&<p><LessonText text={story.context}/></p>}
   {step===0&&<><p><LessonText text={story.predict}/></p><p><LessonText text={story.method}/></p></>}
   {step===1&&<><p><LessonText text={story.predict}/></p>
     <div className="controls">{story.choices.map((x,i)=><button key={i} aria-pressed={choice===i} onClick={()=>pick(i)}><LessonText text={x}/></button>)}</div>
     {choice!==undefined&&<p role="status">{choice===story.correct?'Correct. ':'Recheck the choice. '}<LessonText text={story.why}/></p>}</>}
   {step>=2&&<><p><LessonText text={step===2?story.change:challenge.prompt}/></p>
     <label>My reasoning<textarea value={answer} onChange={e=>write(e.target.value)} disabled={seen}/></label>
     {step===3&&!seen&&<details onToggle={e=>{if(e.currentTarget.open)hint(true)}}><summary>Show a cue</summary><LessonText text={challenge.hint}/></details>}
     {!seen?<button disabled={!answer.trim()} onClick={()=>reveal(true)}>Compare my reasoning</button>:
       <><p><LessonText text={step===2?story.answer:challenge.answer}/></p>
       <p>{help?'You used a cue. Retry later without it.':'Check the assumption, intermediate steps and conclusion. Can you justify each without looking?'}</p></>}
   </>}
   <button onClick={next} disabled={step===1?choice!==story.correct:step>=2&&!seen}>{step===3?'Start over':'Reduce guidance'}</button>
 </div>
}
