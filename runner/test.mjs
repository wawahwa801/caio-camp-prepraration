import assert from 'node:assert/strict'
import {setTimeout as delay} from 'node:timers/promises'
import {existsSync,mkdtempSync,writeFileSync,mkdirSync,rmSync} from 'node:fs'
import {build} from 'vite'
import {runtime} from './runtime.mjs'

const {output}=await build({logLevel:'silent',build:{ssr:'src/course.ts',write:false}})
const course=await import('data:text/javascript;base64,'+Buffer.from(output[0].code).toString('base64'))
const lessons=course.lessons.filter(l=>/^D0[56]\.[1-5]$/.test(l.problem.id))
const dir=mkdtempSync('/private/tmp/caio-')
const {run,stop}=runtime(dir)
async function check(project,source,action='test',expected='ok',mode='quick'){
  const result=await run({project,source,action,mode})
  console.log(project,mode,result.status,result.check??result.message??result.output.slice(-120))
  assert.equal(result.status,expected,JSON.stringify(result).slice(-1500))
  return result
}
function example(i){
  return lessons[i].solution.split('\n\n').slice(1,-1).join('\n\n')
}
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
  await check('D05.2',lessons[1].starter+lessons[1].solution.slice(lessons[1].solution.indexOf('class Net')))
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
    const result=await check('D05.3',lessons[2].starter+example(2),'test','ok',mode)
    console.log(result.output.slice(-200))
  }
  // Stop a real FashionMNIST job at the first completed epoch.
  const [init,loop]=example(2).split('for epoch in range(3):')
  const prefix=lessons[2].starter+init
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
  await check('D05.4',lessons[3].starter,'test','failed')
  await check('D05.4',lessons[3].starter.replace('128, 8','128, 10'))
  const stopping=example(4).split('\n').map(line=>'        '+line).join('\n')
  await check('D05.5',lessons[4].starter+`
import copy
for rate in rates:
    torch.manual_seed(42)
    model = nn.Sequential(nn.Flatten(), nn.Linear(784,128), nn.ReLU(), nn.Linear(128,10))
    opt = torch.optim.Adam(model.parameters(), lr=rate)
    loss = nn.CrossEntropyLoss()
    best, stale = float("inf"), 0
    for epoch in range(1, 9):
        model.train()
        for x, y in batches:
            opt.zero_grad()
            loss(model(x), y).backward()
            opt.step()
        model.eval()
        with torch.no_grad():
            val_loss = sum(loss(model(x), y).item()*len(y) for x,y in validation)/len(valid)
${stopping}
    model.load_state_dict(state)
    sweep.append((rate,42,best_epoch,best,epoch))
print(sweep)
`)
  const pre=example(6).split('for clf')[0]
  const textScores=await check('D06.2','scores=[.7,.6,"0.8",.9,.5]','test','failed')
  assert.equal(textScores.diagnostic.label,'test_score · fold 3')
  assert.equal(textScores.diagnostic.expected,'a number')
  const folds=await check('D06.2',lessons[6].starter+example(6))
  console.log(folds.output.slice(-300))
  await check('D06.3',lessons[7].starter+pre+example(7))
  const exportCode=lessons[8].starter+pre+'chosen = make_pipeline(pre, LogisticRegression())\n'+example(8)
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
