// Short rehearsals use independent inputs. Simulation never renders this panel.
export const rehearsal:Record<string,string[]> = {
  D12:[
    'Use a new customer as the evaluation unit. If customer A owns rows 1 and 4, assign both rows to the same fold. If the task predicts next month instead, split by time. For unrelated rows, stratification helps keep each class represented.',
    'In one fold, observed training amounts [1,3,5] give fill value 3. Including a validation amount 99 would shift it to 4. Fit the whole pipeline on the training indices, transform validation once, then discard that fit. Compare candidates on identical indices. Keep the final file sealed.',
    'Offline option: Quick creates the income table locally. A tiny trial with labels [0,1,0] predicts 0 for an unseen row using training majority. Keep IDs for export only. Full uses the separately prepared Adult data.'
  ],
  D13:[
    'Write the claim, assumptions, intermediate equality and a check. For example, minimize (t−3)²+2 over real t. A square is nonnegative, so the loss is at least 2. Equality holds exactly at t=3. Substitution confirms the value, and the equality condition proves uniqueness.',
    'For partial credit, mark the first unproved implication. A value that works need not be optimal until you rule out better choices. Use the local practice set when the official paper is unavailable. Keep its score separate.'
  ],
  D19:[
    'For a topic classifier, keep messages made from one sentence template together. Fit on templates A and B and evaluate on C. Freeze the vocabulary, model and labels. In a copy, replace one seeded token out of twenty with a blank. Keep the original rows paired.',
    'With a balanced binary sample, ten correct out of ten gives macro F1 of 1. If one positive now fails, class F1 scores are 8/9 and 10/11. Their mean is about .899, a drop of .101. This measures sensitivity to the chosen corruption. A different deployment shift needs a new test. Quick supplies local messages.'
  ],
  D23:[
    'Quick supplies local sensor rows. Suppose one factory supplies readings (4,2) and (8,3). Keep both in the same partition. Choose a baseline on other factories, write predictions against the original row IDs, and test a deliberately reordered copy.',
    'If the baseline misses 1 of 5 rows at one site and 2 of 20 elsewhere, the smaller site has the larger error rate. Inspect sample sizes before deciding where to intervene. Change one feature or parameter at a time.'
  ],
  D26:[
    'Start with one fixed rule and a two-sided deviation bound 2 exp(−2nε²). For each sample the indicator that any rule fails is at most the sum of the individual failure indicators. Taking expectations proves the union bound. The rules can share the same sample.',
    'For eight fixed rules, 200 independent observations, loss in [0,1] and failure budget .1, require 16 exp(−400ε²) ≤ .1. Divide by 16 and take natural logs to get −400ε² ≤ −ln 160. Divide by −400, reversing the sign. The smallest certified ε is √(ln 160/400) ≈ .1126. Four times as many observations halves this radius. A data-dependent search outside the eight rules loses that guarantee.'
  ]
}

// [skill, prior lesson, recovery exercise, closed-book check]
export const checkpointSkills = [
  ['Search','D01.2','D08.P2','Trace a cheaper route to a queued state and repair an overestimate.'],
  ['Kernels','D03.1','D03.P1','Form a Gram matrix and test a coefficient vector.'],
  ['Bayes','D04.1','D04.P1','Update odds after a prior change.'],
  ['Gradients','D10.1','D10.P1','Sum the derivative along every path to a shared weight.'],
  ['Derivation','D01.1','D02.3','Derive a penalized gradient and justify its curvature.'],
  ['Validation','D06.1','D09.2','Choose the split unit and identify what each fit can see.'],
  ['Training loop','D05.2','D11.2','Rebuild the update and held-out evaluation without notes.'],
  ['Tabular workflow','D06.2','D06.3','Rebuild preprocessing and compare models on the same folds.']
] as const

