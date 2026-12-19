import {useMemo,useRef,useState,type ComponentPropsWithRef} from 'react'
import {parser} from '@lezer/python'
import {classHighlighter,highlightTree} from '@lezer/highlight'
import './python.css'

const pairs:Record<string,string>={'(':')','[':']','{':'}'}
function decorate(source:string,tree:ReturnType<typeof parser.parse>,caret:number){
  const matched=new Set<number>()
  if(caret>=0)for(const side of [-1,1] as const){
    const node=tree.resolveInner(caret,side)
    if(!'()[]{}'.includes(node.name))continue
    const first=node.parent?.firstChild,last=node.parent?.lastChild
    if(first&&last&&pairs[first.name]===last.name){
      matched.add(first.from)
      matched.add(last.from)
      break
    }
  }
  const errors=new Set<number>()
  tree.iterate({enter(node){
    if(!node.type.isError) return
    // Missing tokens often have zero width. Underline the preceding character.
    let index=node.from
    if(node.to===index) while(index>0&&/\s/.test(source[index-1])) index--
    if(node.to===node.from) index=Math.max(0,index-1)
    errors.add(index)
  }})
  const ranges=[...new Set([...errors,...matched])].sort((a,b)=>a-b)
  const parts:React.ReactElement[]=[]
  let cursor=0, error=0
  function emit(end:number,style=''){
    while(cursor<end){
      const start=cursor
      const bad=ranges[error]===start
      if(bad) error++
      cursor=bad?start+1:Math.min(end,ranges[error]??end)
      parts.push(<span key={start} className={errors.has(start)?style+' syntax-error':matched.has(start)?style+' bracket-match':style}>{source.slice(start,cursor)}</span>)
    }
  }
  highlightTree(tree,classHighlighter,(from,to,style)=>{emit(from);emit(to,style)})
  emit(source.length)
  return {parts,line:errors.size?source.slice(0,errors.values().next().value!).split('\n').length:0}
}

export function PythonEditor({value,...props}:ComponentPropsWithRef<'textarea'>&{value:string}){
  const gutter=useRef<HTMLSpanElement>(null)
  const mirror=useRef<HTMLSpanElement>(null)
  const [caret,move]=useState(-1)
  const tree=useMemo(()=>parser.parse(value),[value])
  const {parts,line}=useMemo(()=>decorate(value,tree,caret),[value,tree,caret])
  const numbers=useMemo(()=>Array.from({length:value.split('\n').length},(_,i)=>i+1).join('\n'),[value])
  return <span className="python-editor">
    <span className="python-surface">
      <span className="python-lines" ref={gutter} aria-hidden="true">{numbers}</span>
      <span className="python-mirror" aria-hidden="true" ref={mirror}>{parts}{'\n'}</span>
      <textarea onSelect={e=>move(e.currentTarget.selectionEnd)} onBlur={()=>move(-1)}
        onKeyDown={e=>{
          const token=tree.resolveInner(e.currentTarget.selectionStart,-1)
          if(e.key!=='Enter'&&(/String|Comment/.test(token.name)&&token.to>e.currentTarget.selectionStart))return
          pythonKeys(e)
        }} {...props} value={value} wrap="off" autoCapitalize="off" autoCorrect="off"
        aria-invalid={!!line} onScroll={event=>{
          const layer=mirror.current!
          gutter.current!.scrollTop=layer.scrollTop=event.currentTarget.scrollTop
          layer.scrollLeft=event.currentTarget.scrollLeft
        }}/>
    </span>
    {line>0&&<span className="python-warning">Check Python syntax near line {line}</span>}
  </span>
}

// Use the browser's editing transaction so undo, React onChange and autosave agree.
function pythonKeys(event:React.KeyboardEvent<HTMLTextAreaElement>){
  if(event.nativeEvent.isComposing||event.ctrlKey||event.metaKey||event.altKey)return
  const area=event.currentTarget
  const {selectionStart:a,selectionEnd:b,value}=area
  const left=value.slice(0,a),right=value.slice(b)
  function insert(text:string,caret=a+text.length){
    event.preventDefault()
    if(document.execCommand('insertText',false,text)) area.setSelectionRange(caret,caret)
  }
  const key=event.key
  if(key==='Enter'){
    const line=left.slice(left.lastIndexOf('\n')+1)
    const base=line.match(/^[ \t]*/)![0]
    const pair=pairs[left.at(-1)??'']===right[0]&&!!right[0]
    const indent=base+(/(?:[:([{])\s*(?:#.*)?$/.test(line)?'    ':'')
    insert('\n'+indent+(pair?'\n'+base:''),a+1+indent.length)
  }else if(Object.hasOwn(pairs,key)){
    insert(key+value.slice(a,b)+pairs[key],b+1)
  }else if(a===b&&')]}'.includes(key)&&right[0]===key){
    event.preventDefault()
    area.setSelectionRange(a+1,a+1)
  }else if(key==='Backspace'&&a===b&&a>0&&right[0]&&pairs[left[a-1]]===right[0]){
    event.preventDefault()
    area.setSelectionRange(a-1,b+1)
    document.execCommand('delete')
  }
}
