import {useRef,useState,type PointerEvent} from 'react'

export function Drawing({attach}:{attach:(file:File)=>Promise<void>}){
  const pad=useRef<HTMLCanvasElement>(null)
  const [dirty,mark]=useState(false)
  const [saving,setSaving]=useState(false)
  function draw(event:PointerEvent<HTMLCanvasElement>){
    const canvas=event.currentTarget
    if(!event.isPrimary||saving) return
    const ctx=canvas.getContext('2d')!
    if(event.type==='pointerdown'){
      canvas.setPointerCapture(event.pointerId)
      ctx.beginPath()
      ctx.strokeStyle='#ffffff'
      ctx.lineWidth=4
      ctx.lineCap='round'
      mark(true)
    }else if(!canvas.hasPointerCapture(event.pointerId)) return
    const box=canvas.getBoundingClientRect()
    const x=(event.clientX-box.left)*canvas.width/box.width
    const y=(event.clientY-box.top)*canvas.height/box.height
    if(event.type==='pointerdown') ctx.moveTo(x-.1,y)
    ctx.lineTo(x,y)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(x,y)
  }
  function clear(){
    const canvas=pad.current!
    canvas.getContext('2d')!.clearRect(0,0,canvas.width,canvas.height)
    mark(false)
  }
  function save(){
    const canvas=pad.current!
    const ctx=canvas.getContext('2d')!
    ctx.save()
    ctx.globalCompositeOperation='destination-over'
    ctx.fillStyle='#101114'
    ctx.fillRect(0,0,canvas.width,canvas.height)
    ctx.restore()
    setSaving(true)
    canvas.toBlob(async blob=>{
      try {if(blob) await attach(new File([blob],'working.png',{type:'image/png'}))}
      finally {setSaving(false)}
    })
  }
  return <details>
    <summary>Drawing pad</summary>
    <p>Type your working in the text field above or draw here. Attach the drawing before leaving. Preview shows saved drawings.</p>
    <canvas ref={pad} width={1200} height={600} aria-label="Freehand working" onPointerDown={draw} onPointerMove={draw}
      style={{width:'100%',touchAction:'none',background:'#101114',cursor:'crosshair'}}/>
    <div className="controls">
      <button disabled={!dirty||saving} onClick={save}>Attach drawing</button>
      <button disabled={!dirty||saving} onClick={clear}>Clear pad</button>
    </div>
  </details>
}
