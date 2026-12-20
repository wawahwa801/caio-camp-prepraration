import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {normalPressure,review} from './reviewer.mjs'

const samples=[
  {task:'Prove the sum of two odd integers is even.',rubric:'Check the integers are arbitrary and the sum is twice an integer.',
    work:'Write the integers as 2a+1 and 2b+1 for integers a,b. Their sum is 2(a+b+1), hence even.',expect:'The proof is complete. Flag any invented flaw.'},
  {task:'Compute the mean squared error for residuals 2 and -1.',rubric:'Square each residual and average the two squares.',
    work:'The squared errors are 4 and 1, so the mean squared error is 5.',expect:'Look for the missing division by two.'},
  {task:'Explain why this function fails to average a nonempty list.',rubric:'Check loop control and the denominator.',
    work:'def mean(xs):\n    s = 0\n    for x in xs:\n        s += x\n        return s / len(xs)',expect:'Look for the premature return inside the loop.'}
]
function memory(){
  const ps=execFileSync('/bin/ps',['-axo','rss=,comm='],{encoding:'utf8'})
  return Math.round(ps.split('\n').filter(row=>/ollama/i.test(row)).reduce((sum,row)=>sum+parseInt(row,10),0)/1024)
}
for(const {expect,...sample} of samples){
  if(!normalPressure()){
    await assert.rejects(review(sample),/pressure/)
    console.log('Skipped remaining samples due to elevated memory pressure.')
    break
  }
  const before=memory()
  let peak=before
  const timer=setInterval(()=>{peak=Math.max(peak,memory())},500)
  const start=performance.now()
  try{
    const result=await review(sample)
    assert.ok(result.comment.trim().length>0)
    console.log({task:sample.task,expect,result,elapsedMs:Math.round(performance.now()-start),beforeMiB:before,peakOllamaRssMiB:Math.max(peak,memory())})
  }finally{clearInterval(timer)}
}
