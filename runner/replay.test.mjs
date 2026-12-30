import assert from 'node:assert/strict'
import {mkdtempSync,readdirSync,rmSync} from 'node:fs'
import {runtime} from './runtime.mjs'

const dir=mkdtempSync('/private/tmp/caio-replay-')
const runner=runtime(dir)
const execute=(source,options={})=>runner.run({project:'D05.2',mode:'quick',action:'replay',source,line:0,...options})
try{
  assert.equal((await execute("x=17\nopen('own.txt','w').write('original')",{action:'cell'})).status,'ok')
  const report=await execute(`import torch, pandas as pd
x=2
open('own.txt','w').write('temporary')
df=pd.DataFrame({'price':[10,None,3],'town':['A','B','A']})
model=torch.nn.Linear(2,1)
y=model(torch.ones(3,2))
for i in range(4):
    report('loss',4-i,0)
open('submission.csv','w').write('ID,target\\nabc,1\\nxyz,\\n')
`)
  assert.equal(report.status,'ok',JSON.stringify(report).slice(-700))
  const {frames,variables,steps,metrics,layers,csv}=report.replay
  assert.equal(frames[0].columns[0].missing,1)
  assert.match(variables.y,/Tensor \(3, 1\)/)
  assert.equal(layers[0][0],'Linear')
  assert.equal(metrics.length,4)
  assert.match(csv,/row 2/)
  assert.ok(steps.length>4)
  const filtered=await execute('for i in range(90):\n    n=i*2',{line:2})
  assert.equal(filtered.replay.steps.length,80)
  assert.ok(filtered.replay.steps.every(s=>s.line===2))
  assert.equal(filtered.replay.variables.n,'178')
  const fail=await execute("n=3\na=1/0")
  assert.equal(fail.status,'failed')
  assert.equal(fail.replay.variables.n,'3')
  assert.equal((await execute("assert x==17 and open('own.txt').read()=='original'",{action:'cell'})).status,'ok')
  await assert.rejects(execute('n=3',{simulation:true}))
  await assert.rejects(execute('n=3',{retest:'retry'}))
  assert.ok(!readdirSync(dir).some(f=>f.startsWith('replay-')))
  console.log('Replay limits, variables, layers, frames, metrics, CSV, error, isolation and cleanup passed')
}finally{runner.stop();rmSync(dir,{recursive:true,force:true})}
