import {memo, useState, type ReactNode} from 'react'
import './diagrams.css'

const mint='#75e4c5', gold='#ffc17a', blue='#92c6ff', ink='#f1f5fb', dim='#b7c3d6', grid='#434f64'
const range=(n:number)=>Array.from({length:n},(_,i)=>i)
type PanelProps={title:string;caption:string;children:ReactNode;height?:number;options?:string[];choice?:number;choose?:(i:number)=>void}

function Panel({title,caption,children,height=200,options,choice,choose}:PanelProps){
  return <figure className="lesson-diagram">
    <strong>{title}</strong>
    {options&&<div role="group" aria-label={title}>{options.map((option,i)=>
      <button key={option} aria-pressed={i===choice} onClick={()=>choose?.(i)}>{option}</button>)}</div>}
    <svg role="img" aria-label={title} viewBox={'0 0 360 '+height}>{children}</svg>
    <figcaption aria-live={options?'polite':undefined}>{caption}</figcaption>
  </figure>
}

function label(x:number,y:number,t:ReactNode,color=ink,align:'start'|'middle'|'end'='middle'){
  return <text x={x} y={y} fill={color} textAnchor={align} dominantBaseline="middle">{t}</text>
}
function line(x:number,y:number,u:number,v:number,color=grid,dashed=false){
  return <line x1={x} y1={y} x2={u} y2={v} stroke={color} strokeWidth="1.7" strokeDasharray={dashed?'4 4':undefined}/>
}
function arrow(x:number,y:number,u:number,v:number,color=dim){
  return <g>{line(x,y,u,v,color)}<path transform={'translate('+u+' '+v+') rotate('+Math.atan2(v-y,u-x)*180/Math.PI+')'} fill={color} d="M0 0L-8 -4V4Z"/></g>
}
function box(x:number,y:number,w:number,t:string,color=blue){
  return <g><rect x={x-w/2} y={y-15} width={w} height="30" rx="7" stroke={color} fill={color} fillOpacity=".09"/>{label(x,y,t,color)}</g>
}
function dot(x:number,y:number,color=mint,r=5){
  return <circle cx={x} cy={y} r={r} fill={color} stroke="#101722" strokeWidth="1.5"/>
}

function Descent(){
  const [i,set]=useState(1)
  const rate=[.25,.5,1.5][i],w=1+2*rate,loss=(w-2)**2
  const x=(w:number)=>40+74*w,y=(l:number)=>166-34*l
  return <Panel title="One gradient step" options={['η = 0.25','η = 0.5','η = 1.5']} choice={i} choose={set}
    caption={'Start at w = 1 with slope −2. The update lands at w = '+w+', where loss is '+loss+'. '+['Halfway to the minimum.','The slope is now zero.','The step crosses the minimum and raises the loss.'][i]}>
    {[0,1,2,3,4].map(n=><g key={n}>{line(40,y(n),336,y(n))}{label(24,y(n),n,dim)}{label(x(n),185,n,dim)}</g>)}
    {label(27,10,'Loss',dim)}{label(349,185,'w',dim)}
    <path d="M40 30 Q188 302 336 30" stroke={blue} strokeWidth="3" fill="none"/>
    {line(x(1),y(1),x(1),y(0),dim,true)}
    {arrow(x(1)+5,y(1),x(w),y(1),gold)}
    {line(x(w),y(1),x(w),y(loss),gold,true)}
    {dot(x(1),y(1),ink)}{label(73,144,'Start')}
    {dot(x(w),y(loss),gold,6)}
  </Panel>
}

function Margin(){
  const [i,set]=useState(1)
  const value=[.75,1.25,1.5][i],score=2*value-2
  return <Panel title="Where does the positive point land?" height={173} options={['x₁ = 0.75','x₁ = 1.25','x₁ = 1.5']} choice={i} choose={set}
    caption={'Score = '+score+' and slack = '+Math.max(0,1-score)+'. '+['The point is on the wrong side.','The class is right, but the point lies inside the margin.','The point reaches the positive rail.'][i]}>
    <rect x="100" width="160" y="31" height="110" fill={blue} opacity=".09"/>
    {[100,180,260].map((x,j)=><g key={x}>{line(x,31,x,141,j===1?ink:blue,j!==1)}
      {label(x,16,['−1','Score 0','+1'][j],dim)}{label(x,158,[.5,1,1.5][j],dim)}</g>)}
    {line(20,141,340,141,dim)}{label(336,158,'x₁',dim)}
    {[38,68,85].map((x,j)=><g key={x}>{label(x,50+32*j,'−',blue)}</g>)}
    {[284,313,332].map((x,j)=><g key={x}>{label(x,115-34*j,'+',mint)}</g>)}
    {dot(20+value*160,86,gold,12)}{label(20+value*160,86,'+','#141923')}
  </Panel>
}

