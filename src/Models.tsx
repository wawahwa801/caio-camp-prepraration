import {useState,type ReactNode} from 'react'
const mint='#62dbbf',gold='#ffba72',blue='#85baff'
const seq=(n:number)=>Array.from({length:n},(_,i)=>i)
const fmt=(n:number)=>Number(n.toFixed(3))
function slider(name:string,v:number,set:(x:number)=>void,max:number,min=0,step=1){
 return <label>{name} · {fmt(v)}<input aria-label={name} type="range" min={min} max={max} step={step} value={v} onChange={e=>set(+e.target.value)}/></label>
}
function Graph({label,children}:{label:string;children:ReactNode}){
 return <svg viewBox="0 0 320 165" role="img" aria-label={label} style={{background:'#101921',borderRadius:10,color:'#eef5fb'}}>{children}</svg>
}
function Grid({size,title,children}:{size:number;title:string;children:ReactNode}){
 return <div role="group" aria-label={title} className="model-grid" style={{gridTemplateColumns:'repeat('+size+',1fr)'}}>{children}</div>
}
function Descent(){
 const [rate,R]=useState(.3),[moment,M]=useState(0),[start,S]=useState(3),[n,N]=useState(6)
 let w=start,v=0
 const steps=[w]
 for(let j=0;j<n;j++){v=moment*v+2*w;w-=rate*v;steps.push(w)}
 const limit=Math.max(4,...steps.map(Math.abs))
 const x=(t:number)=>160+135*t/limit,y=(t:number)=>150-132*(t/limit)**2
 return <>{slider('Initial weight',start,S,4,-4,.5)}{slider('Learning rate',rate,R,1.2,0,.05)}{slider('Momentum',moment,M,.95,0,.05)}{slider('Updates',n,N,12)}
 <Graph label="Quadratic loss with successive updates">
 <polyline points={seq(81).map(i=>{const t=(i-40)*limit/40;return x(t)+','+y(t)}).join(' ')} stroke={blue} fill="none"/>
 <polyline points={steps.map(t=>x(t)+','+y(t)).join(' ')} fill="none" stroke={gold}/>
 {steps.map((t,i)=><circle key={i} cx={x(t)} cy={y(t)} r={i===n?6:3} fill={i===n?mint:gold}/>)}</Graph>
 <p>Loss = w². Velocity = momentum × old velocity + 2w. Subtract rate × velocity. The mint point ends at w = {fmt(w)}, loss {fmt(w*w)}. The horizontal scale runs from −{fmt(limit)} to {fmt(limit)}.</p>
 <p>Set momentum to zero. At rate 1 the sign flips on every update. Above 1 the distance grows.</p></>
}
function Gate(){
 const [x,X]=useState(2),[w,W]=useState(1),[v,V]=useState(.5),[y,Y]=useState(2),[skip,S]=useState(false)
 const h=Math.max(0,w*x),z=v*h+(skip?x:0),e=z-y,g=e*v*Number(w*x>0)
 return <>{slider('Input',x,X,3,-3,.5)}{slider('Hidden weight',w,W,2,-2,.25)}{slider('Output weight',v,V,2,-2,.25)}{slider('Target',y,Y,4,-4)}
 <label><input type="checkbox" checked={skip} onChange={()=>S(!skip)}/> Add a direct input → output path</label>
 <Graph label="Input, ReLU and output with a switchable skip path">
 {skip&&<path d="M38 72 Q160 -24 282 72" stroke={gold} fill="none" strokeWidth="2"/>}
 {[w,v].map((a,i)=><g key={i}><path d={'M'+(38+i*122)+' 80h122'} stroke={a<0?gold:mint} strokeWidth={1+Math.abs(a)*2}/><text x={99+122*i} y="69" fill="white" textAnchor="middle">{a}</text></g>)}
 {[x,h,z].map((a,i)=><g key={i} transform={'translate('+(38+i*122)+',80)'}><circle r="26" stroke={i===1&&!h?gold:mint} fill="#203341"/><text fill="white" textAnchor="middle" y="5">{fmt(a)}</text><text y="51" textAnchor="middle" fill="white">{['Input','ReLU','Output'][i]}</text></g>)}</Graph>
 <p>Half squared loss {fmt(e*e/2)} · output error {fmt(e)}. Multiply by the hidden activation to get the output weight gradient {fmt(e*h)}. The ReLU passes {fmt(g)} back, so the hidden weight gradient is {fmt(g*x)}.</p>
 <p>Input gradient {fmt(g*w+Number(skip)*e)}. We use slope zero at the kink. Close the gate and switch on the direct path to see which gradient survives.</p></>
}
function Attention(){
 const [score,S]=useState(2),[query,Q]=useState(1),[mask,M]=useState(true)
 const words=['red','fox','runs'],values=[2,4,10]
 const scores=seq(3).map(i=>i===2?score:Number(i===query))
 const raw=scores.map((s,i)=>mask&&i>query?0:Math.exp(s)),sum=raw.reduce((a,b)=>a+b),weights=raw.map(x=>x/sum)
 return <><div className="controls">{words.map((t,i)=><button key={t} aria-pressed={query===i} onClick={()=>Q(i)}>Query · {t}</button>)}</div>
 <label><input type="checkbox" checked={mask} onChange={()=>M(!mask)}/> Hide future words</label>
 {slider('Score for runs',score,S,5,-3,.5)}
 <Graph label="Attention weights after masking and normalization">{words.map((t,i)=><g key={t} transform={'translate('+(22+100*i)+',0)'}>
 <rect x="1" y={123-94*weights[i]} width="74" height={94*weights[i]} fill={mint}/>
 <text fill="white" x="38" y={115-94*weights[i]} textAnchor="middle">{weights[i]?fmt(weights[i]):'masked'}</text>
 <text fill="white" x="38" y="146" textAnchor="middle">{t} · {values[i]}</text></g>)}</Graph>
 <p>Scaled scores [{scores.join(', ')}]. Exponentiate the visible scores and divide by their sum, {fmt(sum)}. The weighted value for {words[query]} is {fmt(weights.reduce((a,w,i)=>a+w*values[i],0))}. Moving a hidden score cannot change it.</p></>
}
function Bayes(){
 const [prior,P]=useState(.1),[hit,H]=useState(.8),[falseAlarm,F]=useState(.1),[on,O]=useState(true)
 const a=prior*(on?hit:1-hit),b=(1-prior)*(on?falseAlarm:1-falseAlarm)
 return <>{slider('Prior fault probability',prior,P,1,0,.05)}{slider('Light given fault',hit,H,1,0,.05)}{slider('Light given healthy',falseAlarm,F,1,0,.05)}
 <label><input type="checkbox" checked={on} onChange={()=>O(!on)}/> Observe the light on</label>
 <Graph label="Joint probability masses for the observed light">
 {[a,b].map((n,i)=><g key={i}><text x="16" y={32+i*68} fill="white">{i?'Healthy':'Fault'} and {on?'light':'dark'} · {fmt(n)}</text><rect x="16" y={42+i*68} width={288*n} height="22" fill={i?gold:mint}/></g>)}</Graph>
 <p>Fault → light. Multiply the prior for each state by the probability of the observed evidence. {a+b?'Divide the fault mass by their sum to get '+fmt(a/(a+b))+'.':'This observation has probability zero. The conditional probability is undefined.'} Equal likelihoods leave the prior unchanged when the evidence is possible.</p></>
}
function Vision(){
 const [pixels,set]=useState(seq(25).map(i=>+(i%5>=2))),[axis,rotate]=useState(false),[pool,P]=useState(false)
 const kernel=seq(9).map(i=>(axis?Math.floor(i/3):i%3)-1)
 const out=seq(9).map(i=>kernel.reduce((n,w,j)=>n+w*pixels[(Math.floor(i/3)+Math.floor(j/3))*5+i%3+j%3],0))
 const values=pool?[0,1,3,4].map(i=>Math.max(out[i],out[i+1],out[i+3],out[i+4])):out
 return <><p>Toggle pixels. Each 3 × 3 patch uses the same weights with stride 1 and no padding.</p>
 <Grid size={5} title="Input pixels">{pixels.map((v,i)=><button key={i} aria-label={'Pixel '+(i+1)} aria-pressed={!!v} onClick={()=>set(pixels.map((a,j)=>i===j?1-a:a))}>{v}</button>)}</Grid>
 <label><input type="checkbox" checked={axis} onChange={()=>rotate(!axis)}/> Look for horizontal edges</label>
 <label><input type="checkbox" checked={pool} onChange={()=>P(!pool)}/> Apply 2 × 2 max pooling with stride 1</label>
 <p>Filter → {pool?'pooled responses':'feature map'}</p>
 <div className="map-pair">{[kernel,values].map((map,i)=><Grid key={i} size={Math.sqrt(map.length)} title={i?'Response':'Weights'}>{map.map((n,j)=><span key={j} style={{background:n===0?'#263543':n>0?'#156758':'#95501f'}}>{n}</span>)}</Grid>)}</div>
 <p>The first filter response is {out[0]}. It subtracts the {axis?'top row from the bottom row':'left column from the right column'} in the first patch. A uniform patch gives zero.</p></>
}
function Capacity(){
 const [k,K]=useState(1),[bits,B]=useState([0,1,0,1,0])
 const runs=bits.reduce((n,b,i)=>n+Number(!b&&bits[i-1]!==0),0)
 return <>{slider('Allowed zero intervals',k,K,3,1)}
 <p>Toggle the labels on five ordered points. The classifier predicts zero inside the intervals and one elsewhere.</p>
 <Grid size={5} title="Ordered labels">{bits.map((b,i)=><button key={i} aria-pressed={!b} onClick={()=>B(bits.map((v,j)=>i===j?1-v:v))}>{b}</button>)}</Grid>
 <p>{runs} separate zero runs · {runs<=k?'representable':'impossible'}. Each gap containing a one forces another interval. To shatter a set you must realize every labeling, including alternating ones.</p></>
}
const distance=(x:number,y:number)=>Math.abs(x%5-y%5)+Math.abs(Math.floor(x/5)-Math.floor(y/5))
function around(i:number){return [i+1,i+5,i-1,i-5].filter(j=>j>=0&&j<25&&distance(i,j)===1)}
export function route(walls:number[],method:string){
 const costs=seq(25).map(()=>Infinity),prev=seq(25).map(()=>-1),open=[0],seen=new Set<number>()
 costs[0]=0
 const rank=(i:number)=>costs[i]+(method==='A*'?distance(i,24):0)
 const weighted=method==='A*'||method==='UCS'
 while(open.length){
   if(weighted)open.sort((a,b)=>rank(a)-rank(b))
   const u=open.shift()!
   seen.add(u)
   if(u===24)break
   for(const v of around(u)){
     if(walls.includes(v)||seen.has(v))continue
     const c=costs[u]+(v===2||v===3?6:1)
     if(weighted?c>=costs[v]:Number.isFinite(costs[v]))continue
     costs[v]=c;prev[v]=u
     if(!open.includes(v))method==='DFS'?open.unshift(v):open.push(v)
   }
 }
 const path:number[]=[]
 if(seen.has(24))for(let i=24;i>=0;i=prev[i])path.push(i)
 return {path,cost:costs[24],count:seen.size}
}
function Search(){
 const [walls,W]=useState([6,7,8,11,16]),[method,M]=useState('BFS')
 const methods=['BFS','DFS','UCS','A*']
 const chosen=route(walls,method)
 return <><p>Click a cell to toggle a wall. Entering a 6 costs six units. Every other move costs one. Pick a row to highlight its path.</p>
 <Grid size={5} title="Editable search map">{seq(25).map(i=><button key={i} aria-label={'Map cell '+i} disabled={!i||i===24} aria-pressed={chosen.path.includes(i)} onClick={()=>W(walls.includes(i)?walls.filter(v=>i!==v):[...walls,i])}>{!i?'S':i===24?'G':walls.includes(i)?'■':i===2||i===3?'6':'·'}</button>)}</Grid>
 {methods.map(m=>{const r=route(walls,m);return <p key={m}><button aria-pressed={m===method} onClick={()=>M(m)}>{m}</button> {r.path.length?r.path.length-1+' moves · cost '+r.cost:'No route'} · {r.count} visited</p>})}
 <p>BFS minimizes moves. DFS uses a stack. Uniform cost orders by cost so far. A* adds Manhattan distance, a lower bound here. Both cost-aware searches can improve a queued route.</p></>
}
function Policy(){
 const [gamma,G]=useState(.9),[n,N]=useState(4),[step,S]=useState(-.1)
 const actions=(i:number)=>around(i).filter(j=>j!==12)
 let v=seq(25).map(()=>0)
 const q=(j:number)=>j===4?1:j===24?-1:step+gamma*v[j]
 for(let k=0;k<n;k++)v=v.map((_,i)=>[4,12,24].includes(i)?0:Math.max(...actions(i).map(q)))
 return <>{slider('Discount',gamma,G,1,0,.05)}{slider('Step reward',step,S,0,-.5,.05)}{slider('Synchronous sweeps',n,N,15)}
 <Grid size={5} title="State values and greedy actions">{v.map((value,i)=>{
 const best=actions(i).sort((x,y)=>q(y)-q(x))[0]
 return <span key={i} style={{background:value>0?'#166451':value<0?'#814923':'#243644'}}>{i===4?'+1':i===24?'−1':i===12?'■':<>{best-i===1?'→':best-i===5?'↓':best-i===-1?'←':'↑'}<br/>{value.toFixed(2)}</>}</span>
 })}</Grid><p>Enter a terminal square to collect its reward once. Other moves earn the step reward plus discounted future value. Each sweep reads the previous grid. Arrows show a greedy next action using the displayed values, with ties broken right, down, left, up.</p></>
}
function Threshold(){
 const [t,T]=useState(.5)
 const pos=[.9,.75,.6,.35],neg=[.8,.6,.3,.15]
 function counts(z:number){const tp=pos.filter(x=>x>=z).length,fp=neg.filter(x=>x>=z).length;return {tp,fp}}
 const {tp,fp}=counts(t)
 const roc=[1,...new Set([...pos,...neg].sort((a,b)=>b-a))].map(z=>{const a=counts(z);return (48+222*a.fp/4)+','+(134-110*a.tp/4)})
 return <>{slider('Positive threshold',t,T,1,0,.05)}
 <p>Positives score .90, .75, .60, .35. Negatives score .80, .60, .30, .15. Include ties at the threshold.</p>
 <Graph label="ROC curve with current false positive and true positive rates"><path d="M48 18V134H275" stroke="white" fill="none"/>
 <polyline stroke={blue} fill="none" points={roc.join(' ')}/><circle fill={gold} cx={48+222*fp/4} cy={134-110*tp/4} r="6"/>
 <text x="147" y="156" fill="white">False positive rate</text><text x="9" y="18" fill="white">TPR</text></Graph>
 <p>TP {tp} · FP {fp} · FN {4-tp} · TN {4-fp}</p>
 <p>Precision {tp+fp?fmt(tp/(tp+fp)):'undefined'} · recall {tp/4} · false positive rate {fp/4}. Moving the threshold moves the point along the curve. The ranking stays fixed.</p></>
}
// A breadth-first expansion only passes through core points. Border points
// keep their first assignment when two density components can reach them.
export function density(points:number[],near:(a:number,b:number)=>boolean,minimum:number){
 const groups=new Map<number,number>()
 let id=0
 for(const seed of points){
   if(groups.has(seed)||points.filter(p=>near(seed,p)).length<minimum)continue
   const queue=[seed]
   groups.set(seed,id)
   for(const p of queue){
     const neighbours=points.filter(q=>near(p,q))
     if(neighbours.length<minimum)continue
     for(const q of neighbours)if(!groups.has(q)){groups.set(q,id);queue.push(q)}
   }
   id++
 }
 return groups
}
function Points({mode}:{mode:string}){
 const [pts,set]=useState([5,6,11,17,18,19,23]),[angle,rotate]=useState(45),[k,K]=useState(1),[last,L]=useState(1)
 const x=(i:number)=>i%5,y=(i:number)=>Math.floor(i/5)
 const dist=(a:number,b:number)=>(x(a)-x(b))**2+(y(a)-y(b))**2
 const mean=(p:number[],axis:(i:number)=>number)=>p.reduce((a,i)=>a+axis(i),0)/p.length
 const a=angle*Math.PI/180,dx=Math.cos(a),dy=Math.sin(a),cx=mean(pts,x),cy=mean(pts,y)
 const projected=(i:number)=>(x(i)-cx)*dx+(y(i)-cy)*dy
 const energy=pts.reduce((b,i)=>b+(x(i)-cx)**2+(y(i)-cy)**2,0)
 const retained=pts.reduce((b,i)=>b+projected(i)**2,0)
 const [model,choose]=useState('K-means'),[radius,R]=useState(1.5),[minimum,M]=useState(3)
 const [classifier,rule]=useState('Neighbours')
 const labels=pts.map(i=>+(x(i)>=2))
 const classify=(i:number)=>classifier==='Vertical split'?x(i)>=2:pts.map((p,j)=>({d:dist(p,i),l:labels[j]})).sort((a,b)=>a.d-b.d).slice(0,k).reduce((s,p)=>s+p.l,0)>k/2
 let centres=[[0,0],[4,4]]
 const soft=model==='Gaussian mixture',dense=model==='DBSCAN'
 const components=density(pts,(u,v)=>dist(u,v)<=radius**2,minimum)
 function share(i:number){
   const sq=centres.map(([u,v])=>(u-x(i))**2+(v-y(i))**2)
   return soft?1/(1+Math.exp((sq[1]-sq[0])/(2*radius**2))):+(sq[1]<sq[0])
 }
 for(let t=0;t<last&&!dense;t++)centres=centres.map((c,j)=>{
   const weights=pts.map(i=>j?share(i):1-share(i))
   const total=weights.reduce((a,b)=>a+b,0)
   return total?[x,y].map(axis=>pts.reduce((s,p,i)=>s+axis(p)*weights[i],0)/total):c
 })
 const fill=(p:number,j:number)=>{
   if(mode==='PCA')return blue
   if(mode==='Classification')return labels[j]?gold:blue
   if(dense)return components.has(p)?[blue,gold,mint,'#d7a6ff','#ff899e'][components.get(p)!%5]:'#939da5'
   return share(p)>.5?gold:blue
 }
 return <><p>Toggle points on a 5 × 5 grid. Keep at least five points. Rows increase downwards.</p>
 <Grid size={5} title="Edit points">{seq(25).map(i=><button key={i} aria-label={'Point '+x(i)+', '+y(i)} aria-pressed={pts.includes(i)} disabled={pts.includes(i)&&pts.length===5} onClick={()=>set(pts.includes(i)?pts.filter(p=>p!==i):[...pts,i])}>{pts.includes(i)?'●':'·'}</button>)}</Grid>
 {mode==='PCA'?slider('Axis angle',angle,rotate,180):mode==='Clustering'?<>
 <div className="controls">{['K-means','Gaussian mixture','DBSCAN'].map(t=><button key={t} aria-pressed={t===model} onClick={()=>choose(t)}>{t}</button>)}</div>
 {dense?slider('Minimum points',minimum,M,6,2):slider('Centre updates',last,L,6)}
 {(dense||soft)&&slider(dense?'Neighbourhood radius':'Shared standard deviation',radius,R,3,.5,.1)}
 </>:<>
 <div className="controls">{['Neighbours','Vertical split'].map(t=><button key={t} aria-pressed={classifier===t} onClick={()=>rule(t)}>{t}</button>)}</div>
 {classifier==='Neighbours'&&slider('Neighbours',k,K,5,1,2)}</>}
 <Graph label={mode+' on the edited points'}><g transform="translate(90 13) scale(35)">
 {mode==='Classification'&&seq(25).map(i=><rect key={i} x={x(i)-.45} y={y(i)-.45} width=".9" height=".9" fill={classify(i)?gold:blue} opacity=".28"/>)}
 {mode==='PCA'&&<line x1={cx-7*dx} y1={cy-7*dy} x2={cx+7*dx} y2={cy+7*dy} stroke={mint} strokeWidth=".04"/>}
 {pts.map((i,j)=><g key={i}>{mode==='PCA'&&<line x1={x(i)} y1={y(i)} x2={cx+dx*projected(i)} y2={cy+dy*projected(i)} stroke={gold} strokeWidth=".04"/>}
 <circle cx={x(i)} cy={y(i)} r=".16" fill={fill(i,j)}/></g>)}
 {mode==='Clustering'&&!dense&&centres.map(([u,v],i)=><text key={i} x={u} y={v+.15} textAnchor="middle" fill="white" fontSize=".55">×</text>)}
 </g></Graph>
 {mode==='PCA'?<p>Projected variance retained {fmt(retained/energy*100)}%. Squared reconstruction error {fmt(energy-retained)}. Shorten the perpendicular segments to preserve more variation.</p>:mode==='Clustering'?dense?<p>{new Set(components.values()).size} clusters · {pts.length-components.size} grey noise points. Each core point counts itself. A border point joins the first cluster that reaches it.</p>:<p>Centres {centres.map(c=>'('+c.map(fmt).join(', ')+')').join(' and ')}. {soft?'Equal priors and spherical components. Each point pulls both centres. Orange responsibility for the first point ('+x(pts[0])+', '+y(pts[0])+') is '+fmt(share(pts[0]))+'. Colours show the larger share.':'Colours mark the nearest centre. Ties go to the first centre. An empty group keeps its seed.'}</p>:<p>Blue training points have x below 2, orange points have x at least 2. {classifier==='Neighbours'?'Backgrounds show the local majority. Equal distances favour earlier additions.':'The fixed split uses the known rule x ≥ 2. Compare this ideal boundary to a prediction learned from the visible points.'} {seq(25).filter(classify).length} grid cells predict orange.</p>}
 </>
}
const models=[
 ['Descent','When does a step overshoot the minimum?',Descent],
 ['Neural network','What can learn when the ReLU closes?',Gate],
 ['Classification','Which boundary changes if you use five neighbours?',()=> <Points mode="Classification"/>],
 ['Clustering','Will a point change groups after the centres move?',()=> <Points mode="Clustering"/>],
 ['PCA','Which direction will preserve the most variation?',()=> <Points mode="PCA"/>],
 ['Bayes','When would the light provide no evidence?',Bayes],
 ['Search','Will the fewest moves also give the cheapest path?',Search],
 ['Reinforcement learning','How far can a reward travel in two sweeps?',Policy],
 ['Attention','Can a future word influence an earlier word?',Attention],
 ['Convolution','What response does a flat patch give?',Vision],
 ['Metrics','Can recall rise while precision falls?',Threshold],
 ['Capacity','How many separate intervals do these labels require?',Capacity]
] as const
const defaults=[0,0,2,2,5,1,2,11,6,10,1,1,10,0,3,7,1,9,8,10,11,5,6,10,8,10,6,0]
export function Models({day}:{day:string}){
 const [i,set]=useState(defaults[Number(day.slice(1))]??0),[active,open]=useState(false)
 const [,question,Lab]=models[i]
 return <div className="sandbox-lesson">
 <label>Explore a model <select value={i} onChange={e=>{set(+e.target.value);open(false)}}>{models.map(([title],j)=><option key={title} value={j}>{title}</option>)}</select></label>
 <p><b>Predict first.</b> {question}</p>
 <button onClick={()=>open(!active)}>{active?'Reset experiment':'Try the experiment'}</button>
 {active&&<Lab/>}
 </div>
}
