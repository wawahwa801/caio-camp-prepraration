import {spawn,execFileSync} from 'node:child_process'
import {mkdirSync,realpathSync} from 'node:fs'
import {homedir} from 'node:os'
import {join,resolve} from 'node:path'
import {fileURLToPath} from 'node:url'

const root=fileURLToPath(new URL('../',import.meta.url))
export const home=join(homedir(),'Library/Application Support/CAIO')
function launch(project,base,mode){
  const dir=join(base,'projects',project,mode)
  mkdirSync(dir,{recursive:true,mode:0o700})
  if(realpathSync(dir)!==resolve(dir)) throw Error('Use a project directory without symlinks.')
  const envDir=join(root,'.venv')
  const python=join(envDir,'bin/python')
  const prefix=execFileSync(python,['-I','-c','import sys; print(sys.base_prefix)'],{encoding:'utf8'}).trim()
  const data=join(home,'fashion-v1')
  const readable=[envDir,prefix,realpathSync(python),join(root,'runner'),data,
    "/Library/Fonts","/opt/homebrew/Cellar",
    '/opt/homebrew/opt','/private/etc/localtime','/dev/null','/dev/urandom','/dev/random']
  const profile=`(version 1)
    (deny default) (import "system.sb")
    (allow sysctl-read file-read-metadata)
    (allow process-exec (literal ${JSON.stringify(join(realpathSync(prefix),"Resources/Python.app/Contents/MacOS/Python"))}) (literal ${JSON.stringify(realpathSync(python))}))
    (allow file-map-executable file-read* ${readable.map(p=>'(subpath '+JSON.stringify(p)+')').join(' ')})
    (allow file-read* file-write* (subpath ${JSON.stringify(dir)}) (literal "/dev/null"))`
  return spawn('/usr/bin/sandbox-exec',['-p',profile,python,'-IBu',join(root,'runner/kernel.py'),project,data],{
    cwd:dir,env:{JOBLIB_MULTIPROCESSING:'0',HOME:dir,TMPDIR:dir,MPLBACKEND:'Agg',OMP_NUM_THREADS:'2',OPENBLAS_NUM_THREADS:'2',
      MKL_NUM_THREADS:'2',VECLIB_MAXIMUM_THREADS:'2',PATH:'/usr/bin:/bin',LANG:'en_US.UTF-8'},
    stdio:['pipe','pipe','pipe','pipe']
  })
}

export function runtime(base=home){
  let worker, pending
  function stop(message='Kernel stopped'){
    worker?.child.kill('SIGKILL')
    worker=undefined
    pending?.({status:'runner-error',message})
  }
  function start(project,mode){
    const child=launch(project,base,mode)
    worker={child,project,mode}
    let buffer='',errors=''
    function fail(message){
      if(worker?.child===child) stop(message)
    }
    child.stdout.resume()
    child.stderr.on('data',data=>{errors=(errors+data).slice(-3000)})
    child.on('error',error=>fail(error.message))
    child.stdin.on('error',error=>fail(error.message))
    child.on('close',()=>fail(errors||'Python exited. Restart the kernel and retry.'))
    child.stdio[3].setEncoding('utf8').on('data',chunk=>{
      if(worker?.child!==child) return
      buffer+=chunk
      if(buffer.length>1200000) return fail('Output too large')
      if(buffer.endsWith('\n')){
        try {pending?.(JSON.parse(buffer))}
        catch {fail('Invalid kernel response')}
        buffer=''
      }
    })
  }
  async function run(request){
    const {project,mode,action,source}=request
    if(action==='stop'){stop();return {status:'ok'}}
    if(pending) throw Error('Another run is active.')
    if(!/^D0(5\.[2345]|6\.[234])$/.test(project)||typeof project!=='string'||
       !['quick','full','fallback'].includes(mode)||!['run','cell','test'].includes(action)||
       typeof source!=='string'||source.length>100000) throw Error('Invalid run request')
    if(action!=='cell'||worker?.project!==project||worker.mode!==mode){
      stop()
      start(project,mode)
    }
    return new Promise(resolve=>{
      const timer=setTimeout(()=>stop('Time limit reached. Retry with less work.'),mode==='full'?900000:180000)
      pending=result=>{
        clearTimeout(timer)
        pending=undefined
        resolve(result)
      }
      worker.child.stdin.write(JSON.stringify({action,source,mode})+'\n')
    })
  }
  return {run,stop}
}
