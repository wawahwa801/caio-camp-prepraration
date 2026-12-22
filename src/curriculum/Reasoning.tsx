import {useState} from 'react'
import {LessonText} from '../LessonText'
import examples from './reasoning.json'
import './reasoning.css'

const snippets:Record<string,[string,string,string]>={
  'D02-1':['Trace the loop before using a matrix library','rows = [(1,0), (1,2), (1,-1)]\nerrors = [2,-1,3]\nfor j in range(2):\n    print(sum(row[j]*e for row,e in zip(rows,errors)))','zip pairs each observation with its error. Fixing j makes the loop read one column at a time. Expect 4 then −5.'],
  'D05-1':['Check both tensor shapes','import torch\npred = torch.tensor([[2.], [5.]])\ny = torch.tensor([2., 5.])\nprint((pred - y).shape)\npred = pred.squeeze(-1)\nassert pred.shape == y.shape\nprint(((pred - y)**2).mean())','The first subtraction produces shape (2, 2). The corrected loss is zero. Repeat with pred[:1] and y[:1] on the original tensors to expose an accidental squeeze of the batch axis.'],
  'D10-2':['Check the hand derivative with autograd','import torch\nw = torch.tensor(1., requires_grad=True)\nh = torch.relu(2*w - 1)\nloss = (3*h - 5)**2 / 2\nloss.backward()\nprint(w.grad.item())','requires_grad records operations involving w. backward propagates derivatives from the scalar loss. The stored value should be −12. Recreate w at zero and rerun the forward pass to test the closed gate.'],
  'D15-1':['Keep the two sweeps separate','a, b = 0, 0\nfor _ in range(2):\n    a, b = max(2, 0.5*b), 6\n    print(a, b)','Python evaluates the entire right side before assigning either variable. You should see (2,6) followed by (3,6). Move the assignment of 6 before the update of a to see why the timing matters.'],
  'D16-2':['Make the step size visible','def loss(x):\n    return 3*x*x\n\nfor h in [0.1, 1e-5, 1e-18]:\n    print((loss(2+h)-loss(2-h))/(2*h))','The first two results are close to 12. With ordinary Python floats, 2 plus or minus the last step rounds to 2. A zero slope here reveals lost numerical precision.'],
  'D17-1':['Compare two strides in plain Python','x = [1, 1, 4, 4, 1]\nfor stride in [1, 2]:\n    print([x[i+1]-x[i] for i in range(0, len(x)-1, stride)])','The exclusive upper bound ensures i+1 stays in the strip. Expect [0, 3, 0, −3] and [0, 0]. Shift the edge one pixel to see how the sampled responses change.'],
  'D18-2':['Normalize only the allowed positions','from math import exp, log\nscores = [0, log(3)]\nvalues = [2, 10]\nfor n in [2, 1]:\n    weights = [exp(s) for s in scores[:n]]\n    print(sum(w*v for w,v in zip(weights, values))/sum(weights))','Here the allowed positions form a prefix of length n. The two outputs are 8 and 2. For arbitrary large scores subtract the maximum allowed score before exponentiating.']
}

export function Reasoning({anchor}:{anchor:string}){
  const [pick,choose]=useState<number>()
  const card=examples[anchor as keyof typeof examples]
  const snippet=snippets[anchor]
  if(!card)return null
  const {title,context,predict,choices,correct,why,method,change,answer}=card
  return <details className="reasoning prediction">
    <summary><span>Another example</span>{title}</summary>
    <p><LessonText text={context}/></p>
    <p id={anchor+'-predict'}><strong><LessonText text={predict}/></strong></p>
    <div role="group" aria-labelledby={anchor+'-predict'}>
      {choices.map((choice,i)=><button key={choice} aria-pressed={pick===i} onClick={()=>choose(i)}>{choice}</button>)}
    </div>
    <div role="status">{pick!==undefined&&<p><b>{pick===correct?'Correct. ':'Reconsider. '}</b><LessonText text={why}/></p>}</div>
    <details open={pick!==undefined}>
      <summary>Work through the reasoning</summary>
      <p><strong>{choices[correct]}</strong></p>
      {pick===undefined&&<p><LessonText text={why}/></p>}
      <p><LessonText text={method}/></p>
      {snippet&&<details className="trace-code">
        <summary>{snippet[0]}</summary>
        <pre><code>{snippet[1]}</code></pre>
        <p>{snippet[2]}</p>
      </details>}
      <div className="change"><b>Change one assumption</b>
        <p><LessonText text={change}/></p>
        <details key={String(pick)}><summary>Check your argument</summary>
          <p><LessonText text={answer}/></p>
        </details>
      </div>
    </details>
  </details>
}
