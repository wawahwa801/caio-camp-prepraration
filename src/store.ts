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

// Read only Stream 4 entries. Drafts and potentially large run histories stay separate.
export async function studyRecords(){
  const db=await database
  return new Promise<Map<string,string>>((resolve,reject)=>{
    const records=new Map<string,string>()
    const tx=db.transaction('records')
    const cursor=tx.objectStore('records').openCursor(IDBKeyRange.bound('v1/study/','v1/study0',false,true))
    cursor.onsuccess=()=>{
      const row=cursor.result
      if(row){
        records.set(String(row.key),row.value)
        row.continue()
      }
    }
    tx.oncomplete=()=>resolve(records)
    tx.onabort=()=>reject(tx.error)
  })
}
