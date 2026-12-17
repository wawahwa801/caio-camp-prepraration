import type {Problem} from './contracts'
import {labs,projectFor} from './labs'
import type {Entry,Project} from './Experiments'

type Delays=[number,number,number]
const defaults:Record<Problem['difficulty'],Delays>={
  Introductory:[1,3,5],Intermediate:[2,5,10],Advanced:[3,8,15],Olympiad:[5,12,25]
}
// Course authors can adjust individual exercises without changing the default bands.
const overrides:Record<string,Delays>={'D27.4':[1,3,5],'D05.3':[5,12,25]}
export function delaysFor({id,difficulty}:Pick<Problem,'id'|'difficulty'>){
  return overrides[id]??defaults[difficulty]
}
export function unlockedAt(delays:Delays,ms:number){
  return delays.filter(minutes=>ms>=minutes*60000).length
}
export function datasetFor(id:string,mode:string){
  const name=labs[id]?.dataset
  if(name==='FashionMNIST') return mode==='fallback'?'Synthetic stripes v1':'FashionMNIST v1 '+mode
  return projectFor(id)==='D12'&&mode==='full'?'UCI Adult v1':name
}
export function matchesTest(run:Entry,id:string,source:string,project:Project){
  const saved=run.project
  return run.task===id&&run.action==='test'&&run.source===source&&saved&&
    saved.mode===project.mode&&saved.notebook===project.notebook&&
    run.dataset===datasetFor(id,project.mode)&&
    Object.keys(saved.files).length===Object.keys(project.files).length&&
    Object.entries(project.files).every(([name,text])=>saved.files[name]===text)
}
