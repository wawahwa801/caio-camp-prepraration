import {useState,type RefObject} from 'react'

const cases=[
  {name:'Chess',model:'Play a clock-free game. You see every piece and the move history. Your opponent chooses a move on their turn. Between turns nothing changes.',
    peas:['Win, with a draw preferable to a loss','Board, pieces, rules and opponent','Submit a legal move','Read the board and move history'],
    answers:[0,1,0,0,0],why:'Given a legal move the board update is exact. The opponent can surprise you without a random transition. A clock would add a time cost.'},
  {name:'Warehouse',model:'One robot travels along a continuous aisle. Shelves block its view. A motor command can slip by a random distance. Unattended cartons stay still.',
    peas:['Deliver intact parcels quickly with low energy use','Aisle, shelves and parcels','Drive, brake and lift','Short-range camera and wheel encoder'],
    answers:[1,0,1,0,1],why:'Even a perfect view of the aisle would leave wheel slip random. A blocked view is a separate source of uncertainty.'},
  {name:'Recommendations',model:'At each click a service ranks a finite set of documents. Reader interests are hidden. Model the reader as a random response rule, fixed between clicks.',
    peas:['Useful reading and long-term satisfaction','Document collection and reader response model','Choose a ranked list','Clicks, skips and ratings'],
    answers:[1,0,1,0,0],why:'Here the reader is part of a fixed response model. A strategic author choosing how to influence the ranking would be another agent.'},
  {name:'Traffic',model:'A dispatcher observes a few junctions. Drivers choose routes. Cars move continuously while the dispatcher computes. New arrivals follow a random process.',
    peas:['Minimize total delay while respecting safety limits','Roads, vehicles, queues and drivers','Set signal phases and route advice','Loop detectors and partial camera feeds'],
    answers:[1,1,1,1,1],why:'A second camera may help with observation. It cannot freeze traffic, remove random arrivals or make the other drivers stop choosing.'}
]
const axes=[
  ['Observation','Full','Partial'],['Decision makers','Single','Several'],
  ['Transition given all actions','Deterministic','Stochastic'],['While deciding','Static','Changing'],
  ['State variables','Discrete','Includes continuous']
]
const changes=['Hide a sensor','Add another decision maker','Delay observations by one turn']
function Classifier({index}:{index:number}){
  const scenario=cases[index]
  const [modifiers,toggle]=useState<boolean[]>([false,false,false])
  const [answers,answer]=useState<number[]>(axes.map(()=>-1))
  const [checked,check]=useState(false)
  const [hidden,extra,delay]=modifiers
  const expected=[hidden||delay?1:scenario.answers[0],extra?1:scenario.answers[1],...scenario.answers.slice(2)]
  return <section className="classifier">
    <p>{scenario.model}</p>
    <p>Write down the goal, world, actions and observations first. This four-part description is called PEAS.</p>
    <details><summary>Compare your PEAS description</summary>
      <dl>{['Performance measure','Environment','Actuators','Sensors'].map((key,i)=><div key={key}><dt>{key}</dt><dd>{scenario.peas[i]}</dd></div>)}</dl>
    </details>
    <fieldset><legend>Change one assumption</legend>
      {changes.map((name,i)=><label key={name}><input type="checkbox" checked={modifiers[i]} onChange={()=>{
        toggle(modifiers.map((v,j)=>i===j?!v:v));check(false)
      }}/>{name}</label>)}
    </fieldset>
    {hidden&&<p>One important variable is now hidden and cannot be reconstructed from the other readings.</p>}
    {extra&&<p>Another agent now selects an action each turn. Updates still use the same physical rules given all actions.</p>}
    {delay&&<p>You receive the previous observation. An intervening action or event is missing from your history.</p>}
    <p>Classify the current world. After a change, edit only the answers affected by it.</p>
    {axes.map(([key,...options],i)=><fieldset key={key}><legend>{key}</legend>
      {options.map((option,j)=><button key={option} aria-pressed={answers[i]===j}
        onClick={()=>{answer(answers.map((v,k)=>k===i?j:v));check(false)}}>{option}</button>)}
      {checked&&<span>{answers[i]===expected[i]?'Agrees':'Revisit · '+options[expected[i]]}</span>}
    </fieldset>)}
    <button disabled={answers.includes(-1)} onClick={()=>check(true)}>Check reasoning</button>
    {checked&&<div role="status"><p>{scenario.why}</p>
      {(hidden||delay)&&<p>Incomplete information changes what you know. It leaves the transition rule alone. An already partial view stays partial.</p>}
      {extra&&<p>Count independent decision makers. A world with several already stays in that category.</p>}
    </div>}
  </section>
}

