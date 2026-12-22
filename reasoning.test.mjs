import {readFileSync} from 'node:fs'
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
 const cards=JSON.parse(readFileSync('src/curriculum/reasoning.json'))
 const correct=['Rise','Only the last two','No, the distance shrinks','No, examine their difference','A good part is more likely',String((0+9+9+0)/4),'Hold out entire machines','Two teams with disjoint members','No, remove A next','The alert rule at 90% accuracy','Down, toward the target','No, the model can still behave as if training','0.6, the prediction keyed by 17','Parity of the lit count','Yes, the point moves to B','The line pointing along (2,1)','2',String(2*2*3),'Two','It stays at one',String((2+10*3)/4),'Hold out template families','20%',String((.5*(.9**2+.1**2)).toFixed(2)),'The real route takes at least five steps','New features and the old classifier','2 × 3','2/3','Refit preprocessing inside each training split','Add t to a and subtract t from b',String(4/2),'No, the boundary stayed put','Certain','Only the direction m','No, only score differences matter',String((2+4+12)/3),'Sum down each column','1 then 0','0.6']
 assert.equal(Object.keys(cards).length,correct.length)
 assert.equal(new Set(Object.keys(cards).map(k=>k.slice(0,3))).size,27)
 await p.setViewportSize({width:390,height:800})
 for(const [i,[anchor,card]] of Object.entries(cards).entries()){
  assert.equal(card.choices[card.correct],correct[i],anchor)
  await day(anchor.slice(0,3))
  const panel=p.locator('#'+anchor+' > .reasoning.prediction')
  await panel.waitFor({state:"attached"})
  const toggle=p.locator(".day-explanations[aria-expanded=false]")
  if(await toggle.count()) await toggle.click()
  await panel.waitFor()
  await panel.locator(':scope > summary').press('Enter')
  const buttons=panel.getByRole('button')
  await buttons.nth(1-card.correct).press('Enter')
  await panel.getByText('Reconsider.',{exact:true}).waitFor()
  await buttons.nth(card.correct).press('Space')
  await panel.getByText('Correct.',{exact:true}).waitFor()
  await panel.getByText('Check your argument').press('Enter')
  assert.equal(await panel.locator('.change details p:visible').count(),1,anchor)
  assert.doesNotMatch(await panel.innerText(),/\$|undefined|NaN/)
  assert.ok(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth+2),anchor)
 }
 console.log('39 prediction keys, keyboard responses, explanations and changed cases on 27 days passed')
 await p.setViewportSize({width:1024,height:710})
 for(const id of Object.keys(JSON.parse(readFileSync('src/curriculum/transfer.json')))){
  const url=origin+'/#/day/'+id.slice(1,3)+'/practice/'+id
  await p.goto(url)
  await p.waitForURL('**/'+id)
  const q=p.locator('#active-problem')
  await q.locator('[data-question] textarea').first().fill('Independent explanation for this problem')
  assert.equal(await q.locator('.transfer').count(),0)
  await q.getByRole('button',{name:'Submit attempt',exact:true}).click()
  await q.getByRole('button',{name:'Review in Solution'}).click()
  await q.getByRole('button',{name:/^(Surrender and reveal reference|Compare solution)$/}).click()
  const transfer=q.locator('.transfer')
  await transfer.locator('summary').first().press('Enter')
  await transfer.getByText('Compare your argument').press('Enter')
  await transfer.locator('details').last().locator('p').waitFor()
 }
 console.log('All changed exercises reveal the ungraded case only after opening their solution')
 assert.deepEqual(errors,[])
}finally{await browser?.close();server.close();await rm(dir,{recursive:true,force:true})}
