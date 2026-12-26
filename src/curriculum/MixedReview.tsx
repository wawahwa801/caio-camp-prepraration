import {useState} from 'react'

type Round={question:string;solution:string;review:string}
const sets:Record<string,Round[]>={
  'D11-2':[
    {question:'A wildlife team has ten pictures of each animal. A random image split scores 98%. The team wants to identify species of animals it has never photographed. What should it measure before claiming success?',
     solution:'Keep every animal in a single split, including all crops. Fit any normalization on training animals and report results on held-out animals. The old split could reward recognizing a familiar animal. Check class counts after grouping.',
     review:'D06 · Splitting by the unit you will meet next'},
    {question:'The team has 90 deer images and 10 fox images in its new evaluation. It predicts deer for every image. Which two percentages communicate the failure most directly?',
     solution:'Accuracy is 90/100 = 90%. Fox recall is 0/10 = 0%. The model is useless for finding foxes despite its high overall score. If foxes are the goal, state that before choosing a threshold.',
     review:'D09 · Choosing the denominator'},
    {question:'One fox has score z = wx with x = −2 and w = 0. The model gives it a 0.5 probability of being a fox. Which way should w move under binary cross-entropy? Justify the sign without a formula first.',
     solution:'The fox score must rise. Multiplying a negative feature by a more negative weight raises the score. The slope is (0.5−1) × (−2) = 1. A descent step subtracts a positive number. A positive feature would reverse the answer.',
     review:'D02 and D10 · Following an error back to a weight'}
  ],
  'D25-2':[
    {question:'A delivery firm tests two schedules on the same five routes. Schedule A costs 4 on every route. B costs 2 on four routes and 14 on one. A manager calls B cheaper because it wins four times. Decide what you can defend.',
     solution:'A costs 20 in total and B costs 22. For an equally likely route the average costs are 4 and 4.4. B wins more often but costs more on average. Ask which objective matters and whether the five routes represent future demand.',
     review:'D22 · Expected cost and decision criteria'},
    {question:'An engineer says A is optimal because every schedule must pay a toll of 3. Identify exactly what the engineer has proved, assuming all other charges are nonnegative.',
     solution:'If the objective is mean cost and each route incurs that toll, the optimum lies between 3 and 4 inclusive. A supplies the upper bound. To establish optimality, rule out every feasible mean below 4. A lower bound of 3 leaves a gap.',
     review:'D01 and D13 · Direction of a bound'},
    {question:'The planner finds a route of cost 4. It discards a pending route that has cost 1 so far and is estimated to need another 4. What must be true about the estimate for this deletion to be justified?',
     solution:'You need a certified lower bound on the remaining cost. Then every completion costs at least 5. If the estimate could be too large, the route might cost 1 + 2 = 3. A typical travel time alone cannot prove safe pruning.',
     review:'D08 and D22 · Admissibility'}
  ],
  'D27-2':[
    {question:'Two microphones send readings to a detector. An engineer fits a mixture and reports membership weights of 0.7 and 0.3 for one reading. Should this reading count once, twice or fractionally when updating the two means?',
     solution:'Count it once overall. Give 0.7 of a count to the first group and 0.3 to the second. For a reading of 10, add 7 and 3 to the respective numerators. Divide each group’s sum by its own effective count.',
     review:'D14 · Soft assignments'},
    {question:'A second report contains two weights of 0.7 and 0.3, this time for selecting between two time positions in a live transcript. The second position is in the future. The values are 10 and 20. What should be returned?',
     solution:'The future position must be excluded. The only visible position receives weight one, returning 10. The unmasked answer 13 uses future evidence. Replacing the future value by zero would give 7 and still leave the wrong weight on the visible position.',
     review:'D18 and D24 · Masking before normalization'},
    {question:'A researcher tests 50 versions of this detector, keeps the highest score, and reports the same score as a final estimate. What would you freeze, and which observations would you use next?',
     solution:'Freeze the chosen settings, vocabulary, processing steps and metric. Evaluate once on independent recordings from new sessions or speakers matching deployment. Selecting the maximum can reward sampling noise. A guarantee for one prespecified model does not cover an unrestricted search using those same observations.',
     review:'D09 and D20 · Model selection and generalization'}
  ]
}

export function MixedReview({anchor,cases}:{anchor:string;cases:Map<string,number>}){
  const [index,setIndex]=useState(()=>cases.get(anchor)??0)
  function move(next:number){cases.set(anchor,next);setIndex(next)}
  const rounds=sets[anchor]
  if(!rounds)return null
  const current=rounds[index]
  return <details className="mixed-review reasoning">
    <summary>Mixed practice · Choose the method yourself</summary>
    <p>Work aloud or on paper. Name the assumption behind each decision before checking it. These three cases are ungraded.</p>
    <div aria-live="polite" aria-atomic="true">
      <strong>Case {index+1} of {rounds.length}</strong>
      <p>{current.question}</p>
    </div>
    <details key={index}>
      <summary>Check the decision</summary>
      <p>{current.solution}</p>
      <small>Review if needed · {current.review}</small>
    </details>
    <div className="controls">
      <button disabled={index===0} onClick={()=>move(index-1)}>Previous case</button>
      <button onClick={()=>move((index+1)%rounds.length)}>{index+1===rounds.length?'Start again':'Next case'}</button>
    </div>
  </details>
}
