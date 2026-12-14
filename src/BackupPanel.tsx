import {useEffect,useRef,useState} from 'react'
import {commit,compare,initialStatus,request,runExclusive,sync,type Comparison} from './backup'
import {store,localCopy,type Records} from './store'

export function BackupPanel({hidden=false}:{hidden?:boolean}){
  const [status,report]=useState(initialStatus)
  const [view,show]=useState<Comparison>()
  const [preview,choose]=useState<Records>()
  const [error,warn]=useState('')
  const [reading,setReading]=useState(false)
  const dialog=useRef<HTMLDialogElement>(null)
  useEffect(()=>{
    let timer=0,dirty=false,generation=0
    async function flush(){
      if(dialog.current?.open||!dirty) return
      const version=generation
      try {
        const next=await runExclusive(()=>sync())
        if(version!==generation) return
        dirty=false
        report(next)
      } catch {report(old=>({...old,message:'Folder unavailable · retrying'}))}
    }
    function schedule(){
      dirty=true
      generation++
      report(old=>({...old,message:'Pending changes'}))
      clearTimeout(timer)
      timer=window.setTimeout(flush,1200)
    }
    const unsubscribe=store.subscribe(event=>{
      if(event.type==='pending'){
        generation++
        report(old=>({...old,message:'Pending changes'}))
      } else if(event.type==='saved') schedule()
      else report(old=>({...old,message:'Browser save failed'}))
    })
    schedule()
    const interval=window.setInterval(flush,15000)
    const popup=dialog.current
    popup?.addEventListener('close',schedule)
    return ()=>{unsubscribe();clearInterval(interval);clearTimeout(timer);popup?.removeEventListener('close',schedule)}
  },[])
  async function open(){
    dialog.current?.showModal()
    warn('')
    show(undefined)
    choose(undefined)
    try {
      const state=await runExclusive(compare)
      show(state)
      choose(state.merged)
    } catch {warn('Cannot verify the folder. Browser saves continue. Check access and retry.')}
  }
  async function restore(){
    if(!view||!preview) return
    try {
      await runExclusive(()=>commit(view,preview,true))
      location.reload()
    } catch {warn('Restore stopped. Check folder access and refresh the preview before retrying.')}
  }
  const differences=view&&preview?Object.keys(preview).filter(k=>preview[k]!==view.local.records[k]):[]
  if(hidden) return null
  return <section className="backup">
    <h3>Local backup</h3>
    <div>{status.message}</div>
    {status.date&&<div>Last verified {new Date(status.date).toLocaleString()}</div>}
    <button onClick={open}>Backups and restore</button>
    <dialog ref={dialog} aria-label="Local backups">
      <div className="controls"><button onClick={()=>dialog.current?.close()}>Close</button>
        <button onClick={open}>Refresh preview</button>
        <button onClick={async()=>{
          try {
            const {records}=await localCopy()
            const url=URL.createObjectURL(new Blob([JSON.stringify({schema:1,records})],{type:'application/json'}))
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
        <p>Changing the budget closes this window and schedules a backup. Older revisions above budget are removed first. At least three verified copies stay available once saved.</p>
        {view.remote.bytes>view.remote.budget&&<p role="alert">Over budget. Protected copies or damaged history can prevent cleanup.</p>}
        {view.remote.damaged>0&&<p role="alert">Skipped {view.remote.damaged} damaged revisions.</p>}
        <div className="controls">
          <select disabled={reading} aria-label="Backup revision" defaultValue="" onChange={async event=>{
            const revision=event.target.value
            warn('')
            if(!revision) return choose(view.merged)
            if(revision==='undo') return choose({...view.local.records,...view.local.rollback})
            setReading(true)
            try {
              const older=await request({action:'read',revision})
              choose({...view.local.records,...older.records})
            } catch {warn('This copy failed verification. Choose another revision.')}
            finally {setReading(false)}
          }}>
            <option value="">Merge latest changes</option>
            {view.local.rollback&&<option value="undo">Before last restore</option>}
            {view.remote.history.map((rev,i)=><option key={rev} value={rev}>Revision {Number(rev.slice(0,12))}{!i?' (latest verified)':''}</option>)}
          </select>
        </div>
        {view.conflicts.map(key=><section key={key}>
          <h3>Conflict · {key}</h3>
          <blockquote>Browser — {view.local.records[key]}</blockquote>
          <blockquote>Folder — {view.remote.records[key]}</blockquote>
          <div className="controls">{['Browser','Folder'].map((name,i)=>{
            const value=(i?view.remote:view.local).records[key]
            return <button key={name} aria-pressed={preview[key]===value} onClick={()=>choose({...preview,[key]:value})}>Use {name}</button>
          })}</div>
        </section>)}
        <p>{differences.length} browser records will change. Newer keys missing from this copy stay in place. The previous browser values are saved for rollback.</p>
        {differences.map(k=><details key={k}><summary>{k}</summary><blockquote>{preview[k]}</blockquote></details>)}
        <button disabled={!!error||reading} onClick={restore}>Apply preview and reload</button>
      </>}
    </dialog>
  </section>
}
