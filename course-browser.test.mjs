import assert from 'node:assert/strict'

export async function checkCourse(page) {
  const ids=await page.evaluate(async()=>{
    const visit=async href=>{
      const id=href.split('/').at(-1)
      location.hash=href.split('#').at(-1)
      for(let attempt=0;attempt<150;attempt++){
        if(document.querySelector('article b')?.textContent===id) break
        await new Promise(resolve=>requestAnimationFrame(resolve))
      }
      if(document.querySelector('article b')?.textContent!==id||
         !document.querySelector('[data-block=example]')||
         !document.querySelector('[data-question] .assessment')||
         document.querySelector('nav [aria-current]')?.href!==location.href)
        throw new Error('Route did not render '+id)
      return id
    }
    const all=[]
    for(const day of document.querySelectorAll('nav .day')){
      await visit(day.href)
      const links=Array.from(document.querySelectorAll('nav a:not(.day)'),a=>a.href)
      for(const href of links) all.push(await visit(href))
    }
    return all
  })
  assert.equal(new Set(ids).size,150)
  const visit=async suffix=>{
    await page.evaluate(hash=>{location.hash=hash},'#/day/'+suffix)
    await page.locator('article b').getByText(suffix.split('/').at(-1),{exact:true}).waitFor()
  }
  await visit('03/kernels/D03.1')
  const cells=page.locator('.math-fields input')
  assert.equal(await cells.count(),9)
  for(const [i,value] of [4,1,4,1,4,4,4,4,9].entries()) await cells.nth(i).fill(String(value))
  await page.getByRole('textbox',{name:'PSD proof',exact:true}).fill('Squared norm')
  await page.getByText('Submit attempt',{exact:true}).click()
  await page.getByText('Check submitted numbers').click()
  assert.equal(await page.locator('.assessment li').filter({hasText:'Correct'}).count(),9)
  await page.getByText('Symmetry · Correct').waitFor()
  await visit('04/foundations/D04.1')
  await page.getByLabel('Posterior').fill('12/13')
  await page.getByText('Submit attempt',{exact:true}).click()
  await page.getByText('Check submitted numbers').click()
  await page.getByText('Posterior · Correct').waitFor()
  await visit('08/practice/D08.P2')
  await page.getByText('CC BY-NC 4.0',{exact:false}).waitFor()
  await visit('13/foundations/D13.1')
  await page.getByText('Choose the official paper or this practice set').click()
  await page.getByLabel(/Official paper · attempted/).fill('Practice record')
  assert.equal(await page.getByLabel('Your answer').inputValue(),'')
  await visit('16/experiment/D16.3')
  await page.getByRole('button',{name:'Editor',exact:true}).click()
  assert.match(await page.locator('textarea').inputValue(),/make_blobs/)
  assert.equal(await page.locator('.runner').count(),1)
  await visit('03/kernels/D03.1')
  assert.equal(await page.getByRole('textbox',{name:'PSD proof',exact:true}).inputValue(),'Squared norm')
  await page.getByText('Saved locally').waitFor()
  await page.reload()
  assert.equal(await page.getByRole('textbox',{name:'PSD proof',exact:true}).inputValue(),'Squared norm')
  assert.equal(await cells.nth(8).inputValue(),'9')
  console.log('150 offline routes, calculation fields, practice credit and starter drafts passed')
}
