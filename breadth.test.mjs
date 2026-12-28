import assert from 'node:assert/strict'
import {mkdtemp,rm} from 'node:fs/promises'
import {once} from 'node:events'
import {chromium} from 'playwright-core'
import {origin,serve} from './server.mjs'
import {backups} from './backups.mjs'
import {imageScore,evaluateDelivery} from './delivery.mjs'
const dir=await mkdtemp('/private/tmp/caio-breadth-')
const server=serve(dir)
let browser
try{
 await once(server,'listening')
 browser=await chromium.launch({channel:'chrome',headless:true})
 const p=await browser.newPage({viewport:{width:390,height:740}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('dialog',d=>d.accept())
 p.setDefaultTimeout(12000)
 await p.route('**/*',r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort())
 await p.goto(origin)
 const day=async d=>{
  await p.locator('nav a.day').filter({hasText:d}).click()
  await p.locator('#'+d+'-1').waitFor({state:'attached'})
 }
 let count=0
 for(const d of ['D03','D06','D10','D14','D15','D17','D18','D20','D21','D22','D24']){
  await day(d)
  for(const panel of await p.locator('.breadth').all()){
   await panel.locator(':scope > summary').click()
   await panel.locator('.transfer').first().waitFor()
   assert.ok(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth+1),d)
   assert.equal(await panel.locator('.transfer details[open]').count(),0)
   const id=await panel.getAttribute('id')
   if(id==='D14-4-more')assert.equal(await panel.locator('svg').count(),3)
   if(id==='D15-2-more'){
    assert.match(await panel.innerText(),/0.8/)
    await panel.getByText(/Negative advantage ·/).click()
    assert.match(await panel.innerText(),/−0.8/)
   }
   if(id==='D17-1-more'){
    assert.match(await panel.innerText(),/6\/10 → 0.6/)
    const signals=panel.locator('.signals')
    const fusion=signals.locator('[aria-live]')
    await signals.getByText(/Delay thermal readings/).press('Enter')
    assert.match(await fusion.innerText(),/Camera 3\/4 · Thermal 1\/4 · Combined 2\/4/)
    await signals.getByText(/Delay thermal readings/).press('Enter')
    assert.match(await fusion.innerText(),/Camera 3\/4 · Thermal 4\/4 · Combined 4\/4/)
    for(const [i,result] of ['7 and 1','2°','3/4'].entries()){
      const check=signals.locator('.transfer details').nth(i)
      await check.locator('summary').press('Enter')
      assert.ok((await check.innerText()).includes(result))
    }
    assert.ok(await signals.evaluate(el=>el.scrollWidth<=el.clientWidth+1))
    await panel.getByText('Both empty').click()
    assert.match(await panel.innerText(),/0\/0 → 1/)
   }
   if(id==='D18-1-more'){
    await panel.getByRole('slider').press('End')
    assert.match(await panel.innerText(),/0.225 and total 0.24/)
   }
   if(id==='D24-1-more'){
    const out=panel.getByText(/First output feature/)
    const initial=await out.innerText()
    await panel.getByRole('slider').first().press('End')
    assert.equal(await out.innerText(),initial)
    await panel.getByText(/Mask every key ·/).click()
    assert.match(await out.innerText(),/0.0000/)
   }
   count++
  }
  console.log(d,'explanations checked')
 }
 assert.equal(count,14)
 const click=t=>p.getByRole('button',{name:t,exact:true}).click()
 const menu=p.locator('.variant-menu')
 await day('D13')
 await menu.locator('summary').click()
 await p.getByLabel('Official task ID').fill('sample-01')
 await click('Mark seen')
 for(const [d,title] of [['D19','Image classification'],['D12','Regression warm-up'],['D23','Delivery challenge'],['D26','Fresh written set']]){
  await day(d)
  await menu.locator('summary').click()
  await click('Start '+title)
  await p.getByLabel('Attempt report').fill('sample '+d)
  if(d!=='D26'){
   const code=p.getByLabel('Variant Python')
   const model=d==='D19'?`
cols = [f'p{i}' for i in range(64)]
centers = train.groupby('label')[cols].mean().values
np.save('centroids.npy',centers)
means = np.load('centroids.npy')
out['label'] = ((test[cols].values[:,None,:]-means)**2).sum(2).argmin(1)`:"\nout['minutes']=train.minutes.median()"
   await code.fill(await code.inputValue()+model+"\nout.to_csv('submission.csv',index=False)")
   await click('Run variant')
   await p.getByText('Submission CSV',{exact:true}).waitFor({timeout:90000})
  }
  const remaining=Number((await p.getByRole('timer').innerText()).split(' ').pop())
  await p.waitForTimeout(300)
  await p.reload()
  assert.equal(await p.getByLabel('Attempt report').inputValue(),'sample '+d)
  assert.ok(Number((await p.getByRole('timer').innerText()).split(' ').pop())<=remaining)
  if(d==='D19')await p.getByText('Image checkpoint').waitFor()
  await click('Submit variant')
  if(d!=='D26'){
   await click('Score frozen submission')
   await p.getByText(/^(Accuracy|MAE in minutes) ·/).waitFor()
  }else assert.equal(await p.locator('.mock-session > ol:first-of-type > li').count(),6)
  await click('Return to guide')
  console.log(d,'attempt verified')
 }
 await menu.locator('summary').click()
 await click('Start Fresh written set')
 assert.equal(await p.getByText('Compare reasoning after submission').count(),0)
 assert.equal(await p.getByLabel('Attempt report').inputValue(),'')
 await p.evaluate(()=>{window.clockBefore=Date.now;Date.now=()=>window.clockBefore()+301*60000})
 await p.getByText(/Frozen attempt/).waitFor()
 assert.equal(await p.getByLabel('Attempt report').isEditable(),false)
 await p.getByText('Compare reasoning after submission').click()
 await p.getByText(/Substitute y/).waitFor()
 await click('Return to guide')
 await p.evaluate(()=>{Date.now=window.clockBefore})
 let state
 for(let i=0;i<40;i++){
  await p.waitForTimeout(300)
  state=await backups(dir)({action:'current'})
  if(Object.entries(state.records).filter(([k,v])=>k.startsWith('v1/variant/')&&JSON.parse(v).finished).length===5)break
 }
 console.log('Backup status',await p.locator('.backup').first().innerText().then(t=>t.slice(0,120)))
 const history=Object.entries(state.records).filter(([k])=>k.startsWith('v1/variant/')).map(([,v])=>JSON.parse(v))
 assert.equal(history.length,5)
 assert.equal(state.records['v1/seen/D13'],'sample-01')
 assert.equal(history.filter(x=>x.finished&&x.rubric.length===4).length,5)
 assert.notDeepEqual(...history.filter(x=>x.day==='D26').map(x=>x.questions))
 for(const record of history.filter(x=>x.csv)){
  const score=record.day==='D19'?text=>imageScore(text,record.edition):text=>evaluateDelivery(text,record.day==='D12'?'warmup':'trip-paper',record.edition)
  assert.equal(score(record.csv),record.score)
  const [head,...rows]=record.csv.trim().split('\n')
  for(const invalid of ['bad,header\n'+rows.join('\n'),[head,...rows.slice(1)].join('\n'),[head,...rows.reverse()].join('\n')])assert.throws(()=>score(invalid))
 }
 // A new browser profile must recover every frozen report, deadline and score.
 const fresh=await browser.newPage()
 await fresh.goto(origin)
 await fresh.locator('#active-problem').waitFor()
 const keys=Object.keys(state.records).filter(k=>k.startsWith('v1/variant/'))
 const restored=await fresh.evaluate(keys=>new Promise((resolve,reject)=>{
   const open=indexedDB.open('caio-preview')
   open.onerror=()=>reject(open.error)
   open.onsuccess=()=>{
     const db=open.result
     const tx=db.transaction('records')
     const reads=keys.map(k=>tx.objectStore('records').get(k))
     tx.oncomplete=()=>{db.close();resolve(reads.map(r=>r.result))}
     tx.onabort=()=>reject(tx.error)
   }
 }),keys)
 assert.deepEqual(restored,keys.map(k=>state.records[k]))
 await fresh.close()
 assert.deepEqual(errors,[])
 console.log('Variant backups, frozen submissions, retakes and validation passed')
}finally{await browser?.close();server.close();await rm(dir,{recursive:true,force:true})}
