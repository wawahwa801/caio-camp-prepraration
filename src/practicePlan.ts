import {projectFor} from './labs'
import {categories,validMix} from './mix.mjs'
import {marksLost,type Review} from './study'
import type {Problem} from './contracts'
import inventory from './curriculum/inventory.json'
import {skillId} from './skills'

export type Question=Problem&{title:string;url:string;lesson:{solution:string;mistake:string}}
export type Task={id:string;answer:string;reason:string;repeat:boolean;help:boolean;rating?:'Review'|'Solved'|'Transfer';category?:string}
export type Mix={version:1;mode:string;order:number;tasks:Task[];done:boolean}
export const blocks=Object.values(inventory).flatMap(d=>d.blocks)
export const blockFor=(id:string)=>blocks.find(b=>b.problems.includes(id))
export function sessions(values:Map<string,string>){
 const history:{key:string;mix:Mix}[]=[]
 for(const [key,text] of values)if(key.startsWith('v1/mix/')){
   try{const mix=JSON.parse(text);if(validMix(key,mix))history.push({key,mix})}catch{/* Preserve unreadable imports. */}
 }
 return history.sort((a,b)=>b.mix.order-a.mix.order)
}
// Standalone tasks only. Exclude the timed papers and questions needing a previous project.
const coding=new Set(['D11.2','D15.3','D16.3','D18.4','D20.3','D21.4','D22.3','D22.4','D24.4'])
export function pool(items:Question[]){
 return items.filter(q=>coding.has(q.id)||q.type!=='code'&&q.id.includes('.P')&&
   !/\bD\d\d\b|\b(previous (?:task|problem|exercise)|above|earlier question|same (?:data|graph) as)\b/i.test(q.prompt))
}
export function examined(id:string,values:Map<string,string>,reviews:Review[]){
 const raw=values.get('v1/'+projectFor(id)+'/Runs')
 if(raw)try{
   const runs=JSON.parse(raw)
   if(Array.isArray(runs)&&runs.some(r=>r?.task===id))return true
 }catch{/* Leave damaged records available for recovery. */}
 return reviews.some(r=>r.problemId===id)||['Assessment','Learn','Editor','Scratch'].some(field=>values.get('v1/'+id+'/'+field)?.trim())
}
export function draw(mode:string,items:Question[],values:Map<string,string>,reviews:Review[]):Mix{
 const previous=sessions(values)
 const ids=previous.flatMap(h=>h.mix.tasks.map(t=>t.id))
 const types=mode==='Single coding'?['code']:mode==='Mixed'?['theory','calculation','code']:Array(3).fill(mode==='Written'?'theory':mode==='Coding'?'code':'calculation')
 for(let i=types.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1))
   const tmp=types[i]
   types[i]=types[j]
   types[j]=tmp
 }
 const choices=pool(items).map(q=>{
   const rank=ids.indexOf(q.id)
   const repeat=rank!==-1||examined(q.id,values,reviews)
   return {q,repeat,score:!repeat?0:rank<0?1:2+ids.length-rank,random:Math.random()}
 }).sort((a,b)=>a.score-b.score||a.random-b.random)
 const tasks:Task[]=[]
 for(const type of types){
   const available=choices.filter(c=>c.q.type===type&&!tasks.some(t=>t.id===c.q.id))
   const {q,repeat}=available.find(c=>c.score===available[0].score&&!tasks.some(t=>t.id.slice(0,3)===c.q.id.slice(0,3)))??available[0]
   tasks.push({id:q.id,answer:'',reason:'',help:false,repeat})
 }
 return {version:1,mode,order:(previous[0]?.mix.order??0)+1,tasks,done:false}
}
export function category(r:Review){
 if(r.category)return r.category
 const text=[r.explanation,r.cause,r.skill].join(' ')
 const patterns=[/concept|definition/i,/arith|sign|round|decimal/i,/proof|induct|justif/i,/assum|independen/i,/shape|tensor|dimension/i,/bug|implement|loop|syntax/i,/leak|split|contamin/i,/metric|precision|recall|f1/i,/prompt|misread|interpret/i]
 return categories[patterns.findIndex(p=>p.test(text))]??'Unclassified'
}
export function evidence(id:string,reviews:Review[],tasks:Task[],values:Map<string,string>){
 const rs=reviews.filter(r=>r.problemId===id)
 const mixed=tasks.filter(t=>t.id===id)
 if(rs.some(r=>r.due)||mixed.find(t=>t.rating)?.rating==='Review')return 'Needs review'
 if(rs.some(r=>r.attempt.assisted)&&!rs.some(r=>!r.ungraded&&!r.attempt.assisted&&!marksLost(r.grade)))return 'Developing'
 if(mixed.some(t=>t.rating==='Transfer'&&!t.repeat&&!t.help&&t.answer.trim()&&t.reason.trim()))return 'Transfer demonstrated (self-check)'
 if(rs.some(r=>!r.ungraded&&!r.attempt.assisted&&!marksLost(r.grade)))return 'Independently solved'
 if(rs.length||mixed.some(t=>t.answer.trim())||values.get('v1/'+id+'/Assessment'))return 'Developing'
 if(mixed.length||examined(id,values,rs)||values.get('v1/'+id+'/Notes'))return 'Introduced'
 return 'Unseen'
}
export function priorities(reviews:Review[]){
 const groups=new Map<string,Review[]>()
 for(const r of reviews)groups.set(r.problemId,[...(groups.get(r.problemId)??[]),r])
 return [...groups].map(([id,rs])=>{
   const open=rs.filter(r=>r.due)
   const failed=open.reduce((n,r)=>n+r.checks.filter(c=>c.grade&&marksLost(c.grade)>0).length,0)
   const assisted=rs.some(r=>r.attempt.assisted)&&!rs.some(r=>!r.attempt.assisted&&!r.ungraded&&!marksLost(r.grade))
   return {id,open,failed,assisted,score:open.length?100+open.length*3+failed*5:assisted?1:0}
 }).filter(x=>x.score).sort((a,b)=>b.score-a.score)
}
export function alternative(id:string,items:Question[],seen:(id:string)=>boolean){
 const options=items.filter(q=>q.id!==id&&q.id.includes('.P')&&(skillId(q.id)===skillId(id)||blockFor(id)?.problems.includes(q.id)))
 return options.find(q=>!seen(q.id))??options[0]
}
