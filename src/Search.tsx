import {matchConcept} from './curriculum/Chapter'
import {useEffect,useRef,useState} from 'react'
import {matchesSubject,subjects} from './skills'
import type {Day,Problem} from './contracts'

type Result=Problem & {url:string;title:string;day:Day;status:string}
export function Search({items:available,open}:{items:()=>Result[];open:(url:string,anchor?:string)=>void}){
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
  const query=term.trim().toLowerCase()
  const matches=new Map([...new Set(items.map(x=>x.day.id))].map(day=>[day,matchConcept(day,query)]))
  const related=(x:Result)=>{
    const block=matches.get(x.day.id)
    return block&&(block.problems[0]??(x.day.id+'.1'))===x.id?block:undefined
  }
  const results=items.filter(x=>Object.entries(fields).every(([name,get])=>!filters[name]||(name==='Subject'?matchesSubject(filters[name],x):get(x)===filters[name]))&&
    (related(x)||[x.id,x.title,x.prompt,x.day.title].join(' ').toLowerCase().includes(query)))
  function choose(x:Result){
    dialog.current?.close()
    open(x.url,related(x)?.anchor)
  }
  return <>
    <button onClick={launch}>Problems <kbd>⌘ K</kbd></button>
    <dialog onClose={()=>show(false)} ref={dialog} aria-label="Find a problem">
      <form onSubmit={e=>{e.preventDefault();if(results.length) choose(results[0])}}>
        <div className="controls">
          <input type="search" aria-label="Search problems" placeholder="Find a topic or problem ID" value={term} onChange={e=>setTerm(e.target.value)}/>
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
      {!results.length&&<p>No matching problems. Try clearing a filter.</p>}
    </dialog>
  </>
}