function Bayes(){
  const [i,set]=useState(1)
  const counts=[10,30],hits=[6,9],a=[10,6,4][i],total=[40,15,25][i]
  return <Panel title="Conditioning changes the denominator" height={154} options={['All cases','Signal','Quiet']} choice={i} choose={set}
    caption={'Of '+total+' selected cases, '+a+' belong to A. The conditional share is '+Math.round(100*a/total)+'%.'}>
    {counts.map((n,j)=><g key={j}>{label(13,38+j*60,j?'B':'A')}
      {range(n).map(k=><g key={k} opacity={!i||(k<hits[j])===(i===1)?1:.16}>
        {dot(43+31*(k%10),j?67+22*Math.floor(k/10):38,k<hits[j]?mint:gold,7)}</g>)}</g>)}
    {line(30,52,341,52)}{dot(87,139,mint)}{label(101,139,'Signal',mint,'start')}{dot(222,139,gold)}{label(236,139,'Quiet',gold,'start')}
  </Panel>
}

function Roc(){
  const [i,set]=useState(3)
  const scores=[.9,.8,.7,.1]
  const tp=Number(i>=1)+Number(i>=3),fp=i-tp
  return <Panel title="Trace the ROC curve" options={['> 0.9',...scores.map(x=>'≥ '+x)]} choice={i} choose={set}
    caption={tp+' true positive'+(tp===1?'':'s')+' and '+fp+' false positive'+(fp===1?'':'s')+'. '+(i===0?'Start with no predicted positives.':i%2?'The new positive moves the point up.':'The new negative moves the point right.')}>
    {label(12,11,'True positive rate',dim,'start')}
    {[0,.5,1].map(n=><g key={n}>{line(35,155-124*n,159,155-124*n)}{line(35+124*n,155,35+124*n,31)}
      {label(19,155-124*n,n,dim)}{label(35+124*n,170,n,dim)}</g>)}
    {label(98,190,'False positive rate',dim)}
    {line(35,155,159,31,dim,true)}
    <polyline points="35,155 35,93 97,93 97,31 159,31" stroke={mint} strokeWidth="3" fill="none"/>
    {dot(35+62*fp,155-62*tp,gold,7)}
    {scores.map((x,j)=><g key={x}>{box(269,43+j*34,156,x+'   '+(j%2?'−':'+')+'   '+(j<i?'accepted':'excluded'),j<i?gold:dim)}</g>)}
  </Panel>
}

function Clusters(){
  const [i,set]=useState(0)
  const [a,b]=[[0,4],[1,6],[5/3,9]][i],mid=(a+b)/2
  const x=(v:number)=>25+v*34
  return <Panel title="K-means moves the boundary" options={['Start','Update 1','Update 2']} choice={i} choose={set} height={152}
    caption={['Point 2 is tied and goes left. The groups have means 1 and 6.','The split moves from 2 to 3.5. Point 3 now belongs to the left group.','The new means are 5/3 and 9. No point switches group on the next assignment.'][i]}>
    {line(25,88,331,88)}{line(x(mid),31,x(mid),101,ink,true)}
    {label(x(mid),15,'Split = '+Number(mid.toFixed(2)))}
    {[a,b].map((v,j)=><g key={j}><path transform={'translate('+x(v)+' 50)'} d="M-8 -6H8L0 7Z" fill={j?gold:mint}/></g>)}
    {range(10).map(n=><g key={n}>{line(x(n),85,x(n),92,dim)}{label(x(n),107,n,dim)}</g>)}
    {[0,2,3,9].map(v=><g key={v}>{dot(x(v),88,v<=mid?mint:gold,8)}</g>)}
    {label(180,136,'▼  center         ●  observation',dim)}
  </Panel>
}

function Bellman(){
  const [i,set]=useState(0)
  return <Panel title="How a reward travels backward" options={['Initial','Sweep 1','Sweep 2']} choice={i} choose={set} height={132}
    caption={['Both states start at zero. Only entering the goal pays a reward.','B receives 5. A still uses the old value of B, which was zero.','A now receives 0 + 0.8 × 5 = 4. B still receives 5.'][i]}>
    {box(49,53,86,'A',blue)}{box(180,53,86,'B',blue)}{box(311,53,86,'Goal',gold)}
    {arrow(92,53,136,53)}{arrow(223,53,267,53)}
    {label(114,30,'+0',dim)}{label(245,30,'+5',dim)}
    {label(49,103,'V = '+(i===2?4:0),mint)}{label(180,103,'V = '+(i?5:0),mint)}{label(311,103,'Terminal',dim)}
    {i>0&&arrow(i===1?270:139,103,i===1?216:85,103,mint)}
  </Panel>
}

