import {useEffect,useRef,useState} from 'react'
import type {Day,Problem} from './contracts'

type Result=Problem & {url:string;title:string;day:Day;status:string}
export function Search({items,open}:{items:Result[];open:(url:string)=>void}){
  const dialog=useRef<HTMLDialogElement>(null)
  const [term,setTerm]=useState('')
  const [filters,setFilters]=useState<Record<string,string>>({})
  useEffect(()=>{
    function shortcut(e:KeyboardEvent){
      if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){
        e.preventDefault()
        dialog.current?.showModal()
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
  const results=items.filter(x=>Object.entries(fields).every(([name,get])=>!filters[name]||get(x)===filters[name])&&
    [x.id,x.title,x.prompt,x.day.title].join(' ').toLowerCase().includes(term.trim().toLowerCase()))
  function choose(url:string){
    dialog.current?.close()
    open(url)
  }
  return <>
    <button onClick={()=>dialog.current?.showModal()}>Problems <kbd>⌘ K</kbd></button>
    <dialog ref={dialog} aria-label="Find a problem">
      <form onSubmit={e=>{e.preventDefault();if(results.length) choose(results[0].url)}}>
        <div className="controls">
          <input type="search" aria-label="Search problems" placeholder="Find a topic or problem ID" value={term} onChange={e=>setTerm(e.target.value)}/>
          <button type="button" onClick={()=>dialog.current?.close()}>Close</button>
        </div>
        <div className="controls">
          {Object.entries(fields).map(([name,get])=><select key={name} aria-label={name} value={filters[name]??''}
            onChange={e=>setFilters({...filters,[name]:e.target.value})}>
            <option value="">{name}</option>
            {[...new Set(items.map(get))].map(value=><option key={value}>{value}</option>)}
          </select>)}
          <button type="button" onClick={()=>{setTerm('');setFilters({})}}>Reset</button>
        </div>
      </form>
      {results.map(x=><button className="result" key={x.id} onClick={()=>choose(x.url)}>
        <b>{x.id}</b> {x.title}<small>{x.status}</small>
      </button>)}
      {!results.length&&<p>No matching problems. Try clearing a filter.</p>}
    </dialog>
  </>
}
