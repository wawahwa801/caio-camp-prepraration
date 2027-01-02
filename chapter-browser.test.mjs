const sourceText=el=>{
  const copy=el.cloneNode(true)
  for(const math of copy.querySelectorAll('.lesson-math'))math.replaceWith(math.dataset.source)
  return copy.textContent
}
import {current} from './lesson-locators.mjs'
import assert from 'node:assert/strict'
import {chromium} from 'playwright-core'
import {once} from 'node:events'
import {mkdtemp,rm} from 'node:fs/promises'
import {origin,serve} from './server.mjs'
import './chapters.mjs'
import {readFileSync} from 'node:fs'
const readiness=JSON.parse(readFileSync('src/curriculum/readiness.json'))
const cases=JSON.parse(readFileSync("src/curriculum/mastery.json"))
const chapters=JSON.parse(readFileSync('src/curriculum/inventory.json'))

const dir=await mkdtemp('/private/tmp/caio-chapters-')
const server=serve(dir)
let browser
try{
  await once(server,'listening')
  browser=await chromium.launch({channel:'chrome',headless:true})
  const page=await browser.newPage({viewport:{width:640,height:740}})
  page.setDefaultTimeout(10000)
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.route('**/*',route=>{
    const req=route.request()
    if(!req.url().startsWith(origin+'/')) return route.abort()
    if(req.url().endsWith('/api/python')&&req.postDataJSON().action==='review'){
      errors.push('Unexpected model request')
      return route.abort()
    }
    return route.continue()
  })
  await page.goto(origin)
  await current(page).getByRole('button',{name:'Choose day'}).click()
  await page.getByLabel('Study day').selectOption('D18')
  await page.getByLabel('Study budget').selectOption('90')
  await page.locator('.planner').getByText('90 of 90',{exact:false}).waitFor()
  await page.keyboard.press('Escape')
  await page.getByText('Saved locally',{exact:true}).waitFor()
  await page.reload()
  await current(page).getByRole('button',{name:'Choose day'}).click()
  await page.getByLabel('Study day').selectOption('D18')
  assert.equal(await page.getByLabel('Study budget').inputValue(),'90')
  await page.keyboard.press('Escape')
  await page.keyboard.press('Control+k')
  await page.getByLabel('Search problems').fill('Soften the assignment')
  await page.locator('.result').filter({hasText:'D14.2'}).click()
  await page.locator('[id="D14-2"] math').first().waitFor()
  await page.locator('#D14-3 > h2').focus()
  assert.equal(await page.evaluate(()=>document.activeElement.parentElement.id),'D14-3')
  assert.equal(await page.locator('#D14-3 .cluster-plots svg').count(),3)
  assert.equal(await page.locator('.chapter .katex-error').count(),0)
  assert.equal(await page.locator('.chapter').evaluateAll(nodes=>nodes.every(n=>n.scrollWidth<=n.clientWidth+1)),true)
  await page.locator('nav .day').filter({hasText:'D05'}).click()
  await page.locator('#D05-3 > h2').waitFor()
  await page.locator('[id="D05-3"]').getByText('Python demonstration').click()
  assert.match(await page.locator('[id="D05-3"] .chapter-demo textarea').inputValue(),/torch.load/)
  const click=name=>current(page).getByRole('button',{name,exact:true}).click()
  await page.keyboard.press('Control+k')
  await page.getByLabel('Search problems').fill('Separate two classes')
  await page.locator('.result').filter({hasText:'Separate two classes'}).click()
  await page.locator('#D03-1 > :focus').waitFor()
  const dayLink=id=>page.locator('nav .day').filter({hasText:id})
  const visit=async day=>{
    await dayLink(day).press('Enter')
    await page.locator('#'+day+'-1').waitFor({state:'attached'})
    const toggle=page.locator('.day-explanations[aria-expanded=false]')
    if(await toggle.count()){
      assert.equal(await page.locator('.chapter:visible').count(),0)
      assert.equal(await page.locator('.recall').count(),0)
      assert.ok(await page.locator('[data-question]:visible').count()>0)
      await toggle.click()
    }
  }
  await page.setViewportSize({width:1280,height:900})
  await page.evaluate(()=>document.documentElement.style.zoom='2')
  const outputs={
    'D02-2':/Slope -2\.0[\s\S]*New weight 1\.5[\s\S]*Loss before and after 1\.0 0\.25/,
    'D06-1':/route__x1_bus[\s\S]*3\.\s+0\.\s+0\.[\s\S]*100\.\s+0\.\s+1\./,
    'D17-1':/Parameters 224[\s\S]*After filter \[2, 8, 8, 8\][\s\S]*After pooling \[2, 8, 4, 4\]/,
    'D18-1':/P\(positive\) \[0\.5 0\.5\][\s\S]*P\(positive\) \[0\.599 0\.401\]/,
    'D05-3':/torch.Size.*2, 10.*reloaded logits match/,'D10-2':/By hand -0.5493[\s\S]*Finite difference -0.5493[\s\S]*Autograd -0.5493/,'D14-3':/DBSCAN.*80.*80/,
    'D15-1':/4.0, 5/,'D16-2':/0.01418/,'D21-1':/0.72727/,
    'D22-1':/None/,'D24-1':/4\.\][\s\S]*3\./
  }
  assert.deepEqual(Object.keys(outputs).sort(),Object.keys(JSON.parse(readFileSync('src/curriculum/demos.json'))).sort())
  const controls={
    'D02-1':['Add 0.10 per km','2.89'],'D03-2':['Add x²','height 4'],
    'D05-3':['Epoch 3','risen by 0.05'],'D06-2':['Round 2','A and C'],
    'D14-4':['Vertical','20%'],
    'D02-2':['η = 1.5','loss is 4'],'D03-1':['x₁ = 0.75','slack = 1.5'],
    'D04-1':['Quiet','4 belong to A'],'D09-1':['≥ 0.1','2 false positives'],
    'D14-1':['Update 1','Point 3 now belongs'],'D15-1':['Sweep 2','0.8 × 5 = 4'],
    'D20-2':['Right of both','This gives (0, 0)']
  }
  let diagrams=0
  const explorers={
    'D03-2':['Multiplier α','End','Lower bound = 0'],
    'D05-1':['Remove the singleton axis',null,'mean square = 0'],
    'D18-2':['Mask future token',null,'Output = 2'],
    'D21-2':['Signal probability p','Home','First posterior = 0'],
    'D10-1':['Use both hidden units',null,'All four corners'],
    'D14-1':['Update','End','distances = 40'],
    'D10-2':['Input weight w₁','Home','closes the ReLU'],
    'D14-2':['Observation x','Home','0.8808'],
    'D14-3':['Radius ε','End','core = 4'],
    'D16-2':['Midpoint x','End','slope = 1'],
    'D20-1':['Candidate rules M','End','100000 fixed'],
    'D24-1':['Key width d','Home','≈ 4.6']
  }
  for(const [day,{blocks}] of Object.entries(chapters)){
    await visit(day)
    if(day==='D18')assert.match(await page.locator('main > h3').first().innerText(),/90 min$/i)
    assert.equal(await page.locator('.competition-tools').count(),day>='D19'?1:0,day)
    const expected=await page.locator('[data-step]:not(.lesson-extension [data-step])').evaluateAll(list=>list.map(el=>el.dataset.step))
    const required=page.locator('.required-list')
    assert.deepEqual(await required.locator('button span').evaluateAll(list=>list.map(el=>el.textContent.split(' ')[0])),expected,day)
    if(day==='D18')assert.equal(await required.locator('button small').filter({hasText:'Deferred'}).count(),2)
    await page.getByLabel('Jump within this day').selectOption('checkpoint')
    await page.locator('#day-checkpoint:focus').waitFor()
    const recall=page.locator('.recall')
    const choices=recall.locator('[aria-pressed]')
    assert.equal(await recall.locator('[role=status]').textContent(),'')
    for(const choice of await choices.all())await choice.press('Enter')
    assert.equal(await choices.count(),2)
    assert.ok((await recall.locator('[role=status]').textContent()).length>50)
    const revisit=recall.getByRole('button',{name:/Revisit ·/})
    const label=await revisit.textContent()
    const topic=blocks.find(b=>'Revisit · '+b.title===label)
    await revisit.press('Enter')
    await page.locator('#'+topic.anchor+' > h2:focus').waitFor()
    await recall.getByRole('button',{name:'Try again'}).press('Enter')
    assert.equal(await recall.locator('[role=status]').textContent(),'')
    const rendered=await page.locator('.chapter,[data-step]').evaluateAll(nodes=>nodes.map(el=>el.dataset.step||el.id))
    assert.deepEqual(rendered,blocks.flatMap(b=>[b.anchor,...b.problems]),day)
    for(const b of blocks){
      const section=page.locator('#'+b.anchor)
      assert.equal(await section.evaluate(el=>el.tagName),'SECTION')
      const ids=await section.locator('[id]').evaluateAll(nodes=>nodes.map(el=>el.id))
      assert.equal(new Set(ids).size,ids.length,b.anchor+' duplicate control ID')
      await section.locator(':scope > p').first().waitFor()
      const entry=section.locator('.prerequisite')
      const start=entry.locator(':scope > summary')
      await start.press('Enter')
      assert.equal(await entry.locator(':scope > p').evaluate(sourceText),readiness[b.anchor].question)
      assert.ok(!await entry.locator('details p').isVisible())
      await entry.locator('details summary').press('Enter')
      assert.equal(await entry.locator('details p').evaluate(sourceText),readiness[b.anchor].reason)
      assert.ok(await entry.evaluate(el=>el.scrollWidth<=el.clientWidth+1))
      await start.press('Enter')
      if(b.anchor==='D03-2')assert.equal(await section.locator('figure math mtd').first().isVisible(),false)
      const intro=section.locator('.topic-intro')
      assert.equal(await intro.locator('h3').evaluate(sourceText),b.introduction.heading)
      assert.equal(await intro.locator(':scope > p').count(),3)
      const answer=intro.locator('details p')
      assert.equal(await answer.isVisible(),false)
      await intro.locator('summary').press('Enter')
      assert.equal(await answer.evaluate(el=>{
        const copy=el.cloneNode(true)
        for(const math of copy.querySelectorAll('.lesson-math')) math.replaceWith(math.dataset.source)
        return copy.textContent
      }),b.introduction.answer)
      assert.ok(await answer.isVisible())
      await intro.locator('summary').press('Enter')
      const independent=section.locator('.independent')
      const cards=cases[b.anchor]??[]
      assert.equal(await independent.count(),cards.length)
      for(const [i,card] of cards.entries()){
        const panel=independent.nth(i)
        await panel.locator(':scope > summary').press('Enter')
        assert.equal(await panel.locator(':scope > p').innerText(),card.prompt)
        for(const [j,text] of [card.hint,card.answer].entries()){
          const part=panel.locator('details').nth(j)
          assert.equal(await part.locator('p').isVisible(),false)
          await part.locator('summary').press('Enter')
          assert.equal(await part.locator('p').innerText(),text)
          assert.ok(await part.locator('p').isVisible())
        }
        assert.ok(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth+1),b.anchor)
      }
      if(['D11-2','D25-2','D27-2'].includes(b.anchor)){
        const panel=section.locator('.mixed-review')
        await panel.locator(':scope > summary').press('Enter')
        const answers=new Set()
        for(let i=1;i<=3;i++){
          assert.equal(await panel.locator('strong').innerText(),'Case '+i+' of 3')
          const check=panel.locator('details')
          assert.equal(await check.locator('p').isVisible(),false)
          await check.locator('summary').press('Enter')
          answers.add(await check.locator('p').innerText())
          await panel.getByRole('button',{name:i===3?'Start again':'Next case',exact:true}).press('Enter')
        }
        assert.equal(answers.size,3)
        assert.equal(await panel.locator('strong').innerText(),'Case 1 of 3')
        assert.ok(!await panel.locator('details p').isVisible())
      }
      const paragraphs=await section.locator(':scope > p').allInnerTexts()
      assert.equal(paragraphs.length,b.lesson.split('\n\n').length+2,b.anchor)
      assert.equal(await section.locator(':scope > h3').evaluate(sourceText),b.heading)
      const check=section.locator('.practice-check')
      const hint=section.locator('.practice-hint')
      assert.equal(await hint.locator('p').isVisible(),false,b.anchor)
      await hint.locator('summary').press('Enter')
      assert.equal(await hint.locator('p').innerText(),b.practiceHint,b.anchor)
      assert.equal(await check.locator('p').isVisible(),false,b.anchor)
      await hint.locator('summary').press('Enter')
      await check.locator('summary').press('Enter')
      assert.equal(await hint.locator('p').isVisible(),false,b.anchor)
      assert.ok(await check.locator('p').isVisible(),b.anchor)
      assert.doesNotMatch(await check.innerText(),/\$|undefined|NaN/)
      assert.ok(paragraphs.every(p=>p.trim().length>25),b.anchor)
      assert.equal(await section.locator('.katex-error').count(),0)
      assert.ok(await section.evaluate(node=>node.scrollWidth<=node.clientWidth+1),b.anchor)
      if(explorers[b.anchor]){
        const [name,key,expected]=explorers[b.anchor]
        const panel=section.locator('.explorer')
        assert.ok(await panel.locator('svg').evaluate(svg=>{
          const box=svg.getBoundingClientRect()
          return Array.from(svg.querySelectorAll('text')).every(item=>{
            const rect=item.getBoundingClientRect()
            return rect.left>=box.left-1&&rect.right<=box.right+1&&rect.top>=box.top-1&&rect.bottom<=box.bottom+1
          })
        }),b.anchor+' explorer bounds')
        const original=await panel.locator('figcaption').innerText()
        if(key)await panel.getByRole('slider',{name,exact:true}).press(key)
        else await panel.getByRole('button',{name,exact:true}).click()
        assert.ok((await panel.locator('figcaption').innerText()).includes(expected),b.anchor)
        if(b.anchor==='D14-1'){
          await panel.getByRole('button',{name:'Start with stacked centres'}).click()
          await panel.getByRole('slider',{name:'Update'}).press('End')
          assert.match(await panel.locator('figcaption').innerText(),/distances = 80/)
        }
        await panel.getByRole('button',{name:'Reset',exact:true}).click()
        assert.equal(await panel.locator('figcaption').innerText(),original)
        delete explorers[b.anchor]
      }
      const figure=section.locator('.lesson-diagram')
      if(await figure.count()){
        diagrams++
        const svg=figure.locator('svg[role=img][aria-label]')
        assert.ok(await svg.evaluate(el=>{
          const box=el.getBoundingClientRect()
          return box.width>0 && [...el.querySelectorAll('text')].every(t=>{
            const r=t.getBoundingClientRect()
            return r.left>=box.left-1 && r.right<=box.right+1 && r.top>=box.top-1 && r.bottom<=box.bottom+1
          })
        }),b.anchor+' diagram bounds')
        if(controls[b.anchor]){
          const [name,result]=controls[b.anchor]
          const before=await svg.innerHTML()
          const button=figure.getByRole('button',{name,exact:true})
          await button.press('Enter')
          assert.equal(await button.getAttribute('aria-pressed'),'true')
          assert.notEqual(await svg.innerHTML(),before)
          assert.ok((await figure.locator('figcaption').innerText()).includes(result),b.anchor)
          delete controls[b.anchor]
        }
      }
      if(b.anchor==='D03-2'){
        assert.equal(await section.locator('figure math mtd').count(),9)
        assert.equal(await section.locator('figure math mtd').nth(4).textContent(),'1')
      }
      const traceChecks={
        'D03-3':['0.3679','0.0183'],'D04-2':['6.75','2/3'],'D07-2':['Animal(Pip)','Empty clause □'],
        'D15-2':['2.5','1.75'],'D22-1':['Defer to limit 3']
      }
      for(const expected of traceChecks[b.anchor]??[]){
        const cells=await section.locator('.table-scroll td').allTextContents()
        assert.ok(cells.includes(expected),b.anchor+' '+expected)
      }
      if(b.anchor==='D08-1')assert.equal(await section.locator('tbody tr').count(),3)
      if(b.anchor==='D10-1')assert.match(await section.locator('.lesson-diagram figcaption').innerText(),/shared/)
      if(b.anchor==='D17-1'){
        await section.locator('input[type=range]').press('ArrowRight')
        assert.match(await section.locator('output').innerText(),/-2/)
      }
      if(b.anchor==='D24-1')assert.deepEqual(await section.locator('td').allTextContents(),['0.25','0.75','0.5','0.5'])
      if(outputs[b.anchor]&&process.env.CAIO_LABS){
        await page.evaluate(()=>document.documentElement.style.zoom='1')
        const demo=section.locator('.chapter-demo')
        if(!await demo.evaluate(el=>el.open))await demo.locator('summary').first().click()
        await demo.getByPlaceholder('Your prediction').fill('Compare against the hand calculation')
        await demo.getByText('Run example',{exact:true}).click()
        const out=demo.locator('[aria-live] pre')
        await out.waitFor({timeout:180000})
        assert.match(await out.innerText(),outputs[b.anchor],b.anchor+' '+await out.innerText())
        if(day==='D14')await demo.locator('img').waitFor()
        await demo.getByText('Interpret the output').click()
        await demo.getByLabel('What changed, and why?').fill('I checked the output against the worked example.')
        await page.evaluate(()=>document.documentElement.style.zoom='2')
      }
    }
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),day+' zoom overflow')
    assert.equal(await page.locator('.assessment .reference').count(),0)
    assert.equal(await page.locator('.chapter [data-question], .chapter .assessment').count(),0)
    console.log(day,'offline',blocks.length,'sections')
  }
  await page.evaluate(()=>document.documentElement.style.zoom='1')
  assert.deepEqual(explorers,{})
  assert.equal(diagrams,36)
  assert.deepEqual(controls,{})
  assert.deepEqual(errors,[])
  if(process.env.CAIO_LABS){
    await visit('D15')
    const demo=page.locator('#D15-1 .chapter-demo')
    await demo.locator('summary').first().click()
    assert.match(await demo.locator('[aria-live] pre').innerText(),/4.0, 5/)
    await demo.scrollIntoViewIfNeeded()
    const y=await page.evaluate(()=>window.scrollY)
    await current(page).getByRole('button',{name:'Notes',exact:true}).evaluate(el=>el.click())
    await page.locator('.notebook').waitFor()
    await click('Back to lesson')
    // Poll from Node. Playwright's waitForFunction can require eval under Chrome CSP.
    const until=Date.now()+10000
    let restored
    do {
      restored=await page.evaluate(()=>window.scrollY)
      if(Math.abs(restored-y)<5) break
      await new Promise(resolve=>setTimeout(resolve,50))
    } while(Date.now()<until)
    assert.ok(Math.abs(restored-y)<5, 'Expected scroll '+y+', got '+restored)
    assert.equal(await demo.getByPlaceholder('Your prediction').inputValue(),'Compare against the hand calculation')
    const form=page.locator('[data-step="D15.1"] article .math-fields input')
    for(const [i,value] of ['3','10','8'].entries())await form.nth(i).fill(value)
    await current(page).locator('[data-question] textarea').first().fill('Frozen values give B=10 and then A=max(3,8)=8. These are fixed because B terminates.')
    await click('Submit attempt')
    await click('Review in Solution')
    await click('Compare solution')
    assert.equal(await page.getByText('Confirmed done.',{exact:true}).count(),0)
    for(const field of await current(page).locator('.assessment select').all())await field.selectOption('2')
    await click('Confirm done')
    await page.getByText('Confirmed done.',{exact:true}).waitFor()
    await page.locator('#D15-2 > h2').waitFor()
    assert.equal(await current(page).getByRole('button',{name:/^Next section/}).count(),0)
    assert.equal(await page.locator('[data-step="D15.2"] .assessment').count(),1)
  }
  assert.deepEqual(errors,[])
  console.log('Offline concept search, outline focus, matrix math, plots, checkpoint source and D18 budget reload passed')
} finally {
  await browser?.close()
  server.close()
  await rm(dir,{recursive:true,force:true})
}
