import {current} from './lesson-locators.mjs'
import assert from 'node:assert/strict'
import {once} from 'node:events'
import {mkdtemp,rm} from 'node:fs/promises'
import {chromium} from 'playwright-core'
import {origin,serve} from './server.mjs'

const dir=await mkdtemp('/private/tmp/caio-keyboard-')
const server=serve(dir)
let browser
try{
  await once(server,'listening')
  browser=await chromium.launch({channel:'chrome',headless:true})
  const page=await browser.newPage({viewport:{width:640,height:720}})
  page.setDefaultTimeout(8000)
  page.on('dialog',d=>d.accept())
  const key=name=>page.keyboard.press(name)
  async function reach(target){
    await target.waitFor()
    for(let i=0;i<100;i++){
      if(await target.evaluate(el=>el===document.activeElement)){
        assert.ok(await target.evaluate(el=>getComputedStyle(el).outlineStyle!=='none'))
        return
      }
      await key('Tab')
    }
    throw Error('Keyboard could not reach '+target)
  }
  async function activate(name){
    await reach(name==='Skip to study tools'?page.locator('#active-problem .skip-tools'):current(page).getByRole('button',{name,exact:true}))
    await key('Enter')
  }
  await page.goto(origin+'/#/day/05/foundations/D05.1')
  await activate('Hide timeline')
  await reach(current(page).getByLabel('Your answer',{exact:true}))
  await page.keyboard.type('Synthetic solution')
  await activate('Submit attempt')
  await activate('Review in Solution')
  assert.equal(await current(page).getByText('Compare solution',{exact:true}).count(),0)
  await activate('Surrender and reveal reference')
  await activate('Send to error log')
  await activate('Review')
  await activate('Start skill retry')
  await reach(page.getByRole('spinbutton'))
  await page.keyboard.type('44')
  await key('Enter')
  await page.getByText('Correct · Answer 44').waitFor()
  await activate('Skip to study tools')
  await activate('Backups and restore')
  await page.getByRole('dialog').waitFor()
  await key('Escape')
  assert.ok(await current(page).getByRole('button',{name:'Backups and restore'}).evaluate(el=>document.activeElement===el))
  await current(page).getByRole('button',{name:'Learn',exact:true}).click()
  await activate('Start independent retest')
  const answer=current(page).getByLabel('Your answer',{exact:true})
  assert.equal(await answer.inputValue(),'')
  await answer.fill('Independent derivation')
  await page.getByText('Saved locally',{exact:true}).first().waitFor()
  await page.reload()
  await current(page).getByText(/Independent retest ·/).waitFor()
  assert.equal(await answer.inputValue(),'Independent derivation')
  await current(page).getByRole('button',{name:'Submit attempt',exact:true}).click()
  await current(page).getByText(/Submitted .* · Unaided$/).waitFor()
  await key('Control+k')
  await page.keyboard.type('D13.1')
  await key('Enter')
  await activate('Start theory simulation')
  await reach(page.getByLabel('Answer for D13.1'))
  await page.keyboard.type('Synthetic answer')
  await activate('Submit simulation')
  await page.getByText('Synthetic answer',{exact:true}).waitFor()
  console.log('Keyboard route passed',browser.version(),page.viewportSize())
}finally{
  await browser?.close()
  await new Promise(resolve=>server.close(resolve))
  await rm(dir,{recursive:true,force:true})
}
