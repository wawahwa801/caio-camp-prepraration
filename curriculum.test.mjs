import {coverage} from './coverage.mjs'
import {readFileSync,writeFileSync} from 'node:fs'
const labs=JSON.parse(readFileSync('src/labs.json'))
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {build} from 'vite'

const {output}=await build({logLevel:'silent',build:{ssr:'src/course.ts',write:false}})
const {days,lessons,readings,objectives,schedule,phases,mockDays,isPractice}=await import('data:text/javascript;base64,'+Buffer.from(output[0].code).toString('base64'))
// Original labels and time allocations, in exact numeric ID order within each day.
const source=[
  'P25 C30 E35',
  'P25 C30 E35',
  'P25 C30 E35',
  'P25 C30 E35',
  'P35 P50 C75 C60 E50',
  'P35 P55 C80 C55 E45',
  'P25 C30 E35',
  'P25 C30 E35',
  'P25 C30 E35',
  'P25 C30 E35',
  'P25 C35 E30',
  'P40 P55 C65 C65 E45',
  'P45 P55 C60 C60 E50',
  'P40 P45 C65 C65 E55',
  'P35 P40 C75 C65 E55',
  'P35 P45 C85 C50 E55',
  'P40 P45 C85 C50 E50',
  'P35 P40 C80 C65 E50',
  'P35 P60 C90 C65 E50',
  'P40 P45 C65 C60 E60',
  'P40 P45 C65 C65 E55',
  'P40 P45 C70 C65 E50',
  'P35 P55 C75 C70 E35',
  'P35 P40 C65 C70 E60',
  'P35 P45 C60 E60–130',
  'P50 P50 C55 C55 C50 E40',
  'P25 P25 C35 E20–65',
]
assert.equal(days.length,27)
assert.deepEqual(Object.keys(phases),['D01','D07','D12','D19','D26'])
assert.deepEqual([...mockDays],['D12','D19','D23','D26'])
assert.equal(lessons.length,300)
const paperIds=[...mockDays].flatMap(day=>days.find(d=>d.id===day).blocks.flatMap(b=>b.problems).filter(id=>!isPractice(id)))
assert.deepEqual(paperIds,['D12','D19','D23','D26'].flatMap(d=>Array.from({length:d==='D26'?6:5},(_,i)=>d+'.'+(i+1))))
assert.equal(days.reduce((sum,d)=>sum+d.minutes,0),5610)
assert.equal(lessons.filter(l=>isPractice(l.problem.id)).length,184)
for(const extract of [l=>l.problem.id,l=>l.problem.solutionId])
  assert.equal(new Set(lessons.map(extract)).size,300)
