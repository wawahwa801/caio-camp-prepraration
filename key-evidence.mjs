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
export const numerical={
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
 'D16.P1':'Equal activations give equal outgoing derivatives and equal outgoing weights give equal incoming derivatives. Induct over simultaneous SGD steps. Independent noise breaks the premise.',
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
    }else evidence=written[id]
    assert.ok(evidence,id)
    const first=variant(id,0),second=variant(id,1)
    assert.notEqual(first.prompt,second.prompt,id)
    assert.ok(Number.isFinite(first.answer)&&Number.isFinite(second.answer),id)
    const values=[id,skillId(id),p.type,evidence,mistake,first.prompt,Number(first.answer.toPrecision(9))]
    return '| '+values.map(x=>String(x).replaceAll('|','\\|').replaceAll('\n',' ')).join(' | ')+' |'
  })
  return `# Key and retry evidence

Instructor reference. Keep this file outside the practice and timed views. Each **retry checks one component only**. Every exercise also requires reasoning, a proof, a program or a written artifact. A single number never establishes full credit. The site generates subsequent values by index. No retries count toward the 150.

Calculation rows list independently recomputed fields in form order. See [the derivations](key-evidence.mjs) for the operations and [coverage](COVERAGE.md) for the complete deliverables. Theory rows give a witness or marking condition. Open responses allow alternative valid arguments. Lab rows give the validator contract and a rejected mutation. [Runtime fixtures](runner/extended.test.mjs) verify output contracts. [Independent baselines](runner/reference_checks.py) check substantive methods separately. See [the scope and exceptions](CURRICULUM.md).

| ID | Skill | Evidence type | Expected result or test | Likely misconception | First component retry | Answer |
| --- | --- | --- | --- | --- | --- | --- |
${lines.join('\n')}
`
}
