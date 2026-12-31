import {current} from './lesson-locators.mjs'
import {checkNotebook} from './notebook.test.mjs'
import assert from 'node:assert/strict'
import {chromium} from 'playwright-core'
import {mkdtemp,realpath,rm,writeFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {once} from 'node:events'
import {origin,serve} from './server.mjs'
import {backups} from './backups.mjs'
import {importProfile} from './private-import.mjs'

const base=await realpath(await mkdtemp(join(tmpdir(),'caio-recovery-')))
const server=serve(base)
await once(server,'listening')
let browser
try {
  const run=backups(base)
  await importProfile(base,{questions:['D01.1 [Core] Test','sample response'],solutions:['D01.1 [Core] Key'],
    notes:['Example note'],errors:[],study:[]})
  const initial=await run({action:'current'})
  const mock=deadline=>JSON.stringify({version:1,day:'D26',deadline,finishedAt:deadline,
    answers:{'D26.1':'sample '+deadline}})
  const review={kind:'review',id:'sample',problemId:'D05.2',source:'fixture',prompt:'Training steps',
    attempt:{id:'sample',problemId:'D05.2',assisted:false,response:{answer:'3'},submittedAt:new Date(0).toISOString()},
    grade:{attemptId:'sample',max:2,credit:{steps:1}},selfAssessed:true,skill:'Batch count',
    fix:'Round up',cause:'Dropped last batch',checks:[{prompt:'33 rows in batches of 8',answer:5,draft:'4'}],
    days:1,due:new Date(86400000).toISOString()}
  const archived={
    'v1/mock/D13':JSON.stringify({version:1,day:'D13',finishedAt:200,deadline:200,answers:{'D13.1':'A saved proof'}}),
    'v1/D13/official':'A separate paper score',
    'v1/D13.P3/Learn':'An old draft',
    'v1/study/D13.1/sample':JSON.stringify({...review,problemId:'D13.1',attempt:{...review.attempt,problemId:'D13.1',response:{answer:'Earlier answer'}},grade:{...review.grade,credit:{steps:2}}})
  }
  await run({action:'save',expected:initial.revision,records:{...initial.records,...archived,
    'v1/mock/D26/100':mock(100),'v1/mock/D26':mock(200),'v1/study/D05.2/sample':JSON.stringify(review)}})
  browser=await chromium.launch({channel:'chrome',headless:true})
  const errors=[]
  async function fresh(){
    const page=await browser.newPage()
    page.setDefaultTimeout(8000)
    page.on('pageerror',e=>errors.push(e.message))
    await page.goto(origin)
    await current(page).getByLabel('Your answer').waitFor()
    return page
  }
  let page=await fresh()
  const click=name=>current(page).getByRole('button',{name,exact:true}).click()
  const verified=()=>page.locator('.backup').getByText('Verified',{exact:true}).waitFor()
  const answer=()=>current(page).getByLabel('Your answer')
  await click('Notes')
  await page.getByLabel('Search notebook').fill('sample response')
  await current(page).getByText('D01.1 · Imported response').click()
  await current(page).getByText('sample response',{exact:true}).waitFor()
  await click('Learn')
  await checkNotebook(page,run)
  await answer().fill('first')
  await verified()
  const first=await run({action:'current'})
  const key='v1/D05.1/Learn'
  assert.equal(first.records[key],'first')
  await answer().fill('second')
  await verified()
  const second=await run({action:'current'})
  assert.equal(second.records[key],'second')
  await page.close()
  await writeFile(join(base,'backups',second.revision),'damaged')
  page=await fresh()
  assert.equal(await answer().inputValue(),'first')
  const restored=await page.evaluate(keys=>new Promise((resolve,reject)=>{
    const request=indexedDB.open('caio-preview')
    request.onerror=()=>reject(request.error)
    request.onsuccess=()=>{
      const db=request.result
      const tx=db.transaction('records')
      const reads=keys.map(key=>tx.objectStore('records').get(key))
      tx.oncomplete=()=>{db.close();resolve(reads.map(read=>read.result))}
      tx.onabort=()=>reject(tx.error)
    }
  }),Object.keys(first.records))
  assert.deepEqual(restored,Object.values(first.records))
  await page.route('**/api/backup',r=>r.abort())
  await answer().fill('browser version')
  await page.getByText(/Folder unavailable/).waitFor()
  await run({action:'save',expected:first.revision,records:{...first.records,[key]:'folder version'}})
  await page.unroute('**/api/backup')
  await page.reload()
  await answer().waitFor()
  assert.equal(await answer().inputValue(),'browser version')
  await click('Backups and restore')
  await page.getByText('Browser — browser version').waitFor()
  await click('Use Folder')
  await Promise.all([page.waitForEvent('load'),click('Apply preview and reload')])
  assert.equal(await answer().inputValue(),'folder version')
  await click('Backups and restore')
  await page.getByLabel('Backup revision').selectOption('undo')
  await Promise.all([page.waitForEvent('load'),click('Apply preview and reload')])
  assert.equal(await answer().inputValue(),'browser version')
  assert.equal((await run({action:'current'})).records[key],'browser version')
  await page.goto(origin+'/#/day/13/foundations/D13.1')
  await page.waitForURL('**/D13.6')
  assert.equal(await answer().inputValue(),'')
  assert.equal(await page.locator('nav a.day').filter({hasText:'D13'}).locator('.day-meter').getAttribute('data-percent'),'0%')
  const archive=page.locator('.scientific-archive')
  await archive.locator(':scope > summary').click()
  await archive.getByText('A separate paper score').waitFor()
  for(const [label,answer] of [['Submitted','A saved proof'],['D13.1 ·','Earlier answer'],['D13.P3 ·','An old draft']]){
    await archive.locator('summary').filter({hasText:label}).click()
    await archive.getByText(answer).waitFor()
  }
  await verified()
  const final=await run({action:'current'})
  for(const [k,v] of Object.entries(archived))assert.equal(final.records[k],v)
  assert.deepEqual(errors,[])
  console.log('Private search, fresh browser recovery, folder failure, merge preview and rollback passed')
} finally {
  for(const context of browser?.contexts()??[]) await context.close()
  await browser?.close()
  await new Promise(resolve=>server.close(resolve))
  await rm(base,{recursive:true,force:true})
}
