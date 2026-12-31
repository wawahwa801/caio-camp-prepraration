import {useMemo,useRef,useState,type ComponentPropsWithRef} from 'react'
import {suggestions} from './codeHelp'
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

export function PythonExample({code}:{code:string}){
  const tokens=useMemo(()=>decorate(code,parser.parse(code),-1).parts,[code])
  return <code className="python-example">{tokens}</code>
}

export function PythonEditor({value,assist=false,...props}:ComponentPropsWithRef<'textarea'>&{value:string;assist?:boolean}){
  const [caret,move]=useState(-1)
  const [list,setList]=useState(-1)
  const menu=useRef<HTMLSpanElement>(null)
  const info=assist&&(list>=0||caret>=0)?suggestions(value,list>=0?list:caret):null
  function insertName(name:string){
    const area=mirror.current?.parentElement?.querySelector('textarea')
    if(!area||area.disabled||!info)return
    if(area.value.slice(list-info.prefix.length,list)!==info.prefix){setList(-1);return}
    area.focus()
    area.setSelectionRange(list-info.prefix.length,list)
    document.execCommand('insertText',false,name)
    setList(-1)
  }
  const gutter=useRef<HTMLSpanElement>(null)
  const mirror=useRef<HTMLSpanElement>(null)
  const releaseTab=useRef(false)
  const tree=useMemo(()=>parser.parse(value),[value])
  const {parts,line}=useMemo(()=>decorate(value,tree,caret),[value,tree,caret])
  const numbers=useMemo(()=>Array.from({length:value.split('\n').length},(_,i)=>i+1).join('\n'),[value])
  return <span className="python-editor">
    <span className="python-surface">
      <span className="python-lines" ref={gutter} aria-hidden="true">{numbers}</span>
      <span className="python-mirror" aria-hidden="true" ref={mirror}>{parts}{'\n'}</span>
      <textarea onInput={e=>{setList(-1);move(e.currentTarget.selectionEnd)}} onPointerDown={()=>setList(-1)} onSelect={e=>move(e.currentTarget.selectionEnd)} onBlur={()=>{move(-1);releaseTab.current=false}}
        aria-description="Tab indents. Shift Tab or Alt Tab outdents. Escape then Tab moves focus."
        onKeyDown={e=>{
          if(e.currentTarget.readOnly||e.nativeEvent.isComposing)return
          if(assist&&e.ctrlKey&&e.code==='Space'){
            e.preventDefault()
            setList(e.currentTarget.selectionStart)
            requestAnimationFrame(()=>menu.current?.querySelector('button')?.focus())
            return
          }
          if(e.key==='Escape'){releaseTab.current=true;setList(-1);return}
          setList(-1)
          if(['Shift','Alt','Control','Meta'].includes(e.key))return
          const navigate=releaseTab.current
          releaseTab.current=false
          if(e.key==='Tab'){
            if(navigate||e.ctrlKey||e.metaKey)return
            e.preventDefault()
            indentPython(e.currentTarget,e.shiftKey||e.altKey)
            return
          }
          const token=tree.resolveInner(e.currentTarget.selectionStart,-1)
          if(e.key!=='Enter'&&(/String|Comment/.test(token.name)&&token.to>e.currentTarget.selectionStart))return
          pythonKeys(e)
          if(e.defaultPrevented)move(e.currentTarget.selectionEnd)
        }} {...props} value={value} wrap="off" autoCapitalize="off" autoCorrect="off"
        aria-invalid={!!line} onScroll={event=>{
          const layer=mirror.current!
          gutter.current!.scrollTop=layer.scrollTop=event.currentTarget.scrollTop
          layer.scrollLeft=event.currentTarget.scrollLeft
        }}/>
    </span>
    {assist&&info?.signature&&<span className="signature" role="status">{info.signature}</span>}
    {assist&&list>=0&&info&&<span ref={menu} className="suggestions" role="group" aria-label="Python completions" onKeyDown={e=>{
      if(e.key==='Escape'){e.preventDefault();e.stopPropagation();setList(-1);mirror.current?.parentElement?.querySelector('textarea')?.focus()}
    }}>
      {info.names.map(name=><button type="button" key={name} onClick={()=>insertName(name)}>{name}</button>)}
      <button type="button" onClick={()=>{setList(-1);mirror.current?.parentElement?.querySelector('textarea')?.focus()}}>{info.names.length?'Dismiss':'No matches · return to editor'}</button>
    </span>}
    {line>0&&<span className="python-warning">Check Python syntax near line {line}</span>}
  </span>
}

function indentPython(area:HTMLTextAreaElement,outdent:boolean){
  const {value,selectionStart:start,selectionEnd:end,selectionDirection:direction}=area
  if(start===end&&!outdent){
    document.execCommand('insertText',false,'    ')
    return
  }
  const from=value.slice(0,start).lastIndexOf('\n')+1
  // A selection ending at column zero excludes that last line.
  const to=end>start&&value[end-1]==='\n'?end-1:end
  const newline=value.indexOf('\n',to)
  const until=newline<0?value.length:newline
  const original=value.slice(from,until)
  let offset=from, nextStart=start, nextEnd=end
  const replacement=original.split('\n').map(line=>{
    const prefix=outdent?line.match(/^(?:\t| {1,4})/)?.[0]??'':'    '
    const delta=outdent?-prefix.length:prefix.length
    if(offset===from)nextStart=Math.max(from,start+delta)
    nextEnd+=Math.max(delta,offset-end)
    offset+=line.length+1
    return outdent?line.slice(prefix.length):prefix+line
  }).join('\n')
  if(original===replacement)return
  area.setSelectionRange(from,until)
  const changed=replacement?document.execCommand('insertText',false,replacement):document.execCommand('delete')
  if(changed)area.setSelectionRange(nextStart,nextEnd,direction)
  else area.setSelectionRange(start,end,direction)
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
