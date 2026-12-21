import {chromium} from 'playwright-core'
import {serve,origin} from './server.mjs'
import {mkdtemp,rm} from 'node:fs/promises'
import {once} from 'node:events'
import assert from 'node:assert/strict'
import {validPaper} from './src/paper.mjs'
import {backups} from './backups.mjs'

const dir=await mkdtemp('/private/tmp/caio-release-')
const server=serve(dir)
let browser
try{
 await once(server,'listening')
 browser=await chromium.launch({channel:'chrome',headless:true})
 const p=await browser.newPage({viewport:{width:1024,height:710}})
 p.setDefaultTimeout(12000)
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('dialog',d=>d.accept())
 await p.route('**/*',r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort())
 await p.goto(origin)
 await p.waitForURL('**/D01.1')
 const day=id=>p.locator('nav a.day').filter({hasText:id}).click()
 for(const anchor of 'D02-1 D03-2 D04-1 D07-1 D08-1 D09-1 D10-2 D14-1 D15-1 D16-2 D18-2 D20-1 D21-1 D22-1 D24-2'.split(' ')){
  await day(anchor.slice(0,3))
  const panel=p.locator('#'+anchor+'-experiment')
  await panel.locator('summary').press('Enter')
  const slider=panel.getByRole('slider')
  await slider.waitFor()
  const result=panel.locator('[aria-live]')
  const before=await result.innerText()
  await slider.press('End')
  assert.notEqual(await result.innerText(),before,anchor)
  assert.doesNotMatch(await result.innerText(),/NaN|Infinity|undefined/)
  await panel.getByRole('button',{name:'Reset example'}).press('Enter')
  assert.equal(await result.innerText(),before)
 }
 console.log('15 keyboard experiments changed and reset')
 await day('D26')
 const menu=p.locator('.variant-menu')
 await menu.locator('summary').click()
 const prompts=new Set()
 for(let i=1;i<=5;i++){
  await menu.getByText('Start Fresh written set').click()
  const session=p.locator('.mock-session')
  const prompt=await session.locator('ol li').first().innerText()
  prompts.add(prompt)
  await session.getByText('Submit variant',{exact:true}).click()
  await session.locator('summary').click()
  assert.equal(await session.locator('details li').count(),6)
  await session.getByText('Return to guide').click()
  if(i<5)await menu.locator('summary').click()
 }
 assert.equal(prompts.size,5)
 await p.getByText('Saved locally',{exact:true}).first().waitFor()
 await p.locator('.backup').getByText('Verified',{exact:true}).waitFor()
 const state=await backups(dir)({action:'current'})
 const papers=Object.entries(state.records).filter(([k])=>k.startsWith('v1/variant/'))
 assert.equal(papers.length,5)
 for(const [k,v] of papers)assert.ok(validPaper(k,JSON.parse(v)))
 assert.ok(!Object.keys(state.records).some(k=>k.startsWith('v1/time/')))
 assert.deepEqual(errors,[])
 console.log('Five complete written families, six keys per paper and unchanged study-time storage')
}finally{await browser?.close();server.close();await rm(dir,{recursive:true,force:true})}
