import {useState} from 'react'
import type {DemoControls} from '../TeachingBlocks'
import {Check,clearChecks} from './Tools'
import {Counts,Chain,Bayes} from './Probability'
import {Trees} from './Trees'
import {Metrics,Audit,Delivery} from './Delivery'
import {Rules} from './Rules'
import {Frontier,Game} from './Search'
import {Ethics} from './Ethics'
import './stage.css'

export const topics:Record<string,string>={
 'D04-1':'probability axioms mass density Bayes condition posterior',
 'D04-2':'naive bayes log likelihood prior independence',
 'D06-1':'decision trees gini entropy k nearest neighbors KNN regression MAE MSE RMSE R²',
 'D07-1':'forward chaining logic backward chaining expert system Horn clauses',
 'D08-1':'BFS DFS iterative deepening search frontier uniform cost A* greedy IDA*',
 'D09-2':'forward chaining time-series validation regression residual grid randomized search',
 'D21-2':'Markov chain transition stationary distribution',
 'D22-1':'minimax horizon alpha-beta beam search',
 'D23-2':'delivery regression practical rehearsal',
 'D24-2':'ethics AI in society bias generators privacy fairness oversight'
}
export function Stage({anchor,controls}:{anchor:string;controls:DemoControls}){
 const [version,reset]=useState(0)
 const day=anchor.slice(0,3)
 function content(){
  switch(anchor){
   case 'D04-1':return <Counts/>
   case 'D04-2':return <Bayes/>
   case 'D05-3':return <><h3>Prove you can recover a checkpoint</h3>
   <p>Take two fixed validation images and store the logits in evaluation mode. Save the chosen weights, class order, preprocessing and architecture. Load your own file into a new model on CPU, switch back to evaluation and compare the logits with torch.testing.assert_close. Verify the decoded labels too. For resumed training also restore optimizer state, scheduler and epoch.</p>
   <Check ask="Epoch 3 scores 86%, epoch 4 scores 82%. Reloaded logits match epoch 3 but class labels are reversed. Is D05.5 ready?">No. Restore the original index-to-class mapping and repeat the two-image test. A matching score alone can miss a corrupt export.</Check></>
   case 'D06-1':return <><Trees controls={controls}/><Metrics/></>
   case 'D07-1':return <Rules controls={controls}/>
   case 'D08-1':return <Frontier/>
   case 'D09-2':return <Audit/>
   case 'D21-2':return <Chain/>
   case 'D22-1':return <Game controls={controls}/>
   case 'D23-2':return <Delivery controls={controls}/>
  }
 }
 const lesson=content()
 const ethics=['D06-2','D12-2','D19-2','D23-2','D24-2'].includes(anchor)
 if(!lesson&&!ethics)return null
 return <div className="stage-one" id={anchor+'-stage'} tabIndex={-1}>
 <div key={version}>{lesson}{ethics&&<Ethics day={day}/>}</div>
 <button onClick={e=>{if(confirm('Reset the examples and clear ungraded written checks? Python drafts stay open.')){clearChecks(e.currentTarget.closest('.stage-one'));reset(version+1)}}}>Reset interactive examples</button>
 </div>
}
