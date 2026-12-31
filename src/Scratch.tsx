import {lazy,Suspense,useLayoutEffect,useRef,useState} from 'react'
import {Drawing} from './Drawing'
import {imageRecord} from './notebookData'
const Preview=lazy(()=>import('./NotePreview'))

export function Scratch({id,values,edit,retest,value,change}:{
  id:string;values:Map<string,string>;edit:(key:string,text:string)=>void
  retest:boolean;value:string;change:(text:string)=>void
}){
  // An attachment may finish after typing, submitting or changing attempts.
  const latest=useRef<{value:string;change:(text:string)=>void}|null>(null)
  useLayoutEffect(()=>{latest.current={value,change};return ()=>{latest.current=null}})
  const [error,warn]=useState('')
  async function attach(file:File){
    try{
      const image=await imageRecord(file)
      const draft=latest.current
      if(!draft)return
      if(!values.has(image.key)){
        if([...values.values()].reduce((n,v)=>n+v.length,image.data.length)>24000000) throw Error('Backup allowance exceeded')
        edit(image.key,image.data)
      }
      draft.change(draft.value+'\n\n'+image.markdown)
      warn('')
    }catch{warn('Could not attach image. Check storage and use a PNG, JPEG or WebP under 2 MiB.')}
  }
  return <section className="scratch">
    <label>Working for {id}<textarea value={value} placeholder="Use $x^2$ for math" onChange={e=>change(e.target.value)}/></label>
    <p>{retest?'This pad belongs to your retest. Your original working stays separate.':'Your working is saved with your next submission.'} Attach drawings before leaving.</p>
    <label>Add image<input type="file" accept="image/png,image/jpeg,image/webp" onChange={e=>{
      const file=e.target.files?.[0]
      if(file) void attach(file)
      e.target.value=''
    }}/></label>
    <Drawing attach={attach}/>
    {error&&<p role="alert">{error}</p>}
    <Suspense><Preview text={value} values={values}/></Suspense>
  </section>
}
