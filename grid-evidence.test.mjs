import assert from 'node:assert/strict'
import {mkdtempSync,rmSync} from 'node:fs'
import {build} from 'vite'
import {runtime} from './runner/runtime.mjs'

const {output}=await build({logLevel:'silent',build:{ssr:'src/course.ts',write:false}})
const {lessons}=await import('data:text/javascript;base64,'+Buffer.from(output[0].code).toString('base64'))
const dir=mkdtempSync('/private/tmp/caio-grid-')
const {run,stop}=runtime(dir)
const send=(project,source)=>run({project,source,mode:'quick',action:'test'})
const id='D22.3'
const starter=lessons.find(l=>l.problem.id===id).starter
const fixtures={[id]:'searches={s:[(58,900),(58,70),(60,61)] for s in seeds}'}
try{
  const result=await send(id,starter+'\n'+fixtures[id])
  assert.match(result.check,/Map checks pending/)
  const base=starter+'\n'+fixtures[id]+'\n'
  const broken=await send(id,base+'def probe_grid(walls, weight): return 116')
  assert.equal(broken.status,'failed')
  const complete=await send(id,base+`
def probe_grid(walls, weight):
    frontier = [(0,0,(0,0))]
    best = {(0,0):0}
    while frontier:
        _, cost, (r,c) = heapq.heappop(frontier)
        if (r,c) == (29,29):
            return cost
        if cost != best[r,c]:
            continue
        for a,b in [(r+1,c),(r,c+1),(r-1,c),(r,c-1)]:
            if not (0 <= a < 30 and 0 <= b < 30) or (a,b) in walls:
                continue
            if cost+1 < best.get((a,b),float('inf')):
                best[a,b] = cost+1
                heapq.heappush(frontier,(cost+1+weight*(58-a-b),cost+1,(a,b)))
    return float('inf')
`)
  assert.equal(complete.status,'ok',complete.output)
  assert.match(complete.check,/unreachable grid probes passed/)
  console.log('Reported costs, false solver and full grid validation distinguished')
}finally{stop();rmSync(dir,{recursive:true,force:true})}
