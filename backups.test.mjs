import assert from 'node:assert/strict'
import {mkdtemp,realpath,writeFile,rm,readdir} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {backups} from './backups.mjs'
import {importProfile} from './private-import.mjs'
import {build} from 'vite'

const papers=await realpath(await mkdtemp(join(tmpdir(),'caio-paper-import-')))
try{
  const {output}=await build({logLevel:'silent',build:{ssr:'src/course.ts',write:false}})
  const {lessons}=await import('data:text/javascript;base64,'+Buffer.from(output[0].code).toString('base64'))
  const current=lessons.map(l=>l.problem.id).filter(id=>!id.includes('.P'))
  const original=current.map(id=>id.startsWith('D13.')?'D13.'+(Number(id.slice(4))-5):id)
  function profile(ids){
    const solutions=ids.map(id=>id+' [Core] Example')
    return {questions:solutions.flatMap(line=>[line,'My answer to '+line]),solutions,notes:[],errors:[],study:[]}
  }
  for(const ids of [original,current]){
    const preview=await importProfile(papers,profile(ids),{preview:true})
    assert.equal(preview.matched,116)
    assert.equal(preview.answers,116)
  }
  await assert.rejects(importProfile(papers,profile(['D13.11'])),/Unknown question/)
  const old=profile(original)
  assert.equal((await importProfile(papers,old)).added,116)
  assert.equal((await importProfile(papers,old)).added,0)
  const read=()=>backups(papers)({action:'current'})
  assert.equal((await read()).records['v1/private/D13.6'],undefined)
  const conflict=profile(['D13.1'])
  conflict.questions[1]='Revised response'
  assert.deepEqual((await importProfile(papers,conflict)).conflicts,['D13.1'])
  assert.equal((await importProfile(papers,profile(current))).added,5)
  const {records}=await read()
  for(const id of ['D13.1','D13.5','D13.6','D13.10'])
    assert.equal(records['v1/private/'+id],'My answer to '+id+' [Core] Example')
  console.log('Original and replacement rosters import separately with stable keys')
}finally{await rm(papers,{recursive:true,force:true})}

