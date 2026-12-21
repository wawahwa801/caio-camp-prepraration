import {mkdtemp,rm} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {review,verificationQuestion} from './reviewer.mjs'
import {runtime} from './runtime.mjs'

const model='qwen2.5-coder:1.5b'
const work={task:'Explain the gradient.',rubric:'Signs and scaling',work:'I summed the residuals.'}
let calls=0
async function fake(url,options){
  calls++
  assert.equal(options.redirect,'error')
  assert.ok(url.startsWith('http://127.0.0.1:11434/api/'))
  if(url.endsWith('/tags')) return Response.json({models:[{name:model}]})
  assert.ok(url.endsWith('/generate'))
  const body=JSON.parse(options.body)
  assert.equal(body.model,model)
  assert.equal(body.keep_alive,0)
  assert.equal(body.options.num_ctx,2048)
  assert.equal(body.options.num_predict,192)
  assert.deepEqual(JSON.parse(body.prompt),{task:work.task,rubric:[[1,work.rubric]],work:[[1,work.work]]})
  assert.deepEqual(body.format.properties.line.enum,[1])
  return Response.json({response:JSON.stringify({line:1,criterion:1,comment:'How did you compute the batch mean?'})})
}
await assert.rejects(review(work,()=>false,fake),/pressure/)
await assert.rejects(review({...work,work:'x'.repeat(2201)},()=>true,fake),/Invalid/)
assert.equal(calls,0)
assert.deepEqual(await review(work,()=>true,fake),{
  criterion:work.rubric,line:1,quote:work.work,comment:'How did you compute the batch mean?'})
for(const [line,criterion] of [[2,1],[3,1],[1,2],[0,1]]){
  await assert.rejects(review({...work,work:'one\n  '},()=>true,async url=>Response.json(
    url.endsWith('/tags')?{models:[{name:model}]}:{response:JSON.stringify({line,criterion,comment:'Bad citation'})}
  )),/failed/)
}
assert.equal(calls,2)
await assert.rejects(review(work,()=>true,async()=>Response.json({models:[]})),/not installed/)
const {run}=runtime()
await assert.rejects(run({action:'setup',day:'invalid'}),/Invalid setup/)
const check=run({action:'setup',day:'inspect'})
await assert.rejects(run({action:'review',...work}),/active/)
assert.ok((await check).setup.free>0)
await assert.rejects(run({action:'review',simulation:true,...work}),/simulation/)
await assert.rejects(run({action:'score',simulation:true}),/simulation/)
console.log('Local feedback limits, missing model, memory and simulation checks passed')

const timed={project:'D12.1',action:'run',mode:'quick',simulation:true,source:'import time\ntime.sleep(30)'}
await assert.rejects(run({...timed,deadline:Date.now()-1}),/expired deadline/)
if(process.env.CAIO_LABS){
  const temp=await mkdtemp('/private/tmp/caio-deadline-')
  const lab=runtime(temp)
  try {
    const result=await lab.run({...timed,deadline:Date.now()+400})
    assert.match(result.message,/Time limit/)
    const deadline=Date.now()+60000
    const first=await lab.run({...timed,deadline,source:'open("first.txt","w").close()'})
    assert.equal(first.status,'ok')
    const retake=await lab.run({...timed,deadline:deadline+1,source:'import os; assert not os.path.exists("first.txt")'})
    assert.equal(retake.status,'ok')
  } finally {
    lab.stop()
    await rm(temp,{recursive:true,force:true})
  }
  console.log('Server deadline stops a practical without a browser')
}

assert.match(verificationQuestion('Compute MAE','', ['errors'],1,'Correct.'),/divide by that count/)
assert.match(verificationQuestion('','',['for item in xs:', '    if item:', '        return item'],3,'Correct.'),/indentation/)
assert.doesNotMatch(verificationQuestion('','',['for item in xs:', '    process(item)', 'return total'],3,'Correct.'),/indentation|Correct/)

const loop={task:'Trace the loop',rubric:'Check the return position.',work:'def total(xs):\n    for x in xs:\n        s += x\n        return s'}
const resultForLoop=await review(loop,()=>true,async url=>url.endsWith('/tags')?
 Response.json({models:[{name:model}]}):
 Response.json({response:JSON.stringify({line:3,criterion:1,comment:'Check this step.'})}))
assert.equal(resultForLoop.line,4)
assert.equal(resultForLoop.quote,'        return s')
assert.match(resultForLoop.comment,/two iterations/)
