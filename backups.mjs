import {validMini} from './src/miniTheoryRecord.mjs'
import {validMix,categories} from './src/mix.mjs'
import {validPaper} from './src/paper.mjs'
import {budgetKey,validBudget,budgetBytes,rotate,usage} from './retention.mjs'
import {createHash,randomUUID} from 'node:crypto'
import {mkdir,realpath,readFile,readdir,writeFile,rename,link,unlink} from 'node:fs/promises'
import {join,resolve} from 'node:path'

const digest=value=>createHash('sha256').update(value).digest('hex')
const hash=/^[a-f0-9]{64}$/
const filename=/^\d{12}-[a-f0-9]{64}\.json$/
const isObject=x=>x!==null&&typeof x==='object'&&!Array.isArray(x)
function check(condition){if(!condition) throw Error('Invalid backup')}
const text=x=>typeof x==='string'
const optionalText=x=>x===undefined||text(x)
const validGrade=g=>isObject(g?.credit)&&Number.isFinite(g.max)&&g.max>=0&&
  Object.values(g.credit).every(n=>Number.isFinite(n)&&n>=0)&&
  Object.values(g.credit).reduce((sum,n)=>sum+n,0)<=g.max
const validMetric=m=>text(m?.name)&&Number.isFinite(m.value)&&Number.isFinite(m.baseline)&&['min','max'].includes(m.direction)
function validate(key,value){
  check(typeof value==='string')
  if(/^v1\/miniTheory\/1\/[01]$/.test(key))return check(validMini(JSON.parse(value)))
  if(key.startsWith('v1/mix/'))return check(validMix(key,JSON.parse(value)))
  if(/^v1\/seen\/D(13|26)$/.test(key))return check(value.split('\n').every(id=>id.length<=60))
  if(/^v1\/variant\/D(12|19|23|26)\/\d+$/.test(key)){
    const p=JSON.parse(value)
    check(validPaper(key,p))
    if(p.edition!==undefined)check(Number.isSafeInteger(p.edition)&&p.edition>=1&&p.edition<=1000000)
    if(p.solutions!==undefined)check(Array.isArray(p.solutions)&&p.solutions.length===p.questions.length&&p.solutions.every(text))
    return check('v1/variant/'+p.day+'/'+p.deadline===key&&Number.isSafeInteger(p.deadline)&&
      (p.finished===undefined||Number.isFinite(p.finished))&&[p.questions,p.rubric].every(list=>Array.isArray(list)&&list.every(text))&&
      text(p.answer)&&text(p.source)&&[p.csv,p.submittedCode,p.output,p.checkpoint].every(optionalText)&&
      (p.score===undefined||Number.isFinite(p.score)))
  }
  if(key==='v1/settings/retryDays') return check(/^(1|2|3|5|7|14|21|30)$/.test(value))
  if(/^v1\/time\/D(0[1-9]|1\d|2[0-7])$/.test(key)){
    const fields=JSON.parse(value)
    return check(Array.isArray(fields)&&fields.length===5&&fields.every(n=>typeof n==='string'&&
      (n===''||Number.isInteger(Number(n))&&Number(n)>=0&&Number(n)<=1440&&n.trim()!=='')))
  }
  if(key==='v1/budget/D18') return check(value==='75'||value==='90'||value==='270')
  if(key==='v1/budget/D25'||key==='v1/budget/D27'){
    const n=Number(value)
    return check(Number.isInteger(n)&&n%5===0&&(key.endsWith('D25')?n>=120&&n<=270:n>=90&&n<=150))
  }
  if(key==='v1/settings/finalOrder') return check(value==='theory'||value==='fixed')
  if(key==='v1/settings/carry25') return check(value==='D27'||value==='')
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
    check(text(e.id)&&text(e.problemId)&&text(e.source)&&'v1/study/'+e.problemId+'/'+e.id===key)
    if(e.kind==='quote') return check(optionalText(e.concept)&&optionalText(e.heading)&&typeof e.quote==='string'&&e.quote.length&&typeof e.block==='string'&&
      Number.isInteger(e.start)&&e.start>=0&&e.end===e.start+e.quote.length&&
      [e.before,e.after,e.annotation].every(x=>typeof x==='string'))
    return check((e.category===undefined||categories.includes(e.category))&&e.kind==='review'&&validGrade(e.grade)&&isObject(e.attempt?.response)&&
      (e.rubric===undefined||(Array.isArray(e.rubric)&&e.rubric.every(c=>text(c?.id)&&text(c.criterion)&&Number.isInteger(c.max)&&c.max>0)))&&
      e.attempt.id===e.id&&e.grade.attemptId===e.id&&e.attempt.problemId===e.problemId&&
      typeof e.attempt.assisted==='boolean'&&optionalText(e.explanation)&&
      (e.ungraded===undefined||typeof e.ungraded==='boolean')&&
      Object.values(e.attempt.response).every(x=>typeof x==='string')&&
      [e.prompt,e.skill,e.fix,e.cause,e.due,e.attempt.submittedAt].every(x=>typeof x==='string')&&
      Number.isInteger(e.days)&&e.days>0&&Array.isArray(e.checks)&&e.checks.every(c=>
        typeof c.prompt==='string'&&typeof c.draft==='string'&&Number.isFinite(c.answer)&&
        (!c.grade||validGrade(c.grade))))
  }
  if(/^v1\/evidence\/D(12|19|23)\.5$/.test(key))return check(/^(checked|draft)\n/.test(value)&&value.length<=3010)
  if(key==='v1/D13/official') return
  if(/^v1\/mock\/D(12|13|19|23|26)(\/\d+)?$/.test(key)){
    const mock=JSON.parse(value)
    if(mock.holdout!==undefined) check(Number.isFinite(mock.holdout)&&mock.holdout>=0&&mock.holdout<=1&&Number.isFinite(mock.finishedAt))
    if(mock.workspace!==undefined) validate('v1/'+mock.day+'/Project',mock.workspace)
    if(mock.runs!==undefined) validate('v1/'+mock.day+'/Runs',mock.runs)
    for(const field of ['help','artifact'])if(mock[field]!==undefined)check(isObject(mock[field])&&Object.entries(mock[field]).every(([id,v])=>id.startsWith(mock.day+'.')&&typeof v===(field==='help'?'boolean':'string')))
    if(mock.confirmed!==undefined) check(isObject(mock.confirmed)&&Object.values(mock.confirmed).every(x=>typeof x==='boolean'))
    if(mock.credit!==undefined) check(isObject(mock.credit)&&Object.values(mock.credit).every(m=>isObject(m)&&Object.values(m).every(n=>Number.isInteger(n)&&n>=0&&n<=2)))
    return check((mock.source===undefined||typeof mock.source==='string')&&mock.version===1&&('v1/mock/'+mock.day===key||(Number.isFinite(mock.finishedAt)&&'v1/mock/'+mock.day+'/'+mock.deadline===key))&&Number.isFinite(mock.deadline)&&
      (mock.finishedAt===undefined||Number.isFinite(mock.finishedAt))&&isObject(mock.answers)&&
      Object.entries(mock.answers).every(([id,text])=>/^D\d{2}\.\d+$/.test(id)&&id.startsWith(mock.day+'.')&&typeof text==='string'))
  }
  check(/^v1\/D\d{2}\.P?\d+\/(Learn|Review|Notes|Scratch|Assessment)$/.test(key)||
    /^v1\/D\d{2}(?:\.P?\d+)?\/(Editor|Runs|Project)$/.test(key))
  if(key.endsWith('/Project')){
    const project=JSON.parse(value)
    return check(isObject(project.files)&&Object.values(project.files).every(x=>typeof x==='string')&&
      ['quick','full','fallback'].includes(project.mode)&&typeof project.notebook==='boolean')
  }
  if(key.endsWith('/Assessment')){
    const a=JSON.parse(value)
    check(optionalText(a.alternative)&&optionalText(a.alternativeFor))
    if(a.round!==undefined)check(Number.isInteger(a.round)&&a.round>=0&&a.round<=a.attempts.length)
    if(a.retest!==undefined){
      const r=a.retest
      check(isObject(r)&&(a.round>0||a.round===0&&r.workspaceId!==undefined)&&text(r.answer)&&text(r.source)&&optionalText(r.working)&&optionalText(r.project)&&optionalText(r.runs))
      if(r.exposedSets!==undefined)check(Array.isArray(r.exposedSets)&&r.exposedSets.every(k=>typeof k==='string'&&/^v1\/mix\/[a-f0-9-]{36}$/.test(k)))
      if(r.workspaceId!==undefined)check(typeof r.workspaceId==='string'&&/^[a-zA-Z0-9-]{1,80}$/.test(r.workspaceId))
      if(r.project!==undefined)validate(key.replace(/Assessment$/,'Project'),r.project)
      if(r.runs!==undefined)validate(key.replace(/Assessment$/,'Runs'),r.runs)
    }
    check(Number.isInteger(a.hints)&&Array.isArray(a.attempts)&&a.attempts.every(x=>
      optionalText(x.evidenceIssue)&&optionalText(x.csv)&&optionalText(x.artifact)&&optionalText(x.alternative)&&optionalText(x.working)&&optionalText(x.check)&&optionalText(x.manualCheck)&&optionalText(x.environment)&&text(x.answer)&&text(x.code)&&text(x.at)&&optionalText(x.id)&&isObject(x.credit)&&Object.values(x.credit).every(Number.isFinite)))
  }
  if(key.endsWith('/Runs')){
    const runs=JSON.parse(value)
    check(Array.isArray(runs))
    for(const run of runs){
      check(text(run.source)&&[run.output,run.message,run.snippet,run.status,run.observation,
        run.task,run.action,run.dataset,run.csv,run.plot].every(optionalText))
      if(run.diagnostic!==undefined){
        const d=run.diagnostic
        check(isObject(d)&&['python','check'].includes(d.kind)&&text(d.label)&&text(d.tip)&&optionalText(d.expected)&&optionalText(d.actual))
      }
      if(run.holdout!==undefined) check(Number.isFinite(run.holdout))
      if(run.metric) check(validMetric(run.metric))
      if(run.project) validate(key.replace(/Runs$/,'Project'),JSON.stringify(run.project))
      if(run.cells) check(Array.isArray(run.cells)&&run.cells.every(c=>isObject(c)&&optionalText(c.output)&&optionalText(c.plot)))
      if(run.grid) check(Array.isArray(run.grid)&&run.grid.every(row=>Array.isArray(row)&&row.every(Number.isFinite)))
      if(run.event?.type==='result'){
        const result=run.event.run
        check(text(result?.codeVersion)&&validMetric(result.metric)&&optionalText(result.split)&&
          Number.isFinite(result.seed)&&isObject(result.parameters)&&
          Object.values(result.parameters).every(v=>text(v)||Number.isFinite(v)))
      }
    }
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
          if(command.includeParent)head.parent=head.revision?(await metadata(head.revision)).parents[0]??'':''
          try {head.descendant=await descends(head.revision,command.ancestor)}
          catch {head.descendant=false}
          head.bytes=(await usage(folder,filename)).bytes
          head.budget=budgetBytes(head.records)
          return head
        }
        case 'verify':{
          const {schema,records,sha256}=command.file
          check(isObject(records)&&Object.keys(records).length>0)
          check(schema===1&&sha256===undefined || schema===2&&sha256===digest(JSON.stringify(records)))
          for(const [key,value] of Object.entries(records)) validate(key,value)
          return {records}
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
