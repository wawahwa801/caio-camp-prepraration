import {useState} from 'react'
import {Check,Slider,Toggle} from '../stage/Tools'

export function probabilities(weights:number[],temperature:number){
 const scaled=weights.map(w=>w**(1/temperature))
 const total=scaled.reduce((a,b)=>a+b,0)
 return scaled.map(w=>w/total)
}
function step(words:string[],weights:number[],temperature:number,draw:number,sample:boolean){
 const p=probabilities(weights,temperature)
 let sum=0
 const i=sample?p.findIndex(x=>(sum+=x)>draw):p.indexOf(Math.max(...p))
 return {token:words[i],label:words.map((word,j)=>word+' '+(100*p[j]).toFixed(1)+'%').join(' · ')}
}
export function Tokens(){
 const [temp,setTemp]=useState(10),[sample,setSample]=useState(false),[draw,setDraw]=useState(70)
 const a=step(['Toronto','Ottawa','Calgary'],[.6,.3,.1],temp/10,draw/100,sample)
 const b=step(['.','today','!'],a.token==='Ottawa'?[.75,.15,.1]:[.5,.2,.3],temp/10,.64,sample)
 return <>
 <p>Start with D24’s causal mask. A decoder uses the available prefix to produce a score for each next token. Softmax converts scores to probabilities. During training, the loss −log p(actual next token) rewards probability assigned to the observed continuation. At generation time append the chosen token and compute a fresh distribution.</p>
 <p>Try these invented model outputs. Greedy decoding always takes the largest weight. Sampling lays intervals end to end in vocabulary order and takes the interval containing the draw. At temperature T, raise each original probability to 1/T and renormalize. Low T sharpens peaks and high T flattens them.</p>
 <Toggle name="Sample instead of greedy" value={sample} set={setSample}/>
 <Slider name="Temperature in tenths" value={temp} min={2} max={25} set={setTemp}/>
 <Slider name="First draw in hundredths" value={draw} max={99} set={setDraw}/>
 <div aria-live="polite"><p>1 · {a.label} → {a.token}</p>
 <p>2 · Given {a.token}, with second draw fixed at 0.64<br/>{b.label} → {b.token}</p>
 <p><b>Canada’s capital is {a.token}{b.token==='today'?' ':''}{b.token}</b></p></div>
 <Check ask="At T = 1 compare greedy with draws 0.70 and 0.64. Which claim needs correction, and how could you check it?">Greedy gives Toronto followed by a period. Sampling selects Ottawa then a period. Ottawa is the capital. Check an official national reference or atlas. A likely phrase can be false, and changing temperature cannot verify it.</Check>
 </>
}

export function Images(){
 return <>
 <p>A classifier reads pixels and estimates a label distribution. A conditional generator starts with a request such as “a white diagonal” and produces pixels. A paired text and image encoder can place related captions and images close together. A generator can use caption vectors through attention at each denoising step to steer the output.</p>
 <h3>Three training signals</h3>
 <p><b>Autoencoder.</b> Compress [1,0,0,1] into a bottleneck, then decode it. Reconstruction [0.9,0.1,0,1] has mean squared error 0.02/4 = 0.005. A plain autoencoder learns reconstruction. Arbitrary latent points may decode poorly if training never placed examples there.</p>
 <p><b>Generative adversarial network.</b> Feed random noise to a generator. Freeze it while a discriminator raises the score of genuine examples and lowers the score of generated examples. Then freeze discriminator weights and backpropagate through it so the generator raises its samples’ scores. Repeating one convincing diagonal can fool a weak judge while missing all other patterns. This is mode collapse. Many distinct but blurry outputs have the opposite problem.</p>
 <p><b>Diffusion.</b> During training, add known noise at a sampled step and predict it using the noisy input and time. At generation time begin with noise and repeatedly estimate a cleaner sample. Here is one simplified two-pixel-row trace, with rows flattened and values rounded.</p>
 <pre>{'Clean     [1, 0, 0, 1]\nNoisier   [.8,.2,.1,.9]\nNoisiest  [.6,.3,.4,.7]\nSubtract  [−.2,.1,.3,−.2]\nEstimate  [.8,.2,.1,.9]'}</pre>
 <p>The subtraction illustrates one estimated correction. Real samplers scale the signal and noise by a schedule. Multiple passes also cost time. Compare latency and energy per accepted image on the same hardware.</p>
 <h3>Two meanings of adversarial</h3>
 <p>Take a toy classifier predicting positive at x ≥ 0.50. Points 0.48 (negative) and 0.52 (positive) both pass. Shift each by +0.03 and only the positive remains correct. Clean accuracy is 2/2, shifted accuracy is 1/2. Robust training minimizes worst-case label loss under allowed perturbations. At radius 0.03 the intervals overlap, so no deterministic threshold can guarantee both labels. A GAN’s competing objective trains a generator to produce realistic samples.</p>
 <p>Apply the D24 deployment audit. Verify consent for each intended use. Search outputs for near-copies of training items and withhold suspect samples. Label synthetic material and check misleading claims before release.</p>
 <Check ask="A decoder assigns weights 0.5, 0.3 and 0.2. At temperature 0.5, which token does a draw of 0.7 choose? Will that guarantee a true statement?">Square and normalize to get 25/38, 9/38 and 4/38. The draw lies between 25/38 and 34/38 and chooses the second token. Verify factual claims independently.</Check>
 <Check ask="A caption tool always emits one sharp picture, scoring 0.9 with its real-versus-generated judge. Identify the objective and failure. Give separate measures for quality, diversity, responsible use and cost. Explain what each catches.">A GAN score measures success against the current judge. Suspect collapse. Use blinded ratings for fidelity and caption fit, distinct pattern coverage across fixed prompts and seeds for diversity, a consent audit and nearest-training-match review for unauthorized copying, and joules per accepted sample for cost. A high rating cannot establish permission or variety.</Check>
 </>
}
