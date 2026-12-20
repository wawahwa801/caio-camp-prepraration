import type {ReactNode} from 'react'
import './diagrams.css'

export const mint='#75e4c5', gold='#ffc17a', blue='#92c6ff', ink='#f1f5fb', dim='#b7c3d6', grid='#434f64'
export const range=(n:number)=>Array.from({length:n},(_,i)=>i)
type PanelProps={title:string;caption:string;children:ReactNode;height?:number;options?:string[];choice?:number;choose?:(i:number)=>void}

export function Panel({title,caption,children,height=200,options,choice,choose}:PanelProps){
  return <figure className="lesson-diagram">
    <strong>{title}</strong>
    {options&&<div role="group" aria-label={title}>{options.map((option,i)=>
      <button key={option} aria-pressed={i===choice} onClick={()=>choose?.(i)}>{option}</button>)}</div>}
    <svg role="img" aria-label={title} viewBox={'0 0 360 '+height}>{children}</svg>
    <figcaption aria-live={options?'polite':undefined}>{caption}</figcaption>
  </figure>
}

export function label(x:number,y:number,t:ReactNode,color=ink,align:'start'|'middle'|'end'='middle'){
  return <text x={x} y={y} fill={color} textAnchor={align} dominantBaseline="middle">{t}</text>
}
export function line(x:number,y:number,u:number,v:number,color=grid,dashed=false){
  return <line x1={x} y1={y} x2={u} y2={v} stroke={color} strokeWidth="1.7" strokeDasharray={dashed?'4 4':undefined}/>
}
export function arrow(x:number,y:number,u:number,v:number,color=dim){
  return <g>{line(x,y,u,v,color)}<path transform={'translate('+u+' '+v+') rotate('+Math.atan2(v-y,u-x)*180/Math.PI+')'} fill={color} d="M0 0L-8 -4V4Z"/></g>
}
export function box(x:number,y:number,w:number,t:string,color=blue){
  return <g><rect x={x-w/2} y={y-15} width={w} height="30" rx="7" stroke={color} fill={color} fillOpacity=".09"/>{label(x,y,t,color)}</g>
}
export function dot(x:number,y:number,color=mint,r=5){
  return <circle cx={x} cy={y} r={r} fill={color} stroke="#101722" strokeWidth="1.5"/>
}
