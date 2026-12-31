import assert from 'node:assert/strict'
import {mkdtempSync,rmSync} from 'node:fs'
import {build} from 'vite'
import {runtime} from './runtime.mjs'

const {output}=await build({logLevel:'silent',build:{ssr:'src/course.ts',write:false}})
const {lessons}=await import('data:text/javascript;base64,'+Buffer.from(output[0].code).toString('base64'))
const labs=lessons.filter(l=>l.starter&&!/^D0[56]/.test(l.problem.id))
const dir=mkdtempSync('/private/tmp/caio-extended-')
const {run,stop}=runtime(dir)
const cnn=`
model = nn.Sequential(nn.Conv2d(1,16,3,padding=1),nn.ReLU(),nn.MaxPool2d(2),
    nn.Conv2d(16,32,3,padding=1),nn.ReLU(),nn.MaxPool2d(2),nn.Flatten(),nn.Linear(32*7*7,10))
model.eval()
torch.save(model.state_dict(), 'model.pt')
`
// Small check fixtures exercise the interface. They do not assess the method rubric.
const featureSolution=id=>labs.find(l=>l.problem.id===id).solution.match(/~~~python\n([\s\S]+?)\n~~~/)[1]
const fixtures={
  'D13.7':featureSolution('D13.7'),
  'D13.9':featureSolution('D13.9'),
  'D03.3':`for c,gamma in grid:
    m = make_pipeline(StandardScaler(), SVC(C=c,gamma=gamma)).fit(train,yt)
    scores[c,gamma] = m.score(valid,yv)`,
  'D11.2':`model = torch.nn.Linear(10,2)
opt = torch.optim.SGD(model.parameters(),lr=.1)
for epoch in range(3):
    opt.zero_grad()
    torch.nn.functional.cross_entropy(model(X_train),y_train).backward()
    opt.step()
    accuracies.append((model(X_valid).argmax(1)==y_valid).float().mean().item())`,
  'D12.1':'baseline_pred = [y_train.mode().iloc[0]]*len(y_valid)',
  'D12.2':`from sklearn.compose import ColumnTransformer
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import OneHotEncoder
from sklearn.linear_model import LogisticRegression
pipeline = make_pipeline(ColumnTransformer([("cat",OneHotEncoder(handle_unknown="ignore"),["sector"])],
    remainder="passthrough"),LogisticRegression()).fit(X_train,y_train)`,
  'D12.3':'comparison = {k:[(.6,.7),(.5,.6)] for k in ["lr","rf","hgb"]}',
  'D12.4':'experiments = [("threshold",.7,1,.7),("weights",.8,2,.9)]',
  'D12.5':'sample.to_csv("submission.csv",index=False)',
  'D14.3':`from sklearn.cluster import KMeans, DBSCAN
from sklearn.mixture import GaussianMixture
from sklearn.preprocessing import StandardScaler
Z=StandardScaler().fit_transform(X)
clusters={name:model.fit_predict(Z) for name,model in dict(kmeans=KMeans(2),gmm=GaussianMixture(2),dbscan=DBSCAN()).items()}`,
  'D15.3':'values={(r,c):[0,1,.86,.734,.6206][4-r-c] for r in range(3) for c in range(3)}',
  'D15.4':'path=[start,(0,1),(0,2),(1,2),goal]\nreturns=[.88]*episodes',
  'D16.3':'W1,b1,W2,b2=np.ones((2,8)),np.zeros(8),np.ones((8,3)),np.zeros(3)\nlosses=[1,.2]',
  'D16.4':'gradients={k:(.25,.250001) for k in ("W1[0,0]","W2[0,1]","b1[0]")}',
  'D16.5':'curves={k:([1,.5],[1,.6]) for k in widths}',
  'D17.3':cnn,
  'D17.4':'ablation=dict(baseline=.7,augmented=.8)',
  'D17.5':cnn,
  'D18.3':`from sklearn.linear_model import LogisticRegression
from sklearn.naive_bayes import MultinomialNB
predictions = {name:make_pipeline(TfidfVectorizer(ngram_range=(1,2),min_df=2), clf)
    .fit(X_train,y_train).predict(X_valid) for name,clf in dict(logistic=LogisticRegression(),nb=MultinomialNB()).items()}`,
  'D18.4':`allowed=torch.ones(5,5,dtype=torch.bool).tril()
weights=((X@X.transpose(1,2))/8**.5).masked_fill(~allowed,-torch.inf).softmax(-1)
output=weights@X`,
  'D19.1':'baseline_pred = [y_train.iloc[0]]*len(y_valid)',
  'D19.2':`from sklearn.metrics import confusion_matrix
valid_pred = list(y_valid)
confusion=confusion_matrix(y_valid,valid_pred)`,
  'D19.3':`import joblib
from sklearn.dummy import DummyClassifier
scores=[.2,.3]
joblib.dump(DummyClassifier().fit(X_train,y_train),'model.joblib')`,
  'D19.4':`stressed=list(X_valid)
stressed[0]=''
stress_pred=list(y_valid)
sample.to_csv("submission.csv",index=False)`,
  'D20.3':'scores={c:(.95,.7) for c in strengths}',
  'D21.4':'posterior = enumerated = 28/47',
  'D22.3':'searches={s:[(58,900),(58,70),(60,61)] for s in seeds}',
  'D22.4':'solution=[[int(c) for c in row] for row in ["1234","3142","2413","4321"]]\ncalls=(11,14)',
  'D23.2':'sample.to_csv("submission.csv", index=False)',
  'D23.3':'experiments=[("features",.7,.1,1),("regularization",.8,.12,2)]',
  'D23.4':`from sklearn.metrics import confusion_matrix
worst_ids=list(valid.ID[:5])
valid_pred=list(y_valid)
confusion=confusion_matrix(y_valid,valid_pred)`,
  'D24.4':`q_proj,k_proj,v_proj=[nn.Linear(8,8) for _ in range(3)]
weights=((q_proj(X)@k_proj(X).transpose(1,2))/8**.5).masked_fill(
    torch.ones(6,6,dtype=torch.bool).triu(1),-torch.inf).softmax(-1)
output=weights@v_proj(X)
output.square().sum().backward()`,
  'D25.3':'checks={"coverage":True}'
}
// Change one output after a valid run to exercise the actual validator.
const corrupt={
  'D13.7':'clean["missing"]=clean.km.isna().astype(int)',
  'D13.9':'predictions["product"]=[12,16,14,26]*3',
  'D03.3':'scores[.1,"scale"]=-1',
  'D11.2':'accuracies.pop()',
  'D12.1':'baseline_pred.pop()',
  'D12.2':'pipeline=None',
  'D12.3':'comparison.clear()',
  'D12.4':'experiments.pop()',
  'D14.3':'clusters["gmm"]=[]',
  'D15.3':'values[0,0]=0',
  'D15.4':'path=[start,goal]',
  'D16.3':'losses=[1,2]',
  'D16.5':'curves[16]=([1,2],[1])',
  'D17.3':'model[0].padding=(0,0)',
  'D17.4':'ablation["baseline"]=2',
  'D17.5':'model.train()',
  'D18.3':'predictions["nb"]=[]',
  'D18.4':'weights.fill_(.2)',
  'D19.1':'baseline_pred=[]',
  'D19.2':'confusion[0,0]+=1',
  'D19.3':'scores.pop()',
  'D19.4':'stressed=list(X_valid)',
  'D20.3':'scores[1]=(-1,0)',
  'D21.4':'posterior=.5',
  'D22.3':'searches[0]=[(58,900),(59,70),(60,61)]',
  'D22.4':'solution[0][0]=2',
  'D23.3':'experiments.pop()',
  'D23.4':'worst_ids=[worst_ids[0]]*5',
  'D24.4':'q_proj.weight.grad=None',
  'D25.3':'checks["coverage"]=False'
}
const send=(project,source,action='test')=>run({project,source,mode:'quick',action})
try {
  assert.equal(labs.length,33)
  assert.deepEqual(Object.keys(fixtures).sort(),labs.map(l=>l.problem.id).sort())
  await assert.rejects(send('D03.1',''),/Invalid/)
  await send('D16.3','value=3','cell')
  assert.equal((await send('D16.4','print(value)','cell')).output,'3\n')
  // D19 reuses a project folder across fresh kernels. Old files must never
  // turn the same incomplete program into a successful test.
  const missingSave='scores=[.60,.66]'
  const missing=await send('D19.3',missingSave)
  assert.equal(missing.status,'failed')
  assert.equal(missing.diagnostic.actual,'No file')
  let failed=0
  for(const {problem:{id,projectId}} of labs){
    const starter=labs.filter(l=>l.problem.projectId===projectId).map(l=>l.starter).join('\n# %%\n')
    const result=await send(id,starter+'\n'+fixtures[id])
    if(result.status!=='ok'){
      console.error(id,result.output,result.message)
      failed++
      continue
    }
    console.log(id,result.check)
    if(id==='D19.3'){
      const stale=await send(id,missingSave)
      assert.equal(stale.status,'failed')
      assert.equal(stale.diagnostic.actual,'Earlier checkpoint')
      assert.equal(stale.check,undefined)
      const again=await send(id,starter+'\n'+fixtures[id])
      assert.equal(again.status,'ok',again.output)
    }
    if(id==='D25.3'){
      const text=await send(id,'checks={"shape":"False"}')
      assert.equal(text.status,'failed')
      assert.match(text.diagnostic.label,/shape/)
    }
    if(id==='D22.3'){
      const unreachable=await send(id,'searches={s:[(float("inf"),10)]*3 for s in range(5)}')
      assert.match(unreachable.check,/Map checks pending/)
    }
    if(corrupt[id]){
      const wrong=await send(id,starter+'\n'+fixtures[id]+'\n'+corrupt[id])
      if(id==='D22.4')assert.equal(wrong.diagnostic.label,'Row 1')
      if(id==='D21.4')assert.match(wrong.diagnostic.actual,/error 0\./)
      assert.equal(wrong.status,'failed',id+' should reject '+corrupt[id])
      assert.match(wrong.output,/AssertionError/,id+' failed before the validator')
    } else assert.ok(['D12.5','D16.4','D23.2'].includes(id),id)
    if(id==='D03.3') assert.equal(result.grid.flat().length,9)
    if(id==='D16.4'){
      const invalid=await send(id,fixtures[id].replace('.250001','1'))
      assert.equal(invalid.status,'failed')
      assert.equal(invalid.diagnostic.label,'W1[0,0] discrepancy')
      assert.match(invalid.diagnostic.expected,/tolerance/)
      assert.match(invalid.diagnostic.actual,/analytic .*estimate/)
    }
    if(['D12.5','D19.4','D23.2'].includes(id)){
      assert.equal(result.holdout,undefined)
      const final=await send(id,result.csv,'score')
      assert.ok(final.holdout>0&&final.holdout<1,JSON.stringify(final))
      const [header,...rows]=result.csv.trim().split('\n')
      for(const [invalid,reason] of [
        [[...rows].reverse(),/reordered IDs/],
        [rows.slice(1),/missing/],
        [[rows[1],...rows.slice(1)],/repeated/],
        [[rows[0].split(',')[0]+',illegal',...rows.slice(1)],/Expected labels/]
      ]){
        const broken=await send(id,[header,...invalid].join('\n'),'score')
        assert.equal(broken.status,'failed')
        assert.match(broken.output,reason)
      }
      const alternate=await send(id,result.csv.replace(/\r?\n/g,'\r\n'),'score')
      assert.equal(alternate.holdout,final.holdout)
    }
  }
  assert.equal(failed,0)
} finally {
  stop()
  rmSync(dir,{recursive:true,force:true})
}
