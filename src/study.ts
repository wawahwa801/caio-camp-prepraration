import {skillId} from './skills'
import {retrySkill} from './reviewSkills'
import type {Attempt,Grade,Problem} from './contracts'

export interface Highlight {
  kind:'quote'
  heading?:string
  concept?:string
  id:string
  problemId:string
  source:string
  block:string
  start:number
  end:number
  quote:string
  before:string
  after:string
  annotation:string
}
interface Check {
  prompt:string
  answer:number
  draft:string
  grade?:Grade
  submittedAt?:string
}
export interface Review {
  kind:'review'
  id:string
  problemId:string
  source:string
  prompt:string
  attempt:Attempt
  grade:Grade
  rubric?:Problem['rubric']
  selfAssessed:boolean
  ungraded?:boolean
  explanation?:string
  category?:string
  cause:string
  skillId?:string
  skill:string
  fix:string
  checks:Check[]
  days:number
  due:string
}
export type Entry=Highlight|Review
export const studyKey=(entry:Entry)=>'v1/study/'+entry.problemId+'/'+entry.id

// Each retry checks one component skill, never the entire original practical.
export function variant(id:string,index:number):Check {
  if(!Number.isSafeInteger(index)||index<0) throw Error('Invalid retry index')
  const n=index+4
  let prompt:string, answer:number
  switch(id){
    case 'D05.1':
      prompt='A '+n+' → 6 → 2 network uses a bias per output unit in both layers. How many trainable scalars are there?'
      answer=(n+1)*6+7*2
      break
    case 'D05.2':
      prompt='Train on '+(n*8+3)+' rows in batches of 8 without dropping the last batch. How many optimizer steps in one epoch with one update per batch?'
      answer=n+1
      break
    case 'D05.3':
      prompt='A loader returns '+n+' grayscale 28 × 28 images. How many scalar inputs are in this entire flattened batch?'
      answer=n*784
      break
    case 'D05.4':
      prompt='Labels run from 0 through '+(n+5)+'. A head has '+n+' logits. What is the first invalid label for cross-entropy?'
      answer=n
      break
    case 'D05.5':
      prompt='The last best validation loss was at epoch '+n+'. With patience 3 and no further improvement, after which epoch do you stop?'
      answer=n+3
      break
    case 'D06.1':
      prompt='Split '+(n*10)+' rows into 80% training and 20% test. How many rows may be used to fit the imputer before final evaluation?'
      answer=n*8
      break
    case 'D06.2':
      prompt='Keep 2 numeric columns and one-hot encode a feature with '+n+' training categories. Drop none and ignore unknowns. What is the output width for an unseen category?'
      answer=n+2
      break
    case 'D06.3':
      prompt='Compare three pipelines on the same '+n+' folds, fitting once per fold without refitting. How many fits in total?'
      answer=n*3
      break
    case 'D06.4':
      prompt='The test file has '+(10*n)+' unique IDs, including 3 rows with missing inputs. How many data rows must submission.csv contain?'
      answer=10*n
      break
    case 'D06.5':
      prompt='Of '+(10*n)+' training rows, 5 lack feature A, 4 lack B and 2 lack both. No other values are missing. How many complete cases remain?'
      answer=10*n-7
      break
    default: return retrySkill(id,n)
  }
  return {prompt,answer,draft:''}
}

export function marksLost(grade:Grade){
  return grade.max-Object.values(grade.credit).reduce((sum,x)=>sum+x,0)
}
export function deadline(days:number){
  const date=new Date()
  date.setDate(date.getDate()+days)
  return date.toISOString()
}

// Stream 5 can persist this single snapshot with store.write(studyKey(entry), JSON.stringify(entry)).
export function gradedEntry(problem:Problem,attempt:Attempt,grade:Grade,skill:string,fix:string,days=1):Review {
  if(attempt.problemId!==problem.id || grade.attemptId!==attempt.id) throw Error('Mismatched attempt')
  return {kind:'review',id:attempt.id,problemId:problem.id,source:problem.solutionId,
    prompt:problem.prompt,rubric:problem.rubric,attempt,grade,selfAssessed:false,skillId:skillId(problem.id),skill,fix,cause:'',checks:[],days,
    due:marksLost(grade)>0?deadline(days):''}
}

export function correctRetry(draft:string,answer:number){
  if(!draft.trim()||!Number.isFinite(Number(draft))) return false
  return Number.isInteger(answer)?Number(draft)===answer:Math.abs(Number(draft)-answer)<=0.0001
}

export const intervals=[1,2,3,5,7,14,21,30]
export function retryDays(raw?:string){
  const days=Number(raw)
  return intervals.includes(days)?days:1
}
