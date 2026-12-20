import {useState} from 'react'
import {TraceTable} from '../TeachingBlocks'
import {Slider,Check,Toggle} from '../stage/Tools'
export function Grammar(){
 const [n,set]=useState(3),[reject,change]=useState(false)
 const words=['birds','can',reject?'ponds':'fish']
 const vp=[.75*(reject?0:.6),.25*.4*(reject ? .2 : .3)].filter(Boolean)
 const items=(symbol:string,factor:number)=>vp.map(a=>symbol+' '+Number((factor*a).toFixed(3))).join(' or ')
 const spans=['N .5','M 1 | V .4',reject?'N .2':'V .6 | N .3','—',items('VP',1),items('S',.5)]
 return <><p>Tokenize “birds can fish” into three words. Birds is the plural of bird. Can might express ability or mean putting food into cans. Fish can name an action or its object. Which role belongs to the birds?</p>
 <pre>{`S                     S
├ N birds             ├ N birds
└ VP                  └ VP
  ├ M can               ├ V can
  └ V fish              └ N fish`}</pre>
 <p>The agent birds can perform fishing, or the agent preserves fish, the patient. A logical representation of the latter is Preserve(birds, fish, t). A temporal statement t before noon differs from an agent’s belief that it happened. A desire to preserve fish and an intention to begin at noon do not establish the event.</p>
 <p>A context-free grammar licenses a tree by replacing one nonterminal per production. A probabilistic grammar ranks trees. For CYK use binary rules or a single terminal on the right. Each left side has total probability one.</p>
 <pre>{`S → N VP   1
VP → M V   .75   | V N  .25
N → birds  .5    | fish .3 | ponds .2
M → can    1
V → can    .4    | fish .6`}</pre>
 <p>Start with one-word spans. For each longer span try each split, joining child categories with a legal rule. Multiply rule probability by both child weights. Store the split and children for reconstruction. Max stores the best tree. Summation gives the probability of all derivations.</p>
 <Toggle name="Replace last token with ponds" value={reject} set={change}/>
 <Slider name="Filled chart cells" value={n} max={6} set={set}/>
 <TraceTable caption={words.join(' ')} columns={['Span (inclusive)','Split after','Item and probability']} rows={['1','2','3','1–2','2–3','1–3'].map((s,i)=>[s,i<3?'lexical':[1,2,1][i-3],i<n?spans[i]:'…'])}/>
 {n===6&&<p>{reject?'Only V N survives. The sentence is odd but grammatical.':'Follow S at split 1 and VP at split 2. M V wins with 0.45 versus 0.03. Multiplying by 0.5 gives best 0.225 and total 0.24.'}</p>}
 <Check ask="Replace birds with fish. Compute the full chart cell with can fish. Does birds ponds fish parse?">N → fish gives 0.3, so S has best 0.135 and total 0.144. Ponds cannot start either VP rule. There is no full S for birds ponds fish.</Check>
 <h3>Tag a sequence without a parse</h3>
 <p>Start a hidden Markov tagger in noun or verb with probabilities (0.8, 0.2). Transition rows are (0.3, 0.7) and (0.8, 0.2). Emissions of birds are (0.5, 0.1) and of fish (0.3, 0.6). Remaining mass covers other words. For “birds fish”, forward mass after birds is (0.4, 0.02). Predict the next tag then multiply by its emission to obtain ((0.12 + 0.016) × 0.3, (0.28 + 0.004) × 0.6) = (0.0408, 0.1704). Viterbi takes maxima instead. The winning 0.168 comes through noun then verb.</p>
 <p>For unseen bigram birds swim, four observed followers and vocabulary size ten give add-one probability 1/14. Backoff uses a shorter context such as the unigram frequency, reserving and normalizing mass for unseen continuations. For “swimming”, stem swim and suffix -ing suggest a verb even if the exact form is unseen.</p>
 <Check ask="Tag fish birds with the same model. Which shorter context would you trust if the previous two words never occurred together?">First masses are 0.24 and 0.12. The best ending noun path comes via verb at 0.12 × 0.8 × 0.5 = 0.048, beating the best ending verb at 0.0168. Back off to the last word if its counts are reliable, otherwise use unigrams.</Check></>
}
export function Retrieval(){
 return <><p>Search “river” in three tiny documents A “river bank”, B “river river”, C “bank loan”. Raw counts times ln(3/document frequency) give river and bank equal positive weights. With axes river, bank, loan, A points along (1,1,0), B along (2,0,0) and C has zero river weight. Cosine with the query ranks B at 1, A at 1/√2 and C at 0.</p>
 <p>If only A describes the river’s edge, the top two contain one relevant result. Precision is 1/2, recall is 1/1. Retrieval ranks individual matches. A topic classifier could call A and B geography and C finance perfectly without putting A first. Extracting bank as a place in A or a lender in C requires context. For “Maple Bank issued a loan”, extract entity Maple Bank and relation issued(bank, loan). Translate bank as rive in A and banque in C in French.</p>
 <Check ask="Query bank. Declare A and C relevant. Rank all three and give precision and recall at one.">A scores 0.707. C scores ln(1.5)/√(ln²(1.5)+ln²3) ≈ 0.346. B scores zero. At one, precision is 1 and recall is 1/2.</Check></>
}
export function Recurrence(){
 const [reverse,toggle]=useState(false)
 const xs=reverse?[3,2,1]:[1,2,3]
 let h=0
 return <><p>Feed readings one at a time. A recurrent cell computes hₜ = ReLU(Wxₜ + Uhₜ₋₁ + b), then yₜ = Vhₜ. Reuse W = V = 1, U = ½ and b = 0 at every step. Starting from zero, predict whether reversing the readings changes the final output.</p>
 <Toggle name="Reverse readings" value={reverse} set={toggle}/>
 <TraceTable caption="Three uses of the same cell" columns={['Time','Input','Previous','Hidden','Output']} rows={xs.map((x,i)=>{const old=h;h=x+h/2;return [i+1,x,old,h,h]})}/>
 <p>Backpropagation multiplies by U and the activation derivative at every step. Here a gradient crossing three active steps shrinks to 1/8. Large repeated factors can explode. LSTM keeps a cell with forget-scaled old memory plus input-gated new content and an output gate. GRU interpolates old state and candidate with an update gate and resets old information when forming the candidate.</p>
 <Check ask="Change U to 2. With active units how much does a unit gradient grow across three steps?">It becomes 8. Clipping controls large updates but cannot recover information already forgotten.</Check></>
}
export function Attention(){
 const [token,set]=useState(3),[head,pick]=useState(1),[mask,hide]=useState(true),[empty,block]=useState(false)
 const scores=[0,1,2,token].map(x=>x*head/2)
 const w=scores.map((v,i)=>empty||mask&&i>1?0:Math.exp(v)),z=w.reduce((a,b)=>a+b)
 const p=w.map(v=>z?v/z:0)
 return <><p>Two sequences each contain four token IDs. Look up eight numbers per ID and add position vectors. Every sublayer below uses pre-normalization. LayerNorm centers and scales each token across its eight features, then applies learned scale and offset.</p>
 <pre>{`IDs [2,4] → embedding + position → X [2,4,8]
X ─┬─ norm → Q,K,V → two heads → concat → Wₒ ─┐
   └──────────────────── add ──────────────────┘ → Y
Y ─┬─ norm → linear 8→32 → GELU → linear 32→8 ┐
   └──────────────────── add ──────────────────┘ → Z
Z → final norm → vocabulary projection → logits → softmax`}</pre>
 <p>Each head has width 8/2 = 4. Reshape projections to (2,2,4,4) ordered batch, head, token, feature. Scores QKᵀ/√4 have shape (2,2,4,4), now ending in query and key. Each query needs its own distribution across keys. Multiply weights by V, transpose and concatenate to (2,4,8), then apply Wₒ. With vocabulary size 100 the logits are (2,4,100). Normalize over the 100 entries and select or sample the next token. Repeat for generation.</p>
 <p>Trace query two. Its first coordinate is the head number, all others zero. Keys have first coordinates 0, 1, 2 and the editable future value. Use these same four coordinates as the first value feature.</p>
 <Slider name="Last token feature" max={6} value={token} set={set}/><Slider name="Head number" min={1} max={2} value={head} set={pick}/>
 <Toggle name="Causal mask" value={mask} set={hide}/><Toggle name="Mask every key" value={empty} set={block}/>
 <TraceTable caption="Second query" columns={['Key','Raw','Masked','Weight']} rows={scores.map((v,i)=>[i+1,v,w[i]?v:'−∞',p[i].toFixed(4)])}/>
 <p>First output feature {p.reduce((s,v,i)=>s+v*[0,1,2,token][i],0).toFixed(4)}. {empty?'No valid key. Return zeros explicitly to avoid undefined softmax.':'Vary token four and check whether query two changes.'}</p>
 <p>D18.4 checks batch shapes. In D24.4 differentiate Y = X + F(norm(X)). The upstream gradient has a direct identity path plus a term through F and normalization. A deliberate defect is masking the lower triangle. Repair it with a strictly upper triangular exclusion and assert scores.shape == (B,H,T,T). Change the last input and assert all earlier outputs are unchanged in evaluation mode. For D24.P7 the 64 score entries alone cost 256 bytes at float32.</p>
 <p>An encoder can inspect both directions. A causal decoder cannot inspect future tokens. Without positions, unmasked self-attention simply permutes its outputs when inputs are permuted. For paired pictures and captions, train separate encoders so matched unit vectors have high dot product. A picture at (1,0) favors caption (0.8,0.6) over (0,1).</p>
 <Check ask="For B=3, T=5, width 12 and three heads, give score and output shapes. Diagnose a future-token leak.">Scores (3,3,5,5), recombined output (3,5,12). Check triangle orientation, masking before softmax and key-axis normalization. A zeroed future logit still receives positive probability.</Check></>
}
