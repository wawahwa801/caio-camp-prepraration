import {useMemo,useRef,type ComponentPropsWithRef} from 'react'
import {parser} from '@lezer/python'
import {classHighlighter,highlightTree} from '@lezer/highlight'
import './python.css'

function decorate(source:string){
  const tree=parser.parse(source)
  const errors=new Set<number>()
  tree.iterate({enter(node){
    if(!node.type.isError) return
    // Missing tokens often have zero width. Underline the preceding character.
    let index=node.from
    if(node.to===index) while(index>0&&/\s/.test(source[index-1])) index--
    if(node.to===node.from) index=Math.max(0,index-1)
    errors.add(index)
  }})
  const ranges=[...errors].sort((a,b)=>a-b)
  const parts:React.ReactElement[]=[]
  let cursor=0, error=0
  function emit(end:number,style=''){
    while(cursor<end){
      const start=cursor
      const bad=ranges[error]===start
      if(bad) error++
      cursor=bad?start+1:Math.min(end,ranges[error]??end)
      parts.push(<span key={start} className={bad?style+' syntax-error':style}>{source.slice(start,cursor)}</span>)
    }
  }
  highlightTree(tree,classHighlighter,(from,to,style)=>{emit(from);emit(to,style)})
  emit(source.length)
  return {parts,line:ranges.length?source.slice(0,ranges[0]).split('\n').length:0}
}

export function PythonEditor({value,...props}:ComponentPropsWithRef<'textarea'>&{value:string}){
  const mirror=useRef<HTMLSpanElement>(null)
  const {parts,line}=useMemo(()=>decorate(value),[value])
  return <span className="python-editor">
    <span className="python-surface">
      <span className="python-mirror" aria-hidden="true" ref={mirror}>{parts}{'\n'}</span>
      <textarea {...props} value={value} wrap="off" autoCapitalize="off" autoCorrect="off"
        aria-invalid={!!line} onScroll={event=>{
          const layer=mirror.current!
          layer.scrollTop=event.currentTarget.scrollTop
          layer.scrollLeft=event.currentTarget.scrollLeft
        }}/>
    </span>
    {line>0&&<span className="python-warning">Check Python syntax near line {line}</span>}
  </span>
}
