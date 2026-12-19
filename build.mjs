// Bundle local named imports into isolated module scopes for a single offline file.
import {readFileSync,writeFileSync} from 'node:fs'
const source=name=>readFileSync(new URL(name,import.meta.url),'utf8')
const scripts=['physics','attributes','keeper','squad','duel','chain','game','scenarios','commentary','match','fx','sound','view','contact','strikeView','main'].map(name=>{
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
writeFileSync(process.argv[2]||'one-touch.html',html)
