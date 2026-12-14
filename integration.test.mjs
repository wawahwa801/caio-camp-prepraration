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
  await click('Choose day')
  const today=await page.evaluate(()=>new Date().toLocaleDateString('sv-SE'))
  await page.getByLabel('First study date').fill(today)
  await page.locator('.planner select').selectOption('D06')
  await page.getByLabel(/Official session/).fill('60')
  await page.getByText(/210 of 270/).waitFor()
  await click('Jump to today')
  await page.waitForURL('**/D01.1')
  for(const day of ['D12','D13','D19','D23','D26']){
    await page.locator('nav a.day').filter({hasText:day}).click()
    const practical=['D12','D19','D23'].includes(day)
    await click(practical?'Start practical simulation':'Start theory simulation')
    const mock=page.locator('.mock-session')
    await mock.getByLabel('Answer for '+day+'.1').fill('synthetic answer')
    if(practical){
      await mock.getByLabel('main.py',{exact:true}).fill('print(37+5)')
      if(process.env.CAIO_LABS&&day==='D12'){
        await click('Run all')
        await mock.locator('.runner > pre').filter({hasText:'42'}).waitFor({timeout:45000})
      }
    }
    await page.getByText('Saved locally').waitFor()
    await page.reload()
    assert.equal(await mock.getByLabel('Answer for '+day+'.1').inputValue(),'synthetic answer')
    if(practical) assert.equal(await mock.getByLabel('main.py',{exact:true}).inputValue(),'print(37+5)')
    assert.equal(await page.locator('nav,.backup,.assessment').count(),0)
    await click('Submit simulation')
    await mock.getByText('Reference and marking criteria').first().click()
    for(const select of await mock.locator('details[open] select').all()) await select.selectOption('1')
    await click('Return to lessons')
    await page.locator('.queue button').filter({hasText:day+'.1'}).waitFor()
  }
  await page.locator('.backup').getByText('Verified',{exact:true}).waitFor()
  const {records}=await backups(dir)({action:'current'})
  assert.equal(records['v1/session/D06'],'60')
  assert.equal(Object.keys(records).filter(k=>k.startsWith('v1/mock/')).length,5)
  assert.deepEqual(errors,[])
  console.log('Calendar, five timed simulations, saved projects, self-grading and folder backup passed')
} finally {
  await browser?.close()
  await new Promise(resolve=>server.close(resolve))
  await rm(dir,{recursive:true,force:true})
}
