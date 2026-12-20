import {memo,useState} from 'react'
import {Panel,mint,gold,blue,dim,grid,range,label,line,arrow,box,dot} from './FigureParts'

function Price(){
  const [i,set]=useState(0)
  const [w,b]=[[2,1],[2.1,1],[2.2,1]][i]
  const y=3*w+b,r=y-9
  return <Panel title="Follow a three-kilometre trip" options={['Start','Add 0.10 per km','Add 0.20 per km']} choice={i} choose={set} height={149}
    caption={'The prediction is '+y.toFixed(1)+'. It falls short of 9 by '+(-r).toFixed(1)+'. Squaring that difference gives '+(r*r).toFixed(2)+'.'}>
    {box(78,23,136,'3 × '+w+' + '+b)}{arrow(146,23,204,23)}{box(275,23,142,'Predict '+y.toFixed(1),mint)}
    {arrow(275,38,275,78)}{label(261,58,'Subtract 9',dim,'end')}
    {box(275,94,142,'Error '+r.toFixed(1),gold)}{arrow(204,94,146,94)}{label(175,119,'Square',dim)}
    {box(78,94,136,'Loss '+(r*r).toFixed(2),gold)}
  </Panel>
}

function Lift(){
  const [i,set]=useState(0)
  return <Panel title="One extra coordinate makes a straight cut possible" height={180}
    options={['Number line','Add x²']} choice={i} choose={set}
    caption={i?'The two outer points rise to height 4. A horizontal line at height 2 separates the triangle from both circles.':'Any single cut between the points leaves the triangle with one of the circles. Try adding the squared coordinate.'}>
    {line(32,144,334,144,dim)}
    {i===0&&<>{line(123,65,123,153,gold,true)}{label(123,46,'Example cut',gold)}
      {label(235,104,'Still together',dim)}{line(180,121,285,121,dim)}</>}
    {i===1&&<>{line(32,144,32,16,dim)}{label(16,36,4)}{label(16,90,2)}{line(32,90,334,90,gold,true)}
      {label(180,72,'Cut at height 2',gold)}
      {[75,285].map(x=><g key={x}>{arrow(x,139,x,50,dim)}</g>)}</>}
    {[75,180,285].map((x,j)=><g key={x}>
      {j===1?<path d="M180 133 l10 18 h-20Z" fill={blue}/>:dot(x,i?36:144,mint,9)}
      {label(x,166,['−2','0','2'][j])}</g>)}
  </Panel>
}

function Epochs(){
  const [i,set]=useState(1)
  const loss=[.62,.49,.54]
  return <Panel title="Which checkpoint should we keep?" height={173}
    options={['Epoch 1','Epoch 2','Epoch 3']} choice={i} choose={set}
    caption={'Validation loss is '+loss[i]+'. '+['Validation loss drops at the next checkpoint.','This is the lowest validation loss. Save these weights.','Loss has risen by 0.05 since epoch 2. Restore the earlier weights.'][i]}>
    {label(15,13,'Validation loss',dim,'start')}
    {line(24,147,336,147)}
    {loss.map((v,j)=><g key={j}>
      <rect x={47+98*j} y={147-158*v} width="70" height={158*v} rx="4" fill={i===j?mint:grid}/>
      {label(82+98*j,134-158*v,v)}{label(82+98*j,161,'Epoch '+(j+1),dim)}
    </g>)}
  </Panel>
}

function Folds(){
  const [i,set]=useState(0)
  return <Panel title="Give every fold a turn" height={154} choice={i} choose={set}
    options={['Round 1','Round 2','Round 3']}
    caption={'Fit both models on '+['B and C','A and C','A and B'][i]+'. Score both on '+['A','B','C'][i]+' so neither model gets easier examples.'}>
    {['A','B','C'].map((v,j)=><g key={j}>{label(66+j*114,15,'Fold '+v)}
      {box(66+j*114,50,102,j===i?'Validate':'Train',j===i?gold:blue)}
      {arrow(66+j*114,68,66+j*114,90)}
      {box(66+j*114,109,102,j===i?'Validate':'Train',j===i?gold:blue)}</g>)}
    {label(180,141,'Top row is model 1. Bottom row is model 2.',dim)}
  </Panel>
}

function Projection(){
  const [i,set]=useState(0)
  return <Panel title="Project the same cloud onto two rulers" height={200} options={['Horizontal','Vertical']} choice={i} choose={set}
    caption={i?'The two wide points collapse onto the centre. The vertical axis keeps 2 of 10 squared units of spread, or 20%.':'The two tall points collapse onto the centre. The horizontal axis keeps 8 of 10 squared units of spread, or 80%.'}>
    {line(18,92,342,92,i?grid:mint)}{line(180,9,180,175,i?mint:grid)}
    {[[-2,0],[2,0],[0,1],[0,-1]].map(([a,b],j)=>{
      const x=180+a*65,y=92-b*65
      const lost=i?a:b
      return <g key={j}>{lost!==0&&arrow(x,y,180+Math.sign(a)*11,92-Math.sign(b)*11,gold)}
        {dot(x,y,lost?gold:mint,7)}{label(x+(!a?17:0),y+(a?21:0),'('+a+', '+b+')',dim,a?'middle':'start')}</g>
    })}
    {dot(180,92,gold,7)}{label(180,188,'Gold points move to the origin.',gold)}
  </Panel>
}

