import {Fragment} from 'react'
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
import {LessonText} from '../LessonText'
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
  const target=document.getElementById(anchor)
  if(!target) return
  if(target instanceof HTMLDetailsElement)target.open=true
  const focus=target.matches('[tabindex]')?target:target.querySelector<HTMLElement>('h2,summary')
  focus?.focus({preventScroll:true})
  target.scrollIntoView({block:'start'})
}

// Break at a change of question, keeping the argument and practice on the same page.
const transitions:Record<string,Record<number,string>>={
  'D02-1':{2:'How do several trips contribute?',4:'What changes when the target is a class?'},
  'D02-2':{2:'When can a local minimum settle the question?'},
  'D03-2':{4:'A smaller problem with a known answer',7:'One multiplier for each training example'},
  'D03-3':{2:'How do we compare settings fairly?'},
  'D04-2':{3:'What if the common cause is hidden?'},
  'D05-3':{2:'What changes at validation time?'},
  'D06-1':{1:'Which rows may teach us the missing value?',2:'How do the columns meet again?'},
  'D08-1':{1:'Which route comes out first?',2:'Why can we trust a popped state?',4:'How do we reproduce the trace?'},
  'D08-2':{1:'From skipping moves to ruling out values'},
  'D09-1':{3:'Which errors appear as the threshold falls?'},
  'D10-2':{3:'How does a hidden unit receive credit?'},
  'D14-2':{3:'Where does the exponential come from?'},
  'D14-4':{2:'What if the best direction is tilted?'},
  'D20-1':{3:'How much evidence is enough?'},
  'D20-2':{2:'Can a perfect ranking still give poor probabilities?'},
  'D21-1':{3:'When can an observation change the answer?'},
  'D22-2':{2:'Finding a better route and checking that it works'},
  'D24-2':{1:'What can a model learn by rebuilding a reading history?',2:'What would make the ranking more reliable?',4:'Who benefits from the recommendations?'}
}

import {memo} from 'react'
function LessonSection({section,hidden,controls}:{section:Section;hidden:boolean;controls:DemoControls}){
  const {anchor,title,requires,introduction,lesson,example,practice}=section
  const entry=readiness[anchor as keyof typeof readiness]
  const code=demos[anchor as keyof typeof demos]
  return <section id={anchor} className="chapter" hidden={hidden}>
    <h2 tabIndex={-1}>{title}</h2>
    <details className="prerequisite" key={'start-'+anchor}>
      <summary>Builds on {requires} · Quick refresher</summary>
      <p>{entry.question}</p>
      <details><summary>Work it out</summary><p>{entry.reason}</p></details>
    </details>
    <div className="topic-intro">
      <h3>{introduction.heading}</h3>
      {introduction.paragraphs.map((text,i)=><p key={i}><LessonText text={text}/></p>)}
      <IntroGraphic anchor={anchor}/>
      <div className="topic-check">
        <p><b>Quick check</b>　{introduction.question}</p>
        <details>
          <summary>Show reasoning</summary>
          <p><LessonText text={introduction.answer}/></p>
        </details>
      </div>
    </div>
    <h3>{section.heading}</h3>
    {lesson.split('\n\n').map((paragraph,index)=><Fragment key={index}>
      {transitions[anchor]?.[index]&&<h4>{transitions[anchor][index]}</h4>}
      <p><LessonText text={paragraph}/></p>
    </Fragment>)}
    <p className="worked-step"><b>Worked example</b><LessonText text={example}/></p>
    <Diagram anchor={anchor}/>
    {anchor!=='D03-2'&&<Illustration anchor={anchor}/>}
    <Explorer anchor={anchor}/>
    {anchor==='D14-3'&&<ClusterPlots/>}
    {traces[anchor]&&<details><summary>Check the trace</summary><pre>{traces[anchor]}</pre></details>}
    {code&&<CodeBlock anchor={anchor} code={code} controls={controls}/>}
    <p className="practice-step"><b>Try it</b><LessonText text={practice}/></p>
    <details className="practice-check">
      <summary>Check your approach</summary>
      <p><LessonText text={section.check}/></p>
      {anchor==='D03-2'&&<Illustration anchor={anchor}/>}
    </details>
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
