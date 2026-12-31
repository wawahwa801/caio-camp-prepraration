// Shared concepts drive discovery. Only closely related exercises share a repair ID.
const groups:Record<string,string[]>={
  'signed-margin':['D03.2','D03.P2'],
  'validation-split':['D06.1','D09.2','D12.1','D13.6','D20.4'],
  'training-loop':['D05.2','D11.2'],
  'preprocessing':['D06.2','D12.2','D13.7'],
  'submission-checks':['D06.4','D12.5','D23.5','D27.2'],
  'backpropagation':['D10.1','D16.2','D26.5'],
  'attention':['D18.2','D24.1','D24.4'],
  'uniform-bound':['D20.1','D26.4']
}
const ids=new Map(Object.entries(groups).flatMap(([skill,problems])=>problems.map(id=>[id,skill] as const)))
export const skillId=(id:string)=>ids.get(id)??id
const concepts:Record<string,RegExp>={
  'Kernels and SVMs':/kernel|\bsvm\b|separator|hinge loss|signed margin/i,
  'Bayes and conditioning':/bayes|posterior|conditional probability/i,
  'Validation and leakage':/validation|leakage|held.out|holdout/i,
  'Gradients and optimization':/gradient|backprop|derivative|optimizer/i,
  'Neural networks':/neural|pytorch|logits|relu|convolution|dropout/i,
  'Attention':/attention|query and key/i,
  'Search and planning':/bellman|a\*|heuristic|frontier|value iteration/i,
  'Classification metrics':/accuracy|precision|recall|\bf1\b/i,
  'Generalization':/generalization|uniform bound|union bound|hoeffding/i
}
export const subjects=Object.keys(concepts)
export function matchesSubject(filter:string,x:{day:{title:string};title:string;prompt:string}){
  return x.day.title===filter||!!concepts[filter]?.test(x.title+' '+x.prompt)
}
