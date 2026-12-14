import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'
import {mkdtempSync,rmSync,existsSync,readFileSync,writeFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {setTimeout as delay} from 'node:timers/promises'
import {runtime} from './runtime.mjs'

const dir=mkdtempSync('/private/tmp/caio-project-')
const {run,stop}=runtime(dir)
const project='D05.2',mode='quick',folder=dir+'/projects/'+project+'/'+mode
function send(source,extra={}){
  return run({project,mode,source,action:'run',...extra})
}
try {
  for(const name of ['../outside.py','main.py','run.py','/tmp/a.py','secret.txt']){
    await assert.rejects(send('',{files:{[name]:'pass'}}),/Invalid/)
  }
  const files={'helper.py':'value=12'}
  const source='import helper\nprint(helper.value)\n# %%\nprint(helper.value+1)'
  const first=await send(source,{files,notebook:true})
  assert.deepEqual(first.cells,[{output:'12\n'},{output:'13\n'}],JSON.stringify(first))
  const exported=await send(source,{files,action:'export'})
  assert.equal(exported.status,'ok',JSON.stringify(exported.message))
  execFileSync('.venv/bin/python',['-I','-c',`
import io, zipfile, json, sys
z=zipfile.ZipFile(io.BytesIO(sys.stdin.buffer.read()))
assert len(json.loads(z.read('notebook.ipynb'))['cells'])==3
assert z.read('helper.py') == b'value=12'
assert 'model.pt' not in z.namelist()
for name in z.namelist():
    if name.endswith('.py'): compile(z.read(name),name,'exec')
z.extractall(sys.argv[1])
`,dir+'/extracted'],{input:Buffer.from(exported.archive,'base64')})
  assert.equal(execFileSync(resolve('.venv/bin/python'),['run.py'],{
    cwd:dir+'/extracted',encoding:'utf8'
  }),'12\n13\n')
  assert.equal((await send('print(helper.value)',{action:'cell',files})).output,'12\n')
  assert.equal((await send('import helper;print(helper.value)',{action:'cell',files:{'helper.py':'value=99'}})).output,'99\n')
  await send('pass')
  assert.ok(!existsSync(folder+'/helper.py'))
  console.log('Project validation, notebook, ZIP and module refresh passed')

  const setup=`
import torch
torch.manual_seed(42)
model=torch.nn.Linear(1,1)
opt=torch.optim.Adam(model.parameters(), lr=.002)
`
  const training=send(setup+`
model(torch.ones(1,1)).sum().backward()
opt.step()
save_checkpoint(1,model,opt,loss=0.7)
with torch.no_grad(): model.bias.fill_(2)
save_checkpoint(2,model,opt,loss=0.5)
open("ready","w").close()
while True: pass
`)
  for(let i=0;i<600&&!existsSync(folder+'/ready');i++) await delay(100)
  stop()
  assert.equal((await training).status,'runner-error')
  assert.ok(existsSync(folder+'/ready'))
  const resume=setup+`
state=resume_checkpoint(model,opt)
assert len(opt.state)==2
print(state['extra']['loss'])
`
  const restored=await send(resume+'assert model.bias.item()==2')
  assert.equal(restored.output,'Resumed epoch 2\n0.5\n',JSON.stringify(restored))
  const manifest=JSON.parse(readFileSync(folder+'/checkpoints.json'))
  writeFileSync(folder+'/checkpoint-'+manifest.snapshots[0].slot+'.pt','broken')
  assert.equal((await send(resume)).output,'Resumed epoch 1\n0.7\n')
  const inspection=await send('',{action:'inspect'})
  assert.equal(inspection.status,'ok',JSON.stringify(inspection))
  assert.deepEqual(inspection.setup.epochs,[1])
  assert.equal(inspection.setup.packages.torch,'2.10.0')
  assert.ok(inspection.setup.free>0)
  console.log('Interrupted Adam training and damaged checkpoint recovery passed')
} finally {
  stop()
  rmSync(dir,{recursive:true,force:true})
}
