// Joins local modules with named imports into isolated scopes of one script.
import {readFileSync} from 'node:fs'
export const read=name=>readFileSync(new URL(name,import.meta.url),'utf8')
export const bundle=(names,change=(name,text)=>text)=>names.map(name=>{
  const keys=[]
  const body=change(name,read(name+'.mjs'))
    .replace(/^import (\{.*\}) from '\.\/(\w+)\.mjs'/gm,'const $1 = modules.$2;')
    .replace(/^export (function|const) (\w+)/gm,(_,type,key)=>{
      keys.push(key)
      return type+' '+key
    })
  return 'modules.'+name+'=(()=>{\n'+body+'\nreturn {'+keys.join(',')+'}\n})();'
}).join('\n')
// The page of the match and the page of the career, before images are resolved.
export const matchPage=change=>read('index.html').replace('<script type="module" src="main.mjs"></script>',
  ()=>'<script type="module">const modules={};\n'+bundle(['health','weather','physics','attributes','keeper','squad','duel','plays33','chain','frame31','game','scenarios','clock31','commentary','match','fx','sounds','approved','match19','match20','match32','samples34','cues32','stadiumAudio','view','contact','strikeView','practice','main'],change)+'</script>')
export const careerPage=engine=>read('hub.template')
  .replace('/* FONT */',()=>read('assets/LICENSE'))
  .replace('/* ENGINE */',()=>engine)
  .replace('/* APP */',()=>bundle(['weather','health','character','shop','league','episodes','panorama','season26','ratings31','transfers31','growth35','money35','venues','world','savings23','legacy35','arcs21','memory21','promises22','records27','stories','life','contracts','career','hub']))
