import checksByTopic from './topicChecks.json'
const topicChecks:Record<string,string[]>=checksByTopic
import source from './syllabus-2026.json'
import {cases} from './Cases'

export const version='2026-10-29'
export const chapters=['Introduction','Search','Knowledge Representation and Reasoning','Machine Learning','Society, Ethics and Professionalism','Logical Representation and Reasoning','Probabilistic Representation and Reasoning','Planning','Agents','Natural Language Processing','Robotics','Perception and Computer Vision']
const ends=[25,67,83,192,215,231,243,256,282,308,333,346]
type Depth='A'|'B'|'C'
type Evidence={depth:Depth;anchors:string[];questions:string[];requires:string;example:string;check:string;gap:string;related:number[]}
const evidence=new Map<number,Evidence>()
const words=(s:string)=>s.split(' ').filter(Boolean)
function link(range:string,depth:Depth,anchors:string,requires:string,example:string,check:string,questions='',gap=''){
 const ids=range.split(',').flatMap(r=>{
  const [first,last=first]=r.split('-').map(Number)
  return Array.from({length:last-first+1},(_,i)=>first+i)
 })
 for(const id of ids){
  if(evidence.has(id)||!source[id-1])throw Error('Invalid syllabus mapping '+id)
  evidence.set(id,{depth,anchors:words(anchors),requires,example,check,questions:words(questions),gap,related:ids.filter(n=>n!==id)})
 }
}
function defer(range:string,requires:string){
 link(range,'C','',requires,'','','','Deferred')
}
link('1-7,22,24-25','B','D00','None','A delivery agent and an imitation test','Give an example where a convincing response hides poor decisions.')
link('8-13,23','B','D00','States and actions','Classify chess, traffic and a warehouse','Change a sensor and reclassify all five axes.')
link('14-21,257-258','B','D00','Observation and action','Choose a delivery controller','Explain when a reflex needs memory or a utility model.')
link('26-31,53-56','A','D08-1-stage','Graphs','A delivery state and its successors','Close a road and rebuild the frontier.')
link('32-36,44','A','D08-1-stage','State space','Queue, stack and cost order','Trace each order on a weighted cycle and bound memory.','D08.P1 D22.3')
link('37-38,42-43,61','A','D08-1-stage D22-1','Path costs','Reopen a cheaper path','Construct a failed greedy choice and prove admissibility.','D08.1 D22.1 D22.P3')
link('39-41,58,60,64-66','B','D21-1-more','Scores','Escape a local optimum','Compare a tabu move and a cooled acceptance test.','D22.P7')
link('57','B','D08-1-stage D21-1-more','Local moves','Ridges and saddle points','Give a stalled search that a diagonal step repairs.')
link('45,62','A','D22-1-stage','Frontier','Beam pruning and minimax code','Change beam width and recover a dropped path.','D22.P5 D22.2')
link('46-52','A','D22-1-stage','Tree depth','Cutoffs and leaf counts','Reverse the move order and trace pruning. Change beam width.','D08.2 D22.2')
link('59','A','D08-2','Domains','Discard unsupported assignments','Propagate another constraint before branching.','D08.3 D22.4')
link('63','B','D21-1-more D22-1-case','Expectation','Chance outcomes','Recompute a chance backup.','D22.P9')
link('67','B','D21-1-more','Tree search','Monte Carlo visit counts','Recompute an exploration score.','D22.P6')
link('68-70,219,229','B','D07-1-stage D07-1','Implication','Map rules to a knowledge base','Encode a new rule and test entailment.','D07.1')
link('71,138','B','D10-1 D24-2-more','Features','Hidden activations','Identify a feature learned from labels.','D10.1')
link('72,166,232-233','A','D21-1','Conditional probabilities','Factor a directed graph','Count free parameters after adding a parent.','D21.1 D21.P7')
link('73-81,164,167','A','D04-1-stage D04-2-stage','Fractions','Restrict a joint table to evidence','Derive Bayes and test conditional independence.','D04.1 D04.2 D04.3')
link('82','A','D21-2-stage','Matrix products','Propagate state probabilities','Reverse the initial state and check stationarity.','D21.P8')
link('83,240-243,259-260','B','D21-1-more','Expectation','Choose a route under risk','Change utilities and check for a profitable deviation.','D22.P9')
link('84,113-114,116-118,135','B','D03-1-more','Training error','Fit a sensor frequency and compare unseen labels','Derive the likelihood optimum at a boundary.')
link('85-86,89','A','D02-1 D02-2','Derivatives','Binary prediction and log loss','Differentiate loss for a new label.','D02.2 D02.P3')
link('87-88','A','D02-1 D09-2-stage','Residuals','Estimate slope and intercept','Change one observation and update weights.','D02.1')
link('90','B','D06-1-stage','Counts','Choose the purest split','Recompute impurity with a larger minimum leaf size.','D06.P2')
link('91,124','B','D06-1-stage','Distance and counts','Nearest points and scaling','Add a nuisance coordinate and recompute distances.','D06.P3')
link('92,155-156','A','D10-1 D16-1','Matrix products','Two affine layers','Compute activations after changing width.','D10.1 D16.1')
link('93,134,136-137','A','D03-2 D03-1 D13-2','Dot products','Compare a lifted feature map and Gram matrix','Verify positive semidefiniteness for a new kernel.','D03.1 D03.2')
link('94','B','D03-2-gp','Kernel covariance','Two observed signal heights','Predict the mean and variance after a negative reading.')
link('95-97','A','D14-1','Distances','Move two centers','Repeat from different seeds.','D14.1')
link('98','B','D14-3','Neighborhoods','Density and noise','Change the radius and identify core points.','D14.3')
link('99-100','A','D14-2','Bayes','Soft component weights','Update one mean from new responsibilities.','D14.2 D14.5')
link('101','B','D14-4-more','Distances','Winning lattice unit','Identify which neighbors move when a new point wins.')
link('104-105','B','D14-4-more','Distances','Map neighbors to a lattice or embedding','Identify a distorted neighborhood for each method.')
link('102-103','A','D14-4','Covariance','Principal direction','Reconstruct a held-out point.','D14.4')
link('106','B','D14-3-more','Classification','Threshold pseudo-labels','Explain a confidently wrong pseudo-label.')
link('107,109-110,252,261','A','D15-1','Expected return','Bellman backups','Compare a fixed policy with a maximizing backup.','D15.1 D15.3')
link('108,111-112,262,267','B','D15-2-more','Returns','Bandit reward tapes and replay','Change the advantage sign and predict the update.')
link('115','B','D20-2-more','Validation','Repeated samples and an undecidable test','Separate noise from optimization failure. Explain the limit of a universal test.')
link('143','B','D20-2-more D24-2-stage','Model selection','Repeated search and population bias','Explain why selecting the best of many scores can bias an evaluation.','D26.6')
link('122-123','B','D20-2-more','Validation','Compare training and validation error','Separate underfitting from overfitting using validation curves.','D20.3')
link('125','A','D02-2','Derivatives','Penalize the slope','Compare the minima under L1 and L2 penalties.','D02.3 D02.P2')
link('119-121','A','D02-2','Derivatives','Descent and penalty','Solve a penalized scalar objective.','D02.1 D02.P1')
link('126-132,195-196','A','D06-1 D06-2 D13-1','Rows and features','Fit imputation and category transforms within folds','Handle an unknown category and test a missingness flag.','D06.1 D06.2 D06.5 D06.P5 D13.6 D13.7 D13.P7')
link('133','A','D12-1-field D12-1','Grouping','Repeated UCI Adult feature profiles','Compare row and group splits without treating profiles as identities.','D12.1 D12.P2')
link('139-142','A','D06-2 D09-2-stage','Sampling','Group or stratify before tuning','Defend the split for repeat visits.','D06.P1 D06.3 D09.2')
link('144,179-181','B','D24-2-more','Model outputs','Local explanation and feature coalitions','Recompute contributions with a different baseline.')
link('148','A','D09-1','Thresholds','Rank tied scores','Compute the area after breaking a tie.','D09.P5')
link('145-147','A','D09-1','Counts','Sweep a classification threshold','Rebuild the confusion matrix and handle a tied score.','D09.1 D09.P3')
link('149','A','D06-1-stage','Residuals','Compare absolute and squared errors','Recalculate after doubling one large error.')
link('150-151','A','D09-2-stage','Held-out evaluation','Expanding windows and tuning budget','Choose legal folds for a longer horizon.','D09.P6 D09.P9')
link('152-153','A','D05-2 D05-3-stage','Gradients','Update weights and restore an epoch','Rebuild a training step and verify reloaded logits.','D05.2 D05.3')
link('154,202,308','B','D24-1-tokens D24-1-more','Causal attention','Two token draws','Explain an incorrect high-probability claim.')
link('157','B','D16-2-ntk','Dot products and gradients','Two output gradients','Find an orthogonal update and test the approximation.')
link('158','A','D17-1','Arrays','Slide a shared filter','Compute shape after changing stride.','D17.1 D17.2')
link('159','B','D24-2-images','Squared error','Four-pixel reconstruction','Recompute reconstruction loss with a different decoder output.')
link('161','B','D24-2-images','Classification loss','Two points near a boundary','Compare a robust classifier update with a GAN update.')
link('200-201,338','B','D24-2-images','Neural loss and consent','Reconstruction, critic and denoising steps','Distinguish collapse from blur and test responsible use.')
link('160,304-306','B','D10-2-more D24-1-more','Neural layers','Recurrent state and masked attention','Reverse a sequence and test for future-token access.','D24.1 D24.4')
link('162-163','B','D24-2-more','Hidden layers','Inspect a hidden layer','Decide which features to freeze.','D24.5')
link('165','A','D04-2-stage','Bayes','Log odds of a feature vector','Change the smoothing count and recompute.','D04.2')
link('168','B','D21-1-joint D14-2','Bayes','Class and component sampling','Describe a joint sampler and a purely discriminative predictor.')
link('238','B','D21-1-joint D12-1-case','Conditional probability','Shared readers and books','Design a test for previously unseen readers.')
link('237','B','D21-1-joint','Conditional probability','Two binary potential tables','Normalize a marginal and defend a reader split.')
link('173','B','D06-2-more','Validation','An input-dependent gate','Explain why gates need out-of-fold predictions.')
link('169-172','B','D06-2-more D06-1-stage','Validation','Votes, resampling and residuals','Compare a forest with boosted trees.','D06.P4')
link('174','B','D12-1-graph','Graphs','Co-authorship components','Recalculate after joining components and diagnose leakage.','D12.P2')
link('175-178','A','D20-1 D20-2','Probability','Simultaneous bound and shattering','Change the hypothesis count and derive a new bound.','D20.1 D20.2')
link('182','B','D24-2','Dot products','Latent ratings','Predict a missing rating.','D24.2')
link('183','B','D24-2-more','Tensor shapes','Activation memory','Estimate the largest feasible batch.')
for(const c of cases)link(String(c.id),'B',c.anchor+'-case','Evaluation and split design',c.title,c.change)
link('212','B','D24-2-stage D20-2-case','Evaluation','Biased outreach decisions and a misleading proxy','Separate dataset, algorithmic and evaluation bias.')
link('184,193-194','B',cases.map(c=>c.anchor+'-case').join(' '),'Validation','Compare seven deployment decisions','Change the population and defend a new metric.')
link('211','B','D12-1-field D06-2-case D20-2-case','Population sampling','Missing occupation and income in UCI Adult','Quantify who disappears after complete-case filtering.','D12.2 D12.4')
defer('190,309-333','State and observation')
link('197-199','B','D24-2-stage D20-2-case','Evaluation','Outreach and biased proxy labels','Give separate failures of sampling, fitting and evaluation.')
link('207,213','B','D24-2-stage D24-2-images','Consent','Training permission and near copies','Identify a privacy risk even with accurate predictions.')
link('208-209','B','D24-2-stage','Deployment','Appeals and training energy','Estimate rerun cost and assign responsibility for appeals.')
link('206,215','B','D24-2-more D24-2-stage','Feature effects','False credit for a correlated feature','Explain a contribution without claiming causality.')
link('203-205,210,214','B','D24-2-stage D24-2-more','Confusion matrix','Outreach under a fixed budget','Audit group errors, oversight, consent and cost.','D24.3')
link('216-217','A','D07-1 D07-2','Truth values','Clause resolution and unification','Produce a countermodel.','D07.1 D07.2 D07.3')
link('218','B','D07-1-stage','Implication','Agenda and proof tree','Reverse a rule and test the goal.')
defer('220-228,230-231','Predicate logic')
link('234','A','D21-1','Bayesian networks','Elimination order','Compare peak intermediate table sizes.','D21.4 D21.P2')
link('235','A','D21-1-joint D21-1','Directed graphs','Shield a node and open a collider','List a blanket and justify blocked paths.','D21.P3 D21.2')
link('236','B','','Conditional probability','Rare evidence in D21.5','Compare sample efficiency.','D21.5')
link('239','A','D21-2','Markov chains','Filter a noisy sequence','Reconstruct a hidden path.','D21.3 D21.P1')
link('244-251,253-256','B','D22-2-more D22-2','Operators and constraints','Two parcels and a van','Repair a schedule after a failed precondition.','D22.5 D22.P4')
defer('263-266,268-282','Agent architectures')
link('283-286','B','D18-1-more','Probability','Two weighted parses','Fill the final chart cell for a changed sentence.')
link('287-291','B','D18-1-more','Predicates','Ambiguous fishing roles','Distinguish a timed event from a belief or intent.')
link('292-295','B','D18-1-more','Conditional probabilities','Tag an unseen bigram','Back off to a shorter context and compare tags.')
link('300-301','B','D18-2-more','Tokenization','Extract entities and resolve a translation ambiguity','Explain how changing context changes an extracted fact or translation.')
link('296-299','B','D18-2-more','Vectors','Rank documents for an ambiguous query','Change relevance judgments and recompute recall.','D18.1')
link('302-303','B','D18-1 D19-1','Token counts','Training vocabulary','Test a new document without refitting.','D18.3')
link('307','B','D24-1-more D24-2-images','Embeddings','Match a caption to an image','Explain why a good match cannot prove factual accuracy.')
link('334-337,342-343','B','D17-1-more','Arrays','Blur, masks and motion','Recompute overlap and identify occlusion.')
link('339','C','D17-1-more','Signals','Classify two spoken commands from ordered energy windows','Classify a new utterance and explain a duration mismatch.')
link('340','C','D17-1-more','Sensors','Compare measured joint angles and pressure','Infer movement and contact in a new frame.')
link('341','C','D17-1-more','Signals','Score aligned camera and thermal predictions, then delay one stream','Change the fusion rule and verify the errors on identical frames.')
link('344-346','B','D17-2 D17-1-more','Classification','Matched image experiments','Compare failure types on a new camera.','D17.4 D17.5')

