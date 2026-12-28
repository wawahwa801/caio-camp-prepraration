import {useState} from 'react'
import {Check,Lab,Slider,Toggle} from './Tools'
import type {DemoControls} from '../TeachingBlocks'
import sample from './game-lab.py?raw'

const methods=['BFS','DFS','Depth limited','Iterative deepening','Uniform cost','Greedy','A*']
const edges:Record<string,[string,number][]>={
 S:[['A',4],['B',1]],A:[['G',3]],B:[['A',1],['S',1]],G:[]
}
const h:Record<string,number>={S:4,A:0,B:4,G:0}
type Node={path:string;g:number}
function trace(method:string,depth:number,blocked:boolean){
 const steps:string[]=[]
 const iterative=method===methods[3],stack=methods.slice(1,4).includes(method)
 const cost=method===methods[4]||method==='A*'
 const tail=(n:Node)=>n.path.slice(-1)
 const priority=(n:Node)=>method==='A*'?n.g+h[tail(n)]:method==='Greedy'?h[tail(n)]:cost?n.g:n.path.length-1
 const describe=(n:Node)=>tail(n)+' ← '+(n.path.at(-2)??'–')+'  g '+n.g+'  h '+h[tail(n)]+'  '+(stack?'depth ':'priority ')+priority(n)
 for(let bound=iterative?0:depth;bound<=depth;bound++){
  const limit=iterative||method===methods[2]?bound:Infinity
  let queue:Node[]=[{path:'S',g:0}]
  const best:Record<string,number>={S:0}
  const expanded:string[]=[],seen=new Set<string>()
  while(queue.length){
   const n=queue.shift()!,id=tail(n)
   const children:Node[]=[]
   if(id!=='G'&&n.path.length-1<limit)expanded.push(id)
   if(n.path.length-1<limit)for(const [next,w] of edges[id]){
    if(blocked&&next==='G')continue
    seen.add(id+'→'+next+'('+w+')')
    if(n.path.includes(next))continue
    const g=n.g+w
    if(!stack&&next in best&&(!cost||best[next]<=g))continue
    best[next]=g
    queue=queue.filter(x=>tail(x)!==next||stack)
    children.push({path:n.path+next,g})
   }
   queue=stack?[...children,...queue]:[...queue,...children].sort((a,b)=>priority(a)-priority(b))
   steps.push((limit===Infinity?'':'Limit '+limit+'\n')+'Pop '+describe(n)+'\nGraph '+([...seen].join('  ')||'—')+'\nExpanded '+(expanded.join(', ')||'—')+'\nFrontier (next first)\n'+(queue.map(describe).join('\n')||'empty')+(id==='G'?'\nGoal '+n.path+' · cost '+n.g:queue.length?'':'\nNo goal this pass'))
   if(id==='G')return steps
  }
 }
 return steps
}
export function Frontier(){
 const [method,choose]=useState('A*'),[depth,set]=useState(3),[blocked,block]=useState(false),[step,move]=useState(0)
 const steps=trace(method,depth,blocked)
 return <><h3>One route, seven frontier policies</h3>
 <p>A delivery state records the location and whether we still have the parcel. Arriving at G delivers it automatically. Each legal drive has a successor state and a cost.</p>
 <p>From S, drive to A for 4 or B for 1. From B, drive to A or back to S for 1. From A, reach G for 3. A graph has one state A. A search tree has two paths to it, SA costing 4 and SBA costing 2.</p>
 <p>The frontier holds pending paths. Pop the next path, check its goal, then expand its children. BFS uses a queue by depth, DFS a stack down the first branch. A depth limit cuts off deeper paths. Iterative deepening repeats depth-first passes from zero. Stack searches avoid ancestor cycles. Alphabetical child order and stable ties make this trace repeatable.</p>
 <p>Uniform cost takes the lowest accumulated cost g. On a nonnegative weighted graph with best-cost relaxation it matches Dijkstra stopped when the goal is popped. Greedy takes the lowest estimate h. A* uses g + h. Predict whether paying 4 immediately saves money. Step through each frontier, then compare with D08.P1.</p>
 <label>Search policy<select value={method} onChange={e=>{choose(e.target.value);move(0)}}>{methods.map(m=><option key={m}>{m}</option>)}</select></label>
 <Slider name="Depth limit for bounded searches" value={depth} set={v=>{set(v);move(0)}} max={4}/>
 <Toggle name="Disconnect goal" value={blocked} set={v=>{block(v);move(0)}}/>
 <Slider name="Expansion index" value={step} set={move} max={steps.length-1}/>
 <pre aria-live="polite">{steps[step]}</pre>
 <p>{blocked?'The goal is disconnected. Removing every route to G makes its true cost infinite. The numeric estimates stay fixed so you can see how the search exhausts its options.':'For this trace change the estimates to h(A) = 0 and h(B) = 4. The estimate at B is exact but inconsistent because 4 exceeds 1 + h(A). A* first expands A at cost 4, then B improves A to 2. Look for A twice in the expansion list. Reopening A gives a route costing 5. Permanently closing it would give 7.'}</p>
 <p>The depth limit counts edges. In contrast, IDA* limits g + h and raises the bound to the smallest value that exceeded it.</p>
 <p>If a road closes, a route waiting in the queue may now be illegal. Check the next edge against the current map and replan from your actual state.</p>
 <p><b>Local search</b> changes one candidate at a time. Picture cost as height. You can be at the bottom of a valley while a different valley is deeper. On a diagonal ridge of reward, every horizontal or vertical step may disappoint even though a diagonal step helps.</p>
 <p>A saddle behaves differently. At the origin of x² − y², moving along x raises the cost and moving along y lowers it. A zero gradient alone does not establish a minimum.</p>
 <Growth/>
 <Check ask="All edges now cost one. You can store a path and its siblings but no wide frontier. Which method finds a shallowest goal? What fails with the original costs?">Iterative deepening with finite branching reaches every finite depth and returns a shallowest goal. With unequal costs the two-edge SAG costs 7 and the three-edge SBAG costs 5. Greedy also takes A because its estimate is zero. Trace the queue after S and after A to verify.</Check></>
}
function Growth(){
 const [d,set]=useState(4)
 return <><Slider name="Full ternary levels" min={1} max={12} value={d} set={set}/>
 <p>Level {d} alone has {3**d} nodes. Including the root there are {(3**(d+1)-1)/2}. Each node spawns b children so level i has bⁱ. Through solution depth d this costs Θ(bᵈ) time and BFS space for b ≥ 2 if stopping at that level. Expanding a whole extra level can add another factor b.</p>
 <p><b>Searching a tree.</b> At depth limit m, DFS can visit O(bᵐ) nodes but stores only O(bm) pending siblings. Without a limit it may follow an infinite branch. Iterative deepening repeats the cheaper early levels, using O(bd) memory and O(bᵈ) time for branching factor b ≥ 2.</p>
 <p><b>Searching a finite graph.</b> With adjacency lists and a visited set, BFS and DFS take O(V + E) time and O(V) auxiliary memory for V vertices and E edges. Dijkstra with an indexed binary heap takes O((V + E) log V).</p>
 <p><b>Will the search finish?</b> In a finitely branching infinite tree, suppose every edge costs at least some fixed positive amount. Only finitely many paths can cost less than a given solution. Uniform-cost search eventually reaches it or a cheaper solution. Greedy search lacks that guarantee.</p></>
}
export function Game({controls}:{controls:DemoControls}){
 const [d,set]=useState(2),[reverse,swap]=useState(false)
 return <><h3>What lies beyond the horizon?</h3>
 <p>MAX chooses safe or risky. MIN replies with one of two moves. At depth two the estimated leaves are safe [1, 2] and risky [6, 5]. MIN takes the smaller in each pair. MAX then chooses the larger guarantee. Predict whether that choice survives a third ply.</p>
 <Slider name="Minimax depth" value={d} min={2} max={3} set={set}/>
 <Toggle name="Risky first" value={reverse} set={swap}/>
 <pre>{d===2?'Safe min(1,2) = 1\nRisky min(6,5) = 5\nChoose risky':'Safe min(max(3,4), max(2,5)) = 4\nRisky min(max(−4,−3), max(−1,−2)) = −3\nChoose safe'}</pre>
 <p>Alpha-beta inspects {d===2?reverse?3:4:reverse?7:6} terminal or cutoff values in this order. Once a MIN branch cannot beat MAX’s guaranteed value, skip its remaining replies. Ordering changes effort while preserving the exact value at the chosen depth.</p>
 <p>The delayed forced loss is the horizon effect. Opening books store prepared early moves. Endgame databases can store exact outcomes for covered positions. A solved starting position has a proven outcome under optimal play. This need not give a strategy from every arbitrary state.</p>
 <p>Implement minimax with alpha-beta and count examined leaves. Then write beam search on the D08 graph. Keep only k paths per level by h, breaking ties by path name. Unlike pruning by proven bounds, discarding a beam candidate can lose the only solution.</p>
 <Lab id="game-lab" sample={sample} controls={controls}/>
 <Check ask="At width one, make A a dead end and give B a direct edge to G. Will beam search still find a route?">No. A wins on h at the first layer. B is discarded before its successors can be inspected. A full BFS would retain B.</Check></>
}
