import {current} from './lesson-locators.mjs'
import assert from 'node:assert/strict'
import {once} from 'node:events'
import {mkdir,mkdtemp,rm,writeFile} from 'node:fs/promises'
import {chromium} from 'playwright-core'
import {origin,serve} from './server.mjs'

const dir=await mkdtemp('/private/tmp/caio-navigation-')
const server=serve(dir)
let browser
try{
  await once(server,'listening')
  browser=await chromium.launch({channel:'chrome',headless:true})
  const page=await browser.newPage()
  page.setDefaultTimeout(10000)
  const button=name=>current(page).getByRole('button',{name,exact:true})
  const click=name=>button(name).click()
  const score=current(page).getByLabel('Score',{exact:true})
  const check=async()=>{
    await page.waitForURL('**/D03.2')
    assert.equal(await score.inputValue(),'6/5')
  }
  await page.goto(origin+'/#/day/05/foundations/D05.1')
  await page.locator('.daily-lesson').waitFor()
  assert.deepEqual(await page.locator('header .tabs button').allTextContents(),['Learn','Notes'])
  assert.deepEqual(await page.locator('[data-step]').evaluateAll(nodes=>nodes.map(n=>n.dataset.step)),
    ['D05.1','D05.P1','D05.P5','D05.2','D05.P2','D05.P3','D05.P6','D05.3','D05.4','D05.5','D05.P4'])
  await current(page).getByLabel('Your answer',{exact:true}).fill('My shape calculation')
  assert.equal(await page.locator('main .tabs').count(),0)
  assert.equal(await page.locator('.day-order,.chapter-outline,details.chapter').count(),0)
  assert.equal(await page.locator('.daily-lesson [data-question]').count(),11)
  assert.equal(await page.locator('.daily-lesson .assessment').count(),11)
  assert.equal(await page.locator('.daily-lesson .runner').count(),4)
  assert.match(await page.locator('footer .next').getAttribute('href'),/D06.1$/)
  const second=page.locator('[data-step="D05.2"]')
  const stable=await page.locator('[data-step="D05.1"] textarea').first().elementHandle()
  await second.getByLabel('main.py',{exact:true}).click()
  assert.equal(await stable.evaluate(node=>node.isConnected),true)
  await page.waitForURL('**/D05.2')
  const code=current(page).getByLabel('main.py',{exact:true})
  await code.fill('if True:\n    x =')
  await current(page).locator('.runner .syntax-error').first().waitFor()
  await current(page).locator('.runner .python-warning').filter({hasText:'line 2'}).waitFor()
  await code.fill('print(42)')
  await current(page).locator('.runner .tok-number').filter({hasText:'42'}).waitFor()
  assert.equal(await current(page).locator('.runner .syntax-error').count(),0)
  await current(page).getByLabel('Your answer',{exact:true}).fill('My report')
  await click('Submit attempt')
  await click('Review in Solution')
  await page.getByText('My report',{exact:true}).first().waitFor()
  assert.equal(await current(page).locator('.runner').count(),1)
  assert.ok(await current(page).locator('.runner').evaluate(node=>
    !!(node.closest('article').querySelector('[data-block=prompt]').compareDocumentPosition(node)&Node.DOCUMENT_POSITION_FOLLOWING)
    &&!!(node.compareDocumentPosition(node.closest('article').querySelector('.assessment'))&Node.DOCUMENT_POSITION_FOLLOWING)))
  await click('Notes')
  assert.equal(await page.locator('.runner,.day-step,.assessment').count(),0)
  await page.getByLabel('Search notebook').fill('Build one shared model')
  await page.locator('.notebook .result').filter({hasText:'D05.2'}).waitFor()
  await page.getByLabel('Search notebook').fill('D27.1')
  await page.locator('.notebook .result').filter({hasText:'D27.1'}).first().waitFor()
  await click('Learn')
  assert.equal(await current(page).getByLabel('main.py',{exact:true}).inputValue(),'print(42)')
  assert.equal(await page.locator('[data-step="D05.1"]').getByLabel('Your answer').inputValue(),'My shape calculation')
  await page.locator('nav a.day').filter({hasText:'D03'}).click()
  assert.equal(await page.locator('nav a').count(),27)
  await page.locator('[data-step="D03.2"] input').first().click()
  const expression=current(page).locator('[data-block=prompt] .lesson-math').filter({has:page.locator('math')}).first()
  await expression.waitFor()
  assert.equal(await expression.evaluate(el=>getComputedStyle(el).overflowY),'hidden')
  await expression.evaluate(node=>{
    const range=document.createRange()
    range.selectNode(node)
    const selection=getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
  })
  await click('Add to notes')
  await current(page).locator('[data-block=prompt] mark').waitFor()
  await score.fill('6/5')
  await click('Review')
  await click('Log an ungraded mistake')
  await click('Home')
  await current(page).getByRole('button',{name:/Resume D03.2/}).click()
  await check()
  await click('Notes')
  await page.getByLabel('Search notebook').fill('D04.1')
  await page.locator('.notebook .result').filter({hasText:'D04.1'}).first().click()
  await page.waitForURL('**/D04.1')
  // Opening a page focuses the notebook on the next animation frame.
  await page.getByText('D04.1 · Notebook',{exact:true}).waitFor()
  await page.locator('.notebook:focus').waitFor()
  await page.getByLabel('Search notebook').fill('D03.2')
  await page.locator('.notebook .result').filter({hasText:'D03.2'}).first().click()
  await page.waitForURL('**/D03.2')
  await click('Back to lesson')
  await check()
  await page.locator('nav a.day').filter({hasText:'D04'}).click()
  await page.locator('.queue button').filter({hasText:'D03.2'}).click()
  await page.locator('.entry:focus').waitFor()
  await click('Back to lesson')
  await check()
  await page.keyboard.press('Control+k')
  await page.getByLabel('Search problems').fill('D03.2')
  await page.keyboard.press('Enter')
  await check()
  for(const width of [390,1440]){
    await page.setViewportSize({width,height:850})
    await click('Home')
    assert.equal(await page.getByRole('dialog',{name:'Study overview'}).getByRole('progressbar',{name:/./}).count(),5)
    await page.keyboard.press('Escape')
    const outline=page.getByText('Lesson outline',{exact:true})
    await outline.click()
    await click('Question')
    await outline.click()
    await click('Math scratchpad')
    const work=page.getByLabel('Working for D03.2')
    await work.fill('Typed calculation')
    if(width>1100){
      const slider=page.getByRole('slider',{name:'Panel width',exact:true})
      const initial=(await work.boundingBox()).width
      await slider.press('End')
      assert.ok((await work.boundingBox()).width>initial)
    }
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
    await click('Math scratchpad')
  }
  await page.getByText('Saved locally').waitFor()
  await page.reload()
  assert.equal(await current(page).locator('[data-block=prompt] mark').textContent(),'w=Σα_i y_i x_i')
  await check()
  await click('Math scratchpad')
  assert.equal(await page.getByLabel('Working for D03.2').inputValue(),'Typed calculation')
  const ratios=await page.evaluate(()=>{
    const luminance=css=>{
      const [r,g,b]=css.match(/\d+/g).map(Number).map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4)
      return .2126*r+.7152*g+.0722*b
    }
    return ['article','textarea','.tabs button[aria-pressed=true]','.controls button:first-of-type','.scratch'].map(selector=>{
      const el=document.querySelector(selector)
      let parent=el
      while(getComputedStyle(parent).backgroundColor==='rgba(0, 0, 0, 0)') parent=parent.parentElement
      const fg=luminance(getComputedStyle(el).color),bg=luminance(getComputedStyle(parent).backgroundColor)
      return (Math.max(fg,bg)+.05)/(Math.min(fg,bg)+.05)
    })
  })
  console.log('Text contrast',ratios)
  assert.ok(ratios.every(r=>r>=4.5))
  await click('Math scratchpad')
  await click('Notes')
  await page.locator('.notebook input[type=file]').setInputFiles({name:'invalid.txt',mimeType:'text/plain',buffer:Buffer.from('x')})
  await page.locator('.notebook').getByRole('alert').filter({hasText:'Choose a PNG'}).waitFor()
  // Chromium stores zoom as an exponent of 1.2. Restrict preferences to this disposable profile.
  const profile=dir+'/zoom'
  const zoom=Math.log(2)/Math.log(1.2)
  await mkdir(profile+'/Default',{recursive:true})
  await writeFile(profile+'/Default/Preferences',JSON.stringify({partition:{
    default_zoom_level:{x:zoom,0:zoom},per_host_zoom_levels:{x:{'127.0.0.1':zoom},0:{'127.0.0.1':zoom}}
  }}))
  const zoomed=await chromium.launchPersistentContext(profile,{channel:'chrome',viewport:null,
    args:['--window-size=1280,900','--force-device-scale-factor=1']})
  try{
    const tab=zoomed.pages()[0]
    await tab.goto(origin+'/#/day/03/build/D03.2')
    await tab.locator('#active-problem article').waitFor()
    assert.ok(await tab.evaluate(()=>Math.abs(devicePixelRatio-2)<.01&&document.documentElement.scrollWidth<=innerWidth+1))
  }finally{await zoomed.close()}
  console.log('D03.2 routes, draft recovery, outline, phase names and responsive scratchpad passed')
}finally{
  await browser?.close()
  await new Promise(resolve=>server.close(resolve))
  await rm(dir,{recursive:true,force:true})
}
