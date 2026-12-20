import {useState} from 'react'
import {Check,Slider,Toggle} from '../stage/Tools'

// Zero mean, unit signal variance. Solve the symmetric 2 × 2 system directly.
export function prediction(x:number,length:number,noise:number,condition:boolean){
 if(!condition)return {mean:0,sd:1}
 const k=(distance:number)=>Math.exp(-.5*(distance/length)**2)
 const d=1+noise,r=k(2),a=k(x+1),b=k(x-1)
 const left=(a*d-b*r)/(d*d-r*r),right=(b*d-a*r)/(d*d-r*r)
 return {mean:left-right,sd:Math.sqrt(Math.max(0,1-a*left-b*right))}
}
export function Gaussian(){
 const [length,setLength]=useState(10),[noise,setNoise]=useState(4),[condition,setCondition]=useState(true)
 const curve=Array.from({length:121},(_,i)=>prediction(i/20-3,length/10,noise/100,condition))
 const points=(z:number)=>curve.map(({mean,sd},i)=>[30+4*i,118-35*(mean+z*sd)].join(','))
 return <>
 <p>Suppose you measure a signal at only two times. Many smooth curves can pass near both readings. A Gaussian process puts a probability distribution on functions. Pick any finite set of times and the corresponding heights have a joint Gaussian distribution.</p>
 <p>Start with mean zero and variance one. The kernel k(x,z) = exp(−(x−z)² / (2ℓ²)) is their covariance. A longer length scale ℓ ties distant values together. Increasing measurement noise instead makes even a nearby reading less reliable.</p>
 <Toggle name="Condition on (−1, 1) and (1, −1)" value={condition} set={setCondition}/>
 <Slider name="Length scale in tenths" value={length} min={2} max={25} set={setLength}/>
 <Slider name="Observation noise variance in hundredths" value={noise} max={50} set={setNoise}/>
 <svg viewBox="0 0 540 242" role="img" aria-label="Signal mean as a solid line with a shaded two standard deviation band. Circles mark observed values.">
 <path d="M30 118H510 M270 10V220" stroke="currentColor" strokeDasharray="4 5"/>
 <polygon fill="#7edaca" opacity=".23" points={[...points(2),...points(-2).reverse()].join(' ')}/>
 <polyline stroke="#90e8da" strokeWidth="3" fill="none" points={points(0).join(' ')}/>
 {condition&&[[-1,1],[1,-1]].map(([x,y])=><circle key={x} cx={270+80*x} cy={118-35*y} r="6" fill="#ffd995"/>)}
 {[-3,-1,0,1,3].map(x=><text key={x} x={270+80*x} y="237" textAnchor="middle" fill="currentColor">{x}</text>)}
 </svg>
 <p aria-live="polite">{condition?'Posterior':'Prior'} · Solid mean and shaded ±2 standard deviations of the underlying function. At x = −1, mean {curve[40].mean.toFixed(2)}, SD {curve[40].sd.toFixed(2)}. At x = −3, SD {curve[0].sd.toFixed(2)}.</p>
 <p>Turn conditioning off to see the prior. Turn it on with zero noise. The band pinches at the circles and widens away from them. A new noisy measurement adds its own noise variance to the latent variance even there.</p>
 <p>For one reading y = 2, noise variance 0.25 and covariance 0.5 with a new point, the weight is 0.5 / 1.25 = 0.4. Multiply by y for a posterior mean of 0.8. Subtract weight × covariance from 1 for variance 0.8. For two readings solve (K + noise variance × I)w = k, then use wᵀy and 1 − wᵀk. K holds pairwise training covariances and k holds the two similarities to the new point.</p>
 <Check ask="A sensor reads −3. With unit prior variances, covariance 0.6 and noise variance 0.5, predict the latent mean and variance. What can make this forecast overconfident?">Weight 0.4 gives −1.2 and 1 − 0.24 = 0.76. A length scale that smooths over abrupt changes can transfer too much confidence across a jump.</Check>
 </>
}

export function Tangent(){
 const [slope,set]=useState(-1)
 return <>
 <p>A gradient tells us how moving each parameter changes one prediction. For a small step Δθ, approximate f(x,θ + Δθ) by f(x,θ) + g(x)ᵀΔθ, where g is the parameter gradient of the scalar output. The neural tangent kernel is the dot product g(x)ᵀg(z).</p>
 <p>Take f(x) = a tanh(bx) + c. Even the slope with respect to a depends on b. Suppose two active parameter coordinates have gradients (2,1) and (1,−1). Their dot product is 2 − 1 = 1. For half squared loss with prediction minus target −3 on the first point, a step of size 0.1 moves parameters by 0.3(2,1). The other output rises by approximately 0.3.</p>
 <Slider name="Second coordinate of the other gradient" min={-5} max={3} value={slope} set={set}/>
 <button onClick={()=>set(-1)}>Reset gradient</button>
 <p aria-live="polite">Kernel = 2 + ({slope}) = {2+slope}. Predicted change ≈ {(0.3*(2+slope)).toFixed(2)}. The same training step {slope===-2?'has zero first-order effect':slope<-2?'lowers this output':'raises this output'}.</p>
 <p>A fixed polynomial feature map keeps the same geometry throughout training. Holding the initial gradients fixed gives a local kernel approximation. Large updates can move hidden units into saturation, changing the gradients and the learned representation. Recompute them to check that assumption.</p>
 <Check ask="For the same update, replace the second gradient by (1,−2). Predict its change. Can it remain unchanged for an entire training run?">The dot product is zero, so the first-order change vanishes. Curvature and later gradients can still move the prediction.</Check>
 </>
}

