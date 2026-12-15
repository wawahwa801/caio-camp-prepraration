import assert from 'node:assert/strict'
import {chromium} from 'playwright-core'
import {mkdir,mkdtemp,rm} from 'node:fs/promises'
import {existsSync} from 'node:fs'
import {setTimeout as delay} from 'node:timers/promises'
import {once} from 'node:events'
import {origin,serve} from './server.mjs'

const dir=await mkdtemp('/private/tmp/caio-mock-expiry-')
let browser,server
try {
  browser=await chromium.launch({channel:'chrome',headless:true})
  for(const day of ['D12','D13','D19','D23','D26']){
    await mkdir(dir+'/'+day)
    server=serve(dir+'/'+day)
    await once(server,'listening')
    const context=await browser.newContext()
    const page=await context.newPage()
    await page.clock.install()
    page.on('dialog',d=>d.accept())
    await page.goto(origin)
    await page.locator('nav a.day').filter({hasText:day}).click()
    const practical=['D12','D19','D23'].includes(day)
    await page.getByRole('button',{name:practical?'Start practical simulation':'Start theory simulation'}).click()
    const mock=page.locator('.mock-session')
    await mock.getByLabel('Answer for '+day+'.1').fill('Frozen answer')
    if(practical) await mock.getByLabel('main.py',{exact:true}).fill('print(42)')
    await page.getByText('Saved locally').waitFor()
    await page.reload()
    assert.equal(await mock.getByLabel('Answer for '+day+'.1').inputValue(),'Frozen answer')
    await page.evaluate(()=>{location.hash='#/day/05/foundations/D05.1'})
    assert.equal(await page.locator('nav,.assessment,.backup').count(),0)
    let running
    if(day==='D12'&&process.env.CAIO_LABS){
      const started=page.waitForRequest(r=>r.url().endsWith('/api/python')&&r.postDataJSON().action==='run')
      const marker=async()=>dir+'/'+day+'/simulation/'+(await started).postDataJSON().deadline+'/projects/D12/quick/started'
      running=page.waitForResponse(r=>r.url().endsWith('/api/python')&&r.request().postDataJSON().action==='run',{timeout:90000})
      await mock.getByLabel('main.py',{exact:true}).fill('print(42)\nimport time\nopen("started","w").close()\ntime.sleep(90)')
      await mock.getByRole('button',{name:'Run all',exact:true}).click()
      for(let i=0;i<600&&!existsSync(await marker());i++) await delay(100)
      assert.ok(existsSync(await marker()),'Practical did not start')
    }
    await page.clock.fastForward(301*60*1000)
    await mock.getByText('Simulation submitted.',{exact:false}).waitFor()
    if(running){
      assert.equal((await (await running).json()).message,'Kernel stopped')
      console.log('Running practical stopped at expiry')
    }
    assert.equal(await mock.locator('textarea').count(),0)
    await mock.getByText('Frozen answer').waitFor()
    if(practical){
      await mock.getByText('Submitted project').click()
      await mock.getByText('print(42)',{exact:false}).waitFor()
    }
    await page.getByText('Saved locally').waitFor()
    await page.reload()
    await page.locator('nav a.day').filter({hasText:day}).click()
    await page.getByRole('button',{name:practical?'Review practical simulation':'Review theory simulation'}).click()
    assert.equal(await mock.locator('textarea').count(),0)
    await mock.getByText('Frozen answer').waitFor()
    await context.close()
    await new Promise(resolve=>server.close(resolve))
    server=undefined
    console.log(day+' expiry and recovery passed')
  }
  console.log('All five simulation deadlines, deep links and frozen drafts passed')
} finally {
  await browser?.close()
  if(server) await new Promise(resolve=>server.close(resolve))
  await rm(dir,{recursive:true,force:true})
}
