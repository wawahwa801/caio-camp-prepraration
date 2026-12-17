import {schemas} from './calculations'

// D18.2 explicitly requests three decimal places.
const tolerance=(id:string)=>id==='D18.2' ? 0.0005 : 0.0001

function parse(id:string,answer:string){
  const schema=schemas[id]
  if(!schema) return
  const lines=answer.split('\n')
  const fields=schema.labels.map((label,i)=>{
    const prefix=label+' = '
    return lines[i]?.startsWith(prefix)?lines[i].slice(prefix.length):''
  })
  const prefix=schema.last+'\n'
  const tail=lines.slice(fields.length).join('\n')
  if(answer&&!tail.startsWith(prefix)) return {...schema,fields:schema.labels.map(()=>''),reason:answer}
  return {...schema,fields,reason:tail.slice(prefix.length)}
}

export function HandCalculation({id,answer,edit,embedded=false}:{embedded?:boolean,id:string,answer:string,edit:(v:string)=>void}){
  const form=parse(id,answer)
  const label=embedded?'Response for '+id:'Your answer'
  if(!form) return <label>{label}<textarea aria-label={label} value={answer} onChange={e=>edit(e.target.value)}/></label>
  const {fields,reason,labels,last}=form
  function update(values:string[],text:string){
    edit(values.every(x=>!x)?text:labels.map((name,i)=>name+' = '+values[i]).join('\n')+'\n'+last+'\n'+text)
  }
  return <>
    <p className="credit">Use fractions or decimals. Absolute tolerance {tolerance(id)}. Score the explanation separately.</p>
    <div className="math-fields">{labels.map((name,i)=><label key={name}>{name}
      <input aria-label={embedded?id+' · '+name:name} value={fields[i]} onChange={e=>update(fields.map((x,j)=>i===j?e.target.value:x),reason)}/>
    </label>)}</div>
    <label>{embedded?label:last}<textarea aria-label={embedded?label:last} value={reason} onChange={e=>update(fields,e.target.value)}/></label>
  </>
}

function number(raw:string){
  const terms=raw.trim().replaceAll('−','-').split('/').map(s=>s.trim())
  if(terms.length>2||terms.some(t=>!/^[-+]?(?:\d+\.?\d*|\.\d+)$/.test(t))) return NaN
  const [numerator,denominator=1]=terms.map(Number)
  return Number.isFinite(numerator)&&Number.isFinite(denominator)&&denominator!==0?numerator/denominator:NaN
}

export function numbersVerified(id:string,answer:string){
  const form=parse(id,answer)
  return !!form&&form.fields.every((field,i)=>Math.abs(number(field)-form.expected[i])<=tolerance(id))
}

export function CalculationCheck({id,answer}:{id:string,answer:string}){
  const form=parse(id,answer)
  if(!form) return null
  const values=form.fields.map(number)
  const equal=(x:number,y:number)=>Math.abs(x-y)<=tolerance(id)
  const symmetry=[[1,3],[2,6],[5,7]].every(([a,b])=>equal(values[a],values[b]))
  const correct=values.filter((value,i)=>equal(value,form.expected[i])).length
  return <details><summary>Check submitted numbers</summary><p>Automatic check · {correct} of {values.length} correct</p>
    <p>Blank or invalid entries need review. Use the rubric for reasoning.</p>

    {id==='D03.1'&&<p>Symmetry · {symmetry?'Correct':'Review mirrored cells'}</p>}
    {id==='D03.2'&&<p>The raw score gives the side of the boundary. Divide by the weight norm for signed distance. Probabilities require calibration.</p>}
    <ul>{form.labels.map((label,i)=><li key={label}>{label} · {equal(values[i],form.expected[i])?'Correct':'Review'}</li>)}</ul>
  </details>
}
