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
  return page
}
async function stop(){
  await browser?.close()
  if(server?.listening) await new Promise(resolve=>server.close(resolve))
}
try {
  let page=await start()
  await page.waitForURL('**/D05.1')
  assert.equal((await fetch(origin,{headers:{Origin:'https://example.org'}})).status,403)
  await page.locator('article').getByText('D05.1',{exact:true}).waitFor()
  const routes=await page.locator('nav section:first-of-type a:not(.day)').evaluateAll(links=>links.map(a=>a.href))
  await page.getByText('D06 Tabular ML').click()
  await page.locator("article").getByText("D06.1",{exact:true}).waitFor()
  routes.push(...await page.locator('nav section:last-child a:not(.day)').evaluateAll(links=>links.map(a=>a.href)))
  assert.equal(routes.length,10)
  for(const route of routes){
    await page.goto(route)
    await page.locator('article').getByText(route.split('/').pop(),{exact:true}).waitFor()
    await page.getByText('Worked example',{exact:true}).waitFor()
    await page.getByText('Exit check',{exact:true}).click()
    await page.getByRole('button',{name:'Editor',exact:true}).click()
    const source=await page.locator('textarea').inputValue()
    if(/D05\.[2345]|D06\.[234]/.test(route)) assert.match(source,/TODO/)
    else assert.equal(source,'')
    await page.getByRole('button',{name:'Learn',exact:true}).click()
  }
  await page.goto(routes[1])
  await page.locator('article').getByText('D05.2',{exact:true}).waitFor()
  await page.getByRole('button',{name:'Editor',exact:true}).click()
  await page.locator('textarea').fill('')
  await page.getByText('Saved locally').waitFor()
  await page.getByText('D06 Tabular ML').click()
  await page.locator('nav a[href$="D06.3"]').click()
  const tabs=['Learn','Editor','Notes','Review']
  for(const tab of tabs){
    await page.getByRole('button',{name:tab,exact:true}).click()
    await page.locator('textarea').fill('demo '+tab)
    await page.getByText('Saved locally').waitFor()
  }
  assert.equal((await fetch(origin+'/api/python',{method:'POST',headers:{Origin:origin}})).status,403)
  if(process.env.CAIO_LABS){
    await page.getByRole('button',{name:'Editor',exact:true}).click()
    await page.locator('textarea').fill('print(6*7)\nreport("demo", 1, 0)')
    await page.getByText('Run all',{exact:true}).click()
    await page.locator('.runner > pre').filter({hasText:'42'}).waitFor()
    await page.locator('textarea').fill('demo Editor')
    await page.getByText('Saved locally').waitFor()
  }
  await stop()
  page=await start()
  await page.waitForURL('**/D06.3')
  for(const tab of tabs){
    await page.getByRole('button',{name:tab,exact:true}).click()
    assert.equal(await page.locator('textarea').inputValue(),'demo '+tab)
    if(process.env.CAIO_LABS&&tab==='Editor'){
      assert.equal((await page.locator('.runner > pre').textContent()).trim(),'42')
      await page.getByText('Run history (1)').click()
      await page.getByText(/demo 1/).first().waitFor()
    }
  }
  await page.goto(origin+'/#/day/05/foundations/D05.1')
  await page.getByRole('heading',{name:'Tensor shapes'}).waitFor()
  assert.equal(await page.locator('textarea').inputValue(),'')
  await page.goto(routes[1])
  await page.locator('article').getByText('D05.2',{exact:true}).waitFor()
  await page.getByRole('button',{name:'Editor',exact:true}).click()
  assert.equal(await page.locator('textarea').inputValue(),'')
  await page.keyboard.press('Control+k')
  await page.getByLabel('Subject').selectOption({label:'Tabular ML'})
  await page.getByLabel('Search problems').fill('D06.3')
  await page.locator('.result').click()
  await page.waitForURL('**/D06.3')
  assert.equal(await page.getByLabel('Your answer').inputValue(),'demo Learn')
  await page.getByText('Submit attempt',{exact:true}).click()
  assert.equal(await page.getByText('Compare solution').count(),0)
  assert.ok(await page.getByText('Show hint 1').isDisabled())
  const criteria=page.locator('.assessment select')
  assert.ok(await criteria.count()>0)
  for(const criterion of await criteria.all()) await criterion.selectOption('1')
  await page.locator('.queue button').waitFor()
  await criteria.first().selectOption('2')
  assert.equal(await page.locator('.queue button').count(),1)
  for(const criterion of await criteria.all()) await criterion.selectOption('2')
  await page.locator('.queue button').waitFor({state:'detached'})
  await page.getByText('Compare solution').waitFor()
  await page.getByText('Saved locally').waitFor()
  await page.reload()
  await page.getByRole('button',{name:'Review',exact:true}).click()
  await page.getByText(/Original submission/).click()
  await page.getByText('answer — demo Learn').waitFor()
  await page.getByText('source — demo Editor').waitFor()
  await page.evaluate(()=>history.replaceState(null,'','/'))
  await page.reload()
  await page.waitForURL('**/D05.1')
  await page.getByText('0 of 4 independent').waitFor()
  console.log('Search, assessment revisions and persisted review link passed')
  await checkStudy(page,start,stop,routes)
  page=browser.pages()[0]
  await page.clock.install()
  await page.goto(routes[0])
  await page.reload()
  const hint=page.getByText('Show hint 1',{exact:true})
  await hint.scrollIntoViewIfNeeded()
  assert.ok(await hint.isDisabled())
  await page.clock.runFor(181000)
  await hint.click()
  await page.getByText('Saved locally').waitFor()
  await page.reload()
  await page.getByText(/^Hint 1:/).waitFor()
  page.once('dialog',dialog=>dialog.accept())
  await page.getByText('Give up and see solution').click()
  await page.getByText('Compare solution').waitFor()
  await page.locator('.queue button').waitFor()
  console.log('Timed hint, persistence, confirmed surrender and retry passed')
  assert.deepEqual(errors,[])
  console.log('Chrome restart, routes, drafts and origin check passed')
} finally {
  await stop()
  await rm(projects,{recursive:true,force:true})
  await rm(profile,{recursive:true,force:true})
}
