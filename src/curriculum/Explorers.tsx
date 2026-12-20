import {memo,useState,type ReactNode} from 'react'
import {mint,blue,gold,dim,grid,line,label,dot,box,arrow,range} from './FigureParts'
import './explorers.css'

const fmt=(value:number)=>String(+value.toFixed(4))
function Slider({name,value,set,min,max,step,display}:{name:string;value:number;set:(n:number)=>void;min:number;max:number;step:number;display?:string}){
  return <label><span>{name}</span><b>{display??fmt(value)}</b>
    <input type="range" aria-label={name} aria-valuetext={display??fmt(value)} min={min} max={max} step={step} value={value} onChange={e=>set(e.target.valueAsNumber)}/>
  </label>
}
type Prediction={question:string;options:string[];answer:number;why:string;apply:()=>void}
function Explore({prediction,title,challenge,controls,children,summary,reset,height=200}:{prediction:Prediction;title:string;challenge:string;controls:ReactNode;children:ReactNode;summary:string;reset:()=>void;height?:number}){
  const [choice,choose]=useState<number|null>(null)
  const [shown,show]=useState(false)
  function dismiss(){choose(null);show(false)}
  return <figure className="explorer">
    <div><strong>{title}</strong><button onClick={()=>{reset();dismiss()}}>Reset</button></div>
    <p>{challenge}</p>
    <svg role="img" aria-label={title} viewBox={'0 0 360 '+height}>{children}</svg>
    <div className="explore-controls" onChangeCapture={dismiss} onClickCapture={dismiss}>{controls}</div>
    <figcaption aria-live="polite">{summary}</figcaption>
    {choice===null?<button onClick={()=>{reset();choose(-1)}}>Predict from the start · ungraded</button>:
      <fieldset className="prediction">
        <legend>{prediction.question}</legend>
        {prediction.options.map((option,i)=><button key={option} disabled={shown} aria-pressed={choice===i} onClick={()=>choose(i)}>{option}</button>)}
        {shown?<p role="status">{choice===prediction.answer?'You predicted it. ':'Watch what changed. '}{prediction.why}</p>:
          <button disabled={choice<0} onClick={()=>{prediction.apply();show(true)}}>Reveal change</button>}
        <button onClick={dismiss}>{shown?'Keep exploring':'Cancel prediction'}</button>
      </fieldset>}
  </figure>
}

function Gradient(){
  const [w,setW]=useState(.5),[target,setTarget]=useState(2)
  const z=2*w,h=Math.max(0,z),p=1/(1+Math.exp(-h*Math.log(3)))
  const err=p-Number(target===2),upstream=err*Math.log(3),slope=z>0?2*upstream:0
  return <Explore prediction={{question:"If the target switches to class 1, what will gradient descent do to w₁?",options:["Increase it", "Decrease it", "Leave it alone"],answer:1,
    why:"The class 2 error becomes 0.75. The positive input and active ReLU preserve that sign. Subtracting this positive gradient decreases w₁.",apply:()=>setTarget(1)}}
    title="Trace a gradient back to its weight" height={244} reset={()=>{setW(.5);setTarget(2)}}
    challenge="Start with class 2. Switch the correct class and watch the gradient change sign. Then move the weight below zero."
    controls={<><Slider name="Input weight w₁" value={w} set={setW} min={-1} max={1.5} step={.05}/>
      <Slider name="Correct class" value={target} set={setTarget} min={1} max={2} step={1}/></>}
    summary={'Loss = '+fmt(-Math.log(target===2?p:1-p))+'. '+(z>0?
      'The gradient is 2 × '+fmt(upstream)+' ≈ '+fmt(slope)+'. A small descent step will '+(slope<0?'increase':'decrease')+' w₁.':
      z===0?'At the bend we use the common convention of zero derivative.':'The negative input closes the ReLU. The loss still depends on the output biases, but w₁ receives no gradient.')}>
    {label(10,13,'Forward pass',blue,'start')}
    {box(52,46,98,'x = 2')}{arrow(101,46,127,46)}{box(180,46,106,'2w₁ = '+fmt(z))}{arrow(233,46,257,46)}
    {box(307,46,100,'ReLU = '+fmt(h),mint)}
    {arrow(306,62,306,84)}{box(180,101,350,'Class probabilities      '+fmt(1-p)+'     /     '+fmt(p),mint)}
    {label(10,143,'Backward pass',gold,'start')}{arrow(306,118,306,160,gold)}
    {label(303,180,'p₂ − y₂',dim)}{label(180,180,'× ln 3',dim)}{label(57,180,'× gate × 2',dim)}
    {[slope,upstream,err].map((v,j)=><g key={j}>{box(57+j*123,214,100,fmt(v),gold)}</g>)}
    {arrow(252,214,231,214,gold)}{arrow(129,214,108,214,gold)}
  </Explore>
}

