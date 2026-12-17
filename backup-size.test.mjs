import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {once} from 'node:events'
import {mkdtemp,rm} from 'node:fs/promises'
import {chromium} from 'playwright-core'
import {serve,origin} from './server.mjs'
import {backups} from './backups.mjs'

const base=await mkdtemp('/private/tmp/caio-size-')
const server=serve(base)
let browser
try {
  await once(server,'listening')
  assert.equal(server.address().address,'127.0.0.1')
  const {token}=await (await fetch(origin+'/api/session')).json()
  const post=async(body,headers={})=>(await fetch(origin+'/api/backup',{
    method:'POST',body,headers:{origin,'x-caio-token':token,...headers}
  })).status
  assert.equal(await post('{}',{'x-caio-token':'wrong'}),403)
  assert.equal(await post('{}',{origin:'https://example.invalid'}),403)
  const limit=32_000_000
  const body=JSON.stringify({action:'current',padding:'é🪐'}).padEnd(limit)
  assert.ok(Buffer.byteLength(body)>limit)
  assert.equal(await post(body),200)
  assert.equal(await post(body+' '),413)
  const run=backups(base)
  const image='data:image/png;base64,'+'A'.repeat(2_000_000)
  const key='v1/image/'+createHash('sha256').update(image).digest('hex')
  const csv='ID,target\n'+Array.from({length:16281},(_,i)=>i+',0\n').join('')
  const history=Array.from({length:80},()=>({source:'# synthetic',csv}))
  let expected=''
  const sizes=[]
  for(let i=0;i<5;i++){
    history[0].source='# '+i
    const records={[key]:image,'v1/D12/Runs':JSON.stringify(history),'v1/settings/backupMiB':'32'}
    expected=(await run({action:'save',expected,records})).revision
    const head=await run({action:'current'})
    assert.equal(head.records[key],image)
    sizes.push(head.bytes)
  }
  const head=await run({action:'current'})
  assert.equal(head.history.length,3)
  for(const revision of head.history) assert.equal((await run({action:'read',revision})).records[key],image)
  console.log('Folder bytes across five revisions',sizes)
  // A multibyte draft can exceed the picker limit while the server still accepts it.
  await run({action:'save',expected,records:{...head.records,'v1/private/Notes':'é'.repeat(10_000_000)}})
  browser=await chromium.launch({channel:'chrome',headless:true})
  const page=await browser.newPage()
  await page.goto(origin)
  await page.getByText(/Private JSON exceeds the file limit/).waitFor()
  await page.locator('.backup').getByText('Verified',{exact:true}).waitFor()
  await page.getByRole('button',{name:'Backups and restore'}).click()
  const picker=page.getByLabel('Preview private JSON')
  await picker.waitFor()
  for(const extra of [0,1]){
    await picker.evaluate((input,size)=>{
      const json=JSON.stringify({schema:1,records:{'v1/private/Notes':'é🪐'}})
      const file=new File([json,' '.repeat(size-new Blob([json]).size)],'sample.json')
      const files=new DataTransfer()
      files.items.add(file)
      input.files=files.files
      input.dispatchEvent(new Event('change',{bubbles:true}))
    },limit+extra)
    await page.getByText(extra?/File exceeds 32 million/:/Legacy copy · schema checked/).first().waitFor()
  }
  console.log('Loopback, origin, token, UTF-8 picker and UTF-16 request limits passed')
} finally {
  await browser?.close()
  await new Promise(resolve=>server.close(resolve))
  await rm(base,{recursive:true,force:true})
}
