import type {ProgressStore, StoreEvent} from './contracts'

const listeners = new Set<(event:StoreEvent)=>void>()
function emit(event:StoreEvent){ listeners.forEach(fn=>fn(event)) }

const database = new Promise<IDBDatabase>((resolve,reject)=>{
  const request = indexedDB.open('caio-preview',1)
  request.onupgradeneeded = ()=> request.result.createObjectStore('records')
  request.onsuccess = ()=> resolve(request.result)
  request.onerror = ()=> reject(request.error)
})
export const store:ProgressStore = {
  subscribe(fn){ listeners.add(fn); return ()=>{listeners.delete(fn)} },
  async read(key){
    const db = await database
    return new Promise((resolve,reject)=>{
      const request = db.transaction('records').objectStore('records').get(key)
      request.onsuccess = ()=>resolve(request.result)
      request.onerror = ()=>reject(request.error)
    })
  },
  async write(key,value){
    emit({type:'pending',key})
    try {
      const db = await database
      await new Promise<void>((resolve,reject)=>{
        const tx = db.transaction('records','readwrite')
        tx.oncomplete = ()=>resolve()
        tx.onabort = ()=>reject(tx.error)
        tx.objectStore('records').put(value,key)
      })
      emit({type:'saved',key})
    } catch(error){
      emit({type:'failed',key,message:String(error)})
      throw error
    }
  }
}

export type Records=Record<string,string>
export interface Snapshot {revision:string;date:string;records:Records}
type Upload={parent:string;digest:string}
export async function rememberUpload(upload:Upload){
  const db=await database
  await new Promise<void>((resolve,reject)=>{
    const tx=db.transaction('records','readwrite')
    tx.oncomplete=()=>resolve()
    tx.onabort=()=>reject(tx.error)
    tx.objectStore('records').put(upload,'@upload')
  })
}
export interface LocalCopy {upload?:Upload;records:Records;base?:Snapshot;rollback?:Records}

// Checkpoint metadata and the imported records commit in the same transaction.
async function transaction(update?:(copy:LocalCopy)=>LocalCopy){
  const db=await database
  return new Promise<LocalCopy>((resolve,reject)=>{
    const tx=db.transaction('records',update?'readwrite':'readonly')
    const table=tx.objectStore('records')
    const copy:LocalCopy={records:{}}
    const cursor=table.openCursor()
    let result=copy
    tx.onabort=()=>reject(tx.error??Error('Browser changed'))
    tx.oncomplete=()=>resolve(result)
    cursor.onsuccess=()=>{
      const row=cursor.result
      if(row){
        if(row.key==='@upload') copy.upload=row.value
        else if(row.key==='@checkpoint') copy.base=row.value
        else if(row.key==='@rollback') copy.rollback=row.value
        else if(String(row.key).startsWith('v1/')) copy.records[String(row.key)]=row.value
        row.continue()
      } else if(update){
        try {
          result=update(copy)
          for(const key of Object.keys(copy.records)) if(!(key in result.records)) table.delete(key)
          for(const [key,value] of Object.entries(result.records)){
            if(copy.records[key]!==value) table.put(value,key)
          }
          if(copy.upload&&!result.upload)table.delete('@upload')
          if(result.base) table.put(result.base,'@checkpoint')
          if(result.rollback!==copy.rollback&&result.rollback) table.put(result.rollback,'@rollback')
        } catch {tx.abort()}
      }
    }
  })
}
export function localCopy(){return transaction()}
export function same(a:Records,b:Records){
  return Object.keys(a).length===Object.keys(b).length&&Object.keys(a).every(k=>a[k]===b[k])
}
export function checkpoint(before:LocalCopy,base:Snapshot,records:Records,rollback=false){
  return transaction(current=>{
    if(current.base?.revision!==before.base?.revision) throw Error()
    // Uploads acknowledge exactly the snapshot the server saved. Edits made
    // during that request remain dirty against the new base for the next save.
    if(!rollback&&same(before.records,records)) return {...current,base,upload:undefined}
    if(!same(before.records,current.records)) throw Error()
    return {records,base,rollback:rollback?current.records:current.rollback}
  })
}

// Never replace a finished attempt unless its archive commits in the same write.
export async function startRetake(key:string,previous:string,next:string){
  const archive=key+'/'+JSON.parse(previous).deadline
  emit({type:'pending',key})
  try{
    await transaction(copy=>{
      if(copy.records[key]!==previous||archive in copy.records) throw Error('Attempt changed')
      return {...copy,records:{...copy.records,[archive]:previous,[key]:next}}
    })
    emit({type:'saved',key})
    return archive
  }catch(error){
    emit({type:'failed',key,message:String(error)})
    throw error
  }
}
