import {lazy,Suspense} from 'react'
const PracticeLab=lazy(()=>import('./PracticeLab').then(m=>({default:m.PracticeLab})))
import {Extensions} from './Extensions'
import {Depth} from './Depth'
import {useState} from 'react'
import {cases,Case} from './Cases'
import {Gaussian,Joint,Network,Tangent} from './Models'
import {Images,Tokens} from './Generate'
import {days} from '../../course'

const split=days.find(day=>day.id==='D12')!.blocks.find(block=>block.problems.includes('D12.P2'))!
export const units=[
 ...cases.map((item,i)=>({anchor:item.anchor+'-case',title:item.title,minutes:i===0?12:13,Body:()=> <Case item={item}/>})),
 {anchor:'D03-2-gp',title:'Gaussian processes · predicting a curve',minutes:15,Body:Gaussian},
 {anchor:'D16-2-ntk',title:'Neural tangent kernels · shared updates',minutes:10,Body:Tangent},
 {anchor:'D21-1-joint',title:'Joint models, Markov networks and relational data',minutes:18,Body:Joint},
 {anchor:'D12-1-graph',title:'Graph analysis · who is connected?',minutes:12,Body:()=> <Network link={'#/day/12/'+split.slug+'/D12.P2'}/>},
 {anchor:'D24-1-tokens',title:'Language generation · two tokens',minutes:15,Body:Tokens},
 {anchor:'D24-2-images',title:'Generating images and training against a critic',minutes:30,Body:Images}
]
function Unit({unit}:{unit:typeof units[number]}){
 const [opened,open]=useState(false)
 return <details id={unit.anchor} className="stage-one priority-unit" onToggle={e=>{if(e.currentTarget.open)open(true)}}>
 <summary>Extension · {unit.title} · optional {unit.minutes} min</summary>
 {opened&&<unit.Body/>}
 </details>
}
export function Priority({anchor}:{anchor:string}){
 return <><Depth anchor={anchor}/><Suspense fallback={null}><PracticeLab key={anchor} anchor={anchor}/></Suspense><Extensions anchor={anchor}/>{units.filter(u=>u.anchor.startsWith(anchor+'-')).map(u=><Unit key={u.anchor} unit={u}/>)}</>
}
