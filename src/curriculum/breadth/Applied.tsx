import {useState} from 'react'
import {Slider,Toggle,Check} from '../stage/Tools'
import {TraceTable} from '../TeachingBlocks'
const grid=[[0,0,0,0,0],[0,1,1,1,1],[0,1,1,1,1],[0,0,0,0,0],[0,0,0,0,0]]
const kernels:Record<string,number[]>={
 Identity:[0,0,0,0,1,0,0,0,0],Blur:Array(9).fill(1/9),
 Sharpen:[0,-1,0,-1,5,-1,0,-1,0],
 'Vertical edge':[-1,0,1,-2,0,2,-1,0,1],
 'Horizontal edge':[-1,-2,-1,0,0,0,1,2,1]
}
export function Vision(){
 const [k,set]=useState(kernels.Identity),[flip,f]=useState(false),[pad,p]=useState(false),[stride,s]=useState(1),[index,i]=useState(0)
 const width=Math.floor((2+2*Number(pad))/stride)+1,cell=Math.min(index,width**2-1)
 const row=Math.floor(cell/width)*stride-Number(pad),col=cell%width*stride-Number(pad)
 const weights=flip?[...k].reverse():k
 const patch=weights.map((_,j)=>grid[row+Math.floor(j/3)]?.[col+j%3]??0)
 const [example,choose]=useState('Shift')
 const pred=grid.map((line,y)=>line.map((v,x)=>example==='Shift'?line[x+1]??0:example==='Identical'?v:example==='Disjoint'?Number(y===4):0))
 const truth=example==='Both empty'?Array(25).fill(0):grid.flat()
 const union=truth.filter((v,j)=>v||pred.flat()[j]).length,common=truth.filter((v,j)=>v&&pred.flat()[j]).length
 return <><p>A sensor integrates light over each pixel. A 5 × 5 grayscale frame has 25 samples. We have scaled 0–255 to 0–1. RGB adds three channels. Check HWC versus CHW before feeding a CNN. Lower resolution can erase a thin object. Index from zero with image[row,column]. Predict what a center weight of one copies.</p>
 <div className="pixels">{grid.flat().map((v,j)=><span key={j} className={Math.floor(j/5)>=row&&Math.floor(j/5)<row+3&&j%5>=col&&j%5<col+3?'patch':''} style={{background:v?'#abebde':'#13191c',color:v?'#143431':'white'}}>{v}</span>)}</div>
 {Object.keys(kernels).map(name=><button key={name} onClick={()=>set(kernels[name])}>{name}</button>)}
 <div className="weights">{k.map((a,j)=><input key={j} aria-label={'Kernel '+Math.floor(j/3)+','+j%3} type="number" step="any" value={a} onChange={e=>set(k.map((b,l)=>l===j?Number(e.target.value):b))}/>)}</div>
 <Toggle name="Flip kernel for convolution" value={flip} set={f}/><Toggle name="Pad with one zero border" value={pad} set={p}/>
 <Slider name="Stride" min={1} max={2} value={stride} set={s}/><Slider name="Output cell in row order" max={width**2-1} value={cell} set={i}/>
 <p>Output {width} × {width} at [{Math.floor(cell/width)},{cell%width}]. Patch starts at [{row},{col}]. Cross-correlation uses weights as written. Convolution rotates them 180°. Stride advances the patch origin. Zero padding supplies black samples outside the frame.</p>
 <pre>{grid.map(line=>line.join(' ')).join('\n')}<br/>{patch.map((a,j)=>a+' × '+Number(weights[j].toFixed(4))).join(' + ')} = {Number(patch.reduce((v,a,j)=>v+a*weights[j],0).toFixed(4))}</pre>
 <h3>One scene, three targets</h3>
 <p>The label says rectangle present. The inclusive bounding box runs from (row 1, column 1) through (2,4). Flood-fill from (1,1) through four-connected white neighbors. The mask has area 8, perimeter 12 and width-to-height ratio 2. Shift it left one column. Six pixels overlap and ten belong to either mask.</p>
 {['Shift','Identical','Disjoint','Both empty'].map(name=><button key={name} aria-pressed={example===name} onClick={()=>choose(name)}>{name}</button>)}
 <pre>Predicted mask{'\n'}{pred.map(line=>line.join(' ')).join('\n')}</pre>
 <p>IoU = {common}/{union} → {union?common/union:1}. We count two empty masks as agreement by convention. Report empty frames separately so easy negatives cannot hide missed detections.</p>
 <p>Treat the shifted mask as frame two. The left edge moves by (0,−1). Optical flow estimates motion from brightness patterns. A uniform interior gives many matches. Occlusion removes matches and flicker violates brightness constancy. A handcrafted pipeline might threshold then measure aspect ratio. A CNN learns filters and a classifier jointly. Inspect the vertical response above, then apply ReLU by clipping negatives. A bright response might follow a watermark. Remove the mark while holding shape fixed before claiming a causal role.</p>
 <p>Generative models synthesize samples. Speech recognition uses waveforms or spectra, touch sensors measure contact and proprioception estimates joint state. A modular system can combine these with vision or thermal input. Combining signals requires synchronized measurements.</p>
 <Check ask="With no padding and stride one, find the top-left blur output. Choose a segmentation metric. Is flipping every arrow image safe?">Four ones contribute 4/9. Measure mask IoU for segmentation or box IoU and precision/recall for detection. A horizontal flip changes left arrows into right arrows, so transform the label or omit it.</Check></>
}
export function Ensemble(){
 const [gate,set]=useState(false)
 return <><p>Three classifiers predict probabilities 0.51, 0.55 and 0.02. At threshold 0.5 two vote positive. With weights (0.2,0.2,0.6) the positive vote totals 0.4 and loses. The simple probability average is 0.36. It preserves confidence differences when estimates are calibrated.</p>
 <Toggle name="Gate detects familiar district" value={gate} set={set}/>
 <p>Gate weights {gate?'(0.45,0.45,0.10)':'(0.2,0.2,0.6)'}. Positive vote {gate?'0.90 → yes':'0.40 → no'}. A learned gate uses features of each input. Train it on out-of-fold base predictions paired with training labels. Keep the final test set sealed.</p>
 <Check ask="Why can a gate trained on in-sample predictions fail? How does a forest differ from boosting?">A memorizing expert looks unbeatable on its own examples. Bagging averages models trained on bootstrap samples. A forest also varies candidate features. Boosting fits successive corrections to remaining error.</Check></>
}
export function Explain(){
 const [batch,set]=useState(16)
 return <><p>A shallow rule states “distance above 5 km adds a delay.” A linear coefficient of 2 means two additional predicted minutes per km holding other inputs fixed. Neither establishes causality. Permute distance on validation data and measure the MAE increase. If travel time is nearly duplicated by a map feature, the substitute can hide reliance on distance. Test both together and check whether the shuffled examples are realistic.</p>
 <p>For a local surrogate such as LIME, perturb nearby realistic trips, weight them by proximity, fit a simple model to the black box outputs and check agreement nearby. Shapley values instead average marginal contributions across insertion orders. Baseline 10, distance alone 14, hill alone 12, both 19. Distance receives (4 + 7)/2 = 5.5. Hill receives (2 + 5)/2 = 3.5. The sum 10 + 5.5 + 3.5 reconstructs 19.</p>
 <h3>Inspect a hidden layer</h3>
 <p>Imagine collecting the final two hidden features of a small network on four images. The first feature detects a camera border and the second a shape. If the border dominates distance, even a clean-looking projection can group images by camera. Predict what happens if you drop that coordinate before comparing shapes.</p>
 <TraceTable caption="Illustrative activations from two devices" columns={['Image','Border','Shape']} rows={[['A circle',9,1],['A square',9,0],['B circle',0,1],['B square',0,0]]}/>
 <p>In this representation the nearest neighbor of A circle is A square at distance 1. B circle is 9 away. Using only the second feature brings matching shapes together. Validate on held-out devices before concluding that a feature can be removed safely.</p>
 <p>A frozen encoder keeps its features fixed while a new head learns. Fine-tuning updates the encoder too. A pretrained edge detector can transfer across cameras. A projection grouped by camera rather than object can mislead. Validate on new devices. A cold-start recommender showing popular items only observes clicks on exposed items. Popularity can reinforce itself. Compare a controlled exploration slot and log exposure as well as clicks.</p>
 <h3>Will the batch fit?</h3><p>A million float32 parameters cost four million bytes. Training with equal-sized gradients and two optimizer buffers needs about 16 MB before activations. One saved tensor per image of shape 64 × 224 × 224 costs 12.85 MB. Predict the cost before doubling the batch.</p>
 <Slider name="Image batch" min={1} max={64} value={batch} set={set}/>
 <p>Lower bound {(16+batch*64*224*224*4/1e6).toFixed(1)} MB. More layers and workspace need extra memory. Float16 halves the bytes of tensors actually converted. Keep tensors and weights on compatible devices and dtypes. A CPU can preprocess while an accelerator handles batched multiplies. Transfers add latency. Eight examples in 40 ms give 200 per second, yet a single request may wait 40 ms plus queueing. Use CPU and a small batch on an 8 GB Mac. Compare D05.P3 and D19.P6.</p>
 <Check ask="Does batch 32 fit a 300 MB allowance? A correct forecast credits district with causing delays. What fails?">The lower bound exceeds 427 MB. Try eight and measure peak memory. A correct prediction passes the accuracy test but fails the causal claim. District may proxy for route distance or recording practices.</Check></>
}
