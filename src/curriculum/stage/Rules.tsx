import {useState} from 'react'
import {Check,Lab,Toggle} from './Tools'
import type {DemoControls} from '../TeachingBlocks'
import sample from './rules-lab.py?raw'

export function Rules({controls}:{controls:DemoControls}){
 const [b,set]=useState(true),[cycle,loop]=useState(false),[reverse,swap]=useState(false)
 const facts=new Set(reverse?['E']:['A'])
 if(b)facts.add('B')
 const rules=[['AB','C'],['C','D'],['DB','E']]
 if(cycle)rules.push(['E','C'])
 const given=new Set(facts)
 const agenda=[...facts],log=['Given '+agenda.join(', ')]
 while(agenda.length){
  const next=agenda.shift()!
  for(const [needs,out] of rules)if(needs.includes(next)&&[...needs].every(x=>facts.has(x))&&!facts.has(out)){
   facts.add(out);agenda.push(out);log.push([...needs].join(' ∧ ')+' → new '+out)
  }
 }
 const proof:string[]=[]
 function prove(goal:string,path=''):boolean{
  const known=given.has(goal)
  proof.push('  '.repeat(path.length)+goal+(known?' ✓':path.includes(goal)?' cycle':''))
  if(known)return true
  return !path.includes(goal)&&rules.some(([needs,out])=>out===goal&&[...needs].every(x=>prove(x,path+goal)))
 }
 const valid=prove(reverse?'A':'E')
 return <><h3>Forward chaining in logic and backward proof</h3>
 <p>Suppose a parcel is scanned (A) and paid (B). These two facts enable clearance C. Clearance enables dispatch D. Dispatch plus payment enables a receipt E. A rule with no premises is a fact. A definite Horn clause has one positive conclusion. A ∧ B → C is the clause ¬A ∨ ¬B ∨ C.</p>
 <p>Our small expert system stores facts, rules and an explanation trail. Forward chaining takes facts from an agenda and fires enabled rules once per new conclusion. Backward chaining starts at the query, tries alternative rules and needs every premise of one rule. This is inference, distinct from D09’s time-series validation.</p>
 <Toggle name="Payment B" value={b} set={set}/><Toggle name="Reverse query and starting fact" value={reverse} set={swap}/><Toggle name="Cycle E → C" value={cycle} set={loop}/>
 <div className="regions"><div>Forward agenda<pre>{log.join('\n')}</pre></div><div>Backward goals<pre>{proof.join('\n')}</pre>{valid?'Proved':'Unproved'}</div></div>
 <p>Without payment there is no derivation of C from A alone. Missing evidence proves neither C nor its negation. A cycle cannot supply its own first fact. For resolution, add ¬E. Resolve against ¬D ∨ ¬B ∨ E and B to obtain ¬D. Continue to ¬C, then ¬A using B. A gives the empty clause.</p>
 <p>For every x, Scanned(x) ∧ Paid(x) → Clear(x). Substituting parcel 7 for x requires both facts about 7. Paid(8) cannot fill the second slot. Use D07.3 to practice unification. A feature vector [1,0] can instead feed a learned classifier. A graphical model can represent uncertain payment given a scan. Neither a high score nor a dependency arrow alone is a proof.</p>
 <Check ask="Given Rain and Cold, Rain ∧ Cold → Ice and Ice → Delay, trace both directions. Can Delay imply Rain?">Forward adds Ice then Delay. Backward requires Ice, then Rain and Cold. Set Delay true and Rain, Cold and Ice false. Both implications hold yet the reversed conclusion fails.</Check>
 <p>Implement the forward procedure with a cycle. Record only new conclusions. A finite set of possible facts bounds the number of successful additions.</p>
 <Lab id="rules-lab" sample={sample} controls={controls}/></>
}
