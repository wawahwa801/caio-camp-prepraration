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
   <p>December 2026 · Use Jump to… in a lesson to find a topic or problem. In Problems, press ⌘ K or Ctrl K to search, then narrow the results to passages, formulas, Python examples or notes. Open Formula and notation below a prompt for a quick explanation. In a full-screen Python lab, choose Syntax to see copyable examples.</p>
   <p>Timeline percentages include assisted work. Independent progress requires full credit without help and no outstanding retry. Practice sets stay separate from grades.</p>
   <p>Folder backups include saved files and practice sets. Run your setup cells again after a restart to restore Python variables.</p>
   <button onClick={check} disabled={busy}>Check installed version and files</button>
   <pre aria-live="polite" style={{whiteSpace:'pre-wrap',overflowWrap:'anywhere'}}>{report}</pre>
 </details>
}