const base=await realpath(await mkdtemp(join(tmpdir(),'caio-storage-')))
try {
  const run=backups(base)
  const mini={deadline:Date.now(),submitted:false,answers:['one','','three']}
  const verifyMini=(paper,order='theory')=>run({action:'verify',file:{schema:1,records:{
    'v1/miniTheory/1/0':JSON.stringify(paper),'v1/settings/finalOrder':order
  }}})
  await verifyMini(mini)
  await verifyMini({...mini,submitted:true},'fixed')
  await assert.rejects(verifyMini({...mini,answers:['one']}))
  await assert.rejects(verifyMini({...mini,deadline:-1}))
  await assert.rejects(verifyMini(mini,'unknown'))
  // A learner can see a mixed solution or mock before making a Learn attempt.
  const fields={round:0,hints:0,attempts:[],retest:{workspaceId:'new',answer:'',source:'',exposedSets:['v1/mix/'+'a'.repeat(36)]}}
  const verifyRetest=()=>run({action:'verify',file:{schema:1,records:{'v1/D15.3/Assessment':JSON.stringify(fields),'v1/settings/carry25':'D27'}}})
  await verifyRetest()
  fields.retest.exposedSets=['bad']
  await assert.rejects(verifyRetest())
  const fixture={questions:['D01.1 [Core] Example','line A','line B'],solutions:['D01.1 [Core] Example key'],
    notes:['Example'],errors:[],study:[]}
  await assert.rejects(importProfile(base,{...fixture,solutions:[]}))
  assert.equal((await importProfile(base,fixture)).added,2)
  assert.equal((await importProfile(base,fixture)).added,0)
  const first=await run({action:'current'})
  assert.equal(first.records['v1/private/D01.1'],'line A\nline B')
  const records={...first.records,'v1/private/Notes':'edited',
    'v1/D03.P1/Notes':'practice','v1/D13/official':'practice result',
    'v1/D12/Editor':'# draft','v1/D12/Runs':'[]',
    'v1/D12/Project':JSON.stringify({files:{'x.py':'x=1'},mode:'quick',notebook:true}),
    'v1/mock/D26':JSON.stringify({version:1,day:'D26',deadline:100,answers:{'D26.1':'sample'}})}
  const mixKey='v1/mix/11223344-1122-1122-1122-112233445566'
  records[mixKey]=JSON.stringify({version:1,order:1,mode:'Mixed',done:false,tasks:['D01.P2','D03.P2','D24.4'].map(id=>({id,answer:'my draft',reason:'invariant',repeat:false,help:false}))})
  for(const key of [mixKey,'v1/D12/Project','v1/mock/D26']){
    await assert.rejects(run({action:'save',expected:first.revision,records:{[key]:'{}'}}))
  }
  const second=await run({action:'save',expected:first.revision,records})
  assert.equal((await run({action:'current'})).records[mixKey],records[mixKey])
  assert.equal((await run({action:'current',ancestor:first.revision})).descendant,true)
  assert.deepEqual((await importProfile(base,fixture)).conflicts,['Notes'])
  assert.equal((await run({action:'current'})).records['v1/private/Notes'],'edited')
  await assert.rejects(run({action:'save',expected:first.revision,records}))
  await assert.rejects(run({action:'save',expected:second.revision,records:{'v1/D05.1/Assessment':'{}'}}))
  const folder=join(base,'backups')
  assert.equal((await readdir(folder)).filter(f=>f.endsWith('.blob')).length,new Set([...Object.values(first.records),...Object.values(records)]).size)
  await writeFile(join(folder,'interrupted.tmp'),'partial')
  await writeFile(join(folder,second.revision),'damaged')
  const fallback=await run({action:'current',ancestor:second.revision})
  assert.equal(fallback.descendant,false)
  assert.equal(fallback.damaged,1)
  assert.equal(fallback.revision,first.revision)
  assert.deepEqual(fallback.records,first.records)
  await writeFile(join(folder,first.revision),'damaged')
  await assert.rejects(run({action:'current'}))
  console.log('Private import, stale writes, schema, deduplication and recovery passed')
} finally {await rm(base,{recursive:true,force:true})}

const rotation=await realpath(await mkdtemp(join(tmpdir(),'caio-rotate-')))
try {
  const run=backups(rotation)
  const dir=join(rotation,'backups')
  const records={'v1/private/Notes':'shared','v1/settings/backupMiB':'32'}
  await assert.rejects(run({action:'save',expected:'',records:{...records,'v1/settings/backupMiB':'1'}}))
  await assert.rejects(run({action:'save',expected:'',records:{'v1/notebook/x':'{}'}}))
  const revisions=[]
  for(let i=0;i<5;i++){
    const result=await run({action:'save',expected:revisions.at(-1)??'',records:{...records,'v1/D05.1/Notes':'page '+i}})
    revisions.push(result.revision)
  }
  const {rotate}=await import('./retention.mjs')
  const {readFile}=await import('node:fs/promises')
  const options={folder:dir,filename:/^\d{12}-[a-f0-9]{64}\.json$/,revision:revisions.at(-1),budget:1,
    metadata:async name=>JSON.parse(await readFile(join(dir,name),'utf8')),
    read:revision=>run({action:'read',revision})}
  await writeFile(join(dir,'unrelated.txt'),'leave this file alone')
  await rotate(options)
  const head=await run({action:'current'})
  assert.equal(head.budget,32*1024*1024)
  assert.deepEqual(head.history,revisions.slice(2).reverse())
  for(const revision of head.history){
    assert.equal((await run({action:'read',revision})).records['v1/private/Notes'],'shared')
  }
  assert.equal((await readdir(dir)).filter(name=>name.endsWith('.blob')).length,5)
  assert.equal(await readFile(join(dir,'unrelated.txt'),'utf8'),'leave this file alone')
  const next=await run({action:'save',expected:head.revision,records})
  await writeFile(join(dir,revisions[2]),'damaged')
  const before=await readdir(dir)
  await assert.rejects(rotate({...options,revision:next.revision}))
  assert.deepEqual(await readdir(dir),before)
  console.log('Retention protects recent snapshots, shared records and damaged history')
} finally {await rm(rotation,{recursive:true,force:true})}