// In a sequence, each arrow represents one operation on the preceding row.
const sequences:Record<string,[string,string,string[][]]>={
  'D05-2':['Follow eight images through the network','The batch stays at eight. Flatten changes the representation of each image, and the last layer produces ten raw scores per row.',[
    ['Image batch','8 × 1 × 28 × 28'],['Flatten pixels','8 × 784'],['Linear + ReLU','8 × 64'],['Class logits','8 × 10']]],
  'D12-2':['From model to valid submission','Keep IDs attached to predictions. Check uniqueness and order again after reading the file back.',[
    ['Sample IDs','8, 3'],['Model output','3 → 0.7, 8 → 0.2'],['Join by ID','8 → 0.2, 3 → 0.7'],['Reload CSV','IDs match 8, 3']]],
  'D13-1':['Trace a running minimum','Each update preserves the same claim. The stored value is the smallest number in the prefix read so far.',[
    ['Read 7','minimum = 7'],['Read 3','min(7, 3) = 3'],['Read 5','min(3, 5) = 3'],['Read 2','min(3, 2) = 2']]],
  'D16-1':['Stabilize a row of logits','Subtracting the same maximum from every score preserves the ratios between exponential weights. No large exponential needs to be evaluated.',[
    ['Raw scores','1000, 1000, 1000'],['Subtract max','0, 0, 0'],['Exponentiate','1, 1, 1'],['Divide by sum','1/3, 1/3, 1/3']]],
  'D21-2':['Filter the second observation','The observation probability is 0.52 + 0.07 = 0.59. Divide both weights by that same total to get the new state probabilities.',[
    ['Previous state','0.80, 0.20'],['Predict','0.65, 0.35'],['Weight by evidence','0.52, 0.07'],['Normalize','≈ 0.881, 0.119']]],
  'D24-1':['From similarity to a weighted value','With key width 4, divide by 2 before applying softmax. The larger weight pulls the result toward 5.',[
    ['Raw scores','0, 2 ln 3'],['Scale by 1/√4','0, ln 3'],['Row softmax','1/4, 3/4'],['Mix values','1/4 × 1 + 3/4 × 5 = 4']]]
}

function Sequence({data:[title,caption,steps]}:{data:[string,string,string[][]]}){
  return <Panel title={title} caption={caption} height={192}>
    {steps.map(([title,value],i)=><g key={title} transform={'translate(0 '+(23+48*i)+')'}>
      {i>0&&arrow(13,-36,13,-12,dim)}
      {dot(13,0,i===3?mint:blue,6)}
      {label(30,0,title,dim,'start')}{box(262,0,188,value,i===3?mint:blue)}
    </g>)}
  </Panel>
}

function Split(){
  return <Panel title="Fit the pipeline inside each fold" height={226}
    caption="Only training rows determine the median. Both branches use 4 to fill missing values. The held-out 100 cannot influence that choice.">
    {box(180,21,122,'Split rows')}
    {arrow(155,36,88,61)}{arrow(205,36,272,61)}
    {box(88,77,156,'Train  [2, 4, 6]',mint)}{box(272,77,156,'Held out  [100]',gold)}
    {arrow(88,92,88,119,mint)}{arrow(272,92,272,119,gold)}
    {box(88,135,142,'Fit median = 4',mint)}{box(272,135,142,'Reuse median',gold)}
    {arrow(159,135,201,135,mint)}
    {arrow(88,150,88,178,mint)}{arrow(272,150,272,178,gold)}
    {box(88,194,142,'Fit model',mint)}{box(272,194,142,'Score model',gold)}
    {arrow(159,194,201,194,mint)}
  </Panel>
}

function SearchGraph(){
  return <Panel title="Two routes to the same state" height={177}
    caption="S → B → A costs 2, improving the direct cost of 4. Both routes share A → G, so the cheaper complete route costs 5.">
    {arrow(51,51,190,51)}{label(120,33,'4',dim)}
    {arrow(49,66,106,120,mint)}{label(62,104,'1',mint)}
    {arrow(136,120,195,66,mint)}{label(180,105,'1',mint)}
    {arrow(231,51,306,51,mint)}{label(268,33,'3',mint)}
    {box(30,51,42,'S')}{box(121,135,45,'B',mint)}{box(211,51,40,'A',mint)}{box(327,51,42,'G',gold)}
    {label(240,137,'Best path cost = 5',mint)}
  </Panel>
}

