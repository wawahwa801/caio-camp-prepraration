import {useEffect,useRef,useState} from 'react'
import {compact} from './compact'
import {profileSize,backupLimit,commit,compare,initialStatus,request,runExclusive,sync,type Comparison} from './backup'
import {store,localCopy,type Records} from './store'

export function BackupPanel({hidden=false}:{hidden?:boolean}){
  const [status,report]=useState(initialStatus)
  const [view,show]=useState<Comparison>()
  const [preview,choose]=useState<Records>()
  const [error,warn]=useState('')
  const [source,setSource]=useState('')
  const [selected,setSelected]=useState('')
  const [decisions,resolve]=useState<Record<string,string>>({})
  const [reading,setReading]=useState(false)
  const dialog=useRef<HTMLDialogElement>(null)
  useEffect(()=>{
    let timer=0,dirty=false,generation=0
    const failed=new Set<string>()
    async function flush(){
      if(dialog.current?.open||!dirty||failed.size) return
      const version=generation
      try {
        const next=await runExclusive(()=>sync())
        if(version!==generation) return
        dirty=false
        report(next)
      } catch {if(version===generation) report(old=>({...old,message:'Folder unavailable · retrying'}))}
    }
    function schedule(urgent=false){
      dirty=true
      generation++
      report(old=>({...old,message:'Pending changes'}))
      clearTimeout(timer)
      timer=window.setTimeout(flush,urgent?50:1200)
    }
    const unsubscribe=store.subscribe(event=>{
      if(event.type==='failed') failed.add(event.key)
      if(event.type==='saved') failed.delete(event.key)
      if(failed.size){
        generation++
        report(old=>({...old,message:'Browser save failed'}))
      } else if(event.type==='pending'){
        generation++
        report(old=>({...old,message:'Pending changes'}))
      } else if(event.type==='saved') schedule(event.key.endsWith('/Assessment')||event.key.endsWith('/Runs')||
        event.key.startsWith('v1/study/')||event.key.startsWith('v1/mock/')||event.key.startsWith('v1/variant/'))
    })
    schedule()
    const interval=window.setInterval(flush,15000)
    const closed=()=>schedule()
    const popup=dialog.current
    popup?.addEventListener('close',closed)
    return ()=>{unsubscribe();clearInterval(interval);clearTimeout(timer);popup?.removeEventListener('close',closed)}
  },[])
  async function open(){
    dialog.current?.showModal()
    resolve({})
    setSelected('')
    setSource('')
    warn('')
    show(undefined)
    choose(undefined)
    try {
      const state=await runExclusive(compare)
      show(state)
      choose(state.merged)
    } catch {warn('Cannot verify the folder. Browser saves continue. Check access and retry.')}
  }
  async function loadFile(file:File){
    if(!view) return
    setReading(true)
    resolve({})
    setSelected('')
    setSource('')
    warn('')
    try {
      if(file.size>backupLimit){
        warn('File exceeds 32 million bytes. Choose a smaller verified copy. Nothing was restored.')
        return
      }
      const data=JSON.parse(await file.text())
      const verified=await request({action:'verify',file:data})
      setSelected('file')
      setSource(data.schema===1?'Legacy copy · schema checked, no original checksum':'Private file · checksum verified')
      choose({...view.merged,...verified.records})
    } catch {warn('Cannot verify this file. Nothing was restored.')}
    finally {setReading(false)}
  }
  async function restore(){
    if(!view||!preview||unresolved.length||error||reading) return
    try {
      setReading(true)
      await runExclusive(()=>commit(view,preview,true))
      location.reload()
    } catch {setReading(false);warn('Restore stopped. Check folder access and refresh the preview before retrying.')}
  }
  const size=view&&preview?profileSize(preview,view.remote.revision):undefined
  const differences=view&&preview?Object.keys(preview).filter(k=>preview[k]!==view.local.records[k]):[]
  const unresolved=view?.conflicts.filter(key=>!decisions[key])??[]
  const folderChanges=view&&preview?Object.keys(preview).filter(k=>preview[k]!==view.remote.records[k]):[]
  function describe(key:string,raw:string){
    if(!/^v1\/(mock|variant)\//.test(key))return raw
    try{
      const data=JSON.parse(raw)
      return <>{data.finished||data.finishedAt?'Submitted':'In progress'} · deadline {new Date(data.deadline).toLocaleString()} · {data.answer||Object.values(data.answers??{}).join(' / ')||'No written response'}<details><summary>Full record</summary>{raw}</details></>
    }catch{return raw}
  }
  if(hidden) return <small className="mock-backup">Folder · {status.message} {status.warning}</small>
  return <section className="backup">
    <h3>Local backup</h3>
    <div>{status.message}</div>
    {status.warning&&<p role="alert">{status.warning}</p>}
    {status.date&&<div>Last verified {new Date(status.date).toLocaleString()}</div>}
    <button onClick={open}>Backups and restore</button>
    <dialog ref={dialog} aria-label="Local backups">
      <div className="controls"><button onClick={()=>dialog.current?.close()}>Close</button>
        <button disabled={reading} onClick={open}>Refresh preview</button>
        <button onClick={async()=>{
          try {
            const {records}=await localCopy()
            const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(records)))
            const sha256=Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('')
            const url=URL.createObjectURL(new Blob([JSON.stringify({schema:2,records,sha256})],{type:'application/json'}))
            const link=document.createElement('a')
            link.href=url
            link.download='caio-private.json'
            link.click()
            setTimeout(()=>URL.revokeObjectURL(url),1000)
          } catch {warn('Cannot export this browser profile.')}
        }}>Export private copy</button></div>
      <p>~/Library/Application Support/CAIO/backups</p>
      {error&&<p role="alert">{error}</p>}
      {view&&preview&&<>
        <div className="controls">
          <label>History budget <select aria-label="History budget" value={view.local.records['v1/settings/backupMiB']??'256'}
            onChange={async event=>{
              try {
                await store.write('v1/settings/backupMiB',event.target.value)
                dialog.current?.close()
              } catch {warn('Could not save the budget.')}
            }}>
            {[32,64,128,256,512,1024,2048].map(n=><option value={n} key={n}>{n} MiB</option>)}
          </select></label>
          <span>{(view.remote.bytes/1048576).toFixed(1)} MiB used</span>
        </div>
        {size&&<p>Preview size · {(size.bytes/1000000).toFixed(2)} MB of 32 MB for private export. Folder request capacity remaining · {Math.max(0,backupLimit-size.units).toLocaleString()} characters.</p>}
        <button disabled={reading||!!selected||!!view.conflicts.length} onClick={()=>{
          const copy=compact(view.merged)
          const saved=profileSize(view.merged,view.remote.revision).bytes-profileSize(copy,view.remote.revision).bytes
          setSource('Duplicate cleanup preview · '+saved.toLocaleString()+' bytes saved. Apply only after exporting a private copy.')
          choose(copy)
        }}>Preview duplicate run cleanup</button>
        <p>Keep the ten most recent runs per workspace, all distinct runs, results and timed attempts. Export a private copy first. Applying a preview saves a rollback.</p>
        <p>Changing the budget closes this window and schedules a backup. Older revisions above budget are removed first. At least three verified copies stay available once saved.</p>
        {view.remote.bytes>view.remote.budget&&<p role="alert">Over budget. Protected copies or damaged history can prevent cleanup.</p>}
        {view.remote.damaged>0&&<p role="alert">Skipped {view.remote.damaged} damaged revisions.</p>}
        <div className="controls">
          <label>Preview private JSON<input type="file" disabled={reading} accept=".json" onChange={event=>{
            const file=event.target.files?.[0]
            event.target.value=''
            if(file) void loadFile(file)
          }}/></label>
          {source&&<p>{source}</p>}
          <select disabled={reading} aria-label="Backup revision" value={selected} onChange={async event=>{
            const revision=event.target.value
            resolve({})
            setSelected(revision)
            setSource('')
            warn('')
            if(!revision) return choose(view.merged)
            if(revision==='undo') return choose({...view.merged,...view.local.rollback})
            setReading(true)
            try {
              const older=await request({action:'read',revision})
              choose({...view.merged,...older.records})
            } catch {warn('This copy failed verification. Choose another revision.')}
            finally {setReading(false)}
          }}>
            {selected==='file'&&<option value="file" disabled>Previewing private file</option>}
            <option value="">Merge latest changes</option>
            {view.local.rollback&&<option value="undo">Before last restore</option>}
            {view.remote.history.map((rev,i)=><option key={rev} value={rev}>Revision {Number(rev.slice(0,12))}{!i?' (latest verified)':''}</option>)}
          </select>
        </div>
        {view.conflicts.map(key=><section key={key}>
          <h3>Conflict · {key}</h3>
          <blockquote>Browser — {describe(key,view.local.records[key])}</blockquote>
          <blockquote>Folder — {describe(key,view.remote.records[key])}</blockquote>
          <div className="controls">{['Browser','Folder'].map((name,i)=>{
            const value=(i?view.remote:view.local).records[key]
            return <button key={name} disabled={reading} aria-pressed={decisions[key]===name} onClick={()=>{resolve({...decisions,[key]:name});choose({...preview,[key]:value})}}>Use {name}</button>
          })}</div>
        </section>)}
        {!!unresolved.length&&<p role="alert">Choose a version for each conflict. {unresolved.length} remaining.</p>}
        <p>{unresolved.length?'Provisional preview · ':''}{folderChanges.length} folder records will change. {differences.length} browser records will change. Newer keys missing from this copy stay in place. The previous browser values are saved for rollback.</p>
        {differences.map(k=><details key={k}><summary>{k}</summary><blockquote>{preview[k]}</blockquote></details>)}
        <button disabled={!!error||reading||!!unresolved.length} onClick={restore}>Apply preview and reload</button>
      </>}
    </dialog>
  </section>
}
