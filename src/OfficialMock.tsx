import {useEffect,useRef,useState} from 'react'

export function OfficialMock({part}:{part?:'theory'|'practical'}){
  const [password,setPassword]=useState('')
  const [message,setMessage]=useState('')
  const [busy,setBusy]=useState(false)
  const panel=useRef<HTMLDivElement>(null)
  useEffect(()=>{
    if(!password) return
    const hide=()=>{setPassword('');setMessage('')}
    const timer=setTimeout(hide,30000)
    const dialog=panel.current?.closest('dialog')
    dialog?.addEventListener('close',hide)
    document.addEventListener('visibilitychange',hide)
    return ()=>{
      clearTimeout(timer)
      dialog?.removeEventListener('close',hide)
      document.removeEventListener('visibilitychange',hide)
    }
  },[password])
  async function toggle(){
    setMessage('')
    if(password){setPassword('');return}
    setBusy(true)
    try{
      const signal=AbortSignal.timeout(5000)
      const {token}=await (await fetch('/api/session',{signal})).json()
      const response=await fetch('/api/camp-password',{method:'POST',headers:{'X-CAIO-Token':token},signal})
      if(response.status===404){
        setMessage('No camp password is configured on this Mac. Use the one from your camp instructions.')
      }else if(response.ok){
        setPassword(await response.text())
      }else throw Error()
    }catch{
      setMessage('To load the password, restart the local guide with Start CAIO.command.')
    }finally{setBusy(false)}
  }
  const paper=part==='theory'?'Part 1 · Theory':part==='practical'?'Part 2 · Practical':'Part 1 · Theory or Part 2 · Practical'
  return <div className="official-mock" ref={panel}>
    <h3>Official CAIO mock</h3>
    <p>In the Question Bank, choose <b>CAIO → Training Camp → {paper}</b>, then <b>Mock Competition</b>.</p>
    <div className="mock-actions">
      <a href="https://iaiocanada.com/platform/questionbank/" target="_blank" rel="noopener noreferrer">Open CAIO Question Bank ↗</a>
      <button type="button" disabled={busy} aria-expanded={!!password} onClick={toggle}>{password?'Hide':'Show'} camp password</button>
    </div>
    {password&&<div className="mock-actions">
      <code>{password}</code>
      <button type="button" onClick={async()=>{
        try{await navigator.clipboard.writeText(password);setMessage('Copied.')}
        catch{setMessage('Select the password and copy it manually.')}
      }}>Copy password</button>
    </div>}
    {message&&<p role="status">{message}</p>}
    <p>Use your own account to sign in. Enter the camp password only if prompted for camp access. The official site opens in a new tab and keeps its own scores.</p>
  </div>
}
