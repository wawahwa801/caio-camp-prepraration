import {readFile,writeFile} from 'node:fs/promises'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {createHash} from 'node:crypto'
import {backups,privateDir} from './backups.mjs'
import {home} from './runner/runtime.mjs'

function parse(lines){
  const items=new Map()
  let current
  for(const line of lines){
    const match=/^(D\d{2}\.\d+)\s+\[/.exec(line)
    if(match){
      if(items.has(match[1])) throw Error('Duplicate question ID')
      current=[]
      items.set(match[1],current)
    } else if(/^DAY \d+/.test(line)) current=undefined
    else if(/^D\d/.test(line.trim())) throw Error('Uncertain question boundary')
    else if(current) current.push(line)
    else if(items.size&&line.trim()) throw Error('Unmatched response')
  }
  return items
}
function content(lines){
  let first=0,end=lines.length
  while(first<end&&!lines[first].trim()) first++
  while(end>first&&!lines[end-1].trim()) end--
  return lines.slice(first,end).join('\n')
}
export async function importProfile(base,source){
  for(const key of ['questions','solutions','notes','errors','study']){
    if(!Array.isArray(source[key])||source[key].some(x=>typeof x!=='string')) throw Error('Invalid tab')
  }
  const questions=parse(source.questions),solutions=parse(source.solutions)
  if(!questions.size||questions.size!==solutions.size||[...questions.keys()].some(id=>!solutions.has(id)))
    throw Error('Question and solution IDs differ')
  const entries=[...questions].map(([id,lines])=>[id,content(lines)]).filter(([,text])=>text)
  const answers=entries.length
  for(const [key,lines] of [['Notes',source.notes],['Errors',source.errors],['Study',source.study]]){
    const text=content(lines)
    if(text) entries.push([key,text])
  }
  const data=JSON.stringify(source)
  const archive=join(await privateDir(base,'imports'),createHash('sha256').update(data).digest('hex')+'.json')
  try {await writeFile(archive,data,{flag:'wx',mode:0o600})}
  catch(error){if(error.code!=='EEXIST') throw error}
  if(await readFile(archive,'utf8')!==data) throw Error('Archive verification failed')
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
  if(added) await backup({action:'save',expected:revision,records})
  return {matched:questions.size,answers,added,conflicts}
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
  const source=JSON.parse(await readFile(process.argv[2],'utf8'))
  console.log(await importProfile(home,source))
}
