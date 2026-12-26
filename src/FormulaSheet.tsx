import {createPortal} from 'react-dom'
import {useState} from 'react'
import {LessonText} from './LessonText'

const cards=[
 ['Gradient descent',String.raw`$w' = w - \eta\nabla L(w)$`,'Use a differentiable loss and positive step size. The update must have the units and shape of w.','A downhill direction does not guarantee a lower loss after a large step.'],
 ['Binary cross-entropy',String.raw`$L=-y\log p-(1-y)\log(1-p)$`,'For a binary target and probability between zero and one. Natural logs give nats per example.','A raw logit is not a probability. Use a stable logit loss.'],
 ['Signed margin',String.raw`$m=y(w^Tx+b)/\|w\|_2$`,'Labels are ±1 and w is nonzero. The distance is in input space units.','Hinge loss uses the signed score before dividing by the norm.'],
 ['Bayes’ rule',String.raw`$P(A|B)=P(B|A)P(A)/P(B)$`,'The observed event must have positive probability. All terms are dimensionless.','A high detection rate does not establish high precision for a rare event.'],
 ['Standardization',String.raw`$z=(x-\mu)/\sigma$`,'Use the training mean and a positive training standard deviation. The result is in standard deviations.','Recomputing the validation mean changes the transformation and leaks information.'],
 ['F1 score',String.raw`$F_1=2TP/(2TP+FP+FN)$`,'Use counts for the same class and threshold. The result is a fraction. State a convention for a zero denominator.','Macro F1 averages class scores. Pooling counts first generally changes the result.'],
 ['A* priority',String.raw`$f(n)=g(n)+h(n)$`,'Both terms use the same cost units. For graph search without reopening, use nonnegative costs and a consistent heuristic with zero at the goal.','Stopping when the goal is first generated can miss a cheaper path.'],
 ['Backpropagation',String.raw`$\frac{dL}{dw}=\frac{dL}{dh}\frac{dh}{dw}$`,'This scalar form assumes one path. Units are loss per unit of weight.','A shared parameter receives the sum of contributions from all paths.'],
 ['PCA variance',String.raw`$\lambda_i=s_i^2/(n-1)$`,'Use centered data with observations in rows and n greater than one. Sample variance has squared feature units.','Singular values themselves are not covariance eigenvalues.'],
 ['Q-learning target',String.raw`$r+\gamma\max_a Q(s\prime,a)$`,'Use reward units and a nonterminal next state. For continuing discounted tasks take 0 ≤ γ < 1.','At a terminal transition use only the reward. A sampled next action instead gives a SARSA target.'],
 ['Convolution size',String.raw`$\lfloor(n+2p-k)/s\rfloor+1$`,'For unit dilation, symmetric padding p, kernel width k and positive stride s. Count output positions along one axis.','Count the first valid position. The formula changes with dilation.'],
 ['Attention',String.raw`$\mathrm{softmax}(QK^T/\sqrt{d_k})V$`,'Normalize over valid keys for each query. The weights sum to one and the output has the value dimension.','Mask before normalizing. A row with no legal keys needs explicit handling.']
]
function Cards(){
 return <><h2>CAIO formula sheet</h2>{cards.map(([name,formula,use,mistake])=><section key={name}>
   <h3>{name}</h3><LessonText text={formula}/><p>{use}</p><p><b>Watch for</b>　{mistake}</p>
 </section>)}</>
}
export function FormulaSheet(){
 const [open,set]=useState(false)
 return <details className="formula-sheet" onToggle={e=>set(e.currentTarget.open)}>
  <summary>Printable formula sheet</summary>
  {open&&<><p>Only these twelve course references will print. Your personal work stays out of the sheet.</p>
   <button onClick={()=>window.print()}>Print formulas or save PDF</button>
   <Cards/>{createPortal(<div className="print-formulas"><Cards/></div>,document.body)}</>}
 </details>
}
