import {useState} from 'react'
import {Slider,Toggle,Check} from '../stage/Tools'
import {TraceTable} from '../TeachingBlocks'
import views from './views.json'

export function Models(){
 return <><p>Four unlabeled points lie at x = −2, −1, 1, 2. If you need tomorrow’s temperature, request measured targets and minimize prediction error. If you need groups, minimize within-group distances. If labels are costly, ask which point would distinguish competing rules. Predict the label at −2 under a positive-sign rule and an outer-distance rule.</p>
 <p>A hypothesis space is the set of rules you allow. Thresholds separate labels 0011 perfectly. A rule based on |x| fits 1001 while a single threshold cannot. Neither wins across all possible tasks. Averaged uniformly over all labelings, unseen labels are equally likely either way. This No Free Lunch argument does not say all models perform equally on real data. Use domain assumptions and representative validation.</p>
 <h4>Estimate one probability</h4><p>For k successes in n independent trials of common probability p, a particular ordered outcome has likelihood pᵏ(1−p)ⁿ⁻ᵏ. Counting all orders adds a factor independent of p. Log likelihood is k log p + (n−k) log(1−p). Its derivative k/p − (n−k)/(1−p) vanishes at k(1−p) = (n−k)p, hence p = k/n. The second derivative is negative inside for mixed outcomes. All failures maximize at zero, all successes at one. With no observations every p ties.</p>
 <p>Independent Gaussian errors of fixed variance give negative log likelihood equal to a constant plus squared residual sum divided by twice that variance. Minimizing squares therefore estimates the regression weights. A degree or penalty selected on validation data is a hyperparameter. A fitted slope is a parameter.</p>
 <Check ask="A sensor fires 7 times in 10 trials. Two models tie on city validation. Which should you take to a mountain site?">The estimate is 0.7. Favor the model using stable physical measurements if altitude changes proxy relationships. Different sensor noise could also explain a loss. Collect matched measurements on both sites and compare errors by altitude before committing.</Check></>
}
export function Limits(){
 return <><p>Two models both miss by five minutes. Repeat training on different samples before diagnosing them. Consistent underprediction on long trips suggests restricted features or model bias. Large swings at a fixed input suggest variance. Revisit D20.P2 and D20.3 using the same probes for every fit.</p>
 <p>Under squared loss the expected error at x decomposes into noise variance, squared bias of the average fitted prediction, and variance across training sets. Write y = f(x) + noise and add and subtract the average prediction. Cross terms vanish for independent centered noise and centered fit fluctuations. Repeated measurements estimate irreducible noise. More data can reduce variance. A richer class can reduce approximation bias. Better optimization can close a training gap within that class. Changed input or label distributions call for new deployment validation.</p>
 <p>Adding 100 irrelevant features with independent unit variance adds 200 expected squared distance between unrelated examples. Small useful differences may disappear. Finite samples cannot identify a rule off their support. Enumerating a huge finite hypothesis class can be expensive yet decidable. Formal undecidability is stronger. A universal procedure deciding whether arbitrary prediction code eventually returns would solve the halting problem.</p>
 <Check ask="Training loss stays high even for a flexible model. What experiment distinguishes optimization failure from label noise?">Fit a tiny consistent subset to near-zero loss. Failure points toward the optimizer or implementation. Repeat labels independently on the full sample to estimate disagreement. Success on the tiny subset alone does not establish clean labels.</Check></>
}
export function Pool(){
 const [bad,flip]=useState(false),[threshold,set]=useState(85)
 const pool=[1,2,3,6,8,9]
 const prob=pool.map(x=>bad&&x===3 ? .99 : 1/(1+Math.exp(5-x)))
 const means=[0,1].map(c=>{
  const xs=[10*c,...pool.filter((_,i)=>Number(prob[i]>=.5)===c&&Math.max(prob[i],1-prob[i])*100>=threshold)]
  return xs.reduce((a,b)=>a+b)/xs.length
 })
 const cut=(means[0]+means[1])/2
 const errors=(t:number)=>[2.5,4.7,5.3,7].filter(x=>(x>=t)!==(x>=5)).length
 return <><p>Only x = 0 and 10 have labels, zero and one. Their nearest-centroid boundary is 5. A teacher supplies probabilities for six unlabeled points. Keep confident predictions, then refit each centroid once. Predict the direction of movement if x = 3 is confidently mislabeled one.</p>
 <Slider name="Confidence cutoff (%)" min={50} max={100} value={threshold} set={set}/><Toggle name="Wrong high-confidence label" value={bad} set={flip}/>
 {pool.map((x,i)=><div key={x}>x {x} · <meter max={1} value={Math.max(prob[i],1-prob[i])}/> {Math.round(100*Math.max(prob[i],1-prob[i]))}% · class {Number(prob[i]>=.5)} {Number(prob[i]>=.5)!==Number(x>=5)?'✕ wrong':'✓'} {Math.max(prob[i],1-prob[i])*100>=threshold?'kept':'excluded'}</div>)}
 <p>Boundary {cut.toFixed(2)} · validation mistakes before {errors(5)}/4 and after {errors(cut)}/4. The simulated truth is visible for diagnosis only. Validation uses 2.5, 4.7, 5.3 and 7. Reserve separate untouched test points. In D24 self-supervision the training target comes from the input, such as a hidden word, instead of a teacher prediction.</p>
 <Check ask="Why might a higher confidence threshold keep the worst error?">A badly calibrated teacher can be very certain outside its training distribution. Compare with the supervised baseline on independently labeled cases.</Check></>
}
const names=Object.keys(views) as (keyof typeof views)[]
export function Geometry(){
 const [id,set]=useState(0),[wide,toggle]=useState(false)
 function neighbors(points:number[][]){
  return points.map((x,i)=>({i,d:Math.hypot(...x.map((a,j)=>a-points[id][j]))})).filter(x=>x.i!==id).sort((a,b)=>a.d-b.d).slice(0,2).map(x=>x.i)
 }
 const original=neighbors(views.Original)
 return <><p>Twelve observations wind around a helix. PCA finds orthogonal directions of largest variance and projects linearly. A flat map may overlap turns that are separated in height. Which neighbors of your point should stay close?</p>
 <Slider name="Point ID" max={11} value={id} set={set}/><Toggle name="Wider neighborhoods (6 instead of 3)" value={wide} set={toggle}/>
 <p>Source neighbors {original.join(', ')}. The red ring marks the query. Gold dots mark its original neighbors. Each view uses its own scale.</p>
 <div className="views">{names.filter(n=>n==='PCA'||n.endsWith(wide?'6':'3')).map(name=>{
 const points=views[name],axis=(j:number)=>points.map(p=>p[j])
 const scale=(n:number,j:number)=>15+160*(n-Math.min(...axis(j)))/(Math.max(...axis(j))-Math.min(...axis(j)))
 return <div key={name}>{name}<svg viewBox="0 0 190 200" role="img" aria-label={name+' helix projection'}>{points.map(([x,y],i)=><g key={i} transform={'translate('+scale(x,0)+' '+scale(y,1)+')'}><circle r={i===id?8:4} fill={original.includes(i)?'#ffd18c':'#7ad3bf'} stroke={i===id?'#ff566d':'none'} strokeWidth="3"/><text y="16" fill="white" fontSize="11">{i}</text></g>)}</svg>Nearest {neighbors(points).join(', ')}</div>
 })}</div>
 <p>t-SNE matches local similarity probabilities with a heavy-tailed map. Perplexity controls effective neighborhood size. UMAP builds locally scaled neighbor links, merges both directions and balances attraction against repulsion. These offline UMAP illustrations optimize the full fuzzy graph loss on twelve points. Switching from three to six changes the neighborhood setting with seed fixed. Gaps, apparent island sizes and distances across the map can change without a new observation.</p>
 <details><summary>Source coordinates</summary><TraceTable caption="Helix" columns={['ID','x','y','z']} rows={views.Original.map((p,i)=>[i,...p])}/></details>
 <p>A self-organizing map places prototypes on a grid. On the 2 × 2 grid [0,4] above [8,12], sample 3 chooses 4. Move it halfway toward 3 to 3.5. With neighbor rate ¼, 0 becomes 0.75 and 12 becomes 9.75. The diagonal 8 stays fixed. Online K-means with the same learning rate moves only the winner.</p>
 <Check ask="Find a preserved and a distorted neighborhood. Would you cluster the islands? When would PCA help more?">Compare the two listed IDs against the original for each view. A missing ID signals distortion. Check stability and silhouette distances in original standardized features. For a fixed linear sensor compression transform, PCA gives reusable axes and measurable reconstruction error.</Check></>
}
