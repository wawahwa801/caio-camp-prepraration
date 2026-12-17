import {checkpoint,localCopy,same,type LocalCopy,type Records,type Snapshot} from './store'

type Head=Snapshot&{bytes:number;budget:number;damaged:number;history:string[];descendant:boolean}
export const backupLimit=32_000_000
export function profileSize(records:Records,expected:string){
  const json=JSON.stringify(records)
  const bytes=new Blob([json]).size+JSON.stringify({schema:2,records:{},sha256:'0'.repeat(64)}).length-2
  const units=json.length+JSON.stringify({action:'save',expected,records:{}}).length-2
  return {bytes,units}
}

export async function request(body:object):Promise<Head>{
  const {token}=await (await fetch('/api/session',{signal:AbortSignal.timeout(4000)})).json()
  const response=await fetch('/api/backup',{method:'POST',headers:{
    'Content-Type':'application/json','X-CAIO-Token':token
  },signal:AbortSignal.timeout(10000),body:JSON.stringify(body)})
  if(!response.ok) throw Error('Backup unavailable')
  return response.json()
}

function combine(local:LocalCopy,remote:Head){
  const merged={...local.records}
  const conflicts:string[]=[]
  const original=local.base?.records??{}
  for(const [key,value] of Object.entries(remote.records)){
    const browser=local.records[key]
    if(browser===value) continue
    if(browser!==undefined&&local.base?.revision&&!remote.descendant){
      if(key!=='v1/resume') conflicts.push(key)
      continue
    }
    if(browser===undefined||browser===original[key]) merged[key]=value
    else if(value!==original[key]&&key!=='v1/resume') conflicts.push(key)
  }
  return {merged,conflicts}
}

export async function compare(){
  const local=await localCopy()
  const remote=await request({action:'current',ancestor:local.base?.revision})
  return {local,remote,...combine(local,remote)}
}
export type Comparison=Awaited<ReturnType<typeof compare>>

export async function commit({local,remote}:Comparison,records:Records,rollback=false){
  const saved=same(records,remote.records)?await request({action:'current'}):
    await request({action:'save',expected:remote.revision,records})
  if(!same(saved.records,records)) throw Error('Folder changed')
  return checkpoint(local,{date:saved.date,revision:saved.revision,records:saved.records},records,rollback)
}

export async function sync(starting=false){
  const state=await compare()
  const {local,remote,merged,conflicts}=state
  const changed=!same(merged,local.records)
  if(conflicts.length||(!starting&&changed)) return {message:'Review folder changes',date:remote.date}
  const {bytes,units}=profileSize(merged,remote.revision)
  const warning=bytes>backupLimit?'Private JSON exceeds the file limit. Keep a separate copy of the backup folder.':
    Math.max(bytes,units)>=backupLimit*.875?'Near the backup limit. Export a private copy before adding more images or runs.':''
  if(units>backupLimit) return {message:'Folder save too large',date:remote.date,
    warning:'Browser edits remain local. Export a copy for safekeeping and shorten large drafts before retrying. Oversized files cannot be imported.'}
  if(!remote.revision&&!Object.keys(merged).length) return {message:'Waiting for first edit',date:''}
  if(local.base?.revision!==remote.revision||changed||!same(remote.records,merged)){
    const copy=await commit(state,merged,changed&&!!Object.keys(local.records).length)
    return {warning,message:remote.damaged?'Recovered earlier copy':'Verified',date:copy.base!.date}
  }
  return {warning,message:remote.damaged?'Recovered earlier copy':'Verified',date:remote.date}
}

let status:{message:string,date:string,warning?:string}={message:'Checking folder…',date:''}
let pending=Promise.resolve()
export async function startBackup(){
  try {status=await sync(true)}
  catch {status={message:'Folder unavailable',date:(await localCopy()).base?.date??''}}
  return status
}
export const initialStatus=()=>status
// An urgent save can arrive during a previous checkpoint or while opening a preview.
export function runExclusive<T>(fn:()=>Promise<T>){
  const result=pending.then(fn)
  pending=result.then(()=>{},()=>{})
  return result
}
