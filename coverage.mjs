import assert from 'node:assert/strict'

export function coverage(lessons,readings,readingAt) {
  const seen=new Set()
  const rows=lessons.map(({problem:p,title,objective,prerequisites,step,walkthrough,example,exit,reading})=>{
    const {id,priority,sourceLabel,difficulty,minutes,rubric}=p
    assert.ok(!seen.has(id),id)
    assert.notEqual(objective.replace(/[.!]$/,'').toLowerCase(),title.toLowerCase(),id)
    const refs=prerequisites.match(/D\d\d\.P?\d+/g)??[]
    assert.ok(refs.length || prerequisites.startsWith('Entry '),id)
    for(const ref of refs) assert.ok(seen.has(ref),id+' needs earlier teaching in '+ref)
    seen.add(id)
    const output=rubric.filter(r=>!['setup','check'].includes(r.id) || !rubric.some(c=>c.id==='method')).map(r=>r.criterion).join(' / ')
    const source=reading+' '+readingAt(id,reading).section
    const resource=source.split(' ')[0]
    const time=id==='D25.4'?'60–130':id==='D27.4'?'20–65':String(minutes)
    const fields={day:id.slice(0,3),id,objective,prerequisites,priority,sourceLabel,difficulty,time,output,example,exit,source}
    const missing=Object.keys(fields).filter(k=>!fields[k]?.trim())
    if(!readings[resource]) missing.push('resource')
    const cells=[...Object.values(fields),missing.join(', ')||'None',step,walkthrough?.trim()?'Reviewed':'Missing instruction']
    return '| '+cells.map(v=>String(v??'').replaceAll('|','\\|').replaceAll('\n',' ')).join(' | ')+' |'
  })
  return `# Exercise coverage

Generated from the course with \`node curriculum.test.mjs --write-coverage\`. See [curriculum and attribution](CURRICULUM.md).

Entry denotes assumed background. Other prerequisites point to earlier exercises in course order. A reference identifies where to start reviewing a skill. The teaching step column identifies the operation reviewed or added before the worked example. Reviewed means a content review against the assumed starting level. It does not certify independent key verification or learner mastery. See the curriculum for offline test scope.

The ID locates the original exercise in the scheduled or extra practice set. R numbers identify companion readings in [the catalogue](src/curriculum/lesson.ts). D08.P1–P3 are adaptations credited in the curriculum. Extra practice is outside the scheduled budget.

| Day | ID | Objective | Prerequisites | Priority | Source label | Difficulty | Minutes | Assessed output | Worked example | Exit check | Reading or adaptation | Missing metadata | Teaching step | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
${rows.join('\n')}
`
}
