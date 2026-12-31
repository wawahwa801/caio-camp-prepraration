import {memo,useState} from 'react'
import {cards} from './referenceCards'
import {syntax} from './pythonReference'
import {earlierFormulas,formulas} from './notebookData'
import {LessonText} from './LessonText'
import {PythonExample} from './PythonEditor'
import {Passage,locate} from './StudyTools'
import type {Highlight} from './study'
import './reference.css'

export const referenceId=(id:string)=>id.slice(0,3)+'-reference-'+id

function Example({code,description}:{code:string;description:string}){
  const [message,report]=useState('')
  async function copy(){
    try{
      await navigator.clipboard.writeText(code)
      report('Copied')
    }catch{report('Select the code and copy it with your keyboard.')}
  }
  return <li>
    <div className="pattern">
      <pre><PythonExample code={code}/></pre>
      <button type="button" aria-label={'Copy '+code.split('\n')[0]} onClick={copy}>Copy</button>
    </div>
    {message&&<small role="status">{message}</small>}
    <p>{description}</p>
  </li>
}

const Examples=memo(function Examples({id}:{id:string}){
  return <div className="syntax-guide">
    <h4>Python syntax</h4>
    <p>Use these as patterns. Match the names, shapes and settings to your own code.</p>
    <ul>{syntax[id].map(([code,description])=><Example key={code} code={code} description={description}/>)}</ul>
  </div>
})

export function QuestionReference({id,quotes,expanded=false,editor=false}:{id:string;quotes?:Highlight[];expanded?:boolean;editor?:boolean}){
  const [open,setOpen]=useState(expanded)
  const {math,reading}=cards[id]
  // Old highlights still use the exact source and offsets they were saved with.
  const earlier=quotes?.filter(q=>q.block==='formula'&&locate(formulas[id],q)<0)
  return <details className="question-reference" id={editor?undefined:referenceId(id)} tabIndex={-1}
    open={open} onToggle={e=>setOpen(e.currentTarget.open)}>
    <summary><span>Formula and notation</span>{syntax[id]&&<small>Python syntax</small>}</summary>
    <div className="reference-body">
      <div className="reference-expression" tabIndex={0} aria-label="Reference expression"><LessonText text={'$'+math+'$'}/></div>
      {quotes?<Passage block="reference-reading" text={reading} quotes={quotes}/>:<p>{reading}</p>}
      {open&&syntax[id]&&<Examples id={id}/>}
      {quotes&&<details className="reference-source">
        <summary>Select formula source for Notes</summary>
        <Passage block="formula" text={formulas[id]} quotes={quotes}/>
        {!!earlier?.length&&<>
          <small>Earlier edition · saved highlights</small>
          <Passage block="formula" text={earlierFormulas[id]} quotes={earlier}/>
        </>}
      </details>}
    </div>
  </details>
}