export const resourceGuide:Record<string,[string,string,string]> = {
  R1:['National Training Camp and team selection','Public overview','D27 readiness plan'],
  R2:['National Training Camp preparation and round format','Public guidance','D25 repair plan'],
  R3:['Registration period and eligibility','Public overview','D01 diagnostic'],
  R4:['IAIO Training contents','Public PDF','D03 kernel example and D08 traces'],
  R5:['Webinar 7, AI Search','Public index, videos need network access','D08.1 frontier'],
  R6:['Lectures 2–7 on search and 13–18 on inference','Public schedule, some course tools may require enrollment','D08, D21 and D22 worked traces'],
  R7:['Datasets and DataLoaders, Build Model, Optimization','Public tutorial','D05.1–3'],
  R8:['Training loop and validation','Public tutorial','D05.2 and D11.2'],
  R9:['Supervised learning and preprocessing','Public guide','D06.2 pipeline and D12 Quick'],
  R10:['Pipelines, Cross-Validation and Data Leakage','Interactive page, lesson access unverified','D06.1–3'],
  R11:['Creating features and PCA','Interactive page, lesson access unverified','D06.5 indicator experiment'],
  R12:['Scientific round, Question 1 onward','Public PDF','D13 local practice set'],
  R13:['Syllabus and course materials','Stanford login required for linked course documents','D13, D14.4 and D26.4'],
  R14:['Neural networks and backpropagation','Public video index','D10.1–3'],
  R15:['Attention scoring and masking, §10.2','Public textbook','D18.2 and D24.1'],
  R16:['Cross-validation iterators and multiple metrics','Public guide','D06.2–3 matched folds'],
  R17:['Data leakage and pipelines','Public guide','D06.1 leakage audit'],
  R18:['SVC and RBF kernel parameters','Public guide','D03.3 seeded moons'],
  R19:['Gaussian mixture estimation','Public guide','D14.2 responsibilities'],
  R20:['K-means, DBSCAN and silhouette analysis','Public guide','D14.1 and D14.3'],
  R21:['Datasets and transforms','Public documentation','D17 shape trace and local image fallback'],
  R22:['Course introduction and tokenizers','Public course, redirects to LLM course','D18.1 and D18.3 synthetic text'],
  R23:['Reinforcement Learning, second edition','Publisher listing, full text not verified here','D15 Bellman and grid exercises'],
  R24:['Computing gradients and disabling tracking','Public tutorial','D05.2 and D16.4']
}

const pages:Record<string,[number,string]>={
  D01:[85,'§4.3.3 Gradient descent'],D02:[85,'§4.3.3 Gradient descent'],D03:[90,'§4.6 Support vector machines (kernels in §4.6.4)'],
  D04:[96,'§4.8.1 Bayes theorem'],D07:[174,'§8.9 Logic and constraints'],
  D08:[167,'§8.5.3 A*'],D20:[211,'§11.4–5 True error and PAC learning'],D26:[143,'Ridge regression'],
  'D01.2':[167,'A*'],'D02.P3':[88,'§4.4.5 Logistic cost'],'D20.P4':[217,'§12.3 VC dimension'],'D02.2':[88,'§4.4.5 Logistic cost'],'D02.3':[143,'Ridge regression'],
  'D20.2':[217,'§12.3 VC dimension'],'D26.5':[228,'Gradient derivation'],'D26.6':[211,'True and training error'],'D03.1':[92,'§4.6.4 Kernel methods'],'D03.P1':[148,'§7.7 Valid kernels'],
  'D08.2':[169,'Minimax'],'D08.3':[171,'Backtracking'],'D08.P4':[171,'Backtracking'],'D08.P8':[171,'Backtracking'],
  'D13.2':[184,'Markov decision processes'],'D13.3':[123,'K-means'],
  'D26.2':[269,'Conditional probability'],'D26.3':[167,'A*']
}
export function readingAt(id:string,ref:string){
  const [section,access,offline]=resourceGuide[ref]
  if(ref==='R4'){
    const [page,name]=/^D08\.P[123]$/.test(id)?[177,'§8.11 exercise '+id.at(-1)]:pages[id]??pages[id.slice(0,3)]
    return {section:name+', p. '+page,fragment:'#page='+page,access,offline}
  }
  let topic=section
  if(ref==='R15'&&id.startsWith('D16')) topic='§4.1 Multilayer perceptrons'
  if(ref==='R15'&&/^D24\.(2|3|P2)$/.test(id)) topic='§1.3 and §1.6 Linear algebra and probability background'
  if(ref==='R15'&&id==='D24.P9') topic='Recommender systems and matrix factorization'
  if(ref==='R15'&&id==='D24.P8') topic='Self-supervised language model pretraining'
  if(ref==='R9'&&id==='D24.P4') topic='Supervised learning, ensemble methods'
  if(ref==='R15'&&id==='D24.P5') topic='Background on model behaviour and data ethics'
  if(ref==='R9'&&id.startsWith('D18')) topic='Text feature extraction'
  if(ref==='R6'&&id.startsWith('D21')) topic=id==='D21.3'||['D21.P1','D21.P6','D21.P8'].includes(id)?'Lecture 18, HMMs':'Lectures 13–16, Bayes nets'
  if(ref==='R6'&&id.startsWith('D22')) topic='Lectures 2–7, search, CSPs and game trees'
  return {section:topic,fragment:'',access,offline}
}

export const markingGuide='Award 2 for complete, justified evidence, 1 for a sound step with a gap, and 0 for missing or invalid work. Accept equivalent methods. Keep reasoning credit for an isolated arithmetic slip. For labs, score the design separately from the measured result. A high score alone earns no method credit.'
