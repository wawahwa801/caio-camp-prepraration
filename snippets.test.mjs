import {readFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {transform} from 'esbuild'
import assert from 'node:assert/strict'
const source=readFileSync('src/curriculum/Reasoning.tsx','utf8')
const {code}=await transform(source.slice(source.indexOf('const snippets:'),source.indexOf('export function Reasoning'))+'\nexport {snippets}',{loader:'ts',format:'esm'})
const {snippets}=await import('data:text/javascript;base64,'+Buffer.from(code).toString('base64'))
const expected={'D02-1':'4\n-5','D05-1':'torch.Size([2, 2])\ntensor(0.)','D10-2':'-12.0','D15-1':'2 6\n3.0 6','D17-1':'[0, 3, 0, -3]\n[0, 0]'}
for(const [key,[,program]] of Object.entries(snippets)){
 const result=execFileSync('.venv/bin/python',['-IB','-c',program],{encoding:'utf8'}).trim()
 if(key in expected)assert.equal(result,expected[key])
 else {
  const rows=result.split('\n').map(Number)
  const values={'D16-2':[12,12,0],'D18-2':[8,2]}[key]
  assert.equal(rows.length,values.length)
  rows.forEach((n,i)=>assert.ok(Math.abs(n-values[i])<1e-7))
 }
}
console.log('All seven code traces matched their worked calculations')
