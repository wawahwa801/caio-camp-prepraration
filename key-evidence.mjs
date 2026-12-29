// Independent inputs and operations taken from prompts. Never read solution text
// to compute a result. Values follow the order of the visible fields.
import assert from 'node:assert/strict'

const sum=a=>a.reduce((s,x)=>s+x,0)
const dot=(x,y)=>sum(x.map((v,i)=>v*y[i]))
const points=[[1,0],[0,1],[1,1]]
const joint=[.1,.8,.8,.9].map(p=>p/4)
const spam=.3*.8*.7,other=.7*.1*.2
const weight=[.5*2,-1+.5*2]
const odds=.8/(1-.8)
const sign=[1,-1]
const precision=p=>.8*p/(.8*p+.1*(1-p))
const raw=[0,Math.log(2),0].map(Math.exp)
const probs=raw.map(x=>x/sum(raw))
const sigmoid=z=>1/(1+Math.exp(-z))
const h=[1+2*2,-1+2],z=dot(h,[1,-2])+1
const paths=[.8*.9*.3,.8*.1*.7,.2*.1*.3,.2*.9*.7].map(x=>x/2)
const b=.4*.8+.6*.2
const pool=[1,2,5,6]
const ridge=(scale,target)=>scale*target/(scale**2+1)
const conv=9*8
const masses=[.2*.5,.6*.5]
const score=1/Math.sqrt(2)
const valueA=Math.max(3,0)
const samples=[.9,.7,.3,.1]
const chance=p=>10*p-2*(1-p)
const eps=(size,n,delta)=>Math.sqrt(-Math.log(delta/(2*size))/(2*n))
const noisy=[2,6],mean=sum(noisy)/2
const posterior=.02*.95/(.02*.95+.98*.1)
const rates=[.2,.6].map(p=>.8*p+.1*(1-p))
const soft=[3,1].map(x=>x**2)
const risk=.9*6-1
const hidden=[1+1,2-1],output=dot(hidden,[2,1])
const domain=[1,2,3]
const street=[0,.1,.2,1,1.1,1.2,3]
const near=(a,b)=>Math.abs(a-b)<=.11
const cores=street.filter(x=>street.filter(y=>near(x,y)).length>=3)
const border=street.filter(x=>!cores.includes(x)&&cores.some(y=>near(x,y)))
const kernel=(x,z)=>1-x*z
const delay=[0,2,6],mass=[.5,.25,.25]
const moment=dot(delay,mass),square=dot(delay.map(v=>v**2),mass)
const pc=dot([7-2,1-1],[.6,.8])
const secondClass=Math.exp(Math.log(2))/(1+Math.exp(Math.log(2)))
const reluDiff=e=>(Math.max(0,.02+e)-Math.max(0,.02-e))/(2*e)
const alarm=1-(1-.2)*(1-.5)
export const numerical={
 'D02.P7':[4-5,2*(4-5)*4,2*(4-5)*(-2),2*(4-5)*(4-2)],
 'D02.P8':[-1+.4*5,-1+.4*5/10,-1+.4*5/20],
 'D04.P6':[80-50-(12-9),9/50,9/12],
 'D04.P7':[.8/.2,(.8/.2)**2,.8/(.8+.2),.64/(.64+.04)],
 'D05.P5':[2*2,2*(4-1)**2/4,((1-1)**2+(4-4)**2)/2],
 'D06.P6':[(2+5+11)/3,(5+11)/2,(2+11)/2,(2+5)/2],
 'D09.P8':[9/30,49/70,(Math.abs(6-9)+Math.abs(56-49))/100,(6+56-9-49)/100],
 'D10.P6':[1/2+3/4,1/2+1/4,3/(1+3)],
 'D10.P7':[2+Math.max(0,4-1),5+5*2,5*2,-1*1],
 'D11.P5':[2+.25*4,3+.25*7,4.75+.25*(20-4.75),.75*3+.25*10],
 'D12.P1':[12/4,3*3/4,3/(12+3)],
 'D12.P4':[(1+1+10)/3,(5+4+6)/3,10-1,6-4],
 'D14.P8':[(2+6*5)/8,2*6/8*(5-1)**2,2+6+2*9+6],
 'D14.P9':[1+.5,(1+.5)/3,(0+.5*4)/1.5,(.5*4+10)/1.5],
 'D15.P8':[2,.75*4+.25*2,2+.9*10,.75*4+.25*(2+.9*10)],
 'D16.P7':[2*2,1-.1-.2,1-.3-.1],
 'D17.P6':[(5-3+1)**2,3**2+1,9*(3**2+1),8*10],
 'D17.P7':[(2+5)/40,(18+15)/40,15/(15+5)],
 'D18.P7':[(2+6+6)/4,(4+6+6)/4,2/2,4/2],
 'D19.P3':[[.6,.3,.1].reduce((a,p)=>a+p*p,0),200*(.36+.09+.01),Math.max(.6,.3,.1)],
 'D19.P5':[80-62,70-62,100-(80+70-62),(80+70-2*62)/100],
 'D19.P6':[1/.008,16/.064,(16*8)/64],
 'D20.P7':[.2/.8,.8/.2,.8*.1+.2*.4,.2*.1+.8*.4],
 'D21.P7':[2-1,2*(3-1),2*(2-1),2*3*2-1,11-(1+4+2)],
 'D21.P8':[.9*1+.1*0,.4*1+.6*0,1-.1,1-.9],
 'D22.P9':[Math.max(10/2,6),(Math.max(10,6)+Math.max(0,6))/2,8-6],
 'D23.P1':[1+1+2,0+2+8,(1+1+2)/(2+8)],
 'D23.P4':[4,6,9,4,(Math.abs(5-4)+Math.abs(5-6)+0+Math.abs(6-4))/4],
 'D23.P5':[(-6+6)/6,-6/3,6/3,12/6,2*(9+4+1)/6,1-28/14],
 'D24.P7':[2*4*128**2,8*128*128*2/1024,8*256*256*2/1024],
 'D24.P9':[3+.4,3+.1,3+.4+0,3+.1+2*.3],
 'D25.P3':[6/30,3/5,10*6/30,10*3/5],
 'D02.P4':[(1.2**3-.8**3)/.4,(1.1**3-.9**3)/.2,.2**2/.1**2],
 'D02.P5':[(2+10)/2,.75*2+.25*10,.5/.75,.5/.25],
 'D02.P6':[2-4*.2,2-16*.2,2*(1-.2*2)**2,2*(1-.2*8)**2],
 'D03.P4':[.4*3,-.4*2,dot([.4,-.4,0],[3,2,100])-.1],
 'D04.P4':[.2*.9,.8*.4,dot([.2,.8],[.9,.4])],
 'D04.P5':[(.9+.1)/2,(.9**2+.1**2)/2,.9**2+.1**2],
 'D05.P1':[6**2+6,2*6*2,2*6*2+2],
 'D05.P2':[Math.ceil(103/16),103%16,Math.floor(103/16)*16],
 'D05.P4':[.5*4+3,2-.1*(.5*4+3),2-.1*3],
 'D06.P3':[1+30**2,4**2,1+(30/30)**2],
 'D06.P4':[6+.5*(4-6),6+.5*(10-6),(1**2+2**2)/2],
 'D09.P5':[4,1,(4+.5)/(2*3)],
 'D09.P7':[.4*.6+.6*.95,.1*.6+.9*.95,(.6+.95)/2],
 'D10.P4':[sigmoid(Math.log(9)),.9*(1-.9),sigmoid(0)**2],
 'D10.P5':[5*2*.1,5*(2*.1)**3,5*2**3],
 'D11.P3':[1-.1*(2-1),2-1,1-.1*(2+2-1)],
 'D14.P7':[6**2/8,(36+16)/(36+16+4),2**2],
 'D15.P5':[2+.5*8,.75*6-.25*2,Math.max(3,.75*6-.25*2)],
 'D15.P6':[.8+.2/4,.2*3/4,200*.2*3/4],
 'D17.P4':[3-1+2-4,2-3+5-2,3-2+2-5],
 'D18.P5':[Math.min(4,2)+Math.min(1,3),(4+3)/10],
 'D20.P5':[12/100,9/50,9/50-12/100],
 'D22.P6':[.7+1/Math.sqrt(100),.5+1/Math.sqrt(4),.5+1/Math.sqrt(25)],
 'D22.P7':[2/5,1-(3/5)**2],
 'D25.P2':[6*.8,Math.max(6*.8,2*4*.75)],
 'D02.P3':[-Math.log(.25),-Math.log(1/16),Math.log(.25/(1/16))],
 'D04.P3':[moment,square,square-moment**2],
 'D09.P3':[(.8+.2)/2,(90*.8+10*.2)/100,.1/2,.1*10/100],
 'D09.P4':[1/1,2/4,(1+2/4)/2],
 'D10.P2':[secondClass,secondClass*Math.LN2,secondClass*Math.LN2*3],
 'D10.P3':[sum([.3,-.6,.9])/3,sum([-.3,.6,-.9])/3],
 'D14.P3':[.075/(.075+.025),.75+.25,dot([.75,.25],[2,8])],
 'D14.P4':[3**2,2**2,(2*2)**2,3/2],
 'D14.P5':[pc,2+pc*.6,1+pc*.8,5**2-pc**2],
 'D15.P4':[2/(1-.6),Math.max(2/(1-.6),7),2+.6*7],
 'D16.P3':[reluDiff(.05),reluDiff(.01),Number(.02>0)],
 'D18.P3':[5,2,0].map(v=>(v+1)/(7+3)),
 'D21.P4':[alarm,.2/alarm,.2*.5/.5],
 'D24.P3':[1/(1+2),2/(1+2),dot([1,2],[3,6])/3,dot([1,2,1],[3,6,30])/4],
 'D24.P4':[3*3/3,(9+9+2*9/3)/4,(9+9+2*9)/4],
 'D01.2':[0+3,1+3,Math.min(2+5,1+2+2)],
 'D03.P1':[kernel(0,0),kernel(0,1),kernel(1,1),kernel(0,0)*kernel(1,1)-kernel(0,1)**2],
 'D08.3':domain.flatMap(a=>domain.flatMap(b=>domain.flatMap(c=>a<b&&b<c?[a,b,c]:[]))),
 'D08.P1':[6+2,6+2,Math.min(6+2,1+1+1),1+3+3],
 'D08.P2':[2,Math.min(7,1+2),Math.min(4+2,1+1+2,1+7)],
 'D08.P3':[Math.min(8,6),Math.min(9,7),Math.max(Math.min(8,6),Math.min(9,7),Math.min(4,10)),7-6],
 'D14.P1':[cores.length,border.length,street.length-cores.length-border.length],
 'D22.P2':[4,4+4,Math.min(4,2+1)+4],
 'D01.1':[-2*dot([0,1,2],[1,2,2])/3,-2*sum([1,2,2])/3],
 'D02.1':[-2*5/3,-2*dot([1,2,3],[1,2,2])/3,.05*10/3,.05*22/3],
 'D02.2':[sigmoid(0),.1*(2**2+1+1),sigmoid(.2*2+.1+.1)],
 'D02.P1':[2/6],'D02.P2':[Math.abs(0-2)],
 'D03.1':points.flatMap(x=>points.map(y=>(1+dot(x,y))**2)),
 'D03.2':[...weight,sum(weight)+.2],
 'D03.P2':sign.map((y,i)=>y*([3,4][i]-2)/Math.hypot(3,4)),
 'D04.1':[spam,other,spam/(spam+other)],
 'D04.2':[10+4,...[5,3,2,0].map(x=>(x+1)/14)],
 'D04.3':[sum(joint),joint[2]+joint[3],(joint[2]+joint[3])/sum(joint),joint[3]/sum(joint)],
 'D04.P1':[odds,odds/(odds+4)],
 'D04.P2':[Math.log(.6)-Math.log(.4)+400*(Math.log(.01)-Math.log(.009))],
 'D05.1':[32,16,32,3,20*16+16+16*3+3],
 'D08.1':[1+2,Math.min(1+8,4+2,1+2+2)],
 'D08.2':[Math.min(4,7,5),Math.max(Math.min(4,7,5),Math.min(3,9,2))],
 'D09.1':[70,30,70/100,70/70,2*70/(2*70+30)],
 'D09.P1':[2/(2+8)],'D09.P2':[precision(.5),precision(.01)],
 'D10.1':[2,3*2,(6-1)*2,(6-1)*3],
 'D10.2':[...probs,-Math.log(probs[1])],'D10.P1':[2**2*3+2,2**2*3+2-10],
 'D11.P1':[(2*4-6*2)/8],
 'D13.1':[(2+0)/2,(2-0)/2],'D13.2':[Math.max(4,1/.75),1+.5*.5*4],
 'D13.3':[0,(0+2)/2,6,(0+2)/2],
 'D14.1':[0,(1+8+9)/3,(0+1)/2,(8+9)/2],
 'D14.2':[...masses.map(x=>x/sum(masses)),dot([1,3],[.25,.75])],
 'D14.4':[3+1,3-1,(3+1)/6],'D14.P2':[...soft,soft[0]/sum(soft)],
 'D15.1':[valueA,10,Math.max(3,.8*10)],'D15.2':[risk,2+.25*(risk-2),-1],
 'D15.P1':[3,2+.5*3,1+.5*(2+.5*3)],'D15.P2':[-2,6].map(a=>1+.4*(2+.5*a-1)),
 'D15.P3':[.003/(1-.95)],
 'D16.1':[...h,z,z*z/2],'D16.2':[z,...h.map(x=>x*z)],
 'D16.P2':[-Math.log(sigmoid(-2))],
 'D17.1':[1+Math.floor((32+2-5)/2),16*(5*5*3+1)],
 'D17.2':[Math.max(...pool),10+Math.max(...pool),sum(pool)/4,10+sum(pool)/4],
 'D17.P1':[1+2+1,1*2],'D17.P2':[conv*16,conv+8*16,conv*15-8*16],
 'D18.1':[1,2].map(df=>1+Math.log(3/(df+1))),
 'D18.2':[score,sigmoid(score)],'D18.P1':[10,4,10/Math.sqrt(200),4/Math.sqrt(16)],
 'D20.1':[eps(100,500,.05)],'D20.5':[sum(samples.map((p,i)=>(p-[1,0,1,0][i])**2))/4],
 'D20.P1':[Math.ceil(Math.log(2*50/.01)/(2*.05**2))],
 'D20.P2':[mean,mean-4,sum(noisy.map(x=>(x-mean)**2))/2],
 'D21.1':[b,.1+.8*b,.1+.8*.8],'D21.3':[.6*.2,.4*.8],
 'D21.P1':[Math.max(...paths),sum(paths)],'D21.P2':[2**(5+1)],
 'D22.1':[2+2],'D22.2':[chance(.4),chance(.2)],
 'D24.1':[2,3,6],'D24.2':[dot([1,2],[2,1]),dot([0,1],[1,1]),dot([2,1],[0,1])],
 'D24.3':[40/100,30/50,40/100-30/50],'D24.P2':[...rates,rates[0]-rates[1]],
 'D26.1':[ridge(1,1),ridge(2,2)],'D26.2':[posterior,.02*.95*.95+.98*.1*.1],
 'D26.3':[0+5,Math.min(2+6,2+2+3,3+1+3)],'D26.4':[eps(20,1000,.05),eps(20,100,.05)],
 'D26.5':[...hidden,output,(output-1)**2/2]
}

