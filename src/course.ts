import {campPriority} from './alignment'
import type {Day} from './contracts'
import {pytorch} from './curriculum/torch'
import {tabular} from './curriculum/tabular'

import {scheduled} from './curriculum/scheduled'
import {extraPractice} from './curriculum/extraPractice'
import {independentPractice} from './curriculum/independentPractice'
import {appliedPractice} from './curriculum/appliedPractice'
import {practice} from './curriculum/practice'
import {plans} from './curriculum/plans'
import {expand} from './curriculum/exercise'

export const lessons = [...pytorch,...tabular,...scheduled.map(expand),...practice.map(expand),...extraPractice.map(expand),...independentPractice.map(expand),...appliedPractice.map(expand)]
  .map(lesson=>({...lesson,problem:{...lesson.problem,priority:campPriority[lesson.problem.id]??lesson.problem.priority}}))
  .sort((a,b)=>a.problem.id.localeCompare(b.problem.id,'en',{numeric:true}))
export const phases:Record<string,string>={
  D01:'Foundation repair', D07:'Independent work', D12:'Extended practice',
  D19:'Competition practice', D26:'Rehearsal'
}
export const mockDays = new Set(['D12','D19','D23','D26'])
export const isPractice=(id:string)=>id.includes('.P')
export const studyIntro=(day:string)=>plans[day]?.intro
const slugs = ['foundations','build','experiment','validate','extend']
function day(id:string,title:string,passRule:string,resources:string[]):Day {
  return {id,title,passRule,resources,minutes:270,blocks:lessons.filter(l=>l.problem.id.startsWith(id+'.')).map(({title,problem},i)=>({
    title,slug:isPractice(problem.id)?'practice':slugs[i],problems:[problem.id]
  }))}
}
const firstRelease = [
  day('D05','PyTorch fundamentals','Rebuild the loop unaided. Train, validate and save a model in a standalone notebook.',
    ['R7','R8','R14','R24']),
  day('D06','Tabular ML','Reproduce a leakage-free comparison on identical folds and export every prediction in order.',
    ['R9','R10','R11','R16','R17'])
]

export {readings} from './curriculum/lesson'

// Keep v1 fixture imports available without counting the sample as a lesson.
export {problem,attempt,grade,run,backup} from './fixtures'
export const prompts = lessons.map(l=>l.problem.prompt)

export const objectives:Record<string,string> = {
  D05:"Follow a batch of eight images from pixels to class scores. Then train a classifier, check it on unseen images and prove you can reload the version that performed best.",
  D06:"A better score could come from a better model, an easier split or information that slipped in from the future. Build a comparison that lets you tell these explanations apart."
}
export const schedule:Record<string,[number,string][]> = {
  D05:[[45,'Shapes, broadcasting and autograd'],[45,'Data loaders and modules'],
    [75,'FashionMNIST build'],[45,'Rebuild training and validation'],
    [30,'Optimization and checkpoints'],[30,'Debugging and postmortem']],
  D06:[[30,'Inspect the data'],[45,'Build preprocessing'],[60,'Compare models'],
    [45,'Check the split design'],[30,'Features and class errors'],
    [30,'Tune and export'],[30,'Log results and rebuild weak steps']]
}

export const days:Day[] = [...firstRelease,...Object.entries(plans).map(([id,plan])=>{
  const {title,passRule,resources}=plan
  schedule[id]=plan.schedule
  objectives[id]=passRule
  const minutes=plan.schedule.reduce((sum,[n])=>sum+n,0)
  const blocks=lessons.filter(l=>l.problem.id.startsWith(id+'.')).map(({title,problem},i)=>({
    title,problems:[problem.id],
    slug:problem.id==='D03.1'?'kernels':isPractice(problem.id)?'practice':slugs[i]??'synthesis'
  }))
  return {id,title,passRule,resources,minutes,blocks}
})].sort((a,b)=>a.id.localeCompare(b.id))
