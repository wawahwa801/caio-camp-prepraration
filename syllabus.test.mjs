import assert from 'node:assert/strict'
import {mkdtemp,rm,readFile} from 'node:fs/promises'
import {once} from 'node:events'
import {chromium} from 'playwright-core'
import {origin,serve} from './server.mjs'
import {backups} from './backups.mjs'

const inventory=JSON.parse(await readFile('src/curriculum/priority/syllabus-2026.json'))
assert.deepEqual(inventory.map(t=>t.id),Array.from({length:346},(_,i)=>i+1))
const dir=await mkdtemp('/private/tmp/caio-syllabus-')
const server=serve(dir)
let browser
try{
 await once(server,'listening')
 const backup=backups(dir)
 const initial=await backup({action:'current'})
 const before={
  'v1/mock/D26':JSON.stringify({version:1,day:'D26',deadline:100,finishedAt:100,answers:{'D26.1':'sample'}}),
  'v1/D05.1/Learn':'unfinished derivation','v1/session/D05':'270'
 }
 for(const [id,problemId,assisted,due] of [
  ['ok','D06.1',false,''],['retry','D06.2',false,new Date(0).toISOString()],['hint','D06.5',true,'']
 ]){
  before['v1/study/'+problemId+'/'+id]=JSON.stringify({kind:'review',id,problemId,source:'sample',prompt:'Learn',
   attempt:{id,problemId,assisted,response:{answer:'answer'},submittedAt:new Date(0).toISOString()},
   grade:{attemptId:id,max:2,credit:{steps:due?1:2}},selfAssessed:true,skill:'Batch count',fix:'Round up',cause:'',checks:[],days:1,due})
 }
 await backup({action:'save',expected:initial.revision,records:before})
 browser=await chromium.launch({channel:'chrome',headless:true})
 const p=await browser.newPage({viewport:{width:1360,height:810}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.setDefaultTimeout(10000)
 await p.route('**/*',r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort())
 await p.goto(origin+'/#/day/05/foundations/D05.1')
 const button=name=>p.getByRole('button',{name,exact:true})
 const panel=p.locator('dialog.syllabus')
 const rows=panel.locator('.audit-row')
 const input=panel.getByRole('searchbox')
 await button('Syllabus').focus()
 await p.keyboard.press('Enter')
 assert.match(await panel.innerText(),/0 min planned after official/)
 assert.equal(await panel.locator('.unit-list button').count(),13)
 await button('Complete syllabus').click()
 const all=await rows.evaluateAll(els=>els.map(e=>({id:+e.dataset.topic,label:e.querySelector('h4').textContent,
  meta:e.querySelector('small').textContent,links:Array.from(e.querySelectorAll('[data-target]'),x=>x.dataset.target)})))
 assert.equal(all.length,346)
 assert.equal(all[191].meta.split(' · ')[0],'Machine Learning')
 assert.equal(all[192].meta.split(' · ')[0],'Society, Ethics and Professionalism')
 assert.equal(all.filter(t=>t.meta.endsWith('Partial')).length,0)
 assert.equal(all.filter(t=>t.meta.endsWith('Covered')).length,290)
 for(const id of [339,340,341]){
   assert.ok(all[id-1].meta.endsWith('Covered'))
   assert.ok(all[id-1].links.includes('D17-1-more'))
 }
 for(const id of [68,71,83,90,91,118,124,133,143,144,184,218,219])assert.match(all[id-1].meta,/\bA\b/,String(id))
 assert.equal(new Set(all.map(t=>t.meta.split(' · ')[0])).size,12)
 for(const t of all){
  assert.equal(t.label,t.id+' · '+inventory[t.id-1].title)
  assert.equal(t.links.length===0,t.meta.endsWith('Missing'),String(t.id))
 }
 const targets=[...new Set(all.flatMap(t=>t.links))].sort()
 console.log(targets.length,'distinct links',...['Covered','Partial','Missing'].map(s=>s+' '+all.filter(t=>t.meta.endsWith(s)).length))
 for(const [term,id] of [['logical forward chaining',218],['time-series forward chaining',150],['Markov chain',82],['Markov blanket',235],['Markov network',237],['NTK',157],['#190',190]]){
  await input.fill(term)
  assert.deepEqual(await rows.evaluateAll(els=>els.map(x=>+x.dataset.topic)),[id],term)
 }
 await input.fill('126')
 for(const label of ['Independent success','Attempted with help','Retry due','Unattempted']){
  await panel.getByRole('combobox',{name:'Progress'}).selectOption(label)
  assert.match(await rows.innerText(),new RegExp(label))
 }
 await button('Reset filters').click()
 await panel.getByRole('combobox',{name:'Instruction'}).selectOption('Missing')
 await panel.getByRole('combobox',{name:'Chapter'}).selectOption('Robotics')
 await panel.getByRole('combobox',{name:'Depth'}).selectOption('C')
 assert.equal(await rows.count(),25)
 await button('Reset filters').click()
 await input.fill('94')
 await rows.locator(':scope > details > summary').click()
 await rows.getByText('Check your reasoning · ungraded').click()
 assert.match(await rows.innerText(),/short-range kernel/)
 await rows.locator('textarea').fill('Covariance practice')
 await button('Camp preparation').click()
 await button('Complete syllabus').click()
 assert.equal(await rows.locator('textarea').inputValue(),'Covariance practice')
 await p.keyboard.press('Escape')
 await button('Syllabus').waitFor()
 await p.getByText('Saved locally',{exact:true}).first().waitFor()
 await p.reload()
 await button('Syllabus').click()
 await button('Complete syllabus').click()
 await input.fill('94')
 assert.equal(await rows.locator('textarea').inputValue(),'Covariance practice')
 await button('Close').click()
 await button('Notes').click()
 await p.getByLabel('Search notebook').fill('Covariance practice')
 await p.locator('.notebook').getByText(/94 · Gaussian processes/).first().waitFor()
 await button('Learn').first().click()
 await button('Syllabus').click()
 const after=await backup({action:'current'})
 for(const [k,v] of Object.entries(before))assert.equal(after.records[k],v,k)
 await p.setViewportSize({width:390,height:770})
 await input.fill('D21')
 await panel.evaluate(d=>d.scrollTop=d.scrollHeight)
 const pos=await panel.evaluate(d=>d.scrollTop)
 await panel.locator('button[data-target]').last().click()
 await button('↩ Back to syllabus').click()
 assert.equal(await input.inputValue(),'D21')
 assert.ok(Math.abs(await panel.evaluate(d=>d.scrollTop)-pos)<5)
 assert.ok(await panel.evaluate(d=>d.scrollWidth<=d.clientWidth+1&&document.activeElement.hasAttribute('data-target')))
 await p.evaluate(()=>document.body.style.zoom='2')
 await p.setViewportSize({width:780,height:800})
 assert.ok(await panel.evaluate(d=>d.scrollWidth<=d.clientWidth+1))
 await p.evaluate(()=>document.body.style.zoom='')
 await p.setViewportSize({width:390,height:770})
 const opened=[]
 for(const target of targets){
  const day=target.slice(0,3)
  if(await input.inputValue()!==day)await input.fill(day)
  const link=panel.locator('[data-target="'+target+'"]').first()
  assert.ok(await link.count(),target)
  await link.evaluate(b=>{b.focus();b.click()})
  await panel.waitFor({state:'hidden'})
  if(target==='D00'){
   await p.locator('.foundations-intro[open]').waitFor()
   await p.keyboard.press('Escape')
  }else if(target.includes('.')){
   await p.locator('#active-problem[data-step="'+target+'"]').waitFor()
   assert.ok(p.url().endsWith('/'+target))
  }else{
   const lesson=p.locator('#'+target)
   await lesson.waitFor()
   if(await lesson.evaluate(n=>n.tagName==='DETAILS'))await lesson.locator('p').first().waitFor()
   assert.ok((await lesson.innerText()).length>100,target)
   if(await lesson.evaluate(n=>n.classList.contains('priority-unit'))){
    opened.push(target)
    assert.equal(await lesson.locator('.transfer details[open]').count(),0)
    assert.equal(await lesson.evaluate(n=>n.scrollWidth<=n.clientWidth+1),true,target)
    if(target.endsWith('-gp')){
     assert.match(await lesson.innerText(),/mean 0.96, SD 0.20/)
     await lesson.locator('input[type=range]').last().press('Home')
     assert.match(await lesson.innerText(),/mean 1.00, SD 0.00/)
     await lesson.locator('button').first().click()
     assert.match(await lesson.innerText(),/mean 0.00, SD 1.00/)
    }
    if(target.endsWith('-tokens')){
     assert.match(await lesson.innerText(),/capital is Toronto\./)
     await lesson.locator('button').first().click()
     assert.match(await lesson.innerText(),/capital is Ottawa\./)
    }
   }
  }
  await button('↩ Back to syllabus').evaluate(b=>b.click())
  await input.waitFor()
  assert.equal(await input.inputValue(),day)
 }
 assert.equal(opened.length,13)
 await input.fill('157')
 await panel.locator('[data-target="D16-2-ntk"]').click()
 const paragraph=p.locator('#D16-2-ntk p').nth(1)
 await paragraph.evaluate(el=>el.scrollIntoView({block:'start'}))
 const readUnit=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('reading/1/D16')||'null')?.unit)
 for(let i=0;i<40&&await readUnit()!=='D16-2-ntk';i++)await p.waitForTimeout(100)
 assert.equal(await readUnit(),'D16-2-ntk')
 await p.reload()
 await paragraph.waitFor()
 assert.equal(await p.locator('#D16-2-ntk').count(),1)
 assert.deepEqual(errors,[])
 console.log('All syllabus destinations, offline interactions, search, notes, progress separation and return navigation passed')
}finally{
 await browser?.close()
 server.close()
 await rm(dir,{recursive:true,force:true})
}