// A changed number or punctuation alone does not make a new practice question.
for(const extract of [l=>l.title,l=>l.problem.prompt,l=>l.solution,l=>l.example]){
  const seen=new Map()
  for(const lesson of lessons){
    const words=extract(lesson).toLowerCase().replace(/[^a-z]+/g,' ').trim()
    assert.ok(!seen.has(words),'Repeated text in '+seen.get(words)+' and '+lesson.problem.id)
    seen.set(words,lesson.problem.id)
  }
}
assert.deepEqual(Object.keys(readings),Array.from({length:24},(_,i)=>'R'+(i+1)))
assert.deepEqual(new Set(days.flatMap(d=>d.resources)),new Set(Object.keys(readings)))
const starters={}
for (const [i,day] of days.entries()) {
  assert.equal(day.id,'D'+String(i+1).padStart(2,'0'))
  const entries=lessons.filter(l=>l.problem.id.startsWith(day.id+'.'))
  assert.deepEqual(day.blocks.flatMap(b=>b.problems),entries.map(l=>l.problem.id))
  assert.ok(day.blocks.every(b=>b.slug && b.title && b.problems.length===1))
  const tasks=entries.map(l=>l.problem).filter(p=>!isPractice(p.id))
  const labels=source[i].split(' ')
  assert.deepEqual(tasks.map(p=>p.id),labels.map((_,j)=>day.id+'.'+(j+(day.id==='D13'?6:1))))
  assert.deepEqual(tasks.map(p=>p.sourceLabel[0]+p.minutes),labels.map(x=>x.split('–')[0]))
  assert.ok(day.minutes===([19,26].includes(i+1)?300:i===26?150:i<4||(i>=6&&i<11)?90:270),day.id)
  assert.equal(labels.reduce((sum,s)=>sum+Number(s.slice(1).split('–').at(-1)),0),day.minutes,day.id)
  assert.equal(schedule[day.id].reduce((sum,[minutes])=>sum+minutes,0),day.minutes)
  assert.ok(objectives[day.id] && day.passRule && !day.originalDate)
  for(const ref of day.resources) assert.equal(new URL(readings[ref][1]).protocol,'https:')
  if(mockDays.has(day.id)){
    const companions=entries.filter(l=>isPractice(l.problem.id))
    assert.equal(companions.length,6,day.id)
    assert.ok(companions.every(l=>!l.starter && !l.problem.projectId))
  }
  for(const l of entries) {
    const p=l.problem
    assert.ok(day.resources.includes(l.reading),p.id+' '+l.reading)
    for(const field of ['objective','refresher','explanation','step','walkthrough','example','solution','mistake','exit'])
      assert.ok(l[field].trim(),p.id+' '+field)
    assert.ok(['Introductory','Intermediate','Advanced','Olympiad'].includes(p.difficulty),p.id)
    assert.doesNotMatch(l.walkthrough,/https?:|\bsee (the )?solution\b/i,p.id)
    assert.equal(new Set([l.explanation,l.walkthrough,l.example,p.prompt,l.solution]).size,5,p.id)
    const promoted=['D12.5','D19.5','D23.5','D24.P2'].includes(p.id)?'Priority':
      ['D03.3','D05.5','D07.3','D08.3','D17.5','D22.5','D26.6','D02.P7','D04.P4','D04.P6','D06.P2','D06.P3','D09.P5','D10.P7','D14.P9','D20.P3','D21.P8','D14.P7','D15.P4','D20.P4','D21.P5'].includes(p.id)?'Core':undefined
    assert.equal(p.priority,promoted??(p.sourceLabel==='Extension'?'Enrichment':p.sourceLabel))
    if(isPractice(p.id)) assert.equal(p.priority,promoted??'Enrichment')
    assert.equal(p.solutionId,p.id+'.v1')
    assert.equal(p.hints.length,2)
    assert.equal(new Set(p.hints).size,2)
    assert.ok(p.hints.every(h=>h.trim()) && Object.keys(p.answerSchema).length)
    assert.equal(new Set(p.rubric.map(r=>r.id)).size,4)
    assert.ok(p.rubric.every(r=>r.max===2 && r.criterion.trim()))
    if (p.type==='code') {
      assert.equal(p.projectId,labs[p.id].group??p.id)
      assert.equal(p.answerSchema.source,'python')
      assert.ok(l.starter)
      starters[p.id]=l.starter
    }
  }
}
assert.deepEqual(Object.keys(starters).sort(),Object.keys(labs).sort())
execFileSync('python3',['-c','import ast,json,sys\nfor name,code in json.load(sys.stdin).items(): ast.parse(code, filename=name)'],{input:JSON.stringify(starters)})
assert.doesNotMatch(JSON.stringify({lessons,days,schedule,readings}),/docs\.google\.com|\/Users\/|@gmail\.com|December \d|January [1-3]\b/i)
console.log(days.length+' days, 116 matched IDs, 184 additions, 24 resources and '+Object.keys(starters).length+' Python starters passed')

// Independently reconstruct numerical checkpoints. Open-ended work is assessed by method.
const key=id=>lessons.find(l=>l.problem.id===id).solution.replaceAll(' ','')
function includes(id,...terms){
  for(const term of terms) assert.ok(key(id).includes(String(term)),id+' missing '+term)
}
const dot=(a,b)=>a.reduce((n,x,i)=>n+x*b[i],0)
const gram=[[1,0],[0,1],[1,1]]
includes('D03.1',JSON.stringify(gram.map(x=>gram.map(y=>(1+dot(x,y))**2))))
includes('D04.1',(.3*.8*.7/(.3*.8*.7+.7*.1*.2)).toFixed(4))
includes('D05.1',(20+1)*16+17*3)
includes('D08.2','max(4,2)=4')
includes('D09.1',(70/170).toFixed(4).slice(1))
includes('D10.1',(2*3-1)*3*2)
includes('D14.P10','SSE=4')
includes('D14.2',.25*1+.75*3)
includes('D15.2',2+.25*(-1+.9*6-2),2+.25*(-1-2))
includes('D15.3',(((.9-.04)*.9-.04)*.9-.04).toFixed(4).slice(1))
includes('D16.2',JSON.stringify([1,2].map(x=>[4*x,-8*x])).replaceAll('-','−'))
includes('D17.1',16*(25*3+1))
includes('D17.3',16*10+32*(16*9+1)+10*(32*49+1))
const a=1/(1+Math.exp(-1/Math.sqrt(2)))
includes('D18.2',(2*a).toFixed(3),(4*(1-a)).toFixed(3))
includes('D20.1',Math.sqrt(Math.log(4000)/1000).toFixed(4).slice(1))
includes('D20.P1',Math.ceil(Math.log(10000)/.005))
const rainy=(.6*.2*.3+.4*.8*.6)*.8
includes('D21.3',((.6*.2*.7+.4*.8*.4)*.2+rainy).toFixed(4).slice(1))
const grid=key('D22.4').match(/rows(\d{4}),(\d{4}),(\d{4}),(\d{4})/).slice(1)
assert.equal(grid[0],'1234')
assert.equal(grid[1][0]+grid[2][1],'34')
for(const row of [...grid,...grid.map((_,i)=>grid.map(r=>r[i]).join(''))]) assert.equal([...row].sort().join(''),'1234')
includes('D24.2',...[[1,2],[0,1],[2,1]].map(x=>'('+[[1,1],[2,1],[0,1]].map(y=>dot(x,y)).join(',')+')'))
includes('D26.2',(.02*.95**2+.98*.1**2).toFixed(5).slice(1))
for(const n of [100,1000]) includes('D26.4',Math.sqrt(Math.log(800)/(2*n)).toFixed(5).slice(1))
console.log('Numerical reference checkpoints passed')

