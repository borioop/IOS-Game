import {readFileSync,writeFileSync,mkdtempSync,rmSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
const dir=mkdtempSync(join(tmpdir(),'ot-'))
const read=name=>readFileSync(new URL(name,import.meta.url),'utf8')
let engine
try{
  execFileSync(process.execPath,[new URL('build.mjs',import.meta.url).pathname,join(dir,'match.html')])
  engine=readFileSync(join(dir,'match.html'),'utf8')
}finally{rmSync(dir,{recursive:true})}
const scripts=['weather','health','character','shop','league','episodes','panorama','season26','ratings31','transfers31','venues','world','savings23','arcs21','memory21','promises22','records27','stories','life','contracts','career','hub'].map(name=>{
  const names=[]
  const body=read(name+'.mjs')
    .replace(/^import (\{.*\}) from '\.\/(\w+)\.mjs'/gm,'const $1 = modules.$2;')
    .replace(/^export (function|const) (\w+)/gm,(_,type,key)=>{
      names.push(key)
      return type+' '+key
    })
  return 'modules.'+name+'=(()=>{\n'+body+'\nreturn {'+names.join(',')+'}\n})();'
})
const html=read('hub.template')
  .replace('/* FONT */',()=>read('assets/LICENSE'))
  .replace('/* ENGINE */',()=>JSON.stringify(engine).replaceAll('<','\\u003c'))
  .replace('/* APP */',()=>scripts.join('\n'))
  .replace(/ASSET\((.*?)\)/g,(_,name)=>readFileSync(new URL('assets/'+name,import.meta.url)).toString('base64'))
writeFileSync(process.argv[2]||'career.html',html)
