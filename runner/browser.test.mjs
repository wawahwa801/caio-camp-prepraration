import {chromium} from 'playwright-core'
import {mkdtemp,rm,readFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {once} from 'node:events'
import {origin,serve} from '../server.mjs'

const dir=await mkdtemp('/private/tmp/caio-editor-')
const errors=[]
let browser,server,page,runs=0
const click=name=>page.getByRole('button',{name,exact:true}).click()
const saved=()=>page.getByText('Saved locally').waitFor()
async function start(){
  server=serve(dir)
  await once(server,'listening')
  browser=await chromium.launchPersistentContext(dir+'/chrome',{channel:'chrome',headless:true})
  page=browser.pages()[0]
  page.setDefaultTimeout(8000)
  page.on('pageerror',error=>errors.push(error.message))
  await page.route('**/*',route=>{
    const url=new URL(route.request().url())
    if(url.pathname==='/api/python') runs++
    return url.origin===origin?route.continue():route.abort()
  })
  await page.goto(origin)
  await page.locator('nav a[href$="D05.2"]').click()
  await click('Editor')
}
async function stop(){
  await browser?.close()
  if(server?.listening) await new Promise(resolve=>server.close(resolve))
}
try {
  await start()
  const source='from helper import value\nprint(value)'
  await page.getByLabel('main.py').fill(source)
  page.once('dialog',d=>d.accept('helper.py'))
  await click('+ File')
  await page.getByLabel('helper.py').fill('value = 21')
  await click('Notebook')
  await click('+ Cell')
  const report='print(2*value)\nreport("loss",0.3,1,direction="min",lr=0.01,seed=17,split="validation")'
  await page.getByLabel('Cell 2',{exact:true}).fill(report)
  await click('Run all')
  await page.locator('.cell-output pre').filter({hasText:'42'}).waitFor()
  assert.deepEqual(await page.locator('.cell-output pre').allTextContents(),['21\n','42\n'])
  await page.getByText('Run history (1)').click()
  await page.locator('.runner details summary').filter({hasText:'#1 ·'}).click()
  await page.getByLabel('Observation').fill('First baseline')
  await saved()
  await stop()
  await start()
  await page.locator('.cell-output pre').filter({hasText:'42'}).waitFor()
  assert.equal(runs,1,'reopening must not execute code')
  assert.equal(await page.getByLabel('Cell 2',{exact:true}).inputValue(),report)
  await page.locator('.cell').first().getByText('Run cell').click()
  await page.locator('.runner > pre').filter({hasText:'21'}).waitFor()
  await page.getByLabel('Cell 2',{exact:true}).fill(report.replace('0.01','0.02'))
  await page.locator('.cell').last().getByText('Run cell').click()
  await page.locator('.runner > pre').filter({hasText:'42'}).waitFor()
  await page.getByText('Compare experiments').click()
  await page.getByText('First baseline',{exact:true}).waitFor()
  const changed=page.locator('tr.changed').filter({hasText:'Parameter · lr'})
  assert.deepEqual(await changed.locator('td').allTextContents(),['0.01','0.02'])
  assert.equal(await page.locator('tr').filter({hasText:/^Seed[0-9]/}).locator('td').first().textContent(),'17')
  await click('helper.py')
  await page.getByLabel('helper.py').fill('value = 22')
  await page.getByText('Run history (3)').click()
  await page.locator('.runner details summary').filter({hasText:'#1 ·'}).click()
  page.once('dialog',d=>d.accept())
  await page.getByText('Restore draft').last().click()
  assert.equal(await page.getByLabel('Cell 2',{exact:true}).inputValue(),report)
  await click('helper.py')
  assert.equal(await page.getByLabel('helper.py').inputValue(),'value = 21')
  const download=page.waitForEvent('download')
  await click('Download project')
  const zip=await download
  assert.equal(zip.suggestedFilename(),'D05.2.zip')
  assert.equal((await readFile(await zip.path())).subarray(0,2).toString(),'PK')
  await click('main.py')
  assert.equal(await page.getByLabel('main.py').inputValue(),source+'\n# %%\n'+report)
  await page.getByText('Local setup · CPU').click()
  await click('Check setup')
  await page.locator('.setup').filter({hasText:'torch 2.10.0'}).waitFor()
  await click('Learn')
  await click('Submit attempt')
  await page.getByText('Submitted response').click()
  assert.match(await page.locator('.assessment pre').textContent(),/# File helper.py\nvalue = 21/)
  await page.getByText('Offline lab setup',{exact:true}).click()
  await click('Check local files')
  await page.getByText('Checked locally',{exact:true}).waitFor()
  await page.getByText('Optional local feedback',{exact:true}).click()
  // Simulate a reviewer without requiring an installed model or network.
  const feedbackRoute=async route=>{
    const body=route.request().postDataJSON()
    if(body.action!=='review') return route.fallback()
    assert.match(body.work,/# File helper.py/)
    assert.deepEqual(Object.keys(body).sort(),['action','rubric','task','work'])
    await route.fulfill({json:{status:'ok',feedback:'Check the output shape.'}})
  }
  await page.route('**/api/python',feedbackRoute)
  await click('Review code locally')
  await page.getByText('Check the output shape.').waitFor()
  for(const field of await page.locator('.assessment select').all()) assert.equal(await field.inputValue(),'')
  await click('Submit attempt')
  await page.locator('.assessment p').filter({hasText:/^Submitted .* · Assisted$/}).waitFor()
  await page.unroute('**/api/python',feedbackRoute)
  async function editor(day,slug,task){
    await page.goto(origin+'/#/day/'+day+'/'+slug+'/'+task)
    await page.locator('article b').getByText(task,{exact:true}).waitFor()
    await click('Editor')
  }
  await page.evaluate(()=>new Promise((resolve,reject)=>{
    const req=indexedDB.open('caio-preview')
    req.onsuccess=()=>{
      const tx=req.result.transaction('records','readwrite')
      const store=tx.objectStore('records')
      store.put('legacy_one = 1','v1/D16.3/Editor')
      store.put('legacy_two = 2','v1/D16.4/Editor')
      tx.oncomplete=()=>{req.result.close();resolve()}
      tx.onabort=()=>reject(tx.error)
    }
  }))
  await page.reload()
  await editor('16','experiment','D16.3')
  const merged=await page.getByLabel('main.py').inputValue()
  assert.match(merged,/legacy_one = 1[\s\S]*legacy_two = 2[\s\S]*widths =/)
  await click('Notebook')
  await page.getByLabel('Cell 1',{exact:true}).fill('value = 15')
  await page.locator('.cell').first().getByText('Run cell').click()
  await page.locator('.runner > pre').filter({hasText:'Finished'}).waitFor()
  await editor('16','validate','D16.4')
  assert.equal(await page.getByLabel('Cell 1',{exact:true}).inputValue(),'value = 15')
  await page.getByLabel('Cell 2',{exact:true}).fill('print(value+1)')
  await page.locator('.cell').nth(1).getByText('Run cell').click()
  await page.locator('.runner > pre').filter({hasText:'16'}).waitFor()
  await saved()
  await page.reload()
  await click('Editor')
  await page.locator('.cell-output pre').filter({hasText:'16'}).waitFor()

  await editor('03','experiment','D03.3')
  await page.getByLabel('main.py').fill('scores={(c,g):0.8 for c in (.1,1,100) for g in ("scale",.1,10)}')
  await click('Test')
  await page.getByText('Validation accuracy',{exact:true}).waitFor()
  assert.equal(await page.locator('.runner table tbody td').count(),9)

  await editor('12','foundations','D12.1')
  const csv='import shutil\nshutil.copyfile("sample_submission.csv", "submission.csv")'
  await page.getByLabel('main.py').fill(csv)
  await editor('12','extend','D12.5')
  assert.equal(await page.getByLabel('main.py').inputValue(),csv)
  await click('Test')
  await page.getByText(/40 ordered predictions verified/).waitFor()
  assert.equal(await page.getByText(/Synthetic holdout macro F1/).count(),0)
  page.once('dialog',d=>d.accept())
  // A saved export must keep its split even if the next run will use Adult.
  await page.getByLabel('Income data').selectOption('full')
  await page.locator('.setup').filter({hasText:'32,561 development / 16,281 sealed'}).waitFor()
  await click('Score final submission')
  await page.locator('.runner > b').filter({hasText:'Synthetic holdout macro F1'}).waitFor({timeout:45000})
  await saved()
  await page.reload()
  await click('Editor')
  await page.locator('.runner > b').filter({hasText:'Synthetic holdout macro F1'}).waitFor()
  console.log('Shared D16 kernel and notebook, D03 validation table and D12 final score passed')
  assert.deepEqual(errors,[])
  console.log('Notebook, offline restart, cell state, comparisons, restore, ZIP and assessment passed')
} finally {
  await stop()
  await rm(dir,{recursive:true,force:true})
}
