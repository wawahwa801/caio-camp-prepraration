import {buildId} from './build-id.mjs'
import {randomUUID} from 'node:crypto'
import {backups} from './backups.mjs'
import {runtime,home} from './runner/runtime.mjs'
import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'

const port=Number(process.env.CAIO_TEST_PORT??4173)
if(!Number.isInteger(port)||port<1||port>65535) throw Error('Invalid port')
export const origin='http://127.0.0.1:'+port
export function serve(base){
  const token=randomUUID()
  const kernel=runtime(base)
  const backup=backups(base??home)
  return createServer(async (req,res)=>{
    const {host,origin:from}=req.headers
    if(host!==new URL(origin).host || (from && from!==origin)){
      return res.writeHead(403).end()
    }
    if(req.url==='/api/camp-password' && req.method==='POST'){
      if(from!==origin||req.headers['x-caio-token']!==token) return res.writeHead(403).end()
      res.setHeader('Cache-Control','no-store')
      res.setHeader('Cross-Origin-Resource-Policy','same-origin')
      res.setHeader('Content-Type','text/plain; charset=utf-8')
      try {
        const password=(await readFile(join(base??home,'camp-password.txt'),'utf8')).trim()
        if(password) return res.end(password)
      } catch {}
      return res.writeHead(404).end()
    }
    if(req.url==='/api/backup' && req.method==='POST'){
      if(from!==origin||req.headers['x-caio-token']!==token) return res.writeHead(403).end()
      res.setHeader('Content-Type','application/json')
      res.setHeader('Cache-Control','no-store')
      let body=''
      req.setEncoding('utf8')
      for await(const chunk of req){
        body+=chunk
        if(body.length>32000000) return res.writeHead(413).end()
      }
      try {res.end(JSON.stringify(await backup(JSON.parse(body))))}
      catch {res.writeHead(409).end('{}')}
      return
    }
    if(req.url==='/api/python' && req.method==='POST'){
      if(from!==origin||req.headers['x-caio-token']!==token) return res.writeHead(403).end()
      res.setHeader('Content-Type','application/json')
      res.setHeader('Cache-Control','no-store')
      try {
        let body=''
        req.setEncoding('utf8')
        for await(const chunk of req){
          body+=chunk
          if(body.length>650000) return res.writeHead(413).end()
        }
        res.end(JSON.stringify(await kernel.run(JSON.parse(body))))
      } catch(error){
        res.end(JSON.stringify({status:'runner-error',message:error.code==='ENOENT'
          ? 'Python unavailable. Follow the runner setup in README.md.' : error.message}))
      }
      return
    }
    if(req.method!=='GET') return res.writeHead(405).end()
    if(req.url==='/api/session'){
      return res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store',
        'Cross-Origin-Resource-Policy':'same-origin'}).end(JSON.stringify({token,buildId,liveNotebook:kernel.liveNotebook(),isolatedAttempts:true,paperValidation:true}))
    }
    const path=req.url==='/'?'/index.html':req.url
    if(path!=='/index.html'&&!/^\/assets\/[\w-]+\.(js|css)$/.test(path)) return res.writeHead(404).end()
    try {
      const data=await readFile(new URL('./'+(process.env.CAIO_TEST_PORT&&process.env.CAIO_AUDIT_ASSETS==='1'?'.audit-dist':'dist')+path,import.meta.url))
      res.writeHead(200,{
        'Content-Type':{html:'text/html',js:'text/javascript',css:'text/css'}[path.split('.').pop()]+'; charset=utf-8',
        'Content-Security-Policy':"default-src 'self'; img-src 'self' data:; frame-ancestors 'none'; object-src 'none'",
        'Cache-Control':'no-store'
      }).end(data)
    } catch {res.writeHead(404).end()}
  }).on('close',()=>kernel.stop()).listen(port,'127.0.0.1')
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
  serve().once('listening',()=>console.log(origin))
}
