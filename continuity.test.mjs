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
 console.log('All nine mixed cases retain the correct decision and disclosure through Notes')
}finally{await browser?.close();server.close();await rm(dir,{recursive:true,force:true})}
