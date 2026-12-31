import {lazy,Suspense} from 'react'
const LabInspector=lazy(()=>import('./LabInspector').then(m=>({default:m.LabInspector})))
import {TestReport} from './TestReport'
import {sameProject,testSummary} from './mockEvidence'
import {CsvTable} from './CsvPreview'
import {ProjectSearch,Trace,type Jump} from './ProjectTools'
import {PythonEditor} from './PythonEditor'
import {datasetFor} from './access'
import {labs,projectFor} from './labs'
import {useId,useLayoutEffect,useMemo,useRef,useState} from 'react'
import {divider,Experiments,fresh,snapshot,type Entry,type Project,type Result} from './Experiments'
import './runner.css'

export type Setup={packages:Record<string,string>;free:number;adult:string;fashion:string;epochs:number[]}
export type RubricFeedback={criterion:string;line:number;quote:string;comment:string;hint?:string;check?:string}
export async function request(body:object,confirmRestart=false):Promise<Result & {replay?:import('./LabInspector').Replay;feedback?:RubricFeedback;archive?:string;setup?:Setup}>{
  try {
    const {token,isolatedAttempts,buildId,liveNotebook}=await (await fetch('/api/session')).json()
    if(confirmRestart&&liveNotebook&&!confirm('Restart the kernel and clear live variables in '+liveNotebook+'? Your code and files will stay saved.'))
      return {status:'runner-error',message:'Restart cancelled. Notebook variables preserved.'}
    if(typeof __BUILD_ID__!=='undefined'&&buildId!==__BUILD_ID__&&(!('action' in body)||body.action!=='stop'))
      throw Error('Save your work, restart Start CAIO.command and reload this page to match the installed lessons.')
    if(liveNotebook&&'action' in body&&body.action==='run'&&'project' in body&&
       typeof body.project==='string'&&!Object.hasOwn(labs,body.project)&&
       !confirm('Running this example clears Python variables in '+liveNotebook+'. Your saved code stays intact. Run the notebook setup cells again afterward. Continue?'))
      return {status:'runner-error',message:'Cancelled. Notebook variables preserved.'}
    if(!isolatedAttempts&&(('retest' in body&&body.retest)||('edition' in body&&body.edition)))
      throw Error('Restart the local guide before running a new retest or variant.')
    const response=await fetch('/api/python',{method:'POST',headers:{
      'Content-Type':'application/json','X-CAIO-Token':token
    },body:JSON.stringify(body)})
    if(!response.ok) throw Error('Request rejected. Reload and retry.')
    return await response.json()
  } catch(error){return {status:'runner-error',message:String(error)}}
}

