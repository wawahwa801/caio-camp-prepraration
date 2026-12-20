import {runtime} from './runner/runtime.mjs'
import {mkdtempSync,readFileSync,rmSync} from 'node:fs'
import assert from 'node:assert/strict'
const base=mkdtempSync('/private/tmp/caio-alternatives-')
const runner=runtime(base)
try{
 for(const project of ['mask','pixels']){
  const result=await runner.run({project,mode:'quick',action:'run',source:readFileSync('src/curriculum/breadth/'+project+'.py','utf8')})
  assert.equal(result.status,'ok',result.output)
  assert.match(result.output,project==='mask'?/fixed .*earlier change 0.0/:/0.44444/)
 }
 const deadline=Date.now()+180000
 const run=(project,source)=>runner.run({project,source,action:'run',mode:'quick',deadline,simulation:true})
 const code=`import pandas as pd
import numpy as np
train=pd.read_csv('train.csv')
test=pd.read_csv('test.csv')
out=pd.read_csv('sample_submission.csv')
assert 'signed_after_minutes' not in train and 'minutes' not in test and 'port' not in train.district.values
assert 'port' in test.district.values
out['minutes']=train.minutes.median()
out.to_csv('submission.csv',index=False)`
 const first=await run('warmup',code)
 assert.ok(first.csv,first.output)
 await assert.rejects(runner.run({project:'warmup',action:'variant-score',simulation:true,source:first.csv}))
 await assert.rejects(runner.run({project:'images',mode:'quick',action:'run',source:'print(1)',simulation:true,deadline:Date.now()-1}))
 const broken=await run('images',`import pandas as pd
import numpy as np
np.save('centroids.npy',np.zeros((2,64)))
out=pd.read_csv('sample_submission.csv')
out['label']=1
out.to_csv('submission.csv',index=False)`)
 assert.equal(broken.status,'failed')
 assert.equal(broken.csv,undefined)
 assert.match(broken.output,/Checkpoint predictions/)
 console.log('Vision, causal mask repair, missing data, leakage, deadline, hidden scores and checkpoint mismatch passed')
}finally{runner.stop();rmSync(base,{recursive:true,force:true})}