export function verifyNumbers(schemas,verified){
  assert.deepEqual(Object.keys(numerical).sort(),Object.keys(schemas).sort())
  for(const [id,values] of Object.entries(numerical)){
    const {labels,expected,last}=schemas[id]
    assert.equal(values.length,expected.length,id)
    const draft=a=>labels.map((label,i)=>label+' = '+a[i]).concat(last,'reason').join('\n')
    for(const [i,v] of values.entries()){
      assert.ok(Math.abs(v-expected[i])<1e-10,id+' '+labels[i])
      const attempt=value=>verified(id,draft(values.map((x,j)=>i===j?value:x.toFixed(9))))
      assert.ok(attempt(v.toFixed(id==='D18.2'?3:4)),id+' rounded '+v)
      assert.ok(attempt(Math.round(v*1e7)+'/10000000'),id+' fraction')
      for(const bad of ['', 'Infinity','0/0','1/0','2/3/4','NaN','1e3','0x10','1/'+'9'.repeat(400),v+.001]){
        assert.ok(!attempt(bad),id+' accepted invalid entry '+bad)
      }
    }
  }
  assert.ok(verified('D04.1','Spam joint mass = 21/125\nOther joint mass = 7/500\nPosterior = 12/13\nReasoning\n'))
  assert.ok(verified('D01.1','Weight gradient = −4\nBias gradient = −10/3\nYour answer\n'))
}

