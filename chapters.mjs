import {timelinePlacements} from './timeline-placements.mjs'
import {readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'

const load=name=>JSON.parse(readFileSync('src/curriculum/'+name+'.json','utf8'))
const inventory=load('inventory'), demos=load('demos')
const anchors=new Set(), placed=[]
const ids=new Set([...readFileSync('COVERAGE.md','utf8').matchAll(/^\| D\d+ \| (D\d+\.P?\d+) /gm)].map(m=>m[1]))
const report=['# Timeline teaching inventory','',
  'Each row inherits its prerequisite, outcome, worked example, derivation, ungraded check and evidence from the section linked by its anchor. Block order determines the reading sequence. Only the practice column denotes an exercise connection. A blank leaves the concept with its embedded check and no claimed bank match. Reviewed rows are anchored to the tested section snapshots in timeline-evidence.json. See TIMELINE-REVIEW.md for the scope and limitations. Line numbers count Timeline paragraphs including blank lines.','',
  'The source is [inventory.json](src/curriculum/inventory.json). Run `node chapters.mjs --write` to regenerate. See [exercise coverage](COVERAGE.md) for individual priorities, difficulty and assessed outputs.','']
const advanced=new Set(['D03-2','D14-2','D16-1','D16-2','D20-1','D21-1','D22-2','D24-1'])
const introductory=new Set(['D01-1','D01-2','D04-1','D05-1','D06-1','D27-2'])
const optional=new Set(['transfer','Official and local routes'])
// A problem link means the named concept has related practice. Placement alone
// is insufficient, particularly on ungraded or post-submission sections.
const links = {
  D01:{3:'scientific justification,partial credit,execution audit,weakness ranking'},
  D02:{1:'Partial derivatives,chain rule,MSE,matrix dimensions',2:'logistic cross-entropy',3:'convexity,L2'},
  D03:{1:'feature map,polynomial kernel,Gram matrix,symmetry,PSD',2:'Hyperplane,support vectors,decision score',3:'C,RBF,gamma,validation grid'},
  D04:{1:'conditioning,Bayes,Conditional independence',2:'categorical Naive Bayes,Laplace smoothing',3:'Joint table,collider'},
  D05:{1:'Tensor axes,broadcasting',2:'autograd,Optimizer',3:'FashionMNIST,logits,targets,validation,checkpoint',4:'shape debugging',5:'learning rate'},
  D06:{1:'Identifiers,groups,time',2:'missing values,ColumnTransformer',3:'matched folds,tuning',4:'export',5:'feature engineering'},
  D07:{1:'entailment,implication,CNF,resolution,contradiction',2:'Validity,satisfiability',3:'Substitution,unification'},
  D08:{1:'Dijkstra,A*,admissibility,consistency',2:'Minimax,alpha-beta',3:'MRV,forward checking,arc consistency'},
  D09:{1:'Confusion matrix,accuracy,macro and weighted F1',2:'leakage,shift,cross-validation'},
  D10:{1:'Affine layers,ReLU,backpropagation',2:'softmax,cross-entropy,Logit derivative'},
  D11:{1:'dropout,batch normalization',2:'Blank loop',3:'Optimizer comparison,controlled runs'},
  D12:{1:'Task contract,split',2:'missingness',3:'Model comparison,metric direction',4:'isolated improvements',5:'refit,export'},
  D14:{1:'Distance,SSE,centroids,initialization',2:'mixture weights,responsibility,EM iterations',3:'Clustering comparison',4:'Centering,eigenvectors,PCA,reconstruction',5:'likelihood,local optima'},
  D15:{1:'discount,Bellman,value iteration',2:'Q-learning',3:'gridworld',4:'learning curve'},
  D16:{1:'NumPy graph',2:'full gradients',3:'Three classes,training',4:'coordinate checks,ReLU kink'},
  D17:{1:'channels,padding,stride,sharing',2:'pooling',3:'checkpoint',4:'MLP comparison',5:'confusion'},
  D18:{1:'counts,TF-IDF',2:'attention',3:'sparse classifiers',5:'context'},
  D19:{1:'class balance',2:'baseline',3:'Controlled comparison',4:'error analysis',5:'artifact'},
  D20:{1:'Hoeffding,union bound,PAC',2:'Shattering,VC dimension',3:'capacity',4:'shift',5:'calibration'},
  D21:{1:'factorization',2:'chains,forks,colliders,d-separation',3:'HMM prediction,emission,normalization,likelihood',4:'elimination'},
  D22:{1:'A*,Dijkstra',2:'expectimax',3:'seeded maze',5:'planning'},
  D23:{1:'metric,split,output contract,risks',2:'Baseline',3:'isolated changes',4:'subgroups',5:'artifact'},
  D24:{1:'Scaled attention,shapes,cost',2:'factorization,cold start',3:'fairness',5:'self-supervision,transfer'},
  D25:{1:'Recurring skills,recoverable marks',2:'retest'},
  D27:{1:'formula derivation',2:'workflow rehearsal',3:'proofs'}
}
let count=0
assert.equal(Object.keys(inventory).length,27)
for(const [day,{lines,blocks,pass}] of Object.entries(inventory)){
  assert.ok(pass && lines[1]>=lines[0])
  report.push('## '+day+' · Timeline '+lines.join('–'),'','**Pass evidence**　'+pass,'')

  const [first,placements]=timelinePlacements[Number(day.slice(1))-1]
  report.push('| Timeline paragraph | Where to verify instruction or practice |','|---|---|')
  for(const [offset,placement] of [...placements].entries()){
    const sections=placement==='*'?blocks:[blocks[Number(placement)-1]]
    report.push('| '+(first+offset)+' | '+sections.map(block=>block.anchor).join(', ')+' |')
  }
  report.push('')
  for(const [i,b] of blocks.entries()){
    const {anchor,problems,title,topics,requires,lesson,example,practice}=b
    assert.equal(anchor,day+'-'+(i+1))
    for(const id of problems) assert.ok(ids.has(id)&&id.startsWith(day+'.'),anchor)
    placed.push(...problems)
    assert.ok(!anchors.has(anchor)&&topics.length&&requires&&lesson&&example&&practice)
    anchors.add(anchor)
    const level=advanced.has(anchor)?'Advanced':introductory.has(anchor)?'Introductory':'Intermediate'
    report.push('### '+anchor+' · '+title,'',
      (problems.length?'Practice sequence '+problems.join(', '):'Standalone teaching')+' · '+level+' · Requires '+requires,'',
      '**Reasoning**　'+lesson,'','**Example**　'+example,'',
      '**Outcome and check**　'+practice,'')
    if(demos[anchor]) report.push('Python demonstration in [demos.json](src/curriculum/demos.json) under `'+anchor+'`.','')
    report.push('| Day | Block | Concept or skill | Priority | Practice | Review |','|---|---|---|---|---|---|')
    for(const topic of [...topics,'Apply the section check',...(i===blocks.length-1?['Meet the day pass condition']:[])]){
      const related=Object.entries(links[day]??{}).find(([,topics])=>topics.split(',').includes(topic))
      const practiceId=related?day+'.'+related[0]:''
      if(practiceId) assert.ok(ids.has(practiceId))
      report.push('| '+[day,anchor,topic,optional.has(topic)?'Optional route':'Required',practiceId,'Reviewed'].join(' | ')+' |')
      count++
    }
    report.push('')
  }
}
assert.equal(ids.size,150)
assert.equal(placed.length,150)
assert.deepEqual(new Set(placed),ids)
for(const key of Object.keys(demos)) assert.ok(anchors.has(key))
const output=report.join('\n')
if(process.argv.includes('--write')) writeFileSync('CHAPTERS.md',output)
else assert.ok(readFileSync('CHAPTERS.md','utf8')===output,'Refresh CHAPTERS.md with node chapters.mjs --write')
console.log(anchors.size+' teaching sections, '+count+' inventory rows and '+Object.keys(demos).length+' Python demonstrations')
