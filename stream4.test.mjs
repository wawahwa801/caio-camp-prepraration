import {current as scoped} from './lesson-locators.mjs'
import assert from 'node:assert/strict'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {mkdtemp,rm,readFile,realpath} from 'node:fs/promises'
import {once} from 'node:events'
import {build} from 'vite'
import katex from 'katex'
import {parser} from '@lezer/python'
import {chromium} from 'playwright-core'
import {origin,serve} from './server.mjs'
import {importProfile} from './private-import.mjs'
import {backups} from './backups.mjs'

async function load(name){
  const {output}=await build({logLevel:'silent',build:{ssr:'src/'+name+'.ts',write:false}})
  return import('data:text/javascript;base64,'+Buffer.from(output[0].code).toString('base64'))
}
const {lessons}=await load('course')
const {delaysFor,unlockedAt,datasetFor,matchesTest}=await load('access')
for(const [difficulty,expected] of Object.entries({
  Introductory:[1,3,5],Intermediate:[2,5,10],Advanced:[3,8,15],Olympiad:[5,12,25]
})){
  const delays=delaysFor({id:'sample',difficulty})
  assert.deepEqual(delays,expected)
  expected.forEach((minute,index)=>{
    assert.equal(unlockedAt(delays,minute*60000-1),index)
    assert.equal(unlockedAt(delays,minute*60000),index+1)
    assert.equal(unlockedAt(delays,minute*60000+1),index+1)
  })
}
assert.deepEqual(delaysFor({id:'D05.3',difficulty:'Advanced'}),[5,12,25])
assert.deepEqual(delaysFor({id:'D27.4',difficulty:'Intermediate'}),[1,3,5])
const project={files:{'helper.py':'x=1'},mode:'quick',notebook:false}
const testRun={task:'D05.3',action:'test',source:'pass',project,dataset:datasetFor('D05.3','quick')}
const matches=changes=>matchesTest({...testRun,...changes},'D05.3','pass',project)
assert.ok(matches({}))
for(const change of [{task:'D05.4'},{source:'pass '},{dataset:'old version'},{action:'run'},
  ...[{mode:'full'},{notebook:true},{files:{}},{files:{'helper.py':'x=2'}}].map(fields=>({project:{...project,...fields}}))]){
  assert.ok(!matches(change))
}
console.log('All twelve delay boundaries, two overrides and project identity checks passed')
const {variant,correctRetry}=await load('study')
const {pages,formulas}=await load('notebookData')
const {cards}=await load('referenceCards')
const {syntax}=await load('pythonReference')
const {labs}=await load('labs')
const {solutionSteps}=await load('solutionSteps')
for(const {solution,problem:{id}} of lessons){
  const steps=solutionSteps(solution)
  assert.ok(steps.length>=2,id+' missing reasoning')
  assert.equal(steps.some(step=>step.code),!!labs[id],id+' code coverage')
  for(const {explanation,code} of steps){
    assert.ok(explanation.trim()&&!explanation.includes('~~~'),id)
    const math=explanation.split('$')
    assert.equal(math.length%2,1,id+' unmatched math delimiter')
    for(let i=1;i<math.length;i+=2)katex.renderToString(math[i],{output:'mathml',strict:'error',throwOnError:true})
    if(code)parser.parse(code).iterate({enter(n){assert.ok(!n.type.isError,id+' '+code)}})
  }
}
console.log('All worked solutions have separate steps, valid equations and complete Python blocks')
assert.deepEqual(Object.keys(cards).sort(),lessons.map(l=>l.problem.id).sort())
for(const [id,{math,reading}] of Object.entries(cards)){
  assert.ok(reading.length>45&&formulas[id].includes(math),id)
  katex.renderToString(math,{output:'mathml',strict:'error',throwOnError:true})
}
for(const id of Object.keys(labs))assert.ok(syntax[id]?.length>=2,id)
for(const [id,examples] of Object.entries(syntax)){
  assert.ok(cards[id],id)
  for(const [example,description] of examples){
    assert.ok(description.length>20,id)
    parser.parse(example).iterate({enter(n){assert.ok(!n.type.isError,id+' '+example)}})
  }
}
console.log('Question references rendered and Python patterns parsed for every lab')
const topics=lessons.map(l=>({...l.problem,title:l.title}))
assert.equal(Object.keys(formulas).length,300)
for(const note of pages(topics,new Map())){
  const id=note.topic.id
  assert.ok(note.text&&note.text===formulas[id],id)
  assert.equal(pages([note.topic],new Map([['v1/'+id+'/Notes','']]))[0].text,'')
  const prompts=new Set()
  for(let i=0;i<10;i++){
    const {prompt,answer,draft}=variant(id,i)
    assert.ok(prompt&&!prompt.includes('{n}')&&Number.isFinite(answer)&&draft==='',id)
    assert.ok(correctRetry(String(answer),answer)&&!correctRetry('',answer)&&!correctRetry(String(answer+1),answer))
    prompts.add(prompt)
  }
  assert.equal(prompts.size,10,id)
}
const samples={'D01.1':60,'D02.2':-3,'D03.1':64,'D04.3':.4,'D05.1':44,'D06.5':33,'D07.1':6,
  'D08.2':3,'D09.P1':.2,'D10.2':.75,'D11.P1':3,'D12.3':13,'D13.7':4,'D14.P10':8/3,'D14.3':.5,'D15.5':3,
  'D16.4':8,'D17.P2':56,'D18.4':10,'D19.4':8,'D20.P2':19,'D21.1':.375,'D22.4':2,
  'D23.1':60,'D24.4':6,'D25.3':9,'D26.2':2.25,'D27.3':48}
