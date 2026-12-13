import type {Day} from './contracts'
import {pytorch} from './curriculum/torch'
import {tabular} from './curriculum/tabular'

export const lessons = [...pytorch,...tabular]
const slugs = ['foundations','build','experiment','validate','extend']
function day(id:string,title:string,passRule:string,resources:string[],entries:typeof lessons):Day {
  return {id,title,passRule,resources,minutes:270,blocks:entries.map(({title,problem},i)=>({
    title,slug:slugs[i],problems:[problem.id]
  }))}
}
export const days = [
  day('D05','PyTorch fundamentals','Rebuild the loop unaided. Train, validate and save a model in a standalone notebook.',
    ['R7','R8','R14','R24'],pytorch),
  day('D06','Tabular ML','Reproduce a leakage-free comparison on identical folds and export every prediction in order.',
    ['R9','R10','R11','R16','R17'],tabular)
]

export {readings} from './curriculum/lesson'

// Keep v1 fixture imports available without counting the sample as a lesson.
export {problem,attempt,grade,run,backup} from './fixtures'
export const prompts = lessons.map(l=>l.problem.prompt)

export const objectives:Record<string,string> = {
  D05:'Build a classifier and evaluate it on held-out examples.',
  D06:'Choose a model by cross-validation and produce a complete submission.'
}
export const schedule:Record<string,[number,string][]> = {
  D05:[[45,'Shapes, broadcasting and autograd'],[45,'Data loaders and modules'],
    [75,'FashionMNIST build'],[45,'Rebuild training and validation'],
    [30,'Optimization and checkpoints'],[30,'Debugging and postmortem']],
  D06:[[30,'Inspect the data'],[45,'Build preprocessing'],[60,'Compare models'],
    [45,'Check the split design'],[30,'Features and class errors'],
    [30,'Tune and export'],[30,'Log results and rebuild weak steps']]
}
