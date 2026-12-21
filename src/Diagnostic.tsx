const follow:Record<string,[string,string]>={
 'D01.1':['D02-1','least-squares gradients'],
 'D01.2':['D08-1','heuristic search'],
 'D01.3':['D04-1','probability for the offline alternative'],
 'D13.2':['D15-1','discounted decisions'],
 'D13.3':['D14-1','cluster assignments'],
 'D13.4':['D20-1','concentration bounds'],
 'D13.5':['D20-2','generalization and validation']
}
export function Diagnostic({id,go}:{id:string;go?:(target:string)=>void}){
 const link=follow[id]
 if(!link)return null
 return <p className="camp-note">Diagnostic challenge · This idea comes up later. Try it from memory and record where you get stuck. {go?
 <button onClick={()=>go(link[0])}>Review {link[0].slice(0,3)} · {link[1]}</button>:'Teaching link available after submission.'}</p>
}
