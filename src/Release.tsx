import {useState} from 'react'
import {request} from './Runner'
import {localCopy} from './store'
export function Release({busy,setBusy}:{busy:boolean;setBusy:(b:boolean)=>void}){
 const [report,set]=useState('')
 async function check(){
   setBusy(true)
   set('Checking the installed runner, packages, caches and last backup…')
   try{
    const copy=await localCopy()
    const result=await request({action:'setup',day:'inspect'})
    const s=result.setup
    set([copy.base?'Last verified folder revision · '+new Date(copy.base.date).toLocaleString():'No verified folder copy yet. Check Backups and restore.',
      s?'Python setup loaded · '+Object.entries(s.packages).map(([name,version])=>name+' '+version).join(', '):result.message||'Python check failed.',
      s?'FashionMNIST · '+s.fashion+'\nAdult · '+s.adult:''].join('\n'))
   }catch{set('Unable to read local status. Check Backups and restore before continuing.')}
   finally{setBusy(false)}
 }
 return <details><summary>Release and setup · {typeof __BUILD_ID__==='string'?__BUILD_ID__:'development'}</summary>
   <p>December 2026 · The Practice hub adds blind sets and concept evidence. Notes includes a printable reference. The editor has optional completions and local feedback accepts later lines.</p>
   <p>Your existing grades, files and schedule are unchanged. New practice sets are included in folder backups. Keep a copy before reverting to an older edition.</p>
   <button onClick={check} disabled={busy}>Check installed version and files</button>
   <pre aria-live="polite" style={{whiteSpace:'pre-wrap',overflowWrap:'anywhere'}}>{report}</pre>
 </details>
}