function Network(){
  return <Panel title="Two causes meet at D" height={198}
    caption="A influences both B and C. Given A, the two branches are independent until D is observed. If D is true and B is false, C must be true because D is their OR.">
    {box(180,20,60,'A')}{box(79,97,60,'B',mint)}{box(281,97,60,'C',mint)}{box(180,175,96,'D = OR',gold)}
    {arrow(161,35,98,81)}{arrow(199,35,262,81)}{arrow(98,112,161,159)}{arrow(262,112,199,159)}
    {label(180,98,'Collider ↓',gold)}
  </Panel>
}

function Thresholds(){
  const [i,set]=useState(1)
  const cutoff=[50,180,310][i]
  return <Panel title="Can a threshold label both points?" options={['Left of both','Between','Right of both']} choice={i} choose={set} height={118}
    caption={'Predict 1 to the right of the cutoff. This gives '+['(1, 1)','(0, 1)','(0, 0)'][i]+'. The label pair (1, 0) is impossible because a positive left point forces every point farther right to be positive.'}>
    <rect x={cutoff} width={340-cutoff} y="36" height="45" fill={mint} opacity=".11"/>
    {line(20,58,340,58)}{line(cutoff,32,cutoff,82,gold,true)}{label(cutoff,16,'Cutoff',gold)}
    {[111,249].map((x,j)=><g key={x}>{dot(x,58,x>cutoff?mint:dim,13)}
      {label(x,58,Number(x>cutoff),'#12161f')}{label(x,99,j?'Right point':'Left point',dim)}</g>)}
  </Panel>
}

function Rates(){
  return <Panel title="Same selection rate, different recall" height={189}
    caption="Each row selects four people. Among the four actual positives on the left, group A selects all four and group B selects only one. Their recalls are 100% and 25%.">
    {label(89,15,'Positive',mint)}{label(246,15,'Negative',dim)}
    {line(152,30,152,132,dim,true)}
    {[0,1].map(row=><g key={row}>
      {label(10,55+row*51,row?'B':'A')}
      {range(10).map(k=>{
        const chosen=row?[0,4,5,6].includes(k):k<4
        return <g key={k}>{dot(42+k*31,55+row*51,chosen?gold:grid,12)}
          {label(42+k*31,55+row*51,k<4?'+':'−',chosen?'#141923':ink)}</g>
      })}
    </g>)}
    {dot(56,160,gold,7)}{label(70,160,'Selected',gold,'start')}
    {dot(196,160,grid,7)}{label(210,160,'Unselected',dim,'start')}
  </Panel>
}

