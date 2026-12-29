import {chromium} from 'playwright-core'
import {once} from 'node:events'
import {mkdtemp,rm} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {origin,serve} from './server.mjs'
const dir=await mkdtemp('/private/tmp/caio-hub-')
const server=serve(dir)
let browser
try{
 await once(server,'listening')
 browser=await chromium.launch({channel:'chrome'})
 const page=await browser.newPage({viewport:{width:410,height:780}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.goto(origin)
 const hub=page.locator('dialog.practice-hub')
 const click=name=>page.getByRole('button',{name,exact:true}).first().click()
 await click('Practice hub')
 await click('Mixed set')
 assert.equal(await hub.locator('section').count(),3)
 assert.equal(await hub.locator('h3').allTextContents().then(a=>a.join(' ')),'Question 1 Question 2 Question 3')
 assert.doesNotMatch(await hub.innerText(),/Reference solution|D\d\d\./)
 await hub.getByLabel('Your response').first().fill('Saved answer')
 for(const input of await hub.getByLabel('Why this approach?').all())await input.fill('Test an invariant')
 await hub.getByText('Saved locally',{exact:true}).waitFor()
 await page.reload()
 await click('Practice hub')
 await click('Resume set 1')
 assert.equal(await hub.getByLabel('Your response').first().inputValue(),'Saved answer')
 await hub.getByLabel('Your response').last().fill('7')
 await hub.getByLabel('Python response').fill('print(6*7)')
 if(process.env.CAIO_LABS){
  await click('Run scratch code')
  await hub.getByText('42',{exact:true}).waitFor({timeout:180000})
 }
 await click('Submit and reveal all three')
 await hub.getByLabel('Self-check for question 1').selectOption('Transfer')
 await hub.getByLabel('Self-check for question 2').selectOption('Review')
 await hub.getByLabel('Error category').selectOption('Arithmetic')
 assert.equal(await hub.getByText('Reference solution',{exact:true}).count(),3)
 assert.ok(await hub.evaluate(d=>d.scrollWidth<=d.clientWidth+1))
 await click('Practice overview')
 await hub.getByText(/Patterns in unresolved/).click()
 await hub.getByText(/Arithmetic · 1/).waitFor()
 await click('One coding problem')
 assert.equal(await hub.locator('section').count(),1)
 if(process.env.CAIO_LABS){
   await hub.getByLabel('Python response').fill(`from pathlib import Path
Path("submission.csv").write_text("ID,target\\n"+"".join(f"{i:03},ok\\n" for i in range(30)))`)
   await click('Run scratch code')
   await hub.getByText('View submission.csv',{exact:true}).click()
   await hub.getByText('000',{exact:true}).waitFor()
   await click('Next rows')
   await hub.getByText('029',{exact:true}).waitFor()
   await hub.getByLabel('Find an ID or value').fill('012')
   await hub.getByText('012',{exact:true}).waitFor()
 }
 await click('Close practice')
 for(const [day,answers] of Object.entries({D06:[1,0],D08:[0,1],D10:[0,2,1],D14:[1,0],D24:[1,1]})){
  await page.locator('nav .day').filter({hasText:day}).press('Enter')
  const lab=page.locator('#'+day+'-'+(['D06','D08'].includes(day)?1:2)+' .decision-lab')
  await lab.locator('summary').click()
  for(const i of answers){
    await lab.locator('.controls button').nth((i+1)%3).click()
    assert.ok(await lab.locator('button').last().isDisabled())
    await lab.locator('.controls button').nth(i).click()
    await lab.locator('button').last().click()
  }
 }
 for(const [anchor,answers] of Object.entries({'D09-2':[1, 0],'D16-1':[2, 1],'D18-2':[1, 0, 2],'D20-1':[1, 2],'D04-1':[1,0,1],'D06-2':[1,2,0],'D07-1':[0,1],'D08-2':[1,1,1],'D09-1':[1,2,0],'D14-3':[1,1],'D21-1':[1,0],'D21-2':[1,2],'D22-1':[0,1,1]})){
   await page.locator('nav .day').filter({hasText:anchor.slice(0,3)}).press('Enter')
   const lab=page.locator('#'+anchor+' .decision-lab')
   await lab.locator('summary').click()
   for(const answer of answers){
     await lab.locator('.controls button').nth(answer).click()
     await lab.locator('button').last().click()
   }
 }
 assert.deepEqual(errors,[])
 console.log('Draft reload, hidden answers, transfer, error categories and CSV preview and changed decisions passed')
}finally{await browser?.close();server.close();await rm(dir,{recursive:true,force:true})}
