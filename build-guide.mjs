// Install the HTML last so an interrupted build leaves a working entry point.
import {execFileSync} from 'node:child_process'
import {cpSync,mkdirSync,mkdtempSync,renameSync,rmSync} from 'node:fs'
import {join} from 'node:path'
const stage=mkdtempSync('.guide-build-')
try{
  execFileSync('npm',['run','build','--','--outDir',stage],{stdio:'inherit'})
  mkdirSync('dist/assets',{recursive:true})
  cpSync(join(stage,'assets'),'dist/assets',{recursive:true})
  renameSync(join(stage,'index.html'),'dist/index.html')
}finally{
  rmSync(stage,{force:true,recursive:true})
}
