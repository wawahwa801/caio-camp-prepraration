import assert from 'node:assert/strict'
import {mkdtemp,rm} from 'node:fs/promises'
import {runtime} from './runner/runtime.mjs'
import {evaluateDelivery,imageScore} from './delivery.mjs'

const dir=await mkdtemp('/private/tmp/caio-isolation-')
const {run,stop}=runtime(dir)
try{
 const cell=async(retest,source)=>{
   const result=await run({project:'D05.2',action:'cell',mode:'quick',retest,source})
   assert.equal(result.status,'ok',result.output)
   return result.output.trim()
 }
 const inspect='from pathlib import Path\np=Path("prior.txt")\nprint(globals().get("value","empty"),p.read_text() if p.exists() else "empty")'
 await cell(undefined,'from pathlib import Path\nvalue=12\nPath("prior.txt").write_text("original")')
 assert.equal(await cell('attempt-one',inspect),'empty empty')
 await cell('attempt-one','value=42\np.write_text("retest")')
 assert.equal(await cell('attempt-one',inspect),'42 retest')
 assert.equal(await cell('attempt-two',inspect),'empty empty')
 assert.equal(await cell(undefined,inspect),'empty original')
 assert.equal(await cell('attempt-one',inspect),'empty retest')
 console.log('Separate kernels and files persist across retest switches')
 const deadline=Date.now()+300000
 const probe=async(project,edition)=>{
   const source=`import hashlib
print(hashlib.sha256(open("train.csv","rb").read()).hexdigest())
print(hashlib.sha256(open("test.csv","rb").read()).hexdigest())`
   const result=await run({project,action:'run',source,mode:'quick',simulation:true,deadline,edition})
   assert.equal(result.status,'ok',result.output)
   return result.output.trim().split('\n')
 }
 for(const project of ['warmup','images','trip-paper']){
   const first=await probe(project,1)
   const second=await probe(project,2)
   assert.deepEqual(await probe(project,1),first)
   assert.notEqual(first[0],second[0])
   assert.notEqual(first[1],second[1])
   const csv=project==='images'?'ID,label\n'+Array.from({length:24},(_,i)=>'I'+(i+1)+','+Number(i*7%13<6)).join('\n'):
      'ID,minutes\n'+Array.from({length:8},(_,i)=>'T'+(i+1)+','+(i+20)).join('\n')
   for(const edition of [undefined,1,2]){
     const score=await run({project,action:'variant-score',edition,source:csv})
     assert.equal(score.holdout,project==='images'?imageScore(csv,edition):evaluateDelivery(csv,project,edition))
     if(project==='images'&&!edition)assert.equal(score.holdout,1)
   }
   console.log(project,'reproducible edition changes and archived scoring passed')
 }
}finally{stop();await rm(dir,{recursive:true,force:true})}
