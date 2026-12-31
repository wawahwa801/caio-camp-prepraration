import {readFile,writeFile} from 'node:fs/promises'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {createHash} from 'node:crypto'
import {backups,privateDir} from './backups.mjs'
import {home} from './runner/runtime.mjs'

function parse(lines,tab,issues){
  const items=new Map()
  let current
  for(const [index,line] of lines.entries()){
    const match=/^(D\d{2}\.\d+)\s+\[/.exec(line)
    if(match){
      if(items.has(match[1])) issues.push(tab+' paragraph '+(index+1)+' duplicate '+match[1])
      current=[]
      items.set(match[1],current)
    } else if(/^DAY \d+/.test(line)) current=undefined
    else if(/^D\d/.test(line.trim())) issues.push(tab+' paragraph '+(index+1)+' uncertain question boundary')
    else if(current) current.push(line)
    else if(items.size&&line.trim()) issues.push(tab+' paragraph '+(index+1)+' unmatched response')
  }
  return items
}
function content(lines){
  let first=0,end=lines.length
  while(first<end&&!lines[first].trim()) first++
  while(end>first&&!lines[end-1].trim()) end--
  return lines.slice(first,end).join('\n')
}
let known
async function originalIds(){
  if(!known){
    const {build}=await import('vite')
    const {output}=await build({logLevel:'silent',root:fileURLToPath(new URL('.',import.meta.url)),
      build:{ssr:'src/course.ts',write:false}})
    const {lessons}=await import('data:text/javascript;base64,'+Buffer.from(output[0].code).toString('base64'))
    // Preserve original paper IDs so archived responses never land on the new D13 lesson.
    const retired=JSON.parse(await readFile(new URL('./src/curriculum/retiredScientific.json',import.meta.url),'utf8'))
    known=new Set([...lessons.map(l=>l.problem.id),...Object.keys(retired)].filter(id=>!id.includes('.P')))
  }
  return known
}

export async function importProfile(base,source,{preview=false}={}){
  for(const key of ['questions','solutions','notes','errors','study']){
    if(!Array.isArray(source[key])||source[key].some(x=>typeof x!=='string')) throw Error('Invalid tab')
  }
  const issues=[]
  const questions=parse(source.questions,'Questions',issues),solutions=parse(source.solutions,'Solutions',issues)
  const ids=await originalIds()
  if(!questions.size) issues.push('No numbered questions')
  for(const id of new Set([...questions.keys(),...solutions.keys()])){
    if(!ids.has(id)) issues.push('Unknown question '+id)
    if(!questions.has(id)||!solutions.has(id)) issues.push('Unpaired ID '+id)
  }
  if(issues.length){
    if(preview) return {issues}
    throw Error(issues.join(', '))
  }
  const entries=[...questions].map(([id,lines])=>[id,content(lines)]).filter(([,text])=>text)
  const answers=entries.length
  for(const [key,lines] of [['Notes',source.notes],['Errors',source.errors],['Study',source.study]]){
    const text=content(lines)
    if(text) entries.push([key,text])
  }
  const backup=backups(base)
  const {revision,records,damaged}=await backup({action:'current'})
  if(damaged) throw Error('Inspect damaged revisions before importing')
  let added=0
  const conflicts=[]
  for(const [id,value] of entries){
    const key='v1/private/'+id
    if(records[key]===undefined){records[key]=value;added++}
    else if(records[key]!==value) conflicts.push(id)
  }
  if(preview) return {matched:questions.size,answers,added,conflicts,issues,
    candidates:entries.map(([id,text])=>({id,lines:text.split('\n').length}))}
  const data=JSON.stringify(source)
  const archive=join(await privateDir(base,'imports'),createHash('sha256').update(data).digest('hex')+'.json')
  try {await writeFile(archive,data,{flag:'wx',mode:0o600})}
  catch(error){if(error.code!=='EEXIST') throw error}
  if(await readFile(archive,'utf8')!==data) throw Error('Archive verification failed')
  if(added) await backup({action:'save',expected:revision,records})
  return {matched:questions.size,answers,added,conflicts}
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
  const preview=process.argv[2]==='--preview'
  const source=JSON.parse(await readFile(process.argv[preview?3:2],'utf8'))
  console.log(await importProfile(home,source,{preview}))
}
