import {useState} from 'react'
import {divider,type Entry} from './Experiments'

export type Jump=(file:string,offset:number,length:number)=>void

// Resolve against the saved run first. Never follow arbitrary paths from Python.
export function Trace({entry,output,jump}:{entry:Entry;output:string;jump:Jump}){
  const cells=entry.source.split(divider)
  return <pre>{output.split(/(?=^[ \t]*File ".*?", line \d+)/m).map((part,index)=>{
    const hit=part.match(/^(\s*File "([^"\n]+)", line (\d+))/)
    if(!hit||entry.status==='ok')return part
    const [,label,path,n]=hit
    const cell=path.match(/^<cell (\d+)>$/)
    const name=cell?'main.py':path.split('/').at(-1)!
    let code=name==='main.py'?entry.source:entry.project?.files[name]
    let offset=0
    if(name==='main.py'){
      const i=cell?Number(cell[1])-1:entry.cell
      if(i!==undefined){
        if(cells[i]===undefined)return part
        code=cells[i]
        offset=cells.slice(0,i).reduce((sum,c)=>sum+c.length+divider.length,0)
      }else if(entry.snippet){
        offset=entry.selection??entry.source.indexOf(entry.snippet)
        if(offset<0||!entry.source.startsWith(entry.snippet,offset))return part
        code=entry.snippet
      }
    }
    if(typeof code!=='string')return part
    const lines=code.split('\n'),row=Number(n)-1
    if(lines[row]===undefined)return part
    offset+=lines.slice(0,row).reduce((s,line)=>s+line.length+1,0)
    return <span key={index}><button className="trace-link" onClick={()=>jump(name,offset,lines[row].length)}>{label}</button>{part.slice(label.length)}</span>
  })}</pre>
}

type Sources=Record<string,string>
export function ProjectSearch({sources,jump,apply,close}:{sources:Sources;jump:Jump;apply:(sources:Sources)=>void;close:()=>void}){
  const [query,find]=useState(''),[replacement,replace]=useState('')
  const [message,report]=useState('')
  const hits:{file:string;offset:number;line:number}[]=[]
  if(query)for(const [file,code] of Object.entries(sources)){
    let line=1,from=0
    for(let offset=code.indexOf(query);offset!==-1;offset=code.indexOf(query,from)){
      line+=code.slice(from,offset).split('\n').length-1
      hits.push({file,offset,line})
      from=offset+query.length
    }
  }
  const [page,setPage]=useState(0)
  const start=Math.min(page,Math.max(0,Math.floor((hits.length-1)/20)*20))
  function change(){
    if(!hits.length||replacement===query)return
    const next:Sources={}
    let modules=0
    for(const [name,code] of Object.entries(sources)){
      const count=hits.filter(h=>h.file===name).length
      const size=code.length+count*(replacement.length-query.length)
      if((name==='main.py'?size:(modules+=size))>100000){
        report('Replacement exceeds the Python workspace size limit.')
        return
      }
      next[name]=code.split(query).join(replacement)
      if(name==='main.py'&&code.split(divider).length!==next[name].split(divider).length){
        report('This would add or remove a notebook separator. Edit the affected cells individually.')
        return
      }
    }
    const files=new Set(hits.map(h=>h.file))
    if(confirm('Replace '+hits.length+' matches in '+[...files].join(', ')+'? This updates your saved drafts.')){
      apply(next)
      report('Replaced '+hits.length+' matches.')
    }
  }
  return <div className="project-search" onKeyDown={e=>{if(e.key==='Escape')close()}}>
    <label>Find in project<input autoFocus value={query} onChange={e=>{find(e.target.value);setPage(0);report('')}}/></label>
    <label>Replace with<input value={replacement} onChange={e=>{replace(e.target.value);report('')}}/></label>
    <div className="tools">
      <button disabled={!hits.length||query===replacement} onClick={change}>Replace all</button>
      <button onClick={close}>Close search</button>
      <span role="status">{message||hits.length+' matches · case sensitive'}</span>
    </div>
    <div className="tools">
      {start>0&&<button onClick={()=>setPage(start-20)}>Earlier matches</button>}
      {hits.slice(start,start+20).map(({file,line,offset})=>
        <button key={file+offset} onClick={()=>jump(file,offset,query.length)}>{file} · line {line}</button>)}
      {start+20<hits.length&&<button onClick={()=>setPage(start+20)}>More matches</button>}
    </div>
  </div>
}
