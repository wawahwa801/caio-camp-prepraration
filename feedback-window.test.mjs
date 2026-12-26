import {chromium} from 'playwright-core'
import {once} from 'node:events'
import {mkdtemp,rm} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {origin,serve} from './server.mjs'
import {backups} from './backups.mjs'
const dir=await mkdtemp('/private/tmp/caio-feedback-')
const server=serve(dir)
let browser
try{
 await once(server,'listening')
 const backup=backups(dir)
 const head=await backup({action:'current'})
 const long='earlier line\n'.repeat(250)+'A claim at the end\nA final step'
 const attempt={id:'feedback-window',answer:long,code:'',at:new Date().toISOString(),credit:{},surrendered:false,assisted:false}
 await backup({action:'save',expected:head.revision,records:{'v1/D05.1/Assessment':JSON.stringify({hints:0,unlocked:3,attempts:[attempt]})}})
 browser=await chromium.launch({channel:'chrome'})
 const page=await browser.newPage()
 let received
 await page.route('**/api/python',route=>{
   const data=route.request().postDataJSON()
   received=data
   return route.fulfill({json:{status:'ok',feedback:{criterion:data.rubric.split('\n')[0],quote:'A final step',line:2,comment:'Explain the step.'}}})
 })
 await page.goto(origin+'/#/day/05/foundations/D05.1')
 const q=page.locator('[data-step="D05.1"]')
 await q.getByText('Optional local feedback').click()
 await q.getByLabel('Start long excerpts at line').fill('251')
 await q.getByRole('button',{name:'Review reasoning locally'}).click()
 await q.getByText('Explain the step.').waitFor()
 assert.equal(received.work,'A claim at the end\nA final step')
 assert.equal(received.truncated,true)
 assert.match(await q.locator('.rubric-feedback blockquote').innerText(),/Line 252/)
 console.log('Later feedback uses the selected excerpt and the original submitted line number')
}finally{await browser?.close();server.close();await rm(dir,{recursive:true,force:true})}
