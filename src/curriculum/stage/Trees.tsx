import {useState} from 'react'
import {Check,Lab,Slider,Toggle} from './Tools'
import type {DemoControls} from '../TeachingBlocks'
import sample from './tree-lab.py?raw'
import {TraceTable} from '../TeachingBlocks'

const x=[1,1,2,3,4,5,6,6], labels=[1,1,0,1,0,1,0,0]
const all=x.map((_,i)=>i)
function impurity(rows:number[]){
 const p=rows.filter(i=>labels[i]).length/rows.length
 return 2*p*(1-p)
}
function splits(rows:number[],min:number){
 return [1.5,2.5,3.5,4.5,5.5].flatMap(t=>{
  const left=rows.filter(i=>x[i]<=t),right=rows.filter(i=>x[i]>t)
  if(!left.length||!right.length)return []
  const gain=impurity(rows)-(left.length*impurity(left)+right.length*impurity(right))/rows.length
  return [{t,left,right,gain,valid:Math.min(left.length,right.length)>=min}]
 })
}
export function Trees({controls}:{controls:DemoControls}){
 const [i,set]=useState(2),[min,limit]=useState(1),[expand,toggle]=useState(false)
 const root=splits(all,min)[i]
 const cut=(rows:number[])=>splits(rows,min).filter(r=>r.valid&&r.gain>0).sort((a,b)=>b.gain-a.gain||a.t-b.t)[0]
 const branches=root.valid?[root.left,root.right]:[all]
 const regions=branches.flatMap((rows,j)=>{
  const rule=!root.valid?'All':j?'x > '+root.t:'x ≤ '+root.t
  const child=expand&&root.valid&&cut(rows)
  return child?[[rule+' and x ≤ '+child.t,child.left],[rule+' and x > '+child.t,child.right]] as const:[[rule,rows] as const]
 })
 return <><h3>How a tree chooses a question</h3>
 <p>Each dot is a delivery with distance x and a late flag. A leaf predicts the more common flag, choosing zero on a tie. How mixed is the leaf? Draw two labels independently from its proportions. The chance they disagree is Gini impurity, 1 − Σp². For two classes this simplifies to 2p(1 − p).</p>
 <p>Entropy measures the average surprise in bits. A label of probability p carries −log₂ p bits. Weight each surprise by its probability and sum to obtain −Σp log₂ p. An absent class contributes zero by continuity.</p>
 <p>Four late and four on time give Gini 0.5 and entropy 1 bit. Split at 3.5 km. Child counts (3,1) and (1,3) give the same impurity, 2 × 0.75 × 0.25 = 0.375. The gain is 0.5 − 0.375 = 0.125.</p>
 <p>Now split at 1.5 km. Two rows enter a pure leaf. Six enter a leaf with impurity 4/9. Weight by the chance a row enters each leaf. The result is (2/8) × 0 + (6/8) × (4/9) = 1/3. A plain average of 2/9 overvalues the tiny leaf.</p>
 <p>Sort the distinct distances. Only midpoints change membership. Splitting equal values between leaves cannot be implemented by a threshold. Try a larger minimum leaf size. The two best symmetric cuts tie, so prefer the smaller threshold. A library may use a different tie rule. Expanding a pure leaf buys nothing. A depth cap stops further splits and pruning removes a subtree when its gain cannot justify its complexity.</p>
 <Slider name="Cut index" max={4} value={i} set={set}/>
 <Slider name="Minimum leaf size" min={1} max={4} value={min} set={limit}/>
 <Toggle name="Expand children" value={expand} set={toggle}/>
 <p>Cut at {root.t} · gain {root.gain.toFixed(4)} · {root.valid?'valid':'blocked by minimum size'} · best valid cut {cut(all)?.t}</p>
 <div className="regions">{regions.map(([rule,rows])=><div key={rule} style={{flex:rows.length}}>{rows.map(k=><span key={k}>{x[k]} km {labels[k]?'●':'○'} </span>)}<br/>{rule} → {Number(2*rows.filter(k=>labels[k]).length>rows.length)}</div>)}</div>
 <p>● late · ○ on time. A forest averages many decorrelated trees. Boosting adds trees to correct remaining errors. Use D06.P2 and D06.3 to compare those strategies on matched folds.</p>
 <h3>Predict from nearby examples</h3>
 <Neighbours/>
 <Check ask="Distances 1, 2, 3, 4 have flags 0, 0, 1, 1 and times 6, 8, 13, 17. Pick a cut and predict both outputs at 3.2. Justify stopping.">At 2.5 both children are pure, so gain is 0.5. Predict flag 1 and right-leaf mean 15 minutes. A two-row minimum prevents further division. Check the numeric answers separately from your explanation of purity and sample size.</Check>
 <fieldset><legend>Self-check the two skills separately · ungraded</legend>
 <label><input type="checkbox"/> My threshold, gain and two predictions match.</label>
 <label><input type="checkbox"/> I justified purity and the minimum leaf size.</label></fieldset>
 <p>Now implement all valid gains for the eight rows above, fit a two-level classifier and compare regressors against a linear baseline on identical folds. Use times [8,9,11,15,18,17,23,24]. Assess your split calculation and your stopping argument separately.</p>
 <Lab id="tree-lab" controls={controls} sample={sample}/></>
}
function Neighbours(){
 const [k,set]=useState(2),[scale,unit]=useState(1),[noise,add]=useState(0),[match,toggle]=useState(false)
 const rows=[[1,0,1,12],[0,2,0,20],[2,1,0,24],[3,0,1,30]].map(([a,b,y,t],i)=>({i,y,t,d:match&&!i?0:Math.sqrt((scale*a)**2+b*b+noise*(i%2?1:4))})).sort((a,b)=>a.d-b.d||a.i-b.i)
 const near=rows.slice(0,k),weights=near.map(r=>near[0].d===0?Number(r.d===0):1/r.d)
 return <><p>Center the query at (0,0). Each row gives distance and load differences. Euclidean distance squares them and adds. Multiplying the first coordinate by 3 moves row A behind B without changing the actual trip. Fit a scaler only on the training fold. Reuse its means and scales on validation.</p>
 <Slider name="Neighbours k" value={k} min={1} max={4} set={set}/><Slider name="Distance unit multiplier" value={scale} min={1} max={6} set={unit}/>
 <Slider name="Extra nuisance coordinates" value={noise} max={30} set={add}/><Toggle name="Make A exact" value={match} set={toggle}/>
 <TraceTable caption="Sorted by distance, then row ID" columns={['Row','Original offsets','Distance','Flag','Minutes']} rows={rows.map((r,j)=>['ABCD'[r.i]+(j<k?' ✓':''),match&&!r.i?'0,0':['1,0','0,2','2,1','3,0'][r.i],r.d.toFixed(2),r.y,r.t])}/>
 <p>Vote {Number(near.filter(r=>r.y).length>k/2)} · mean {(near.reduce((s,r)=>s+r.t,0)/k).toFixed(2)} min · inverse-distance mean {(near.reduce((s,r,i)=>s+weights[i]*r.t,0)/weights.reduce((a,b)=>a+b)).toFixed(2)} min.</p>
 <p>For classification, give each neighbour a vote and break ties toward zero. For regression, average their times. To favour closer neighbours, use weights 1/d and divide the weighted sum by the sum of weights. If any distance is zero, average just those exact matches.</p>
 <p>Each irrelevant coordinate adds a squared gap of 4 for A and C or 1 for B and D. Enough such coordinates can overwhelm the useful differences. Even two bins per coordinate make 2ᵈ cells in d dimensions. With fixed data most cells soon stand empty.</p></>
}
