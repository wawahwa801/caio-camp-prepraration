import assert from 'node:assert/strict'
import {mkdtempSync,rmSync} from 'node:fs'
import {runtime,home} from './runtime.mjs'
import {build} from 'vite'

const {output}=await build({logLevel:'silent',build:{ssr:'src/course.ts',write:false}})
const {lessons}=await import('data:text/javascript;base64,'+Buffer.from(output[0].code).toString('base64'))
const starter=lessons.find(l=>l.problem.id==='D12.1').starter
const dir=mkdtempSync('/private/tmp/caio-adult-')
const {run,stop}=runtime(dir)
const send=(source,action='test',project='D12.5')=>run({source,action,project,mode:'full'})
try {
  const inspection=await send('','inspect')
  assert.match(inspection.setup.adult,/Verified/)
  const denied=await send('open('+JSON.stringify(home+'/adult-v1/labels.bin')+')','run')
  assert.equal(denied.status,'runner-error')
  assert.match(denied.message,/permitted|denied/i)
  const base=starter+`
assert len(dev)==32561 and len(test)==16281 and "target" not in test
assert len(X_valid)==6513 and "ID" not in X_valid
baseline_pred=[y_train.mode().iloc[0]]*len(y_valid)
sample.target=y_train.mode().iloc[0]
sample.to_csv("submission.csv", index=False)
`
  const first=await send(base,'test','D12.1')
  assert.equal(first.status,'ok',first.output||first.message)
  const saved=await send(base)
  assert.equal(saved.status,'ok',saved.output||saved.message)
  assert.match(saved.check,/16281 ordered/)
  const result=await send(saved.csv,'score')
  assert.ok(Math.abs(result.holdout-12435/(2*12435+3846))<1e-10,JSON.stringify(result))
  const corrupt=await send(base+'sample.iloc[::-1].to_csv("submission.csv",index=False)')
  assert.equal(corrupt.status,'failed')
  assert.match(corrupt.output,/reordered/)
  console.log('Adult full split, isolated labels, baseline and rejected reversal passed',result.holdout)
} finally {
  stop()
  rmSync(dir,{recursive:true,force:true})
}
