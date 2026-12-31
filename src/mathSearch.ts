// Match pasted notation against both LaTeX source and plain-language labels.
const names:Record<string,string>={
  'α':'alpha','β':'beta','γ':'gamma','δ':'delta','Δ':'delta','ε':'epsilon','η':'eta',
  'θ':'theta','λ':'lambda','μ':'mu','π':'pi','σ':'sigma','Σ':'sigma','τ':'tau',
  '∑':'sum','∇':'nabla','∂':'partial','∩':'cap','∪':'cup','∈':'in','√':'sqrt','⊤':'top'
}
const symbols=new Map(Object.entries(names).map(([symbol,name])=>[name,symbol]))
export function mathSearch(text:string){
  return text.toLowerCase().trim()
    .replace(/\\([a-z]+)/g,(token,name)=>symbols.get(name)??token)
    .replace(/\b(alpha|beta|gamma|delta|epsilon|eta|theta|lambda|mu|pi|sigma|tau|nabla|sqrt)\b/g,name=>symbols.get(name)!)
    .toLowerCase()
}