const curriculumModule=async name=>{
  const {output}=await build({logLevel:'silent',ssr:{noExternal:true},build:{ssr:'src/curriculum/'+name+'.ts',write:false}})
  return import('data:text/javascript;base64,'+Buffer.from(output[0].code).toString('base64'))
}
const {boxGuide,reviewIds,taskIds}=await curriculumModule('boxGuide')
const idsWithGuidance=[...reviewIds,...taskIds]
assert.equal(new Set(idsWithGuidance).size,idsWithGuidance.length)
for(const id of idsWithGuidance)assert.ok(lessons.some(l=>l.problem.id===id),id)
for(const role of ['teach','task','review']){
  const entries=lessons.filter(l=>boxGuide(l.problem.id)===role)
  assert.ok(entries.length)
  console.log(role,entries.length)
}
const {audit}=await curriculumModule('priority/audit')
const requiredIds=new Set(lessons.filter(l=>l.problem.priority!=='Enrichment').map(l=>l.problem.id))
const targeted=audit.filter(r=>r.coverage==='Covered'&&(!r.questions.length||
  (r.depth==='A'&&!r.questions.some(q=>requiredIds.has(q)))))
assert.equal(targeted.length,120)
const coreTopics=audit.filter(r=>r.depth==='A'&&r.coverage==='Covered')
assert.equal(coreTopics.length,121)
const linked=new Set(audit.flatMap(row=>row.questions))
assert.equal(linked.size,189)
assert.deepEqual([...requiredIds].filter(id=>!linked.has(id)),['D25.1','D25.2','D25.3','D27.1','D27.3'])
assert.equal(new Set(lessons.filter(l=>requiredIds.has(l.problem.id)).flatMap(l=>l.problem.rubric.map(r=>r.criterion))).size,456)
for(const row of coreTopics)assert.ok(row.questions.some(q=>requiredIds.has(q)),row.title)
for(const lesson of lessons.filter(l=>requiredIds.has(l.problem.id))){
  const marks=lesson.problem.rubric.map(r=>r.criterion)
  assert.equal(new Set(marks).size,4,lesson.problem.id)
  assert.ok(!marks.some(m=>/^(State the claim and|Define the quantities and|Identify inputs, expected outputs|Verify the result by substitution|Justify the conclusion with a valid|Show a run or failing case)/.test(m)),lesson.problem.id)
}
assert.equal(new Set(targeted.map(r=>r.check)).size,targeted.length)
for(const row of targeted) assert.ok(row.reason?.length>32,'Missing topic reasoning '+row.id)
const {foundations}=await curriculumModule('foundations')
const {schemas,supplemental}=await curriculumModule('calculations')
assert.equal(lessons.length,300)
assert.deepEqual(Object.keys(foundations),days.map(day=>day.id))
assert.equal(Object.keys(schemas).length,139)
assert.equal(Object.keys(supplemental).length,8)
const checkpoints={...schemas,...supplemental}
assert.equal(Object.keys(checkpoints).length,147)
for(const [id,schema] of Object.entries(schemas)){
  assert.equal(lessons.find(l=>l.problem.id===id)?.problem.type,'calculation',id)
  assert.equal(new Set(schema.labels).size,schema.expected.length)
  assert.ok(schema.expected.every(Number.isFinite))
}
assert.deepEqual(schemas['D05.1'].expected,[32,16,32,3,21*16+17*3])
assert.equal(schemas['D17.1'].expected[1],16*(25*3+1))
assert.equal(schemas['D09.1'].expected.at(-1),140/170)
console.log('27 offline chapters and 147 exercises with numerical checks passed')

