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
  browser=await chromium.launch({channel:'chrome',headless:true})
  const errors=[]
  async function fresh(){
    const page=await browser.newPage()
    page.setDefaultTimeout(8000)
    page.on('pageerror',e=>errors.push(e.message))
    await page.goto(origin)
    await page.getByLabel('Your answer').waitFor()
    return page
  }
  let page=await fresh()
  const click=name=>page.getByRole('button',{name,exact:true}).click()
  const verified=()=>page.locator('.backup').getByText('Verified',{exact:true}).waitFor()
  const answer=()=>page.getByLabel('Your answer')
  await click('Notes')
  await page.getByLabel('Search notebook').fill('sample response')
  await page.getByText('D01.1 · Imported response').click()
  await page.getByText('sample response',{exact:true}).waitFor()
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
  assert.deepEqual(errors,[])
  console.log('Private search, fresh browser recovery, folder failure, merge preview and rollback passed')
} finally {
  await browser?.close()
  await new Promise(resolve=>server.close(resolve))
  await rm(base,{recursive:true,force:true})
}
