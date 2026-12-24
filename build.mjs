// Bundle local named imports into isolated module scopes for a single offline file.
import {readFileSync,writeFileSync} from 'node:fs'
const source=name=>readFileSync(new URL(name,import.meta.url),'utf8')
const scripts=['health','weather','physics','attributes','keeper','squad','duel','plays33','chain','frame31','game','scenarios','clock31','commentary','match','fx','sounds','approved','match19','match20','match32','cues32','stadiumAudio','view','contact','strikeView','practice','main'].map(name=>{
  const names=[]
  const body=source(name+'.mjs')
    .replace(/^import (\{.*\}) from '\.\/(\w+)\.mjs'/gm,'const $1 = modules.$2;')
    .replace(/^export (function|const) (\w+)/gm,(_,type,key)=>{
      names.push(key)
      return type+' '+key
    })
  return 'modules.'+name+'=(()=>{\n'+body+'\nreturn {'+names.join(',')+'}\n})();'
})
const html=source('index.html').replace('<script type="module" src="main.mjs"></script>',
  ()=>'<script type="module">const modules={};\n'+scripts.join('\n')+'</script>')
const portable=html.replace(/url\(assets\/([\w.-]+)\)/g,(_,name)=>{
  const mime=name.endsWith('.woff2')?'font/woff2':name.endsWith('.png')?'image/png':'image/webp'
  return 'url(data:'+mime+';base64,'+readFileSync(new URL('assets/'+name,import.meta.url)).toString('base64')+')'
})
writeFileSync(process.argv[2]||'one-touch.html',portable)
