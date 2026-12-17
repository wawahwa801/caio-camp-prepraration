import {useState} from 'react'
import {request,type Setup} from './Runner'

const downloads:Record<string,string>={D05:'FashionMNIST (26.5 MB)',D12:'UCI Adult (620 KB)',D17:'FashionMNIST (26.5 MB)'}

export default function LabSetup({day,busy,setBusy}:{day:string,busy:boolean,setBusy:(value:boolean)=>void}){
  const [setup,show]=useState<Setup & {warning?:string}>()
  const [notice,announce]=useState('')
  const next='D'+String(Number(day.slice(1))+1).padStart(2,'0')
  async function check(target:string){
    const data=downloads[target]
    if(data&&!confirm('Check the local cache and download '+data+' if needed?')) {
      announce('Canceled. No download requested.')
      return
    }
    setBusy(true)
    announce('Checking local files…')
    try {
      const result=await request({action:'setup',day:target})
      show(result.setup)
      announce(!result.setup?result.message || 'Setup unavailable. Check Python and folder permissions.':
        target==='inspect'?'Checked locally':data?target+' · '+(target==='D12'?result.setup.adult:result.setup.fashion):
        target+' uses local materials. No dataset download needed.')
    }finally{setBusy(false)}
  }
  return <details>
    <summary>Offline lab setup</summary>
    <button disabled={busy} onClick={()=>check('inspect')}>Check local files</button>
    {downloads[day]&&<button disabled={busy} onClick={()=>check(day)}>Prepare {day}</button>}
    {next!=='D28'&&<button disabled={busy} onClick={()=>check(next)}>Prepare next day · {next}</button>}
    <div aria-live="polite">{notice}</div>
    <p>Lessons, drafts, notes and self-assessment work without Python. Install the pinned packages to run code. If a download fails, use Fallback for vision or Quick for D12. D06 generates its own data.</p>
    {setup&&<>
      {setup.warning&&<p role="alert">{setup.warning}</p>}
      <p>{(setup.free/2**30).toFixed(1)} GiB free</p>
      <p>FashionMNIST · {setup.fashion}</p>
      <p>Adult · {setup.adult}</p>
      <p>{Object.entries(setup.packages).map(([name,v])=>name+' '+v).join(' · ')}</p>
    </>}
  </details>
}
