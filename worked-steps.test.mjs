import assert from 'node:assert/strict'
import {mkdtemp,rm,readFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {once} from 'node:events'
import {chromium} from 'playwright-core'
import {serve,origin} from './server.mjs'
const lessons=JSON.parse(await readFile('src/curriculum/inventory.json'))
const dir=await mkdtemp(join(tmpdir(),'caio-worked-'))
const server=serve(dir)
let browser
try{
 await once(server,'listening')
 browser=await chromium.launch({channel:'chrome'})
 const page=await browser.newPage({viewport:{width:390,height:844}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.route('**/*',r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort())
 await page.goto(origin)
 await page.waitForURL('**/D01.1')
 let count=0
 for(const [day,{blocks}] of Object.entries(lessons)){
  await page.locator('nav a.day').filter({hasText:day}).click()
  const first=page.locator('#'+blocks[0].anchor)
  await first.waitFor({state:'attached'})
  const hidden=page.locator('.day-explanations[aria-expanded=false]')
  if(await hidden.count())await hidden.click()
  await first.waitFor()
  for(const {anchor,prediction,bridge} of blocks){
   const section=page.locator('#'+anchor)
   const task=section.locator('.worked-decision')
   const choices=task.locator('[aria-pressed]')
   const reveal=task.locator('.worked-skip')
   assert.deepEqual(await choices.allTextContents(),prediction.options)
   assert.equal(await task.locator('p').count(),0,anchor)
   await choices.nth(1-prediction.correct).press('Enter')
   await task.locator('.step-repair').waitFor()
   assert.ok((await task.innerText()).includes(prediction.repair),anchor)
   assert.equal(await section.locator('.katex-error').count(),0,anchor)
   assert.ok(await section.evaluate(el=>el.scrollWidth<=el.clientWidth+1),anchor)
   await choices.nth(prediction.correct).press('Space')
   await task.locator('.step-correct').waitFor()
   assert.equal(await task.locator('.step-repair').count(),0)
   await reveal.press('Enter')
   assert.equal(await task.locator('p').count(),0)
   await reveal.press('Enter')
   assert.equal(await task.locator('p').count(),1)
   assert.equal(await section.locator('.carry-forward').innerText(),bridge)
   await reveal.press('Enter')
   count++
  }
  const mode=page.getByRole('checkbox',{name:'Show all worked steps as I read'})
  await mode.check()
  assert.equal(await page.locator('.worked-decision p').count(),blocks.length)
  await mode.uncheck()
  assert.equal(await page.locator('.worked-decision p').count(),0)
  console.log(day,count,'steps checked')
 }
 assert.equal(count,58)
 assert.equal(await page.locator('.progress progress').getAttribute('value'),'0')
 assert.deepEqual(errors,[])
 console.log('All 58 examples, both answers, reset, read-through, mobile layout and unchanged independent total passed.')
}finally{
 await browser?.close()
 server.close()
 await rm(dir,{recursive:true,force:true})
}
