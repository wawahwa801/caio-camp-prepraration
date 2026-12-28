import {current} from './lesson-locators.mjs'
import assert from 'node:assert/strict'
import {chromium} from 'playwright-core'
import {mkdtemp,rm,writeFile} from 'node:fs/promises'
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
  const verified=async()=>{
    const panel=page.locator('.backup')
    try{await panel.getByText('Verified',{exact:true}).waitFor({timeout:30000})}
    catch(error){throw Error(await panel.innerText(),{cause:error})}
  }
  const click=name=>current(page).getByRole('button',{name,exact:true}).click()
  await page.goto(origin)
  await current(page).getByRole('button',{name:'Choose day'}).waitFor()
  const second=await page.context().newPage()
  await second.goto(origin)
  await second.getByText('Study guide already open').waitFor()
  await second.close()
  await page.bringToFront()
  await click('Home')
  const overview=page.getByRole('dialog',{name:'Study overview'})
  const bank='https://iaiocanada.com/platform/questionbank/'
  const official=overview.locator('.official-mock')
  assert.equal(await official.getByRole('link').getAttribute('href'),bank)
  const show=official.getByRole('button',{name:'Show camp password'})
  await show.click()
  await official.getByText(/No camp password/).waitFor()
  await writeFile(dir+'/camp-password.txt','fixture-only',{mode:0o600})
  const endpoint=origin+'/api/camp-password'
  assert.equal((await context.request.get(endpoint)).status(),404)
  assert.equal((await context.request.post(endpoint,{headers:{Origin:origin}})).status(),403)
  await show.click()
  await official.getByText('fixture-only').waitFor()
  await official.getByRole('button',{name:'Hide camp password'}).click()
  assert.equal(await official.locator('code').count(),0)
  assert.equal(await overview.getByRole('button',{name:/min · Open practice/}).count(),5)
  await overview.getByRole('button',{name:/D13 ·/}).click()
  await page.waitForURL('**/D13.1')
  assert.equal(await page.locator('.mock-session').count(),0)
  await click('Hide timeline')
  assert.ok(await page.locator('nav').isHidden())
  await click('Show timeline')
  await click('Math scratchpad')
  await page.getByLabel('Working for D13.1').fill('$x^2$')
  await page.locator('.scratch math msup').waitFor()
  await click('Math scratchpad')
  await click('Choose day')
  console.log('Chrome',browser.version(),'viewport',page.viewportSize())
  await page.keyboard.press('Escape')
  assert.ok(await current(page).getByRole('button',{name:'Choose day'}).evaluate(b=>b===document.activeElement))
  await page.keyboard.press('Enter')
  for(const [day,n] of [['D18',90],['D18',75],['D25',120],['D27',90]]){
    await page.getByLabel('Study day').selectOption(day)
    await page.getByLabel('Study budget').selectOption(String(n))
    await page.locator('.planner').getByText(n+' of '+n,{exact:false}).waitFor()
  }
  await page.getByLabel('First study date').fill('2099-01-01')
  assert.ok(await current(page).getByRole('button',{name:'Jump to today'}).isDisabled())
  await page.getByLabel('First study date').fill('2001-01-01')
  await page.getByText('All lessons remain available.',{exact:false}).waitFor()
  const today=await page.evaluate(()=>new Date().toLocaleDateString('sv-SE'))
  await page.getByLabel('First study date').fill(today)
  await page.getByLabel('Study day').selectOption('D06')
  await page.getByLabel(/Official session/).fill('60')
  await page.getByText(/210 of 270/).waitFor()
  await click('Jump to today')
  await page.waitForURL('**/D01.1')
  await page.getByLabel('Weight gradient').fill('-4')
  await page.getByLabel('Bias gradient').fill('-10/3')
  await click('Submit attempt')
  await click('Solution')
  await current(page).getByText('Check submitted numbers').click()
  await page.getByText('Automatic check · 2 of 2 correct').waitFor()
  assert.equal(await page.locator('.queue button').count(),0)
  await click('Learn')
  for(const day of ['D05','D06']){
    await page.locator('nav a.day').filter({hasText:day}).click()
    const routes=await page.locator('aside a.problem-link').evaluateAll((links,day)=>links.map(a=>a.getAttribute('href')).filter(h=>h?.includes('/'+day+'.')),day)
    assert.equal(routes.length,11)
    for(const route of routes){
      await page.goto(origin+'/'+route)
      const assessment=current(page).locator('.assessment')
      await current(page).getByLabel('Your answer',{exact:true}).fill('Synthetic reasoning for assessment')
      if(route.endsWith('D06.1')){
        await click('Move C up')
        await page.getByText('Saved locally').waitFor()
        await verified()
        await page.reload()
        assert.equal(await current(page).getByLabel('Your answer').inputValue(),'Workflow · A → C → B → D\nSynthetic reasoning for assessment')
      }
      assert.ok(await assessment.getByText('Show hint 1').isDisabled())
      await assessment.getByText('Submit attempt',{exact:true}).click()
      assert.ok(await assessment.getByText('Show hint 1').isDisabled())
      assert.equal(await assessment.getByText('Compare solution').count(),0)
      await click('Solution')
      await click('Surrender and reveal reference')
      for(const select of await assessment.locator('select').all()) await select.selectOption('1')
      await click('Send to error log')
      await assessment.getByText('A retry is scheduled.',{exact:false}).waitFor()
    }
  }
  await page.getByText('Saved locally').waitFor()
  await verified()
  await page.reload()
  await current(page).locator('.assessment').getByText('A retry is scheduled.',{exact:false}).waitFor()
  console.log('All twenty-two D05 and D06 assessments support partial credit, retry and reload')
  for(const day of ['D12','D13','D19','D23','D26']){
    await page.locator('nav a.day').filter({hasText:day}).click()
    const practical=['D12','D19','D23'].includes(day)
    await page.waitForURL('**/'+day+'.1')
    const panel=page.locator('main .official-mock')
    assert.equal(await panel.getByRole('link').getAttribute('href'),bank)
    assert.equal(await panel.getByRole('link').getAttribute('target'),'_blank')
    assert.match(await panel.innerText(),practical?/Part 2 · Practical/:/Part 1 · Theory/)
    await click(practical?'Start practical simulation':'Start theory simulation')
    const mock=page.locator('.mock-session')
    // The first simulation lazily loads its bundle after confirmation.
    try {
      await mock.getByLabel('Answer for '+day+'.1').waitFor({timeout:30000})
    } catch(error) {
      throw Error(day+' simulation failed to open. '+errors.join(' | ')+' '+(await page.locator('body').innerText()).slice(0,300),{cause:error})
    }
    await mock.getByLabel('Answer for '+day+'.1').fill('synthetic reasoning for assessment')
    assert.equal(await page.locator('.official-mock').count(),0)
    await page.keyboard.press('Control+k')
    assert.equal(await page.locator('dialog[open],nav,.assessment').count(),0)
    assert.equal(await mock.getByLabel(/^Answer for D/).count(),day==='D26'?6:5)
    assert.equal(await mock.getByLabel(/^Answer for D\d+\.P/).count(),0)
    assert.equal(await mock.getByRole('timer').getAttribute('aria-live'),'off')
    const withCsv=process.env.CAIO_LABS&&day==='D12'
    const program=withCsv?'import shutil\nshutil.copyfile("sample_submission.csv","submission.csv")\nprint(37+5)':'print(37+5)'
    if(practical){
      await mock.getByLabel('main.py',{exact:true}).fill(program)
      if(process.env.CAIO_LABS&&day==='D12'){
        const preview=mock.locator('a[download="main.py"] + button')
        assert.equal(await preview.innerText(),'View submission.csv')
        await preview.click()
        await mock.getByText(/No saved submission for this mode/).waitFor()
        await click('Run all')
        await mock.locator('.runner > pre').filter({hasText:'42'}).waitFor({timeout:45000})
      }
    }
    if(withCsv){
      await mock.locator('.submission-view tbody tr').first().waitFor()
      await click('Hide submission.csv')
      assert.equal(await mock.locator('.submission-view').isVisible(),false)
    }
    await page.getByText('Saved locally').waitFor()
    await current(page).getByText('Folder · Verified',{exact:true}).waitFor({timeout:30000})
    await page.reload()
    assert.equal(await mock.getByLabel('Answer for '+day+'.1').inputValue(),'synthetic reasoning for assessment')
    if(practical) assert.equal(await mock.getByLabel('main.py',{exact:true}).inputValue(),program)
    assert.equal(await page.locator('nav,.backup,.assessment').count(),0)
    assert.equal(await mock.getByText('Score frozen submission').count(),0)
    assert.equal(await mock.getByText('Optional local feedback').count(),0)
    await click('Submit simulation')
    await mock.getByText(/Self-assessment · 0 of/).waitFor()
    if(withCsv){
      await mock.getByText('View submission.csv',{exact:true}).click()
      await mock.getByText(/This file matches the sample exactly/).waitFor()
      assert.equal(await mock.locator('.csv-table tbody tr').count(),25)
      await click('Score frozen submission')
      await mock.getByText(/Final holdout macro F1/).waitFor({timeout:90000})
    }
    await mock.getByText('Reference and marking criteria').first().click()
    if(day==='D13')await mock.getByLabel('I used help on D13.1').check()
    for(const select of await mock.locator('details[open] select').all()) await select.selectOption('1')
    await click('Send to error log')
    await click('Return to lessons')
    await page.locator('.queue button').filter({hasText:day+'.1'}).waitFor()
    await verified()
    await click('Retake simulation')
    const draft=page.getByLabel('Answer for '+day+'.1')
    assert.equal(await draft.inputValue(),'')
    if(practical) assert.notEqual(await mock.getByLabel('main.py',{exact:true}).inputValue(),program)
    await draft.fill('second answer')
    await click('Submit simulation')
    await click('Return to lessons')
    await page.getByText('Saved locally').waitFor()
    await verified()
    await page.reload()
    await page.getByText('Compare attempts (2)').click()
    await current(page).getByRole('button',{name:/Attempt 1 ·/}).click()
    await page.getByText('synthetic reasoning for assessment',{exact:true}).waitFor()
    await mock.getByText('Reference and marking criteria').first().click()
    for(const select of await mock.locator('details[open] select').all()) await select.selectOption('2')
    if(day==='D12'||day==='D19'){
      assert.ok(await mock.getByRole('button',{name:'Confirm done'}).isDisabled())
      await mock.locator('details[open] select').first().selectOption('1')
      await click('Send to error log')
    }else await click('Confirm done')
    await click('Return to lessons')
    await click(practical?'Review practical simulation':'Review theory simulation')
    await page.getByText('second answer',{exact:true}).waitFor()
    await mock.getByText(/Self-assessment · 0 of/).waitFor()
    await click('Return to lessons')
    await verified()
    console.log(day+' retake and archived regrade passed')
  }
  await verified()
  const {records}=await backups(dir)({action:'current'})
  if(process.env.CAIO_LABS) assert.ok(JSON.parse(records[Object.keys(records).find(k=>k.startsWith('v1/mock/D12/'))]).holdout>0)
  const graded=Object.entries(records).filter(([k])=>k.startsWith('v1/study/')).map(([,v])=>JSON.parse(v)).filter(e=>e.kind==='review')
  assert.ok(graded.length>=15)
  assert.ok(graded.some(e=>e.problemId==='D13.1'&&e.attempt.assisted&&e.attempt.response.mode==='Simulation'))
  for(const e of graded) assert.equal(e.rubric.reduce((total,c)=>total+c.max,0),e.grade.max)
  assert.equal(records['v1/D13.1/Scratch'],'$x^2$')
  assert.equal(records['v1/session/D06'],'60')
  assert.equal(records['v1/budget/D18'],'75')
  assert.equal(records['v1/budget/D25'],'120')
  assert.equal(records['v1/budget/D27'],'90')
  assert.equal(Object.keys(records).filter(k=>k.startsWith('v1/mock/')).length,10)
  // Abort the transaction specifically when the archive row is written.
  await page.evaluate(()=>{
    const put=IDBObjectStore.prototype.put
    IDBObjectStore.prototype.put=function(value,key){
      if(String(key).startsWith('v1/mock/D26/')){
        throw Error('Synthetic archive failure')
      }
      return put.call(this,value,key)
    }
  })
  const failed=page.waitForEvent('dialog',d=>d.type()==='alert')
  await click('Retake simulation')
  assert.match((await failed).message(),/previous submission is unchanged/)
  await page.reload()
  await page.getByText('Compare attempts (2)').waitFor()
  await click('Review theory simulation')
  await page.getByText('second answer',{exact:true}).waitFor()
  assert.deepEqual(errors,[])
  console.log('Calendar, five timed simulations, saved projects, self-grading and folder backup passed')
} finally {
  await browser?.close()
  await new Promise(resolve=>server.close(resolve))
  await rm(dir,{recursive:true,force:true})
}