// Independent witnesses or minimum evidence for prompts without a single scalar answer.
const written={
 'D01.P4':"Maximum 7, since 50 ≤ 53 < 56. Award only the model mark.",
 'D01.P5':"The stale output is 19 and a clean run gives 28.",
 'D03.P6':"The diagonal is (2,2,3), AB=1 and AC=BC=2. Factor as XXᵀ.",
 'D03.P7':"Uniform conversion requires γ/10000. Two axis-aligned pairs give contradictory requirements.",
 'D05.P6':"Require registration, refreshed optimizer membership and a nonzero update test.",
 'D06.P5':"Rail changes from −2 to 3. Ignoring walk gives zero contribution.",
 'D07.P5':"Two clauses with shared ¬R∨M. A alone witnesses the relaxation.",
 'D07.P6':"A finite solution would require k=k+2. Fresh z removes the cycle.",
 'D08.P7':"Reduced edges 1 and 0. Every fixed-endpoint path shifts by the same constant.",
 'D08.P8':"An empty domain incorrectly prunes (2,1). Copy or undo individual deletions.",
 'D09.P9':"Six appears twice and seven never appears. Rebuild the affected split.",
 'D11.P6':"Naive gain +.15 versus paired −.05. Missing A3 and B1.",
 'D12.P2':"Components have sizes 3,2,1. The latter two balance the first.",
 'D12.P3':"Flags 0,1,0,1. Required outputs disagree at the same filled input.",
 'D12.P5':"The reported V score reuses training data. H must stay separate through model selection.",
 'D12.P6':"Four joined rows include a missing c and duplicated a. Truncation loses b.",
 'D13.P1':"Even parity excludes three. Toggling the path between any two lights realizes the pair.",
 'D13.P2':"Odd case has a unique median. Even minimizers form the closed inner interval.",
 'D13.P3':"Any nonzero constant sequence refutes strictness. The gap is population variance.",
 'D13.P4':"Maximum 7 from A alone or the two first steps.",
 'D13.P5':"The sharp count is m+1 by pigeonhole, with m consecutive integers witnessing sharpness.",
 'D13.P6':"Only n=3 fails. The eventual proof needs a base at 4.",
 'D15.P7':"The dock aliases two reward states. Belief threshold is 5/9.",
 'D16.P6':"The loss remains 13 despite a wrong [8,18] gradient. Correct is [−4,6].",
 'D18.P6':"Four true occurrences, three distinct types and two spurious boundaries. Precision and recall change from (1/2,1/2) to (2/3,1).",
 'D19.P1':"Both oak1 and pine2 overlap. Each intact pair can accompany one singleton.",
 'D19.P2':"Initial accuracy .9 drops to .5. Require a matched tag ablation and controls.",
 'D19.P4':"The best state must survive later parameter mutations and restore the earlier score.",
 'D20.P6':"Finite partial risk is at most δ(1−2⁻ᵐ). Use continuity from below. Telescoping gives δm/(m+1).",
 'D22.P8':"The goal costs at most twice optimum. Example returns 7 instead of 5.",
 'D23.P2':"Purge 6 and 8. Keep 0,2,4 under s≤b−L.",
 'D23.P3':"Order 1,4,2,5,3,6. The second key must receive 4.",
 'D23.P6':"One multiplication by 100 at export. Reject identity and double conversion.",
 'D24.P8':"Both neighbors fall from 12 to 5 after masking the source before mixing.",
 'D25.P4':"Any two positive bases other than 100 with both predictions and reasoning criteria suffice.",
 'D26.P1':"Maximum 8, attained with pair counts 1,3,4.",
 'D26.P2':"First size s≥M/2 and second gain ≥(M−s)/2 suffice.",
 'D26.P3':"P²=P. Null direction u disproves invertibility and the perpendicular space is fixed.",
 'D26.P4':"Sharp interval [.3,.6] from four nonnegative cells. Independence gives .42.",
 'D26.P5':"k=11 is minimal for exact decay and merely sufficient under a bound.",
 'D26.P6':"Keeping the winning index still loses the nonmaximum. Its value restores the pair.",
 'D27.P3':"Both sides equal nΣxᵢ²−(Σxᵢ)². The example gives 6.",
 'D27.P4':"Validate a temporary sibling before atomic replacement. Two pre-replacement stops preserve the old file.",
 'D01.P1':"Only A and B fit as a pair. Their eight marks exceed any feasible single task.",
 'D01.P2':"At one half the inequality fails. A sign table gives the two closed exterior rays.",
 'D01.P3':"Comparisons need frozen splits and distinct outputs associated with their settings.",
 'D03.P5':"An antipodal pair averages to the bias on either ring. Squared radius separates them at any threshold strictly between 1 and 4.",
 'D05.P3':"Repair device alignment of the new offset and targets, retaining integer indices on both execution paths.",
 'D06.P1':"Per fold 3 positives and 12 negatives if independent. Only three positive groups cannot populate four disjoint folds.",
 'D06.P2':"Only the 12 and 18 split clears both minimums. Match folds and compare minority performance.",
 'D07.P3':"True A and false B,C refute the original. Complementary A literals allow a proof by cases.",
 'D07.P4':"Use x=a then y=a. Distinct constant symbols a and b cannot unify. Forward P,Q,R and backward R,Q,P. Reverse implication fails.",
 'D08.P5':"Compare S,A,B,G against S,A,G. Both cost three. Pop order uses the specified secondary key. Changed costs give greedy 11 versus A* 3.",
 'D08.P6':"After Y drops to {2}, X loses every value except 1. Z is already fixed at 3.",
 'D09.P6':"The last available labels have indices 8−3 and 10−3. Ordered features alone do not guarantee valid labels.",
 'D11.P4':"Check parameter differences under a nonzero gradient and verify ID-target pairs separately.",
 'D14.P6':"With count three the bridge is border at minimum four and core at minimum three. Only the latter connects both groups.",
 'D16.P4':"The logarithm of the shifted sum is approximately ln 2. The last-class loss adds exactly 1000.",
 'D16.P5':"Cross two fixed batches with two snapshots. Comparisons within batches isolate model changes.",
 'D17.P5':"Horizontal mirroring reverses the label. Remove it or exchange labels. Fit channel statistics on training only.",
 'D18.P4':"Counts change from [2,1,0] to [0,0,2] when punctuation stays attached to words.",
 'D21.P5':"Eliminating H first gives scopes of four and three variables, compared with two and three when removing A first. Observing A reduces the H-first product to eight, preserving a likelihood on H.",
 'D21.P6':"Each sequence has likelihood .01. The log likelihood across 200 resets is −400 ln 10.",
 'D22.P5':"Width two drops C and cannot reach G. Width three preserves the only successful path.",
 'D24.P6':"Identity factors solve the full-width case. Rank at most two prevents identity on four basis vectors but permits reconstruction on a plane through zero.",
 'D25.P1':"First error doubles instead of squaring. Correct calculation yields 6.5. Test with an input other than 0 or 2.",
 'D27.P1':"The correct pooled mean is (18+32)/10. Ask for totals before checking a delayed example.",
 'D27.P2':"Recover fitted preprocessing, preserve class order, verify an intermediate row and check the reopened output independently.",
 'D03.P3':'Sum both inequalities to bound total slack by 2 from below. Equality needs a score in [−1,1].',
 'D07.P2':'A and C cannot both bind the first variable. A repeated constant A permits x=A, y=B.',
 'D11.P2':'Freeze dropout and running statistics during validation, disable recording, then restore mode. Compare buffers.',
 'D17.P3':'Four rows of 65 trainable scalars. Check buffers as well as parameters, with matched splits.',
 'D20.P3':'Four strict wins in four pairs, empirical bin rates 0 and 1. Small groups do not establish population miscalibration.',
 'D20.P4':'Isolate either point, both or neither. The negative region must be contiguous so 010 is impossible on a triple. Two intervals cover at most two zero runs, so four points shatter and 01010 fails on five.',
 'D21.P3':'A, C and D appear in the two factors containing B. The E factor is constant when C is fixed. Posterior 12/19, choose 1 at cost 7/19.',
 'D22.P3':'At limit 3 the excess costs are 4 and 5. Then 8 and 5, then 8 and 6. The last pass accepts cost 6 through B.',
 'D22.P4':'Both prints are necessary and the real plan requires a reload between them. Costs 3 and 2.',
 'D24.P5':'Five times 12 less four times 11 gives 16. Block equivalent overlapping releases and distinguish proxies from causal effects. Shuffle the pair jointly to assess reliance.',
 'D01.2':'Path via B,C costs 1+2+2=5 versus 7 via A. Pop S,B,C,G. The tight B→C drop is 2.',
 'D01.3':'Offline finite second moment case. Expand around μ. The cross term vanishes, leaving a nonnegative square with equality only at μ. A partial paper response needs a genuine intermediate claim.',
 'D02.3':'Restrict to a line w+td. Curvature 2‖Xd‖²/n+2λ‖d‖² stays nonnegative. Omit the intercept component from the penalty. Rank deficiency at zero penalty permits flat directions.',
 'D03.P1':'The two-point determinant is −1. Coefficients (1,−1) give a negative quadratic form, sufficient to refute validity.',
 'D06.1':'C→B→D→A. Changing one held-out category must leave the fold vocabulary and imputation statistics invariant.',
 'D06.5':'Compare three training rules on the same validation IDs. A deletion strategy still owes predictions on incomplete rows. A training-only fallback is valid.',
 'D07.1':'Assuming ¬R gives ¬Q then ¬P, contradicting P. Forward resolution deriving R is equivalent.',
 'D07.2':'Enumerating FF,FT,TF,TT yields true,false,false,true. A satisfying row and a false row suffice.',
 'D07.3':'Substitute Ada into the universal rule. For the existential alternative a two-person model containing only a different student refutes entailment.',
 'D07.P1':'Some student reads nothing. With one reader of every book and one nonreader, no universally unread book is required.',
 'D08.3':'Among six permutations only 123 increases. Simultaneous pruning first forces the middle value. Full propagation makes MRV redundant.',
 'D08.P1':'BFS removes S,A,B,T. DFS enters S,A,T. Both pay 8 versus 3 via B,C. Discovery and removal differ.',
 'D08.P2':'Reverse distances S,A,B,T are 4,2,3,0. Repair B to 3. Its expansion improves A from 4 to 2. Goal cost 4.',
 'D08.P3':'Compare 6, min(9,x), 4. First wins below 6, both tie at 6, second wins above. At 7 the final branch prunes 10.',
 'D08.P4':'An odd cycle is not two-colorable despite opposite-color support on every edge. Either first color forces equal neighbors.',
 'D09.2':'Partition by person for new-person deployment. Time order alone may share identity. A population shift is possible without information leakage.',
 'D09.3':'Require a large gap, two weak scores and a reliability mismatch as distinct cases. A separate validation threshold avoids selection on the final test.',
 'D10.3':'Each sigmoid slope is ≤¼. Unit weights give exponential decay. Large weights may offset it. ReLU is inactive below zero and has a kink at zero.',
 'D11.1':'Derivatives +2 then −1 accumulate to +1 without clearing. Evaluation mode and graph recording are independent. Integer targets index raw class columns.',
 'D11.3':'Pair seeds, initialization, splits and tuning budgets. Report variability and selection on validation. Either optimizer may win.',
 'D13.4':'Bernoulli squares equal themselves. Cross covariances vanish under independence. Apply Markov to squared error for ε>0. At p=0 or 1 the variance vanishes.',
 'D13.5':'Test capacity by reducing complexity, leakage by regrouping duplicates and shift by stratified diagnostics. Preserve an untouched final comparison.',
 'D14.5':'Direct density ratios give the update m → tanh(m), preserving equal priors. Two iterations from .5 give .4621 and .4318. Jensen or a KL decomposition gives monotonicity for exact updates with positive counts.',
 'D14.P1':'Closed neighborhoods have counts 2,3,2,2,3,2,1. Centers .1 and 1.1 are core, 3 is noise and the other four are border.',
 'D15.5':'Compare actions at one maximizer, then exchange functions. The sup error shrinks by γ. A geometric tail proves convergence for γ<1. At 1 a zero-reward self-loop need not have a unique fixed point.',
 'D16.P1':'Equal activations give equal outgoing derivatives and equal outgoing weights give equal incoming derivatives. Induct over simultaneous SGD steps. Independent noise breaks the premise. A zero ReLU gate kills incoming gradients regardless of step size.',
 'D18.5':'Compare orderless counts, one vector per word and context-specific vectors on the same ambiguity. Include vocabulary sparsity, data demand and pairwise attention cost.',
 'D18.P2':'Addition commutes, so swapping dogs and cats preserves the average. A directed bigram distinguishes the sentences.',
 'D19.5':'250–350 words plus run table, selection evidence, limitations, cost and reproducible artifact. Validate format on a damaged copy. No fixed winning score.',
 'D20.2':'Intervals realize four labelings on a pair but miss 101 on every ordered triple. Right thresholds miss 10 on every pair and shatter one point. Dimensions 2 and 1.',
 'D20.4':'User groups, chronological cut, spatial blocks and ordinary IID folds respectively. Fit transforms inside each split.',
 'D21.2':'The only marginal separation is A and B. Conditioning on C blocks A–D and B–D and opens A–B. Conditioning on D opens A–B. Statistical dependence additionally requires faithfulness.',
 'D21.5':'Evidence probability .001 yields roughly one accepted draw per thousand. Gibbs fixes evidence but deterministic dependencies may disconnect modes. Compare mixing across initializations.',
 'D22.5':'If pickup alone grants the key and unlocking alone enables movement, three necessary actions also suffice. Removing delete effects cannot increase optimal cost.',
 'D22.P1':'Pointwise maximum stays under exact remaining cost. Two exact estimates at the start of a two-unit path sum to 4>2.',
 'D22.P2':'Permanent closure freezes A at 4 and returns 8. Reopening via B lowers A to 3 and returns 7. The B→A drop exceeds edge cost.',
 'D23.1':'Group by site for new-site deployment. Identify at least two dependence risks and freeze metric, output and fallback within budget.',
 'D23.5':'Require an artifact plus a 200-word technical account. A recovery schedule such as 10 minutes to reload, 10 to regenerate and 10 to validate fits the reserve.',
 'D24.5':'Compare all five approaches in 500 words. Accept any justified small-data choice with a concrete use and limitation per approach.',
 'D24.P1':'Row normalization commutes with simultaneous row and column reindexing. Orthogonality cancels the inner permutation. A two-token swap changes the fixed first-row causal access set.',
 'D25.1':'Count causes separately from recoverable marks. Rank two causes and three skills without double counting revisions. Disclose a short history.',
 'D25.2':'Fallback prior odds 1/4 times 28 give posterior 7/8. Equal logits yield loss ln 3 and gradient (1,−2,1)/3. Require changed inputs and recurrence notes.',
 'D25.4':'Choose the maximizing heuristic at the edge origin and bound its successor by the maximum. Check goal zero. Require three proofs, three counterexamples and an independently solved problem for the full sheet.',
 'D26.6':'Two independent equal-quality estimates of .6 or .8 already give an expected selected maximum .75 versus .7. Protect the outer test and pair uncertainty estimates.',
 'D27.1':'Check all seven equations by dimensions and limits. RBF at equal inputs is 1, terminal bootstrap is 0, and mixture and attention rows normalize.',
 'D27.2':'Require ten distinct checks plus a verified ten-minute recovery sequence. Reordering IDs can preserve row count while invalidating the file.',
 'D27.3':'Fallback expands to 7w²−4w+1. Completing the square proves the unique minimum at 2/7. Accept a correctly checked prior derivation.',
 'D27.4':'Budget 300 minutes per rehearsal, preserve rest and include one 20-minute review. Require instructor questions and post-session corrections.'
}
const broken={
 'D03.3':'negative grid score','D05.2':'one output','D05.3':'eight-column checkpoint','D05.4':'label 8 outside eight columns','D05.5':'empty sweep',
 'D06.2':'four folds','D06.3':'negative fit duration','D06.4':'reversed ID order','D11.2':'missing epoch',
 'D12.1':'missing prediction','D12.2':'absent fitted pipeline','D12.3':'empty comparison','D12.4':'one change','D12.5':'reversed, missing, duplicate or illegal row',
 'D14.3':'empty mixture labels','D15.3':'wrong start value','D15.4':'nonadjacent goal jump',
 'D16.3':'increasing loss','D16.4':'discrepant coordinate','D16.5':'unpaired curves',
 'D17.3':'wrong padding','D17.4':'accuracy above one','D17.5':'training mode',
 'D18.3':'missing NB predictions','D18.4':'positive masked weights',
 'D19.1':'missing validation predictions','D19.2':'wrong confusion count','D19.3':'one setting','D19.4':'unchanged stress copy',
 'D20.3':'negative training score','D21.4':'unnormalized posterior','D22.3':'inconsistent optimal costs','D22.4':'duplicate row value',
 'D23.2':'reversed, missing, duplicate or illegal row','D23.3':'one experiment','D23.4':'repeated worst ID',
 'D24.4':'missing query gradient','D25.3':'failed smoke check'
}

