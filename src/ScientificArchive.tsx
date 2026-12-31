import retired from './curriculum/retiredScientific.json'
import type {SimulationRecord} from './Simulation'
import type {Entry} from './study'

// These IDs must never be assigned to the replacement lesson.
export const retiredQuestion=(id:string)=>Object.hasOwn(retired,id)

function marks(credit?:Record<string,number>){
  return credit ? ' · '+Object.values(credit).reduce((a,b)=>a+b,0)+' points' : ''
}

export function ScientificArchive({values}:{values:Map<string,string>}){
  const papers:SimulationRecord[]=[]
  const notes:Record<string,string[]>={}
  for(const [key,value] of values){
    if(!value)continue
    if(/^v1\/mock\/D13(\/\d+)?$/.test(key)){
      try{papers.push(JSON.parse(value))}catch{/* Keep damaged records in the original backup. */}
      continue
    }
    const [,kind,id]=key.split('/')
    const problem=kind==='study'||kind==='private'?id:kind
    if(!retiredQuestion(problem))continue
    const list=notes[problem]??=[]
    if(kind==='study'){
      const entry:Entry=JSON.parse(value)
      list.push(entry.kind==='quote'?[entry.quote,entry.annotation].filter(Boolean).join('\n'):
        [entry.attempt.submittedAt+marks(entry.grade?.credit),...Object.values(entry.attempt.response),entry.cause,entry.fix].filter(Boolean).join('\n'))
    }else list.push(key.split('/').at(-1)+'\n'+value)
  }
  const official=values.get('v1/D13/official')
  const seen=values.get('v1/seen/D13')
  if(!papers.length&&!official&&!seen&&!Object.keys(notes).length)return null
  return <details className="scientific-archive">
    <summary>Previous Day 13 · Scientific round archive</summary>
    <p>Read-only. These attempts and notes remain in your backups. They do not count towards the new lesson.</p>
    {official&&<blockquote>{official}</blockquote>}
    {seen&&<p>Seen tasks · {seen}</p>}
    {papers.map(paper=><details key={paper.deadline}>
      <summary>{paper.finishedAt?'Submitted':'Unfinished'} · {new Date(paper.finishedAt??paper.deadline).toLocaleString()}</summary>
      {Object.entries(retired).filter(([id])=>!id.includes('.P')).map(([id,q])=><section key={id}>
        <h4>{id} · {q.title}{marks(paper.credit?.[id])}</h4>
        <p>{q.prompt}</p><blockquote>{paper.answers?.[id]||'No response saved'}</blockquote>
      </section>)}
    </details>)}
    {Object.entries(retired).map(([id,q])=>notes[id]&&<details key={id}>
      <summary>{id} · {q.title}</summary><p>{q.prompt}</p>
      {notes[id].map((text,i)=><blockquote key={i}>{text}</blockquote>)}
    </details>)}
  </details>
}
