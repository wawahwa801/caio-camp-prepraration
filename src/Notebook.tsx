import {concepts as topics,outline,conceptFor,conceptOf} from './concepts'
import {Quotes} from './StudyTools'
import {FormulaSheet} from './FormulaSheet'
import {QuestionReference} from './QuestionReference'
import inventory from './curriculum/inventory.json'
import {Drawing} from './Drawing'
import {lazy,Suspense,useEffect,useRef,useState} from 'react'
import type {Highlight} from './study'
import {inRetest,pages,linked,titleOf,imageRecord,download,formulas,type Topic,type Page} from './notebookData'

const concepts=new Map<string,string>()
for(const chapter of Object.values(inventory)){
  for(const block of chapter.blocks){
    for(const problem of block.problems) concepts.set(problem,block.title)
  }
}
const Preview=lazy(()=>import('./NotePreview'))

export function Notebook({id,items,values,quotes,edit,open,initialNote,save,back}:{
  save:(entry:import('./study').Entry)=>void
  back:(id:string,block?:string)=>void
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
  const heading=useRef<HTMLDivElement>(null)
  useEffect(()=>{
    if(!initialNote)return
    const frame=requestAnimationFrame(()=>{
      heading.current?.focus({preventScroll:true})
      heading.current?.scrollIntoView({block:'start'})
    })
    return ()=>cancelAnimationFrame(frame)
  },[initialNote])
  const notes=pages(items,values)
  const note=notes.find(n=>n.key===selected)??notes.find(n=>n.topic?.id===id)!
  const pinned=quotes.filter(q=>q.problemId===id).at(-1)
  const prefix='v1/notebook/concept-'
  const [choice,pick]=useState(initialNote?.startsWith(prefix)?initialNote.slice(prefix.length):'')
  const active=topics.find(t=>t.id===choice)??(pinned?conceptOf(pinned):conceptOf({problemId:id}))
  const group=outline.find(g=>g.title===active.group)!
  const clips=quotes.filter(q=>conceptOf(q).id===active.id)
  const conceptKey=prefix+active.id
  const personal=notes.find(n=>n.key===conceptKey)?.text??''
  const query=term.toLowerCase().trim()
  const matches=topics.filter(t=>[t.title,t.group,...t.points,notes.find(n=>n.key===prefix+t.id)?.text,
    ...quotes.filter(q=>conceptOf(q).id===t.id).map(q=>q.quote+' '+q.annotation)].join(' ').toLowerCase().includes(query))
  const folders=[...new Set(notes.map(n=>n.folder).filter(Boolean))].sort()
  const retest=note.topic&&inRetest(values,note.topic.id)
  const formula=note.topic&&!retest&&formulas[note.topic.id]
  const results=notes.filter(n=>{
    if(folder&&folder!==n.folder) return false
    if(!folder&&!query&&n.topic&&n.topic.id!==id&&!values.has('v1/'+n.topic.id+'/Notes')&&!values.has(n.key)&&!linked(n,quotes).length)return false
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
    if(key.startsWith(prefix))pick(key.slice(prefix.length))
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
    <FormulaSheet/>
    <div className="controls">
      <input type="search" aria-label="Search notebook" placeholder={folder?'Search this folder':'Search concepts, notes and quotes'} value={term} onChange={e=>search(e.target.value)}/>
      <select aria-label="Filter folders" value={folder} onChange={e=>filter(e.target.value)}>
        <option value="">All folders</option>
        {folders.map(f=><option key={f}>{f}</option>)}
      </select>
      {(term||folder)&&<button onClick={()=>{search('');filter('')}}>Clear filters</button>}
    </div>
    {(query||folder)&&<p role="status" className="note-count">{!folder&&matches.length+' matching concepts · '}{results.length} matching pages</p>}
    {!folder&&matches.length>0&&<div className="concept-layout">
      <div className="concept-index" role="group" aria-label="Concept outline">
        {outline.map(g=>{
          const found=matches.filter(t=>t.group===g.title)
          if(!found.length)return null
          return <div key={g.title}>
            <button className="concept-group" disabled={loading} aria-expanded={!!query||g===group}
              onClick={()=>pick(found[0].id)}>{g.title}</button>
            {(query||g===group)&&found.map(t=>{
              const count=quotes.filter(q=>conceptOf(q).id===t.id).length
              return <button disabled={loading} className="concept-topic" key={t.id} aria-current={active.id===t.id?'true':undefined}
                onClick={e=>{
                  pick(t.id)
                  const sheet=e.currentTarget.closest('.concept-layout')?.querySelector<HTMLElement>('.concept-sheet')
                  if(sheet&&sheet.getBoundingClientRect().top>window.innerHeight/2){
                    sheet.focus({preventScroll:true})
                    sheet.scrollIntoView({block:'start'})
                  }
                }}>{t.title}{count>0&&<small> · {count} saved</small>}</button>
            })}
          </div>
        })}
      </div>
      <section className="concept-sheet" tabIndex={-1} aria-label="Concept summary">
        <small>{active.group}</small>
        <p>{group.intro}</p>
        <h2>{active.title}</h2>
        <ul>{active.points.map(point=><li key={point}>{point}</li>)}</ul>
        <label>My notes on {active.title}
          <textarea aria-label="Concept notes" rows={3} placeholder="Add an example or a reminder in your own words…"
            value={personal} onChange={e=>edit(conceptKey,JSON.stringify({folder:active.group,title:active.title,text:e.target.value}))}/>
        </label>
        {clips.length>0&&<><h3>Saved highlights</h3><Quotes quotes={clips} save={save} move={pick} back={back}/></>}
        <details><summary>Related lessons and practice</summary>
          {items.filter(t=>conceptFor(t.id)===active.id).map(t=><button key={t.id} onClick={()=>back(t.id)}>{t.id} · {t.title}</button>)}
        </details>
      </section>
    </div>}
    <h2>Lesson pages & personal notes</h2>
    <div className="note-directory">
    {!results.length&&<p>No matching notes.</p>}
    {results.map(n=>n.privateKey?<details key={n.key}><summary>{n.title}</summary>
      <blockquote>{n.text}</blockquote>
      <button disabled={loading} onClick={()=>focus(n.key)}>Edit entry</button>
    </details>:<button key={n.key} disabled={loading} className="result" aria-current={n.key===note.key?'true':undefined}
      onClick={()=>{
        focus(n.topic?'':n.key)
        if(n.topic)pick(conceptFor(n.topic.id))
        if(n.topic&&n.topic.id!==id) open(n.topic.url)
      }}>
      {titleOf(n)}<small>{n.folder} · {n.topic&&concepts.get(n.topic.id)+' · '}{linked(n,quotes).length} highlights</small>
    </button>)}
    </div>
    <div className="note-heading" tabIndex={-1} ref={heading}>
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
      {retest&&<p>Independent retest in progress. The question reference will return with your original workspace.</p>}
      {note.topic&&!retest&&<QuestionReference key={note.key} id={note.topic.id} expanded={note.key===initialNote}/>}
      {note.key.startsWith(prefix)?<h2>{note.title}</h2>:note.privateKey?<h2>{note.title}</h2>:<div className="note-fields">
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
