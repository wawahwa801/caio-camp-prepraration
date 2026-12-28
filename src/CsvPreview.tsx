import {useMemo,useState} from 'react'

// Keep identifiers, leading zeros and embedded line breaks exactly as submitted.
export function parseCsv(text:string){
  const rows:string[][]=[]
  let row:string[]=[],field='',quoted=false
  text=text.replace(/^\uFEFF/,'')
  for(let i=0;i<text.length;i++){
    const c=text[i]
    if(c==='"'&&quoted&&text[i+1]==='"'){field+='"';i++}
    else if(c==='"'&&(quoted||!field))quoted=!quoted
    else if(!quoted&&c===','){row.push(field);field=''}
    else if(!quoted&&(c==='\r'||c==='\n')){
      rows.push([...row,field]);row=[];field=''
      if(c==='\r'&&text[i+1]==='\n')i++
    }else field+=c
  }
  if(row.length||field||text.endsWith(','))rows.push([...row,field])
  return rows
}
export function CsvTable({csv}:{csv:string}){
  const [header=[],...rows]=useMemo(()=>parseCsv(csv),[csv])
  const [query,search]=useState('')
  const [start,page]=useState(0)
  const matches=rows.map((cells,i)=>({cells,i})).filter(r=>r.cells.some(v=>v.toLowerCase().includes(query.toLowerCase())))
  return <>
    <label>Find an ID or value <input type="search" value={query} onChange={e=>{search(e.target.value);page(0)}}/></label>
    <p aria-live="polite">{matches.length?start+1:0}–{Math.min(start+25,matches.length)} of {matches.length} matching rows · {rows.length} total</p>
    <div className="csv-table" tabIndex={0} role="region" aria-label="Submission data">
      <table><caption>submission.csv · original row order</caption>
        <thead><tr><th scope="col">Row</th>{header.map((h,i)=><th scope="col" key={i}>{h}</th>)}</tr></thead>
        <tbody>{matches.slice(start,start+25).map(({cells,i})=><tr key={i}><th scope="row">{i+1}</th>{cells.map((v,j)=><td key={j}>{v}</td>)}</tr>)}</tbody>
      </table>
    </div>
    <button disabled={!start} onClick={()=>page(start-25)}>Previous rows</button>
    <button disabled={start+25>=matches.length} onClick={()=>page(start+25)}>Next rows</button>
  </>
}
export function CsvPreview({csv,matchesSample}:{csv:string;matchesSample?:boolean}){
  const [open,toggle]=useState(false)
  return <details onToggle={e=>toggle(e.currentTarget.open)}><summary>View submission.csv</summary>
    {matchesSample&&<p role="status">This file matches the sample exactly. Check that your model produced these predictions before submitting.</p>}
    {open&&<CsvTable key={csv} csv={csv}/>}
  </details>
}
