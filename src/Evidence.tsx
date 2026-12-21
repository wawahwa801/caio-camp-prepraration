import {practicalEvidence} from './alignment'

export function Evidence({id,complete,value,save}:{id:string;complete:boolean;value?:string;save:(text:string)=>void}){
  const [state,...lines]=(value??'').split('\n')
  const text=lines.join('\n')
  const verified=state==='checked'&&!!text.trim()
  return <details className="evidence"><summary>Practical readiness · {complete&&verified?'self-checked':!verified?'evidence needed':'independent credit needed'}</summary>
    <p>{practicalEvidence[id]} Keep private data and credentials out of the record.</p>
    <p>Start a fresh process and reload the saved pipeline. Regenerate the missing export. Compare predictions, IDs in order, allowed labels and missing values with the frozen run. Record a failure, its cause, your repair and the result of repeating the check. Use a disposable copy for tests such as reversing two rows.</p>
    <label>Evidence from your final run
      <textarea maxLength={3000} value={text} onChange={e=>save('draft\n'+e.target.value)}/>
    </label>
    <label><input type="checkbox" disabled={!text.trim()} checked={verified} onChange={e=>save((e.target.checked?'checked':'draft')+'\n'+text)}/> I ran these checks and they passed.</label>
    <p>This is a personal check. It does not change your grade or verify the file automatically.</p>
  </details>
}
