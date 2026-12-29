import assert from 'node:assert/strict'
import {once} from 'node:events'
import {mkdtemp,rm} from 'node:fs/promises'
import {chromium} from 'playwright-core'
import {origin,serve} from './server.mjs'
import {current} from './lesson-locators.mjs'
import {backups} from './backups.mjs'

const dir=await mkdtemp('/private/tmp/caio-retest-')
const server=serve(dir)
let browser
try{
  await once(server,'listening')
  browser=await chromium.launch({channel:'chrome',headless:true})
  const page=await browser.newPage()
  page.setDefaultTimeout(12000)
  page.on('dialog',d=>d.accept())
  const button=name=>current(page).getByRole('button',{name,exact:true})
  const click=name=>button(name).click()
  const code=current(page).getByLabel('main.py',{exact:true})
  const saved=()=>page.getByText('Saved locally',{exact:true}).first().waitFor()
  await page.goto(origin+'/#/day/05/foundations/D05.1')
  await page.locator('[data-step="D05.2"]').getByLabel('main.py',{exact:true}).click()
  await page.waitForURL('**/D05.2')
  const starter=await code.inputValue()
  assert.ok(starter.trim())
  assert.ok(await button('Submit attempt').isDisabled())
  async function runCode(source,expected){
    await code.fill(source)
    const response=page.waitForResponse(r=>r.url().endsWith('/api/python'))
    await click('Run all')
    const result=await (await response).json()
    assert.equal(result.status,'ok',result.message)
    assert.equal(result.output.trim(),expected)
  }
  if(process.env.CAIO_LABS)await runCode('from pathlib import Path\nPath("probe.txt").write_text("first")\nprint("first")','first')
  else await code.fill('print("first")')
  await current(page).getByText('Verified outside the IDE?').click()
  await current(page).getByLabel(/External verification/).fill('Isolated run produced the expected first marker')
  const verifiedSource=await code.inputValue()
  await code.fill('print("different")')
  const outdated=current(page).getByText(/External verification does not match/)
  await outdated.waitFor()
  await code.fill(verifiedSource)
  await outdated.waitFor({state:'hidden'})
  await click('Submit attempt')
  await click('Review in Solution')
  assert.equal(await button('Compare solution').count(),0)
  assert.equal(await current(page).locator('.assessment select').first().getAttribute('aria-label'),'Criterion 1')
  await click('Surrender and reveal reference')
  for(const c of await current(page).locator('.assessment select').all())await c.selectOption('2')
  await click('Confirm done')
  await click('Start independent retest')
  assert.equal(await code.inputValue(),starter)
  assert.ok(await button('Submit attempt').isDisabled())
  assert.equal(await current(page).locator('.reference').count(),0)
  if(process.env.CAIO_LABS)await runCode('from pathlib import Path\nprint(Path("probe.txt").exists())','False')
  await code.fill('print("second")')
  await saved()
  await page.locator('.backup').getByText('Verified',{exact:true}).waitFor({timeout:30000})
  await page.reload()
  await current(page).getByText(/Independent retest ·/).waitFor()
  assert.equal(await code.inputValue(),'print("second")')
  await click('Submit attempt')
  await current(page).getByText(/Submitted .* · Unaided$/).waitFor()
  await saved()
  const folder=backups(dir)
  await page.waitForFunction(()=>document.body.innerText.includes('Last verified'))
  const key='v1/D05.2/Assessment'
  let latest
  for(let i=0;i<50;i++){
    latest=await folder({action:'current'})
    if(JSON.parse(latest.records[key]??'{}').attempts?.length===2)break
    await page.waitForTimeout(200)
  }
  const record=JSON.parse(latest.records[key])
  assert.equal(record.round,1)
  assert.deepEqual(record.attempts.map(a=>a.assisted),[true,false])
  assert.match(record.attempts[0].code,/first/)
  assert.match(record.attempts[1].code,/second/)
  await assert.rejects(folder({action:'save',expected:latest.revision,records:{...latest.records,
    [key]:JSON.stringify({...record,retest:{...record.retest,runs:'{}'}})}}))
  console.log('Starter gate, hidden rubric, isolated retest, restart and backup validation passed')
}finally{
  await browser?.close()
  await new Promise(resolve=>server.close(resolve))
  await rm(dir,{recursive:true,force:true})
}