function GridImages({split}:{split:boolean}){
  return <Panel title={split?'Keep related images together':'What happens when the input is flipped?'} height={161}
    caption={split?'Each row shows three views of one object. Keeping every view together tests recognition of an unseen object.':'The arrow changes direction after a horizontal flip. A training label of “left” would now be wrong.'}>
    {split?['Train','Train','Validate'].map((s,j)=><g key={j}>
      {label(12,27+j*52,'Object '+(j+1),dim,'start')}
      {range(3).map(k=><g key={k} transform={'translate('+(112+k*44)+' '+(27+j*52)+') rotate('+(k-1)*25+')'}>
        <rect x="-15" y="-15" width="30" height="30" rx="6" fill={grid}/>
        <path d={['M-10 9L0 -10L10 9Z','M-9 -9H9V9H-9Z','M-10 0H10M0 -10V10'][j]} stroke={mint} strokeWidth="3" fill="none"/>
      </g>)}
      {box(291,27+j*52,106,s,j===2?gold:blue)}
    </g>):[0,1].map(j=><g key={j}>
      <rect x={20+182*j} y="12" width="138" height="108" rx="9" fill={grid}/>
      <path transform={'translate('+(89+182*j)+' 66) scale('+(j?-1:1)+' 1)'} d="M-46 0L-8 -34V-13H45V13H-8V34Z" fill={j?gold:mint}/>
      {label(89+182*j,141,j?'Flipped · right':'Original · left')}
    </g>)}
  </Panel>
}

export const IntroGraphic=memo(function IntroGraphic({anchor}:{anchor:string}){
  switch(anchor){
    case 'D01-1':return <Panel title="Two pieces of a minimum proof" height={136}
      caption="Every route costs at least 12. One actual route costs exactly 12. Together those facts pin down the minimum.">
      {box(88,24,164,'Bridge 5 + ferry 7')}{box(272,24,158,'Route costing 12')}
      {arrow(88,41,88,63)}{arrow(272,41,272,63)}
      {label(88,77,'Minimum ≥ 12',gold)}{label(272,77,'Minimum ≤ 12',blue)}
      {box(180,115,165,'Minimum = 12',mint)}
    </Panel>
    case 'D02-1':return <Price/>
    case 'D03-2':return <Lift/>
    case 'D05-3':return <Epochs/>
    case 'D06-2':return <Folds/>
    case 'D14-4':return <Projection/>
    case 'D17-2':return <GridImages split={false}/>
    case 'D18-1':return <Panel title="The same counts can tell opposite stories" height={160}
      caption="Both sentences have one of each word. The first pair of neighbouring words tells us who does the chasing.">
      {['Dogs chase cats','Cats chase dogs'].map((t,j)=><g key={t}>
        {label(9,24+j*46,t,dim,'start')}{arrow(135,24+j*46,175,24+j*46)}
        {box(263,24+j*46,152,j?'cats chase':'dogs chase',j?gold:mint)}
      </g>)}
      {line(12,99,348,99)}{label(180,119,'Word counts in both sentences',dim)}
      {label(180,143,'cats × 1       chase × 1       dogs × 1')}
    </Panel>
    case 'D19-1':return <GridImages split/>
    case 'D25-2':return <Panel title="Count the observations behind each mean" height={156}
      caption="The larger group contributes four of the six observations. Its mean gets twice the weight of the smaller group’s mean.">
      {range(6).map(j=><g key={j}>{dot(40+j*56,29,j<2?blue:gold,20)}{label(40+j*56,29,j<2?3:9,'#121722')}</g>)}
      {label(68,73,'2 × 3 = 6',blue)}{label(236,73,'4 × 9 = 36',gold)}
      {arrow(68,87,104,108)}{arrow(236,87,208,108)}{box(180,128,228,'(6 + 36) ÷ 6 = 7',mint)}
    </Panel>
    case 'D27-1':return <Panel title="Move halfway toward the target" height={137}
      caption="The full correction is −2. A learning rate of 0.5 applies −1, moving the estimate from 4 to 3.">
      {line(30,72,330,72,dim)}{arrow(300,44,180,44,gold)}{label(240,24,'Change −1',gold)}
      {[2,3,4].map((n,j)=><g key={n}>{dot(60+j*120,72,[mint,gold,blue][j],8)}
        {label(60+j*120,97,n)}{label(60+j*120,120,['Target','New','Old'][j],dim)}</g>)}
    </Panel>
    default:return null
  }
})
