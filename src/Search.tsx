import {lessons} from './course'
import {pages,formulas,titleOf} from './notebookData'
import inventory from './curriculum/inventory.json'
import {matchConcept} from './curriculum/Chapter'
import {useEffect,useRef,useState} from 'react'
import {matchesSubject,subjects} from './skills'
import type {Day,Problem} from './contracts'

// Only teaching material enters the index. Do not include solution keys,
// hints, prediction answers or feedback. Show a location rather than a spoiler.
const normalize=(s:string)=>s.toLowerCase().replace(/\s+/g,' ').trim()
const passages=Object.values(inventory).flatMap(d=>d.blocks).flatMap(b=>{
  const parts:[string,string,string][]=[
    ['heading','Introduction',b.introduction.heading],
    ['method','Method',b.heading],
    ['quick','Quick check',b.introduction.question],
    ['predict','Prediction',b.prediction.question],
    ['practice','Try it',b.practice],['bridge','Connection',b.bridge],
    ['example','Worked example',b.example]
  ]
  b.introduction.paragraphs.forEach((t,i)=>parts.push(['intro-'+i,'Introduction '+(i+1),t]))
  b.lesson.split('\n\n').forEach((t,i)=>{
    if(b.signposts[i])parts.push(['sign-'+i,'Heading '+(i+1),b.signposts[i]])
    parts.push(['text-'+i,'Paragraph '+(i+1),t])
  })
  return parts.map(([name,label,t])=>({ids:b.problems,anchor:b.anchor+'-passage-'+name,
    label:b.anchor+' · '+b.title+' · '+label,text:normalize(t)}))
})
for(const l of lessons){
  const id=l.problem.id
  for(const [name,label,t] of [['explanation','Key idea',l.explanation],['refresher','Refresher',l.refresher],
    ['walkthrough',l.step,l.walkthrough],['example','Worked example',l.example]]){
    passages.push({ids:[id],anchor:id.slice(0,3)+'-box-'+id+'-'+name,label:id+' · '+l.title+' · '+label,text:normalize(t)})
  }
}

type Result=Problem & {url:string;title:string;day:Day;status:string}
export function Search({items:available,open,values,note}:{values:Map<string,string>;note:(key:string)=>void;items:()=>Result[];open:(url:string,anchor?:string)=>void}){
  const dialog=useRef<HTMLDialogElement>(null)
  const [visible,show]=useState(false)
  function launch(){show(true);dialog.current?.showModal()}
  const items=visible?available():[]
  const [term,setTerm]=useState('')
  const [filters,setFilters]=useState<Record<string,string>>({})
  useEffect(()=>{
    function shortcut(e:KeyboardEvent){
      if(!document.querySelector('.runner.expanded')&&(e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){
        e.preventDefault()
        if(!document.querySelector('dialog[open]')) launch()
      }
    }
    window.addEventListener('keydown',shortcut)
    return ()=>window.removeEventListener('keydown',shortcut)
  },[])
  const fields={
    Subject:(x:Result)=>x.day.title,
    Difficulty:(x:Result)=>x.difficulty,
    Priority:(x:Result)=>x.priority,
    Status:(x:Result)=>x.status
  }
  const query=normalize(term)
  const matches=new Map([...new Set(items.map(x=>x.day.id))].map(day=>[day,matchConcept(day,query)]))
  const related=(x:Result)=>{
    const block=matches.get(x.day.id)
    return block&&(block.problems[0]??(x.day.id+'.1'))===x.id?block:undefined
  }
  const scoped=items.filter(x=>Object.entries(fields).every(([name,get])=>!filters[name]||(name==='Subject'?matchesSubject(filters[name],x):get(x)===filters[name])))
  const results=scoped.filter(x=>related(x)||[x.id,x.title,x.prompt,x.day.title].join(' ').toLowerCase().includes(query))
  const extended=visible&&query.length>=2
  const notes=extended&&!Object.values(filters).some(Boolean)?pages(items,values).filter(n=>!n.privateKey&&
    (!n.topic||values.has('v1/'+n.topic.id+'/Notes')||values.has(n.key))&&
    [n.title,n.folder,n.text].join(' ').toLowerCase().includes(query)):[]
  const locations=new Map(scoped.map(item=>[item.id,item.url]))
  const sections=extended?passages.flatMap(part=>{
    if(!part.text.includes(query))return []
    const id=part.ids.find(candidate=>locations.has(candidate))
    return id?[{...part,id}]:[]
  }):[]
  const equations=extended?scoped.filter(q=>formulas[q.id]&&[q.id,q.title,formulas[q.id]].join(' ').toLowerCase().includes(query)):[]
  function choose(x:Result){
    dialog.current?.close()
    open(x.url,related(x)?.anchor)
  }
  return <>
    <button onClick={launch}>Problems <kbd>⌘ K</kbd></button>
    <dialog onClose={()=>show(false)} ref={dialog} aria-label="Find a problem">
      <form onSubmit={e=>{e.preventDefault();if(results.length) choose(results[0])
        else if(sections.length){dialog.current?.close();open(locations.get(sections[0].id)!,sections[0].anchor)}}}>
        <div className="controls">
          <input type="search" aria-label="Search problems" placeholder="Find problems, lessons, formulas and notes" value={term} onChange={e=>setTerm(e.target.value)}/>
          <button type="button" onClick={()=>dialog.current?.close()}>Close</button>
        </div>
        <div className="controls">
          {Object.entries(fields).map(([name,get])=><select key={name} aria-label={name} value={filters[name]??''}
            onChange={e=>setFilters({...filters,[name]:e.target.value})}>
            <option value="">{name}</option>
            {[...new Set([...(name==='Subject'?subjects:[]),...items.map(get)])].map(value=><option key={value}>{value}</option>)}
          </select>)}
          <button type="button" onClick={()=>{setTerm('');setFilters({})}}>Reset</button>
        </div>
      </form>
      {results.map(x=><button className="result" key={x.id} onClick={()=>choose(x)}>
        <b>{x.id}</b> {related(x)?.title??x.title}<small>{x.priority} · {x.status}</small>
      </button>)}
      {!!sections.length&&<h3>Lesson passages</h3>}
      {sections.map(b=><button className="search-extra" key={b.anchor} onClick={()=>{
        dialog.current?.close();open(locations.get(b.id)!,b.anchor)
      }}>{b.label}</button>)}
      {!!equations.length&&<h3>Formula references</h3>}
      {equations.map(q=><button className="search-extra" key={q.id} onClick={()=>{
        dialog.current?.close();note('v1/notebook/lesson-'+q.id.replace('.','-'))
      }}>Formula · {q.id} · {q.title}</button>)}
      {!!notes.length&&<h3>Personal notes on this device</h3>}
      {notes.map(n=><button className="search-extra" key={n.key} onClick={()=>{dialog.current?.close();note(n.key)}}>Note · {titleOf(n)}</button>)}
      {!results.length&&!sections.length&&!equations.length&&!notes.length&&<p>No matching problems. Try clearing a filter.</p>}
    </dialog>
  </>
}
