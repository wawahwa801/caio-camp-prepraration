import {CsvPreview} from './CsvPreview'
import {useEffect,useRef,useState} from 'react'
import {request,stopRun} from './Runner'
import {PythonEditor} from './PythonEditor'

const brief:Record<string,[string,string,string]>={
 D12:['Regression warm-up','warmup','Build a median baseline then compare a linear pipeline on chronological folds.'],
 D19:['Image classification','images','Classify synthetic 8 × 8 grayscale strips. Columns p0…p63 are row-major pixels from 0 to 255. Labels are 0 horizontal and 1 vertical. Split 96 training images before fitting class means. Save centroids.npy with shape (2,64), reload and classify the 24 test images by nearest mean. Output ID,label in template order. Report validation accuracy and one failure mode.'],
 D23:['Delivery challenge','trip-paper','Compare a linear and a tree pipeline on expanding windows. Diagnose residuals and reproduce the final export.'],
 D26:['Fresh written set','written','Show all assumptions and intermediate steps.']
}
const starter=`import pandas as pd
import numpy as np
train = pd.read_csv('train.csv')
test = pd.read_csv('test.csv')
out = pd.read_csv('sample_submission.csv')
assert test.ID.equals(out.ID)
print(train.shape, test.shape, train.columns)
# Fit using training rows only. Fill out in template order.
# out.to_csv('submission.csv', index=False)`
export type Paper={day:string;edition?:number;solutions?:string[];deadline:number;finished?:number;questions:string[];rubric:string[];answer:string;source:string;output?:string;csv?:string;checkpoint?:string;score?:number;submittedCode?:string}
export function papers(values:Map<string,string>){
 return Array.from(values).filter(([k])=>k.startsWith('v1/variant/')).map(([,v])=>JSON.parse(v) as Paper).sort((a,b)=>b.deadline-a.deadline)
}
function questions(day:string,n:number){
 const intro=brief[day][2]
 if(day==='D26')return [
 'Differentiate (w − '+n+')² + w², locate the minimum and check curvature.',
 'Among '+(10*n)+' readings, '+n+' are faults. All faults and 3 normal readings trigger an alert. Reverse the conditioning and quantify false alarms.',
 'Give an explicit feature map for K(x,z) = ('+n+' + xz)². Prove it is positive semidefinite.',
 'S→G costs '+(n+4)+', S→A costs 1 and A→G costs '+n+'. Compare BFS and uniform cost. Give an admissible heuristic and justify it.',
 'A classifier has '+(n+4)+' true positives, 3 false positives and 2 misses. Compute precision, recall and F1. Defend a threshold change if misses cost ten times as much.',
 'A new device doubles every measured distance and drops one in '+n+' observations. Design a test for robustness of an RBF classifier. Derive a compensating kernel scale, discuss missingness and propose a leakage-free split.'
 ]
 return [intro,...(day==='D19'?[]:['Predict minutes for T1 through T8 in ID,minutes format, range 5–90. Training includes day, km and district. The post-arrival signature column is withheld to avoid leakage. Handle missing distances and new districts.']), 'Record a baseline, validation choices, error analysis, reproducibility steps and one risk to an affected group.']
}
type Props={values:Map<string,string>;edit:(k:string,v:string)=>void}
export function VariantMenu({day,values,edit,open,busy}:Props&{day:string;busy:boolean;open:(p:Paper)=>void}){
 const history=papers(values).filter(p=>p.day===day)
 const minutes=['D19','D26'].includes(day)?300:270
 const seen='v1/seen/'+day
 const [label,set]=useState('')
 const ids=values.get(seen)?.split('\n')??[]
 return <details className="variant-menu" key={day}><summary>Alternative practice and seen tasks</summary>
 {['D13','D26'].includes(day)&&<><p>Use a fresh official paper first. Record only a public task identifier after seeing it. Opening the Question Bank records no result.</p>
 <label>Official task ID<input maxLength={60} value={label} onChange={e=>set(e.target.value)}/></label>
 <button disabled={!label.trim()||ids.includes(label.trim())} onClick={()=>{edit(seen,[...ids,label.trim()].join('\n'));set('')}}>Mark seen</button>
 <p>Seen · {ids.join(', ')||'none'}</p></>}
 {brief[day]&&<><p>{brief[day][0]} · {minutes} min · {minutes===300?'full':'shortened'} · separate local attempt. Original grades stay unchanged.</p>
 <button disabled={busy} onClick={()=>{
   if(!confirm('Start '+minutes+' minutes now? Your deadline continues across reloads.'))return
   const edition=history.length+1
   const written=day==='D26'?writtenPaper(edition):undefined
   const next:Paper={day,edition,solutions:written?.map(pair=>pair[1]),deadline:Date.now()+minutes*60000,questions:written?.map(pair=>pair[0])??questions(day,history.length+3),answer:'',source:day==='D26'?'':starter,
    rubric:day==='D26'?['Correct derivations','Verified calculations','Justified assumptions','Failure analysis']:['Valid split and baseline','Controlled comparison','Reproducible output','Risk and limitations']}
   edit(key(next),JSON.stringify(next));open(next)
 }}>Start {brief[day][0]}</button>
 {history.map((p,i)=><button key={p.deadline} disabled={busy} onClick={()=>open(p)}>Review {brief[day][0]} #{history.length-i} · {p.questions.length} tasks seen</button>)}</>}
 </details>
}
const key=(p:Paper)=>'v1/variant/'+p.day+'/'+p.deadline
export function Variant({paper,edit,exit}:{paper:Paper;edit:Props['edit'];exit:()=>void}){
 const ref=useRef(paper)
 const [now,time]=useState(Date.now()),[busy,set]=useState(false)
 const [notice,report]=useState('')
 const p=ref.current,[title,project]=brief[p.day]
 function save(fields:Partial<Paper>){
  ref.current={...ref.current,...fields}
  edit(key(p),JSON.stringify(ref.current))
 }
 function finish(){
  if(ref.current.finished)return
  if(project!=='written')void stopRun()
  save({finished:Math.min(Date.now(),p.deadline)})
 }
 useEffect(()=>{
  if(p.finished)return
  const tick=()=>{time(Date.now());if(Date.now()>=p.deadline)finish()}
  tick()
  const t=setInterval(tick,500)
  return ()=>clearInterval(t)
 },[p.finished])
 async function run(){
  set(true)
  try{
   const r=await request({project,edition:p.edition,action:p.finished?'variant-score':'run',source:p.finished?p.csv:p.source,mode:'quick',simulation:!p.finished,deadline:p.deadline})
   if(p.finished){if(r.holdout!==undefined)save({score:r.holdout});else report(r.message??'Scoring failed')}
   else if(!ref.current.finished&&Date.now()<p.deadline)save({output:((r.output??'')+' '+(r.message??'')).trim()||r.status,...(r.status==='ok'&&r.csv?{csv:r.csv,checkpoint:r.checkpoint,submittedCode:p.source}:{})})
  }finally{set(false)}
 }
 return <main className="mock-session">
 <h1>{p.day} · {title}</h1>
 {!p.finished&&<p role="timer">Seconds remaining · {Math.max(0,Math.ceil((p.deadline-now)/1000))}</p>}
 <ol>{p.questions.map(q=><li key={q}>{q}</li>)}</ol>
 {p.edition&&<p>Practice edition {p.edition} · {project==='written'?'Five rotating question families in new practice. Use an unseen official paper for a fresh benchmark.':'Repeat runs use the same data within this attempt. Later editions may share rows or patterns. Avoid ID shortcuts and use an unseen official task to measure transfer.'}</p>}
 <label>Attempt report<textarea readOnly={!!p.finished} value={p.answer} onChange={e=>{if(Date.now()<p.deadline)save({answer:e.target.value})}}/></label>
 {project!=='written'&&<>
 <PythonEditor className="code" aria-label="Variant Python" value={p.source} readOnly={!!p.finished} onChange={e=>{if(Date.now()<p.deadline)save({source:e.target.value})}}/>
 {!p.finished&&<button disabled={busy} onClick={run}>Run variant</button>}
 {busy&&!p.finished&&<button onClick={()=>void stopRun()}>Stop variant</button>}
 <pre>{p.output}</pre>
 {p.csv&&<><p>Last valid submission retained. {p.submittedCode!==p.source&&'Current code differs from the submitted run.'}</p>
 <CsvPreview csv={p.csv}/><a href={'data:text/csv;charset=utf-8,'+encodeURIComponent(p.csv)} download="submission.csv">Submission CSV</a>
 <a href={'data:text/plain;charset=utf-8,'+encodeURIComponent(p.submittedCode!)} download="submitted.py">Submitted script</a>
 {p.checkpoint&&<a href={'data:application/octet-stream;base64,'+p.checkpoint} download="centroids.npy">Image checkpoint</a>}
 {p.finished&&<button disabled={busy} onClick={run}>Score frozen submission</button>}</>}
 {p.score!==undefined&&<p>{project==='images'?'Accuracy':'MAE in minutes'} · {p.score.toFixed(4)}</p>}{notice}</>}
 {p.finished?<><h3>Frozen attempt · self-review</h3><ol>{p.rubric.map(r=><li key={r}>{r}</li>)}</ol>
 {project==='written'&&<details><summary>Compare reasoning after submission</summary>
 {p.solutions?<ol>{p.solutions.map((s,i)=><li key={i}>{s}</li>)}</ol>:(() => {
  const n=Number(p.questions[0].match(/− (\d+)/)?.[1])
  return <ol><li>Set 4w − {2*n} to zero. The minimum is {n/2} because the second derivative is 4.</li>
  <li>Fault given alert is {n}/{n+3}. The false-positive rate among normal readings is 3/{9*n}.</li>
  <li>Use features [{n}, √{2*n} x, x²]. Their dot product gives the kernel. Every Gram quadratic form is a squared norm.</li>
  <li>BFS takes one edge for cost {n+4}. Uniform cost takes two for {n+1}. Zero is an admissible lower bound.</li>
  <li>Precision {n+4}/{n+7}, recall {n+4}/{n+6}, F1 {2*n+8}/{2*n+13}. Compare ten times misses plus false positives on validation data.</li>
  <li>Doubling distances quadruples squared distances. Divide γ by four. Hold out entire devices, compare missingness across conditions and fit imputation only on training rows.</li></ol>
 })()}</details>}
 <button disabled={busy} onClick={exit}>Return to guide</button></>:<button onClick={()=>{if(confirm('Freeze this attempt now?'))finish()}}>Submit variant</button>}
 </main>
}

// Store each new prompt and its matching solution with the paper so that an
// archived retake remains reviewable even after the authoring rules change.
function writtenPaper(edition:number):[string,string][]|undefined{
 const n=edition+2
 if(edition%5===4)return [
  ['A regression has residuals −2, 0, 2, 4. The sum of squared target deviations is 20. Compare MAE, MSE and R². Which residual matters most to MSE?',
   'MAE = 8/4 = 2, MSE = 24/4 = 6 and R² = 1 − 24/20 = −.2. The final residual contributes 16/24 of the squared error.'],
  ['A detector catches 90% of faults and flags 10% of good parts. Prevalence falls from .5 to .1. Compute precision twice and explain the change.',
   'The initial posterior is .45/(.45+.05)=.9. It drops to .09/(.09+.09)=.5. The larger pool of good parts supplies more false alarms per true alert.'],
  ['Show why a nearest-neighbor prediction can change when one coordinate is rescaled. Give two points and a query. Explain where a scaler must be fitted.',
   'At the origin compare (2,0) and (0,3) with opposite labels. Doubling the first coordinate makes their distances 4 and 3. Fit a scaler on training rows within each fold.'],
  ['A graph has edges S→G at 8, S→B at 2 and B→G at 3. Compare greedy search and A* using exact remaining costs. State when to test for a goal.',
   'On pop, greedy selects G at 8 since its remaining cost is zero. A* selects B with priority 5 and improves G to 5. Testing on generation would miss this improvement.'],
  ['A one-step policy ends for 4 or chooses a fair draw of 0 or 10. Compare expected value and the probability of earning below 3. When could preferences reverse?',
   'The draw has mean 5 with a half chance of missing the floor. Stopping has mean 4 and zero chance of missing. A hard minimum reward favors stopping.'],
  ['A classifier recognizes the hospital printed in an image corner. Plan a split, baseline, ablation and deployment check for a new hospital.',
   'Separate sites and repeated patients. Compare a site-only baseline, remove the corner identically across splits and compare class recall at fixed specificity. Test once at a later unseen site.']
 ]
 if(edition%5===0)return [
  ['Prove the sum of two positive semidefinite kernels is a kernel. Is their difference always safe?',
   'Add the two nonnegative quadratic forms. Subtracting constant kernel 2 from constant kernel 1 yields a negative diagonal.'],
  ['You know P and the rules P implies Q and Q and R imply S. Compare forward and backward chaining for S. Could adding S alone establish R?',
   'Forward obtains Q then stops. Backward needs Q and R, with R missing. Setting P,Q,S true and R false satisfies both rules.'],
  ['Choose a threshold when false negatives cost 9 and false positives cost 1. Prove the decision for calibrated probability p and discuss ties.',
   'Compare 9p with 1−p. Predict positive above .1. Either choice minimizes cost at .1. Calibration must hold for the deployment population.'],
  ['The gradient of a scalar quadratic is 4w. Show what happens to gradient descent at learning rates .25, .5 and .6 from w=1.',
   'Each step multiplies by 1−4η. The factors 0, −1 and −1.4 produce one-step convergence, oscillation and divergence.'],
  ['A softmax classifier returns the same distribution at every input. Design a two-example test to distinguish constant features from a frozen head.',
   'Choose different labels, inspect the two feature vectors and compare the head gradient and parameter values across one update. Distinct features with nonzero gradient and unchanged parameters suggest a missing update.'],
  ['A time series has weekly seasonality and labels arrive two days late. Design a rolling evaluation and explain a leakage check.',
   'Use a weekly lag baseline. For origin t include only labels available through t−2 and fit preprocessing within that window. Change future rows and verify forecasts for earlier origins remain fixed.']
 ]
 if(edition%5===1)return undefined
 if(edition%5===2)return [
  [`Minimize (x − ${n})² + (y − 1)² subject to x + y = ${n}. Derive the optimum, justify uniqueness and interpret the displacement geometrically.`,
   `Substitute y = ${n} − x. The derivative is 4x − ${4*n-2} and curvature is 4. The optimum is (${n-.5}, 0.5). Both coordinates decrease by 0.5 from the unconstrained minimum, perpendicular to the line.`],
  ['A fair coin and a double-headed coin are equally likely. Choose once and observe two heads. Predict the third toss. Would independently choosing a coin each toss change your answer?',
   'The likelihoods are 1/4 and 1. The posterior probability of the double-headed coin is 4/5. The predictive probability is 4/5 + 1/10 = 9/10. Redrawing independently gives 3/4. The shared hidden coin induces dependence.'],
  ['Can K(x,z) = (x − z)² be a kernel on the real line? Give a finite witness. Explain why the squared distance derived from a valid kernel need not itself be a kernel.',
   'At 0 and 1 the Gram matrix has zero diagonal and off-diagonal ones. The vector (1,−1) gives quadratic form −2. Distances from the ordinary linear kernel already yield this counterexample.'],
  ['Three jobs A,B,C have domains {1,2}, {1,2}, {1,2,3}. Slots must differ. Trace pairwise arc consistency and compare it with a global all-different constraint. Count solutions and explain the difference.',
   'Every value has support on every individual edge. Pairwise propagation deletes nothing. A and B jointly occupy slots 1 and 2, forcing C to 3. Two permutations remain. Local support need not be jointly consistent.'],
  ['Two validation groups have 9/10 and 45/90 correct predictions. Compare pooled accuracy with equally weighted group accuracy. Estimate deployment accuracy if the smaller group makes up 80% of future rows. State the assumption.',
   'Pooled accuracy is 54%. The equal-group mean is 70%. With stable within-group accuracies the future mixture gives 0.8 × 0.9 + 0.2 × 0.5 = 82%. Check uncertainty in the group of ten before acting.'],
  ['A hospital records several visits per patient. A future clinic has different devices and no repeat patients. Design an evaluation for a classifier using imputation and a learned embedding. Include a baseline, two leakage tests, an ablation and a harm measure.',
   'Hold out a later clinic and exclude training patients from evaluation. Fit both transformations within grouped training folds. Audit duplicate IDs and post-outcome fields. Compare with a simple clinical baseline and a model without embeddings on identical rows. Report false negatives by device with group counts and uncertainty.']
 ]
 return [
  [`For L(w) = ${n}w²/2, derive every constant positive gradient step size that converges from all starting points. Explain the boundary and give a step that reaches zero in one update.`,
   `Each update multiplies w by 1 − ${n}η. Its absolute value is below one exactly for 0 < η < 2/${n}. At the upper boundary the sign alternates. η = 1/${n} reaches zero immediately.`],
  ['Two independent binary causes each have probability 1/2. An alarm fires if either occurs. Given the alarm, compute the first cause probability before and after learning the second cause occurred. Draw the graph and explain the change.',
   'The graph is A → alarm ← B. Three equally probable states survive. Two contain A, giving 2/3. Given B, the alarm adds no information and the probability becomes 1/2. Conditioning on a collider can induce dependence.'],
  ['Prove that the pointwise product of two kernels with finite feature maps is a valid kernel. Give the feature dimension and illustrate with K₁ = 1 + xz and K₂ = xz.',
   'Use all pairwise products of feature coordinates, dimension d₁d₂. Their inner product factors into the two kernels. Here (x,x²) works. The resulting Gram quadratic form is a squared norm.'],
  ['A MAX root has MIN children with leaves [6,4,8] and [3,9,2]. Trace alpha-beta left to right, then swap the two children. Give the value, number of leaves visited in both orders and a worst-case explanation.',
   'Left first gives 4, so seeing 3 cuts off the other two leaves on the right. Four leaves are visited. Right first gives 2 and every left leaf exceeds 2, so all six are visited. Both yield 4. Poor ordering can eliminate all savings.'],
  ['Two probabilistic models both classify four true positives correctly at threshold 0.5. One predicts 0.6 on each and one predicts 0.9. Compare Brier scores, then change the last label to zero. Explain why accuracy is incomplete.',
   'Initial scores are 0.16 and 0.01. After the change they become (3 × 0.16 + 0.36)/4 = 0.21 and (3 × 0.01 + 0.81)/4 = 0.21. Accuracy ignores confidence. Four cases cannot establish calibration.'],
  ['A robot can stop for 3 or earn 1 and return to the same state with probability 0.8, terminating otherwise. Derive the optimal action at discount 0.9 and the switch point in return probability. Design a simulation to check the result without bootstrapping across termination.',
   'Continuing forever gives 1/(1 − 0.9p), about 3.57 at p = 0.8. It wins above p = 20/27. Simulate independent episodes with discounted rewards and zero future return after termination. Compare mean returns and uncertainty with the constant stop reward.']
 ]
}
