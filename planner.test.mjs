import assert from 'node:assert/strict'
import {createServer} from 'vite'

const server=await createServer({server:{middlewareMode:true,hmr:false,watch:null},appType:'custom'})
try{
  const {allocation,catchUpDay,available,eligible,routeFor,reviewMinutes,studyPlan,plannedMinutes}=await server.ssrLoadModule('/src/Planner.tsx')
  const {lessons,days,mockDays,isPractice}=await server.ssrLoadModule('/src/course.ts')
  const values=new Map()
  const tasks=days.flatMap(day=>lessons.filter(({problem:p})=>p.id.startsWith(day.id+'.'))
    .map(({problem})=>({...problem,day})))
  const required=tasks.filter(t=>t.priority!=='Enrichment')
  assert.equal(required.length,114)
  for(const id of ['D02.P7','D04.P4','D04.P6','D06.P2','D06.P3','D09.P5','D10.P7','D14.P9','D20.P3','D21.P8','D14.P7','D15.P4','D20.P4','D21.P5','D24.P2']){
    assert.ok(allocation(tasks,values).has(id))
    assert.equal(routeFor(tasks,id,values,()=>false).next.id,id)
  }
  assert.deepEqual(studyPlan('D18',new Map([['v1/budget/D18','90']])).map(([n])=>n),[35,40,15])
  const {studyDays,orderKey}=await server.ssrLoadModule('/src/studyOrder.ts')
  const tail=map=>studyDays(map).slice(-3).map(d=>d.id)
  const {default:inventory}=await server.ssrLoadModule('/src/curriculum/inventory.json')
  const {recall}=await server.ssrLoadModule('/src/curriculum/recall.ts')
  assert.deepEqual(Object.keys(recall),days.map(d=>d.id))
  const labels=['The minimum is seven or eight','−6','Its hinge loss','2/3','x.reshape(x.shape[0], -1)','3','Knows(Li, Li)',
    'No, the child is worth at most 4','Precision rises and recall falls','2','3/4 and 1/4','0.3 then 0.8',
    'No, the outcome was still unknown','4','2/3','Test away from zero on both sides','76','3',
    'No, some original errors may have improved','0.05','A','No, a diagonal can cost 1 instead of 2','1.4',
    '5','The export','−2 times −3','Decode a known case using the saved class order']
  for(const [i,{id}] of days.entries()){
    const check=recall[id]
    assert.equal(check.options[check.correct],labels[i],id)
    assert.equal(new Set(check.options).size,2)
    assert.ok(inventory[id].blocks.some(b=>b.anchor===check.anchor))
  }
  for(const setting of ['fixed','theory']){
    const map=new Map([[orderKey,setting]])
    const expected=studyDays(map).flatMap(d=>inventory[d.id].blocks.flatMap(b=>b.problems))
      .filter(id=>required.some(t=>t.id===id))
    assert.equal(expected.length,114)
    assert.deepEqual(routeFor(tasks,'D01.1',map,()=>false).left.map(x=>x.id),expected)
    for(const [i,id] of expected.entries())
      assert.equal(routeFor(tasks,id,map,x=>x===id).next.id,expected[(i+1)%114],id)
  }
  assert.deepEqual(tail(values),['D26','D25','D27'])
  for(const setting of [['v1/settings/start','2026-12-10'],['v1/session/D25','15'],['v1/session/D26','10'],[orderKey,'fixed']]){
    assert.deepEqual(tail(new Map([setting])),['D25','D26','D27'])
    assert.deepEqual(tail(new Map([setting,[orderKey,'theory']])),tail(values))
  }
  for(const [id,next] of [['D20.2','D20.P4'],['D21.2','D21.4'],['D21.P5','D21.3'],['D22.1','D22.3'],
    ['D24.1','D24.4'],['D24.4','D24.3'],['D24.P2','D24.2'],['D24.2','D26.1'],['D26.6','D25.1'],['D25.3','D27.1']])
    assert.equal(routeFor(tasks,id,values,x=>x===id).next.id,next,id)
  assert.equal(reviewMinutes('D24',values),45)
  const short=new Map([['v1/budget/D25','120']])
  assert.equal(routeFor(tasks,'D25.3',short,()=>false).next.id,'D27.1')
  short.set(orderKey,'fixed')
  assert.equal(routeFor(tasks,'D25.3',short,()=>false).next.id,'D26.1')
  const carried=new Map([...short,['v1/settings/carry25','D27']])
  assert.equal(routeFor(tasks,'D26.6',carried,id=>!['D25.3','D27.1'].includes(id)).next.id,'D25.3')
  assert.equal(routeFor(tasks,'D01.1',carried,()=>false).next.id,'D01.1')
  assert.equal(routeFor(tasks,'D25.3',carried,id=>id<'D25.3').next.id,'D26.1')
  assert.equal(reviewMinutes('D27',carried),5)
  assert.ok(allocation(tasks,carried).has('D25.3'))
  carried.set('v1/session/D27','10')
  assert.equal(routeFor(tasks,'D26.6',carried,id=>!['D25.3','D27.1'].includes(id)).next.id,'D27.1')
  const {compact}=await server.ssrLoadModule('/src/compact.ts')
  const runs=JSON.stringify(Array(12).fill({source:'print(1)'}))
  const cleaned=compact({'v1/D01.1/Runs':runs,'v1/mock/D12':runs})
  assert.equal(JSON.parse(cleaned['v1/D01.1/Runs']).length,10)
  assert.equal(cleaned['v1/mock/D12'],runs)
  assert.equal(catchUpDay(required,new Map([['v1/session/D01','90']]),90),'D02')
  assert.equal(catchUpDay(required,values,0),undefined)
  assert.equal(catchUpDay(required.filter(t=>t.day.id>='D12'),values,260),'D13')
  assert.equal(required.reduce((n,t)=>n+t.minutes,0),4960)
  assert.equal(days.reduce((n,d)=>n+plannedMinutes(d.id,values),0),5610)
  for(const [id,min] of [['D25',120],['D27',90]]){
    const full=studyPlan(id,values)
    const max=plannedMinutes(id,values)
    for(let n=min;n<=max;n+=5){
      values.set('v1/budget/'+id,String(n))
      assert.equal(plannedMinutes(id,values),n)
      assert.ok(studyPlan(id,values).every(([minutes])=>minutes>0))
    }
    assert.deepEqual(studyPlan(id,values),full)
  }
  for(const day of mockDays){
    const first=required.find(t=>t.day.id===day)
    assert.equal(catchUpDay([first],values,plannedMinutes(day,values)-1),undefined)
    assert.equal(catchUpDay([first],values,plannedMinutes(day,values)),day)
    assert.ok(eligible(first,values))
    values.set('v1/session/'+day,'1')
    assert.ok(!eligible(first,values))
    assert.equal(reviewMinutes(day,values),0)
  }
  for(const n of [75,90]){
    values.set('v1/budget/D18',String(n))
    assert.equal(reviewMinutes('D18',values),0)
    assert.deepEqual(required.filter(t=>t.day.id==='D18'&&eligible(t,values)).map(t=>t.id),['D18.1','D18.2'])
    assert.equal(routeFor(tasks,'D18.P1',values,()=>false).next.id,'D18.1')
    assert.equal(routeFor(tasks,'D18.2',values,id=>id==='D18.2').next.day.id,'D20')
  }
  values.set('v1/session/D18','180')
  assert.equal(available('D18',values),0)
  assert.equal(routeFor(tasks,'D18.P1',values,()=>false).next.day.id,'D20')
  assert.equal(routeFor(tasks,'D05.1',values,()=>true).next,undefined)
  console.log('Study totals, compact routes, optional links, lecture conflicts and protected mocks passed')
}finally{await server.close()}
