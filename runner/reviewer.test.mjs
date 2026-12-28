import {mkdtemp,rm} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {review} from './reviewer.mjs'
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
  assert.match(body.system,/Review the argument/)
  assert.equal(body.model,model)
  assert.equal(body.keep_alive,0)
  assert.equal(body.options.num_ctx,2048)
  assert.equal(body.options.num_predict,192)
  assert.deepEqual(JSON.parse(body.prompt),{task:work.task,rubric:[[1,work.rubric]],work:[[1,work.work]]})
  assert.deepEqual(body.format.properties.line.enum,[1])
  return Response.json({response:JSON.stringify({line:1,criterion:1,comment:'The sum scales with batch size.',hint:'Check the loss reduction.',check:'Duplicate each row and compare the means.'})})
}
await assert.rejects(review(work,()=>false,fake),/pressure/)
await assert.rejects(review({...work,work:'x'.repeat(2201)},()=>true,fake),/Invalid/)
assert.equal(calls,0)
const safe=await review(work,()=>true,fake)
assert.equal(safe.quote,work.work)
assert.equal(safe.criterion,work.rubric)
assert.doesNotMatch(safe.comment,/sum scales/)
for(const [line,criterion] of [[2,1],[3,1],[1,2],[0,1]]){
  await assert.rejects(review({...work,work:'one\n  '},()=>true,async url=>Response.json(
    url.endsWith('/tags')?{models:[{name:model}]}:{response:JSON.stringify({line,criterion,comment:'Bad citation',hint:'Hint',check:'Check'})}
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


const loop={kind:'code',truncated:true,task:'Average the values',rubric:'Check the return position.',work:'def mean(xs):\n    for x in xs:\n        total += x\n        return total / len(xs)'}
const finding={line:4,criterion:1,comment:'The return exits after the first iteration.',hint:'Check the indentation of return.',check:'For [2,4] the mean should be 3.'}
const modelReply=reply=>async(url,options)=>{
  if(url.endsWith('/tags'))return Response.json({models:[{name:model}]})
  const body=JSON.parse(options.body)
  assert.match(body.system,/Review Python/)
  assert.match(body.system,/excerpt/)
  assert.deepEqual(body.format.required,['criterion','line'])
  return Response.json({response:JSON.stringify(reply)})
}
const early=await review(loop,()=>true,modelReply({...finding,comment:'The denominator is wrong.'}))
assert.match(early.comment,/skips any remaining iterations/)
assert.equal(early.quote,'        return total / len(xs)')
const outside={...loop,work:loop.work.replace('        return','    return')}
const clean=await review(outside,()=>true,modelReply(finding))
assert.equal(clean.quote,'    return total / len(xs)')
assert.doesNotMatch(clean.comment,/skips/)
const missed=await review(loop,()=>true,modelReply({...finding,line:3}))
assert.equal(missed.line,4)
for(const task of ['Compute MAE','Compute MSE']){
  const result=await review({...work,task},()=>true,async url=>Response.json(url.endsWith('/tags')?{models:[{name:model}]}:{response:'{"criterion":1,"line":1}'}))
  assert.match(result.hint,/divide by the number/)
}
await assert.rejects(review({...loop,kind:'other'},()=>true,fake),/Invalid/)
