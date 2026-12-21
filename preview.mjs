import {join} from 'node:path'
import {mkdirSync} from 'node:fs'
import {homedir} from 'node:os'
process.env.CAIO_TEST_PORT='4174'
const {serve,origin}=await import('./server.mjs')
const base=join(homedir(),'Library/Application Support/CAIO-Teaching')
mkdirSync(base,{recursive:true,mode:0o700})
serve(base).once('listening',()=>console.log('Teaching preview with separate progress at '+origin))