function Mixture(){
  const [x,setX]=useState(1),[sigma,setSigma]=useState(2)
  const density=(t:number,m:number)=>Math.exp(-((t-m)**2)/(2*sigma*sigma))
  const r=density(x,0)/(density(x,0)+density(x,4))
  const px=(t:number)=>60+t*48
  return <Explore prediction={{question:"Move x from 1 to 3. Which cluster gets the larger share?",options:["B", "A", "Equal shares"],answer:0,
    why:"B is now one unit away and A is three away. With equal spreads and priors, B gets about 73%.",apply:()=>setX(3)}}
    title="How much does each cluster claim?" height={212} reset={()=>{setX(1);setSigma(2)}}
    challenge="Two equally likely Gaussian groups have means 0 and 4. Slide one observation across the curves. At x = 1, widen both groups and compare their shares."
    controls={<><Slider name="Observation x" value={x} set={setX} min={0} max={5} step={.1}/>
      <Slider name="Shared spread σ" value={sigma} set={setSigma} min={.5} max={4} step={.1}/></>}
    summary={'A receives '+fmt(r)+' of this observation and B receives '+fmt(1-r)+'. '+(x===2?'Equal heights give equal shares at the midpoint.':'Divide A’s height by the sum of both heights. The common density scale cancels.')}>
    {line(12,124,348,124)}
    {[0,4].map((m,i)=><g key={m}>
      {label(px(m),13,i?'B':'A',i?gold:mint)}
      <polyline points={range(141).map(k=>{const t=k/20-1;return px(t)+','+(124-94*density(t,m))}).join(' ')} fill="none" stroke={i?gold:mint} strokeWidth="3" strokeDasharray={i?'6 3':undefined}/>
    </g>)}
    {range(6).map(n=><g key={n}>{label(px(n),139,n,dim)}</g>)}
    {line(px(x),23,px(x),124,dim,true)}
    {[0,4].map(m=><g key={m}>{dot(px(x),124-94*density(x,m),m?gold:mint)}</g>)}
    <rect x="12" y="161" width="336" height="15" fill={gold}/><rect x="12" y="161" width={336*r} height="15" fill={mint}/>
    {label(12,195,'A  '+(100*r).toFixed(1)+'%',mint,'start')}{label(348,195,'B  '+(100*(1-r)).toFixed(1)+'%',gold,'end')}
  </Explore>
}

function Density(){
  const [radius,setR]=useState(.25),[minimum,setM]=useState(3)
  const xs=[0,.1,.2,2],near=(x:number,y:number)=>Math.abs(x-y)<=radius+1e-9
  const counts=xs.map(x=>xs.filter(y=>near(x,y)).length)
  const cores=xs.filter((_,i)=>counts[i]>=minimum)
  const kinds=xs.map((x,i)=>counts[i]>=minimum?'core':cores.some(c=>near(x,c))?'border':'noise')
  const colors={core:mint,border:gold,noise:dim}
  return <Explore prediction={{question:"Shrink the radius to 0.1. Which points remain core?",options:["All three nearby points", "None", "Only 0.1"],answer:2,
    why:"Only 0.1 counts three neighbours including itself. Both endpoints can reach it, so they become border points.",apply:()=>setR(.1)}}
    title="When does a point become noise?" reset={()=>{setR(.25);setM(3)}} height={201}
    challenge="Each row centres a neighbourhood on one point. Try radius 0.10, then 0.20. Count the dots inside each band, including the centre."
    controls={<><Slider name="Radius ε" value={radius} set={setR} min={0} max={2} step={.05}/>
      <Slider name="Minimum count" value={minimum} set={setM} min={2} max={4} step={1}/></>}
    summary={['core','border','noise'].map(k=>k+' = '+kinds.filter(t=>t===k).length).join('   ·   ')+'. A border point reaches a core but lacks enough neighbours to be a core itself.'}>
    {label(25,14,'x',dim)}{label(146,14,'Neighbourhood',dim)}{label(257,14,'Count',dim)}{label(321,14,'Role',dim)}
    {xs.map((x,i)=>{
      const y=52+i*43,color=colors[kinds[i]],lo=Math.max(0,x-radius),hi=Math.min(2,x+radius)
      return <g key={x}>{label(25,y,x)}{line(55,y,231,y)}
        <rect x={55+88*lo-4} width={(hi-lo)*88+8} y={y-12} height="24" rx="5" fill={color} opacity=".21"/>
        {xs.map(t=><g key={t}>{dot(55+t*88,y,near(t,x)?color:grid,3.8)}</g>)}
        {label(257,y,counts[i])}{label(321,y,kinds[i],color)}
      </g>
    })}
  </Explore>
}

