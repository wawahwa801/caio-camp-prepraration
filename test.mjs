import {current} from './lesson-locators.mjs'
import {checkCourse} from './course-browser.test.mjs'
import {checkStudy} from './study.test.mjs'
import {chromium} from 'playwright-core'
import {mkdtemp,rm,realpath} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import assert from 'node:assert/strict'
import {once} from 'node:events'
import {origin,serve} from './server.mjs'

const profile=await mkdtemp(join(tmpdir(),'caio-'))
const projects=await realpath(await mkdtemp(join(tmpdir(),'caio-labs-')))
let server,browser
const errors=[]
async function start(){
  server=serve(projects)
  await once(server,'listening')
  browser=await chromium.launchPersistentContext(profile,{channel:'chrome',headless:true})
  const page=browser.pages()[0]
  page.setDefaultTimeout(5000)
  page.on('pageerror',e=>errors.push(e.message))
  await page.route('**/*',route=>new URL(route.request().url()).origin===origin?route.continue():route.abort())
  await page.goto(origin)
  await current(page).locator('article').waitFor({timeout:20000})
  return page
}
async function stop(){
  await browser?.close()
  if(server?.listening) await new Promise(resolve=>server.close(resolve))
}
try {
  let page=await start()
  await page.waitForURL('**/D01.1')
  await page.locator('nav a.day').filter({hasText:'D05'}).click()
  await page.waitForURL('**/D05.1')
  assert.equal((await fetch(origin,{headers:{Origin:'https://example.org'}})).status,403)
  await current(page).locator('article').getByText('D05.1',{exact:true}).waitFor()
  const routes=await page.locator('aside a.problem-link').evaluateAll(links=>links.map(a=>a.href))
  await page.getByText('D06 Tabular ML').click()
  await current(page).locator("article").getByText("D06.1",{exact:true}).waitFor()
  routes.push(...await page.locator('aside a.problem-link').evaluateAll(links=>links.map(a=>a.href)))
  assert.equal(routes.length,22)
  const scheduledRoutes=routes.filter(url=>!url.includes('/practice/'))
  assert.equal(scheduledRoutes.length,10)
  const editorRoute=routes.find(url=>url.endsWith('/D05.2'))
  for(const route of routes){
    await page.goto(route)
    await current(page).locator('article').getByText(route.split('/').pop(),{exact:true}).waitFor()
    const help=current(page).locator('[data-guide] .box-help > summary')
    if(await help.count())await help.click()
    await current(page).locator('[data-block=example]').waitFor({state:'visible'})
    await current(page).getByText('Exit check',{exact:true}).click()
    await current(page).getByRole('button',{name:'Editor',exact:true}).click()
    const source=await current(page).getByLabel('main.py',{exact:true}).inputValue()
    if(/D05\.[2345]|D06\.[234]/.test(route)) assert.match(source,/TODO/)
    else assert.equal(source,'')
    await current(page).getByRole('button',{name:'Learn',exact:true}).click()
  }
  await page.goto(editorRoute)
  await current(page).locator('article').getByText('D05.2',{exact:true}).waitFor()
  await current(page).getByRole('button',{name:'Editor',exact:true}).click()
  await current(page).getByLabel('main.py',{exact:true}).fill('')
  await page.getByText('Saved locally').waitFor()
  await page.getByText('D06 Tabular ML').click()
  await page.getByText('Lesson outline',{exact:true}).click()
  await page.locator('aside a.problem-link[href$="D06.3"]').click()
  const tabs=['Learn','Editor','Review','Notes']
  const draft=tab=>current(page).getByLabel({Learn:'Your answer',Editor:'main.py',Notes:'Lesson notes',Review:'Error log'}[tab],{exact:true})
  for(const tab of tabs){
    await current(page).getByRole('button',{name:tab,exact:true}).click()
    await draft(tab).fill('demo '+tab)
    await page.getByText('Saved locally').waitFor()
  }
  assert.equal((await fetch(origin+'/api/python',{method:'POST',headers:{Origin:origin}})).status,403)
  if(process.env.CAIO_LABS){
    await current(page).getByRole('button',{name:'Learn',exact:true}).click()
    await current(page).getByRole('button',{name:'Editor',exact:true}).click()
    await current(page).getByLabel('main.py',{exact:true}).fill('print(6*7)\nreport("demo", 1, 0)')
    await current(page).getByText('Run all',{exact:true}).click()
    await current(page).locator('.runner > pre').filter({hasText:'42'}).waitFor()
    await current(page).getByLabel('main.py',{exact:true}).fill('demo Editor')
    await page.getByText('Saved locally').waitFor()
  }
  await stop()
  page=await start()
  await page.waitForURL('**/D06.3')
  for(const tab of tabs){
    await current(page).getByRole('button',{name:tab,exact:true}).click()
    assert.equal(await draft(tab).inputValue(),'demo '+tab)
    if(process.env.CAIO_LABS&&tab==='Editor'){
      assert.equal((await current(page).locator('.runner > pre').textContent()).trim(),'42')
      await current(page).getByText('Run history (1)').click()
      await current(page).getByText(/demo 1/).first().waitFor()
    }
  }
  await page.goto(origin+'/#/day/05/foundations/D05.1')
  await page.getByRole('heading',{name:'Tensor shapes'}).waitFor()
  assert.equal(await current(page).getByLabel('Your answer',{exact:true}).inputValue(),'')
  await page.goto(editorRoute)
  await current(page).locator('article').getByText('D05.2',{exact:true}).waitFor()
  await current(page).getByRole('button',{name:'Editor',exact:true}).click()
  assert.equal(await current(page).getByLabel('main.py',{exact:true}).inputValue(),'')
  await page.keyboard.press('Control+k')
  await page.getByLabel('Subject').selectOption({label:'Tabular ML'})
  await page.getByLabel('Search problems').fill('D06.3')
  await page.locator('.result').click()
  await page.waitForURL('**/D06.3')
  assert.equal(await current(page).getByLabel('Your answer').inputValue(),'demo Learn')
  await current(page).getByText('Verified outside the IDE?').click()
  await current(page).getByLabel(/External verification/).fill('Local fold comparison matched five expected scores')
  await page.getByText('Saved locally',{exact:true}).first().waitFor()
  // Exercise the real observer and timer callback without simulating every animation frame.
  await page.addInitScript(()=>{
    const timers=new Map()
    const interval=window.setInterval
    const clear=window.clearInterval
    let now=0
    performance.now=()=>now
    window.setInterval=(fn,ms,...args)=>{
      const id=interval(fn,ms,...args)
      if(ms===1000) timers.set(id,fn)
      return id
    }
    window.clearInterval=id=>{timers.delete(id);clear(id)}
    window.advanceStudy=(ticks,delta=1000)=>{
      for(let i=0;i<ticks;i++){
        now+=delta
        for(const fn of timers.values()) fn()
      }
    }
  })
  await page.reload()
  await current(page).getByText('Submit attempt',{exact:true}).click()
  assert.equal(await current(page).getByText('Compare solution').count(),0)
  assert.ok(await current(page).getByText('Show hint 1').isDisabled())
  await current(page).getByRole('button',{name:'Solution',exact:true}).click()
  const criteria=current(page).locator('.assessment select')
  assert.ok(await criteria.count()>0)
  for(const criterion of await criteria.all()) await criterion.selectOption('1')
  assert.equal(await page.locator('.queue button').count(),0)
  for(const criterion of await criteria.all()) await criterion.selectOption('2')
  assert.equal(await current(page).getByText('Compare solution').count(),0)
  assert.ok(await page.getByText('Confirm done',{exact:true}).isDisabled())
  page.once('dialog',d=>d.dismiss())
  await page.getByText('Surrender and reveal reference').click()
  assert.equal(await page.locator('.reference').count(),0)
  await current(page).getByRole('button',{name:'Learn',exact:true}).click()
  await current(page).locator('[data-question]').scrollIntoViewIfNeeded()
  await page.waitForTimeout(150)
  await page.evaluate(()=>window.advanceStudy(1,3600000))
  assert.ok(await current(page).getByText('Show hint 1').isDisabled())
  await page.evaluate(()=>window.advanceStudy(179))
  assert.ok(await current(page).getByText('Show hint 1').isDisabled())
  await page.evaluate(()=>window.advanceStudy(1))
  assert.ok(await current(page).getByText('Show hint 1').isEnabled())
  await page.evaluate(()=>window.advanceStudy(720))
  await current(page).getByRole('button',{name:'Solution',exact:true}).click()
  await current(page).getByText('Compare solution').click()
  for(const criterion of await criteria.all()) await criterion.selectOption('1')
  await current(page).getByText('Send to error log').click()
  await page.locator('.queue button').waitFor()
  await criteria.first().selectOption('2')
  assert.equal(await page.locator('.queue button').count(),1)
  for(const criterion of await criteria.all()) await criterion.selectOption('2')
  assert.equal(await page.locator('.queue button').count(),1)
  await page.getByText('Confirm done',{exact:true}).click()
  await page.locator('.queue button').waitFor({state:'detached'})
  await page.getByText('Saved locally').waitFor()
  await page.reload()
  await current(page).getByRole('button',{name:'Review',exact:true}).click()
  await page.getByText(/Original submission/).click()
  await page.getByText('answer — demo Learn').waitFor()
  await page.getByText('source — demo Editor').waitFor()
  await page.evaluate(()=>history.replaceState(null,'','/'))
  await page.reload()
  await page.waitForURL('**/D06.4')
  await page.locator('.progress').getByText('1 of 6 independent',{exact:true}).waitFor()
  await page.locator('.day-caption').filter({hasText:'1 of 6 independent'}).waitFor()
  console.log('Search, assessment revisions and persisted review link passed')
  await checkStudy(page,start,stop,scheduledRoutes)
  page=browser.pages()[0]
  await checkCourse(page)
  await page.clock.install()
  await page.goto(origin+'/#/day/01/foundations/D01.1')
  await page.reload()
  const hint=current(page).getByText('Show hint 1',{exact:true})
  await hint.scrollIntoViewIfNeeded()
  assert.ok(await hint.isDisabled())
  await page.clock.runFor(181000)
  await hint.click()
  await page.getByText('Saved locally').waitFor()
  await page.reload()
  await current(page).getByText(/^Hint 1:/).waitFor()
  page.once('dialog',dialog=>dialog.accept())
  await current(page).getByText('Give up and see solution').click()
  await current(page).getByText('Compare solution').click()
  await current(page).getByText('Send to error log').click()
  await page.locator('.queue button').waitFor()
  console.log('Timed hint, persistence, confirmed surrender and retry passed')
  await page.goto(origin+'/#/day/06/experiment/D06.3')
  assert.equal(await current(page).locator('.worked-solution').count(),0)
  await current(page).getByRole('button',{name:'Solution',exact:true}).click()
  await current(page).getByText('Reference solution',{exact:true}).waitFor()
  const solution=current(page).locator('.worked-solution')
  assert.ok(await solution.locator('ol > li').count()>=2)
  assert.match(await solution.locator('pre code').innerText(),/for clf in models:\n    result = cross_validate/)
  const wrap=solution.getByRole('checkbox',{name:'Wrap long lines of code'})
  assert.equal(await solution.locator('pre').evaluate(el=>getComputedStyle(el).whiteSpace),'pre-wrap')
  await wrap.uncheck()
  assert.equal(await solution.locator('pre').evaluate(el=>getComputedStyle(el).whiteSpace),'pre')
  assert.equal(await solution.locator('.syntax-error').count(),0)
  assert.equal(await solution.locator('.solution-caution').count(),1)
  await page.getByText('Saved locally').waitFor()
  await page.reload()
  await current(page).getByText('Submit attempt',{exact:true}).click()
  await current(page).getByText(/Submitted .* · Assisted/).waitFor()
  console.log('Viewing a solution marks later attempts assisted across reloads')
  await page.locator('nav a.day').filter({hasText:'D26'}).click()
  page.once('dialog',dialog=>dialog.accept())
  await current(page).getByRole('button',{name:'Start theory simulation'}).click()
  await page.getByText('Time remaining:',{exact:false}).waitFor()
  const mockAnswer=page.locator('.mock-session textarea').first()
  await mockAnswer.fill('A saved mock response')
  await page.getByText('Saved locally').waitFor()
  await page.reload()
  assert.equal(await page.locator('.mock-session textarea').first().inputValue(),'A saved mock response')
  await page.evaluate(()=>{location.hash='#/day/05/foundations/D05.1'})
  assert.equal(await current(page).getByRole('button',{name:'Problems'}).count(),0)
  assert.equal(await current(page).getByText('Compare solution').count(),0)
  await page.clock.fastForward(301*60*1000)
  await current(page).getByText('Simulation submitted.',{exact:false}).waitFor()
  assert.equal(await page.locator('.mock-session textarea').count(),0)
  await current(page).getByText('A saved mock response').waitFor()
  await page.getByText('Saved locally').waitFor()
  await page.reload()
  await page.locator('nav a.day').filter({hasText:'D26'}).click()
  await current(page).getByRole('button',{name:'Review theory simulation'}).click()
  assert.equal(await page.locator('.mock-session textarea').count(),0)
  await current(page).getByText('A saved mock response').waitFor()
  console.log('Theory mock deadline, deep-link restriction and frozen recovery passed')
  assert.deepEqual(errors,[])
  console.log('Chrome restart, routes, drafts and origin check passed')
} finally {
  await stop()
  await rm(projects,{recursive:true,force:true})
  await rm(profile,{recursive:true,force:true})
}
