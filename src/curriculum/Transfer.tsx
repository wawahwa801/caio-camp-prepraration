import cases from './transfer.json'
export function Transfer({id}:{id:string}){
  const row=cases[id as keyof typeof cases]
  if(!row)return null
  return <details className="reasoning transfer">
    <summary>Extension · Try a different case (ungraded)</summary>
    <p>{row.prompt}</p>
    <details><summary>Get a starting point</summary><p>{row.hint}</p></details>
    <details><summary>Compare your argument</summary><p>{row.answer}</p></details>
  </details>
}
