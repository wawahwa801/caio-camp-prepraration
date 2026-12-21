// Held-out targets live outside the Python workspace and client bundle.
const practice=[21.4,34.2,27.1,43.5,25.9,33.6,19.7,41.3]
const targets={warmup:[14.3,25.4,33.2,31.6,23.2,30.5,31.3,20.6],
  'trip-paper':[32.3,31.7,17.1,37.4,26.9,27.1,24.1,26.2]}
export function evaluateDelivery(text,project='delivery',edition=0){
  // Edition zero retains the original frozen-paper targets.
  const minutes=edition?Array.from({length:8},(_,index)=>{
    const i=index+1, offset=project==='warmup'?3:9
    const km=i===5?6:1+(offset+i*7+edition*(i+2))%12
    const noise=((edition*17+i*13+offset)%51-25)/10
    return Math.round((12+2.2*km+(i===4?2:i%2===0?4:0)+noise)*10)/10
  }):targets[project]??practice
  if(typeof text!=='string'||text.length>4000)throw Error('Use a small CSV.')
  const [header,...rows]=text.replace(/\r\n/g,'\n').replace(/\n$/,'').split('\n')
  if(header!=='ID,minutes'||rows.length!==minutes.length)throw Error('Expected ID,minutes and exactly 8 predictions.')
  const errors=rows.map((line,i)=>{
    const fields=line.split(',')
    if(fields.length!==2||fields[0]!=='T'+(i+1))throw Error('Keep each template ID once in order.')
    const value=Number(fields[1])
    if(!/^\d+(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(fields[1])||!Number.isFinite(value)||value<5||value>90)
      throw Error('Predict continuous minutes in [5, 90]. Check units, missing values and classification thresholds.')
    return Math.abs(value-minutes[i])
  })
  return errors.reduce((a,b)=>a+b,0)/errors.length
}

export function imageScore(text,edition=0){
  if(typeof text!=='string'||text.length>4000)throw Error('Use the image submission template.')
  const [header,...rows]=text.trimEnd().split(/\r?\n/)
  if(header!=='ID,label'||rows.length!==24)throw Error('Expected ID,label with 24 rows.')
  return rows.filter((row,i)=>{
    if(![0,1].some(v=>row==='I'+(i+1)+','+v))throw Error('Keep ordered image IDs and integer labels 0 or 1.')
    const vertical=edition?(i*[5,7,11,13][edition%4]+5*edition)%24<12:i*7%13<6
    return row.endsWith(String(Number(vertical)))
  }).length/24
}
