import {projectFor} from '../labs'
import type {Problem} from '../contracts'

export const readings = {
  "R1": [
    "Official CAIO 2026–27 overview",
    "https://iaiocanada.com/caio-2026-27/"
  ],
  "R2": [
    "Official CAIO preparation and camp details",
    "https://iaiocanada.com/prepare/"
  ],
  "R3": [
    "Official CAIO participation/syllabus",
    "https://iaiocanada.com/participate/"
  ],
  "R4": [
    "IAIO Training, Eljakim Schrijvers (381-page study guide; targeted chapters and problems)",
    "https://iaio-official.org/wp-content/uploads/2026/02/IAIO-Training-Eljakim-Schrijvers.pdf"
  ],
  "R5": [
    "IAIO webinars",
    "https://iaio-official.org/webinars/"
  ],
  "R6": [
    "Berkeley CS188 Fall 2026, including lectures, worksheets and exam problems",
    "https://inst.eecs.berkeley.edu/~cs188/fa26/"
  ],
  "R7": [
    "PyTorch official beginner tutorials (Dataset, DataLoader, modules, optimization)",
    "https://docs.pytorch.org/tutorials/beginner/basics/intro.html"
  ],
  "R8": [
    "PyTorch training loop tutorial",
    "https://docs.pytorch.org/tutorials/beginner/introyt/trainingyt.html"
  ],
  "R9": [
    "sklearn user guide (model families, validation, preprocessing)",
    "https://scikit-learn.org/stable/user_guide.html"
  ],
  "R10": [
    "Kaggle Intermediate Machine Learning",
    "https://www.kaggle.com/learn/intermediate-machine-learning"
  ],
  "R11": [
    "Kaggle Feature Engineering",
    "https://www.kaggle.com/learn/feature-engineering"
  ],
  "R12": [
    "Official IAIO 2024 Scientific Round paper",
    "https://iaio-official.org/wp-content/uploads/2025/11/IAIO2024_scientific_round_test.pdf"
  ],
  "R13": [
    "Stanford CS229 course materials",
    "https://cs229.stanford.edu/"
  ],
  "R14": [
    "3Blue1Brown neural networks visual explanation",
    "https://www.3blue1brown.com/topics/neural-networks"
  ],
  "R15": [
    "Dive into Deep Learning, open textbook (MLP/CNN/attention)",
    "https://d2l.ai/"
  ],
  "R16": [
    "sklearn model selection and cross-validation",
    "https://scikit-learn.org/stable/modules/cross_validation.html"
  ],
  "R17": [
    "sklearn common pitfalls (data leakage)",
    "https://scikit-learn.org/stable/common_pitfalls.html"
  ],
  "R18": [
    "sklearn SVMs",
    "https://scikit-learn.org/stable/modules/svm.html"
  ],
  "R19": [
    "sklearn mixture models (GMM/EM)",
    "https://scikit-learn.org/stable/modules/mixture.html"
  ],
  "R20": [
    "sklearn clustering",
    "https://scikit-learn.org/stable/modules/clustering.html"
  ],
  "R21": [
    "TorchVision tutorials (computer vision)",
    "https://docs.pytorch.org/vision/stable/index.html"
  ],
  "R22": [
    "Hugging Face NLP course (select introductory tokenization/classification sections only)",
    "https://huggingface.co/learn/nlp-course/chapter1/1"
  ],
  "R23": [
    "Sutton and Barto Reinforcement Learning, 2nd edition (selected early chapters)",
    "https://mitpress.mit.edu/9780262039246/reinforcement-learning/"
  ],
  "R24": [
    "PyTorch autograd overview",
    "https://docs.pytorch.org/tutorials/beginner/basics/autogradqs_tutorial.html"
  ]
}

interface Content {
  type?: Problem["type"]
  prerequisites:string
  objective:string
  step:string
  walkthrough:string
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
  const {type,prompt,hints,starter,criteria,fields,...notes}=content
  const problem:Problem={
    id,minutes,sourceLabel,difficulty,prompt,hints,
    priority:sourceLabel==='Extension'?'Enrichment':sourceLabel,
    type:type??(starter?'code':id==='D05.1'?'calculation':'theory'),
    runtime:starter?'python':'none', ...(starter?{projectId:projectFor(id)}:{}),
    answerSchema:fields??(starter?{source:'python',report:'text'}:{order:'text',risks:'text'}),
    solutionId:id+'.v1',
    rubric:Object.entries(criteria).map(([id,criterion])=>({id,criterion,max:2}))
  }
  return {title,problem,starter,...notes}
}
