import {useState} from 'react'
import {TraceTable} from '../TeachingBlocks'
import {Slider,Check} from './Tools'

function Rates(){
 const [size,setSize]=useState(20),[base,setBase]=useState(30),[threshold,set]=useState(60)
 const rows=[[100,60],[size,base]].map(([n,p],i)=>{
  const positives=Math.round(n*p/100)
  const tp=Math.round(positives*Math.min(1,(130-threshold-10*i)/100))
  const fp=Math.round((n-positives)*Math.max(0,80-threshold+10*i)/100)
  return [i?'B':'A',tp,fp,n-positives-fp,positives-tp,((tp+fp)*100/n).toFixed(1)+'%',positives?(tp*100/positives).toFixed(1)+'%':'undefined']
 })
 return <><Slider name="Group B size" value={size} min={5} max={100} set={setSize}/>
 <Slider name="Group B positive rate (%)" value={base} max={100} set={setBase}/>
 <Slider name="Shared threshold (%)" value={threshold} min={30} max={90} set={set}/>
 <TraceTable caption="Synthetic outreach decisions, rounded to whole people" columns={['Group','TP','FP','TN','FN','Selected','TPR']} rows={rows}/>
 <p>Selection counts everyone contacted, (TP + FP)/N. True positive rate counts the fraction of eligible people reached, TP/(TP + FN). With no eligible cases that fraction is undefined. This illustration uses simulated rates that decline as the threshold rises. It cannot establish why groups differ.</p></>
}
const prompts:Record<string,string>={
 D06:'Would a missing postcode exclude a district from your evaluation?',
 D12:'Should predicted income determine who receives a training invitation?',
 D19:'Which group might be absent from the validation split? How would you detect an error after launch?',
 D23:'Who bears the cost of a missed sensor event or an underestimated trip time?',
 D24:'Which threshold would you defend in D24.3?'
}
export function Ethics({day}:{day:string}){
 return <><details open={day==='D24'}><summary>AI in society · one shared 45–60 minute lesson</summary>
 <h3>10 min · What decision is actually being made?</h3>
 <p>D12 predicts a historical income category. Suppose a program wants to invite people who might benefit from free training. Neither income nor its predicted category measures benefit or willingness to attend. Start by asking whether a voluntary invitation to everyone would serve the purpose better.</p>
 <p>Change just the records. A survey misses people without stable housing and uses outdated self-reports. That is dataset bias. Keep the records but train for overall accuracy, assigning the same cost to a missed invitation and an unwanted message. That design can concentrate misses in a minority group, an algorithmic bias. Keep the model but evaluate only on people with complete records. This introduces evaluation bias. Removing a sensitive field alone leaves proxies such as district.</p>
 <h3>15 min · Compare consequences in D24.3</h3>
 <p>Now assume eligibility has been independently verified. A false positive sends an unwanted invitation. A false negative withholds an opportunity. At the initial setting A reaches 42 of 60 eligible people. B reaches 4 of 6. A single changed outcome shifts B’s rate by almost 17 percentage points. Predict what a higher threshold will do to both errors.</p>
 <Rates/>
 <h3>10 min · Give people a way to challenge errors</h3>
 <p>Check permission for this use before collecting data. Keep only needed fields and delete them when the decision window closes. Even without names, a rare occupation, age and small district can identify a person. Suppress tiny public breakdowns. Explain what was used, the uncertainty and how to appeal. If a missing document caused rejection, a reviewer needs the original evidence, corrected document and authority to override the result and restore the invitation.</p>
 <p>Two models score 0.81 and 0.812 on the same audit but use 2 and 40 kWh per training run. Ten reruns differ by 380 kWh. Include serving cost too. Compare the gain with sampling uncertainty, local energy emissions and actual reductions in harm. When evidence or consent is missing, pause deployment.</p>
 <h3>10 min · Generated content still needs verification</h3>
 <p>A language model such as ChatGPT predicts a distribution over possible next tokens, then repeats the process using the growing context. A text-to-image system such as DALL·E produces visual content from a prompt. One common image generation method learns to remove noise in successive steps guided by text. Neither process guarantees that an output describes a real event.</p>
 <p>Imagine generated text saying “The library offers 60 grants” when the only record says “60 attendees”. A fluent continuation learned from patterns can fabricate a claim. Check the grant register or remove the claim. Now imagine a generated poster showing only office workers for a program open to all occupations. An image model can reproduce skewed representation even without a false sentence. Compare with the intended audience and revise the brief.</p>
 <p>Both generators can reproduce memorized fragments or near copies. Check provenance, permissions and attribution. Label synthetic illustrations, verify factual details independently and avoid presenting an invented person as a participant. Uncertainty remains even when several outputs agree.</p>
 </details>
 <Check ask={'Practical postmortem · '+prompts[day]+' Name a group, quantify a risk, weigh a safeguard against its cost and specify what to monitor.'}>For example, B misses 2 of 6 eligible people at the initial setting. Offer opt-in review for missed cases. This costs staff time and may disadvantage people without internet, so add a phone route. Audit missed cases and time to correction by group on a larger sample. A justified decision to delay is equally defensible.</Check></>
}
