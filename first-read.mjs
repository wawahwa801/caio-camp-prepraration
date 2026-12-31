// First-read template audit. Run on a checkout, or pass a directory with its curriculum files.
// Grades support available to a novice on the main path, never student understanding.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const dir=process.argv[2]??'src/curriculum'
const load=name=>JSON.parse(readFileSync(dir+'/'+name+'.json','utf8'))
const data=load('inventory'), readiness=load('readiness')
const chapter=readFileSync(dir+'/Chapter.tsx','utf8')
const headings=Object.fromEntries([...chapter.matchAll(/'(D\d\d-\d)':\{([^\n]+?)\}/g)].map(([,id,content])=>[id,[...content.matchAll(/(\d+):'/g)].map(m=>+m[1])]))
const words=t=>t.trim().split(/\s+/).length
// Existing visible cross-references and opening questions that anticipate the same example.
const handoffs=new Set(['D03-2','D03-3','D05-2','D05-3','D10-1','D11-2','D14-1','D26-2','D27-2'])
const anticipates=new Set(['D02-2','D03-2','D04-1','D05-2','D08-2','D10-1','D14-3','D15-1','D16-1','D19-2','D23-2','D24-2','D27-1'])
const rows=[]
const criteria=['Question','Prerequisite','Opening check','Worked reasoning','Independent practice','Paragraph pace','Signposting','Predict a worked step','Correct a misconception','Carry forward']
for(const [day,d] of Object.entries(data)){
 for(const b of d.blocks){
  const id=b.anchor,i=b.introduction,r=readiness[id],ps=b.lesson.split('\n\n')
  let span=0,max=0
  for(const [j,p] of ps.entries()){
   if(headings[id]?.includes(j)||b.signposts?.[j])span=0
   span+=words(p)
   max=Math.max(span,max)
  }
  const w=b.prediction
  const supports=[
    i.heading.endsWith('?')&&i.paragraphs.length>0,
    b.requires&&r?.question&&r.reason,
    i.question&&i.answer&&chapter.includes('Show reasoning'),
    b.example&&words(b.example)>=10&&b.lesson,
    b.practice&&b.check&&chapter.includes('Check your approach'),
    Math.max(...ps.map(words))<=60,
    max<=140,
    (!chapter.includes('function WorkedStep')&&anticipates.has(id))||w?.question.endsWith('?')&&w.options.length===2&&new Set(w.options).size===2&&[0,1].includes(w.correct)&&chapter.includes('<WorkedStep'),
    w?.repair&&words(w.repair)>=6&&chapter.includes('prediction.repair'),
    (!chapter.includes('function WorkedStep')&&handoffs.has(id))||b.bridge&&words(b.bridge)>=6&&chapter.includes('section.bridge')
  ]
  rows.push({day,id,earned:supports.map(Boolean),max})
 }
}
assert.equal(rows.length,58)
assert.equal(new Set(rows.map(r=>r.day)).size,27)
const points=rows=>rows.reduce((sum,r)=>sum+r.earned.filter(Boolean).length,0)
const out={score:points(rows)/rows.length,points:points(rows),possible:rows.length*10,
 criteria:Object.fromEntries(criteria.map((k,i)=>[k,rows.filter(r=>r.earned[i]).length])),
 days:Object.fromEntries(Object.keys(data).map(day=>[day,rows.filter(r=>r.day===day).map(r=>({id:r.id,score:points([r]),gaps:criteria.filter((_,i)=>!r.earned[i])}))]))}
console.log(JSON.stringify(out,null,2))
if(!process.argv[2]){
  // A long section can disappear in the course-wide average.
  for(const row of rows){
    assert.ok(row.max<=140,`${row.id} has ${row.max} words between headings (limit 140)`)
  }
  assert.ok(out.score>9.8,'Review the missing supports above')
}
