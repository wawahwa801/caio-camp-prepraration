// Run from the project root with Chrome and the lab environment.
import {spawn} from 'node:child_process'
import {mkdtempSync,openSync,closeSync} from 'node:fs'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
const groups={
  'Curriculum and answer checks':'curriculum timeline teaching-audit first-read snippets mastery practice runner/reviewer',
  'Lesson interactions':'support chapter-browser reasoning stage-browser breadth continuity lesson-flow worked-steps alignment',
  'Navigation and access':'launcher planner navigation keyboard syllabus editor-offline polish concept-notes passage',
  'Practice and assessment':'stage-run variants-run grid-evidence submission evidence mock-expiry retest phase-a phase-bc release practice-browser feedback-window competition',
  'Persistence and integration':'backups recovery isolation integration stream4 backup-size acknowledgement test'
}
const dir=mkdtempSync(join(tmpdir(),'caio-site-audit-'))
console.log('Logs',dir)
const port=Number(process.env.CAIO_TEST_PORT||4729)
const run=(name,cmd,args,offset=0)=>new Promise((resolve,reject)=>{
  const fd=openSync(join(dir,name.replaceAll('/','-')+'.log'),'w')
  const start=Date.now()
  const child=spawn(cmd,args,{stdio:['ignore',fd,fd],timeout:600000,
    env:{...process.env,CAIO_AUDIT_ASSETS:'1',CAIO_LABS:'1',CAIO_TEST_PORT:String(port+offset)}})
  closeSync(fd)
  child.on('error',reject)
  child.on('close',code=>{
    console.log(name,Date.now()-start+'ms',code===0?'PASS':'FAIL')
    resolve(code===0)
  })
})
// Vite and the test servers share a separate build, even when the guide is running.
if(!await run('build','npm',['run','build','--','--outDir','.audit-dist']))process.exit(1)
const results=new Map()
async function series(names,offset){
  for(const name of names.split(' ')){
    if(name.endsWith('.py')){
      results.set(name,await run(name,'.venv/bin/python',['-B',name],offset))
      continue
    }
    const script=name+(['first-read','teaching-audit','test','runner/test'].includes(name)?'.mjs':'.test.mjs')
    results.set(name,await run(name,process.execPath,['--require','./chrome-test-exit.cjs',script],offset))
  }
}
const [content,lessons,access,assessment,storage]=Object.values(groups)
await series(content,0)
await Promise.all([series(lessons+' '+storage,0),series(access+' '+assessment,1)])
const labs='runner/replay runner/test runner/projects runner/examples runner/extended runner/adult runner/browser runner/responsiveness runner/setup_test.py runner/reference_checks.py'
await series(labs,2)
const failed=[...results].filter(([,passed])=>!passed).map(([name])=>name)
console.log(failed.length?'INCOMPLETE':'PASS', (results.size-failed.length)+'/'+results.size,'suites including Python labs')
for(const [area,names] of Object.entries({...groups,'Python labs':labs})){
 const list=names.split(' ')
 console.log(area,list.filter(name=>results.get(name)).length+'/'+list.length)
}
if(failed.length){
  console.error('Failed suites',failed.join(', '))
  process.exitCode=1
}
