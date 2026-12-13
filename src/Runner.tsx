import {useMemo,useState} from 'react'
import type {Run,EditorEvent} from './contracts'

type Result = {
  status:'ok'|'failed'|'runner-error'
  message?:string; output?:string; check?:string; csv?:string; plot?:string
  metric?:Run['metric']; parameters?:Run['parameters']
}
type Entry = Result & {source:string; dataset:string; action:string; event?:EditorEvent}

async function request(body:object):Promise<Result>{
  try {
    const {token}=await (await fetch('/api/session')).json()
    const response=await fetch('/api/python',{method:'POST',headers:{
      'Content-Type':'application/json','X-CAIO-Token':token
    },body:JSON.stringify(body)})
    if(!response.ok) throw Error('Request rejected. Reload and retry.')
    return await response.json()
  } catch(error){return {status:'runner-error',message:String(error)}}
}

const checks:Record<string,string>={
  'D05.2':'Test checks model for three finite scores per row.',
  'D05.3':'Test reloads a fresh model.pt into model and checks ten scores per image.',
  'D05.4':'Test checks model for ten finite scores per image.',
  'D05.5':'Test checks rates, patience and three rows in sweep.',
  'D06.2':'Test checks five macro F1 values in scores.',
  'D06.3':'Test checks train_score, test_score and fit_time in the last result.',
  'D06.4':'Test checks submission.csv against all 40 original IDs and binary targets.'
}
export function Runner({id,source,history,save,restore}:{
  id:string;source:string;history:string|undefined;save:(value:string)=>void;restore:(source:string)=>void
}){
  const [mode,setMode]=useState('quick')
  const [busy,setBusy]=useState(false)
  const [notice,setNotice]=useState('')
  const fashion=id==='D05.3'||id==='D05.5'
  const table=id.startsWith('D06')
  const entries=useMemo<Entry[]>(()=>history?JSON.parse(history):[],[history])
  const latest=entries[0]

  async function execute(action:string){
    if(action==='stop'){
      const result=await request({action})
      setNotice(result.message??'Kernel cleared. Files and saved drafts remain.')
      return
    }
    setBusy(true)
    setNotice('')
    const editor=document.querySelector<HTMLTextAreaElement>('textarea.code')!
    const code=action==='cell'?source.slice(editor.selectionStart,editor.selectionEnd):source
    const dataset=fashion?(mode==='fallback'?'Synthetic stripes v1':'FashionMNIST v1 '+mode)
      :table?'Mixed rows v1':'Seeded tensors v1'
    const result=code.trim()?await request({project:id,action,mode,source:code})
      :{status:'runner-error' as const,message:'Select Python lines in main.py first.'}
    const entry:Entry={...result,source:code,action,dataset}
    if(result.status==='runner-error'){
      entry.event={type:'runner-error',message:result.message!}
    }else if(result.status==='ok'&&result.metric){
      const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(code))
      entry.event={type:'result',run:{
        projectId:id,id:crypto.randomUUID(),seed:42,datasetVersion:dataset,
        codeVersion:Array.from(new Uint8Array(digest),v=>v.toString(16).padStart(2,'0')).join(''),
        split:fashion?'80/20':id==='D06.4'?'240 train / 40 predict':table?'5-fold stratified':id==='D05.2'?'160/40':'debug batch',
        metric:result.metric,parameters:result.parameters??{},artifacts:result.csv?['submission.csv']:result.check&&id==='D05.3'?['model.pt']:[]
      }}
    }
    save(JSON.stringify([entry,...entries]))
    setBusy(false)
  }
  return <section className="runner">
    <div className="controls">
      {fashion&&<select aria-label="Training data" disabled={busy} value={mode} onChange={e=>setMode(e.target.value)}>
        <option value="quick">Quick · 2,000 images</option>
        <option value="full">Full · 60,000 images</option>
        <option value="fallback">Fallback · synthetic stripes</option>
      </select>}
      <button disabled={busy} onClick={()=>execute('run')}>Run all</button>
      <button disabled={busy} onClick={()=>execute('cell')}>Run cell</button>
      <button disabled={busy} onClick={()=>execute('test')}>Test</button>
      <button onClick={()=>execute('stop')}>Stop</button>
      <button disabled={busy} onClick={()=>execute('stop')}>Restart kernel</button>
      <a download="main.py" href={'data:text/plain;charset=utf-8,'+encodeURIComponent(source)}>Download main.py</a>
    </div>
    <details><summary>Trusted local Python · CPU</summary>
      Select lines to run a cell. Cells share variables until you run all, test, switch running projects or restart.
      Only run code you trust. The Mac sandbox permits changes to project files. {checks[id]}
      {' '}Checks provide feedback only. To record a higher-is-better metric, call
      <code> report("accuracy", accuracy, baseline, lr=0.001)</code> with the starter seed and split.
    </details>
    <h3>Console</h3>
    <div aria-live="polite">{busy?'Running on CPU…':notice||(!latest?'Ready':latest.dataset+' · '+latest.action)}</div>
    {!busy&&latest&&<>
      <pre>{[latest.message,latest.output,latest.check&&'Passed · '+latest.check].filter(Boolean).join('\n')||'Finished'}</pre>
      {latest.plot&&<img alt="Last Python figure" src={'data:image/png;base64,'+latest.plot}/>}
      {latest.csv&&<a download="submission.csv" href={'data:text/csv;charset=utf-8,'+encodeURIComponent(latest.csv)}>Download submission.csv</a>}
    </>}
    {entries.length>0&&<details><summary>Run history ({entries.length})</summary>
      {entries.map((e,i)=><details key={entries.length-i}><summary>{e.dataset} · {e.action} · {e.status}
        {e.metric&&' · '+e.metric.name+' '+e.metric.value}</summary>
        {e.event?.type==='result'&&<pre>{JSON.stringify(e.event.run,null,2)}</pre>}
        <pre>{e.source}{'\n'}{e.output||e.message}</pre>
        {e.action!=='cell'&&<button onClick={()=>{if(confirm('Replace main.py with this snapshot?'))restore(e.source)}}>Restore draft</button>}
      </details>)}
    </details>}
  </section>
}
