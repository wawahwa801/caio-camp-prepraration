import {lessons} from './course'
import {pages,formulas,titleOf} from './notebookData'
import inventory from './curriculum/inventory.json'
import {matchConcept} from './curriculum/Chapter'
import {useEffect,useRef,useState} from 'react'
import {matchesSubject,subjects} from './skills'
import {mathSearch} from './mathSearch'
import {syntax} from './pythonReference'
import {referenceId} from './QuestionReference'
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
  let heading=''
  b.lesson.split('\n\n').forEach((t,i)=>{
    if(b.signposts[i]){
      heading=b.signposts[i]
      parts.push(['sign-'+i,heading,heading])
    }
    parts.push(['text-'+i,(heading?heading+' · ':'')+'Paragraph '+(i+1),t])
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

type Result=Problem & {url:string;title:string;day:Day;status:string;retest?:boolean}
export function Search({items:available,open,values,note}:{values:Map<string,string>;note:(key:string)=>void;items:()=>Result[];open:(url:string,anchor?:string)=>void}){
  const dialog=useRef<HTMLDialogElement>(null)
  const [visible,show]=useState(false)
  function launch(){
    show(true)
    dialog.current?.showModal()
    dialog.current?.scrollTo(0,0)
    dialog.current?.querySelector('input')?.select()
  }
  const items=visible?available():[]
  const [term,setTerm]=useState('')
  const [filters,setFilters]=useState<Record<string,string>>({})
  const [category,pick]=useState('')
  function resetView(){
    pick('')
    dialog.current?.scrollTo(0,0)
  }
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
  const extended=visible&&(query.length>=2||/[αβγδεηθλμπστ∑∇∂∩∪∈√⊤]/u.test(query))
  const filtered=Object.values(filters).some(Boolean)
  const notes=extended&&!filtered?pages(items,values).filter(n=>!n.privateKey&&
    (!n.topic||values.has('v1/'+n.topic.id+'/Notes')||values.has(n.key))&&
    [n.title,n.folder,n.text].join(' ').toLowerCase().includes(query)):[]
  const locations=new Map(scoped.map(item=>[item.id,item.url]))
  const sections=extended?passages.flatMap(part=>{
    if(!part.text.includes(query))return []
    const id=part.ids.find(candidate=>locations.has(candidate))
    return id?[{...part,id}]:[]
  }):[]
  const equations=extended?scoped.filter(q=>!q.retest&&formulas[q.id]&&mathSearch([q.id,q.title,formulas[q.id]].join(' ')).includes(mathSearch(query))):[]
  const code=extended?scoped.filter(q=>!q.retest&&syntax[q.id]?.some(entry=>normalize(entry.join(' ')).includes(query))):[]
  function openSyntax(q:Result){
    dialog.current?.close()
    open(q.url,referenceId(q.id))
  }
  function choose(x:Result){
    dialog.current?.close()
    open(x.url,related(x)?.anchor)
  }
  const groups=[['Problems',results.length],['Passages',sections.length],['Python',code.length],['Formulas',equations.length],['Notes',notes.length]] as const
  const total=groups.reduce((sum,[,n])=>sum+n,0)
  const selected=groups.some(([name,n])=>name===category&&n)?category:''
  const include=(name:string)=>!selected||selected===name
  function openNote(key:string){dialog.current?.close();note(key)}
  function first(){
    if(include('Problems')&&results.length)choose(results[0])
    else if(include('Passages')&&sections.length){
      dialog.current?.close()
      open(locations.get(sections[0].id)!,sections[0].anchor)
    }else if(include('Python')&&code.length)openSyntax(code[0])
    else if(include('Formulas')&&equations.length)openNote('v1/notebook/lesson-'+equations[0].id.replace('.','-'))
    else if(include('Notes')&&notes.length)openNote(notes[0].key)
  }
  return <>
    <button onClick={launch}>Problems <kbd>⌘ K</kbd></button>
    <dialog className="finder" onClose={()=>show(false)} ref={dialog} aria-label="Find a problem">
      <form onSubmit={e=>{e.preventDefault();first()}}>
        <div className="controls">
          <input type="search" aria-label="Search problems" placeholder="Problem, topic, code or note" value={term}
            onKeyDown={e=>{
              if(e.key==='Escape'&&!e.nativeEvent.isComposing){e.preventDefault();dialog.current?.close()}
            }}
            onChange={e=>{setTerm(e.target.value);resetView()}}/>
          <button type="button" onClick={()=>dialog.current?.close()}>Close</button>
        </div>
        <div className="controls finder-filters">
          {Object.entries(fields).map(([name,get])=><select key={name} aria-label={name} value={filters[name]??''}
            onChange={e=>{setFilters({...filters,[name]:e.target.value});resetView()}}>
            <option value="">{name}</option>
            {[...new Set([...(name==='Subject'?subjects:[]),...items.map(get)])].map(value=><option key={value}>{value}</option>)}
          </select>)}
          <button type="button" onClick={()=>{setTerm('');setFilters({});resetView();dialog.current?.querySelector('input')?.focus()}}>Reset</button>
        </div>
        {filtered&&<div className="finder-scope">
          <small>Filters exclude personal notes.</small>
          <button type="button" onClick={()=>{setFilters({});resetView();dialog.current?.querySelector('input')?.focus()}}>Clear filters</button>
        </div>}
        {groups.filter(([,n])=>n).length>1?<div className="finder-types" role="group" aria-label="Result types">
          {([['',total],...groups] as const).map(([name,n])=>n>0&&<button type="button" key={name}
            aria-pressed={selected===name} onClick={()=>{pick(name);dialog.current?.scrollTo(0,0)}}>{name||'All'} · {n}</button>)}
        </div>:<small role="status">{total} {total===1?'result':'results'}</small>}
      </form>
      {include('Problems')&&results.map(x=><button className="result" key={x.id} onClick={()=>choose(x)}>
        <b>{x.id}</b> <span>{related(x)?.title??x.title}</span><small>{x.priority} · {x.status}</small>
      </button>)}
      {include('Passages')&&<>
      {!!sections.length&&<h3>Lesson passages</h3>}
      {sections.map(b=><button className="search-extra" key={b.anchor} onClick={()=>{
        dialog.current?.close();open(locations.get(b.id)!,b.anchor)
      }}>{b.label}</button>)}
      </>}
      {include('Python')&&code.length>0&&<>
        <h3>Python syntax</h3>
        {code.map(q=><button className="search-extra" key={q.id} onClick={()=>openSyntax(q)}>
          Python · {q.id} · {q.title}
        </button>)}
      </>}
      {include('Formulas')&&<>
      {!!equations.length&&<h3>Formula references</h3>}
      {equations.map(q=><button className="search-extra" key={q.id} onClick={()=>openNote('v1/notebook/lesson-'+q.id.replace('.','-'))}>Formula · {q.id} · {q.title}</button>)}
      </>}
      {include('Notes')&&<>
      {!!notes.length&&<h3>Personal notes on this device</h3>}
      {notes.map(n=><button className="search-extra" key={n.key} onClick={()=>openNote(n.key)}>Note · {titleOf(n)}</button>)}
      </>}
      {!total&&<p role="status">{filtered?'No matches with these filters. Clear filters to keep your search.':'No matches. Try a shorter phrase, a topic or a problem ID like D05.2.'}</p>}
    </dialog>
  </>
}
