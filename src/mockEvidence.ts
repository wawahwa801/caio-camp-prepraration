import {parser} from '@lezer/python'
import {fresh,snapshot,type Entry,type Project} from './Experiments'

export function sameProject(run:Entry,source:string,project:Project){
  const tested=run.project??fresh
  return tested.mode===project.mode && tested.notebook===project.notebook &&
    snapshot(run.source,tested)===snapshot(source,project)
}

// Compare executable tokens so comments, extra cells and blank files cannot create evidence.
function tokens(source:string){
  const result:string[]=[]
  parser.parse(source).iterate({enter(node){
    if(!node.node.firstChild&&node.name!=='Comment'&&node.to>node.from)
      result.push(source.slice(node.from,node.to))
  }})
  return JSON.stringify(result)
}
export function edited(source:string,starter:string,project:Project){
  const code=tokens(source)
  return code!=='[]'&&(code!==tokens(starter)||Object.values(project.files).some(file=>tokens(file)!=='[]'))
}

// Newest first. A failed or interrupted retest supersedes an older pass.
export function labIssue(runs:Entry[],id:string,source:string,project:Project,starter:string){
  const test=runs.find(r=>r.task===id&&r.action==='test')
  if(!test)return 'Select this task and use Test.'
  if(!sameProject(test,source,project))return 'Project changed. Test this task again.'
  if(test.status!=='ok'||!test.check)return 'Latest Test did not pass.'
  if(test.check.includes('Map checks pending'))return 'Define probe_grid and pass the map tests.'
  if(!edited(source,starter,project))
    return 'Edit the starter and test your work.'
  return ''
}

const prompts:Record<string,string>={
 'D13.1':'Show how you found the minimizer.', 'D13.2':'Show the continuation term for each choice.',
 'D13.3':'Explain how points were assigned.', 'D13.4':'State where independence enters the argument.',
 'D13.5':'Connect each possible cause to a diagnostic.',
 'D26.1':'Show which assumption justifies your curvature claim.', 'D26.2':'Account for both sources of a positive result.',
 'D26.3':'Show your frontier order.', 'D26.4':'State what must be fixed before sampling.',
 'D26.5':'Show which units transmit a gradient.', 'D26.6':'Explain how the evaluation data influenced the decision.',
 'D23.1':'Explain which weakness your plan tests.', 'D19.5':'Tie your selection to experimental evidence.'
}
export function guidance(id:string){return prompts[id]??'Connect your method to a result and justify the decision.'}

export function testSummary(status:string,check:string){
  return (status!=='ok'?'Needs work':check.includes('Map checks pending')?'Partial check':'Passed')+' · '+check
}

export function writtenIssue(raw:string,prompt:string){
  const words=(s:string)=>s.toLowerCase().match(/[\p{L}\p{N}]+/gu)??[]
  const tokens=words(raw)
  const compact=tokens.join(' ')
  if(!compact)return 'Enter an answer.'
  if(/^(i wrote something|placeholder|report here|sample answer|nothing to submit)$/.test(compact))return 'Describe what you did and what the results show.'
  const repeated=Array.from({length:Math.min(32,Math.floor(tokens.length/2))},(_,i)=>i+1)
    .some(size=>tokens.length%size===0&&tokens.every((word,i)=>word===tokens[i%size]))
  const original=words(prompt).join(' ')
  if(compact===original||compact===original+' '+original||((repeated||new Set(tokens).size<2)&&
      !(tokens.length===2&&/[=≤≥⇒↔≡]/.test(raw)))||
    /^(?:i (?:do not|don t|dont) know|no idea|not sure)(?: yet| sorry)?$/.test(compact)||
    /^(i do not know|i don t know|i dont know|no idea|not sure|test answer|no answer|i am unsure)$/.test(compact))
    return 'Give your own argument or calculation.'
  if(tokens.length<3&&!/[=<>≤≥⇒→∈∴≠]/.test(raw))return 'Include a reasoning step.'
  return ''
}
