import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {build} from 'vite'

const {output}=await build({logLevel:'silent',build:{ssr:'src/course.ts',write:false}})
const {days,lessons,readings,objectives,schedule}=await import('data:text/javascript;base64,'+Buffer.from(output[0].code).toString('base64'))
const ids=lessons.map(l=>l.problem.id)
assert.deepEqual(ids,['D05','D06'].flatMap(day=>[1,2,3,4,5].map(i=>day+'.'+i)))
assert.equal(new Set(lessons.map(l=>l.problem.solutionId)).size,10)
assert.equal(new Set(lessons.map(l=>l.problem.prompt)).size,10)
for (const day of days) {
  const entries=lessons.filter(l=>l.problem.id.startsWith(day.id+'.'))
  assert.deepEqual(day.blocks.flatMap(b=>b.problems),entries.map(l=>l.problem.id))
  assert.equal(entries.reduce((sum,l)=>sum+l.problem.minutes,0),270)
  assert.equal(day.minutes,270)
  assert.ok(objectives[day.id])
  assert.equal(schedule[day.id].reduce((sum,[minutes])=>sum+minutes,0),day.minutes)
  assert.ok(day.passRule && !day.originalDate)
  for(const ref of day.resources) assert.equal(new URL(readings[ref][1]).protocol,'https:')
  for(const [i,l] of entries.entries()) {
    const p=l.problem
    assert.ok(day.resources.includes(l.reading))
    for(const field of ['objective','refresher','explanation','example','solution','mistake','exit'])
      assert.ok(l[field].trim(),p.id+' '+field)
    assert.equal(p.sourceLabel,['Priority','Priority','Core','Core','Extension'][i])
    assert.equal(p.priority,i===4?'Enrichment':p.sourceLabel)
    assert.equal(new Set(p.hints).size,2)
    assert.ok(p.hints.every(h=>h.trim()) && Object.keys(p.answerSchema).length)
    assert.equal(new Set(p.rubric.map(r=>r.id)).size,4)
    assert.ok(p.rubric.every(r=>r.max===2 && r.criterion.trim()))
    if (p.type==='code') {
      assert.equal(p.projectId,p.id)
      assert.equal(p.answerSchema.source,'python')
      execFileSync('python3',['-c','import ast,sys; ast.parse(sys.stdin.read())'],{input:l.starter})
    }
  }
}
assert.match(lessons[0].solution,new RegExp('\\b'+(20*16+16+16*3+3)+'\\b'))
console.log('10 lessons, paired keys, day budgets and Python starter syntax passed')
