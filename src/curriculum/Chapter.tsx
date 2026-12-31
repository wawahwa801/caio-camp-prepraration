import {Fragment,memo,useState} from 'react'
import {DecisionLab} from './DecisionLab'
import {MixedReview} from './MixedReview'
import {Mastery} from './Mastery'
import {Reasoning} from './Reasoning'
import {Priority,units} from './priority/Priority'
import {Breadth,modules} from './breadth/Breadth'
import {Stage,topics} from './stage/Stage'
import {Explorer} from "./Explorers"
import {IntroGraphic} from './IntroGraphic'
import {Diagram} from './Diagrams'
import {CodeBlock,Illustration,type DemoControls} from './TeachingBlocks'
import {Passage} from '../StudyTools'
import type {Highlight} from '../study'
import inventory from './inventory.json'
import readiness from './readiness.json'
import demos from './demos.json'
import partitions from './partitions.json'

function ClusterPlots(){
  return <figure className="cluster-plots" style={{margin:0}}>
    <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,150px),1fr))'}}>
      {Object.entries(partitions.labels).map(([name,labels])=>
        <div key={name}>{name}
          <svg viewBox="-2 -3.7 5.2 5.7" role="img" aria-label={name+' partition of two crescents'}>
            {partitions.rows.map(([x,y],i)=>labels[i]===0
              ? <circle key={i} cx={x} cy={-y} r=".055" fill="#74d9ed"/>
              : <rect key={i} x={x-.055} y={-y-.055} width=".11" height=".11" fill={labels[i]<0?'white':'#f7b360'}/>)}
          </svg>
        </div>)}
    </div>
    <figcaption>Each plot uses the same standardized coordinates. Circles and squares distinguish groups within each plot. K-means and the mixture assign all 161 points. DBSCAN follows both crescents and leaves the isolated white point as noise.</figcaption>
  </figure>
}

const traces:Record<string,string>={
  'D02-2': 'Loss by (w,b)\n         w=1   2   3\nb= 1       2   1   2\nb= 0       1   0   1\nb=−1       2   1   2',
  'D03-1':'negative    plane    positive\n    −         │         +\n    │         │         │\nx₁ 0.5        1        1.5',
  'D14-1':'Initial    0  2 │ 3       9\nUpdate 1   0  2   3 │     9\nUpdate 2   0  2   3   │   9',
  'D14-2':'Machine A only. Subscripts label E-steps.\nFor machine B use 1 minus the same step’s r.\n x     r₁     xr₁      r₂     xr₂\n 0   .8808   .0000   .8546   .0000\n 1   .7311   .7311   .7333   .7333\n 4   .1192   .4768   .2197   .8789\n 5   .0474   .2371   .1164   .5821\nMeans after each M-step\n1   .81249   3.85097\n2  1.14044   3.76013',
  'D14-4':'           (0,1)\n             ↑\n(−2,0) ←─────┼─────→ (2,0)\n             ↓\n           (0,−1)',
  'D21-2':'time   predict    weighted    mass\n 1     .50 .50   .40 .10     .50\n 2     .65 .35   .52 .07     .59'
}
export const chapterFor=(day:string)=>inventory[day as keyof typeof inventory]
export type Section=ReturnType<typeof chapterFor>['blocks'][number]
export function matchConcept(day:string,term:string){
  const unit=term&&units.find(u=>u.anchor.startsWith(day+'-')&&u.title.toLowerCase().includes(term))
  if(unit)return {...chapterFor(day).blocks.find(s=>unit.anchor.startsWith(s.anchor+'-'))!,anchor:unit.anchor,title:unit.title}
  const extra=term&&chapterFor(day).blocks.find(s=>modules[s.anchor]?.[0].toLowerCase().includes(term))
  if(extra)return {...extra,anchor:extra.anchor+'-more',title:modules[extra.anchor][0]}
  return term?chapterFor(day).blocks.find(s=>[s.title,...s.topics,topics[s.anchor]??''].some(t=>t.toLowerCase().includes(term))):undefined
}

