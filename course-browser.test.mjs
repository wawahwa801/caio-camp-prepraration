import {current} from './lesson-locators.mjs'
import assert from 'node:assert/strict'

export async function checkCourse(page) {
  const ids=await page.evaluate(async()=>{
    const visit=async href=>{
      const id=href.split('/').at(-1)
      location.hash=href.split('#').at(-1)
      for(let attempt=0;attempt<150;attempt++){
        if(document.querySelector('#active-problem article b')?.textContent===id) break
        await new Promise(resolve=>requestAnimationFrame(resolve))
      }
      if(document.querySelector('#active-problem article b')?.textContent!==id||
         !document.querySelector('#active-problem [data-block=example]')||
         !document.querySelector('#active-problem [data-question] .assessment')||
         document.querySelector('aside a.problem-link[aria-current]')?.href!==location.href)
        throw new Error('Route did not render '+id)
      const blocks=['explanation','walkthrough','example','prompt'].map(name=>document.querySelector('#active-problem [data-block='+name+']'))
      if(blocks.some((node,i)=>!node?.textContent.trim() || (i && !(blocks[i-1].compareDocumentPosition(node)&Node.DOCUMENT_POSITION_FOLLOWING))))
        throw new Error('Missing or misplaced offline teaching step '+id)
      if(!document.querySelector('#active-problem article details a[href^="https://"]')) throw Error('Missing reading '+id)
      if(id.endsWith('.1')){
        const chapter=document.querySelector('.daily-lesson')
        const sections=chapter.querySelectorAll('.chapter')
        if(chapter.querySelectorAll('[data-step]').length!==chapter.querySelectorAll('.assessment').length || !sections.length || [...sections].some(s=>
          !s.id.startsWith(id.slice(0,3)+'-') || s.querySelectorAll(':scope > p').length<3))
          throw Error('Missing chapter sections '+id)
        if(id==='D14.1' && document.querySelectorAll('#D14-3 svg').length!==3)
          throw Error('Missing clustering comparison')
      }
      if(id==='D11.1' && !document.body.textContent.includes('Eight unaided checks')) throw Error('Missing D11 map')
      if(/^D(12|13|19|23|26)\./.test(id)){
        const prep=Array.from(document.querySelectorAll('details')).find(d=>d.firstChild.textContent.includes('Before the mock'))
        if(!prep || prep.querySelector('textarea,input,[data-question]') || prep.textContent.includes(blocks[3].textContent))
          throw Error('Pre-mock teaching is not separate '+id)
      }
      return id
    }
    const all=[]
    for(const day of document.querySelectorAll('nav .day')){
      await visit(day.href)
      const links=Array.from(document.querySelectorAll('aside a.problem-link'),a=>a.href)
      for(const href of links) all.push(await visit(href))
    }
    return all
  })
  assert.equal(new Set(ids).size,150)
  const visit=async suffix=>{
    await page.evaluate(hash=>{location.hash=hash},'#/day/'+suffix)
    await current(page).locator('article b').getByText(suffix.split('/').at(-1),{exact:true}).waitFor()
  }
  await visit('03/kernels/D03.1')
  const cells=current(page).locator('article .math-fields input')
  assert.equal(await cells.count(),9)
  for(const [i,value] of [4,1,4,1,4,4,4,4,9].entries()) await cells.nth(i).fill(String(value))
  await current(page).getByRole('textbox',{name:'PSD proof',exact:true}).fill('Squared norm')
  await current(page).getByText('Submit attempt',{exact:true}).click()
  if(!await current(page).getByText('Check submitted numbers').evaluate(el=>el.parentElement.open))
    await current(page).getByText('Check submitted numbers').click()
  assert.equal(await current(page).locator('.assessment li').filter({hasText:'Correct'}).count(),9)
  await current(page).getByText('Symmetry · Correct').waitFor()
  const click=name=>current(page).getByRole('button',{name,exact:true}).click()
  await click('Solution')
  await current(page).getByText('Compare solution').waitFor()
  await click('Back to lesson')
  await cells.nth(1).fill('0')
  await click('Submit attempt')
  await click('Solution')
  if(!await current(page).getByText('Check submitted numbers').evaluate(el=>el.parentElement.open))
    await current(page).getByText('Check submitted numbers').click()
  await current(page).getByText('Symmetry · Review mirrored cells').waitFor()
  assert.equal(await current(page).getByText('Compare solution').count(),0)
  await page.keyboard.press('Control+k')
  await page.getByLabel('Subject').selectOption('Kernels and SVMs')
  const matches=await page.locator('dialog[open] .result b').allTextContents()
  assert.ok(matches.includes('D03.2')&&matches.some(id=>!id.startsWith('D03.')))
  await page.getByLabel('Search problems').fill('D03.2')
  await page.keyboard.press('Enter')
  await page.waitForURL('**/D03.2')
  await page.getByLabel('Weight 1',{exact:true}).fill('1')
  await page.getByLabel('Weight 2',{exact:true}).fill('0')
  await current(page).getByLabel('Score',{exact:true}).fill('6/5')
  await page.getByLabel('Contributions and interpretation').fill('Synthetic interpretation')
  await click('Submit attempt')
  await click('Solution')
  if(!await current(page).getByText('Check submitted numbers').evaluate(el=>el.parentElement.open))
    await current(page).getByText('Check submitted numbers').click()
  await page.getByText('Score · Correct',{exact:true}).waitFor()
  await click('Notes')
  await click('Back to lesson')
  assert.equal(await current(page).getByLabel('Score',{exact:true}).inputValue(),'6/5')
  await page.setViewportSize({width:390,height:844})
  await click('Hide timeline')
  await click('Math scratchpad')
  await page.getByLabel('Working for D03.2').fill('w = (1,0)')
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
  await click('Math scratchpad')
  await click('Show timeline')
  await page.setViewportSize({width:1440,height:900})
  await click('Review')
  await click('Log an ungraded mistake')
  await click('Suggest cause and fix for empty fields')
  assert.match(await current(page).getByLabel('Cause').inputValue(),/confidence/)
  await current(page).getByLabel('Cause').fill('Read a margin as a probability')
  await click('Retry score interpretation')
  assert.equal(await page.getByText('Synthetic interpretation').count(),0)
  await page.getByRole('spinbutton').fill('2')
  await page.keyboard.press('Enter')
  await page.getByText('Correct · Answer 2').waitFor()
  await visit('04/foundations/D04.1')
  await page.getByLabel('Posterior',{exact:true}).fill('12/13')
  await current(page).getByText('Submit attempt',{exact:true}).click()
  if(!await current(page).getByText('Check submitted numbers').evaluate(el=>el.parentElement.open))
    await current(page).getByText('Check submitted numbers').click()
  await page.getByText('Posterior · Correct').waitFor()
  await visit('08/practice/D08.P2')
  await current(page).getByText('CC BY-NC 4.0',{exact:false}).waitFor()
  await visit('13/foundations/D13.1')
  await page.getByText('Choose the official paper or this practice set').click()
  await page.getByLabel(/Official paper · attempted/).fill('Practice record')
  assert.equal(await current(page).getByLabel('Your answer').inputValue(),'')
  await visit('16/experiment/D16.3')
  await current(page).getByRole('button',{name:'Editor',exact:true}).click()
  assert.match(await current(page).getByLabel('main.py',{exact:true}).inputValue(),/make_blobs/)
  assert.equal(await current(page).locator('.runner').count(),1)
  await visit('03/kernels/D03.1')
  assert.equal(await current(page).getByRole('textbox',{name:'PSD proof',exact:true}).inputValue(),'Squared norm')
  await page.getByText('Saved locally').waitFor()
  await page.reload()
  assert.equal(await current(page).getByRole('textbox',{name:'PSD proof',exact:true}).inputValue(),'Squared norm')
  assert.equal(await cells.nth(8).inputValue(),'9')
  console.log('150 offline routes, calculation fields, practice credit and starter drafts passed')
}
