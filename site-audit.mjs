// Each domain carries two points. Run from the project root with Chrome and the lab environment.
import {spawn} from 'node:child_process'
import {mkdtempSync,openSync,closeSync} from 'node:fs'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
const groups={
  'Curriculum and answer checks':'curriculum timeline teaching-audit snippets mastery practice',
  'Lesson interactions':'chapter-browser reasoning stage-browser breadth continuity lesson-flow',
  'Navigation and access':'planner navigation keyboard syllabus editor-offline polish',
  'Practice and assessment':'evidence mock-expiry retest phase-a phase-bc release practice-browser feedback-window',
  'Persistence and integration':'backups recovery isolation integration stream4'
}
const dir=mkdtempSync(join(tmpdir(),'caio-site-audit-'))
console.log('Logs',dir)
const port=Number(process.env.CAIO_TEST_PORT||4729)
const run=(name,cmd,args,offset=0)=>new Promise((resolve,reject)=>{
  const fd=openSync(join(dir,name+'.log'),'w')
  const child=spawn(cmd,args,{stdio:['ignore',fd,fd],timeout:600000,
    env:{...process.env,CAIO_LABS:'1',CAIO_TEST_PORT:String(port+offset)}})
  closeSync(fd)
  child.on('error',reject)
  child.on('close',code=>{
    console.log(name,code===0?'PASS':'FAIL')
    resolve(code===0)
  })
})
if(!await run('build','npm',['run','build']))process.exit(1)
const results=new Map()
async function series(names,offset){
  for(const name of names.split(' ')){
    const script=name==='teaching-audit'?'teaching-audit.mjs':name+'.test.mjs'
    results.set(name,await run(name,process.execPath,['--require','./chrome-test-exit.cjs',script],offset))
  }
}
const [content,lessons,access,assessment,storage]=Object.values(groups)
await series(content,0)
await series(lessons+' '+storage,0)
await series(access+' '+assessment,1)
let score=0
for(const [area,names] of Object.entries(groups)){
 const list=names.split(' ')
 const passed=list.filter(name=>results.get(name))
 score+=2*passed.length/list.length
 console.log(area,passed.length+'/'+list.length)
}
console.log('Automated regression score out of 10',score.toFixed(2))
if(score<10)process.exitCode=1
