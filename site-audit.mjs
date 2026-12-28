// Each domain carries two points. Run from the project root with Chrome and the lab environment.
import {spawn} from 'node:child_process'
import {mkdtempSync,openSync,closeSync} from 'node:fs'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
const groups={
  'Curriculum and answer checks':'curriculum timeline teaching-audit first-read snippets mastery practice runner/reviewer',
  'Lesson interactions':'chapter-browser reasoning stage-browser breadth continuity lesson-flow worked-steps alignment',
  'Navigation and access':'launcher planner navigation keyboard syllabus editor-offline polish concept-notes passage',
  'Practice and assessment':'stage-run variants-run grid-evidence submission evidence mock-expiry retest phase-a phase-bc release practice-browser feedback-window',
  'Persistence and integration':'backups recovery isolation integration stream4 backup-size acknowledgement test'
}
const dir=mkdtempSync(join(tmpdir(),'caio-site-audit-'))
console.log('Logs',dir)
const port=Number(process.env.CAIO_TEST_PORT||4729)
const run=(name,cmd,args,offset=0)=>new Promise((resolve,reject)=>{
  const fd=openSync(join(dir,name.replaceAll('/','-')+'.log'),'w')
  const child=spawn(cmd,args,{stdio:['ignore',fd,fd],timeout:600000,
    env:{...process.env,CAIO_AUDIT_ASSETS:'1',CAIO_LABS:'1',CAIO_TEST_PORT:String(port+offset)}})
  closeSync(fd)
  child.on('error',reject)
  child.on('close',code=>{
    console.log(name,code===0?'PASS':'FAIL')
    resolve(code===0)
  })
})
// Vite and the test servers share a separate build, even when the guide is running.
if(!await run('build','npm',['run','build','--','--outDir','.audit-dist']))process.exit(1)
const results=new Map()
async function series(names,offset){
  for(const name of names.split(' ')){
    const script=name+(['first-read','teaching-audit','test','runner/test'].includes(name)?'.mjs':'.test.mjs')
    results.set(name,await run(name,process.execPath,['--require','./chrome-test-exit.cjs',script],offset))
  }
}
const [content,lessons,access,assessment,storage]=Object.values(groups)
await series(content,0)
await Promise.all([series(lessons+' '+storage,0),series(access+' '+assessment,1)])
const labs='runner/test runner/projects runner/examples runner/extended runner/adult runner/browser runner/responsiveness'
await series(labs,2)
let score=0
for(const [area,names] of Object.entries(groups)){
 const list=names.split(' ')
 const passed=list.filter(name=>results.get(name))
 score+=2*passed.length/list.length
 console.log(area,passed.length+'/'+list.length)
}
console.log('Automated regression score out of 10',score.toFixed(2))
console.log('Including lab tests', [...results.values()].filter(Boolean).length+'/'+results.size)
if([...results.values()].includes(false))process.exitCode=1
