import {evaluateDelivery,imageScore} from '../delivery.mjs'
import {promisify} from 'node:util'
import {review} from './reviewer.mjs'
import {createHash} from 'node:crypto'
import {spawn,execFile,execFileSync} from 'node:child_process'
import {mkdtempSync,rmSync,mkdirSync,realpathSync,readFileSync} from 'node:fs'
import {homedir} from 'node:os'
import {join,resolve} from 'node:path'
import {fileURLToPath} from 'node:url'

const root=fileURLToPath(new URL('../',import.meta.url))
const demos=JSON.parse(readFileSync(join(root,'src/curriculum/demos.json')))
const labs=JSON.parse(readFileSync(join(root,'src/labs.json')))
export const home=join(homedir(),'Library/Application Support/CAIO')
function launch(project,base,mode){
  const dir=join(base,'projects',project,mode)
  mkdirSync(dir,{recursive:true,mode:0o700})
  if(realpathSync(dir)!==resolve(dir)) throw Error('Use a project directory without symlinks.')
  const envDir=join(root,'.venv')
  const python=join(envDir,'bin/python')
  const prefix=execFileSync(python,['-I','-c','import sys; print(sys.base_prefix)'],{encoding:'utf8'}).trim()
  const data=join(home,'fashion-v1')
  const readable=[envDir,prefix,realpathSync(python),join(root,'runner'),join(root,'requirements.txt'),data,
    "/Library/Fonts","/opt/homebrew/Cellar",
    '/opt/homebrew/opt','/private/etc/localtime','/dev/null','/dev/urandom','/dev/random']
  if(project==='D12') readable.push(join(home,'adult-v1','inputs'))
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

// The kernel can read feature files but never the UCI evaluation labels.
function adultScore(predictions){
  const labels=readFileSync(join(home,'adult-v1','labels.bin'))
  if(createHash('sha256').update(labels).digest('hex')!=='2e8b88c5934ae982a28c75d85bad395e5e81c160d780aa0c22f8a94df23ff07a')
    throw Error('Adult labels failed verification')
  if(typeof predictions!=='string'||predictions.length!==labels.length||/[^01]/.test(predictions))
    throw Error('Invalid Adult predictions')
  let tp=0,tn=0
  for(let i=0;i<labels.length;i++){
    if(labels[i]===predictions.charCodeAt(i)) labels[i]===49?tp++:tn++
  }
  const errors=labels.length-tp-tn
  return tp/(2*tp+errors)+tn/(2*tn+errors)
}

export function runtime(base=home,preview=false){
  let replay
  let worker, pending, auxiliaryBusy=false
  function stop(message='Kernel stopped'){
    replay?.stop(message)
    worker?.child.kill('SIGKILL')
    worker=undefined
    pending?.({status:'runner-error',message})
  }
  function start(project,mode,simulation,scoring,retest){
    const folder=retest?join(base,'retests',retest,scoring?'scoring':'work'):scoring?join(base,'scoring'):simulation?join(base,'simulation',String(simulation)):base
    const child=launch(project,folder,mode)
    worker={child,project,mode,simulation,scoring,retest}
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
    const {project,mode,action,source,files={},notebook=false}=request
    if(action==='stop'){if(replay)replay.stop();else stop();return {status:'ok'}}
    if(pending||auxiliaryBusy||replay) throw Error('Another run is active.')
    if(action==='review'||action==='setup'){
      if(request.simulation) throw Error('Unavailable during simulation.')
      auxiliaryBusy=true
      try {
        if(action==='review') return {status:'ok',feedback:await review(request)}
        const day=request.day
        if(typeof day!=='string'||!/^(inspect|D(0[1-9]|1[0-9]|2[0-7]))$/.test(day)) throw Error('Invalid setup day')
        const {stdout}=await promisify(execFile)(join(root,'.venv/bin/python'),
          ['-IB',join(root,'runner/setup.py'),day],{cwd:root,timeout:210000})
        return {status:'ok',setup:JSON.parse(stdout.trim().split('\n').at(-1))}
      } finally {auxiliaryBusy=false}
    }
    if(action==='replay'&&!preview){
      if(request.simulation||request.retest||!Object.hasOwn(labs,project)||
        !Number.isSafeInteger(request.line)||request.line<0||request.line>100001)throw Error('Invalid replay request.')
      mkdirSync(base,{recursive:true})
      const temp=mkdtempSync(join(base,'replay-'))
      replay=runtime(temp,true)
      try{return await replay.run({...request,action:'run',notebook:false})}
      finally{replay.stop();replay=undefined;rmSync(temp,{recursive:true,force:true})}
    }
    if(request.simulation&&action==='score') throw Error('Scoring is unavailable during a simulation.')
    const adult=typeof project==='string'&&project.startsWith('D12.')&&mode==='full'
    const variant=['warmup','images','trip-paper'].includes(project)
    const edition=request.edition??0
    if(!Number.isSafeInteger(edition)||edition<0||edition>1000000||(!variant&&edition))
      throw Error('Invalid paper edition.')
    const evaluate=text=>project==='images'?imageScore(text,edition):evaluateDelivery(text,project,edition)
    if(variant&&action==='variant-score'&&!request.simulation)return {status:'ok',holdout:evaluate(source)}
    if(project==='delivery'&&action==='delivery-score'&&!request.simulation)
      return {status:'ok',holdout:evaluateDelivery(source)}
    const demo=typeof project==='string'&&(variant||Object.hasOwn(demos,project)||['mixed-practice','delivery','mask','pixels','tree-lab','rules-lab','game-lab'].includes(project))
    if(demo&&((request.simulation&&!variant)||action!=='run'||mode!=='quick'||notebook||!files||Object.keys(files).length))
      throw Error('Examples only support standalone quick runs.')
    if(typeof project!=='string'||(!demo&&!Object.hasOwn(labs,project))||
       !['quick','full','fallback'].includes(mode)||!['run','cell','test','export','inspect','score'].includes(action)||
       (action==='score'&&!['D12','D19','D23'].includes(labs[project].group))||
       !files||typeof files!=='object'||Array.isArray(files)||typeof notebook!=='boolean'||
       Object.keys(files).length>12||new Set(Object.keys(files).map(k=>k.toLowerCase())).size!==Object.keys(files).length||
       Object.entries(files).some(([name,text])=>!/^[A-Za-z][A-Za-z0-9_]{0,47}\.py$/.test(name)||
         /^(main|run|caio_project|caio_data)\.py$/i.test(name)||typeof text!=='string')||
       Object.values(files).reduce((n,v)=>n+v.length,0)>100000||
       typeof source!=='string'||source.length>(adult&&action==='score'?256000:100000)) throw Error('Invalid run request')
    const scratch=request.scratch
    if(scratch!==undefined&&(project!=='mixed-practice'||typeof scratch!=='string'||!/^[a-f0-9-]{36}-D\d{2}-P?\d{1,2}$/.test(scratch)))throw Error('Invalid practice workspace.')
    const group=scratch?'example-mixed-practice-'+scratch:demo?'example-'+project+(variant&&Number.isSafeInteger(request.deadline)?'-'+request.deadline+'-'+edition:''):labs[project].group??project
    const modules=JSON.stringify(files)
    const simulation=request.simulation===true?request.deadline:false
    // The browser may be asleep or closed when a practical expires.
    const remaining=simulation?request.deadline-Date.now():Infinity
    if(request.simulation&&(!Number.isSafeInteger(request.deadline)||remaining<=0)) throw Error('Invalid or expired deadline.')
    const scoring=action==='score'
    const retest=request.retest
    if(retest!==undefined&&(typeof retest!=='string'||!/^[a-zA-Z0-9-]{1,80}$/.test(retest)||simulation||demo))
      throw Error('Invalid retest workspace.')
    const changed=worker?.retest!==retest||worker?.scoring!==scoring||worker.simulation!==simulation||worker.project!==group||worker.mode!==mode||worker.modules!==modules
    if(action==='run'||action==='test'||changed){
      stop()
      start(group,mode,simulation,scoring,retest)
      worker.modules=modules
    }
    if(action==="cell")worker.live=true
    return new Promise(resolve=>{
      const timer=setTimeout(()=>stop('Time limit reached. Retry with less work.'),Math.min(remaining,mode==='full'?900000:180000))
      pending=result=>{
        clearTimeout(timer)
        pending=undefined
        if(adult&&action==='score'&&result.status==='ok'){
          try {result={status:'ok',holdout:adultScore(result.adult_predictions)}}
          catch {result={status:'runner-error',message:'Verify the Adult cache and submission, then retry.'}}
        }
        if((project==='delivery'||variant)&&result.csv){
          try{evaluate(result.csv)}
          catch(error){delete result.csv;result.status='failed';result.message=error.message}
        }
        resolve(result)
      }
      worker.child.stdin.write(JSON.stringify({project,action,source,mode,edition,line:preview?request.line:undefined,files:scoring?{}:files,notebook})+'\n')
    })
  }
  return {run,stop,liveNotebook:()=>worker?.live?worker.project:null}
}
