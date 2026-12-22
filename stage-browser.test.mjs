import assert from 'node:assert/strict'
import {mkdtemp,rm} from 'node:fs/promises'
import {once} from 'node:events'
import {chromium} from 'playwright-core'
import {origin,serve} from './server.mjs'
import {checkCourse} from './course-browser.test.mjs'
const dir=await mkdtemp('/private/tmp/stage-one-')
const server=serve(dir)
let browser
try{
 await once(server,'listening')
 browser=await chromium.launch({channel:'chrome'})
 const p=await browser.newPage({viewport:{width:390,height:790}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.route('**/*',r=>{
  const req=r.request()
  if(!req.url().startsWith(origin+'/'))return r.abort()
  if(req.url().endsWith('/api/python')&&req.postDataJSON().action==='review'){
   errors.push('Review requested');return r.abort()
  }
  return r.continue()
 })
 await p.goto(origin)
 async function day(id){
  await p.locator('nav .day').filter({hasText:id}).click()
  await p.locator('#'+id+'-1').waitFor({state:'attached'})
  if(id==='D23')await p.getByText(/Open alternative delivery rehearsal/).click()
  else if(await p.locator('.day-explanations[aria-expanded=false]').count())await p.locator('.day-explanations').click()
  assert.equal(await p.locator('.stage-one details .transfer details[open],.stage-one .transfer details[open],.stage-lab details[open]').count(),0)
  assert.ok(await p.locator('.chapter').evaluateAll(ns=>ns.every(n=>n.scrollWidth<=n.clientWidth+1)),id)
 }
 const stage=p.locator('div.stage-one')
 await day('D04')
 await p.getByRole('slider',{name:/False positives/}).fill('18')
 assert.match((await stage.allInnerTexts()).join(' '),/12\/30 ≈ 0.400/)
 await day('D06')
 await p.getByText(/^Expand children/).click()
 assert.equal(await p.locator('#D06-1 .regions>div').count(),4)
 await p.getByText(/^Make A exact/).click()
 await p.getByText(/inverse-distance mean 12.00/).waitFor()
 await day('D07')
 await p.getByText(/^Payment B/).click()
 await p.getByText(/^Cycle E/).click()
 await stage.getByText(/Unproved/).first().waitFor()
 await day('D08')
 for(const [method,cost] of [['BFS',7],['DFS',7],['Depth limited',7],['Iterative deepening',7],['Uniform cost',5],['Greedy',7],['A*',5]]){
  await stage.locator('select').selectOption(method)
  await p.getByRole('slider',{name:/Expansion index/}).press('End')
  assert.ok((await stage.locator('pre').innerText()).endsWith('cost '+cost),method)
  if(method==='A*')assert.match(await stage.locator('pre').innerText(),/Expanded S, A, B, A\n/)
 }
 await p.getByText(/^Disconnect goal/).click()
 await p.getByRole('slider',{name:/Expansion index/}).press('End')
 assert.match(await stage.locator('pre').innerText(),/No goal/)
 await day('D21')
 assert.match(await stage.innerText(),/0.8500\s+0.1500/)
 await day('D22')
 await p.getByRole('slider',{name:/Minimax depth/}).press('End')
 await p.getByText(/^Risky first/).click()
 assert.match(await stage.innerText(),/inspects 7/)
 for(const d of ['D12','D19','D24','D23']){
  await day(d)
  await stage.getByText(/Practical postmortem/).waitFor()
  if(d==='D24')assert.match(await stage.innerText(),/66.7%/)
 }
 const lab=p.locator('.stage-lab')
 assert.equal(await lab.locator('textarea').inputValue(),'')
 await lab.getByText('Reveal worked Python').click()
 await lab.getByText('Load worked code').click()
 await lab.getByText('Run practice').click()
 await lab.getByText('Evaluate final CSV').click({timeout:120000})
 await lab.getByText(/Held-out MAE · 1.559/).waitFor()
 console.log('Offline Stage 1 controls and regression submission passed')
 await p.setViewportSize({width:1280,height:840})
 await checkCourse(p)
 assert.deepEqual(errors,[])
}finally{
 await browser?.close()
 server.close()
 await rm(dir,{recursive:true,force:true})
}
