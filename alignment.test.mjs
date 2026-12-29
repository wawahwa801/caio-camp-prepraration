import assert from 'node:assert/strict'
import {once} from 'node:events'
import {mkdtemp,realpath,rm} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {chromium} from 'playwright-core'
import {origin,serve} from './server.mjs'
import {backups} from './backups.mjs'

const dir=await realpath(await mkdtemp(join(tmpdir(),'caio-alignment-')))
const server=serve(dir)
let browser
try{
  await once(server,'listening')
  const backup=backups(dir)
  const before={'v1/mock/D26':JSON.stringify({version:1,day:'D26',deadline:100,finishedAt:100,answers:{'D26.1':'sample'}})}
  for(const [id,problemId,assisted,due] of [
    ['prior','D05.1',false,''],['retry','D05.2',false,new Date(0).toISOString()],
    ['help','D05.3',true,''],['extended','D05.P1',false,''],['previous','D05.4',false,'']
  ]){
    before['v1/study/'+problemId+'/'+id]=JSON.stringify({kind:'review',id,problemId,source:'sample',prompt:'Learn',
      attempt:{id,problemId,assisted,response:{answer:'answer'},submittedAt:new Date(0).toISOString()},
      grade:{attemptId:id,max:2,credit:{steps:due?1:2}},selfAssessed:true,skill:'Batch count',fix:'Round up',cause:'',checks:[],days:1,due})
  }
  const old=await backup({action:'current'})
  await backup({action:'save',expected:old.revision,records:{...before,'v1/resume':'#/day/05/validate/D05.4'}})
  browser=await chromium.launch({channel:'chrome',headless:true})
  const page=await browser.newPage({viewport:{width:1360,height:812}})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.setDefaultTimeout(14000)
  const button=(name,scope=page)=>scope.getByRole('button',{name,exact:true})
  const day=id=>page.locator('nav a.day').filter({hasText:id})
  const go=async id=>{
    await day(id).click()
    await page.locator('[data-step="'+id+'.1"]').waitFor()
  }
  await page.goto(origin)
  await page.locator('.daily-lesson').waitFor()
  assert.match(page.url(),/D05.5$/)
  assert.equal(await day('D05').locator('.day-meter').getAttribute('data-percent'),'60%')
  assert.equal(await page.locator('.day-meter').count(),27)
  await button('Home').click()
  const home=page.getByRole('dialog',{name:'Study overview'})
  assert.equal(await home.locator('progress').evaluateAll(list=>list.reduce((n,x)=>n+x.max,0)),114)
  assert.equal(await home.locator('progress').evaluateAll(list=>list.reduce((n,x)=>n+x.value,0)),2)
  await home.getByText(/D00 · Foundations/).click()
  const intro=page.locator('.foundations-intro')
  for(const name of ['Full','Several','Deterministic','Static','Discrete','Check reasoning'])await button(name,intro).click()
  assert.equal(await intro.getByText('Agrees',{exact:true}).count(),5)
  await intro.getByLabel('Hide a sensor').check()
  await button('Check reasoning',intro).click()
  assert.equal(await intro.getByText('Agrees',{exact:true}).count(),4)
  await button('Return to lesson').click()
  assert.match(page.url(),/D05.5$/)
  await button('Choose day').click()
  const planner=page.locator('.planner')
  await planner.getByRole('combobox',{name:/Study day/}).selectOption('D18')
  await planner.getByText(/Short demonstrations/).click()
  for(const budget of ['75','90','270']){
    await planner.getByRole('combobox',{name:/Study budget/}).selectOption(budget)
    assert.match(await planner.locator('details p').filter({hasText:'D18.5'}).innerText(),
      budget==='270'?/35 min released/:/0 min released/)
  }
  await planner.getByRole('combobox',{name:/Study budget/}).selectOption('75')
  await planner.getByText('Deferred D18 work · 145 minutes').waitFor()
  await planner.getByRole('button',{name:/Open D18.3 ·/}).waitFor()
  await planner.getByRole('button',{name:'Restore full D18 budget'}).click()
  assert.equal(await planner.getByRole('combobox',{name:/Study budget/}).inputValue(),'270')
  await planner.getByLabel(/Official session/).fill('20')
  assert.match(await planner.locator('details p').filter({hasText:'D18.5'}).innerText(),/15 min released/)
  await button('Close',planner).click()
  console.log('Prior grades, timed record, core promotion, D00 and study budgets checked')
  await go('D14')
  const target=page.locator('#D14-2 > p').last()
  await target.evaluate(node=>window.scrollBy(0,node.getBoundingClientRect().top-75))
  await page.waitForTimeout(320)
  await go('D15')
  await go('D14')
  await page.waitForTimeout(380)
  const near=async()=>assert.ok(Math.abs((await target.boundingBox()).y-75)<6,'Lost paragraph at '+(await target.boundingBox()).y)
  await near()
  await page.locator('#D14-1 figure').first().evaluate(el=>el.style.height='1400px')
  await page.waitForTimeout(200)
  await near()
  await page.reload()
  await target.waitFor()
  await page.waitForTimeout(500)
  await near()
  await button('Start from the top').click()
  assert.equal(await page.evaluate(()=>scrollY),0)
  await page.locator('.notation-help summary').click()
  await button('σ').click()
  assert.match(await page.locator('.notation-card').innerText(),/standard deviation/i)
  await page.keyboard.press('Escape')
  await go('D02')
  await page.locator('[data-notation],.lesson-math mi,.lesson-math mo').filter({hasText:'∇'}).first().click()
  assert.match(await page.locator('.notation-card').innerText(),/gradient/)
  await page.keyboard.press('Escape')
  console.log('Reading position, resize, reload and notation checked')
  let count=0
  for(const d of ['D03','D05','D10','D14','D16','D18','D20','D21','D24']){
    await go(d)
    for(const figure of await page.locator('figure.explorer').all()){
      const prior=await figure.locator('figcaption').innerText()
      await figure.getByText(/Predict from the start/).click()
      await figure.locator('.prediction button').first().click()
      await button('Reveal change',figure).click()
      assert.notEqual(await figure.locator('figcaption').innerText(),prior)
      await figure.locator('.prediction [role=status]').waitFor()
      await button('Reset',figure).click()
      assert.equal(await figure.locator('figcaption').innerText(),prior)
      count++
    }
  }
  assert.equal(count,12)
  console.log('Twelve ungraded predictions and resets passed')
  await go('D05')
  await page.setViewportSize({width:375,height:730})
  const runner=page.locator('[data-step="D05.2"] .runner')
  const editor=runner.locator('.python-surface textarea').first()
  await editor.fill('print(1234)')
  await editor.evaluate(node=>node.setSelectionRange(6,9))
  await button('Full screen',runner).click()
  await page.setViewportSize({width:375,height:350})
  await page.waitForTimeout(200)
  await runner.evaluate(el=>el.scrollTop=el.scrollHeight)
  for(const name of ['Run all','Stop','Exit full screen']){
    const box=await button(name,runner).boundingBox()
    assert.ok(box.y>=0&&box.y+box.height<350&&box.x+box.width<=375,name+' outside screen')
  }
  await button('Exit full screen',runner).click()
  await page.waitForTimeout(180)
  assert.deepEqual(await editor.evaluate(n=>[document.activeElement===n,n.selectionStart,n.selectionEnd]),[true,6,9])
  assert.match(page.url(),/D05.2$/)
  await go('D12')
  await page.locator('.evidence summary').click()
  await page.getByLabel('Evidence from your final run').fill('Test run · ID and target checks passed')
  await page.getByLabel(/I ran these checks/).check()
  await page.waitForTimeout(1600)
  const after=await backup({action:'current'})
  for(const [k,v] of Object.entries(before))assert.equal(after.records[k],v,k)
  assert.match(after.records['v1/evidence/D12.5'],/^checked/)
  assert.deepEqual(errors,[])
  console.log('Small viewport, sticky controls, cursor, practical evidence and unchanged history passed')
}finally{
  await browser?.close()
  server.close()
  await rm(dir,{recursive:true,force:true})
}
