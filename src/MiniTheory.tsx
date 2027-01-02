import {useEffect,useState} from 'react'
import {validMini,type Mini} from './miniTheoryRecord.mjs'

const papers=[
  [
    ['A bag has three red and two blue counters. Draw twice without replacement. Find the probability of exactly one red. Explain why treating the two draws as independent changes the result.',
     'Red then blue has probability (3/5)(2/4). Blue then red has (2/5)(3/4). The disjoint cases add to 3/5. Independent draws would give 12/25 because the second denominator would stay at five.'],
    ['The only directed edges are S → A (2), A → G (6), S → B (4), B → G (1). A search stops when it first generates G. Trace the failure using path cost as priority. State a safe stopping rule and justify it.',
     'Expanding A first generates G at cost 8. Expanding B improves it to 5. Stop when the cheapest current entry for G leaves the queue. With nonnegative edges, no remaining prefix can lead to a cheaper route.'],
    ['A classifier has 8 true positives, 2 false positives and 4 false negatives. A new threshold recovers two missed positives but introduces three more false positives. Compare positive-class F1. Why should the winning threshold be checked on fresh data?',
     'Use 2TP / (2TP + FP + FN). The old score is 16/22 and the new one is 20/27. The second wins narrowly. Choosing it used these labels, so test the frozen choice on independent examples.']
  ],
  [
    ['Machines A and B produce 75% and 25% of a batch. Defect rates are 2% and 6% respectively. Given a defective item, how likely is B? Show why comparing defect rates alone fails.',
     'For 400 items the expected defect counts are 300 × 0.02 = 6 and 100 × 0.06 = 6. The two sources contribute equal defect mass. The posterior is 1/2 because the higher rate is offset by lower volume.'],
    ['A MAX node has two MIN children. Their leaves, read left to right, are (5, 7) and (3, 9). Trace alpha-beta pruning. Which leaf can be skipped? What changes if the second pair is read in reverse?',
     'The first child guarantees 5. Seeing 3 caps the second child at 3, so skip 9. Seeing 9 first leaves an improvement possible and requires reading 3. The root stays at 5 either way.'],
    ['A constant predictor is fitted to targets 0, 0 and 12. Compare predictions 0 and 4 using mean absolute and mean squared error. Explain why changing the metric can change the winner.',
     'At 0 the errors average 4 in absolute value and 48 when squared. At 4 they average 16/3 and 32. Absolute error favours 0. Squaring makes the single large miss costly enough to favour 4.']
  ]
]
const key=(i:number)=>'v1/miniTheory/1/'+i
function read(values:Map<string,string>,i:number){
  const raw=values.get(key(i))
  if(raw===undefined)return
  try{
    const paper:unknown=JSON.parse(raw)
    if(validMini(paper))return paper
  }catch{/* Preserve unreadable drafts. */}
  return null
}

export function MiniTheory({values,edit,minutes}:{values:Map<string,string>;edit:(key:string,value:string)=>void;minutes:number}){
  const saved=papers.map((_,i)=>read(values,i))
  const [choice,select]=useState(()=>saved[1]?1:0)
  const paper=saved[choice]
  const [expanded,expand]=useState(!!paper)
  const [now,tick]=useState(Date.now)
  const remaining=paper&&!paper.submitted?Math.max(0,Math.ceil((paper.deadline-now)/1000)):0
  const active=remaining>0
  useEffect(()=>{
    if(!active)return
    const timer=setInterval(()=>tick(Date.now()),500)
    return ()=>clearInterval(timer)
  },[active])
  function save(next:Mini){edit(key(choice),JSON.stringify(next))}
  function start(){
    const at=Date.now()
    tick(at)
    save({deadline:at+25*60000,submitted:false,answers:['','','']})
  }
  const label=choice?'B':'A'
  return <details className="mini-theory" open={expanded} onToggle={e=>expand(e.currentTarget.open)}>
    <summary>Mini theory mock · {active?'in progress':'25 min'} · ungraded</summary>
    <p>Three questions, closed notes. Allow 7, 8 and 10 minutes. Your drafts save automatically. The clock continues if you leave. This practice never changes your grades or reveals the D26 paper.</p>
    {(saved[1]||choice===1)&&!active&&<div className="controls">{papers.map((_,i)=><button key={i} aria-pressed={choice===i} onClick={()=>select(i)}>Paper {i?'B':'A'}</button>)}</div>}
    {paper===null?<p role="alert">This paper could not be read. Check Backups and restore before continuing.</p>:!paper?<>
      {choice===0&&<p>{minutes>=25?'Use 25 of your '+minutes+' D24 review minutes. If you need the full 35-minute curvature exercise, schedule this paper separately.':'Only '+minutes+' D24 review minutes remain. Reserve a separate 25-minute slot.'}</p>}
      {choice===1&&<p>Use a separate 25-minute slot for this second attempt.</p>}
      <button onClick={start}>Start paper {label} · 25 min</button>
    </>:<>
      <div className="mini-clock"><b>Paper {label}</b><span role="timer">{active?Math.floor(remaining/60)+':'+String(remaining%60).padStart(2,'0')+' left':paper.submitted?'Submitted':'Time is up'}</span></div>
      {papers[choice].map(([prompt,answer],i)=><div key={i} className="mini-question">
        <p><b>{i+1}.</b> {prompt}</p>
        {active?<textarea aria-label={'Paper '+label+' answer '+(i+1)} rows={4} value={paper.answers[i]} onChange={e=>{
          if(Date.now()>=paper.deadline){tick(Date.now());return}
          const answers=paper.answers.slice()
          answers[i]=e.target.value
          save({...paper,answers})
        }}/>:<>
          <blockquote>{paper.answers[i]||'No answer recorded'}</blockquote>
          <details><summary>Compare reasoning · {i+1}</summary><p>{answer}</p></details>
        </>}
      </div>)}
      {active?<button onClick={()=>{
        if(confirm('Finish this mini mock and freeze all three answers?')&&Date.now()<paper.deadline)save({...paper,submitted:true})
        tick(Date.now())
      }}>Finish mini mock</button>:<>
        <p>Identify the first step you could not justify. Change a number or assumption and solve it again during targeted repair.</p>
        {choice===0&&saved[1]===undefined&&<button onClick={()=>select(1)}>Prepare a fresh paper B</button>}
      </>}
    </>}
  </details>
}
