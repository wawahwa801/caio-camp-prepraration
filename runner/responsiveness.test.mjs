import {current} from '../lesson-locators.mjs'
import {chromium} from 'playwright-core'
import {execFileSync} from 'node:child_process'
import {mkdtemp,rm} from 'node:fs/promises'
import {existsSync} from 'node:fs'
import {once} from 'node:events'
import {setTimeout as delay} from 'node:timers/promises'
import assert from 'node:assert/strict'
import {origin,serve} from '../server.mjs'

const temp=await mkdtemp('/private/tmp/caio-responsiveness-')
const server=serve(temp)
let browser
function sample(stage){
  const stats=execFileSync('sysctl',['kern.memorystatus_vm_pressure_level','vm.swapusage'],{encoding:'utf8'})
  console.log(stage, stats.trim())
}
try {
  await once(server,'listening')
  browser=await chromium.launchPersistentContext(temp+'/browser',{channel:'chrome',headless:true})
  const page=browser.pages()[0]
  page.setDefaultTimeout(15000)
  await page.route('**/*',r=>new URL(r.request().url()).origin===origin?r.continue():r.abort())
  await page.goto(origin+'/#/day/05/experiment/D05.3')
  const click=name=>current(page).getByRole('button',{name,exact:true}).click()
  await click('Editor')
  const editor=current(page).getByLabel('main.py',{exact:true})
  const source=await editor.inputValue()+`
model=nn.Sequential(nn.Flatten(),nn.Linear(784,128),nn.ReLU(),nn.Linear(128,10))
opt=torch.optim.Adam(model.parameters())
for epoch in range(500):
    for i,(x,y) in enumerate(batches):
        opt.zero_grad()
        nn.CrossEntropyLoss()(model(x),y).backward()
        opt.step()
        if epoch==0 and i==0:
            open("running","w").close()
`
  await editor.fill(source)
  sample('Before training')
  await click('Run all')
  for(let i=0;i<600&&!existsSync(temp+'/projects/D05.3/quick/running');i++) await delay(100)
  assert.ok(existsSync(temp+'/projects/D05.3/quick/running'),'Did not reach first update')
  sample('During training')
  await editor.focus()
  await editor.press('Control+End')
  await editor.evaluate(el=>el.setSelectionRange(el.value.length,el.value.length))
  const suffix='# saved during training'
  const times=[]
  for(const char of suffix){
    const t=performance.now()
    await page.keyboard.insertText(char)
    times.push(performance.now()-t)
  }
  await page.getByText('Saved locally',{exact:true}).waitFor()
  assert.equal(await editor.inputValue(),source+suffix)
  const scroll=await page.evaluate(async()=>{
    window.scrollTo(0,0)
    await new Promise(requestAnimationFrame)
    window.scrollBy(0,300)
    await new Promise(requestAnimationFrame)
    return scrollY
  })
  assert.ok(scroll>0)
  await current(page).getByText('Working on CPU…').waitFor()
  const t=performance.now()
  await click('Stop')
  await current(page).locator('.runner > pre').filter({hasText:'Kernel stopped'}).waitFor()
  console.log({maxEditMs:Math.round(Math.max(...times)),scroll,stopMs:Math.round(performance.now()-t)})
  sample('After Stop')
  await page.getByText('Saved locally',{exact:true}).waitFor()
  await page.reload()
  await click('Editor')
  assert.equal(await editor.inputValue(),source+suffix)
  console.log('Offline edit, scroll, Stop and saved draft recovery passed')
} finally {
  await browser?.close()
  await new Promise(resolve=>server.close(resolve))
  await rm(temp,{recursive:true,force:true})
}
