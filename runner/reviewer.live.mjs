import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {normalPressure,review} from './reviewer.mjs'

const samples=[
  {task:'Show that the product of consecutive integers is even.',rubric:'Check the argument covers all integers and identifies a factor of two.',
    work:'For any integer k, one of k and k+1 is divisible by 2. Their product is therefore a multiple of 2.',expect:'Valid proof. Check for invented gaps.'},
  {task:'Find the mean absolute error for errors -3, 4, 2.',rubric:'Check absolute values and averaging.',
    work:'Taking magnitudes gives 3, 4, and 2. I add them and obtain MAE = 9.',expect:'Check the denominator. The mean is 3.'},
  {task:'Does this function count all negative entries in a list?',rubric:'Trace the iteration and check the position of the return.',
    work:'def negatives(data):\n    count = 0\n    for value in data:\n        if value < 0:\n            count += 1\n        return count',expect:'Only the first iteration runs. Empty input returns None.'},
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
const index=Number(process.argv[2]??0)
assert.ok(Number.isInteger(index)&&index>=0&&index<=samples.length,'Choose sample 1 to 6')
for(const {expect,...sample} of index?[samples[index-1]]:samples){
  // Give the previous model process time to unload. Never bypass the memory guard.
  for(let i=0;i<10&&!normalPressure();i++)await new Promise(resolve=>setTimeout(resolve,1500))
  if(!normalPressure()){
    await assert.rejects(review(sample,()=>false),/pressure/)
    console.log('Skipped remaining samples due to elevated memory pressure.')
    break
  }
  const before=memory()
  let peak=before
  const timer=setInterval(()=>{peak=Math.max(peak,memory())},500)
  const start=performance.now()
  try{
    const result=await review({...sample,kind:sample.work.startsWith('def ')?'code':'reasoning'})
    assert.ok(result.comment.trim().length>0)
    console.log({task:sample.task,expect,result,elapsedMs:Math.round(performance.now()-start),beforeMiB:before,peakOllamaRssMiB:Math.max(peak,memory())})
  }finally{clearInterval(timer)}
}
