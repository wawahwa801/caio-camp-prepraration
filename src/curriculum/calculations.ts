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

// Independent numeric checkpoints. A correct value does not establish a proof.
const checks:Record<string,Record<string,number>>={
  '01.1':{'Weight gradient':-4,'Bias gradient':-10/3},
  '02.1':{'Gradient 1':-10/3,'Gradient 2':-22/3,'Updated intercept':1/6,'Updated slope':11/30},
  '02.2':{'Initial probability':.5,'Updated logit':.6,'New probability':1/(1+Math.exp(-.6))},
  '02.P1':{'Upper endpoint':1/3},
  '02.P2':{'Smallest penalty giving zero':2},
  '03.P2':{'Signed distance 1':.2,'Signed distance 2':-.4},
  '04.2':{'Denominator':14,'First probability':6/14,'Second probability':4/14,'Third probability':3/14,'Fourth probability':1/14},
  '04.3':{'P(C=1)':.65,'P(A=1, C=1)':.425,'P(A=1 | C=1)':17/26,'P(both | C=1)':9/26},
  '04.P1':{'Likelihood ratio':4,'New posterior':.5},
  '04.P2':{'Log odds':Math.log(1.5)+400*Math.log(10/9)},
  '05.1':{'Hidden rows':32,'Hidden columns':16,'Logit rows':32,'Logit columns':3,'Parameters':387},
  '08.1':{'Cost to C via A':3,'Optimal cost':5},
  '08.2':{'Left MIN':4,'Root value':4},
  '09.1':{'True positives':70,'False positives':30,'Precision':.7,'Recall':1,'Positive F1':14/17},
  '09.P1':{'Decision threshold':.2},
  '09.P2':{'Precision at 50%':8/9,'Precision at 1%':8/107},
  '10.1':{'Hidden activation':2,'Output':6,'Output weight gradient':10,'Hidden gradient':15},
  '10.2':{'Probability 1':.25,'Probability 2':.5,'Probability 3':.25,'Loss':Math.LN2},
  '10.P1':{'Prediction':14,'Residual':4},
  '11.P1':{'Combined gradient':-.5},
  '13.1':{'Coefficient 1':1,'Coefficient 2':1},
  '13.2':{'Optimal value':4,'Value of b under optimal continuation':2},
  '13.3':{'Center 1 x':0,'Center 1 y':1,'Center 2 x':6,'Center 2 y':1},
  '14.1':{'First updated mean 1':0,'First updated mean 2':6,'Final mean 1':.5,'Final mean 2':8.5},
  '14.2':{'Responsibility A':.25,'Responsibility B':.75,'Updated mean A':2.5},
  '14.4':{'Largest eigenvalue':4,'Other eigenvalue':2,'Variance fraction':2/3},
  '14.P2':{'Eigenvalue 1':9,'Eigenvalue 2':1,'Variance fraction':.9},
  '15.1':{'V1(A)':3,'V1(B)':10,'V2(A)':8},
  '15.2':{'Nonterminal target':4.4,'Updated Q':2.6,'Terminal target':-1},
  '15.P1':{'V(A)':3,'V(B)':3.5,'Move value':2.75},
  '15.P2':{'Updated SARSA':1,'Updated Q-learning':2.6},
  '15.P3':{'Value error bound':.06},
  '16.1':{'Hidden 1':5,'Hidden 2':1,'Prediction':4,'Loss':8},
  '16.2':{'Output derivative':4,'Gradient v1':20,'Gradient v2':4},
  '16.P2':{'Stable loss':2+Math.log1p(Math.exp(-2))},
  '17.1':{'Spatial width':15,'Parameters':1216},
  '17.2':{'First max':6,'Last max':16,'First mean':3.5,'Last mean':13.5},
  '17.P1':{'Field after pooling':4,'Jump after pooling':2},
  '17.P2':{'Full parameters':1152,'Separable parameters':200,'Saving':952},
  '18.1':{'IDF cat':1+Math.log(1.5),'IDF dog':1},
  '18.2':{'Scaled score 1':Math.SQRT1_2,'Weight 1':1/(1+Math.exp(-Math.SQRT1_2))},
  '18.P1':{'Dot 1':10,'Dot 2':4,'Cosine 1':Math.SQRT1_2,'Cosine 2':1},
  '20.1':{'Epsilon':Math.sqrt(Math.log(4000)/1000)},
  '20.5':{'Brier score':.25},
  '20.P1':{'Minimum sufficient integer':1843},
  '20.P2':{'Mean':4,'Bias':0,'Variance':4},
  '21.1':{'P(B=1)':.44,'P(C=1)':.452,'P(C=1 | A=1)':.74},
  '21.3':{'First forward mass 1':.12,'First forward mass 2':.32},
  '21.P1':{'AA mass':.108,'Evidence':.202},
  '21.P2':{'Full joint entries':64},
  '22.1':{'Optimal moves':4},
  '22.2':{'Initial risky value':2.8,'Risky value at 20%':.4},
  '24.1':{'Score rows':2,'Score columns':3,'Output columns':6},
  '24.2':{'R12':4,'R21':1,'R33':1},
  '24.3':{'Selection rate A':.4,'Selection rate B':.6,'A minus B':-.2},
  '24.P2':{'Rate A':.24,'Rate B':.52,'Difference':-.28},
  '26.1':{'Coefficient 1':.5,'Coefficient 2':.8},
  '26.2':{'One positive posterior':19/117,'Two positive evidence':.02*.95**2+.98*.1**2},
  '26.3':{'Initial f':5,'Optimal cost':7},
  '26.4':{'Epsilon at 1000':Math.sqrt(Math.log(800)/2000),'Epsilon at 100':Math.sqrt(Math.log(800)/200)},
  '26.5':{'Activation 1':2,'Activation 2':1,'Output':5,'Loss':8}
}
for(const [id,fields] of Object.entries(checks)){
  schemas['D'+id]={labels:Object.keys(fields),expected:Object.values(fields),last:'Your answer'}
}
