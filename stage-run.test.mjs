import {runtime} from './runner/runtime.mjs'
import {evaluateDelivery} from './delivery.mjs'
import {mkdtempSync,readFileSync,rmSync} from 'node:fs'
import assert from 'node:assert/strict'
const base=mkdtempSync('/private/tmp/caio-stage-')
const runner=runtime(base)
try{
 for(const project of ['delivery','tree-lab','rules-lab','game-lab']){
 const run=source=>runner.run({project,mode:'quick',action:'run',source})
 if(project==='delivery'){
 const baseline=await run("import pandas as pd\nt=pd.read_csv('sample_submission.csv')\nt['minutes']=pd.read_csv('train.csv').minutes.median()\nt.to_csv('submission.csv',index=False)")
 assert.ok(baseline.csv,JSON.stringify(baseline))
 console.log('baseline',evaluateDelivery(baseline.csv))
 }
 const result=await run(readFileSync('src/curriculum/stage/'+project+'.py','utf8'))
 console.log(project,result.output,result.message)
 assert.equal(result.status,'ok')
 if(project==='game-lab')assert.match(result.output,/\(4, 6\)\n\(4, 7\)\nSAG/)
 if(project==='rules-lab')assert.match(result.output,/\['C'\]\n\['D'\]\n\['E'\]/)
 if(project==='tree-lab')assert.match(result.output,/3.5 0.125/)
 if(project==='delivery'){
 assert.ok(result.plot)
 const csv=result.csv
 const score=await runner.run({project,action:'delivery-score',source:csv})
 console.log('final',score.holdout)
 assert.ok(score.holdout<10)
 for(const invalid of [csv.replace('minutes','seconds'),csv.replace('T1','T2'),csv.replace('T2','T1').replace('T1','T2'),csv.split('\n').slice(0,8).join('\n'),...['NaN','0','1','2400'].map(n=>csv.replace(/T1,.*/, 'T1,'+n))]) assert.throws(()=>evaluateDelivery(invalid))
 }
 }
 const classifier=await runner.run({project:'D12.5',mode:'quick',action:'test',source:`import pandas as pd
from sklearn.linear_model import LogisticRegression
train=pd.read_csv('train.csv')
test=pd.read_csv('test.csv')
out=pd.read_csv('sample_submission.csv')
model=LogisticRegression().fit(train[['age']],train.target)
out['target']=model.predict(test[['age']])
assert out.ID.equals(test.ID)
out.to_csv('submission.csv',index=False)`})
 assert.equal(classifier.status,'ok',classifier.output)
 const scored=await runner.run({project:'D12.5',mode:'quick',action:'score',source:classifier.csv})
 assert.ok(scored.holdout>0)
 console.log('Classifier macro F1',scored.holdout)
}finally{runner.stop();rmSync(base,{recursive:true,force:true})}
