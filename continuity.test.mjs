import {chromium} from 'playwright-core'
import {once} from 'node:events'
import {mkdtemp,rm} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {origin,serve} from './server.mjs'
import {buildId} from './build-id.mjs'
const dir=await mkdtemp('/private/tmp/caio-continuity-')
const server=serve(dir)
let browser
try{
 await once(server,'listening')
 assert.equal((await (await fetch(origin+'/api/session')).json()).buildId,buildId)
 browser=await chromium.launch({channel:'chrome'})
 const page=await browser.newPage()
 await page.goto(origin)
 const button=name=>page.getByRole('button',{name,exact:true})
 for(const day of ['D11','D25','D27']){
  await page.locator('nav .day').filter({hasText:day}).press('Enter')
  await page.locator('#'+day+'-1').waitFor({state:'attached'})
  const show=page.locator('.day-explanations[aria-expanded=false]')
  if(await show.count())await show.click()
  const panel=page.locator('.mixed-review')
  await panel.locator(':scope > summary').click()
  for(let i=1;i<=3;i++){
   if(i>1)await panel.getByRole('button',{name:'Next case'}).click()
   for(const open of [false,true]){
    if(open)await panel.locator('details summary').click()
    await button('Notes').first().click()
    await button('Back to lesson').click()
    await panel.locator('strong').waitFor()
    assert.equal(await panel.locator('strong').innerText(),'Case '+i+' of 3')
    assert.equal(await panel.locator('details p').isVisible(),open)
   }
  }
 }
 if(process.env.CAIO_LABS){
  const session=async()=>await (await fetch(origin+'/api/session')).json()
  const {token}=await session()
  const cell=async source=>(await fetch(origin+'/api/python',{method:'POST',headers:{origin,'x-caio-token':token,'content-type':'application/json'},body:JSON.stringify({action:'cell',project:'D05.2',mode:'quick',source})})).json()
  assert.equal((await cell('probe_state=42')).status,'ok')
  assert.ok((await session()).liveNotebook)
  await page.locator('nav .day').filter({hasText:'D02'}).press('Enter')
  const demo=page.locator('#D02-2 .chapter-demo')
  await demo.locator('summary').first().click()
  const run=demo.getByRole('button',{name:'Run example'})
  page.once('dialog',d=>d.dismiss())
  await run.click()
  await demo.getByText(/Notebook variables preserved/).waitFor()
  assert.equal((await cell('print(probe_state)')).output.trim(),'42')
  page.once('dialog',d=>d.accept())
  await run.click()
  await demo.locator('[aria-live] pre').waitFor({timeout:180000})
  assert.equal((await session()).liveNotebook,null)
  console.log('Demo cancellation preserved live state and explicit approval restarted Python')
 }
 console.log('All nine mixed cases retain the correct decision and disclosure through Notes')
}finally{await browser?.close();server.close();await rm(dir,{recursive:true,force:true})}
