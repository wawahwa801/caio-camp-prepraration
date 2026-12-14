import {lstat,readdir,unlink} from 'node:fs/promises'
import {join} from 'node:path'

const MiB=1024*1024
const keep=3
export const budgetKey='v1/settings/backupMiB'
export function validBudget(value){
  return /^(32|64|128|256|512|1024|2048)$/.test(value)
}

// Only manifest files and their content-addressed records belong to retention.
// Never infer ownership from an arbitrary file's age or location.
export async function usage(folder,filename){
  const sizes=new Map()
  for(const name of await readdir(folder)){
    if(!filename.test(name)&&!/^[a-f0-9]{64}\.blob$/.test(name)) continue
    const info=await lstat(join(folder,name))
    if(!info.isFile()) throw Error('Unexpected backup file type')
    sizes.set(name,info.size)
  }
  return {sizes,bytes:[...sizes.values()].reduce((a,b)=>a+b,0)}
}

// Work from the oldest end of one verified chain. If verification fails,
// keep the entire chain, including any potentially recoverable blobs.
export async function rotate({folder,filename,metadata,read,revision,budget}){
  const {sizes,bytes}=await usage(folder,filename)
  if(bytes<=budget) return
  const names=[...sizes.keys()].filter(name=>filename.test(name)).sort()
  if(names.length<=keep||names.at(-1)!==revision) return
  const refs=new Map()
  const snapshots=[]
  for(const [index,name] of names.entries()){
    const {parents,files}=await metadata(name)
    if(index>0&&(parents.length!==1||parents[0]!==names[index-1])) return
    const blobs=new Set(Object.values(files).map(id=>id+'.blob'))
    snapshots.push({name,blobs})
    for(const blob of blobs) refs.set(blob,(refs.get(blob)??0)+1)
  }
  // Validate each distinct blob and all record schemas before deleting anything.
  const checked=new Map()
  for(const name of names) await read(name,checked)
  const latest=(await readdir(folder)).filter(name=>filename.test(name)).sort()
  if(latest.length!==names.length||latest.some((name,i)=>name!==names[i])) return
  let remaining=bytes
  for(const {name,blobs} of snapshots.slice(0,-keep)){
    if(remaining<=budget) break
    // If interrupted, an unreferenced blob is safer than a broken snapshot.
    await unlink(join(folder,name))
    remaining-=sizes.get(name)
    for(const blob of blobs){
      refs.set(blob,refs.get(blob)-1)
      if(refs.get(blob)===0){
        await unlink(join(folder,blob))
        remaining-=sizes.get(blob)
      }
    }
  }
}
export const budgetBytes=records=>Number(records[budgetKey]??256)*MiB