export function reveal(anchor:string){
  let target=document.getElementById(anchor)
  if(!target&&anchor.endsWith('-passage-example')){
    const container=document.getElementById('worked-'+anchor.slice(0,-'-passage-example'.length)+'-answer')
    container?.parentElement?.querySelector<HTMLButtonElement>('.worked-skip[aria-expanded=false]')?.click()
    if(container)requestAnimationFrame(()=>{if(document.getElementById(anchor))reveal(anchor)})
  }
  if(!target) return
  for(let el:HTMLElement|null=target;el;el=el.parentElement)if(el instanceof HTMLDetailsElement)el.open=true
  if(target.dataset.block)target.tabIndex=-1
  const focus=target.matches('[tabindex]')?target:target.querySelector<HTMLElement>('h2,summary')
  focus?.focus({preventScroll:true})
  target.scrollIntoView({block:'start'})
}

// Ungraded, in-session decisions survive a visit to Notes. They never enter the study journal.
function WorkedStep({section,answers,readThrough,part}:{part:(name:string,text:string)=>React.ReactNode;section:Section;answers:Map<string,number>;readThrough:boolean}){
  const {anchor,prediction,example}=section
  const key='worked-'+anchor
  const [choice,setChoice]=useState(()=>answers.get(key))
  const visible=choice!==undefined||readThrough
  const correct=choice===prediction.correct
  function choose(index?:number){
    if(index===undefined)answers.delete(key)
    else answers.set(key,index)
    setChoice(index)
  }
  return <>
    <p className="worked-step" id={key}><b>Worked example</b>{part('predict',prediction.question)}</p>
    <div className="worked-decision" role="group" aria-labelledby={key}>
      <div className="worked-options">
        {prediction.options.map((text,index)=><button key={index} type="button" aria-pressed={choice===index}
          onClick={()=>choose(index)}>{text}</button>)}
        {!readThrough&&<button type="button" className="worked-skip" aria-expanded={visible}
          aria-controls={key+'-answer'} onClick={()=>choose(visible?undefined:-1)}>{visible?'Try again':'Show steps'}</button>}
      </div>
      <div id={key+'-answer'} aria-live="polite" aria-atomic="true">
        {visible&&<>
          {choice!==undefined&&choice>=0&&<p className={correct?'step-correct':'step-repair'}>
            {correct?'Correct. ':prediction.repair+' '}<b>{prediction.options[prediction.correct]}</b>
          </p>}
          <p>{part('example',example)}</p>
        </>}
      </div>
    </div>
  </>
}
function LessonSection({section,hidden,controls,readThrough,quotes}:{quotes:Highlight[];section:Section;hidden:boolean;controls:DemoControls;readThrough:boolean}){
  const {anchor,title,requires,introduction,lesson,practice}=section
  const part=(name:string,text:string)=><Passage inline block={anchor+'-'+name} id={anchor+'-passage-'+name} text={text} quotes={quotes}/>
  const signposts=section.signposts
  const entry=readiness[anchor as keyof typeof readiness]
  const code=demos[anchor as keyof typeof demos]
  return <section id={anchor} className="chapter" hidden={hidden}>
    <h2 tabIndex={-1}>{title}</h2>
    <details className="prerequisite" key={'start-'+anchor}>
      <summary>Builds on {requires} · Quick refresher</summary>
      <p>{part('prerequisite',entry.question)}</p>
      <details><summary>Work it out</summary><p>{part('reason',entry.reason)}</p></details>
    </details>
    <div className="topic-intro">
      <h3>{part('heading',introduction.heading)}</h3>
      {introduction.paragraphs.map((text,i)=><p key={i}>{part('intro-'+i,text)}</p>)}
      <IntroGraphic anchor={anchor}/>
      <div className="topic-check">
        <p><b>Quick check</b>　{part('quick',introduction.question)}</p>
        <details>
          <summary>Show reasoning</summary>
          <p>{part('answer',introduction.answer)}</p>
        </details>
      </div>
    </div>
    <h3>{part('method',section.heading)}</h3>
    {lesson.split('\n\n').map((paragraph,index)=><Fragment key={index}>
      {signposts[index]&&<h4>{part('sign-'+index,signposts[index])}</h4>}
      <p>{part('text-'+index,paragraph)}</p>
    </Fragment>)}
    <WorkedStep part={part} key={anchor} section={section} answers={controls.cases} readThrough={readThrough}/>
    <Diagram anchor={anchor}/>
    {anchor!=='D03-2'&&<Illustration anchor={anchor}/>}
    <Explorer anchor={anchor}/>
    {anchor==='D13-2'&&<InteractionDemo/>}
    {anchor==='D14-3'&&<ClusterPlots/>}
    {traces[anchor]&&<details><summary>Check the trace</summary><pre>{traces[anchor]}</pre></details>}
    {code&&<CodeBlock anchor={anchor} code={code} controls={controls}/>}
    <p className="practice-step"><b>Try it</b>{part('practice',practice)}</p>
    <details className="practice-hint">
      <summary>Get a starting hint</summary>
      <p>{section.practiceHint}</p>
    </details>
    <details className="practice-check">
      <summary>Check your approach</summary>
      <p>{part('check',section.check)}</p>
      {anchor==='D03-2'&&<Illustration anchor={anchor}/>}
    </details>
    {anchor==='D02-2'&&<div className="practice-step">
      <b>Before the D26 proofs</b>
      <p>{part('curvature','Two coefficients enter a prediction only through their sum. Move by (1, −1). Does the fit change? What happens if the objective adds λ times the squared length of the coefficient vector?')}</p>
      <details><summary>Check the flat direction</summary>
        <p>{part('curvature-proof','The sum stays fixed. The loss cannot choose between (2, 0) and (1, 1). Their squared lengths are 4 and 2, so a positive penalty prefers the second. More generally, the squared-loss curvature in direction v is proportional to ‖Xv‖². A positive penalty adds 2λ‖v‖², making it positive for every nonzero direction when all coefficients are penalized.')}</p>
      </details>
    </div>}
    {anchor==='D04-2'&&<div className="practice-step">
      <b>Before D21 · Two causes, one observation</b>
      <p>{part('collider','Independent fair switches A and B light a lamp if either is on. Given that the lamp is lit, how likely is A to be on? Now someone tells you B is on. Revise your answer.')}</p>
      <details><summary>List the surviving cases</summary>
        <p>{part('collider-proof','Light rules out 00, leaving 01, 10 and 11 equally likely. A is on in two of three. Knowing B is on leaves 01 and 11, reducing the probability to one half. The lamp is a collider because both arrows enter it. Conditioning on their shared effect makes the two independent causes informative about each other.')}</p>
      </details>
    </div>}
    <div className="carry-forward">{part('bridge',section.bridge)}</div>
    <DecisionLab anchor={anchor}/>
    <Mastery key={'mastery-'+anchor} anchor={anchor}/>
    <MixedReview cases={controls.cases} key={'mix-'+anchor} anchor={anchor}/>
    <Stage anchor={anchor} controls={controls}/>
    <Reasoning key={anchor} anchor={anchor}/>
    <Breadth anchor={anchor} controls={controls}/>
    <Priority anchor={anchor}/>
  </section>
}
export const TeachingStep=memo(LessonSection)

function InteractionDemo(){
  const [extra,setExtra]=useState(6)
  const rows:[string,number][]=[['Dry, off peak',10],['Rain, off peak',12],['Dry, peak',15],['Rain, peak',17+extra]]
  return <figure className="interaction-demo">
    <figcaption>How much does rain cost at rush hour?</figcaption>
    <label>Extra delay when both conditions hold
      <input type="range" min="0" max="12" step="1" value={extra} onChange={e=>setExtra(Number(e.target.value))}/>
    </label>
    {rows.map(([label,n])=><div className="delay-row" key={label}>
      <span>{label}</span><span className="delay-track"><span style={{width:n/29*100+'%'}}/></span><b>{n} min</b>
    </div>)}
    <p aria-live="polite">{17+extra} minutes with both conditions. Rain adds 2 minutes off peak and {2+extra} at peak. {extra===0?'The additive model fits all four trips.':'The additive model misses the extra '+extra+' minutes.'}</p>
  </figure>
}
