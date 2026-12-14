import {budgetKey,validBudget,budgetBytes,rotate,usage} from './retention.mjs'
import {createHash,randomUUID} from 'node:crypto'
import {mkdir,realpath,readFile,readdir,writeFile,rename,link,unlink} from 'node:fs/promises'
import {join,resolve} from 'node:path'

const digest=value=>createHash('sha256').update(value).digest('hex')
const hash=/^[a-f0-9]{64}$/
const filename=/^\d{12}-[a-f0-9]{64}\.json$/
const isObject=x=>x!==null&&typeof x==='object'&&!Array.isArray(x)
function check(condition){if(!condition) throw Error('Invalid backup')}
function validate(key,value){
  check(typeof value==='string')
  if(key==='v1/settings/start') return check(value===''||(/^\d{4}-\d{2}-\d{2}$/.test(value)&&Number.isFinite(Date.parse(value))))
  if(/^v1\/session\/D\d{2}$/.test(key)) return check(Number.isInteger(Number(value))&&Number(value)>=0&&Number(value)<=300)
  if(key===budgetKey) return check(validBudget(value))
  if(/^v1\/notebook\/[\w-]+$/.test(key)){
    const page=JSON.parse(value)
    return check(['title','folder','text'].every(field=>typeof page?.[field]==='string'))
  }
  if(/^v1\/image\/[a-f0-9]{64}$/.test(key)){
    return check(value.length<=2800000&&/^data:image\/(png|jpeg|webp);base64,[a-zA-Z0-9+/]+=*$/.test(value)&&key==='v1/image/'+digest(value))
  }
  if(key==='v1/resume') return check(/^#\/day\//.test(value))
  if(/^v1\/private\/(Notes|Errors|Study|D\d{2}\.\d+)$/.test(key)) return
  if(/^v1\/study\/D\d{2}\.P?\d+\/[\w-]+$/.test(key)){
    const e=JSON.parse(value)
    check('v1/study/'+e.problemId+'/'+e.id===key)
    if(e.kind==='quote') return check(typeof e.quote==='string'&&e.quote.length&&typeof e.block==='string')
    return check(e.kind==='review'&&isObject(e.grade?.credit)&&isObject(e.attempt?.response)&&
      typeof e.attempt.submittedAt==='string'&&Array.isArray(e.checks)&&typeof e.due==='string')
  }
  if(key==='v1/D13/official') return
  if(/^v1\/mock\/D(12|13|19|23|26)$/.test(key)){
    const mock=JSON.parse(value)
    if(mock.workspace!==undefined) validate('v1/'+mock.day+'/Project',mock.workspace)
    if(mock.runs!==undefined) validate('v1/'+mock.day+'/Runs',mock.runs)
    if(mock.credit!==undefined) check(isObject(mock.credit)&&Object.values(mock.credit).every(m=>isObject(m)&&Object.values(m).every(Number.isFinite)))
    return check((mock.source===undefined||typeof mock.source==='string')&&mock.version===1&&'v1/mock/'+mock.day===key&&Number.isFinite(mock.deadline)&&
      (mock.finishedAt===undefined||Number.isFinite(mock.finishedAt))&&isObject(mock.answers)&&
      Object.entries(mock.answers).every(([id,text])=>/^D\d{2}\.\d+$/.test(id)&&id.startsWith(mock.day+'.')&&typeof text==='string'))
  }
  check(/^v1\/D\d{2}\.P?\d+\/(Learn|Review|Notes|Assessment)$/.test(key)||
    /^v1\/D\d{2}(?:\.P?\d+)?\/(Editor|Runs|Project)$/.test(key))
  if(key.endsWith('/Project')){
    const project=JSON.parse(value)
    return check(isObject(project.files)&&Object.values(project.files).every(x=>typeof x==='string')&&
      ['quick','full','fallback'].includes(project.mode)&&typeof project.notebook==='boolean')
  }
  if(key.endsWith('/Assessment')){
    const a=JSON.parse(value)
    check(Array.isArray(a.attempts)&&a.attempts.every(x=>isObject(x.credit)))
  }
  if(key.endsWith('/Runs')){
    const runs=JSON.parse(value)
    check(Array.isArray(runs)&&runs.every(x=>typeof x.source==='string'))
  }
}

export async function privateDir(base,name){
  const folder=resolve(base,name)
  await mkdir(folder,{recursive:true,mode:0o700})
  check(await realpath(folder)===folder)
  return folder
}

// Publish only complete files. A second writer cannot replace an existing revision.
async function publish(path,data,replace=false){
  const temp=path+'.'+randomUUID()+'.tmp'
  await writeFile(temp,data,{mode:0o600,flag:'wx'})
  if(replace) return rename(temp,path)
  try { await link(temp,path) }
  finally { await unlink(temp) }
}

export function backups(base){
  const folder=join(base,'backups')
  const path=name=>join(folder,name)
  async function metadata(revision){
    check(typeof revision==='string'&&filename.test(revision))
    const data=await readFile(path(revision),'utf8')
    check(revision.slice(13,-5)===digest(data))
    const manifest=JSON.parse(data)
    check(manifest.schema===1&&isObject(manifest.files)&&Array.isArray(manifest.parents)
      &&manifest.parents.every(p=>filename.test(p))&&Number.isFinite(Date.parse(manifest.date)))
    return manifest
  }
  async function descends(revision,ancestor){
    if(!ancestor) return true
    while(revision&&revision!==ancestor){
      const [parent]=(await metadata(revision)).parents
      if(!parent||parent.slice(0,12)>=revision.slice(0,12)) return false
      revision=parent
    }
    return revision===ancestor
  }
  async function read(revision,checked){
    const manifest=await metadata(revision)
    const records={}
    for(const [key,id] of Object.entries(manifest.files)){
      check(hash.test(id))
      if(checked?.get(id)?.has(key)) continue
      const bytes=await readFile(path(id+'.blob'))
      check(digest(bytes)===id)
      const value=JSON.parse(bytes)
      validate(key,value)
      if(checked){
        if(!checked.has(id)) checked.set(id,new Set())
        checked.get(id).add(key)
      }
      records[key]=value
    }
    return {revision,date:manifest.date,records}
  }
  async function current(){
    await privateDir(base,'backups')
    const names=(await readdir(folder)).filter(n=>filename.test(n)).sort().reverse()
    let damaged=0
    for(const name of names){
      try {
        const snapshot=await read(name)
        return {...snapshot,damaged,history:names.slice(damaged,damaged+25)}
      } catch(error){
        if(error.code&&error.code!=='ENOENT') throw error
        damaged++
      }
    }
    if(damaged) throw Error('No verified revision')
    return {records:{},revision:'',date:'',history:[],damaged}
  }
  async function save(expected,records){
    check(isObject(records))
    const previous=await current()
    if(previous.revision!==expected) throw Error('Revision changed')
    const files={}
    for(const [key,value] of Object.entries(records)){
      validate(key,value)
      const data=JSON.stringify(value),id=digest(data)
      files[key]=id
      if(previous.records[key]===value) continue
      const target=path(id+'.blob')
      try {await publish(target,data)}
      catch(error){
        if(error.code!=='EEXIST') throw error
        if(digest(await readFile(target))!==id) await publish(target,data,true)
      }
    }
    const data=JSON.stringify({schema:1,parents:expected?[expected]:[],date:new Date().toISOString(),files})
    const names=(await readdir(folder)).filter(n=>filename.test(n)).sort()
    const seq=Number(names.at(-1)?.slice(0,12)??0)+1
    const revision=String(seq).padStart(12,'0')+'-'+digest(data)+'.json'
    if((await current()).revision!==expected) throw Error('Revision changed')
    await publish(path(revision),data)
    const verified=await read(revision)
    try {
      await rotate({folder,filename,metadata,read,revision,budget:budgetBytes(records)})
    } catch {
      // A cleanup failure must not invalidate the just-verified save.
      verified.retentionPaused=true
    }
    return verified
  }
  let tail=Promise.resolve()
  return command=>{
    const result=tail.then(async()=>{
      switch(command.action){
        case 'current':{
          const head=await current()
          try {head.descendant=await descends(head.revision,command.ancestor)}
          catch {head.descendant=false}
          head.bytes=(await usage(folder,filename)).bytes
          head.budget=budgetBytes(head.records)
          return head
        }
        case 'read':return read(command.revision)
        case 'save':return save(command.expected,command.records)
        default:throw Error('Unknown action')
      }
    })
    tail=result.catch(()=>{})
    return result
  }
}
