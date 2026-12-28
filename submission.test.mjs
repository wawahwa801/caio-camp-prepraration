import assert from 'node:assert/strict'
import {mkdtemp,rm} from 'node:fs/promises'
import {chromium} from 'playwright-core'
import {once} from 'node:events'
import {serve,origin} from './server.mjs'
const dir=await mkdtemp('/private/tmp/caio-probe-')
const server=serve(dir)
await once(server,'listening')
const browser=await chromium.launch({channel:'chrome'})
try{
 const p=await browser.newPage({viewport:{width:390,height:800}})
 await p.route('**/*',r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort())
 p.on('dialog',dialog=>dialog.accept())
 await p.goto(origin)
 await p.locator('#active-problem').waitFor()

 for(const id of ['D01.3','D07.2']){
  const n=id.slice(1,3)
  await p.locator('nav a.day').filter({hasText:'D'+n}).first().click()
  const href=await p.locator('aside a.problem-link[href$="'+id+'"]').first().getAttribute('href')
  await p.goto(origin+'/'+href)
  const active=p.locator('#active-problem')
  await active.locator('article b').getByText(id,{exact:true}).waitFor()
  const input=active.getByLabel('Your answer',{exact:true})
  const send=active.getByRole('button',{name:'Submit attempt',exact:true})
  assert.equal(await send.isEnabled(),false)
  const prompt=await active.locator('[data-block=prompt]').innerText()
  await input.fill(id==='D01.3'?'filler filler filler filler':prompt)
  assert.ok(await send.isEnabled())
  if(await send.isEnabled()){
   await send.click()
   await active.getByText('Review in Solution',{exact:true}).click()
   await active.getByText('Surrender and reveal reference',{exact:true}).click()
   for(const sel of await active.locator('.assessment select').all())await sel.selectOption('2')
   const done=active.getByRole('button',{name:'Confirm done'})
   assert.ok(await done.isDisabled(),id)
   await active.getByText(/Submit a correction before confirming/).waitFor()
   await active.locator('.assessment select').first().selectOption('1')
   assert.ok(await active.getByRole('button',{name:'Send to error log'}).isEnabled())
   console.log(id,'missing evidence blocks completion but allows error review')
  }
 }
}finally{await browser.close();server.close();await rm(dir,{recursive:true,force:true})}
