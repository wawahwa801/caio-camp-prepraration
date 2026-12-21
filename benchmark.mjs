import {chromium} from 'playwright-core'
import {serve,origin} from './server.mjs'
import {mkdtemp,rm} from 'node:fs/promises'
import {once} from 'node:events'
for(let i=0;i<3;i++){
 const dir=await mkdtemp('/private/tmp/cold-bc-')
 let t=performance.now()
 const server=serve(dir)
 await once(server,'listening')
 const browser=await chromium.launch({channel:'chrome',headless:true})
 try{
  const page=await browser.newPage()
  await page.route('**/*',r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort())
  await page.goto(origin)
  const answer=page.locator('#active-problem').getByLabel('Your answer',{exact:true})
  await answer.waitFor()
  const elapsed=()=>{const n=performance.now()-t;t=performance.now();return Math.round(n)}
  const launch=elapsed()
  await answer.fill('sample only')
  const edit=elapsed()
  const click=name=>page.getByRole('button',{name,exact:true}).first().click()
  await click('Notes')
  await page.getByLabel('Search notebook').waitFor()
  const notes=elapsed()
  await click('Syllabus')
  await page.locator('dialog.syllabus').waitFor()
  const syllabus=elapsed()
  await click('Complete syllabus')
  await page.locator('[data-topic="346"]').waitFor({state:'attached'})
  console.log({launch,edit,notes,syllabus,directory:elapsed()})
 }finally{await browser.close();server.close();await rm(dir,{recursive:true,force:true})}
}
