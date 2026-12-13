import type {Problem} from '../contracts'

export const readings = {
  R7: ['PyTorch Basics', 'https://docs.pytorch.org/tutorials/beginner/basics/intro.html'],
  R8: ['Training with PyTorch', 'https://docs.pytorch.org/tutorials/beginner/introyt/trainingyt.html'],
  R9: ['scikit-learn user guide', 'https://scikit-learn.org/stable/user_guide.html'],
  R10: ['Intermediate Machine Learning', 'https://www.kaggle.com/learn/intermediate-machine-learning'],
  R11: ['Feature Engineering', 'https://www.kaggle.com/learn/feature-engineering'],
  R14: ['Neural networks visually', 'https://www.3blue1brown.com/topics/neural-networks'],
  R16: ['Cross-validation', 'https://scikit-learn.org/stable/modules/cross_validation.html'],
  R17: ['Common pitfalls', 'https://scikit-learn.org/stable/common_pitfalls.html'],
  R24: ['Automatic differentiation', 'https://docs.pytorch.org/tutorials/beginner/basics/autogradqs_tutorial.html']
}

interface Content {
  objective:string
  refresher:string
  explanation:string
  example:string
  prompt:string
  hints:[string,string]
  solution:string
  mistake:string
  exit:string
  reading:keyof typeof readings
  criteria:Record<string,string>
  starter?:string
  fields?:Problem['answerSchema']
}

export function lesson(id:string, title:string, minutes:number, sourceLabel:Problem['sourceLabel'],
  difficulty:Problem['difficulty'], content:Content) {
  const {prompt,hints,starter,criteria,fields,...notes}=content
  const problem:Problem={
    id,minutes,sourceLabel,difficulty,prompt,hints,
    priority:sourceLabel==='Extension'?'Enrichment':sourceLabel,
    type:starter?'code':id==='D05.1'?'calculation':'theory',
    runtime:starter?'python':'none', ...(starter?{projectId:id}:{}),
    answerSchema:fields??(starter?{source:'python',report:'text'}:{order:'text',risks:'text'}),
    solutionId:id+'.v1',
    rubric:Object.entries(criteria).map(([id,criterion])=>({id,criterion,max:2}))
  }
  return {title,problem,starter,...notes}
}
