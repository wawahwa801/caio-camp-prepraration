import {memo} from 'react'
import katex from 'katex'

// Keep the original strings for notebook offsets, exports and existing answers.

const expressions:Record<string,string>={
  'L(w,b)=(1/3) Σ_i (wx_i+b−y_i)^2':'L(w,b)=\\frac13\\sum_i(wx_i+b-y_i)^2',
  'L(w)=||Xw−y||²/3':'L(w)=\\frac{\\lVert Xw-y\\rVert^2}{3}',
  'L=||Xw−y||²/n + λ||w||²':'L=\\frac{\\lVert Xw-y\\rVert^2}{n}+\\lambda\\lVert w\\rVert^2',
  'L(w)=1/2||Xw−y||²+λ/2||w||²':'L(w)=\\tfrac12\\lVert Xw-y\\rVert^2+\\tfrac{\\lambda}2\\lVert w\\rVert^2',
  'f(w)=1/2||Aw−b||²':'f(w)=\\tfrac12\\lVert Aw-b\\rVert^2',
  '(w−2)²/2+λ abs(w)':'\\tfrac{(w-2)^2}{2}+\\lambda |w|',
  'K(x,z)=(1+x·z)^2':'K(x,z)=(1+x\\cdot z)^2',
  'w=Σα_i y_i x_i':'w=\\sum_i\\alpha_i y_i x_i',
  'h=max(0,w1x+b1)':'h=\\max(0,w_1 x+b_1)',
  'z=w2h+b2':'z=w_2 h+b_2',
  'L=(z−y)^2/2':'L=\\frac{(z-y)^2}{2}',
  'L=(y−t)²/2':'L=\\frac{(y-t)^2}{2}',
  'L=z²/2':'L=\\frac{z^2}{2}',
  'X∈R^(100×10)':'X\\in\\mathbb R^{100\\times10}',
  'y∈{0,1}^100':'y\\in\\{0,1\\}^{100}',
  'X∈R^(B×L×d_model)':'X\\in\\mathbb R^{B\\times L\\times d_{\\mathrm{model}}}',
  'W_Q/W_K/W_V∈R^(d_model×d_k)':'W_Q,W_K,W_V\\in\\mathbb R^{d_{\\mathrm{model}}\\times d_k}',
  '√d_k':'\\sqrt{d_k}',
  'QKᵀ':'QK^{\\mathsf T}',
  'Var(mean)=p(1−p)/n':'\\operatorname{Var}(\\bar X)=\\frac{p(1-p)}{n}',
  'E[mean]=p':'\\mathbb E[\\bar X]=p',
  'P(|mean−p|≥ε)':'P(|\\bar X-p|\\ge\\varepsilon)',
  'dL/dw':'\\frac{dL}{dw}',
  '∇L':'\\nabla L'
}
const exact=Object.keys(expressions).map(x=>x.replace(/[.*+?^$()|[\]{}\\]/g,'\\$&')).join('|')
const pattern=new RegExp(exact+'|'+/\$[^$\n]+\$|\[\[[-−\d.,\s]+(?:\]\s*,\s*\[[-−\d.,\s]+)+\]\]|∂[a-zA-Z]\/∂[a-zA-Z]|\b(?:[xywrq]_(?:ik|i|a)|d_(?:k|model)|W_[QKV])\b|(?:\b[a-zA-Z]|σ)[²³]|\b\d+\^\d+/.source,'gu')
function convert(raw:string){
  if(expressions[raw]) return expressions[raw]
  if(raw.startsWith('$')) return raw.slice(1,-1)
  if(raw.startsWith('[[')){
    const rows=raw.slice(2,-2).split(/\]\s*,\s*\[/).map(row=>row.split(','))
    if(rows.some(r=>r.length!==rows[0].length)) return
    return '\\begin{bmatrix}'+rows.map(r=>r.join('&')).join('\\\\')+'\\end{bmatrix}'
  }
  if(raw.startsWith('∂')) return '\\frac{\\partial '+raw[1]+'}{\\partial '+raw.at(-1)+'}'
  return raw.replace(/\^(\d+)/,'^{$1}').replaceAll('−','-').replaceAll('²','^2').replaceAll('³','^3').replaceAll('σ','\\sigma ').replace(/_(\w+)/,'_{$1}')
}
function plain(text:string,offset:number){
  return text.split(/([σ∇∂Σμγηλ]|\bQ\b)/u).map((part,i)=>i%2?
    <span key={offset+'-'+i} data-notation="">{part}</span>:part)
}
export const LessonText=memo(function LessonText({text}:{text:string}){
  const parts=[]
  let pos=0
  for(const match of text.matchAll(pattern)){
    const raw=match[0],start=match.index!
    const math=convert(raw)
    if(!math) continue
    const html=katex.renderToString(math,{output:'mathml',throwOnError:false,trust:false,maxExpand:300})
    if(html.includes('katex-error')) continue
    if(start>pos) parts.push(...plain(text.slice(pos,start),pos))
    parts.push(<span className="lesson-math" key={start} data-source={raw} dangerouslySetInnerHTML={{__html:html}}/>)
    pos=start+raw.length
  }
  return [...parts,...plain(text.slice(pos),pos)]
})

export function sourceText(range:Range){
  const copy=range.cloneContents()
  for(const math of copy.querySelectorAll<HTMLElement>('.lesson-math')) math.replaceWith(math.dataset.source!)
  return copy.textContent??''
}
