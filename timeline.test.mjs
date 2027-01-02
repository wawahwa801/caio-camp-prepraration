// Independent reference map transcribed from Timeline paragraphs, not inferred from the bank.
// Each digit after the range start selects a section. * requires the whole day.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import './chapters.mjs'

const read=name=>JSON.parse(readFileSync('src/curriculum/'+name+'.json','utf8'))
const inventory=read('inventory')
import {timelinePlacements as expected} from './timeline-placements.mjs'
const reviewed=JSON.parse(readFileSync('timeline-evidence.json','utf8'))
const digest=block=>createHash('sha256').update(JSON.stringify(block)).digest('hex')
const lessonOnly=(b,term)=>{
  assert.ok(b.lesson.length>=110&&b.example.length>=55&&b.practice.length>=25,b.anchor)
  assert.ok(b.lesson.toLowerCase().includes(term.toLowerCase()),b.anchor+' missing '+term)
  for(const text of [b.lesson,b.example,b.practice]){
    assert.doesNotMatch(text,/^\s*(?:see |read R\d|solution|https?:|D\d\d\.\d)|\b(?:TODO|TBD|placeholder)\b/i,b.anchor)
  }
  // A change to any reviewed concept, explanation or example needs a new content review.
  assert.equal(digest(b),reviewed[b.anchor],b.anchor+' changed since content review')
}
let paragraphs=0
for(const [i,[first,plan,terms]] of expected.entries()){
  const day='D'+String(i+1).padStart(2,'0')
  const {blocks,pass,lines}=inventory[day]
  assert.deepEqual(lines,[first,first+plan.length-1],day)
  assert.ok(pass.length>25)
  assert.equal(blocks.length,terms.split('|').length,day)
  blocks.forEach((block,j)=>lessonOnly(block,terms.split('|')[j]))
  for(const [index,key] of [...plan].entries()){
    assert.ok(key==='*'||blocks[Number(key)-1],day+' paragraph '+(first+index))
    paragraphs++
  }
}
const bad=inventory.D03.blocks[0]
for(const lesson of ['See D03.1','Read R4','Solution only','TODO','https://example.org']){
  assert.throws(()=>lessonOnly({...bad,lesson},'margin'))
}
assert.equal(Object.keys(reviewed).length,58)
console.log('Verified '+paragraphs+' Timeline paragraph placements and 58 reviewed section fingerprints')

// Independently recompute numerical checkpoints, including the values used by figures.
const close=(actual,expected,tolerance=1e-5)=>assert.ok(Math.abs(actual-expected)<tolerance,actual+' vs '+expected)
const sum=a=>a.reduce((total,x)=>total+x,0)
const dot=(a,b)=>sum(a.map((x,i)=>x*b[i]))
close((.9**2-1.1**2)/.2,-2)
const gram=[-1,0,1].map(x=>[-1,0,1].map(y=>(1+x*y)**2))
assert.deepEqual(gram,[[4,1,0],[1,1,1],[0,1,4]])
close(dot([1,-1],[-1,1]),-2)
close(Math.exp(-.25*4),.368,.001)
close(6*.75/(6*.75+9*.25),2/3)
assert.equal(17*28*28,13328)
close(((.8-.7)+(.76-.8))/2,.03)
assert.equal(Math.min(4,1+1)+3,5)
assert.equal(Math.max(Math.min(6,8),Math.min(4,Infinity)),6)
close((1+2/3)/2,5/6)
close((.5+1)/2,.75)
close(-Math.log(3/4),.288,.001)
close((2+6)/2,4)
assert.equal(7-(1+3+5)/3,4)
const points=[0,1,4,5]
let a=0,b=4
for(const [left,right] of [[.81249,3.85097],[1.14044,3.76013]]){
  const density=(x,m)=>Math.exp(-((x-m)**2)/8)
  const r=points.map(x=>density(x,a)/(density(x,a)+density(x,b)))
  const other=r.map(v=>1-v)
  a=dot(points,r)/sum(r)
  b=dot(points,other)/sum(other)
  close(a,left)
  close(b,right)
}
const plot=read('partitions')
assert.equal(plot.rows.length,161)
for(const labels of Object.values(plot.labels))assert.equal(labels.length,161)
const labels=plot.labels.DBSCAN
assert.equal(labels.at(-1),-1)
for(const k of [0,1])assert.equal(labels.filter(x=>x===k).length,80)
close(8/(8+2),.8)
close(2+.25*(4-2),2.5)
close(Math.log(3),1.098612)
assert.deepEqual([1,4,2].map((x,i)=>[4,2,7][i]-x),[3,-2,5])
assert.equal(8*(27+1),224)
close(2/Math.sqrt(8),1/Math.sqrt(2))
close(9/10,.9)
assert.equal(Math.ceil(Math.log(20/.05)/(.02)),300)
close(.96/(.96+.36),8/11)
close((.8*.75+.2*.25)*.8+.35*.2,.59)
close(1+1.5*3,5.5)
assert.equal(sum([3,3,-3,-3]),0)
close(dot([.25,.75],[1,5]),4)
close(dot([.5,.5],[1,5]),3)
close(dot([2,1],[1,3]),5)
close(dot([2,6],[3,1])/4,3)
assert.equal(20+160+90+30,300)
close(4+.5*(2-4),3)
console.log('Numerical and diagram checkpoints passed')