// Split shared teaching examples where the independent exercises differ.
const checks:Record<number,string>={
 33:'D08.P1',34:'D08.P1',35:'',36:'D22.3',38:'D08.1 D08.P2 D08.P7 D22.P1',42:'',43:'D22.3 D22.P2',45:'D22.P5',
 39:'D22.P7',40:'D22.P7',41:'D22.P7',59:'D08.3 D08.P4 D08.P6 D08.P8 D22.4',61:'D22.P3 D22.P8',63:'D08.P3 D22.2',67:'D22.P6',
 73:'D04.1 D04.P1',75:'D04.3 D04.P6',76:'D04.P3 D04.P4',77:'D04.P4',80:'D04.P5',
 82:'D21.P8',98:'D14.3 D14.P1 D14.P6',99:'D14.2 D14.P3 D14.P9',100:'D14.5 D14.P9',
 102:'D14.4 D14.P2 D14.P5 D14.P7',103:'D14.4 D14.P2 D14.P7',109:'D15.P5 D15.P7',110:'D15.1 D15.P1 D15.P3 D15.5',
 115:'D20.P2',123:'D20.3 D20.P2',143:'D12.P5 D26.6',144:'D23.4 D23.P5',150:'D23.P2 D23.P4',
 165:'D04.1 D04.2 D04.P2 D04.P7',174:'D12.P2',184:'D12.3 D19.2 D23.2',
 234:'D21.4 D21.P2 D21.P5',235:'D21.2 D21.P3',239:'D21.3 D21.P1 D21.P6'
}
const coreDepth=new Set([68,71,83,90,91,118,124,133,143,144,184,218,219])
const extraAnchors:Record<number,string>={68:'D07-1-reasoning',71:'D24-2-reasoning',83:'D21-1-reasoning',90:'D06-1-reasoning',91:'D06-1-reasoning',
 93:'D03-1-reasoning',99:'D14-2-reasoning',110:'D15-1-reasoning',124:'D06-1-reasoning',143:'D20-2-reasoning',
 218:'D07-1-reasoning',219:'D07-1-reasoning',79:'D04-1-reasoning',42:'D08-1-reasoning',87:'D02-1-reasoning',144:'D24-2-reasoning',150:'D23-2-stage',184:'D23-2-stage',236:'D21-1-sampling'}
