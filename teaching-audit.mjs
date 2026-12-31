import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {build} from 'vite'
const {output}=await build({logLevel:'silent',build:{ssr:'src/course.ts',write:false}})
const {lessons,isPractice}=await import('data:text/javascript;base64,'+Buffer.from(output[0].code).toString('base64'))
const read=name=>JSON.parse(readFileSync('src/curriculum/'+name+'.json'))
const stories=read('reasoning'), variants=read('transfer'),inventory=read('inventory')
assert.equal(lessons.length,300)
assert.equal(lessons.filter(x=>isPractice(x.problem.id)).length,184)
assert.equal(lessons.filter(x=>x.problem.priority!=='Enrichment').length,114)
for(const get of [x=>x.problem.prompt,x=>x.solution,x=>x.problem.hints,x=>x.problem.rubric]){
 const records=lessons.map(x=>JSON.stringify(get(x)).toLowerCase().replace(/\s+/g,' '))
 assert.equal(new Set(records).size,300)
}
const words=text=>new Set(text.toLowerCase().match(/[a-z]{3,}/g)??[])
const tokens=lessons.map(x=>words(x.problem.prompt))
const pairs=[]
for(const [i,x] of lessons.entries()){
 const {id,prompt,rubric,hints}=x.problem
 assert.equal(new Set(hints).size,2,id)
 assert.equal(rubric.length,4,id)
 for(const t of [x.prerequisites,x.objective,prompt,x.solution,x.mistake,...hints,...rubric.map(c=>c.criterion)])assert.ok(t?.trim(),id)
 for(let j=0;j<i;j++){
   const common=Array.from(tokens[i]).filter(t=>tokens[j].has(t)).length
   const score=common/(tokens[i].size+tokens[j].size-common)
   if(Number.isFinite(score))pairs.push({score,ids:[lessons[j].problem.id,id]})
 }
}
for(const [id,c] of Object.entries(variants)){
 const x=lessons.find(x=>x.problem.id===id)
 assert.ok(x&&isPractice(id)&&(x.problem.priority==='Enrichment'||['D14.P7','D20.P3'].includes(id)),id)
 assert.ok(c.prompt&&c.hint&&c.answer,id)
}
const lines=['# Teaching review for the v1.0 follow-up','','Run `node teaching-audit.mjs` to check this inventory or append `--write` to refresh it. The structural audit checks all 300 exercises for prerequisite, objective, prompt, two different hints, solution, misconception and four criteria. Prompt texts, hint pairs, reference solutions and full rubrics are distinct after normalizing case and whitespace. See [the answer evidence](KEYS.md) for individual checks. These are structural checks. Open proofs and explanations still require human judgement.','','## Teaching sequence','','Follow the worked example, then attempt **Try it**. Use **Get a starting hint** for a first step or **Check your approach** for the reasoning. All 58 sections let you open these independently. Use **Quick review** at the top for revision. Expand **Another example** to predict an outcome and examine a changed assumption. Before reading the changed case, identify which premise of the explanation it alters. The last column lists ungraded extensions available after solution comparison. The original problem and its marks remain intact.','','| Day | Starting knowledge | Main explanations | Optional predictions | Second cases after Solution |','|---|---|---|---|---|']
for(const [day,chapter] of Object.entries(inventory)){
 const blocks=chapter.blocks.filter(b=>stories[b.anchor])
 assert.ok(blocks.length,day)
 lines.push('| '+[day,chapter.blocks.map(b=>b.requires).join(' / '),chapter.blocks.map(b=>b.heading).join(' / '),blocks.map(b=>stories[b.anchor].title).join(' / '),Object.keys(variants).filter(id=>id.startsWith(day+'.')).join(', ')||'—'].map(s=>s.replaceAll('|','/')).join(' | ')+' |')
}
assert.equal(Object.values(inventory).flatMap(c=>c.blocks).filter(b=>stories[b.anchor]).length,Object.keys(stories).length)
lines.push('','## Pairs to inspect for repetition','','The ten highest overlaps use intersection divided by union of distinct English words of at least three letters. This ignores numbers and symbols. Similar wording can support deliberate progression. Review the mathematical operation before retiring a task.','','| Questions | Word overlap |','|---|---|')
for(const p of pairs.sort((a,b)=>b.score-a.score).slice(0,10))lines.push('| '+p.ids.join(' and ')+' | '+Math.round(100*p.score)+'% |')
const problems=lessons.map(l=>l.problem)
function duration(subset){
 const minutes=subset.reduce((sum,p)=>sum+p.minutes,0)
 return Math.floor(minutes/60)+' h '+String(minutes%60).padStart(2,'0')+' min'
}
const diagnostic=['D04.P7','D07.P4','D09.P5','D14.P9'].map(id=>problems.find(p=>p.id===id))
assert.deepEqual(diagnostic.map(p=>p?.priority),['Enrichment','Enrichment','Core','Core'])
lines.push('','## Planned workload','',
 'The '+problems.filter(p=>!isPractice(p.id)).length+' scheduled exercises total '+duration(problems.filter(p=>!isPractice(p.id)))+'. Across both banks, there are '+duration(problems.filter(p=>p.priority!=='Enrichment'))+' of required work. The supplemental bank, including 15 required exercises, totals '+duration(problems.filter(p=>isPractice(p.id)))+'. Treat these as estimates. Reading and solving can overlap.',
 '', 'Practice hub offers '+diagnostic.map(p=>p.id).join(', ')+' as a '+duration(diagnostic)+' diagnostic with two required and two enrichment exercises. Replace familiar review with a single item when time is tight.')
