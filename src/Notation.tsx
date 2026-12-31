import {useEffect,useState} from 'react'

function meanings(day:string,context:string):Record<string,string>{
  const attention=['D18','D24'].includes(day)||/attention|queries/i.test(context)
  const spread=/standard deviation|variance|gaussian|standardiz|sigma_.*train/iu.test(context)||(!context&&['D06','D13','D14','D20'].includes(day))
  const eigen=/eigenvalue|singular value|principal component/i.test(context)||day==='D14'
  return {
    'σ':spread
      ?'Standard deviation measures spread in the same units as one observation. A variance of 9 cm² gives σ = 3 cm.'
      :'The sigmoid turns a real score into a unitless number between 0 and 1. At a score of 0, σ(0) = 1/(1 + 1) = 0.5.',
    '∇':'The gradient lists one derivative per parameter, in loss units per parameter unit. For L = x² + y² at (2, 1), ∇L = (4, 2).',
    Q:attention?'The query matrix has one row per token and one column per query feature. Three tokens with four features give Q shape 3 × 4. Multiplying by Kᵀ gives 3 × 3 scores for self-attention.'
      :day==='D07'||/Rightarrow|counterexample|implies/i.test(context)?'A logical statement can be true or false. In P ⇒ Q, Q is the conclusion. A counterexample makes P true and Q false.'
      :'An action value estimates discounted return after taking an action in a state. Each entry has reward units. For reward 2, discount 0.5 and next value 6, the target is 2 + 0.5 × 6 = 5.',
    '∂':'A partial derivative measures change in one direction with other inputs fixed. For L = xy at (2, 3), ∂L/∂x = 3 loss units per x unit.',
    'Σ':'Sum the indexed terms. The result keeps their units. Three journey times of 2, 4 and 5 minutes sum to 11 minutes.',
    'μ':'A mean has the same units as the data. For distances 2 m and 6 m with equal weights, μ = 4 m.',
    'γ':day==='D03'||/RBF|kernel/i.test(context)?'The RBF scale has inverse squared distance units. With γ = 0.5 and squared distance 2, the similarity is exp(−1) ≈ 0.368.'
      :'The discount factor is unitless. With γ = 0.9, ten points one step later contribute nine points now.',
    'η':'The learning rate scales the gradient into a parameter step. With η = 0.1 and gradient 3, a weight of 2 falls to 1.7.',
    'λ':eigen?'In PCA, an eigenvalue measures variance along a principal direction. Divide by the sum of all eigenvalues for the fraction of variance explained.'
      :'A regularization coefficient scales a penalty. With λ = 0.1 and squared weight norm 4, the added loss λ‖w‖² is 0.4.',
    'θ':'A parameter or collection of parameters. A prime on θ means its updated value in an optimization step.',
    '⊤':'Transpose swaps the rows and columns. A 3 by 2 matrix becomes a 2 by 3 matrix.',
    '∈':'Membership. The symbol on the left belongs to the set shown on the right.',
    '∩':'Intersection keeps entries present in both sets. An empty intersection means no shared entries.',
    '∪':'Union collects entries from either set and counts each distinct entry once.',
    '∀':'For every allowed value. A single counterexample can disprove this claim.',
    '∃':'There exists at least one allowed value. Give a witness to establish the claim.',
    '∝':'Proportional to. For probabilities, divide each weight by the positive total mass so the results sum to one.'
  }
}

export function Notation({day}:{day:string}){
  const [help,set]=useState<{symbol:string;description:string;above:boolean}>()
  useEffect(()=>{
    function explain(node:Element|null,symbol:string,y:number){
      const paragraph=node?.closest('main p, main [data-block],main .lesson-math')
      if(!paragraph||paragraph.closest('.runner,.notation-card'))return
      const context=paragraph.closest('.reference-body')?.textContent??paragraph.textContent??''
      const description=meanings(day,context)[symbol]
      if(typeof description==='string')set({symbol,description,above:y>innerHeight/2})
    }
    function selected(){
      const selection=getSelection()
      if(!selection?.rangeCount||selection.isCollapsed)return
      const text=selection.toString().trim()
      if(text.length!==1)return
      const range=selection.getRangeAt(0)
      explain(range.startContainer.parentElement,text,range.getBoundingClientRect().top)
    }
    function tap(event:MouseEvent){
      if(!(event.target instanceof Element)||event.target.closest('.notation-card,.notation-help'))return
      const token=event.target.closest('mi,mo,[data-notation]')
      if(token)explain(token,token.textContent==='∑'?'Σ':token.textContent??'',event.clientY)
      else if(getSelection()?.isCollapsed)set(undefined)
    }
    function close(event:KeyboardEvent){if(event.key==='Escape')set(undefined)}
    document.addEventListener('selectionchange',selected)
    document.addEventListener('click',tap)
    document.addEventListener('keydown',close)
    return ()=>{
      document.removeEventListener('selectionchange',selected)
      document.removeEventListener('click',tap)
      document.removeEventListener('keydown',close)
    }
  },[day])
  return <>
    <details className="notation-help"><summary>Notation help</summary>
      Select a symbol in the lesson or choose one here.
      <div>{Object.entries(meanings(day,'')).map(([symbol,description])=>
        <button key={symbol} onClick={e=>set({symbol,description,above:e.currentTarget.getBoundingClientRect().top>innerHeight/2})}>{symbol}</button>)}</div>
    </details>
    {help&&<div className="notation-card" role="status" style={help.above?{top:12}:{bottom:12}}>
      <button aria-label="Close notation" onClick={()=>set(undefined)}>×</button>
      <strong>{help.symbol}</strong>　{help.description}
    </div>}
  </>
}
