// Validate archived and live attempts before rendering or importing them.
export function validPaper(key,p){
 const count={D12:3,D19:2,D23:3,D26:6}[p?.day]
 const list=(a,n)=>Array.isArray(a)&&a.length===n&&a.every(x=>typeof x==='string'&&x.trim())
 return !!count&&key==='v1/variant/'+p.day+'/'+p.deadline&&Number.isSafeInteger(p.deadline)&&p.deadline>0&&
  list(p.questions,count)&&list(p.rubric,4)&&typeof p.answer==='string'&&typeof p.source==='string'&&
  (p.solutions===undefined? p.day!=='D26'||/− (\d+)/.test(p.questions[0]):list(p.solutions,count))&&
  (p.finished===undefined||Number.isFinite(p.finished)&&p.finished>0&&p.finished<=p.deadline)
}
