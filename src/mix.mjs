// The same limits apply when loading browser records and restoring folder backups.
export const categories=['Misconception','Arithmetic','Proof gap','Assumption','Shape','Implementation','Leakage','Metric','Prompt interpretation']
export function validMix(key,m){
  const text=s=>typeof s==='string'&&s.length<=30000
  return /^v1\/mix\/[a-f0-9-]{36}$/.test(key)&&m?.version===1&&Number.isSafeInteger(m.order)&&m.order>0&&
    ['Mixed','Written','Calculation','Coding','Single coding'].includes(m.mode)&&typeof m.done==='boolean'&&
    Array.isArray(m.tasks)&&m.tasks.length===(m.mode==='Single coding'?1:3)&&new Set(m.tasks.map(t=>t?.id)).size===m.tasks.length&&
    m.tasks.every(t=>/^D(0[1-9]|1\d|2[0-7])\.P?[1-9]\d?$/.test(t?.id)&&
      typeof t.repeat==='boolean'&&text(t.answer)&&text(t.reason)&&typeof t.help==='boolean'&&
      (!t.rating||m.done&&['Review','Solved','Transfer'].includes(t.rating))&&
      (t.rating!=='Transfer'||(!t.repeat&&!t.help&&t.answer.trim()&&t.reason.trim()))&&
      (!t.category||categories.includes(t.category)))
}
