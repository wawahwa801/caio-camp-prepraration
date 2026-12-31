import {timelinePlacements} from './timeline-placements.mjs'
import {readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'

const load=name=>JSON.parse(readFileSync('src/curriculum/'+name+'.json','utf8'))
const inventory=load('inventory'), demos=load('demos'), readiness=load('readiness')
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
  D01:{P4:"partial credit",P5:"execution audit",P1:"Paper triage",P2:"diagnostic",P3:"folder setup,Error and experiment logs",3:'scientific justification,partial credit,execution audit,weakness ranking'},
  D02:{P7:"chain rule",P8:"L2",P4:"finite differences",P5:"SGD",P6:"Two-step descent,Loss surface",P3:"logistic cross-entropy",1:'Partial derivatives,chain rule,MSE,matrix dimensions',2:'logistic cross-entropy',3:'convexity,L2'},
  D03:{P6:"feature map,Gram matrix",P7:"RBF,gamma",P4:"Dual",P5:"Nonlinear separation",P3:"soft margin,hard margin,C",1:'feature map,polynomial kernel,Gram matrix,symmetry,PSD',2:'Hyperplane,support vectors,decision score',3:'C,RBF,gamma,validation grid'},
  D04:{P6:"conditioning",P7:"categorical Naive Bayes",P4:"marginalization",P5:"Hidden class elimination",P3:"expectation,variance",1:'conditioning,Bayes,Conditional independence',2:'categorical Naive Bayes,Laplace smoothing',3:'Joint table,collider'},
  D05:{P5:"broadcasting",P6:"nn.Module",P1:"graph",P2:"Dataset,DataLoader",P3:"Device placement,forward",P4:"rebuild,gradient control",1:'Tensor axes,broadcasting',2:'autograd,Optimizer',3:'FashionMNIST,logits,targets,validation,checkpoint',4:'shape debugging',5:'learning rate'},
  D06:{P5:"ColumnTransformer",P6:"feature engineering",P1:"stratification",P2:"forests,Regularization",P3:"Distance baselines",P4:"boosting,experiment log",1:'Identifiers,groups,time',2:'missing values,ColumnTransformer',3:'matched folds,tuning',4:'export',5:'feature engineering'},
  D07:{P5:"CNF",P6:"Substitution,unification",P3:"soundness",P4:"annotated proofs",P2:"unification",1:'entailment,implication,CNF,resolution,contradiction',2:'Validity,satisfiability',3:'Substitution,unification'},
  D08:{P7:"consistency",P8:"forward checking",P5:"ties",P6:"AC-3",1:'Dijkstra,A*,admissibility,consistency',2:'Minimax,alpha-beta',3:'MRV,forward checking,arc consistency'},
  D09:{P8:"calibration",P9:"cross-validation",P5:"ROC AUC",P6:"Forward chaining",P7:"Imbalance",P3:"macro and weighted F1",P4:"PR AUC",1:'Confusion matrix,accuracy,macro and weighted F1',2:'leakage,shift,cross-validation'},
  D10:{P6:"softmax",P7:"backpropagation",P4:"sigmoid",P5:"Saturation",P2:"backpropagation",P3:"bias shapes",1:'Affine layers,ReLU,backpropagation',2:'softmax,cross-entropy,Logit derivative'},
  D11:{P5:"batch normalization",P6:"controlled runs",P3:"gradient accumulation",P4:"recovery,phase checkpoint",P2:"batch normalization,dropout",1:'dropout,batch normalization',2:'Blank loop',3:'Optimizer comparison,controlled runs'},
  D12:{P1:"Task contract,metric direction",P2:"split",P3:"missingness",P4:"Fold dispersion",P5:"refit,holdout",P6:"export",1:'Task contract,split',2:'missingness',3:'Model comparison,metric direction',4:'isolated improvements',5:'refit,export'},
  D13:{6:"Prediction time,Duplicate records",7:"Units and missing values",8:"Rates and transformations,Cyclic time",9:"Interactions,Paired validation",10:"Paired validation",P7:"Categorical encoding",P8:"Prediction time",P9:"Units and missing values"},
  D14:{P10:"SSE,centroids",P8:"SSE,centroids",P9:"mixture weights,EM iterations",P6:"DBSCAN,noise",P7:"covariance,SVD",P3:"density,Latent assignment",P4:"scaling,boundary",P5:"PCA,reconstruction",1:'Distance,SSE,centroids,initialization',2:'mixture weights,responsibility,EM iterations',3:'Clustering comparison',4:'Centering,eigenvectors,PCA,reconstruction',5:'likelihood,local optima'},
  D15:{P9:"Bellman",P7:"States,policy",P8:"Q-learning",P5:"transitions,rewards",P6:"exploration,Return curves",P4:"Policy iteration",1:'discount,Bellman,value iteration',2:'Q-learning',3:'gridworld',4:'learning curve'},
  D16:{P6:"NumPy graph",P7:"Three classes",P4:"stable softmax,mean loss",P5:"Minibatch SGD and loss curves",P3:"ReLU kink",1:'NumPy graph',2:'full gradients',3:'Three classes,training',4:'coordinate checks,ReLU kink'},
  D17:{P6:"sharing",P7:"confusion",P4:"Sliding filter",P5:"Normalization,augmentation",P3:"transfer",1:'channels,padding,stride,sharing',2:'pooling',3:'checkpoint',4:'MLP comparison',5:'confusion'},
  D18:{P6:"n-grams",P7:"Embeddings",P4:"Tokenization",P5:"failure analysis,Embeddings",P3:"n-grams,smoothing,language models",1:'counts,TF-IDF',2:'attention',3:'sparse classifiers',5:'context'},
  D19:{P1:"Image split",P2:"text split",P3:"baseline,class balance",P4:"checkpoint",P5:"error analysis",P6:"Technical report",1:'class balance',2:'baseline',3:'Controlled comparison',4:'error analysis',5:'artifact'},
  D20:{P8:"Population risk",P6:"union bound",P7:"shift",P5:"Population risk,empirical risk",P3:"Calibration and discrimination",P4:"VC dimension",1:'Hoeffding,union bound,PAC',2:'Shattering,VC dimension',3:'capacity',4:'shift',5:'calibration'},
  D21:{P7:"factorization",P8:"HMM prediction",P5:"Elimination order",P6:"Underflow",P3:"Blankets",P4:"colliders,d-separation",1:'factorization',2:'chains,forks,colliders,d-separation',3:'HMM prediction,emission,normalization,likelihood',4:'elimination'},
  D22:{P8:"Weighted A*",P9:"expectimax",P5:"beam search",P6:"MCTS",P7:"optimization heuristics",P3:"IDA*",P4:"Delete relaxation",1:'A*,Dijkstra',2:'expectimax',3:'seeded maze',5:'planning'},
  D23:{P1:"metric",P2:"risks,split",P3:"output contract",P4:"Baseline",P5:"residuals",P6:"Failure classification",1:'metric,split,output contract,risks',2:'Baseline',3:'isolated changes',4:'subgroups',5:'artifact'},
  D24:{P7:"cost",P8:"self-supervision",P9:"cold start",P6:"Autoencoder",P3:"Scaled attention",P4:"bagging,boosting",P5:"privacy,Attribution limits",1:'Scaled attention,shapes,cost',2:'factorization,cold start',3:'fairness',5:'self-supervision,transfer'},
  D25:{P3:"Recurring skills",P4:"Reteaching",P1:"first error",P2:"time tradeoff",1:'Recurring skills,recoverable marks',2:'retest'},
  D26:{P1:"accessible problems",P2:"partial credit",P3:"checking",P4:"Assumptions",P5:"signs",P6:"justifications"},
  D27:{P3:"proofs",P4:"workflow rehearsal",P1:"Persistent errors",P2:"Readiness,camp logistics",1:'formula derivation',2:'workflow rehearsal',3:'proofs'}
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
      '**Quick refresher**　'+readiness[anchor].question,'','**Reasoning**　'+readiness[anchor].reason,'',
      '#### '+b.introduction.heading,'',b.introduction.paragraphs.join('\n\n'),'',
      '**Quick check**　'+b.introduction.question,'','**Reasoning**　'+b.introduction.answer,'',
      '#### '+b.heading,'',...lesson.split('\n\n').flatMap((p,j)=>[...(b.signposts[j]?['##### '+b.signposts[j],'']:[]),p,'']),
      '**Predict**　'+b.prediction.question,'',b.prediction.options.join(' / '),'',
      '**Example**　'+example,'','**Common mistake**　'+b.prediction.repair,'',
      '**Try it**　'+practice,'','**Starting hint**　'+b.practiceHint,'','**Check your approach**　'+b.check,'',b.bridge,'')
    if(demos[anchor]) report.push('Python demonstration in [demos.json](src/curriculum/demos.json) under `'+anchor+'`.','')
    report.push('| Day | Block | Concept or skill | Priority | Practice | Review |','|---|---|---|---|---|---|')
    for(const topic of [...topics,'Apply the section check',...(i===blocks.length-1?['Meet the day pass condition']:[])]){
      const related=Object.entries(links[day]??{}).filter(([,topics])=>topics.split(',').includes(topic))
      const practiceIds=related.map(([code])=>day+'.'+code)
      for(const id of practiceIds)assert.ok(ids.has(id))
      const practiceId=practiceIds.join(', ')
      report.push('| '+[day,anchor,topic,optional.has(topic)?'Optional route':'Required',practiceId,'Reviewed'].join(' | ')+' |')
      count++
    }
    report.push('')
  }
}
assert.deepEqual(new Set(Object.keys(readiness)),anchors)
assert.equal(new Set(Object.values(readiness).map(x=>x.question)).size,anchors.size)
assert.equal(ids.size,300)
assert.equal(placed.length,300)
assert.deepEqual(new Set(placed),ids)
for(const key of Object.keys(demos)) assert.ok(anchors.has(key))
const output=report.join('\n')
if(process.argv.includes('--write')) writeFileSync('CHAPTERS.md',output)
else assert.ok(readFileSync('CHAPTERS.md','utf8')===output,'Refresh CHAPTERS.md with node chapters.mjs --write')
console.log(anchors.size+' teaching sections, '+count+' inventory rows and '+Object.keys(demos).length+' Python demonstrations')
