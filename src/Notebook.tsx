import {FormulaSheet} from './FormulaSheet'
import inventory from './curriculum/inventory.json'
import {Drawing} from './Drawing'
import {lazy,Suspense,useRef,useState} from 'react'
import type {Highlight} from './study'
import {pages,linked,titleOf,imageRecord,download,formulas,type Topic,type Page} from './notebookData'

const concepts=new Map<string,string>()
for(const chapter of Object.values(inventory)){
  for(const block of chapter.blocks){
    for(const problem of block.problems) concepts.set(problem,block.title)
  }
}
const Preview=lazy(()=>import('./NotePreview'))

export function Notebook({id,items,values,quotes,edit,open,initialNote}:{
  initialNote?:string
  id:string
  items:Topic[]
  values:Map<string,string>
  quotes:Highlight[]
  edit:(key:string,value:string)=>void
  open:(url:string)=>void
}){
  const [selected,select]=useState(initialNote??'')
  const [term,search]=useState('')
  const [folder,filter]=useState('')
  const [preview,toggle]=useState(false)
  const [error,warn]=useState('')
  const [loading,wait]=useState(false)
  const editor=useRef<HTMLTextAreaElement>(null)
  const notes=pages(items,values)
  const note=notes.find(n=>n.key===selected)??notes.find(n=>n.topic?.id===id)!
  const folders=[...new Set(notes.map(n=>n.folder).filter(Boolean))].sort()
  const formula=note.topic&&formulas[note.topic.id]
  const results=notes.filter(n=>{
    if(folder&&folder!==n.folder) return false
    const content=[titleOf(n),n.topic&&concepts.get(n.topic.id),n.folder,n.text,...linked(n,quotes).map(q=>q.quote+' '+q.annotation)]
    return content.join(' ').toLowerCase().includes(term.trim().toLowerCase())
  })
  function update(changes:Partial<Page>){
    const {title,folder,text}={...note,...changes}
    if(note.privateKey) edit(note.privateKey,text)
    else if(note.topic&&changes.text!==undefined) edit('v1/'+note.topic.id+'/Notes',text)
    else edit(note.key,JSON.stringify({title,folder,text:note.topic?'':text}))
  }
  function focus(key:string){
    select(key)
    warn('')
    toggle(false)
    requestAnimationFrame(()=>editor.current?.focus())
  }
  function append(value:string){
    update({text:note.text+(note.text?'\n\n':'')+value})
  }
  async function attach(file:File){
    wait(true)
    warn('')
    try {
      const {key,data,markdown}=await imageRecord(file)
      if(!values.has(key)){
        const used=Array.from(values.values()).reduce((total,value)=>total+value.length,0)
        if(used+data.length>24000000) throw Error('This image would exceed the local backup allowance.')
        edit(key,data)
      }
      append(markdown)
    } catch(error){warn(error instanceof Error?error.message:'Image could not be read.')}
    finally {wait(false)}
  }
  return <section className="notebook">
    <div className="note-directory">
      <FormulaSheet/>
    <div className="controls">
      <input type="search" aria-label="Search notebook" placeholder="Search concepts, notes and quotes" value={term} onChange={e=>search(e.target.value)}/>
      <select aria-label="Filter folders" value={folder} onChange={e=>filter(e.target.value)}>
        <option value="">All folders</option>
        {folders.map(f=><option key={f}>{f}</option>)}
      </select>
    </div>
    {!results.length&&<p>No matching notes.</p>}
    {results.map(n=>n.privateKey?<details key={n.key}><summary>{n.title}</summary>
      <blockquote>{n.text}</blockquote>
      <button disabled={loading} onClick={()=>focus(n.key)}>Edit entry</button>
    </details>:<button key={n.key} disabled={loading} className="result" aria-current={n.key===note.key?'true':undefined}
      onClick={()=>{
        focus(n.topic?'':n.key)
        if(n.topic&&n.topic.id!==id) open(n.topic.url)
      }}>
      {titleOf(n)}<small>{n.folder} · {n.topic&&concepts.get(n.topic.id)+' · '}{linked(n,quotes).length} highlights</small>
    </button>)}
    </div>
    <div className="note-heading">
      <h3>{note.topic?.id??note.folder} · Notebook</h3>
      <div className="controls">
        <button disabled={loading} onClick={()=>{
          const key='v1/notebook/'+crypto.randomUUID()
          edit(key,JSON.stringify({title:'',folder:folder||'General',text:''}))
          focus(key)
        }}>New note</button>
        <button onClick={()=>download(notes,quotes,values)}>Export notebook</button>
      </div>
    </div>
    <fieldset disabled={loading}>
      {formula&&note.text!==formula&&<details open={!!initialNote&&note.key===initialNote}>
        <summary>Original formula</summary><Suspense><Preview text={formula} values={values}/></Suspense>
      </details>}
      {note.privateKey?<h2>{note.title}</h2>:<div className="note-fields">
        <label>Heading<input placeholder="Untitled" value={note.title} onChange={e=>update({title:e.target.value})}/></label>
        <label>Folder<input list="note-folders" value={note.folder} onChange={e=>update({folder:e.target.value})}/></label>
        <datalist id="note-folders">{folders.map(f=><option key={f} value={f}/>)}</datalist>
      </div>}
      <label>{note.topic?'Lesson notes':'Note text'}
        <textarea aria-label={note.topic?'Lesson notes':'Note text'} ref={editor} placeholder="Markdown and $LaTeX$" value={note.text} onChange={e=>update({text:e.target.value})}/>
      </label>
      <div className="controls">
        <button aria-pressed={preview} onClick={()=>toggle(!preview)}>{preview?'Hide preview':'Preview'}</button>
        {formula&&<button disabled={note.text.includes(formula)} onClick={()=>append(formula)}>Insert formula</button>}
        <label className="attach">{loading?'Reading image…':'Add image'}
          <input type="file" accept="image/png,image/jpeg,image/webp" onChange={event=>{
            const file=event.target.files?.[0]
            event.target.value=''
            if(file) void attach(file)
          }}/>
        </label>
        <button onClick={()=>download([note],quotes,values)}>Export note</button>
      </div>
      <Drawing key={note.key} attach={attach}/>
    </fieldset>
    {error&&<p role="alert">{error}</p>}
    {preview&&<Suspense fallback="Opening preview…"><Preview text={note.text} values={values}/></Suspense>}
    {linked(note,quotes).filter(q=>q.problemId!==id||!note.topic).map(q=>{
      const source=items.find(item=>item.id===q.problemId)
      return <div key={q.id}><blockquote>{q.quote}</blockquote>{q.annotation}
        {source&&<button onClick={()=>{focus('');open(source.url)}}>Source notes · {source.id}</button>}
      </div>
    })}
  </section>
}