export function FoundationsIntro({dialog,battery}:{dialog:RefObject<HTMLDialogElement|null>;battery:string}){
  const [index,choose]=useState(0)
  return <dialog ref={dialog} aria-label="Foundations of AI and agents" className="foundations-intro">
    <button className="return-lesson" onClick={()=>dialog.current?.close()}>Return to lesson</button>
    <h2>D00 · Foundations of AI and agents</h2>
    <p>Optional · 45–60 min · ungraded. Explain the concepts in your own words, then apply them to a new setting. Use paper for your answers.</p>
    <h3>10 min · A delivery with a missing detail</h3>
    <p>A courier sees a wet path and a dry detour. A controller has a rain sensor and a rule to avoid wet paths. A learned predictor has past trip times and a camera. All three must get a parcel to the library. Before choosing a route, ask what each can observe, which actions are possible and what a successful delivery means.</p>
    <p>An agent receives observations and chooses actions that affect its environment. A prediction alone does not choose the route. The decision rule turns that prediction into an action. Intelligent behaviour can mean adapting those actions to reach a goal under changing conditions.</p>
    <p>The detour takes 12 minutes. The shortcut takes 6 minutes, but with probability ¼ a closed gate adds 20 minutes. A rational agent selects the action with the best expected performance given its information. Which route minimizes average time? What if every delivery after minute 15 counts as a failure?</p>
    <details><summary>Compare the two objectives</summary><p>The shortcut averages 6 + ¼ × 20 = 11 minutes, one minute faster. It misses the deadline one time in four. The detour meets it every time. A bad outcome on a single trip does not prove the decision was irrational.</p></details>
    <h3>10 min · What can a machine demonstrate?</h3>
    <p>Early symbolic AI used explicit rules and search. A planner can exclude a locked gate but needs a rule or observation that describes it. Statistical learning estimates patterns from examples, such as closure rates after rain. When a new gate replaces the old one, those rates may stop applying. Deep learning builds multiple layers of representations, for example combining edges into shapes that help identify a barrier. An unfamiliar camera angle can still cause mistakes. A single delivery system can combine all three approaches.</p>
    <p>A multimodal agent can combine an image with text instructions and produce both a spoken warning and a route map. In a simulation you can replay the same 100 gate closures for two agents. That makes comparison easier. If the simulator leaves out camera glare, the results tell you little about performance in glare.</p>
    <p>In a text-based Turing test, a judge asks questions and tries to distinguish a machine from a human. Convincing dialogue provides evidence about conversational behaviour. It cannot establish that the same system can carry a parcel safely. Does explaining a route show understanding? One view accepts flexible explanations and successful answers to new questions as evidence. Another asks for a stronger connection between words and real outcomes. Propose a test that might separate those views.</p>
    <h3>15–25 min · Model four worlds</h3>
    <p>Describe success, the surrounding world, the actions available through actuators and information returned by sensors. Full observation means you can infer all decision-relevant state. A deterministic transition means that fixing the actual state and all actions fixes the next state. A stochastic transition still has more than one possible outcome.</p>
    <p>Count the agents making decisions. Ask whether the world changes while you think. Finally decide whether the state is a set of separate choices or includes smoothly varying quantities such as distance. Try all four cases and change at least one assumption in each.</p>
    <div>{cases.map((c,i)=><button key={c.name} aria-pressed={index===i} onClick={()=>choose(i)}>{c.name}</button>)}</div>
    <Classifier key={index} index={index}/>
    <h3>5–10 min · Choose an architecture</h3>
    <p>A reflex agent brakes when a sensor trips. A goal-based agent considers paths that reach the door. A utility-based agent compares speed, damage risk and energy among those paths. A learning agent improves its closure estimates after each trip. These capabilities can coexist. Which would you combine if the battery gauge were unreliable?</p>
    <p>An embodied robot has physical limits such as braking distance. Greater autonomy lets it act without asking at every junction. In a mixed-initiative system the robot may propose a detour while a dispatcher can interrupt it. Specify a condition for human intervention and what the robot should do while waiting.</p>
    <h3>5 min · Transfer check</h3>
    <p>A museum cart advances exactly one rail slot on each command. Its position reader sometimes reports the adjacent slot. Is the motion random? Can the cart always locate itself? Choose a control strategy and name evidence that would change your choice.</p>
    <details><summary>Compare your reasoning</summary><p>Motion is deterministic given the true state and command. A noisy reading leaves uncertainty about position unless other information resolves it. Track a set of possible slots across commands and request confirmation near the end of the rail. A verified starting slot and perfect command log would let you compute the position exactly. Measured wheel slip would instead require a different motion model.</p></details>
    <a href={battery} onClick={()=>dialog.current?.close()}>Open D15.P7 · Hidden battery practice →</a>
  </dialog>
}
