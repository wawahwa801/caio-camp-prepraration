import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {normalPressure,review} from './reviewer.mjs'

const sample={task:'Explain the gradient of mean squared error.',rubric:'Check sign and scaling.',
  work:'I summed the prediction errors over the batch.'}
function measure(stage){
  console.log(stage,execFileSync('/usr/sbin/sysctl',['kern.memorystatus_vm_pressure_level','vm.swapusage'],{encoding:'utf8'}).trim())
}
measure('Before feedback')
if(!normalPressure()){
  await assert.rejects(review(sample),/pressure/)
  console.log('Skipped by the memory guard. No generation requested.')
}else{
  const timer=setInterval(()=>measure('During feedback'),1000)
  try {
    const result=await review(sample)
    assert.ok(result.trim().length>0)
    console.log('Received local feedback',result.length,'characters')
  }finally{
    clearInterval(timer)
    measure('After feedback')
  }
}