export function evidenceTable(lessons,labs,schemas,skillId,variant){
  const lines=lessons.map(({problem:p,mistake})=>{
    const {id}=p
    let evidence
    if(p.type==='calculation'){
      evidence=numerical[id].map((x,i)=>schemas[id].labels[i]+' = '+Number(x.toPrecision(9))).join(', ')
    }else if(p.type==='code'){
      assert.ok(broken[id],id)
      evidence=labs[id].check+' Rejected '+broken[id]+'.'
    }else{
      evidence=written[id]
      if(schemas[id]) evidence+=' Numerical checks include '+numerical[id].map((x,i)=>schemas[id].labels[i]+' = '+x).join(', ')
    }
    assert.ok(evidence,id)
    const first=variant(id,0),second=variant(id,1)
    assert.notEqual(first.prompt,second.prompt,id)
    assert.ok(Number.isFinite(first.answer)&&Number.isFinite(second.answer),id)
    const values=[id,skillId(id),p.type,evidence,mistake,first.prompt,Number(first.answer.toPrecision(9))]
    return '| '+values.map(x=>String(x).replaceAll('|','\\|').replaceAll('\n',' ')).join(' | ')+' |'
  })
  return `# Key and retry evidence

Instructor reference. Keep this file outside the practice and timed views. Each **retry checks one component only**. Every exercise also requires reasoning, a proof, a program or a written artifact. A single number never establishes full credit. The site generates subsequent values by index. No retries count toward the 300.

Calculation rows list independently recomputed fields in form order. See [the derivations](key-evidence.mjs) for the operations and [coverage](COVERAGE.md) for the complete deliverables. Theory rows give a witness or marking condition. Open responses allow alternative valid arguments. Lab rows give the validator contract and a rejected mutation. [Runtime fixtures](runner/extended.test.mjs) verify output contracts. [Independent baselines](runner/reference_checks.py) check substantive methods separately. See [the scope and exceptions](CURRICULUM.md).

| ID | Skill | Evidence type | Expected result or test | Likely misconception | First component retry | Answer |
| --- | --- | --- | --- | --- | --- | --- |
${lines.join('\n')}
`
}
