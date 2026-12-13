export const version = 1
export interface Day {
  id:string; title:string; originalDate?:string; minutes:number; passRule:string
  resources:string[]; blocks:{slug:string; title:string; problems:string[]}[]
}
export interface Problem {
  id:string; type:'code'|'theory'|'calculation'; sourceLabel:'Priority'|'Core'|'Extension'
  priority:'Priority'|'Core'|'Enrichment'; minutes:number; prompt:string
  difficulty:'Introductory'|'Intermediate'|'Advanced'|'Olympiad'
  answerSchema:Record<string,'number'|'text'|'python'>; hints:string[]
  solutionId:string; rubric:{id:string; criterion:string; max:number}[]
  runtime:'python'|'none'; projectId?:string
}
export interface Attempt {
  id:string; problemId:string; response:Record<string,string>
  assisted:boolean; submittedAt:string
}
export interface Grade {
  attemptId:string; rubricVersion:number; max:number; credit:Record<string,number>
}
export interface Run {
  id:string; projectId:string; codeVersion:string; datasetVersion:string
  seed:number; split:string; parameters:Record<string,string|number>
  metric:{name:string; direction:'min'|'max'; value:number; baseline:number}
  artifacts:string[]
}
export interface Backup {
  schema:1; revision:string; parents:string[]; sha256:string; bytes:number
}
export type EditorEvent =
  | {type:'edit'; projectId:string; file:string; source:string}
  | {type:'result'; run:Run}
  | {type:'runner-error'; message:string}
export type StoreEvent =
  | {type:'pending'|'saved'; key:string}
  | {type:'failed'; key:string; message:string}
export interface ProgressStore {
  read(key:string):Promise<string|undefined>
  write(key:string,value:string):Promise<void>
  subscribe(listener:(event:StoreEvent)=>void):()=>void
}
