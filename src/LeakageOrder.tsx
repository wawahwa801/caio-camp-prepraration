const steps={A:'Final test evaluation',B:'CV search over pipelines',C:'Reserve holdout',D:'Select and refit'}
type Step=keyof typeof steps
const prefix=/^Workflow · ([ABCD](?: → [ABCD]){3})\n/

// Store the selected order in the same readable draft used by grading and export.
export function LeakageOrder({answer,edit}:{answer:string;edit:(value:string)=>void}){
  const saved=prefix.exec(answer)?.[1].split(' → ')
  const order=(saved&&new Set(saved).size===4?saved:Object.keys(steps)) as Step[]
  function move(i:number,j:number){
    const next=order.slice()
    next.splice(j,0,...next.splice(i,1))
    edit('Workflow · '+next.join(' → ')+'\n'+answer.replace(prefix,''))
  }
  return <section aria-label="Workflow order">
    <h3>Reorder the workflow</h3>
    <ol aria-live="polite">{order.map((step,i)=><li key={step}>
      <div className="controls"><span>{step} · {steps[step]}</span>
        <button aria-label={'Move '+step+' up'} disabled={!i} onClick={()=>move(i,i-1)}>↑</button>
        <button aria-label={'Move '+step+' down'} disabled={i===3} onClick={()=>move(i,i+1)}>↓</button>
      </div>
    </li>)}</ol>
    <p>Explain the risks from imputation, encoding and model selection below.</p>
  </section>
}
