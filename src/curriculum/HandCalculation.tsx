import {arithmetic} from './arithmetic'
import {schemas,supplemental} from './calculations'

// D18.2 explicitly requests three decimal places.
const tolerance=(id:string)=>id==='D18.2' ? 0.0005 : 0.0001

function parse(id:string,answer:string){
  const schema=schemas[id]??supplemental[id]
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
    <p className="credit">Enter decimals, fractions or expressions such as (3 + 1)/2, sqrt(2), ln(3), exp(1) or 2^3. Absolute tolerance {tolerance(id)}. Score the explanation separately.</p>
    {supplemental[id]&&<small>Optional numerical steps. Explain your reasoning below. These checks alone cannot unlock the solution.</small>}
    <div className="math-fields">{labels.map((name,i)=><label key={name}>{name}
      <input aria-label={embedded?id+' · '+name:name} value={fields[i]} onChange={e=>update(fields.map((x,j)=>i===j?e.target.value:x),reason)}/>
    </label>)}</div>
    <label>{embedded?label:last}<textarea aria-label={embedded?label:last} value={reason} onChange={e=>update(fields,e.target.value)}/></label>
  </>
}

export function checkpointsMatch(id:string,answer:string){
  const form=parse(id,answer)
  return !!form&&form.fields.every((field,i)=>Math.abs(arithmetic(field)-form.expected[i])<=tolerance(id))
}

export function numbersVerified(id:string,answer:string){
  return !!schemas[id]&&checkpointsMatch(id,answer)
}

export function CalculationCheck({id,answer}:{id:string,answer:string}){
  const form=parse(id,answer)
  if(!form) return null
  const values=form.fields.map(arithmetic)
  const equal=(x:number,y:number)=>Math.abs(x-y)<=tolerance(id)
  const symmetry=[[1,3],[2,6],[5,7]].every(([a,b])=>equal(values[a],values[b]))
  const first=values.findIndex((value,i)=>!equal(value,form.expected[i]))
  const shown=first<0?values.length:first+1
  return <details><summary>Check submitted numbers</summary>
    {first<0?<p>Automatic check · {values.length} of {values.length} correct</p>:
      <p>Step {first+1} · {form.labels[first]} · {!form.fields[first].trim()?'Fill in this step first.':
        !Number.isFinite(values[first])?'Check the expression, parentheses and any denominators.':
        'Recalculate this step. Check signs, units and rounding.'}</p>}
    <p>Use the rubric for reasoning. {shown<values.length?'Later steps stay hidden until you correct this one and resubmit.':''}</p>
    {id==='D03.1'&&<p>Symmetry · {symmetry?'Correct':'Review mirrored cells'}</p>}
    {id==='D03.2'&&first<0&&<p>The raw score gives the side of the boundary. Divide by the weight norm for signed distance. Probabilities require calibration.</p>}
    <ul>{form.labels.slice(0,shown).map((label,i)=><li key={label}>{label} · {i===first?'Review':'Correct'}</li>)}</ul>
  </details>
}
