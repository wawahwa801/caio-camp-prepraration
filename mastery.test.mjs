import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {transform} from 'esbuild'
const read=name=>readFileSync('src/curriculum/'+name,'utf8')
const chapters=JSON.parse(read('inventory.json'))
const cases=JSON.parse(read('mastery.json'))
const blocks=new Map(Object.values(chapters).flatMap(day=>day.blocks.map(b=>[b.anchor,b])))
assert.deepEqual(Object.keys(cases).map(k=>k.slice(0,3)),Object.keys(chapters))
assert.equal(cases['D27-1'].length,3)
for(const [anchor,list] of Object.entries(cases)){
  assert.ok(blocks.has(anchor))
  for(const c of list)for(const field of ['title','prompt','hint','answer'])assert.ok(c[field].trim(),anchor)
}
assert.equal(new Set(Object.values(cases).flat().map(c=>c.prompt)).size,29)
const {code}=await transform(read('calculations.ts'),{loader:'ts',format:'esm'})
const {schemas}=await import('data:text/javascript;base64,'+Buffer.from(code).toString('base64'))
const vectors=[[1,0],[0,1],[1,1]]
const practice=blocks.get('D03-2').practice
assert.ok(practice.includes('On paper'))
assert.ok(practice.split('D03.1')[1].includes('(1,0), (0,1) and (1,1)'))
assert.deepEqual(vectors.flatMap(([a,b])=>vectors.map(([x,y])=>(1+a*x+b*y)**2)),schemas['D03.1'].expected)
const values=[0,4,4,4]
const means=values.slice(1).map((v,i)=>(v+values[i])/2)
assert.ok(blocks.get('D15-2').check.includes(means.join(', ').replace(/, (\d+)$/,' and $1')))
const mix=(a,b,ratio)=>(a+ratio*b)/(1+ratio)
assert.deepEqual([3,1].map(r=>[mix(1,5,r),mix(0,8,r)]),[[4,6],[3,4]])
for(const pair of ['(4,6)','(3,4)'])assert.ok(blocks.get('D24-1').check.includes(pair))
assert.deepEqual([3,0,1].map(r=>mix(6,2,r)),[3,6,4])
for(const [id,n] of [['D05-3',18/4],['D15-2',2+.5*8],['D18-2',(2+8+50)/3],['D22-2',(.8*2+.2*30).toFixed(1)],['D24-2',94/100/2]]){
 assert.ok(cases[id][0].answer.includes(String(n)),id)
}
console.log('Independent prompts on all 27 days, editor inputs, rolling windows and transfer examples passed')
const accuracy=counts=>counts.reduce((s,[right,total])=>s+right/total,0)/counts.length
const newer=[[9,10],[60,100]],older=[[6,10],[70,100]]
for(const rows of [newer,older]){
 const text=cases['D06-2'][0].answer
 const total=i=>rows.reduce((s,row)=>s+row[i],0)
 assert.ok(text.includes(Math.round(100*accuracy(rows))+'%'))
 assert.ok(text.includes(total(0)+'/'+total(1)))
}
const posteriorOdds=(6/9)*((8+1)/(10+2))/((7+1)/(30+2))
assert.equal(posteriorOdds/(1+posteriorOdds),2/3)
assert.equal(blocks.get('D04-2').example.includes('2/3'),true)
assert.equal((2**2+(-2)**2)/(2**2+(-2)**2+2),.8)
assert.ok(blocks.get('D14-4').example.includes('80%'))
