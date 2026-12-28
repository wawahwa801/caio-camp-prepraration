import assert from 'node:assert/strict'
import {createServer} from 'vite'
const server=await createServer({optimizeDeps:{noDiscovery:true},server:{middlewareMode:true,hmr:false,watch:null},appType:'custom'})
try{
 const {labIssue,writtenIssue,testSummary}=await server.ssrLoadModule('/src/mockEvidence.ts')
 const project={files:{'features.py':'x=2'},mode:'quick',notebook:false}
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
