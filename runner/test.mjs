import assert from 'node:assert/strict'
import {setTimeout as delay} from 'node:timers/promises'
import {existsSync,mkdtempSync,writeFileSync,mkdirSync,rmSync} from 'node:fs'
import {build} from 'vite'
import {runtime} from './runtime.mjs'

async function load(name){
  const {output}=await build({logLevel:'silent',build:{ssr:'src/'+name+'.ts',write:false}})
  return import('data:text/javascript;base64,'+Buffer.from(output[0].code).toString('base64'))
}
const {solutionSteps}=await load('solutionSteps')
const {lessons}=await load('course')
const lesson=id=>lessons.find(l=>l.problem.id===id)
const dir=mkdtempSync('/private/tmp/caio-')
const {run,stop}=runtime(dir)
async function check(project,source,action='test',expected='ok',mode='quick'){
  const result=await run({project,source,action,mode})
  console.log(project,mode,result.status,result.check??result.message??result.output.slice(-120))
  assert.equal(result.status,expected,JSON.stringify(result).slice(-1500))
  return result
}
function blocks(id){
  const code=solutionSteps(lesson(id).solution).flatMap(step=>step.code?[step.code]:[])
  assert.ok(code.length,id+' needs an executable example')
  return code
}
const example=id=>blocks(id).join('\n')
try {
  mkdirSync(dir+'/backup')
  writeFileSync(dir+'/backup/dummy','private')
  const denied=await check('D05.2',`open('${dir}/backup/dummy').read()`,'run','runner-error')
  assert.match(denied.message,/Operation not permitted|Permission denied/)
  for(const [source,name] of [['open("absent.csv")','FileNotFoundError'],['import absent_helper_module','ModuleNotFoundError']]){
    const failure=await check('D05.2',source,'test','failed')
    assert.equal(failure.diagnostic.kind,'python')
    assert.ok(failure.diagnostic.label.startsWith(name))
    assert.ok(failure.output.includes('main.py'))
  }
  await check('D05.2','x=42','cell')
  await check('D05.2','assert x==42','cell')
  const plot=await check('D05.2','import matplotlib.pyplot as plt\nplt.plot([0,1])','cell')
  assert.ok(plot.plot?.startsWith('iVBOR'))
  const job=check('D05.2','while True: pass','cell','runner-error')
  await assert.rejects(run({}),/active/)
  stop()
  await job
  await check('D05.2','assert "x" not in globals()','cell')
  await check('D05.2',lesson('D05.2').starter+example('D05.2'))
  for(const [id,wrong] of Object.entries({
    'D05.2':'import torch\nmodel=torch.nn.Linear(20,1)',
    'D05.3':'import torch\nmodel=torch.nn.Sequential(torch.nn.Flatten(),torch.nn.Linear(784,8))\ntorch.save(model.state_dict(),"model.pt")',
    'D05.5':'rates=[1e-4,1e-3,1e-2]\npatience=3\nsweep=[]',
    'D06.2':'scores=[.8]*4',
    'D06.3':'result=dict(train_score=[.9]*5,test_score=[.8]*5,fit_time=[-1]*5)'
  })){
    const rejected=await check(id,wrong,'test','failed')
    assert.match(rejected.output,/AssertionError/)
    assert.equal(rejected.diagnostic.kind,'check')
    if(id==='D05.2'){
      assert.equal(rejected.diagnostic.expected,'(4, 3)')
      assert.equal(rejected.diagnostic.actual,'(4, 1)')
    }
    if(id==='D06.3')assert.match(rejected.diagnostic.label,/fit_time · fold 1/)
  }
  for(const mode of ['fallback',process.env.FULL?'full':'quick']){
    const result=await check('D05.3',lesson('D05.3').starter+example('D05.3'),'test','ok',mode)
    console.log(result.output.slice(-200))
  }
  // Stop a real FashionMNIST job at the first completed epoch.
  const [init,loop]=example('D05.3').split('for epoch in range(3):')
  const prefix=lesson('D05.3').starter+init
  const jobSource=prefix+'for epoch in range(3):'+loop.split('\nmodel.load_state_dict')[0]+`
    save_checkpoint(epoch+1, model, opt, accuracy=acc)
    open("epoch-ready", "w").close()
    import time
    time.sleep(90)
`
  const training=check('D05.3',jobSource,'run','runner-error')
  const ready=dir+'/projects/D05.3/quick/epoch-ready'
  for(let n=0;n<600&&!existsSync(ready);n++) await delay(100)
  stop()
  await training
  assert.ok(existsSync(ready),'First epoch checkpoint was not published')
  await check('D05.3',prefix+`
state=resume_checkpoint(model,opt)
assert state['epoch']==1 and opt.state
model.eval()
with torch.no_grad():
    hits=sum((model(x).argmax(1)==y).sum().item() for x,y in validation)
assert hits/len(valid)==state['extra']['accuracy']
`,'run')
  await check('D05.4',lesson('D05.4').starter,'test','failed')
  await check('D05.4',lesson('D05.4').starter.replace('128, 8','128, 10'))
  // Run the actual sweep, including its checkpoint selection, as printed in the lesson.
  await check('D05.5',lesson('D05.5').starter+example('D05.5'))
  const pre=blocks('D06.2')[0]+'\n'
  const textScores=await check('D06.2','scores=[.7,.6,"0.8",.9,.5]','test','failed')
  assert.equal(textScores.diagnostic.label,'test_score · fold 3')
  assert.equal(textScores.diagnostic.expected,'a number')
  const folds=await check('D06.2',lesson('D06.2').starter+example('D06.2'))
  console.log(folds.output.slice(-300))
  await check('D06.3',lesson('D06.3').starter+pre+example('D06.3'))
  const exportCode=lesson('D06.4').starter+pre+example('D06.4')
  await check('D06.4',exportCode)
  const missing=await check('D06.3','result=[.8]*5','test','failed')
  assert.match(missing.diagnostic.expected,/fit_time/)
  const reversed=await check('D06.4',exportCode+'\nout.iloc[::-1].to_csv("submission.csv",index=False)','test','failed')
  assert.match(reversed.diagnostic.label,/row 1/)
  assert.equal(reversed.check,undefined)
} finally {
  stop()
  rmSync(dir,{recursive:true,force:true})
}