export const Diagram=memo(function Diagram({anchor}:{anchor:string}){
  if(sequences[anchor])return <Sequence data={sequences[anchor]}/>
  switch(anchor){
    case 'D02-2':return <Descent/>
    case 'D03-1':return <Margin/>
    case 'D04-1':return <Bayes/>
    case 'D06-1':return <Split/>
    case 'D07-1':return <Panel title="Resolve the complementary literals" height={146}
      caption="If A is false the first clause requires B. If A is true the second requires C. In either case at least one of B and C holds.">
      {box(82,28,120,'A ∨ B')}{box(278,28,120,'¬A ∨ C')}
      {arrow(82,43,145,100)}{arrow(278,43,215,100)}
      {label(180,63,'Eliminate A',gold)}{box(180,116,116,'B ∨ C',mint)}
    </Panel>
    case 'D08-1':return <SearchGraph/>
    case 'D08-2':return <Panel title="When can MAX stop looking?" height={198}
      caption="The left branch guarantees MAX a value of 6. On the right, MIN can already choose 4. No value of the unread leaf can make this branch better for MAX.">
      {box(180,23,102,'MAX = 6',mint)}
      {[88,272].map((x,j)=><g key={x}>{line(180,38,x,80)}{box(x,95,108,j?'MIN ≤ 4':'MIN = 6',j?gold:mint)}</g>)}
      {[40,136,224,320].map((x,j)=><g key={x}>{line(j<2?88:272,110,x,155,dim,j===3)}
        {box(x,170,68,['6','8','4','Skip'][j],j===3?dim:j===2?gold:mint)}</g>)}
    </Panel>
    case 'D09-1':return <Roc/>
    case 'D10-1':return <Panel title="One activation feeds two logits" height={192}
      caption="Both outputs use the shared hidden value 1. Normalizing the exponential weights 1 and 3 gives 0.25 and 0.75. For class two the loss is about 0.288.">
      {box(61,26,102,'Input 2')}{arrow(112,26,201,26)}{label(156,12,'× 0.5',dim)}{box(274,26,144,'ReLU → 1',mint)}
      {arrow(249,41,94,97)}{arrow(274,41,274,97)}
      {label(133,66,'× 0',dim)}{label(312,68,'× ln 3',dim)}
      {box(86,113,125,'Logit 0')}{box(274,113,125,'Logit ln 3')}
      {arrow(86,128,86,153)}{arrow(274,128,274,153)}{label(180,143,'Softmax',dim)}
      {box(86,169,106,'0.25',gold)}{box(274,169,106,'0.75',gold)}
    </Panel>
    case 'D11-1':return <Panel title="Accumulate two equal batches" height={163}
      caption="Scaling each mean loss by one half also halves its gradient. Add the two scaled contributions before taking a single optimizer step.">
      {box(82,24,136,'Gradient 2')}{box(278,24,136,'Gradient 6')}
      {arrow(82,39,82,66)}{arrow(278,39,278,66)}
      {box(82,82,136,'2 ÷ 2 = 1',mint)}{box(278,82,136,'6 ÷ 2 = 3',mint)}
      {arrow(82,97,144,122)}{arrow(278,97,216,122)}{box(180,138,148,'Update with 4',gold)}
    </Panel>
    case 'D14-1':return <Clusters/>
    case 'D15-1':return <Bellman/>
    case 'D18-2':return <Panel title="Cosine compares directions" height={175}
      caption="The vectors (1, 0) and (1, 1) make a 45° angle. Their dot product is 1 and their lengths are 1 and √2, giving cosine 1/√2.">
      {line(68,14,68,151)}{line(53,143,320,143)}
      {line(184,27,184,143,dim,true)}
      {arrow(68,143,184,27,mint)}{arrow(68,143,184,143,gold)}
      <path d="M108 143 A40 40 0 0 0 96.28 114.72" stroke={ink} fill="none"/>
      {label(130,118,'45°')}{label(216,26,'(1, 1)',mint)}{label(217,143,'(1, 0)',gold)}{label(55,159,'0',dim)}
    </Panel>
    case 'D20-2':return <Thresholds/>
    case 'D21-1':return <Network/>
    case 'D22-2':return <Panel title="What changes at a chance node?" height={180}
      caption="The expected payoff of the risky option is 0.5 × 0 + 0.5 × 10 = 5. A worst-case decision assigns it 0 instead and takes the certain 4.">
      {box(180,21,104,'Choose')}{arrow(157,36,76,70)}{arrow(203,36,248,70)}
      {box(71,86,113,'Sure 4',gold)}{box(250,86,120,'Chance',mint)}
      {arrow(226,101,176,139)}{arrow(274,101,320,139)}{label(166,116,'½',dim)}{label(328,116,'½',dim)}
      {box(176,155,54,'0',mint)}{box(320,155,54,'10',mint)}
    </Panel>
    case 'D23-2':return <Panel title="Opposite errors cancel" height={167}
      caption="Each residual is prediction minus observation. The mean is zero, but both sites miss by three units in consistent and opposite directions.">
      {line(28,80,331,80,dim)}{label(13,80,'0',dim)}
      {[3,3,-3,-3].map((v,j)=><g key={j}>
        <rect x={46+72*j} y={v>0?32:80} width="42" height="48" rx="3" fill={v>0?mint:gold}/>
        {label(67+72*j,v>0?55:104,v>0?'+3':'−3','#141923')}
      </g>)}
      {label(103,148,'Site A',mint)}{label(247,148,'Site B',gold)}
    </Panel>
    case 'D24-2':return <Rates/>
    case 'D26-1':return <Panel title="Allocate the 300 minutes" height={148}
      caption="The first three hours include the scan and accessible work. At minute 180 move to hard arguments, then protect the last 30 minutes for checks.">
      {[[20,blue],[160,mint],[90,gold],[30,dim]].map(([n,c],j)=><g key={j}>
        <rect x={15+[0,20,180,270][j]*1.1} y="35" width={Number(n)*1.1} height="26" fill={String(c)} stroke="#131722"/>
        <rect x={15+166*(j%2)} y={j<2?84:117} width="12" height="12" fill={String(c)}/>
        {label(34+166*(j%2),j<2?90:123,['Scan 20','Accessible 160','Hard 90','Check 30'][j],String(c),'start')}
      </g>)}
      {[0,20,180,270,300].map(n=><g key={n}>{label(15+n*1.1,18,n,dim)}</g>)}
    </Panel>
    default:return null
  }
})
