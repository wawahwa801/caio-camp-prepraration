import assert from 'node:assert/strict'
import {mkdtemp,rm} from 'node:fs/promises'
import {chromium} from 'playwright-core'
import {once} from 'node:events'
import {serve,origin} from './server.mjs'
import {backups} from './backups.mjs'
const dir=await mkdtemp('/private/tmp/caio-ack-')
const read=backups(dir)
const server=serve(dir)
await once(server,'listening')
const browser=await chromium.launch({channel:'chrome'})
try{
 const p=await browser.newPage()
 p.on('dialog',e=>e.accept())
 let dropped=false
 await p.route('**/*',async r=>{
  const req=r.request()
  if(!req.url().startsWith(origin+'/'))return r.abort()
  if(req.url().endsWith('/api/backup')){
   const body=req.postDataJSON()
   if(!dropped&&body.action==='save'&&Object.keys(body.records).some(k=>k.startsWith('v1/variant/'))){
     const resp=await r.fetch()
     if(resp.ok()){
       console.log('Folder accepted first variant. Simulating interrupted acknowledgement.')
       dropped=true
       return r.abort()
     }
     return r.fulfill({response:resp})
   }
  }
  return r.continue()
 })
 await p.goto(origin)
 await p.locator('nav a.day').filter({hasText:'D26'}).click()
 await p.locator('.variant-menu summary').first().click()
 await p.locator('.backup').first().getByText(/Verified/).first().waitFor()
 await p.getByRole('button',{name:'Start Fresh written set',exact:true}).click()
 for(let i=0;i<80&&!dropped;i++)await p.waitForTimeout(100)
 assert.equal(dropped,true)
 await p.getByLabel('Attempt report').fill('Edited after the interrupted save')
 await p.waitForTimeout(1500)
 await p.getByRole('button',{name:'Submit variant',exact:true}).click()
 await p.getByRole('button',{name:'Return to guide'}).click()
 await p.locator('.backup').first().getByText(/^Verified$/).waitFor()
 console.log('status',await p.locator('.backup').first().innerText())
 const remote=await read({action:'current'})
 const key=Object.keys(remote.records).find(k=>k.startsWith('v1/variant/'))
 const local=await p.evaluate(key=>new Promise(resolve=>{
 const open=indexedDB.open('caio-preview',1)
 open.onsuccess=()=>{
 const req=open.result.transaction('records').objectStore('records').get(key)
 req.onsuccess=()=>resolve(JSON.parse(req.result))
 }
 }),key)
 console.log('local finished, chars',!!local.finished,local.answer.length)
 const folder=JSON.parse(remote.records[key])
 assert.ok(local.finished)
 assert.equal(local.answer,'Edited after the interrupted save')
 assert.deepEqual(folder,local)
 await p.reload()
 await p.locator('#active-problem').waitFor()
 assert.equal((await read({action:'current'})).records[key],JSON.stringify(local))
 console.log('Interrupted acknowledgement, edits, submission and reload passed')

 // Repeat the dropped acknowledgement, this time with a second writer.
 await p.locator('nav a.day').filter({hasText:'D26'}).click()
 await p.locator('.variant-menu summary').first().click()
 await p.locator('.backup').first().getByText(/^Verified$/).waitFor()
 dropped=false
 await p.getByRole('button',{name:'Start Fresh written set',exact:true}).click()
 for(let i=0;i<80&&!dropped;i++)await p.waitForTimeout(100)
 assert.ok(dropped)
 const first=await read({action:'current'})
 const other=Object.keys(first.records).find(k=>k.startsWith('v1/variant/')&&k!==key)
 const competing=JSON.stringify({...JSON.parse(first.records[other]),answer:'Second profile answer'})
 await read({action:'save',expected:first.revision,records:{...first.records,[other]:competing}})
 await p.getByLabel('Attempt report').fill('First profile answer')
 await p.getByText(/Browser attempts differ from the folder/).first().waitFor()
 await p.getByRole('button',{name:'Submit variant',exact:true}).click()
 await p.getByRole('button',{name:'Return to guide'}).click()
 await p.locator('.backup').first().getByText(/Review folder changes/).first().waitFor()
 await p.reload()
 await p.locator('.backup').first().getByText(/Browser attempts differ from the folder/).first().waitFor()
 assert.equal((await read({action:'current'})).records[other],competing)
 const browserCopy=await p.evaluate(k=>new Promise(resolve=>{
   const open=indexedDB.open('caio-preview',1)
   open.onsuccess=()=>{
     const req=open.result.transaction('records').objectStore('records').get(k)
     req.onsuccess=()=>resolve(JSON.parse(req.result))
   }
 }),other)
 assert.ok(browserCopy.finished)
 assert.equal(browserCopy.answer,'First profile answer')
 await p.getByRole('button',{name:'Backups and restore'}).first().click()
 const panel=p.getByRole('dialog',{name:'Local backups'})
 const action=name=>panel.getByRole('button',{name,exact:true}).first()
 const apply=action('Apply preview and reload')
 await action('Use Browser').waitFor()
 assert.ok(await apply.isDisabled())
 assert.equal(await action('Use Browser').getAttribute('aria-pressed'),'false')
 await action('Use Browser').click()
 assert.ok(await apply.isEnabled())
 await action('Refresh preview').click()
 await action('Use Folder').waitFor()
 assert.ok(await apply.isDisabled())
 await action('Use Folder').click()
 await Promise.all([p.waitForEvent('load'),apply.click()])
 assert.equal((await read({action:'current'})).records[other],competing)
 console.log('Divergent answers require review and survive reload in their respective stores')
}finally{await browser.close();server.close();await rm(dir,{recursive:true,force:true})}
