import {TestReport,type Diagnostic} from './TestReport'
import {CsvPreview} from './CsvPreview'
import {useState} from 'react'
import type {EditorEvent,Run} from './contracts'

export const divider='\n# %%\n'
export type Project={files:Record<string,string>;mode:string;notebook:boolean}
export const fresh:Project={files:{},mode:'quick',notebook:false}
type Output={output?:string;plot?:string}
export type Result=Output & {
  diagnostic?:Diagnostic
  status:'ok'|'failed'|'runner-error'|'interrupted'|'draft'
  checkpoint?:string;grid?:number[][];holdout?:number;message?:string;check?:string;csv?:string;matchesSample?:boolean;cells?:Output[]
  metric?:Run['metric'];parameters?:Run['parameters'];seed?:number;split?:string
}
export type Entry=Result & {
  task?:string;source:string;dataset:string;action:string;event?:EditorEvent;project?:Project
  cell?:number;selection?:number;snippet?:string;observation?:string
}

export function snapshot(source:string,project:Project){
  const files=Object.entries(project.files).sort(([a],[b])=>a.localeCompare(b))
  return files.length?JSON.stringify([source,files]):source
}

export function submittedSource(source:string,saved?:string){
  const project:Project=saved?JSON.parse(saved):fresh
  return [source,...Object.entries(project.files).map(([name,code])=>'# File '+name+'\n'+code)].join('\n\n')
}

function fields(entry:Entry){
  const run=entry.event?.type==='result'?entry.event.run:undefined
  const metric=run?.metric
  return new Map<string,string|number>([
    ['Dataset',entry.dataset],['Split',run?.split??'—'],['Seed',run?.seed??'—'],
    ['Metric',metric?metric.name+' ('+metric.direction+')':'—'],['Value',metric?.value??'—'],
    ['Baseline',metric?.baseline??'—'],['Code',run?.codeVersion.slice(0,10)??'—'],
    ...Object.entries(run?.parameters??{}).map(([k,v]):[string,string|number]=>['Parameter · '+k,v]),
    ['Observation',entry.observation??'']
  ])
}

function Compare({entries}:{entries:Entry[]}){
  const options=entries.map((entry,i)=>({entry,n:entries.length-i})).filter(({entry})=>entry.event?.type==='result')
  const [left,setLeft]=useState<number>()
  const [right,setRight]=useState<number>()
  if(options.length<2) return null
  const a=left??options[1].n,b=right??options[0].n
  const values=(n:number)=>fields(entries[entries.length-n])
  const first=values(a),second=values(b)
  const rows=[...new Set([...first.keys(),...second.keys()])]
  const mixed=['Dataset','Split','Metric'].some(k=>first.get(k)!==second.get(k))
  function picker(label:string,value:number,set:(v:number)=>void){
    return <label>{label} <select aria-label={label} value={value} onChange={e=>set(Number(e.target.value))}>
      {options.map(({n,entry})=><option key={n} value={n}>#{n} · {entry.metric?.name} {entry.metric?.value}</option>)}
    </select></label>
  }
  return <details><summary>Compare experiments</summary>
    <div className="controls">{picker('Run A',a,setLeft)}{picker('Run B',b,setRight)}</div>
    {mixed&&<div role="note">The datasets, splits or metrics differ. Scores are not directly comparable.</div>}
    <table><thead><tr><th>Field</th><th>#{a}</th><th>#{b}</th></tr></thead>
      <tbody>{rows.map(k=><tr key={k} className={first.get(k)!==second.get(k)?'changed':''}>
        <th>{k}</th><td>{first.get(k)??'—'}</td><td>{second.get(k)??'—'}</td>
      </tr>)}</tbody>
    </table>
  </details>
}

export function Experiments({entries,save,restore,busy}:{
  entries:Entry[];save:(next:Entry[])=>void;restore:(entry:Entry)=>void;busy:boolean
}){
  if(!entries.length) return null
  return <>
    <Compare entries={entries}/>
    <details><summary>Run history ({entries.length})</summary>
      {entries.map((e,i)=><details key={entries.length-i}><summary>#{entries.length-i} · {e.task} {e.dataset} · {e.action} · {e.status}
        {e.metric&&' · '+e.metric.name+' '+e.metric.value}</summary>
        {e.event?.type==='result'&&<>
          <label>Observation <input disabled={busy} value={e.observation??''} onChange={event=>{
            const copy=entries.slice()
            copy[i]={...e,observation:event.target.value}
            save(copy)
          }}/></label>
          <pre>{JSON.stringify(e.event.run,null,2)}</pre>
        </>}
        {e.action==='test'&&<TestReport entry={e} history/>}
        <pre>{e.snippet??e.source}{'\n'}{e.output||e.message}</pre>
        {e.holdout!==undefined&&<b>{e.dataset==='UCI Adult v1'?'UCI Adult':'Synthetic'} holdout macro F1 · {e.holdout.toFixed(4)}</b>}
        {e.csv&&<><CsvPreview csv={e.csv} matchesSample={e.matchesSample}/><a download="submission.csv" href={'data:text/csv;charset=utf-8,'+encodeURIComponent(e.csv)}>Download saved CSV</a></>}
        {e.plot&&<img alt="Saved figure" src={'data:image/png;base64,'+e.plot}/>}
        {(e.action!=='cell'||e.project)&&<button disabled={busy} onClick={()=>restore(e)}>Restore draft</button>}
      </details>)}
    </details>
  </>
}
