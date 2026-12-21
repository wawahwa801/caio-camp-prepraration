import {Lab} from '../stage/Tools'
import type {DemoControls} from '../TeachingBlocks'
import mask from './mask.py?raw'
import pixels from './pixels.py?raw'
import {lazy,Suspense,useState} from 'react'
const Models=lazy(()=>import('./Learning').then(m=>({default:m.Models})))
const Limits=lazy(()=>import('./Learning').then(m=>({default:m.Limits})))
const Pool=lazy(()=>import('./Learning').then(m=>({default:m.Pool})))
const Geometry=lazy(()=>import('./Learning').then(m=>({default:m.Geometry})))
const Strategy=lazy(()=>import('./Decisions').then(m=>({default:m.Strategy})))
const Plans=lazy(()=>import('./Decisions').then(m=>({default:m.Plans})))
const Bandit=lazy(()=>import('./Decisions').then(m=>({default:m.Bandit})))
const Recurrence=lazy(()=>import('./Language').then(m=>({default:m.Recurrence})))
const Attention=lazy(()=>import('./Language').then(m=>({default:m.Attention})))
const Grammar=lazy(()=>import('./Language').then(m=>({default:m.Grammar})))
const Retrieval=lazy(()=>import('./Language').then(m=>({default:m.Retrieval})))
const Vision=lazy(()=>import('./Applied').then(m=>({default:m.Vision})))
const Ensemble=lazy(()=>import('./Applied').then(m=>({default:m.Ensemble})))
const Explain=lazy(()=>import('./Applied').then(m=>({default:m.Explain})))

export const modules:Record<string,[string,number,React.ComponentType]>={
 'D03-1':['Hypothesis spaces, No Free Lunch and maximum likelihood',30,Models],
 'D06-2':['Ensembles, bagging and input gates',20,Ensemble],
 'D10-2':['Recurrent networks, LSTM and GRU',20,Recurrence],
 'D14-3':['Semi-supervised learning and pseudo-labels',25,Pool],
 'D14-4':['PCA, t-SNE, UMAP and self-organizing maps',35,Geometry],
 'D15-2':['Bandits, policy gradients and deep Q-learning',45,Bandit],
 'D17-1':['Computer vision, kernels, segmentation and motion',45,Vision],
 'D18-1':['Grammar, weighted CYK, HMM and tagging',45,Grammar],
 'D18-2':['TF-IDF, retrieval and translation',20,Retrieval],
 'D20-2':['Bias, variance, dataset shift and undecidability',20,Limits],
 'D21-1':['Utility, games, stochastic search and MCTS',40,Strategy],
 'D22-2':['GraphPlan, PDDL and conditional planning',30,Plans],
 'D24-1':['Transformer block, causal masks and multimodal embeddings',45,Attention],
 'D24-2':['LIME, Shapley values, transfer and hardware',35,Explain]
}
export function Breadth({anchor,controls}:{anchor:string;controls:DemoControls}){
 const [opened,open]=useState(false)
 const [version,reset]=useState(0)
 const entry=modules[anchor]
 if(!entry)return null
 const [title,min,Body]=entry
 return <details onToggle={e=>{if(e.currentTarget.open)open(true)}} className="stage-one breadth" id={anchor+'-more'}>
 <summary>Extension · {title} · optional {min} min</summary>
 {opened&&<div key={version}><Suspense fallback={<p>Opening extension…</p>}><Body/></Suspense>
 {anchor==='D24-1'&&<Lab id="mask" controls={controls} sample={mask}/>}
 {anchor==='D17-1'&&<Lab id="pixels" controls={controls} sample={pixels}/>}
 </div>}
 <button onClick={()=>reset(version+1)}>Reset exploration</button>
 </details>
}