// A related score describes the operation in the exercise, never the entire topic.
const scope:Record<number,string>={}
function practice(ids:number[],targets:string,operation:string,anchor?:string){
 for(const id of ids){
  checks[id]=targets
  scope[id]=operation
  if(anchor)extraAnchors[id]=anchor+' '+(extraAnchors[id]??'')
 }
}
practice([26,27,28,29,31,53,55],'D22.3 D22.5','Grid neighbors and operator preconditions. Changing doors and factored state keys are self-checks.','D08-1-derive')
practice([42],'D08.P5 D01.2 D08.1','D08.P5 directly compares greedy search with A*. The other exercises cover A*.','D08-1-derive')
practice([44,56],'D22.3','Measured expansions. Prove the branching bound separately in the lesson.','D08-1-derive')
practice([81],'D04.1 D04.P5 D04.P7','D04.1 applies conditional independence. Use the optional counterexamples to check whether the assumption is justified.')
practice([233],'D21.4 D21.P7','D21.4 checks inference on a supplied network. Check the factorization and parameter count separately.')
practice([118],'D14.5 D14.P9','Weighted mean and mixing proportions. Try the coin likelihood separately.','D14-2-derive')
practice([37,38],'D22.1 D01.2 D08.1 D08.P2 D08.P7 D22.P1 D26.3','Heuristic and path costs on individual graphs.')
practice([46,47,48],'D08.2','Minimax values and pruning order.')
practice([62],'D08.2 D22.P5','Hand traces only. Implementation is ungraded.')
practice([70],'D07.P5','Translate a necessary condition into logic.')
practice([87,88],'D01.1 D02.1','Linear least-squares derivatives and minimization.')
practice([93],'D03.1 D03.2 D03.3','Gram matrices, dual scores and SVC tuning.','D03-2-derive')
practice([95,96,97],'D14.1 D14.P10','Assignments and centroid updates.')
practice([107],'D15.1 D15.2 D15.3 D15.4 D15.P2 D15.P8','Value and Q updates, including exploration.')
practice([108],'D15.4 D15.P6','Exploration probabilities and learning on a grid.')
practice([110],'D15.1 D15.P1 D15.P3 D15.P4 D15.5','Policy improvement and the contraction bound.','D15-1-derive')
practice([109,252,261],'D15.P9 D15.1 D15.P1 D15.P3 D15.5 D15.P5 D15.P7','State values, transitions and policy comparisons.','D15-1-derive')
practice([119],'D01.1 D02.1 D02.P1 D26.1','Quadratic objectives and their derivatives.')
practice([125],'D02.3 D02.P2 D26.1','Penalties in the objective.')
practice([129,130],'D06.2 D06.5 D13.7','Imputation and the impact of deletion.')
practice([131],'D06.2 D06.P5 D13.P7','Category encoding and column order.')
practice([134,136,137],'D03.1 D03.2 D13.8 D13.9','Construct nonlinear features and evaluate an interaction on held-out groups.','D13-2')
practice([132],'D06.2 D06.P3','Scaling and distance.')
practice([139,140,141],'D06.P1 D06.3 D09.2 D19.1 D20.4 D23.1','Split design and validation estimates.')
practice([142,151],'D03.3 D05.5 D23.3','Hyperparameter comparisons with controlled validation.')
practice([144],'D19.4 D23.4 D23.P5','Stress tests and residual patterns.')
practice([148],'D09.P5 D20.P3','Ranking, ties and calibration.')
practice([146],'D09.1 D09.P2 D09.P3 D09.P4 D09.P7','Precision, recall and aggregation.')
practice([147],'D09.1','Confusion counts.')
practice([150],'D06.2 D09.P6 D09.P9 D23.P2 D23.P4','Fold construction and temporal leakage.')
practice([152],'D05.1 D10.1 D16.1 D16.2 D26.5','Forward shapes and gradients through dense layers.','D10-2-derive')
practice([153],'D05.2 D05.3 D05.4 D05.5 D10.2 D11.1 D11.2 D16.P1 D16.3 D16.4','Loss, gradient checks and the training loop.')
practice([158],'D17.1 D17.2 D17.3','Convolution sizes and CNN implementation.')
practice([160,304,306],'D18.2 D18.4 D24.1 D24.4','Attention shapes and masks only.')
practice([167],'D04.1 D04.3 D26.2','Normalize joint evidence to obtain a posterior.','D21-1-derive')
practice([177],'D20.2 D20.P4','Shattering and upper bounds.')
practice([178],'D20.P8 D20.1 D20.P1 D20.P6 D26.4','Concentration and union bounds. D20.P8 covers the sample mean only.','D20-1-derive')
practice([159],'D24.P6','Linear autoencoder reconstruction and bottleneck rank.')
practice([184],'D06.4 D12.3 D12.5 D19.2 D19.3 D19.4 D19.5 D23.2 D23.5 D27.2','Model comparison, delivery, reporting and format checks. A checklist alone cannot verify an artifact.')
practice([216],'D07.1 D07.2 D07.3 D07.P1 D07.P5','Truth assignments, quantifiers and formalization.')
practice([217],'D07.1 D07.3 D07.P2 D07.P3 D07.P4 D07.P6','Resolution, unification and invalid inference.')
practice([299],'D18.P6','Calculate precision and recall before and after expanding the result list.')
practice([180],'D24.P5','Interpret joint permutation of correlated predictors.')
practice([235],'D21.P3 D21.2','Markov blankets and a normalized decision under unequal costs.')
practice([51,52],'D08.2','The score covers full-tree minimax only. Cutoffs, the horizon, books and solved play use the ungraded comparison.')
practice([60,65,66,163,170,172,229,243,246,247,248,250,251,253,254,255,256,305],'','The lesson checks this separately. Adjacent exercises use a different procedure.')
// Each link below points to a scored step in the existing exercise.
practice([30,33,34,54],'D08.1 D08.P1','Trace traversal order, depth limits and the cost of the first path.','D08-1-derive')
practice([35],'D08.1 D08.P1 D22.P3','Compare the first successful depth with a cost threshold.','D08-1-derive')
practice([120],'D01.1 D02.1 D02.P1 D02.P7 D26.1','Write the objective before combining derivative paths.')
practice([156],'D05.1 D10.1 D10.P7 D16.1 D16.2 D26.5','Check the residual route when a gate closes.','D10-2-derive')
practice([205,214],'D24.3 D24.P2','Distinguish selection and recall, then audit who can access an appeal.')
practice([45],'D22.3 D22.P5','Compare a width-one beam with a queue that retains alternatives.')
practice([49,50],'D08.2 D08.P3','Compare the cutoff estimate with terminal minimax and measure regret.')
practice([61],'D22.3 D22.P3 D22.P8','Compare weighted A* with Dijkstra on the same maps.')
practice([80],'D04.P6 D04.P5','Compare conditional and marginal late rates.')
practice([83],'D22.2 D22.P9','Recompute the action under a new utility function.')
practice([149],'D09.2 D23.P5','Compute MAE and MSE on held-out patients. Use the extension for R².','D09-1-derive')
practice([218],'D07.1 D07.P4','Trace forward facts and backward goals.','D07-1-derive')
const aliases:Record<number,string>={
 33:'bfs',34:'dfs',35:'iddfs',36:'ucs',43:'a star a*',48:'alpha beta',82:'markov chain',91:'knn k nearest neighbors',
 93:'svm',94:'gp gaussian process',99:'gmm',101:'som',104:'tsne',105:'umap',109:'mdp',150:'time-series forward chaining temporal forward chaining rolling validation',
 154:'llm',157:'ntk',158:'cnn',161:'gan',165:'nb',178:'pac',218:'logical forward chaining logic forward chaining',235:'markov blanket d separation',
 237:'markov network markov random field mrf',239:'hmm',286:'pcfg',298:'tfidf',305:'rnn lstm gru',308:'llm'
}
export const audit=source.map((topic,index)=>{
 const detail=evidence.get(topic.id)
 if(!detail||topic.id!==index+1)throw Error('Missing syllabus ID '+topic.id)
 const parent=topic.child?source.slice(0,index).reverse().find(t=>!t.child)?.id:undefined
 const coverage=detail.gap==='Deferred'?'Missing':detail.gap?'Partial':'Covered'
 const questions=checks[topic.id]===undefined?detail.questions:words(checks[topic.id])
 const anchors=[...new Set([...words(extraAnchors[topic.id]??''),...detail.anchors])]
 const depth:Depth=coreDepth.has(topic.id)?'A':detail.depth
 const selfCheck=topicChecks[topic.id]
 const specific:Record<number,string>={
  71:'D10.1 checks gradient arithmetic. Use the label-change check for representation learning.',
  77:'D04.P4 contrasts disjoint and overlapping success counts.',
  91:'D06.P3 compares a label decision and a price estimate.',
  124:'D06.P3 adds three irrelevant coordinates and tests the new neighbour.'
 }
 return {...topic,...detail,check:selfCheck?.[0]??detail.check,reason:selfCheck?.[1],scope:specific[topic.id]??scope[topic.id],depth,questions,anchors,parent,version,coverage,chapter:chapters[ends.findIndex(end=>topic.id<=end)],alias:aliases[topic.id]??''}
})
