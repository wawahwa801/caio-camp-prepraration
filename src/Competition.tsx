import {MiniTheory} from './MiniTheory'
import {days} from './course'
import {studyDays} from './studyOrder'
import {available,plannedMinutes,reviewMinutes} from './Planner'
import {marksLost,type Review} from './study'
import './competition.css'

type Check={title:string;question:string;reason:string;revisit:string}
const checks:Record<string,Check[]>={
  D19:[{
    title:'Before the text mock · vocabulary',
    question:'A word appears only in the validation messages. Can it influence the vocabulary or inverse document frequencies? Which messages must travel together?',
    reason:'Fit the vectorizer on training messages alone. A validation-only word has no column in that fitted vocabulary. Keep messages from the same template together, even when their wording differs.',
    revisit:'D18.3'
  }],
  D20:[{
    title:'Check the probability basics',
    question:'A loss is 0 or 2 with equal probability. Find its expectation and variance. Can you use a bound that assumes losses lie between 0 and 1 directly?',
    reason:'The mean is 1. Both squared deviations equal 1, so the variance is 1. Divide by 2 to use a unit-range bound and convert the resulting error tolerance back to the original scale.',
    revisit:'D04.P3'
  },{
    title:'Preview for D23 · subgroup errors · 10 min',
    question:'Two sites each have 100 rows, including 20 positives. Site A has 8 misses and 2 false alarms. Site B has 2 misses and 8 false alarms. Compare accuracy and false-negative rates. Which site needs attention if missing a positive is expensive?',
    reason:'Both sites get 90% right. Among actual positives, A misses 8/20 = 40% and B misses 2/20 = 10%. Investigate A first. In D23 keep the site or group key for evaluation and report both denominators.',
    revisit:'D09.1'
  }],
  D21:[{
    title:'Check conditioning before elimination',
    question:'Two independent fair switches light a lamp if either is on. Given that the lamp is lit, what is the chance the left switch is on? What if the right switch is known to be on too?',
    reason:'The surviving pairs are 01, 10 and 11. Two include the left switch, giving 2/3. Knowing the right switch is on leaves 01 and 11, giving 1/2. Conditioning on the shared effect makes the causes dependent.',
    revisit:'D04.3'
  }],
  D22:[{
    title:'Before the grid benchmark',
    question:'Two solvers report different paths of cost 12. What must agree before you compare expansion counts?',
    reason:'Verify both paths use legal moves and reach the same goal on the same grid. Check each cost against Dijkstra. Fix tie handling and define whether stale removals count. Equal-cost paths can differ.',
    revisit:'D08.1'
  }],
  D23:[{
    title:'Before starting · what counts as a new case?',
    question:'Two records from one device land in different folds. Does this estimate performance on a new device? What will you keep for subgroup analysis?',
    reason:'A familiar device can inflate the estimate. Split by device for unseen-device deployment, or by site for unseen sites. Keep IDs outside the feature matrix so you can audit misses within each held-out group.',
    revisit:'D20.4'
  }],
  D24:[{
    title:'Before attention · test the mask',
    question:'A sequence has four tokens. At the second position, which keys may receive weight in causal self-attention? Would a future score of zero remove that key?',
    reason:'Only the first two positions are available. A zero score still contributes exp(0) = 1. Mask later scores before softmax and check their weights are zero in every batch.',
    revisit:'D18.4'
  },{
    title:'Before the theory paper · check curvature',
    question:'Suppose a nonzero direction v satisfies Xv = 0. Does moving along v change the fitted values? What happens to curvature if all coefficients receive a positive squared penalty?',
    reason:'The fitted values stay fixed. For squared loss plus λ times the squared norm, the penalty adds 2λ‖v‖² to directional curvature. That is positive in every nonzero direction. Check which coefficients are actually penalized.',
    revisit:'D02.3'
  }]
}

type Props={day:string;values:Map<string,string>;edit:(key:string,value:string)=>void
  open:(id:string)=>void;review:(e:Review)=>void;queue:Review[]}

export function Competition({day,values,edit,open,review,queue}:Props){
  const calendar=studyDays(values)
  const fixed=calendar===days
  const minutes=reviewMinutes(day,values)
  const compact=plannedMinutes('D18',values)<=90
  const repairs=queue.filter(e=>e.problemId.startsWith('D26.')).sort((a,b)=>marksLost(b.grade)-marksLost(a.grade))
  return <>
    {day>='D24'&&<p className="final-path">
      <strong>Session {calendar.findIndex(d=>d.id===day)+1} of 27</strong>
      <span>{fixed?'D25 Repair → D26 Theory → D27 Readiness':'D26 Theory → D25 Repair → D27 Readiness'}</span>
      <small>Change the order in Choose day. Lesson IDs stay the same.</small>
    </p>}
    {compact&&(day==='D19'||day==='D24')&&<p className="camp-note">The short D18 plan skips {day==='D19'?'the sparse text lab D18.3':'the attention lab D18.4'}. Check the prerequisite below before relying on that skill.</p>}
    <div className="competition-tools">
      {checks[day]?.map(c=><details key={c.title}>
        <summary>{c.title}</summary>
        <p>{c.question}</p>
        <details><summary>Check reasoning</summary><p>{c.reason}</p></details>
        <button onClick={()=>open(c.revisit)}>Revisit {c.revisit}</button>
      </details>)}
      {day==='D24'&&<MiniTheory values={values} edit={edit} minutes={minutes}/>}
      {day==='D25'&&<>
        {fixed&&<p>{minutes>=60?'Use 60 review minutes for a fresh D25.4 proof before the mock.':'Schedule the optional D25.4 proof separately if you need another rehearsal.'}</p>}
        {available(day,values)<140&&<p className="camp-note">The required repairs need 140 minutes. Schedule the rebuild separately if possible. Reserve it on D27 only if you have at least 145 personal minutes there.</p>}
      </>}
      {day==='D26'&&<p className="camp-note">After submission, confirm the marks on each part. {fixed?'Use D27.3 for the most costly missed derivation.':'Bring the first unsupported step to D25 for a changed retest.'}</p>}
      {(day==='D25'||day==='D27')&&<details open={repairs.length>0}>
        <summary>Theory corrections · {repairs.length} pending</summary>
        {repairs.length===0?<p>No open D26 corrections. Check that you confirmed the paper’s marks, then use your error history.</p>:
          <><p>{day==='D25'?'Choose two mistakes. Change the inputs before reopening the solution.':'Select one derivation. Stop after 35 minutes and record the first step still in doubt.'}</p>
            {repairs.map(e=><button key={e.id} onClick={()=>review(e)}>{e.problemId} · {e.skill} · {marksLost(e.grade)} marks lost</button>)}
          </>}
      </details>}
    </div>
  </>
}
