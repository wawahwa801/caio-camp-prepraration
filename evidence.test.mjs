import assert from 'node:assert/strict'
import {createServer} from 'vite'
const server=await createServer({optimizeDeps:{noDiscovery:true},server:{middlewareMode:true,hmr:false,watch:null},appType:'custom'})
try{
 const {edited,labIssue,writtenIssue,testSummary}=await server.ssrLoadModule('/src/mockEvidence.ts')
 const {calculationEvidence}=await server.ssrLoadModule('/src/curriculum/HandCalculation.tsx')
 const {schemas,supplemental}=await server.ssrLoadModule('/src/curriculum/calculations.ts')
 const forms={...schemas,...supplemental}
 assert.equal(Object.keys(forms).length,147)
 for(const [id,form] of Object.entries(forms)){
   const check=(values,reason='')=>calculationEvidence(id,form.labels.map((name,i)=>name+' = '+(values[i]??'')).join('\n')+'\n'+form.last+'\n'+reason,undefined,'question')
   const why='I checked the signs by substitution.'
   assert.equal(check([' ']).hasWork,false,id)
   assert.ok(check(['999']).issue,id)
   assert.ok(check(form.expected).issue,id)
   if(form.labels.length>1&&schemas[id])assert.ok(check(['999'],why).issue,id)
   assert.equal(check(form.expected,why).issue,'',id)
   assert.equal(check(form.expected,why).review,false,id)
   assert.equal(check(form.expected.map(()=>'bad'),why).review,true,id)
   if(supplemental[id])assert.equal(check([],why).issue,'',id)
 }
 const {comparisonDetail}=await server.ssrLoadModule('/src/TestReport.tsx')
 assert.equal(comparisonDetail('0','0.05'),'Absolute error 0.05')
 assert.match(comparisonDetail('-2','-1'),/Relative error 50%/)
 assert.match(comparisonDetail('(32, 3)','(32, 4)'),/axis 1/)
 assert.match(comparisonDetail('(32, 3)','(32,)'),/received 1/)
 assert.equal(comparisonDetail('ID,target','target,ID'),'')
 const project={files:{'features.py':'x=2'},mode:'quick',notebook:false}
 for(const source of ['print(1) # TODO','print(1)\n# %%\n# TODO','  # TODO']){
   assert.equal(edited(source,'print(1)',{...project,files:{'blank.py':'# header'}}),false)
 }
 assert.ok(edited('print("#")','print(1)',{...project,files:{}}))
 const test={task:'D12.1',source:'print(2)',action:'test',project,status:'ok',check:'ok'}
 const check=(runs,source=test.source,p=project)=>labIssue(runs,test.task,source,p,'print(1)')
 assert.equal(check([test]),'')
 assert.ok(check([test],'print(3)'))
 for(const diff of [{mode:'full'},{notebook:true},{files:{}},{files:{'features.py':'x=3'}}])assert.ok(check([test],test.source,{...project,...diff}))
 for(const diff of [{action:'run'},{task:'D12.2'},{check:''}])assert.ok(check([{...test,...diff}]))
 for(const status of ['failed','interrupted'])assert.ok(check([{...test,status},test]))
 assert.ok(check([{...test,source:'print(1)',project:{...project,files:{}}}],'print(1)',{...project,files:{}}))
 for(const s of ['','I wrote something.','no idea no idea','I do not know yet','Prove the formula. Prove the formula.','???','A a a','I do not know','prove the formula.'])assert.ok(writtenIssue(s,'Prove the formula'))
 assert.match(testSummary('ok','Reported costs agree. Map checks pending.'),/^Partial check/)
 assert.match(testSummary('ok','Map probes passed'),/^Passed/)
 for(const s of ['x=x','x≤3','∑p_i=1','By the induction hypothesis'])assert.equal(writtenIssue(s,'prompt'),'')
}finally{await server.close()}
