import assert from 'node:assert/strict'
import {mkdtemp,rm} from 'node:fs/promises'
import {once} from 'node:events'
import {chromium} from 'playwright-core'
import {serve,origin} from './server.mjs'

const dir=await mkdtemp('/private/tmp/caio-passages-')
const server=serve(dir)
await once(server,'listening')
const browser=await chromium.launch({channel:'chrome'})
try{
 const p=await browser.newPage({viewport:{width:390,height:800}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.route('**/*',r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort())
 await p.goto(origin)
 await p.locator('.day-explanations[aria-expanded=false]').first().click()
 const clip=p.locator('.chapter-clip')
 for(const id of ['D01-1-passage-text-0','D01-1-passage-practice','D01-1-passage-example']){
   if(id.endsWith('example'))await p.locator('#D01-1 .worked-skip').click()
   const text=p.locator('#'+id)
   await text.evaluate(el=>{
     const r=document.createRange()
     r.selectNodeContents(el)
     const sel=getSelection()
     sel.removeAllRanges()
     sel.addRange(r)
   })
   await clip.getByRole('button',{name:'Add to notes'}).click()
   await text.locator('mark').first().waitFor()
   await p.getByText('Saved locally',{exact:true}).first().waitFor()
 }
 await p.reload()
 await p.locator('header').getByRole('button',{name:'Notes',exact:true}).first().click()
 const highlights=p.locator('.concept-sheet .entry')
 await highlights.nth(2).waitFor()
 await highlights.filter({hasText:'D01-1-example'}).getByText('Jump to source').click()
 await p.locator('#D01-1-passage-example mark').first().waitFor()
 for(const id of ['D01-1-passage-text-0','D01-1-passage-bridge','D01-1-passage-predict','D01-box-D01.1-explanation','D01-box-D01.1-example']){
   const query=await p.locator('[id="'+id+'"]').evaluate(el=>el.innerText.trim().split(/\s+/).slice(0,7).join(' '))
   await p.keyboard.press('Meta+k')
   await p.getByLabel('Search problems').fill(query)
   await p.locator('dialog[open] .search-extra').first().click()
   await p.waitForFunction(id=>document.activeElement?.id===id,id)
 }
 await p.keyboard.press('Meta+k')
 await p.getByLabel('Search problems').fill('Odds of 3 mean three favorable cases')
 const subject=p.locator('dialog[open] select[aria-label=Subject]')
 await subject.selectOption({label:'Kernels and SVMs'})
 assert.equal(await p.locator('dialog[open] .search-extra').count(),0)
 await subject.selectOption({label:'Bayes and conditioning'})
 assert.ok(await p.locator('dialog[open] .search-extra').count())
 await p.locator('dialog[open] .search-extra').first().click()
 await p.waitForFunction(()=>document.activeElement?.id==='D04-box-D04.P1-example')
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 assert.deepEqual(errors,[])
 console.log('Chapter clips, restart, worked step return, precise search and collapsed cross-day example passed')
}finally{await browser.close();server.close();await rm(dir,{recursive:true,force:true})}
