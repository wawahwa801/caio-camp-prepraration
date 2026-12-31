import {useLayoutEffect,useRef,useState} from 'react'

type Place={extension?:string;unit?:string;breadth?:boolean;reference?:boolean;example?:{index:number;top:number};section:string;kind:number;index:number;top:number}
const key=(day:string)=>(day==='D13'?'reading/2/':'reading/1/')+day
// Append new anchors so the stored kind numbers keep their original meanings.
const parts=['.chapter>h2','.chapter>.topic-intro>p','.chapter>p','.chapter>figure','.step-heading','[data-block]','.inline-editor','.day-finish','.stage-one p','.stage-one .stage-lab','.question-reference[id]>.reference-body']
const sections='.chapter,[data-step],.day-finish'
export function savedPlace(day:string):Place|undefined{
  try{
    const p=JSON.parse(localStorage.getItem(key(day))??'null')
    if(p&&typeof p.section==='string'&&p.section.startsWith(day)&&parts[p.kind]&&Number.isFinite(p.top))return p
  }catch{/* Private browsing can block storage. */}
}

function anchors(){
  return Array.from(document.querySelectorAll<HTMLElement>('.daily-lesson :is('+parts.join(',')+')'))
}
function section(el:HTMLElement){
  const parent=el.closest<HTMLElement>(sections)!
  return parent.dataset.step||parent.id
}
function remember(day:string){
  if(document.querySelector('.runner.expanded,dialog[open]'))return
  let place:Place|undefined
  if(scrollY>50){
    const nodes=anchors()
    let best=Infinity
    for(const el of nodes){
      // Chrome can report nonzero rectangles for descendants of closed details.
      if(el.closest('details:not([open]),[hidden]'))continue
      const rect=el.getBoundingClientRect()
      if(!rect.height||rect.bottom<0||rect.top>innerHeight)continue
      const reference=!!el.closest('.question-reference[id]')
      const distance=reference&&rect.top<=80&&rect.bottom>=80?0:Math.abs(rect.top-80)
      if(distance>=best)continue
      best=distance
      const kind=parts.findIndex(p=>el.matches(p))
      const name=section(el)||day
      const unit=el.closest('details.stage-one[id]')
      const peers=nodes.filter(x=>x.closest('details.stage-one[id]')===unit&&x.matches(parts[kind])&&(section(x)||day)===name)
      place={extension:el.closest('.lesson-extension')?.id,unit:unit?.id,breadth:!!el.closest(".breadth"),
        reference,section:name,kind,index:peers.indexOf(el),top:rect.top}
      // The copy notice and code wrapping can change the height of earlier examples.
      if(reference){
        const examples=el.querySelectorAll('.syntax-guide li')
        for(let index=0;index<examples.length;index++){
          const {top,bottom}=examples[index].getBoundingClientRect()
          if(top<=80&&bottom>=0)place.example={index,top}
        }
      }
    }
    if(!place)return
  }
  try{
    if(place)localStorage.setItem(key(day),JSON.stringify(place))
    else localStorage.removeItem(key(day))
  }catch{/* Keep the lesson usable without persistent browser storage. */}
}

history.scrollRestoration='manual'
const opening=!location.hash||(performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming)?.type==='reload'
export function useReading(day:string,enabled:boolean,route:string,reveal:(day:string)=>void){
  const [arrived,setArrived]=useState(false)
  const pending=useRef(opening?day:'')
  const restored=useRef('')
  const cancel=useRef(()=>{})
  function fromTop(){
    pending.current=''
    setArrived(false)
    cancel.current()
    window.scrollTo(0,0)
    remember(day)
  }
  useLayoutEffect(()=>{
    if(!enabled)return
    let timer=0
    function save(){clearTimeout(timer);if(location.hash===route)remember(day)}
    function scroll(){clearTimeout(timer);timer=window.setTimeout(save,180)}
    function leaving(e:MouseEvent){
      if(e.target instanceof Element&&e.target.closest('a[href^="#/day/"]'))save()
    }
    window.addEventListener('scroll',scroll)
    window.addEventListener('pagehide',save)
    document.addEventListener('click',leaving,true)
    return ()=>{
      clearTimeout(timer)
      document.removeEventListener('click',leaving,true)
      window.removeEventListener('scroll',scroll)
      window.removeEventListener('pagehide',save)
    }
  },[enabled,day,route])
  useLayoutEffect(()=>{
    setArrived(false)
    restored.current=''
    if(!enabled||pending.current!==day)return
    pending.current=''
    const saved=savedPlace(day)
    if(!saved)return
    const place:Place=saved
    setArrived(true)
    restored.current=route
    if(place.section.includes('-')||place.reference)reveal(day)
    if(place.extension){
      const panel=document.getElementById(place.extension)
      if(panel instanceof HTMLDetailsElement&&panel.classList.contains('lesson-extension'))panel.open=true
    }
    if(place.unit){
      const unit=document.getElementById(place.unit)
      if(unit instanceof HTMLDetailsElement&&unit.classList.contains('stage-one'))unit.open=true
    }
    if(place.breadth){
      const more=document.getElementById(place.section+'-more')
      if(more instanceof HTMLDetailsElement)more.open=true
    }
    const events=['wheel','touchstart','keydown','pointerdown']
    const notice=window.setTimeout(()=>setArrived(false),10000)
    let frame=0
    function align(){
      const nodes=anchors().filter(x=>(section(x)||day)===place.section)
      const exact=nodes.filter(x=>x.closest("details.stage-one[id]")?.id===place.unit&&x.matches(parts[place.kind]))[place.index]
      for(let parent=exact?.parentElement;parent;parent=parent.parentElement)
        if(parent instanceof HTMLDetailsElement)parent.open=true
      // The examples mount after the parent details receives its toggle event.
      const example=place.example&&exact?.querySelectorAll('.syntax-guide li')[place.example.index]
      const node=example??(exact?.offsetHeight?exact:nodes.find(n=>!n.closest('details:not([open]),[hidden]')&&n.offsetHeight))
      const top=example&&place.example?place.example.top:node===exact?place.top:80
      if(node)window.scrollBy(0,node.getBoundingClientRect().top-Math.min(top,innerHeight/2))
    }
    const observer=new ResizeObserver(align)
    function stop(){
      cancelAnimationFrame(frame)
      observer.disconnect()
      for(const event of events)window.removeEventListener(event,stop,true)
    }
    cancel.current=stop
    for(const event of events)window.addEventListener(event,stop,true)
    frame=requestAnimationFrame(()=>{
      align()
      document.querySelectorAll('main,.daily-lesson,.chapter,.practice').forEach(el=>observer.observe(el))
    })
    return ()=>{clearTimeout(notice);stop()}
  },[day,route,enabled,reveal])
  return {pending,restored,arrived,fromTop,save:()=>{if(enabled)remember(day)}}
}
