import {useLayoutEffect,useRef,useState} from 'react'

const minWidth=164
const maxWidth=320

export function TimelineDivider({collapsed,toggle,resize}:{
  collapsed:boolean;toggle:(closed:boolean)=>void;resize:(width:number)=>void
}){
  const handle=useRef<HTMLDivElement>(null)
  const drag=useRef<{id:number;start:number;width:number;moved:boolean}|undefined>(undefined)
  const [size,setSize]=useState(0)
  useLayoutEffect(()=>{
    const rail=document.getElementById('timeline')!
    const observer=new ResizeObserver(()=>setSize(rail.offsetWidth))
    observer.observe(rail)
    return ()=>observer.disconnect()
  },[])

  function commit(width:number){
    if(width)resize(width)
    toggle(!width)
  }
  function finish(cancel:boolean){
    const state=drag.current
    if(!state)return
    drag.current=undefined
    const layout=handle.current!.parentElement!
    const width=Number.parseInt(layout.style.getPropertyValue('--drag-width'))
    layout.style.removeProperty('--drag-width')
    delete layout.dataset.resizing
    if(cancel)return
    if(state.moved)commit(width)
    else toggle(!collapsed)
  }
  return <div ref={handle} className="timeline-divider" role="separator" tabIndex={0}
    aria-label="Timeline width" aria-controls="timeline" aria-orientation="vertical"
    aria-valuemin={0} aria-valuemax={maxWidth} aria-valuenow={size}
    aria-valuetext={size?size+' pixels':'Collapsed'}
    title="Drag to resize · Click to hide or show · Arrow keys to adjust"
    onPointerDown={e=>{
      if(!e.isPrimary||e.button!==0||drag.current)return
      e.currentTarget.setPointerCapture(e.pointerId)
      drag.current={id:e.pointerId,start:e.clientX,width:size,moved:false}
    }}
    onPointerMove={e=>{
      const state=drag.current
      if(!state||state.id!==e.pointerId)return
      const delta=e.clientX-state.start
      if(!state.moved&&Math.abs(delta)<4)return
      state.moved=true
      const desired=state.width+delta
      const width=desired<minWidth/2?0:Math.min(maxWidth,Math.max(minWidth,desired))
      // Preview with CSS so dragging does not re-render every exercise and editor.
      const layout=e.currentTarget.parentElement!
      layout.style.setProperty('--drag-width',width+'px')
      layout.dataset.resizing=width?'open':'closed'
    }}
    onPointerUp={e=>{if(drag.current?.id===e.pointerId)finish(false)}}
    onLostPointerCapture={e=>{if(drag.current?.id===e.pointerId)finish(true)}}
    onKeyDown={e=>{
      switch(e.key){
        case 'Enter':case ' ':toggle(!collapsed);break
        case 'Home':commit(0);break
        case 'End':commit(maxWidth);break
        case 'ArrowLeft':commit(size<=minWidth?0:Math.max(minWidth,size-20));break
        case 'ArrowRight':commit(size?Math.min(maxWidth,size+20):minWidth);break
        case 'Escape':finish(true);break
        default:return
      }
      e.preventDefault()
    }}>
    <span aria-hidden="true">{size?'‹':'›'}</span>
  </div>
}
