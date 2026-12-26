import {createHash} from 'node:crypto'
import {readdirSync,readFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
const hash=createHash('sha256')
function add(path){
  const url=new URL(path,import.meta.url)
  if(path.endsWith('/')){
    for(const entry of readdirSync(url,{withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name,'en'))){
      if(entry.isDirectory()&&!entry.name.startsWith('.')&&entry.name!=='__pycache__')add(path+entry.name+'/')
      if(entry.isFile()&&/\.(m?js|py|json|tsx?|css)$/.test(entry.name))add(path+entry.name)
    }
  }else hash.update(path+'\0').update(readFileSync(url))
}
for(const path of ['src/','runner/','server.mjs','build-id.mjs','backups.mjs','retention.mjs','delivery.mjs','index.html','vite.config.mjs','package-lock.json','requirements.txt'])add(path)
export const buildId=hash.digest('hex').slice(0,16)
if(process.argv[1]===fileURLToPath(import.meta.url))console.log(buildId)