function Kink(){
  const [x,setX]=useState(0),[e,setE]=useState(.5)
  const relu=(t:number)=>Math.max(0,t),u=x-e,v=x+e,s=(relu(v)-relu(u))/(2*e)
  const px=(t:number)=>180+95*t,py=(t:number)=>169-95*relu(t)
  return <Explore prediction={{question:"Move x to 0.75 with ε = 0.5. What slope will the estimate show?",options:["0", "1", "0.5"],answer:1,
    why:"The samples at 0.25 and 1.25 both lie on the rising branch. A rise of 1 over a run of 1 gives slope 1.",apply:()=>setX(.75)}}
    title="Check a slope at the ReLU bend" reset={()=>{setX(0);setE(.5)}}
    challenge="The dashed line connects the two samples used to estimate the slope. Move their midpoint a little to the right, then shrink the step."
    controls={<><Slider name="Midpoint x" value={x} set={setX} min={-.75} max={.75} step={.05}/>
      <Slider name="Step ε" value={e} set={setE} min={.05} max={.75} step={.05}/></>}
    summary={'Centred slope = '+fmt(s)+'. '+(x===0?'ReLU has no unique derivative at zero. The symmetric estimate averages the two sides.':u<0&&v>0?'The samples straddle the bend. Reduce ε until both lie on the same side.':'Both samples follow the same straight segment, so the estimate matches its slope.')}>
    {line(180,12,180,182)}{line(15,169,345,169)}
    <path d="M20 169H180L332 17" stroke={blue} strokeWidth="4" fill="none"/>
    {label(12,23,'ReLU(x)',blue,'start')}{label(12,49,'Slope ≈ '+fmt(s),gold,'start')}
    {line(px(u),py(u),px(v),py(v),gold,true)}{dot(px(u),py(u),gold)}{dot(px(v),py(v),gold)}{dot(px(x),py(x),mint,4)}
    {[-1,0,1].map(n=><g key={n}>{label(px(n),188,n,dim)}</g>)}
  </Explore>
}

function Risk(){
  const [n,setN]=useState(1000),[m,setM]=useState(2)
  const gap=(count:number)=>Math.sqrt(Math.log(2*10**m/.05)/(2*count))
  const px=(v:number)=>38+(v-100)*.15,py=(v:number)=>159-390*v
  return <Explore prediction={{question:"Double the sample size to 2,000. What fraction of the bound remains?",options:["About 71%", "Half", "All of it"],answer:0,
    why:"The sample count sits under a square root in the denominator. Doubling it multiplies the gap by 1/√2.",apply:()=>setN(2000)}}
    title="How much data buys a tighter bound?" height={190} reset={()=>{setN(1000);setM(2)}}
    challenge="Hold the rule count fixed and quadruple the sample size from 400 to 1,600. Then increase the number of candidate rules."
    controls={<><Slider name="Examples n" value={n} set={setN} min={100} max={2100} step={100}/>
      <Slider name="Candidate rules M" value={m} set={setM} min={0} max={5} step={1} display={String(10**m)}/></>}
    summary={'At 95% confidence the gap is bounded by '+(100*gap(n)).toFixed(2)+' percentage points for all '+10**m+' fixed candidates under the stated assumptions. The bound can be loose. Measure the actual error separately.'}>
    {[0,.1,.2,.3].map(t=><g key={t}>{line(38,py(t),338,py(t))}{label(33,py(t),Math.round(100*t)+'%',dim,'end')}</g>)}
    {[100,600,1100,1600,2100].map(v=><g key={v}>{label(px(v),177,v,dim)}</g>)}
    <polyline points={range(201).map(k=>px(100+k*10)+','+py(gap(100+k*10))).join(' ')} stroke={mint} strokeWidth="3" fill="none"/>
    {line(px(n),159,px(n),py(gap(n)),gold,true)}{dot(px(n),py(gap(n)),gold,6)}
    {label(338,17,'95% gap bound',mint,'end')}
  </Explore>
}

