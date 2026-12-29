import type {Entry} from './Experiments'

export type Diagnostic={
  kind:'python'|'check'
  label:string
  expected?:string
  actual?:string
  tip:string
}

export function comparisonDetail(expected?:string,actual?:string){
  if(!expected||!actual)return ''
  const scalar=/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i
  if(scalar.test(expected)&&scalar.test(actual)){
    const a=Number(expected),b=Number(actual),diff=Math.abs(a-b)
    if(!Number.isFinite(diff)||!diff)return ''
    const relative=100*(diff/Math.abs(a))
    return 'Absolute error '+Number(diff.toPrecision(5))+(Number.isFinite(relative)?' · Relative error '+Number(relative.toPrecision(4))+'%':'')
  }
  const dimensions=(text:string)=>/^\(\d+(?:, *\d+)*,?\)$/.test(text)?text.match(/\d+/g):null
  const a=dimensions(expected),b=dimensions(actual)
  if(!a||!b)return ''
  if(a.length!==b.length)return 'Expected '+a.length+' dimensions, received '+b.length+'.'
  const axis=a.findIndex((n,i)=>n!==b[i])
  return axis<0?'':'First mismatch on axis '+axis+' (counting from 0). Expected '+a[axis]+', received '+b[axis]+'.'
}

export function TestReport({entry,stale=false,history=false}:{entry:Entry;stale?:boolean;history?:boolean}){
  const info=entry.diagnostic
  const detail=comparisonDetail(info?.expected,info?.actual)
  const partial=entry.check?.includes('Map checks pending')
  const ok=entry.status==='ok'&&!!entry.check
  const state=stale?'old':partial?'partial':ok?'pass':'fail'
  const title=stale?'Test out of date':partial?'Partial check':ok?'Output checks passed':
    entry.status==='interrupted'?'Test interrupted':
    entry.status==='runner-error'?(entry.message?.startsWith('Time limit')?'Test timed out':
      /^(Cancelled|Kernel stopped)/.test(entry.message??'')?'Test stopped':'Runner unavailable'):
    info?.kind==='python'?'Python stopped before the checks':'Output needs attention'
  const fallback=entry.message||entry.output?.trim().split('\n').at(-1)?.slice(0,300)
  return <section className={'test-report '+state} aria-label="Test result">
    <div className="test-heading"><strong>{title}</strong><small>{entry.task} · {entry.dataset}</small></div>
    {stale?<p>The program, files or mode changed. Test this version before relying on the saved result.</p>:<>
      {info?<><p>{info.label}</p>
        {info.expected!==undefined&&<dl>
          <div><dt>Expected</dt><dd>{info.expected}</dd></div>
          <div><dt>Received</dt><dd>{info.actual}</dd></div>
        </dl>}
        {detail&&<p>{detail}</p>}
        <p><b>Next step</b>　{info.tip}</p></>:
        partial?<p>Reported costs agree. Define probe_grid and run Test again to check the fixed maps.</p>:
        ok?<><p>{entry.check}</p>{!history&&<small>Review the method and assumptions in Solution before assigning marks.</small>}</>:
        <p>{fallback||'No check result was saved. Run Test again.'}</p>}
      {entry.matchesSample&&<p>This CSV matches the sample. Check that the model supplied your predictions.</p>}
    </>}
  </section>
}
