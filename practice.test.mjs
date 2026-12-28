import {randomUUID} from "node:crypto"
import {createServer} from 'vite'
import assert from 'node:assert/strict'
import {validMix} from './src/mix.mjs'
const s=await createServer({server:{middlewareMode:true,hmr:false,watch:null,ws:false},optimizeDeps:{noDiscovery:true}})
try{
 const {lessons}=await s.ssrLoadModule('/src/course.ts')
 const {parseCsv}=await s.ssrLoadModule('/src/CsvPreview.tsx')
 assert.deepEqual(parseCsv('\uFEFFID,target\r\n07,"a,b"\r\n7,"a""b\nc"\n'),[['ID','target'],['07','a,b'],['7','a"b\nc']])
 const {examined}=await s.ssrLoadModule('/src/practicePlan.ts')
 for(const group of ['D15','D16']){
   const saved=new Map([['v1/'+group+'/Runs',JSON.stringify([{task:group+'.3',status:'ok',action:'test'}])]])
   assert.equal(examined(group+'.3',saved,[]),true)
   assert.equal(examined(group+'.2',saved,[]),false)
 }
 const {draw,pool,evidence,priorities,category,blocks}=await s.ssrLoadModule('/src/practicePlan.ts')
 const items=lessons.map(l=>l.problem)
 const eligible=pool(items)
 console.log(eligible.length,'standalone prompts')
 for(const q of eligible)assert.ok(blocks.some(b=>b.problems.includes(q.id)))
 const single=draw('Single coding',items,new Map(),[])
 assert.equal(single.tasks.length,1)
 assert.ok(validMix('v1/mix/'+randomUUID(),single))
 assert.equal(items.find(x=>x.id===single.tasks[0].id).type,'code')
 for(const mode of ['Coding','Mixed','Written','Calculation']){
  const values=new Map(),seen=new Set()
  for(let i=0;i<8;i++){
   const mix=draw(mode,items,values,[])
   assert.equal(mix.order,i+1)
   const key='v1/mix/'+randomUUID()
   assert.ok(validMix(key,mix))
   for(const task of mix.tasks){
    assert.equal(task.repeat,seen.has(task.id))
    seen.add(task.id)
   }
   if(mode==='Coding'&&i<3)assert.equal(seen.size,(i+1)*3)
   values.set(key,JSON.stringify({...mix,done:true}))
  }
 }
 const id='D06.1',values=new Map()
 const clean={problemId:id,grade:{max:2,credit:{a:2}},checks:[],attempt:{assisted:false}}
 const help={...clean,attempt:{assisted:true}}
 const failed={...clean,due:'tomorrow',cause:'data leakage',grade:{max:2,credit:{a:0}}}
 assert.equal(category(failed),'Leakage')
 assert.equal(priorities([help,failed])[0].open.length,1)
 assert.equal(priorities([help,clean]).length,0)
 assert.equal(evidence(id,[],[],values),'Unseen')
 assert.equal(evidence(id,[help],[],values),'Developing')
 assert.equal(evidence(id,[clean],[],values),'Independently solved')
 assert.equal(evidence(id,[clean,failed],[],values),'Needs review')
 const transfer={id,answer:'result',reason:'explanation',repeat:false,help:false,rating:'Transfer'}
 assert.equal(evidence(id,[help],[transfer],values),'Developing')
 assert.match(evidence(id,[],[transfer],values),/^Transfer/)
 assert.doesNotMatch(evidence(id,[],[{...transfer,repeat:true}],values),/^Transfer/)
 assert.equal(evidence(id,[failed],[transfer],values),'Needs review')
 console.log('Draws, repeats, backup schema, assisted work and conflicting evidence passed')
}finally{await s.close()}