function Attention(){
  const [width,setWidth]=useState(2),[reverse,setReverse]=useState(false)
  const d=2**width,score=(reverse?-2:2)*Math.log(3)/Math.sqrt(d),p=1/(1+Math.exp(-score))
  return <Explore prediction={{question:"Reverse the score sign at width 4. What is the new output?",options:["4", "3", "2"],answer:2,
    why:"The second weight falls to ¼. The weighted sum becomes ¾ × 1 + ¼ × 5 = 2.",apply:()=>setReverse(true)}}
    title="Mix two values with attention" height={190} reset={()=>{setWidth(2);setReverse(false)}}
    challenge="Keep the raw score magnitudes fixed and change the key width. Does the output move closer to the average of 1 and 5?"
    controls={<><Slider name="Key width d" value={width} set={setWidth} min={0} max={6} step={1} display={String(d)}/>
      <button aria-pressed={reverse} onClick={()=>setReverse(!reverse)}>Negate second score</button></>}
    summary={'Scaled scores are 0 and '+fmt(score)+'. The output is '+fmt(1-p)+' × 1 + '+fmt(p)+' × 5 ≈ '+fmt(1+4*p)+'. Larger widths soften the preference for these fixed scores.'}>
    {[1-p,p].map((v,j)=><g key={j}>
      {label(12,27+47*j,'Value '+(j?5:1),dim,'start')}
      <rect x="85" y={15+47*j} width="198" height="24" rx="4" fill={grid}/>
      <rect x="85" y={15+47*j} width={198*v} height="24" rx="4" fill={j?gold:mint}/>
      {label(348,27+j*47,(v*100).toFixed(1)+'%',j?gold:mint,'end')}
    </g>)}
    {line(28,144,332,144,dim)}
    {range(5).map(t=><g key={t}>{label(28+t*76,169,t+1,dim)}</g>)}
    {dot(28+p*304,144,blue,8)}{label(180,117,'Weighted output = '+fmt(1+4*p),blue)}
  </Explore>
}

// Both hidden units use the same input pair, with opposite weights.
function Xor(){
  const [both,setBoth]=useState(false)
  return <Explore prediction={{question:"Add the second unit. Which corner changes prediction?",options:["(1, 0)", "(0, 1)", "(1, 1)"],answer:1,
    why:"Only (0, 1) has y greater than x. The second unit contributes 1 there and zero everywhere else.",apply:()=>setBoth(true)}}
    title="Why add a second hidden unit?" height={215} reset={()=>setBoth(false)}
    challenge="XOR means exactly one input is 1. The two gold corners should score at least 0.5. Switch on a second ReLU and watch which corner changes."
    controls={<button aria-pressed={both} onClick={()=>setBoth(!both)}>Use both hidden units</button>}
    summary={both?'All four corners agree. Adding the two activations gives the absolute difference between x and y. A single straight cut cannot isolate these opposite corners.':'Three of four agree. At (0, 1) the first unit clips −1 to zero. The second unit can detect the opposite difference.'}>
    {label(110,12,'Input space',dim)}
    <rect x="40" y="38" width="140" height="140" fill="none" stroke={grid}/>
    <path d="M110 178L180 108V178Z" fill={gold} opacity=".23"/>
    {line(110,178,180,108,gold,true)}
    {both&&<><path d="M40 38H110L40 108Z" fill={gold} opacity=".23"/>{line(40,108,110,38,gold,true)}</>}
    {label(23,38,1,dim)}{label(23,178,0,dim)}{label(40,198,0,dim)}{label(180,198,1,dim)}
    {label(12,108,'y')}{label(110,198,'x')}
    {[[0,0],[1,0],[0,1],[1,1]].map(([x,y],i)=>{
      const a=Math.max(0,x-y),b=Math.max(0,y-x),score=a+(both?b:0)
      return <g key={i}>{dot(40+140*x,178-140*y,x===y?blue:gold,12)}
        {label(40+140*x,178-140*y,score,'#101722')}</g>
    })}
    {label(278,26,'Unit A',mint)}{box(278,55,143,'ReLU(x − y)',mint)}
    {label(278,93,'Unit B',both?mint:dim)}{box(278,122,143,both?'ReLU(y − x)':'Off',both?mint:dim)}
    {label(278,163,both?'Score = A + B':'Score = A')}
    {label(278,189,'Shaded ≥ 0.5',gold)}
  </Explore>
}

