import assert from 'node:assert/strict'
import {chromium} from 'playwright-core'
import {mkdtemp,rm} from 'node:fs/promises'
import {once} from 'node:events'
import {origin,serve} from './server.mjs'
import {backups} from './backups.mjs'

const dir=await mkdtemp('/private/tmp/caio-integration-')
const server=serve(dir)
await once(server,'listening')
let browser
try {
  browser=await chromium.launch({channel:'chrome',headless:true})
  const context=await browser.newContext()
  const page=await context.newPage()
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('dialog',d=>d.accept())
  page.setDefaultTimeout(10000)
  const click=name=>page.getByRole('button',{name,exact:true}).click()
  await page.goto(origin)
  await page.getByRole('button',{name:'Choose day'}).waitFor()
  const second=await page.context().newPage()
  await second.goto(origin)
  await second.getByText('Study guide already open').waitFor()
  await second.close()
  await page.bringToFront()
  await click('Home')
  const overview=page.getByRole('dialog',{name:'Study overview'})
  assert.equal(await overview.getByRole('button',{name:/min · Open practice/}).count(),5)
  await overview.getByRole('button',{name:/D13 ·/}).click()
  await page.waitForURL('**/D13.1')
  assert.equal(await page.locator('.mock-session').count(),0)
  await click('Choose day')
  const today=await page.evaluate(()=>new Date().toLocaleDateString('sv-SE'))
  await page.getByLabel('First study date').fill(today)
  await page.locator('.planner select').selectOption('D06')
  await page.getByLabel(/Official session/).fill('60')
  await page.getByText(/210 of 270/).waitFor()
  await click('Jump to today')
  await page.waitForURL('**/D01.1')
  for(const day of ['D05','D06']){
    await page.locator('nav a.day').filter({hasText:day}).click()
    const routes=await page.locator('nav section a:not(.day)').evaluateAll((links,day)=>links.map(a=>a.getAttribute('href')).filter(h=>h?.includes('/'+day+'.')),day)
    assert.equal(routes.length,5)
    for(const route of routes){
      await page.goto(origin+'/'+route)
      const assessment=page.locator('.assessment')
      await page.locator('article textarea').first().fill('Synthetic reasoning for assessment')
      if(route.endsWith('D06.1')){
        await click('Move C up')
        await page.getByText('Saved locally').waitFor()
        await page.reload()
        assert.equal(await page.getByLabel('Your answer').inputValue(),'Workflow · A → C → B → D\nSynthetic reasoning for assessment')
      }
      assert.ok(await assessment.getByText('Show hint 1').isDisabled())
      await assessment.getByText('Submit attempt',{exact:true}).click()
      assert.ok(await assessment.getByText('Show hint 1').isEnabled())
      assert.equal(await assessment.getByText('Compare solution').count(),0)
      for(const select of await assessment.locator('select').all()) await select.selectOption('1')
      await assessment.getByText('A retry is scheduled.',{exact:false}).waitFor()
    }
  }
  await page.getByText('Saved locally').waitFor()
  await page.reload()
  await page.locator('.assessment').getByText('A retry is scheduled.',{exact:false}).waitFor()
  console.log('All ten first-day assessments support partial credit, retry and reload')
  for(const day of ['D12','D13','D19','D23','D26']){
    await page.locator('nav a.day').filter({hasText:day}).click()
    const practical=['D12','D19','D23'].includes(day)
    await click(practical?'Start practical simulation':'Start theory simulation')
    const mock=page.locator('.mock-session')
    await mock.getByLabel('Answer for '+day+'.1').fill('synthetic answer')
    const withCsv=process.env.CAIO_LABS&&day==='D12'
    const program=withCsv?'import shutil\nshutil.copyfile("sample_submission.csv","submission.csv")\nprint(37+5)':'print(37+5)'
    if(practical){
      await mock.getByLabel('main.py',{exact:true}).fill(program)
      if(process.env.CAIO_LABS&&day==='D12'){
        await click('Run all')
        await mock.locator('.runner > pre').filter({hasText:'42'}).waitFor({timeout:45000})
      }
    }
    await page.getByText('Saved locally').waitFor()
    await page.reload()
    assert.equal(await mock.getByLabel('Answer for '+day+'.1').inputValue(),'synthetic answer')
    if(practical) assert.equal(await mock.getByLabel('main.py',{exact:true}).inputValue(),program)
    assert.equal(await page.locator('nav,.backup,.assessment').count(),0)
    assert.equal(await mock.getByText('Score frozen submission').count(),0)
    assert.equal(await mock.getByText('Optional local feedback').count(),0)
    await click('Submit simulation')
    await mock.getByText(/Self-assessment · 0 of/).waitFor()
    if(withCsv){
      await click('Score frozen submission')
      await mock.getByText(/Final holdout macro F1/).waitFor({timeout:90000})
    }
    await mock.getByText('Reference and marking criteria').first().click()
    for(const select of await mock.locator('details[open] select').all()) await select.selectOption('1')
    await click('Return to lessons')
    await page.locator('.queue button').filter({hasText:day+'.1'}).waitFor()
  }
  await page.locator('.backup').getByText('Verified',{exact:true}).waitFor({timeout:60000})
  const {records}=await backups(dir)({action:'current'})
  if(process.env.CAIO_LABS) assert.ok(JSON.parse(records['v1/mock/D12']).holdout>0)
  const graded=Object.entries(records).filter(([k])=>k.startsWith('v1/study/')).map(([,v])=>JSON.parse(v)).filter(e=>e.kind==='review')
  assert.ok(graded.length>=15)
  for(const e of graded) assert.equal(e.rubric.reduce((total,c)=>total+c.max,0),e.grade.max)
  assert.equal(records['v1/session/D06'],'60')
  assert.equal(Object.keys(records).filter(k=>k.startsWith('v1/mock/')).length,5)
  assert.deepEqual(errors,[])
  console.log('Calendar, five timed simulations, saved projects, self-grading and folder backup passed')
} finally {
  await browser?.close()
  await new Promise(resolve=>server.close(resolve))
  await rm(dir,{recursive:true,force:true})
}
