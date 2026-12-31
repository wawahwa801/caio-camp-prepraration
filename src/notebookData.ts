import {conceptOf} from './concepts'
import {references} from './reviewSkills'
import {cards} from './referenceCards'
import type {Highlight} from './study'

export type Topic={id:string;title:string;url:string}
export type Page={title:string;folder:string;text:string}
export type Note=Page&{key:string;topic?:Topic;privateKey?:string}

export function inRetest(values:Map<string,string>,id:string){
  const raw=values.get('v1/'+id+'/Assessment')
  if(!raw?.includes('"retest"'))return false
  try{return !!JSON.parse(raw).retest}catch{return true}
}

export function pages(items:Topic[],values:Map<string,string>){
  const notes:Note[]=[]
  const load=(key:string,fallback:Page)=>{
    try {
      const page=JSON.parse(values.get(key)??'null')
      if(['title','folder','text'].every(field=>typeof page?.[field]==='string')) return page as Page
    } catch { /* keep the original record untouched */ }
    return fallback
  }
  for(const topic of items){
    const key='v1/notebook/lesson-'+topic.id.replace('.','-')
    const meta=load(key,{folder:topic.id.split('.')[0],title:topic.title,text:''})
    notes.push({...meta,key,topic,text:values.get('v1/'+topic.id+'/Notes')??(inRetest(values,topic.id)?'':formulas[topic.id]??'')})
  }
  for(const [key,text] of values){
    if(key.startsWith('v1/private/')){
      const id=key.split('/').at(-1)!
      const title=id.startsWith('D')?id+' · Imported response':'Imported '+id
      notes.push({key,privateKey:key,title,folder:'Imported',text})
    } else if(key.startsWith('v1/notebook/')&&!key.startsWith('v1/notebook/lesson-')){
      notes.push({key,...load(key,{folder:'Other',title:'Untitled',text:''})})
    }
  }
  return notes
}

export const titleOf=(note:Note)=>(note.topic?note.topic.id+' · ':'')+(note.title||'Untitled')
export const linked=(note:Note,quotes:Highlight[])=>quotes.filter(q=>q.heading?q.heading===note.key:q.problemId===note.topic?.id)

export async function imageRecord(file:File){
  if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>2*1024*1024)
    throw Error('Choose a PNG, JPEG or WebP up to 2 MiB.')
  const bitmap=await createImageBitmap(file)
  bitmap.close()
  const data=await new Promise<string>((resolve,reject)=>{
    const reader=new FileReader()
    reader.onload=()=>resolve(String(reader.result))
    reader.onerror=()=>reject(reader.error)
    reader.readAsDataURL(file)
  })
  const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(data))
  const id=Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,'0')).join('')
  return {key:'v1/image/'+id,data,markdown:'![Image](attachment:'+id+')'}
}

export function download(notes:Note[],quotes:Highlight[],values:Map<string,string>){
  const markdown=notes.map(note=>{
    const clips=linked(note,quotes).map(q=>'> '+q.quote.replaceAll('\n','\n> ')+'\n\n'+conceptOf(q).group+' / '+conceptOf(q).title+' · '+q.problemId+' · '+q.block+'\n\n'+q.annotation)
    const body=note.text.replace(/\(attachment:([0-9a-f]{64})\)/g,
      (token,id)=>values.has('v1/image/'+id)?'('+values.get('v1/image/'+id)+')':token)
    return ['# '+note.folder+' / '+titleOf(note),body,...clips].join('\n\n')
  }).join('\n\n---\n\n')
  const link=document.createElement('a')
  link.href=URL.createObjectURL(new Blob([markdown],{type:'text/markdown;charset=utf-8'}))
  link.download='caio-notebook.md'
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),1000)
}

// Kept for jumps from highlights made against the first edition.
export const earlierFormulas:Record<string,string>={
  ...references,
  'D05.1':String.raw`Affine layer with bias: $P=(d_{in}+1)d_{out}$.`,
  'D05.2':String.raw`Gradient descent: $w_{t+1}=w_t-\eta\nabla L(w_t)$.`,
  'D05.3':String.raw`Accuracy: $\frac{1}{N}\sum_i \mathbf{1}[\hat y_i=y_i]$.`,
  'D05.4':String.raw`For $C$ logits, class indices satisfy $0\le y<C$.`,
  'D05.5':String.raw`Without a minimum improvement threshold, track $L^*_t=\min_{s\le t} L_{val,s}$.`,
  'D06.1':String.raw`Fit preprocessing on the training fold only: $\mu=\frac{1}{|T|}\sum_{i\in T}x_i$.`,
  'D06.2':String.raw`For a nonconstant feature, $z=(x-\mu_{train})/\sigma_{train}$.`,
  'D06.3':String.raw`Macro F1: $\frac{1}{C}\sum_{c=1}^C F_{1,c}$.`,
  'D06.4':String.raw`One prediction per ID: $N_{pred}=N_{test}$ with identical ID order.`,
  'D06.5':String.raw`Missing in either feature: $|A\cup B|=|A|+|B|-|A\cap B|$.`
}

export const formulas=Object.fromEntries(Object.entries(cards).map(([id,{math,reading}])=>[
  id,(id==='D05.1'?'Affine layer with bias · ':'')+'$'+math+'$\n\n'+reading
]))
