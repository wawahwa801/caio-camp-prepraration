import {current} from './lesson-locators.mjs'
import {chromium} from 'playwright-core'
import {mkdtemp,rm,realpath} from 'node:fs/promises'
import {once} from 'node:events'
import assert from 'node:assert/strict'
import {serve,origin} from './server.mjs'

const dir=await realpath(await mkdtemp('/private/tmp/caio-editor-'))
let browser,server,page
const button=name=>current(page).getByRole('button',{name,exact:true})
const click=name=>button(name).click()
const area=name=>current(page).getByLabel(name,{exact:true})
const selected=el=>el.evaluate(a=>a.value.slice(a.selectionStart,a.selectionEnd))
const errors=[]
async function start(initial=false){
  server=serve(dir+'/labs')
  await once(server,'listening')
  browser=await chromium.launchPersistentContext(dir+'/chrome',{channel:'chrome',headless:true})
  page=browser.pages()[0]
  page.setDefaultTimeout(12000)
  page.on('pageerror',e=>errors.push(e.message))
  await page.route('**/*',r=>new URL(r.request().url()).origin===origin?r.continue():r.abort())
  await page.goto(initial?origin+'/#/day/05/foundations/D05.1':origin)
  await current(page).locator('article').waitFor()
}
async function stop(){
  await browser?.close()
  if(server?.listening)await new Promise(done=>server.close(done))
}
try{
  await start(true)
  await page.locator('[data-step="D05.2"] textarea[aria-label="main.py"]').click()
  const main=area('main.py')
  await main.fill('x = 1\n# comment\ny = 2')
  await main.evaluate(el=>el.setSelectionRange(0,16,'backward'))
  await main.press('Tab')
  assert.equal(await main.inputValue(),'    x = 1\n    # comment\ny = 2')
  assert.equal(await selected(main),'x = 1\n    # comment\n')
  await main.press('Alt+Tab')
  assert.equal(await main.inputValue(),'x = 1\n# comment\ny = 2')
  assert.equal(await selected(main),'x = 1\n# comment\n')
  await main.evaluate(el=>el.setSelectionRange(0,0))
  await main.press('Tab')
  assert.equal(await main.inputValue(),'    x = 1\n# comment\ny = 2')
  await main.press('Shift+Tab')
  assert.equal(await main.inputValue(),'x = 1\n# comment\ny = 2')
  await main.press('Escape')
  await main.press('Tab')
  assert.equal(await main.evaluate(el=>el===document.activeElement),false)
  await main.fill(Array.from({length:60},(_,i)=>'x='+i).join('\n'))
  await main.evaluate(el=>{el.scrollTop=340;el.dispatchEvent(new Event('scroll'))})
  const numbers=current(page).locator('.runner .python-lines')
  assert.equal(await numbers.evaluate(el=>el.scrollTop),340)
  assert.equal((await numbers.textContent()).split('\n').at(-1),'60')
  await main.fill('if True:')
  await main.press('End')
  await main.press('Enter')
  await page.keyboard.type('print(42)')
  assert.equal(await main.inputValue(),'if True:\n    print(42)')
  await main.press('ArrowLeft')
  await current(page).locator('.runner .bracket-match').nth(1).waitFor()
  await main.fill('import helper\nprint(helper.total)')
  page.once('dialog',d=>d.accept('helper.py'))
  await click('+ File')
  const helper=area('helper.py')
  await helper.fill('x = 0\ntotal = 4/x')
  await helper.press('Control+f')
  await area('Find in project').fill('total')
  await area('Replace with').fill('ratio')
  page.once('dialog',d=>d.accept())
  await click('Replace all')
  assert.match(await helper.inputValue(),/ratio/)
  await click('Close search')
  await click('main.py')
  assert.match(await main.inputValue(),/helper.ratio/)
  if(process.env.CAIO_LABS){
    await click('Run all')
    await current(page).locator('.trace-link').filter({hasText:'helper.py", line 2'}).click({timeout:60000})
    await current(page).locator('textarea[aria-label="helper.py"]:focus').waitFor()
    assert.equal(await selected(helper),'ratio = 4/x')
    await helper.fill('ratio = 4')
    await current(page).locator('.trace-link').filter({hasText:'helper.py'}).click()
    await page.getByText(/draft has changed since this run/).waitFor()
    assert.equal(await helper.inputValue(),'ratio = 4')
    await click('main.py')
    await main.fill('a=3\n# %%\nb=0\nprint(a/b)')
    await click('Notebook')
    await click('Run all')
    await current(page).locator('.trace-link').filter({hasText:'<cell 2>'}).click({timeout:60000})
    await current(page).locator('#cell-D05-2-1:focus').waitFor()
    assert.equal(await selected(area('Cell 2')),'print(a/b)')
    await area('Cell 2').fill('print(a+4)')
    await click('main.py')
  }
  const draft=await main.inputValue()
  await page.getByText('Saved locally',{exact:true}).waitFor()
  await stop()
  await start()
  assert.equal(await area('main.py').inputValue(),draft)
  if(process.env.CAIO_LABS){
    await click('Run all')
    await current(page).locator('.runner > pre').filter({hasText:/^7\s*$/}).waitFor({timeout:60000})
    if(process.env.CAIO_CACHED_LAB){
      await area('main.py').fill('print(len(fashion_pool()))')
      await click('Run all')
      await current(page).locator('.runner > pre').filter({hasText:/^2000\s*$/}).waitFor({timeout:90000})
      console.log('Verified cached FashionMNIST in a fresh Python session')
    }
  }
  assert.deepEqual(errors,[])
  console.log('Editor shortcuts, project search and offline browser/server restart passed',process.env.CAIO_LABS?'including Python module and notebook tracebacks':'')
}finally{
  await stop()
  await rm(dir,{recursive:true,force:true})
}
