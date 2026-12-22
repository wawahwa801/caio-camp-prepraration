import cases from './mastery.json'

export function Mastery({anchor}:{anchor:string}){
  const prompts=cases[anchor as keyof typeof cases]
  if(!prompts)return null
  return <div role="group" className="mastery" aria-label="Independent practice">
    {prompts.map(({title,prompt,hint,answer})=>
      <details key={title} className="reasoning prediction independent">
        <summary><span>{anchor==='D27-1'?'Recall':'Try without hints'}</span>{title}</summary>
        <p>{prompt}</p>
        <details><summary>Hint</summary><p>{hint}</p></details>
        <details><summary>Compare reasoning</summary><p>{answer}</p></details>
      </details>
    )}
  </div>
}
