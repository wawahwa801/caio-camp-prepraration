import assert from 'node:assert/strict'
import {mkdtemp,rm,readFile} from 'node:fs/promises'
import {once} from 'node:events'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {chromium} from 'playwright-core'
import {serve,origin} from './server.mjs'

const units=JSON.parse(await readFile('src/curriculum/inventory.json'))
const dir=await mkdtemp(join(tmpdir(),'caio-flow-'))
const server=serve(dir)
let browser
try{
 await once(server,'listening')
 browser=await chromium.launch({channel:'chrome'})
 const p=await browser.newPage({viewport:{width:390,height:844}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.route('**/*',r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort())
 await p.goto(origin)
 await p.waitForURL('**/D01.1')
 const all=[]
 for(const [day,{blocks}] of Object.entries(units)){
   await p.locator('nav a.day').filter({hasText:day}).click()
   await p.locator('#'+blocks[0].anchor).waitFor({state:'attached'})
   const toggle=p.locator('.day-explanations[aria-expanded=false]')
   if(await toggle.count())await toggle.click()
   await p.locator('#'+blocks[0].anchor).waitFor()
   await p.evaluate(()=>document.fonts.ready)
   for(const b of blocks){
     const section=p.locator('#'+b.anchor)
     const stats=await section.evaluate(el=>{
       const visible=n=>n.getClientRects().length>0
       const texts=Array.from(el.querySelectorAll('p')).filter(visible)
       const words=n=>n.innerText.trim().split(/\s+/).length
       const figures=[...el.querySelectorAll('figure')].filter(visible)
       const open=Array.from(el.querySelectorAll('.prerequisite,.practice-check,.independent,.mixed-review,.priority-unit,.chapter-demo,.prediction.reasoning')).filter(x=>x.open)
       const headings=Array.from(el.querySelectorAll(':scope>h4'))
       return {anchor:el.id,words:texts.reduce((n,t)=>n+words(t),0),longest:Math.max(...texts.map(words)),figures:figures.length,
         headings:headings.length,unfinished:headings.some(h=>h.nextElementSibling?.tagName!=='P'),
         revealed:open.map(x=>x.className),overflow:el.scrollWidth-el.clientWidth,
         errors:el.querySelectorAll('.katex-error').length,
         unparsed:texts.filter(t=>/\$[a-zA-Z\\]|^undefined$|\[object Object\]|\bNaN\b/.test(t.innerText)).map(t=>t.innerText.slice(0,70))}
     })
     console.log(JSON.stringify(stats))
     all.push(stats)
     const mixed=section.locator('.mixed-review')
     if(await mixed.count()){
       await mixed.locator(':scope > summary').press('Enter')
       await mixed.locator('details summary').press('Enter')
       assert.ok(await mixed.evaluate(n=>n.scrollWidth<=n.clientWidth+1))
     }
   }
 }
 assert.equal(all.length,58)
 assert.deepEqual(all.filter(x=>x.overflow>1||x.revealed.length||x.errors||x.unfinished||x.unparsed.length),[])
 assert.deepEqual(errors,[])
}finally{
 await browser?.close()
 server.close()
 await rm(dir,{recursive:true,force:true})
}
