import type {Records} from './store'
import type {Entry} from './Experiments'

// Keep every distinct source, final artifact, observation, assessment and timed run.
export function compact(records:Records){
 const copy={...records}
 for(const [key,raw] of Object.entries(records)){
  if(!/^v1\/D\d{2}(?:\.P?\d+)?\/Runs$/.test(key))continue
  const entries:Entry[]=JSON.parse(raw)
  const seen=new Set<string>()
  let changed=false
  const kept=entries.filter((entry,i)=>{
   const id=JSON.stringify(entry)
   const duplicate=seen.has(id)
   seen.add(id)
   if(duplicate&&i>=10&&!entry.observation&&!entry.csv&&!entry.event&&!entry.checkpoint){
    changed=true
    return false
   }
   return true
  })
  if(changed)copy[key]=JSON.stringify(kept)
 }
 return copy
}
