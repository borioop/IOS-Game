// The match as one offline file: scripts, images and sounds inside.
import {readFileSync,writeFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {matchPage} from './bundle.mjs'
export const portable=()=>matchPage().replace(/url\(assets\/([\w.-]+)\)/g,(_,name)=>{
  const mime=name.endsWith('.woff2')?'font/woff2':name.endsWith('.png')?'image/png':name.endsWith('.svg')?'image/svg+xml':'image/webp'
  return 'url(data:'+mime+';base64,'+readFileSync(new URL('assets/'+name,import.meta.url)).toString('base64')+')'
})
if(import.meta.url===pathToFileURL(process.argv[1]).href)writeFileSync(process.argv[2]||'one-touch.html',portable())
