// Independent reference map transcribed from Timeline paragraphs, not inferred from the bank.
// Each digit after the range start selects a section. * requires the whole day.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import './chapters.mjs'

const read=name=>JSON.parse(readFileSync('src/curriculum/'+name+'.json','utf8'))
const inventory=read('inventory')
const expected=[
  [56,'1122*','assumption|experiment log'],
  [63,'****','partial derivative|halves the distance'],
  [69,'****','margin|stationarity|distance'],
  [75,'***','denominator|hidden class'],
  [80,'12333*333','broadcast|same device|validation'],
  [91,'1121222**','ColumnTransformer|boosting'],
  [105,'*2**','Satisfiable|substitution'],
  [111,'****','consistency|AC-3'],
  [117,'*22*','precision|forward chaining'],
  [123,'**2*','ReLU|Saturated'],
  [129,'**1*','gradients|initialization'],
  [141,'11122222*','metric|standard deviation'],
  [152,'212**','invariant|unseen'],
  [159,'1234**22*','squared|responsibilities|DBSCAN|eigenbasis'],
  [170,'11222***','discounted|Q-learning'],
  [180,'**1112222*','row maximum|Shuffle'],
  [192,'1222221*2*','stride|normalization'],
  [204,'12222****','bigrams|negative infinity'],
  [221,'111222**','template|intercept'],
  [231,'11222*1**','Population risk|shatter'],
  [242,'1112***1*','eliminating|log likelihood'],
  [253,'**212*1*','weight 1.5|preconditions'],
  [263,'1122222**','metric direction|failure'],
  [274,'**12212*2***','variance|Autoencoder'],
  [288,'12222122*','recoverable|postmortem'],
  [300,'1111112*','unseen|assumptions'],
  [310,'**2*','derive|organizers']
]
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