const topics=read('priority/syllabus-2026')
const labs=readFileSync('src/curriculum/DecisionLab.tsx','utf8')
const coverage=[
 ['D04-1',[75,76,77,81],'Use ring counts to construct a distribution and update it. Explain why a duplicate display adds no evidence.'],
 ['D06-2',[90,91,124],'Compare voting with a squared-error prediction. Estimate what irrelevant dimensions add and propose a threshold split.'],
 ['D07-1',[218],'Trace facts forward and a goal backward. Identify the missing premise without assuming its negation.'],
 ['D08-2',[30,33,34,35,49,50,54],'Draw both paths to one graph state. Compare depth ordering, depth limits and the first depth that reaches a goal. Explain how a game cutoff hides a reply.'],
 ['D09-1',[148,149],'Count tied pairs, select a threshold, then identify the constant baseline behind a negative R².'],
 ['D14-3',[100,118],'Halve component responsibilities. Explain why the mean stays fixed while the estimated proportion changes.'],
 ['D21-1',[80,83,233],'Factor two effects through a hidden common cause. Use the updated risk to decide whether to pay for inspection.'],
 ['D21-2',[82],'Sum over tomorrow’s possible states. Compare the result with conditioning on a known state.'],
 ['D22-1',[45,61],'Compare queue order to irreversible pruning. Calculate the cost of the surviving path.']
]
assert.equal(new Set(coverage.flatMap(([,ids])=>ids)).size,25)
lines.push('','## Priority topics with guided practice','',
 'These ungraded examples rehearse a specific step. They do not certify the entire topic. Follow up with an unfamiliar task without hints before inferring mastery.',
 '','| Lesson | Syllabus numbers | What to listen for |','|---|---|---|')
for(const [anchor,ids,reason] of coverage){
 assert.ok(inventory[anchor.slice(0,3)].blocks.some(b=>b.anchor===anchor))
 assert.ok(labs.includes("'"+anchor+"':{title:"),anchor)
 assert.ok(ids.every(id=>topics[id-1]?.id===id))
 lines.push('| '+anchor+' | '+ids.join(', ')+' | '+reason+' |')
}
const report=lines.join('\n')+'\n'
if(process.argv.includes('--write'))writeFileSync('TEACHING.md',report)
else assert.equal(readFileSync('TEACHING.md','utf8'),report)
console.log(lessons.length,'exercises,',Object.keys(stories).length,'worked predictions,',Object.keys(variants).length,'second cases')
