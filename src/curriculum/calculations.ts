// Keep structured calculations in the existing, readable Learn draft and attempt snapshot.
export const schemas:Record<string,{labels:string[],expected:number[],last:string}>={
  'D03.1':{labels:Array.from({length:9},(_,i)=>'K'+(Math.floor(i/3)+1)+(1+i%3)),
    expected:[4,1,4,1,4,4,4,4,9],last:'PSD proof'},
  'D03.2':{labels:['Weight 1','Weight 2','Score'],expected:[1,0,1.2],last:'Contributions and interpretation'},
  'D04.1':{labels:['Spam joint mass','Other joint mass','Posterior'],expected:[.168,.014,12/13],last:'Reasoning'}
}

export function calculationSchema(id:string) {
  const schema=schemas[id]
  return schema&&Object.fromEntries([...schema.labels,schema.last].map(k=>[k,'text' as const]))
}