export function Joint(){
 return <>
 <p>Imagine drawing a topic and then words for a short message. Naive Bayes specifies p(y,x) = p(y) ∏ p(xᵢ | y). Sample a class, then sample each feature independently given that class. A Gaussian mixture similarly samples a hidden component and then a vector from its Gaussian. A discriminative classifier that supplies only p(y | x) cannot sample messages without a model of x.</p>
 <h3>Two ways to describe dependence</h3>
 <p>A directed Bayesian network A → B → C uses normalized factors p(A)p(B | A)p(C | B). An undirected Markov network A — B — C can express preferences with nonnegative potentials. Each table below uses rows for the left binary variable and columns for the right, in order 0, 1.</p>
 <pre>{'ψAB = [2 1]     ψBC = [3 1]\n      [1 2]           [1 1]'}</pre>
 <p>Multiply matching entries. For 000 the weight is 2 × 3 = 6. For 010 it is 1 × 1 = 1. In binary order the eight weights are 6, 2, 1, 1, 3, 1, 2, 2. Their sum is 18, so P(000) = 1/3. A row like (3,1) need never sum to one. Normalization happens across whole assignments.</p>
 <p>In a relational model each rating connects a reader and a book. A shared hidden reader preference ties that reader’s ratings together. A shared book effect ties different readers together. New readers and new books therefore require different holdouts.</p>
 <div className="regions">
 <div><b>Markov chain</b><pre>Yesterday{ '\n    ↓\n  Today\n    ↓\nTomorrow' }</pre>The current state screens the future from earlier states in a first-order chain.</div>
 <div><b>Markov blanket</b><pre>{'P → X\n    ↓\nQ → C'}</pre>For X, condition on parent P, child C and C’s other parent Q. This shields X from the rest of this Bayesian network.</div>
 <div><b>Markov random field</b><pre>{'A — B\n|   |\nD — C'}</pre>Undirected edges describe local interactions. A’s neighbors B and D shield it from C.</div>
 </div>
 <Check ask="Name the object describing each of three things. A sequence with memory of one step, the variables shielding a node, and an undirected distribution over pixels. Explain how the last is normalized.">Award one point each for Markov chain, Markov blanket and Markov random field with a reason, plus one for dividing the product of potentials by its sum over assignments.</Check>
 <Check ask="An archive must synthesize reader–book ratings. Would a predictor of genre given a rating suffice? With the two tables above find P(B = 1) and identify a split failure.">Use a joint model over the data to generate ratings. Sum weights 1 + 1 + 2 + 2 and divide by 18 for 1/3. Sharing readers across folds can overstate generalization to new readers.</Check>
 </>
}

export function Network({link}:{link:string}){
 return <>
 <p>Consider co-authorship links AB, AC, BC, CD and EF. The letters name people. An edge records a collaboration before the prediction cutoff.</p>
 <pre>{'A — B       E — F\n ╲ ╱\n  C — D'}</pre>
 <p>The degrees in alphabetical order are 2, 2, 3, 1, 1, 1. There are two connected components, ABCD and EF. Degree centrality divides by the five possible neighbors, so C scores 3/5 and A scores 2/5. Among C’s neighbors A, B and D, just AB exists out of three possible pairs. Its local clustering coefficient is 1/3.</p>
 <p>“Who has the most collaborators?” depends on structure. “How many links from A to D?” asks for a shortest path. Breadth-first search gives two via C regardless of the order in which B and C are visited. For an unseen-group test follow <a href={link}>D12.P2 on connected splits</a>. Keep future edges out of training features, even when no target column is present.</p>
 <Check ask="A museum wants to synthesize linked exhibits, rank the most connected exhibit and predict labels. For the graph above, choose a model for each goal. Compare a fixed map with a trained encoder. What changes if search visits D before B?">Sample a joint distribution. Use directed normalized conditionals if the collection process has a natural order, or normalize a product of undirected potentials for symmetric preferences. C still has degree three and centrality 3/5 regardless of visit order. Fit a classifier for labels. A fixed map preserves its input geometry while an encoder can adapt to labels and may learn a spurious catalogue identifier. Test on unseen collections.</Check>
 <Check ask="A future collaboration DE appears. For predicting that collaboration, should you recompute centrality with DE included? How many components and what degree for D would that give?">No. It would join the graph into one component and raise D’s degree to two, leaking the event. Freeze the historical snapshot and score later edges separately.</Check>
 </>
}