function Seeds(){
  const [horizontal,setHorizontal]=useState(false),[step,setStep]=useState(0)
  const rows=[1,3,7,9].flatMap(x=>[2,6].map(y=>[x,y]))
  const start=horizontal?[[1,2],[1,6]]:[[1,2],[9,2]]
  const distance=([x,y]:number[],[u,v]:number[])=>(x-u)**2+(y-v)**2
  const assign=(centres:number[][])=>rows.map(p=>Number(distance(p,centres[1])<distance(p,centres[0])))
  const initial=assign(start)
  const means=[0,1].map(j=>{
    const group=rows.filter((_,i)=>initial[i]===j)
    return [0,1].map(d=>group.reduce((s,p)=>s+p[d],0)/group.length)
  })
  const centres=step?means:start,groups=assign(centres)
  const error=rows.reduce((s,p,i)=>s+distance(p,centres[groups[i]]),0)
  const px=(x:number)=>12+21*x,py=(y:number)=>188-21*y
  return <Explore prediction={{question:"After one update, where will the left centre move?",options:["(2, 4)", "(1, 4)", "(5, 2)"],answer:0,
    why:"The left group has x values 1 and 3 and y values 2 and 6 in equal numbers. Their averages give (2, 4). The right group moves to (8, 4).",apply:()=>setStep(1)}}
    title="Can K-means settle on the wrong split?" height={208} reset={()=>{setHorizontal(false);setStep(0)}}
    challenge="The same eight points can reach two stable partitions. Move the centres to the group means, then compare the squared error with the other start."
    controls={<><button aria-pressed={horizontal} onClick={()=>{setHorizontal(!horizontal);setStep(0)}}>Start with stacked centres</button>
      <Slider name="Update" value={step} set={setStep} min={0} max={1} step={1} display={step?'Means':'Seeds'}/></>}
    summary={'Sum of squared distances = '+error+'. '+(step?'Each point still prefers its original group. Another update leaves these centres fixed. '+(horizontal?'Try the side-by-side start to find a smaller error.':'Compare with the stacked start before choosing a fit.'):'The rings show the starting centres. Each segment connects one point to its nearer centre.')}>
    {range(5).map(t=><g key={t}>{line(px(0),py(2*t),px(10),py(2*t))}{label(7,py(2*t),2*t,dim)}</g>)}
    {range(6).map(t=><g key={t}>{label(px(t*2),201,t*2,dim)}</g>)}
    {horizontal?line(px(0),py(4),px(10),py(4),dim,true):line(px(5),py(0),px(5),py(8),dim,true)}
    {rows.map(([x,y],i)=>{
      const [u,v]=centres[groups[i]],color=groups[i]?gold:mint
      return <g key={i}>{line(px(x),py(y),px(u),py(v),color)}{dot(px(x),py(y),color,6)}</g>
    })}
    {centres.map(([x,y],j)=><g key={j}>
      <circle cx={px(x)} cy={py(y)} r="11" fill="none" stroke={j?gold:mint} strokeWidth="2.5"/>
      {label(296,28+j*54,'Centre '+(j+1),j?gold:mint)}{label(296,49+j*54,'('+x+', '+y+')')}</g>)}
    {label(296,143,'Total error',dim)}{box(296,172,86,String(error))}
  </Explore>
}

const tools:Record<string,()=>ReactNode>={'D10-1':Xor,'D14-1':Seeds,'D10-2':Gradient,'D14-2':Mixture,'D14-3':Density,'D16-2':Kink,'D20-1':Risk,'D24-1':Attention}
export const Explorer=memo(function Explorer({anchor}:{anchor:string}){
  const Tool=tools[anchor]
  return Tool?<Tool/>:null
})
