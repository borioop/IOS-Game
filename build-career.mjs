// The whole career as one offline file, with the match inside.
import {readFileSync,writeFileSync} from 'node:fs'
import {careerPage} from './bundle.mjs'
import {portable} from './build.mjs'
const html=careerPage(JSON.stringify(portable()).replaceAll('<','\\u003c'))
  .replace(/ASSET\((.*?)\)/g,(_,name)=>readFileSync(new URL('assets/'+name,import.meta.url)).toString('base64'))
writeFileSync(process.argv[2]||'career.html',html)