// Extra examples used in the expanded teaching paragraphs.
close((6*1-6),0)
close((2*(2-3)+2),0)
close(Math.exp(-4),.0183,.0001)
const mean=2*.25
close(4*.25-mean**2,.75)
close(Math.sqrt((1+9)/2),Math.sqrt(5))
close(1/(1-.75),4)
close(1/(1-.25),4/3)
close(((2+.01)**2-(2-.01)**2)/.02,4)
close((2*.5+1)/3,2/3)
close((3+1)/(3+1+3),4/7)
console.log('Expanded chapter example checkpoints passed')

// Recompute the extra teaching steps from the input values.
close(4*(1-2*.75)**2,1)
close(.5*.8**2+.5*.2**2,.34)
close((.12-.02-.01)/3,.03)
close(.06/(.06+.02),.75)
close(2+.25*(1+.5*6-2),2.5)
close(2+.25*(1-2),1.75)
close(.25*2+.75*6,5)
close(((2-3)**2+(6-3)**2)/2,5)
close((.6*.2)/(.6*.2+.4*.9),.25)
close((90-9+10-5)/100,.86)
console.log('Supplemental worked calculations passed')

// The snapshot check above detects edits. These checks independently verify
// the numerical claims used in the main lesson and the new practice responses.
const sectionMap=new Map(Object.values(inventory).flatMap(c=>c.blocks.map(b=>[b.anchor,b])))
assert.equal(sectionMap.size,58)
const hints=new Set()
for(const [id,b] of sectionMap){
  assert.ok(b.practiceHint?.trim()&&!hints.has(b.practiceHint),id+' needs its own starting hint')
  assert.ok(![b.check,b.practice,b.example].includes(b.practiceHint),id+' repeats the response or prompt')
  hints.add(b.practiceHint)
  assert.ok(b.heading.trim() && b.check.length>50,id)
  assert.doesNotMatch(b.lesson+' '+b.check,/TODO|TBD|undefined placeholder/,id)
  assert.equal((b.lesson.match(/\$/g)??[]).length%2,0,id)
}
const slope=(f,x,h=1e-5)=>(f(x+h)-f(x-h))/(2*h)
const response=(id,str)=>assert.ok(sectionMap.get(id).check.includes(str),id+' check '+str)
const projects=JSON.parse(readFileSync('src/labs.json','utf8'))
for(const id of ['D05.2','D05.3']){
  assert.equal(projects[id].group,undefined)
  assert.ok(sectionMap.get('D05-2').practice.includes(id))
}
response('D11-2','D07')
// With lazy deletion the old entry is removed, but its edges are never expanded.
const queue=[['S',0]],best=new Map(queue),removed=[]
const edges={S:[['A',4],['B',1]],B:[['A',1]],A:[['G',3]]}
while(queue.length){
  const [state,cost]=queue.sort((a,b)=>a[1]-b[1]).shift()
  removed.push(state+'('+cost+')')
  if(cost!==best.get(state))continue
  for(const [next,step] of edges[state]??[]){
    if(cost+step>=(best.get(next)??Infinity))continue
    best.set(next,cost+step)
    queue.push([next,cost+step])
  }
}
response('D08-1',removed.join(', '))
for(const p of [.2,.8]){
  const joint=[(1-p)**2,(1-p)*p,p*(1-p),p**2].map(prob=>.5*prob)
  close(sum(joint),.5)
  response('D21-1',joint.map(x=>x.toFixed(2)).join(', '))
}
response('D19-1',(300-35-60-90)+' of the 300 minutes')
close(slope(w=>(2*w-1)**2,0),-4)
close(slope(w=>Math.log1p(Math.exp(-2*w)),0),-1)
const nonconvex=w=>(w*w-1)**2
assert.ok(nonconvex(0)>(nonconvex(-1)+nonconvex(1))/2)
close(15/40*6/15+25/40*4/25,10/40)
close(1-(4+4)/2,-3)
const f1=(tp,fp,fn)=>2*tp/(2*tp+fp+fn)
close(f1(2,1,0),4/5)
close(f1(1,0,1),2/3)
response('D09-1','4/5')
const crossEntropy=w=>Math.log1p(Math.exp(-Math.max(0,2*w)*Math.log(3)))
close(slope(crossEntropy,.5),-.5*Math.log(3))
response('D10-2',slope(crossEntropy,.5).toFixed(4).replace('-','−'))
const weights=(a,b)=>points.map(x=>1/(1+Math.exp(((x-a)**2-(x-b)**2)/8)))
const r1=weights(0,4),r2=weights(.81249,3.85097)
const changes=r1.map((r,i)=>Math.abs(r-r2[i]))
assert.equal(points[changes.indexOf(Math.max(...changes))],4)
response('D14-2','x = 4')
close(.6*5,3)
close(.8+.2/4,.85)
close(.52/.59,52/59)
close(.5*.59,.295)
close((3/4+1/2)/2,5/8)
response('D24-2','5/8')
close((2*2+6*4)/(2+4),14/3)
response('D25-2','14/3')
console.log('All practice responses present and revised numerical examples checked')

// Check quantities in the opening questions independently from the examples.
function openingAnswer(anchor,expected){
  const block=inventory[anchor.slice(0,3)].blocks.find(b=>b.anchor===anchor)
  assert.ok(block.introduction.answer.includes(String(expected)),anchor+' should explain '+expected)
}
openingAnswer('D03-3',(1000**2).toLocaleString('en-US'))
openingAnswer('D05-2',(28*28*64).toLocaleString('en-US'))
openingAnswer('D05-2',(16*64).toLocaleString('en-US'))
openingAnswer('D06-2',((.12-.10)/2).toFixed(2))
openingAnswer('D06-2',((25*.12-100*.10)/125).toFixed(3).replace('-','−'))
openingAnswer('D09-1','0/0')
openingAnswer('D10-1',(Math.log(.75)-Math.log(.25)).toFixed(2))
openingAnswer('D16-1',(1/(1+Math.exp(-2))).toFixed(3))
openingAnswer('D23-2',' = '+Math.sqrt([3,3,-3,-3].reduce((sum,v)=>sum+v*v,0)/4)+' degrees')
openingAnswer('D27-1',' = '+(4+.5*(2-4))+'.')
console.log('Revised opening calculations and edge cases passed')
