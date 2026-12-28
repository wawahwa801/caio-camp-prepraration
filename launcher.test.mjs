// Exercise the Finder command against disposable servers. Substitute a local
// port and capture the OS handoff without opening a real learner profile.
import assert from 'node:assert/strict'
import {execFile} from 'node:child_process'
import {promisify} from 'node:util'
import {readFile,writeFile,unlink,mkdtemp,rm} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {once} from 'node:events'
import {createServer} from 'node:http'
import {origin,serve} from './server.mjs'
import {buildId} from './build-id.mjs'
const run=promisify(execFile)
assert.ok(process.env.CAIO_TEST_PORT&&new URL(origin).port!=='4173')
const launch=await readFile('Start CAIO.command','utf8')
const tmp=await mkdtemp(join(tmpdir(),'launcher-'))
const command='./.launcher-'+process.pid+'.command'
const script=launch.replaceAll('http://127.0.0.1:4173',origin)
  .replace('dist/index.html',process.env.CAIO_AUDIT_ASSETS==='1'?'.audit-dist/index.html':'dist/index.html')
  .replaceAll("open -a 'Google Chrome'",'echo HANDOFF')
  .replace('node build-guide.mjs','echo REBUILD; exit 9')
const check=()=>run('/bin/zsh',[command],{timeout:30000})
try{
 await writeFile(command,script)
 const matching=serve(tmp)
 await once(matching,'listening')
 try{
   const result=await check()
   assert.ok(result.stdout.includes('HANDOFF '+origin+'/'))
   assert.doesNotMatch(result.stdout,/REBUILD/)
 }finally{await new Promise(resolve=>matching.close(resolve))}
 const mismatch=createServer((req,res)=>res.end(req.url==='/api/session'?JSON.stringify({buildId}):'different HTML')).listen(+new URL(origin).port,'127.0.0.1')
 await once(mismatch,'listening')
 try{
   await assert.rejects(check(),error=>error.code===1&&/different assets/.test(error.stdout)&&!/HANDOFF|REBUILD/.test(error.stdout))
 }finally{await new Promise(resolve=>mismatch.close(resolve))}
 const stale=createServer((req,res)=>res.end('{}')).listen(+new URL(origin).port,'127.0.0.1')
 await once(stale,'listening')
 try{
   await assert.rejects(check(),error=>error.code===1&&/stop the older guide/.test(error.stdout)&&!/HANDOFF|REBUILD/.test(error.stdout))
 }finally{await new Promise(resolve=>stale.close(resolve))}
 console.log('Matching server reused without rebuild and older version protected')
}finally{
 await unlink(command)
 await rm(tmp,{recursive:true,force:true})
}
