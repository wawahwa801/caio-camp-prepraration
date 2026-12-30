import {current} from './lesson-locators.mjs'
import {chromium} from 'playwright-core'
import {mkdtemp,rm,readFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {once} from 'node:events'
import {origin,serve} from './server.mjs'
import {createServer} from 'vite'
const vite=await createServer({server:{middlewareMode:true,ws:false,hmr:false,watch:null},appType:'custom'})
try{
 const {reviewChoice}=await vite.ssrLoadModule('/src/StudySupport.tsx')
 const {route,density}=await vite.ssrLoadModule('/src/Models.tsx')
 const tasks=['A','B','C'].map(id=>({id}))
 assert.equal(reviewChoice(tasks,['C'],(id,help)=>help&&id==='B').task.id,'C')
 assert.equal(reviewChoice(tasks,[],(id,help)=>help&&id==='B').task.id,'B')
 assert.equal(reviewChoice(tasks,[],()=>true).task,undefined)
 for(const walls of [[],[6,7,8,11,16],[1,5],[9,10,12,15]]){
   assert.equal(route(walls,'A*').cost,route(walls,'UCS').cost)
 }
 assert.equal(route([1,5],'DFS').path.length,0)
 assert.equal(route([],'BFS').path.length,9)
 assert.ok(route([],'BFS').cost>route([],'UCS').cost)
 const components=density([0,1,2,7,8,9,12],(x,y)=>Math.abs(x-y)<=1,3)
 assert.equal(new Set(components.values()).size,2)
 assert.equal(components.has(12),false)
 const load=async name=>JSON.parse(await readFile('src/curriculum/'+name+'.json'))
 const [lessons,examples,mastery,ready]=await Promise.all(['inventory','reasoning','mastery','readiness'].map(load))
 for(const [id,lesson] of Object.entries(lessons)){
   const example=Object.entries(examples).find(([anchor])=>anchor.startsWith(id+'-'))?.[1]
   assert.ok(example?.method&&example.choices[example.correct]&&example.change&&example.answer,id)
   const fresh=Object.entries(mastery).find(([anchor])=>anchor.startsWith(id+'-'))?.[1][0]
   assert.ok(fresh?.answer&&fresh.prompt&&fresh.hint&&ready[lesson.blocks[0].anchor]?.reason,id)
 }
 console.log('27 daily support paths, priority order, search routes and clusters passed')
}finally{await vite.close()}
const dir=await mkdtemp('/private/tmp/caio-support-')
const server=serve(dir)
let browser
try{
 await once(server,'listening')
 browser=await chromium.launch({channel:'chrome'})
 const page=await browser.newPage({viewport:{width:390,height:780}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.route('**/*',r=>new URL(r.request().url()).origin===origin?r.continue():r.abort())
 await page.goto(origin)
 const panel=page.locator('.support')
 const click=name=>panel.getByRole('button',{name,exact:true}).click()
 await page.getByText('Show day explanations after your attempt',{exact:true}).waitFor()
 assert.equal(await panel.count(),0)
 await page.getByText('Show day explanations after your attempt',{exact:true}).click()
 await panel.locator('summary').first().waitFor()
 assert.equal(await panel.locator('button').count(),0)
 await panel.locator('summary').first().click()
 await click('Glossary')
 await panel.getByRole('searchbox').fill('Support vector')
 await panel.getByText('Support vector machines & kernels').click()
 await click('Guided example')
 await click('Reduce guidance')
 const stories=JSON.parse(await readFile('src/curriculum/reasoning.json'))
 const choices=panel.locator('.fade-practice .controls button')
 await choices.nth(1-stories['D01-1'].correct).click()
 assert.ok(await panel.getByRole('button',{name:'Reduce guidance'}).isDisabled())
 await choices.nth(stories['D01-1'].correct).click()
 await click('Reduce guidance')
 for(const stage of [3,4]){
   const button=panel.getByRole('button',{name:'Compare my reasoning'})
   assert.ok(await button.isDisabled())
   await panel.getByLabel('My reasoning').fill('I compared the two cases.')
   await button.click()
   await click(stage===3?'Reduce guidance':'Start over')
 }
 await click('Experiments')
 const area=panel.locator('.sandbox-lesson'),picker=area.getByRole('combobox')
 await picker.waitFor()
 assert.equal(await picker.locator('option').count(),12)
 for(const width of [390,1280]){
   await page.setViewportSize({width,height:780})
   for(let i=0;i<12;i++){
     await picker.selectOption(String(i))
     await click('Try the experiment')
     if(i===3){
       await click('Gaussian mixture')
       await area.getByText(/Orange responsibility/).waitFor()
       await click('DBSCAN')
       await area.getByText(/grey noise points/).waitFor()
     }
     if(i===2)await click('Vertical split')
     const sliders=area.getByRole('slider')
     for(const input of await sliders.all())await input.press('End')
     const checkbox=area.getByRole('checkbox')
     for(const box of await checkbox.all())await box.click()
     const cells=area.locator('.model-grid button:enabled')
     if(await cells.count())await cells.first().click()
     assert.doesNotMatch(await area.innerText(),/NaN|Infinity|undefined%/)
     assert.ok(await area.evaluate(e=>e.scrollWidth<=e.clientWidth+2),'overflow in model '+i+' at '+width)
     await click('Reset experiment')
   }
 }
 console.log('Guidance, glossary, 12 models and mobile width passed')
 await page.goto(origin+'/#/day/05/foundations/D05.1')
 await page.locator('[data-step="D05.2"] .inline-editor > button').click()
 await current(page).getByRole('button',{name:'Editor',exact:true}).click()
 const code=current(page).getByLabel('main.py',{exact:true})
 await code.fill("import pandas as pd\nrows=pd.DataFrame({'city':['Z','A'],'n':[3,1]})\nfor i in range(3):\n    report('loss',3-i,0)")
 await current(page).getByText('Inspect a run · optional',{exact:true}).click()
 const viewer=current(page).locator('.lab-inspector')
 await viewer.getByLabel(/Breakpoint line/).fill('4')
 await viewer.getByText('Run for inspection').click()
 await viewer.getByText(/1\/3 · Before line 4/).waitFor({timeout:120000})
 await viewer.getByText('Next step',{exact:true}).click()
 await viewer.getByText(/2\/3 · Before line 4/).waitFor()
 await viewer.getByText('Previous step').click()
 await viewer.getByText(/rows · 2 × 2/).click()
 await viewer.getByRole('button',{name:'city'}).click()
 assert.equal(await viewer.locator('tbody td').first().textContent(),'A')
 await viewer.getByLabel('Filter preview').fill('Z')
 assert.equal(await viewer.locator('tbody tr').count(),1)
 await viewer.getByText('Training curves').click()
 await viewer.getByText(/3 reports · first 3 · last 1/).waitFor()
 await code.fill('print(1)')
 await viewer.getByText(/Draft or breakpoint changed/).waitFor()
 await page.reload()
 await current(page).locator('.runner').first().waitFor({state:'attached'})
 assert.equal(await page.locator('.lab-inspector').count(),0)
 assert.deepEqual(errors,[])
 console.log('IDE step replay, table sorting and filtering, training curve and stale-state handling passed')
}finally{await browser?.close();server.close();await rm(dir,{recursive:true,force:true})}