assert.deepEqual(new Set(Object.keys(samples).map(id=>id.slice(0,3))),new Set(lessons.map(l=>l.problem.id.slice(0,3))))
for(const [id,value] of Object.entries(samples)) assert.equal(variant(id,0).answer,value,id)
console.log('300 seeded pages, 3,000 variants and independent examples across 27 days passed')

const base=await realpath(await mkdtemp(join(tmpdir(),'caio-stream4-check-')))
const server=serve(base)
await once(server,'listening')
let browser
try {
  const backup=backups(base)
  const fixture={questions:['D04.1 [Core] Test','An original draft'],solutions:['D04.1 [Core] Reference'],
    notes:['Offline note'],errors:['Check arithmetic'],study:['Review normalization']}
  const invalid={...fixture,questions:['D99.1 [Core] Test','D04.1 invalid']}
  const dry=await importProfile(base,invalid,{preview:true})
  assert.ok(dry.issues.length>=2)
  await assert.rejects(importProfile(base,invalid))
  assert.equal((await importProfile(base,fixture,{preview:true})).added,4)
  assert.equal((await backup({action:'current'})).revision,'')
  await importProfile(base,fixture)
  for(const records of [{'v1/D04.1/Runs':'[{"source":"","holdout":{}}]'},
    {'v1/study/D04.1/test':'{"kind":"review"}'},{'v1/settings/retryDays':'0'},{'v1/budget/D18':'76'},{'v1/budget/D25':'90'},{'v1/budget/D27':'155'}]){
    await assert.rejects(backup({action:'verify',file:{schema:1,records}}))
  }
  browser=await chromium.launch({channel:'chrome',headless:true})
  const page=await browser.newPage()
  page.setDefaultTimeout(12000)
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  const click=name=>scoped(page).getByRole('button',{name,exact:true}).click()
  const verified=()=>page.locator('.backup').getByText('Verified',{exact:true}).waitFor()
  await page.goto(origin+'/#/day/04/foundations/D04.1')
  await scoped(page).getByText('Imported response · ungraded').click()
  await page.getByText('An original draft',{exact:true}).waitFor()
  await page.getByText('D04.1 · New').waitFor()
  await click('Review')
  assert.ok(await scoped(page).getByRole('button',{name:'Record a self-assessment'}).isDisabled())
  await page.getByLabel('Default retry interval').selectOption('7')
  // Hold the upload in flight while the same review is edited locally.
  let release
  const held=new Promise(resolve=>{release=resolve})
  const uploadStarted=page.waitForRequest(r=>r.url().endsWith('/api/backup')&&r.postDataJSON().action==='save')
  await page.route('**/api/backup',async route=>{
    if(route.request().postDataJSON().action==='save')await held
    await route.continue()
  })
  await click('Log an ungraded mistake')
  await uploadStarted
  await page.getByLabel('What led to this mistake?').fill('Used the wrong divisor')
  release()
  await click('Suggest cause and fix for empty fields')
  assert.ok(await page.getByLabel('One-line fix').inputValue())
  assert.equal(await page.getByLabel(/Retry due/).inputValue(),'7')
  await click('Start skill retry')
  await page.getByRole('spinbutton').fill('0.57143')
  await verified()
  await page.unroute('**/api/backup')
  const latest=await backup({action:'current'})
  const log=JSON.parse(latest.records[Object.keys(latest.records).find(k=>k.startsWith('v1/study/'))])
  assert.equal(log.explanation,'Used the wrong divisor')
  assert.equal(log.checks[0].draft,'0.57143')
  await page.reload()
  await click('Review')
  assert.equal(await page.getByRole('spinbutton').inputValue(),'0.57143')
  assert.equal(await page.getByText('An original draft',{exact:true}).count(),0)
  await click('Check retry')
  await page.getByText(/Correct · Answer/).waitFor()
  await page.getByText('D04.1 · Practising').waitFor()
  assert.equal(await page.locator('.queue button').count(),0)
  await click('Learn')
  await page.getByText('Error history (1)').click()
  await page.locator('.mistakes button').filter({hasText:'Passed'}).click()
  await page.locator('.entry:focus').waitFor()
  assert.equal(await page.getByLabel('What led to this mistake?').inputValue(),'Used the wrong divisor')
  await click('Notes')
  assert.match(await page.getByLabel('Lesson notes').inputValue(),/Normalize/)
  await page.getByLabel('Lesson notes').fill('Customized page')
  await verified()
  await click('Backups and restore')
  const pending=page.waitForEvent('download')
  await click('Export private copy')
  const file=JSON.parse(await readFile(await (await pending).path(),'utf8'))
  assert.equal(file.schema,2)
  assert.equal(file.records['v1/settings/retryDays'],'7')
  const upload=async data=>page.getByLabel('Preview private JSON').setInputFiles({
    name:'test.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(data))})
  await upload({...file,records:{...file.records,'v1/D04.1/Notes':'tamper'}})
  await page.getByText(/Cannot verify this file/).waitFor()
  assert.ok(await scoped(page).getByText('Apply preview and reload').isDisabled())
  await upload(file)
  await scoped(page).getByText(/checksum verified/).waitFor()
  const revisionPicker=page.getByLabel('Backup revision')
  assert.equal(await revisionPicker.inputValue(),'file')
  await revisionPicker.selectOption('')
  assert.equal(await scoped(page).getByText(/checksum verified/).count(),0)
  await upload({schema:1,records:{'v1/D04.1/Notes':'Legacy page'}})
  await page.getByText(/Legacy copy/).waitFor()
  await Promise.all([page.waitForEvent('load'),click('Apply preview and reload')])
  await click('Notes')
  assert.equal(await page.getByLabel('Lesson notes').inputValue(),'Legacy page')
  await verified()
  await click('Backups and restore')
  await page.getByLabel('Backup revision').selectOption('undo')
  await Promise.all([page.waitForEvent('load'),click('Apply preview and reload')])
  await click('Notes')
  assert.equal(await page.getByLabel('Lesson notes').inputValue(),'Customized page')
  await verified()
  const current=await backup({action:'current'})
  const records={...current.records}
  for(const [i,skill] of ['Signs','signs ','Units','Scales','Dimensions'].entries()){
    const id='test-'+i
    const grade={attemptId:id,rubricVersion:1,max:6,credit:{work:[2,3,1,5,3][i]}}
    const entry={...log,id,skill,grade,attempt:{...log.attempt,id},ungraded:false,checks:[]}
    records['v1/study/D04.1/'+id]=JSON.stringify(entry)
  }
  await backup({action:'save',expected:current.revision,records})
  await page.reload()
  await page.locator('a.day').filter({hasText:'D25'}).click()
  const ranked=page.getByRole('heading',{name:'Top skills to retest'}).locator('..').locator('li')
  assert.deepEqual(await ranked.allTextContents(),['Signs · 7 marks lost · 2 entries',
    'Units · 5 marks lost · 1 entry','Dimensions · 3 marks lost · 1 entry'])
  await verified()
  await click('Notes')
  await page.evaluate(()=>{
    const put=IDBObjectStore.prototype.put
    IDBObjectStore.prototype.put=function(value,key){
      if(String(key).endsWith('/Notes')) throw new DOMException('Test quota','QuotaExceededError')
      return put.call(this,value,key)
    }
  })
  await page.getByLabel('Lesson notes').fill('Unsaved edit')
  await page.getByText('Save failed · copy your work').waitFor()
  await page.getByText('Browser save failed').waitFor()
  assert.ok(!Object.values((await backup({action:'current'})).records).includes('Unsaved edit'))
  assert.deepEqual(errors,[])
  console.log('Import preview, concurrent edits, error history, rollback, D25 ranking and low storage passed')
} finally {
  await browser?.close()
  await new Promise(resolve=>server.close(resolve))
  await rm(base,{recursive:true,force:true})
}