const {checkpointSkills,readingAt,rehearsal,resourceGuide}=await curriculumModule('preparation')
const table=coverage(lessons,readings,readingAt)
assert.equal(new Set(lessons.map(l=>l.objective)).size,300)
if(process.argv.includes('--write-coverage')) writeFileSync('COVERAGE.md',table)
assert.ok(readFileSync('COVERAGE.md','utf8')===table,'Refresh COVERAGE.md with node curriculum.test.mjs --write-coverage')
console.log('300 distinct objectives, prerequisite order and coverage table passed')

// The first two practical days must provide inputs without shipping the submission.
for(const [id,inputs] of Object.entries({
  'D05.2':['TensorDataset','random_split','batches','validation'],
  'D05.3':['fashion_pool()', 'random_split', 'validation','model.pt'],
  'D05.4':['128, 8','safe_labels','labels = torch.tensor([0, 2, 8, 9])'],
  'D05.5':['rates =','patience = 3','sweep = []','validation'],
  'D06.2':['DummyClassifier','StratifiedKFold(5','splits','f1_macro','scores'],
  'D06.3':['RandomForestClassifier','GradientBoostingClassifier','splits','result'],
  'D06.4':['RandomForestClassifier','GradientBoostingClassifier','ids =','features =','test.csv']
})){
  for(const part of inputs) assert.ok(starters[id].includes(part),id+' needs '+part)
  assert.doesNotMatch(starters[id],/\.backward\(|\.fit\(|\.to_csv\(|torch\.save\(|cross_validate\(/,id)
}
const lessonById=id=>lessons.find(l=>l.problem.id===id)
const trace=(id,value)=>assert.ok(lessonById(id).walkthrough.includes(value),id+' trace needs '+value)
trace('D05.1',String((4+1)*3+(3+1)*2))
const grad=2*(.5-1)
const m=.1*grad, v=.001*grad**2
trace('D05.2','w≈'+(-.01*(m/.1)/(Math.sqrt(v/.001)+1e-8)).toFixed(2).slice(1))
const f1=(tp,fp,fn)=>2*tp/(2*tp+fp+fn)
trace('D06.2','='+((f1(2,1,0)+f1(0,0,1))/2).toFixed(1).slice(1)+' despite')
trace('D06.3',(.8-.03/Math.sqrt(3)).toFixed(4).slice(1))
trace('D20.1',Math.sqrt(Math.log(100)/400).toFixed(4).slice(1))
trace('D26.4',Math.sqrt(Math.log(60)/100).toFixed(3).slice(1))
console.log('Offline lesson structure, starter boundaries and worked numeric examples passed')

import {verifyNumbers} from './key-evidence.mjs'
const {output:hand}=await build({logLevel:'silent',ssr:{noExternal:true},build:{ssr:'src/curriculum/HandCalculation.tsx',write:false}})
const {numbersVerified,checkpointsMatch}=await import('data:text/javascript;base64,'+Buffer.from(hand[0].code).toString('base64'))
verifyNumbers(checkpoints,checkpointsMatch)
const witness='Final A = (5-3)÷2\nFinal B = sqrt(4)\nFinal C = 2^2-1\nYour answer\n'
assert.ok(checkpointsMatch('D08.3',witness))
assert.ok(!numbersVerified('D08.3',witness))
const {arithmetic}=await curriculumModule('arithmetic')
assert.equal(arithmetic('−2^2 + 3 × (4/2)'),2)
assert.equal(arithmetic('ln(exp(2))'),2)
for(const bad of ['1/0','(3','1 +','2/3/4','alert(1)','2 3','2^99999','9'.repeat(161)])assert.ok(Number.isNaN(arithmetic(bad)),bad)
console.log('Prompt-based numeric keys, fractions, rounding and malformed entries passed')

import {evidenceTable} from './key-evidence.mjs'
const {skillId}=await curriculumModule('../skills')
const {variant}=await curriculumModule('../study')
assert.deepEqual(Object.keys(resourceGuide),Object.keys(readings))
assert.deepEqual(Object.keys(rehearsal),[...mockDays])
assert.equal(checkpointSkills.length,8)
for(const [,prior,repair] of checkpointSkills){
  assert.ok(lessonById(prior)&&lessonById(repair)&&prior<'D11'&&repair<'D12')
}
for(const {problem:{id},reading} of lessons){
  const {section,access,offline}=readingAt(id,reading)
  assert.ok(section&&access&&offline,id)
}
const evidence=evidenceTable(lessons,labs,checkpoints,skillId,variant)
if(process.argv.includes('--write-coverage')) writeFileSync('KEYS.md',evidence)
assert.ok(readFileSync('KEYS.md','utf8')===evidence,'Refresh KEYS.md with node curriculum.test.mjs --write-coverage')
console.log('All key records, component retries, recovery links and reading locators passed')