function ValidationGrid({grid}:{grid:number[][]}){
  const best=Math.max(...grid.flat())
  return <table>
    <caption>Validation accuracy</caption>
    <thead><tr><th>C / γ</th><th>scale</th><th>0.1</th><th>10</th></tr></thead>
    <tbody>{grid.map((row,i)=><tr key={i}><th>{[0.1,1,100][i]}</th>
      {row.map((score,j)=><td key={j}>{score===best?<b>{score.toFixed(3)} ★</b>:score.toFixed(3)}</td>)}
    </tr>)}</tbody>
  </table>
}
export const stopRun=()=>request({action:"stop"})
export function Runner({retest,deadline,remaining,id,source,history,save,edit,workspace,update,busy,setBusy,reference}:{
  reference?:React.ReactNode
  retest?:string;deadline?:number;remaining?:string;id:string;source:string;history?:string;workspace?:string;busy:boolean
  save:(value:string)=>void;edit:(source:string)=>void;update:(value:string)=>void;setBusy:(active:boolean)=>void
}){
  const [inspect,setInspect]=useState(false)
  const simulation=deadline!==undefined
  const [selectedFile,select]=useState('main.py')
  const [setup,setSetup]=useState<Setup>()
  const [notice,setNotice]=useState('')
  const editor=useRef<HTMLTextAreaElement>(null)
  const project=useMemo<Project>(()=>workspace?JSON.parse(workspace):fresh,[workspace])
  const {files,mode,notebook}=project
  const file=Object.hasOwn(files,selectedFile)?selectedFile:'main.py'
  const cellId=(i:number)=>'cell-'+id.replace('.','-')+'-'+i
  const lab=labs[id]
  const fashion=lab.dataset==='FashionMNIST'
  const income=projectFor(id)==='D12'
  const adult=income&&mode==='full'
  const practical=['D12','D19','D23'].includes(projectFor(id))
  const entries=useMemo<Entry[]>(()=>history?JSON.parse(history):[],[history])
  const latest=entries[0]
  const recentTest=entries.find(e=>e.task===id&&e.action==='test')
  const priorTest=entries.find(e=>e!==recentTest&&e.task===id&&e.action==='test'&&e.dataset===recentTest?.dataset)
  const staleTest=!!recentTest&&(!sameProject(recentTest,source,project)||recentTest.dataset!==datasetFor(id,mode))
  const testing=busy&&latest?.task===id&&latest.action==='test'&&latest.status==='interrupted'
  const csvPanel=useId()
  const [viewCsv,setViewCsv]=useState(false)
  const exportRun=entries.find(e=>e.csv&&e.status==='ok'&&(e.project?.mode??'quick')===mode)
  const supportsCsv=practical||id==='D06.4'||!!exportRun
  const currentFile=file==='main.py'?source:files[file]
  const previous=entries.find(e=>{
    const text=file==='main.py'?e.source:e.project?.files[file]
    return typeof text==='string'&&text!==currentFile
  })
  const cells=source.split(divider)
  const [searching,search]=useState(false)
  const root=useRef<HTMLElement>(null)
  const help=useRef<HTMLDialogElement>(null)
  const [expanded,expand]=useState(false)
  const recent=useRef<HTMLTextAreaElement|null>(null)
  const pageTop=useRef(0)
  function resizeEditor(open:boolean){
    const area=recent.current?.isConnected?recent.current:root.current?.querySelector<HTMLTextAreaElement>('.python-surface textarea')
    if(open) pageTop.current=window.scrollY
    const caret=area&&[area.selectionStart,area.selectionEnd,area.scrollTop,area.scrollLeft]
    expand(open)
    requestAnimationFrame(()=>{
      if(!root.current)return
      if(!open) window.scrollTo(0,pageTop.current)
      if(!area?.isConnected||!caret)return
      area.focus({preventScroll:true})
      area.setSelectionRange(caret[0],caret[1])
      area.scrollTop=caret[2]
      area.scrollLeft=caret[3]
      if(open) root.current.scrollTop+=area.getBoundingClientRect().top-root.current.getBoundingClientRect().top-58
      else if(area.getBoundingClientRect().bottom<0||area.getBoundingClientRect().top>innerHeight) area.scrollIntoView({block:'center'})
    })
  }
  useLayoutEffect(()=>{
    const el=root.current
    if(!expanded||!el)return
    const viewport=window.visualViewport
    function fit(){
      if(!el||!viewport)return
      el.style.setProperty('--keyboard-height',viewport.height+'px')
      el.style.top=viewport.offsetTop+'px'
      el.style.left=viewport.offsetLeft+'px'
      el.style.width=viewport.width+'px'
    }
    const background:HTMLElement[]=[]
    for(let node:HTMLElement|null=el;node?.parentElement&&node!==document.body;node=node.parentElement){
      for(const child of node.parentElement.children){
        if(child!==node&&child instanceof HTMLElement&&!child.inert){child.inert=true;background.push(child)}
      }
    }
    fit()
    viewport?.addEventListener('resize',fit)
    viewport?.addEventListener('scroll',fit)
    return ()=>{
      viewport?.removeEventListener('resize',fit)
      viewport?.removeEventListener('scroll',fit)
      for(const child of background) child.inert=false
      for(const name of ['--keyboard-height','top','left','width'])el.style.removeProperty(name)
      el.scrollTop=0
    }
  },[expanded])
  const jump:Jump=(name,offset,length)=>{
    const main=name==='main.py'
    if(!main&&!Object.hasOwn(files,name)){
      setNotice('That file is no longer in the draft.')
      return
    }
    let cell=-1
    // A search can match the separator itself, which is hidden in cell view.
    const boundary=source.lastIndexOf(divider,offset)
    const onSeparator=boundary>=0&&offset<boundary+divider.length
    if(notebook&&main&&!onSeparator){
      cell=0
      while(cell<cells.length-1&&offset>cells[cell].length){
        offset-=cells[cell].length+divider.length
        cell++
      }
    }else if(notebook) change({notebook:false})
    select(name)
    requestAnimationFrame(()=>{
      const area=cell<0?editor.current:root.current?.querySelector<HTMLTextAreaElement>('#'+cellId(cell))
      if(!area)return
      area.focus({preventScroll:true})
      area.setSelectionRange(offset,offset+length)
      const line=area.value.slice(0,offset).split('\n').length-1
      area.scrollTop=Math.max(0,line*parseFloat(getComputedStyle(area).lineHeight)-area.clientHeight/3)
      area.scrollIntoView({block:'center'})
    })
  }
  const dataset=datasetFor(id,mode)
  const split=adult?'32,561 development / 16,281 sealed':lab.split
  async function finalScore(entry:Entry){
    if(!entry.csv||!confirm((sameProject(entry,source,project)?'':'This CSV was exported from an earlier version. ')+'Score this saved CSV on the saved run’s sealed split? Use this only after choosing a final model. Local scoring uses the honor system.')) return
    setBusy(true)
    try {
      const result=await request({retest,project:id,action:'score',mode:entry.project?.mode??'quick',source:entry.csv,files})
      if(result.holdout===undefined){
        setNotice(result.message??result.output?.trim().split('\n').at(-1)??'Submission could not be scored.')
        return
      }
      setNotice('')
      record(entries.map(e=>e===entry?{...e,holdout:result.holdout}:e))
    } finally {setBusy(false)}
  }
  function change(fields:Partial<Project>){
    if(fields.mode&&fields.mode!==mode) setSetup(undefined)
    update(JSON.stringify({...project,...fields}))
  }
  function record(next:Entry[]){save(JSON.stringify(next))}
  function restore(entry:Entry){
    if(!confirm('Restore this project as a new draft? The current draft will stay in history.')) return
    record([{status:'draft',source,project,dataset,action:'before restore'},...entries])
    edit(entry.source)
    if(entry.project) change(entry.project)
    select('main.py')
    setNotice('Draft restored. Run when ready.')
  }
  function addFile(){
    const name=prompt('Python module name, for example features.py')?.trim()
    if(!name) return
    if(!/^[A-Za-z][A-Za-z0-9_]{0,47}\.py$/.test(name)||/^(main|run|caio_project|caio_data)\.py$/i.test(name)
      ||Object.keys(files).some(k=>k.toLowerCase()===name.toLowerCase())){
      setNotice('Choose a new .py name starting with a letter. Use letters, numbers and underscores.')
      return
    }
    change({notebook:false,files:{...files,[name]:''}})
    select(name)
    setNotice('')
  }
  function removeFile(){
    if(!confirm('Remove '+file+' from the project?')) return
    const copy={...files}
    delete copy[file]
    change({files:copy})
    select('main.py')
  }

  async function execute(action:string,cell?:number){
    if(action==='stop'||action==='restart'){
      const result=await request({action:'stop'},action==='restart')
      setNotice(result.message??'Kernel cleared. Files and drafts remain.')
      return
    }
    let code=source
    if(action==='cell'){
      const area=editor.current
      code=cell!==undefined?cells[cell]:area?source.slice(area.selectionStart,area.selectionEnd):''
      if(!code.trim()){setNotice('Select lines in main.py or run a nonempty notebook cell.');return}
    }
    setBusy(true)
    setNotice('')
    const draft:Entry={task:id,source,project,action,cell,dataset,status:'interrupted',
      selection:action==='cell'&&cell===undefined?editor.current?.selectionStart:undefined,
      snippet:action==='cell'?code:undefined,message:'No final result received. Check your draft and retry.'}
    const running=action!=='export'&&action!=='inspect'
    if(action!=='export') setSetup(undefined)
    if(running) record([draft,...entries])
    try {
      const result=await request({simulation,deadline,retest,project:id,action,mode,source:code,files,notebook:notebook&&action!=='cell'})
      if(action==='inspect'){
        setSetup(result.setup)
        if(!result.setup) setNotice(result.message??'Could not check local setup.')
        return
      }
      if(action==='export'){
        if(!result.archive){setNotice(result.message??'Export failed.');return}
        const link=document.createElement('a')
        link.download=id+'.zip'
        link.href='data:application/zip;base64,'+result.archive
        link.click()
        setNotice('Project ZIP prepared.')
        return
      }
      const entry:Entry={...draft,message:undefined,...result}
      if(result.status==='runner-error'){
        entry.event={type:'runner-error',message:result.message!}
      }else if(result.status==='ok'&&result.metric){
        const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(snapshot(source,project)))
        entry.event={type:'result',run:{
          projectId:projectFor(id),id:crypto.randomUUID(),seed:result.seed??42,datasetVersion:dataset,
          codeVersion:Array.from(new Uint8Array(digest),v=>v.toString(16).padStart(2,'0')).join(''),
          split:result.split??split,metric:result.metric,parameters:result.parameters??{},
          artifacts:result.csv?['submission.csv']:result.check&&['D05.3','D17.3'].includes(id)?['model.pt']:result.check&&id==='D19.3'?['model.joblib']:[]
        }}
      }
      record([entry,...entries])
    } finally {setBusy(false)}
  }

  function renderCell(code:string,i:number){
    const match=entries.find(e=>e.dataset===dataset&&e.project&&(e.cell===i||e.cells?.[i])&&
      JSON.stringify(e.project.files)===JSON.stringify(files)&&
      e.source.split(divider).slice(0,i+1).join(divider)===cells.slice(0,i+1).join(divider))
    const result=match?.cells?.[i]??match
    function move(offset:number){
      const copy=cells.slice()
      copy.splice(i,1)
      copy.splice(i+offset,0,code)
      edit(copy.join(divider))
    }
    return <div key={i} className="cell">
      <div className="tools">
        <label htmlFor={cellId(i)}>Cell {i+1}</label>
        <button disabled={busy} onClick={()=>execute('cell',i)}>Run cell</button>
        <button aria-label={'Move cell '+(i+1)+' up'} disabled={!i} onClick={()=>move(-1)}>↑</button>
        <button aria-label={'Move cell '+(i+1)+' down'} disabled={i===cells.length-1} onClick={()=>move(1)}>↓</button>
        <button disabled={cells.length===1} onClick={()=>{
          if(!code||confirm('Remove this cell?')) edit(cells.filter((_,j)=>j!==i).join(divider))
        }}>Remove</button>
      </div>
      <PythonEditor assist={!simulation&&!retest} className="code" id={cellId(i)} spellCheck={false} value={code}
        onChange={e=>edit(cells.map((s,j)=>i===j?e.target.value:s).join(divider))}/>
      {result&&<div className="cell-output">Saved output
        {result.output&&<pre>{result.output}</pre>}
        {result.plot&&<img alt={'Cell '+(i+1)+' figure'} src={'data:image/png;base64,'+result.plot}/>}
      </div>}
    </div>
  }

  return <section className={expanded?'runner expanded':'runner'} ref={root}
    onFocusCapture={e=>{if(e.target instanceof HTMLTextAreaElement&&e.target.closest('.python-surface')) recent.current=e.target}}
    onKeyDown={e=>{
    if(expanded&&e.key==='Escape'){e.preventDefault();resizeEditor(false);return}
    if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='f'){
      e.preventDefault()
      search(true)
      root.current?.querySelector<HTMLInputElement>('.project-search input')?.focus()
    }
  }}>
    {expanded&&<div className="edit-actions">
      <button onClick={()=>resizeEditor(false)}>Exit full screen</button>
      <button disabled={busy} onClick={()=>execute('run')}>Run all</button>
      <button disabled={!busy} onClick={()=>execute('stop')}>Stop</button>
      {reference&&!simulation&&!retest&&<>
        <button aria-haspopup="dialog" onClick={()=>{help.current?.showModal();help.current?.scrollTo(0,0)}}>Syntax</button>
        <dialog ref={help} aria-label="Coding reference" className="editor-reference"
          onKeyDown={e=>e.stopPropagation()} onClose={()=>recent.current?.focus({preventScroll:true})}>
          <div className="dialog-heading">
            <h2>{id} · Reference</h2>
            <button onClick={()=>help.current?.close()}>Close</button>
          </div>
          {reference}
        </dialog>
      </>}
      {remaining&&<small>{remaining} left</small>}
    </div>}
    <div className="setup">
      <div><b>{lab.group?lab.group+' shared project':id+' project'}</b> · {dataset} · {split}</div>
      {lab.group&&<div>Edits and runs are shared across this day’s coding tasks. Test checks {id}.</div>}
      {practical&&<div>Use train.csv for development. Write submission.csv in sample_submission.csv order for test.csv. Final scoring is separate.</div>}
      {adult&&<div>UCI Adult · Predict income above $50K. Use target 1 for positive, maximize macro F1 and keep ID out of features. The original workclass column is named sector. <a href="https://doi.org/10.24432/C5XW20" target="_blank" rel="noreferrer">Becker and Kohavi · CC BY 4.0 ↗</a></div>}
      <div>{lab.check}</div>
    </div>
    <div className="tools files">
      {!expanded&&<button onClick={()=>resizeEditor(true)}>Full screen</button>}
      <button aria-pressed={notebook} onClick={()=>{change({notebook:true});select('main.py')}}>Notebook</button>
      {['main.py',...Object.keys(files)].map(name=><button key={name} aria-pressed={!notebook&&name===file}
        onClick={()=>{change({notebook:false});select(name)}}>{name}</button>)}
      <button disabled={Object.keys(files).length>=12} onClick={addFile}>+ File</button>
      <button aria-expanded={searching} onClick={()=>search(!searching)}>Find and replace</button>
    </div>
    {searching&&<ProjectSearch sources={{'main.py':source,...files}} jump={jump} close={()=>search(false)}
      apply={next=>{
        const {'main.py':main,...modules}=next
        if(main!==source)edit(main)
        change({files:modules})
      }}/>}
    {notebook?<>{cells.map(renderCell)}
      <button disabled={cells.length>=64} onClick={()=>edit(source+divider)}>+ Cell</button>
    </>:<>
      <PythonEditor assist={!simulation&&!retest} className="code" ref={editor} aria-label={file} spellCheck={false} value={file==='main.py'?source:files[file]}
        onChange={e=>file==='main.py'?edit(e.target.value):change({files:{...files,[file]:e.target.value}})}/>
      {!simulation&&!retest&&<details><summary>Code tools · Ctrl + Space for suggestions</summary>
        <p>Type a prefix such as <code>np.</code> and press Ctrl + Space. Use Tab and Enter to choose. Common function signatures appear after the opening parenthesis. Escape returns to the editor.</p>
        <button disabled={busy} onClick={()=>{
          const area=editor.current
          if(!area)return
          area.focus()
          const tail=area.value.match(/\n{3,}$/)
          if(tail?.index===undefined)return
          area.setSelectionRange(tail.index+2,area.value.length)
          document.execCommand('delete')
        }}>Trim extra blank lines at end</button>
        <button onClick={()=>{editor.current?.focus();document.execCommand('undo')}}>Undo last edit</button>
        {previous&&<details><summary>Compare {file} with last different run</summary>
          <h4>Earlier version · {previous.action}</h4><pre>{file==='main.py'?previous.source:previous.project?.files[file]}</pre>
          <h4>Current draft</h4><pre>{currentFile}</pre></details>}
      </details>}
      {file!=='main.py'&&<div className="tools">Import this module in main.py. <button onClick={removeFile}>Remove file</button></div>}
    </>}
    <div className="controls">
      {income&&<select aria-label="Income data" disabled={busy} value={mode} onChange={e=>change({mode:e.target.value})}>
        <option value="quick">Quick · synthetic fallback</option>
        <option value="full">Full · UCI Adult</option>
      </select>}
      {fashion&&<select aria-label="Training data" disabled={busy} value={mode} onChange={e=>change({mode:e.target.value})}>
        <option value="quick">Quick · 2,000 images</option>
        <option value="full">Full · 60,000 images</option>
        <option value="fallback">Fallback · synthetic stripes</option>
      </select>}
      {!expanded&&<button disabled={busy} onClick={()=>execute('run')}>Run all</button>}
      {!notebook&&file==='main.py'&&<button disabled={busy} onClick={()=>execute('cell')}>Run cell</button>}
      <button disabled={busy} className="run-test" title="Run the whole program in a fresh Python process and check this task" onClick={()=>execute('test')}>Test</button>
      {!expanded&&<button disabled={!busy} onClick={()=>execute('stop')}>Stop</button>}
      <button disabled={busy} title="Clear live Python variables and keep your files" onClick={()=>execute('restart')}>Restart kernel</button>
      <div className="runner-downloads" role="group" aria-label="Project files">
        <button disabled={busy} onClick={()=>execute('export')}>Download project</button>
        <a download="main.py" href={'data:text/plain;charset=utf-8,'+encodeURIComponent(source)}>Download main.py</a>
        {supportsCsv&&<button type="button" aria-expanded={viewCsv} aria-controls={csvPanel}
          onClick={()=>setViewCsv(open=>!open)}>{viewCsv?'Hide submission.csv':'View submission.csv'}</button>}
      </div>
    </div>
    <div className="test-feedback" aria-live="polite" aria-atomic="true">
      {testing?<p>Testing {id} · Running your full program in a fresh Python process…</p>:
       recentTest?<TestReport entry={recentTest} stale={staleTest} history={recentTest!==latest}/>:
       <small>Test runs the full program in a fresh Python process and checks {id}. Run all only executes the program.</small>}
    </div>
    {!testing&&priorTest&&recentTest&&!staleTest&&<details className="test-comparison">
      <summary>Compare with previous Test · {id}</summary>
      <p>{sameProject(priorTest,source,project)?'Same program and settings.':'Program, files or notebook setting changed.'} Both tests used {recentTest.dataset}.</p>
      {([['Previous',priorTest],['Current',recentTest]] as const).map(([label,run])=>
        <p key={label}><b>{label} · {run.status}</b> {run.diagnostic?.label??run.check??run.message}
          {run.diagnostic?.actual!==undefined&&<> · Received {run.diagnostic.actual}</>}
        </p>)}
    </details>}
    {supportsCsv&&<div id={csvPanel} hidden={!viewCsv} className="submission-view">
      {viewCsv&&(exportRun?.csv?<><p>Last successful export · {exportRun.task??id} · {exportRun.dataset}
        {exportRun!==latest&&' · from an earlier run'}</p>
        {exportRun.matchesSample&&<p role="status">This file matches the sample exactly. Check your predictions before submitting.</p>}
        {!sameProject(exportRun,source,project)&&<p role="alert">This CSV is from an earlier project version. Run the current code to update it before submitting.</p>}
        <CsvTable key={exportRun.csv} csv={exportRun.csv}/>
      </>:<p>No saved submission for this mode yet. Write <code>submission.csv</code> in your program and choose Run all or Test.</p>)}
    </div>}
    <details><summary>Local setup · CPU</summary>
      <div className="tools">
        <button disabled={busy} onClick={()=>execute('inspect')}>Check setup</button>
        <span>Verify installed packages, data and checkpoints.</span>
      </div>
      {setup&&<div className="setup">
        <div>{(setup.free/2**30).toFixed(1)} GiB free</div>
        <div>FashionMNIST · {setup.fashion}</div>
        {income&&<div>UCI Adult · {setup.adult}</div>}
        <div>Synthetic images and mixed rows are generated locally.</div>
        <div>{id} · {mode} · {setup.epochs.length?'Verified epochs '+setup.epochs.join(', '):'No verified training checkpoint'}</div>
        <div>{Object.entries(setup.packages).map(([k,v])=>k+' '+v).join(' · ')}</div>
      </div>}
    </details>
    <details><summary>How to run trusted Python</summary>
      Notebook and main.py share one draft. A line containing <code># %%</code> separates cells.
      Run all and Test start fresh from main.py. Run cell shares variables until you restart, change modules,
      or run another project or mode. Saved outputs are historical. Only run trusted code.
      The Mac sandbox permits changes to project files. Checks give feedback only.
      <p>Record a metric with <code>report("accuracy", accuracy, baseline, lr=0.001)</code>.
      Use <code>direction="min"</code> for loss. Override seed and split when changing the starter protocol.</p>
      {(fashion||/^D(05|11|18|24)/.test(id))&&<p>After creating your model and optimizer, call <code>state = resume_checkpoint(model, opt)</code>.
        Continue from <code>state["epoch"] + 1</code>. After each epoch call <code>save_checkpoint(epoch, model, opt)</code>.
        Keep the best model.pt separate.</p>}
    </details>
    <h3>Console</h3>
    <div aria-live="polite">{busy?'Working on CPU…':notice||(!latest?'Ready':(latest.task??id)+' · '+latest.dataset+' · '+latest.action+' · '+latest.status)}</div>
    {!busy&&latest&&latest.status!=='draft'&&<>
      {latest.csv&&!sameProject(latest,source,project)&&<p role="status">Downloads and scoring here use the saved CSV from an earlier version.</p>}
      {latest.action==='test'&&latest.diagnostic?.kind==='check'?
        <details><summary>Program output and technical details</summary><pre>{latest.output||latest.message}</pre></details>:
      <Trace entry={latest} output={[latest.message,latest.output,latest.check&&testSummary(latest.status,latest.check)].filter(Boolean).join('\n')||'Finished'}
        jump={(name,offset,length)=>{
          const saved=name==='main.py'?latest.source:latest.project?.files[name]
          const current=name==='main.py'?source:files[name]
          if(current!==saved){
            setNotice('The draft has changed since this run. Run again for current line numbers.')
            return
          }
          jump(name,offset,length)
        }}/>}
      {latest.grid&&<ValidationGrid grid={latest.grid}/>}
      {latest.plot&&<img alt="Last Python figure" src={'data:image/png;base64,'+latest.plot}/>}
      {latest.csv&&<a download="submission.csv" href={'data:text/csv;charset=utf-8,'+encodeURIComponent(latest.csv)}>Download submission.csv</a>}
      {!simulation&&practical&&latest.csv&&latest.status==='ok'&&(latest.holdout===undefined?
        <button onClick={()=>finalScore(latest)}>Score final submission</button>:
        <b>{latest.dataset==='UCI Adult v1'?'UCI Adult':'Synthetic'} holdout macro F1 · {latest.holdout.toFixed(4)}</b>)}
    </>}
    {!simulation&&!retest&&<details className="inspector-toggle" onToggle={e=>setInspect(e.currentTarget.open)}><summary>Inspect a run · optional</summary>
      {inspect&&<Suspense fallback={<small>Opening inspector…</small>}><LabInspector id={id} source={source} project={project} busy={busy} setBusy={setBusy}/></Suspense>}
    </details>}
    <Experiments entries={entries} save={record} restore={restore} busy={busy}/>
  </section>
}
