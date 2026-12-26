// Chrome's macOS helpers can outlive the browser and retain its output pipes.
// Only release them after Chrome itself exits. Playwright owns its protocol pipes.
const childProcess = require('node:child_process')
const original = childProcess.spawn
childProcess.spawn = function(command,...args) {
  const child = original.call(this,command,...args)
  if (process.platform==='darwin' && command.endsWith('/Google Chrome')) {
    child.once('exit',()=>{
      child.stdout?.destroy()
      child.stderr?.destroy()
    })
  }
  return child
}
