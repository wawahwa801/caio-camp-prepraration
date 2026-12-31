import {useState} from 'react'
import {LessonText} from './LessonText'
import {PythonExample} from './PythonEditor'
import {solutionSteps} from './solutionSteps'
import './solution.css'

export function WorkedSolution({text,mistake}:{text:string;mistake:string}){
  const [wrap,setWrap]=useState(true)
  const steps=solutionSteps(text)
  return <div className="worked-solution" data-wrap={wrap}>
    {steps.some(step=>step.code)&&<label className="solution-wrap">
      <input type="checkbox" checked={wrap} onChange={e=>setWrap(e.target.checked)}/>
      Wrap long lines of code
    </label>}
    <ol aria-label="Solution steps">
      {steps.map(({explanation,code},index)=><li key={index}>
        <p><LessonText text={explanation}/></p>
        {code&&<pre tabIndex={0} aria-label="Python example"><PythonExample code={code}/></pre>}
      </li>)}
    </ol>
    <p className="solution-caution"><strong>Common mistake</strong> <LessonText text={mistake}/></p>
  </div>
}
