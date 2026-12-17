import assert from 'node:assert/strict'
import {mkdtemp,readFile,rm} from 'node:fs/promises'
import {runtime} from './runtime.mjs'

const base=await mkdtemp('/private/tmp/caio-examples-')
const {run,stop}=runtime(base)
const graded={project:'D05.2',mode:'quick',action:'run',source:'print("original")'}
const demo={...graded,project:'D05-3',source:'print("separate")'}
try{
  for(const change of [{action:'test'},{action:'score'},{action:'cell'},{simulation:true},{files:{'helper.py':'pass'}}]){
    await assert.rejects(run({...demo,...change}),/standalone/)
  }
  assert.equal((await run(graded)).status,'ok')
  assert.equal((await run(demo)).output.trim(),'separate')
  assert.equal(await readFile(base+'/projects/D05.2/quick/main.py','utf8'),graded.source)
  assert.equal(await readFile(base+'/projects/example-D05-3/quick/main.py','utf8'),demo.source)
  console.log('Example and graded sources isolated. Simulation, modules and grading actions rejected.')
}finally{
  stop()
  await rm(base,{recursive:true,force:true})
}
