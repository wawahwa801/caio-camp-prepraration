import assert from 'node:assert/strict'
import {mkdtempSync,writeFileSync,mkdirSync,rmSync} from 'node:fs'
import {build} from 'vite'
import {runtime} from './runtime.mjs'

const {output}=await build({logLevel:'silent',build:{ssr:'src/course.ts',write:false}})
const course=await import('data:text/javascript;base64,'+Buffer.from(output[0].code).toString('base64'))
const lessons=course.lessons.filter(l=>/^D0[56]\./.test(l.problem.id))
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
  for(const mode of ['fallback',process.env.FULL?'full':'quick']){
    const result=await check('D05.3',lessons[2].starter+example(2),'test','ok',mode)
    console.log(result.output.slice(-200))
  }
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
  const folds=await check('D06.2',lessons[6].starter+example(6))
  console.log(folds.output.slice(-300))
  await check('D06.3',lessons[7].starter+pre+example(7))
  const exportCode=lessons[8].starter+pre+'chosen = make_pipeline(pre, LogisticRegression())\n'+example(8)
  await check('D06.4',exportCode)
  await check('D06.4',exportCode+'\nout.iloc[::-1].to_csv("submission.csv",index=False)','test','failed')
} finally {
  stop()
  rmSync(dir,{recursive:true,force:true})
}
