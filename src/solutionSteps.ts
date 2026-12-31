// Blank lines separate reasoning steps only outside fenced Python blocks.
export function solutionSteps(text:string){
  const steps:{explanation:string;code?:string}[]=[]
  const chunks=text.split(/~~~python\n([\s\S]*?)\n~~~/)
  for(let i=0;i<chunks.length;i+=2){
    for(const paragraph of chunks[i].trim().split(/\n\n+/)){
      if(paragraph)steps.push({explanation:paragraph})
    }
    if(chunks[i+1]){
      const step=steps.at(-1)
      if(step&&!step.code)step.code=chunks[i+1]
      else steps.push({explanation:'',code:chunks[i+1]})
    }
  }
  return steps
}
