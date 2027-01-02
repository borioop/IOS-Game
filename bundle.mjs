// Joins local modules with named imports into isolated scopes of one script.
import {readFileSync,readdirSync} from 'node:fs'
export const read=name=>readFileSync(new URL(name,import.meta.url),'utf8')
// v90: a whole line of comment stays in the sources, the page does without it.
export const bundle=(names,change=(name,text)=>text.replace(/^\/\/ .*\n/gm,''))=>names.map(name=>{
  const keys=[]
  const body=change(name,read(name+'.mjs'))
    .replace(/^import (\{.*\}) from '\.\/(\w+)\.mjs'/gm,(_,names,from)=>'const '+names.replace(/ as /g,':')+' = modules.'+from+';')
    .replace(/^export (function|const) (\w+)/gm,(_,type,key)=>{
      keys.push(key)
      return type+' '+key
    })
  return 'modules.'+name+'=(()=>{\n'+body+'\nreturn {'+keys.join(',')+'}\n})();'
}).join('\n')
// The page of the match and the page of the career, before images are resolved.
export const matchPage=change=>read('index.html').replace('<script type="module" src="main.mjs"></script>',
  ()=>'<script type="module">const modules={};\n'+bundle(['count55','pace71','health','weather','physics','attributes','real53','guard53','keeper','squad','duel','plays33','chain','frame31','game','scenarios','own53','clock31','side50','commentary','pens47','match','fx','sounds','approved','match19','match20','match32','samples34','cues32','match65','crowd65','stadiumAudio','choice47','player2d','stage89','view','contact','strikeView','practice','brief43','main'],change)+'</script>')
// v74: where the thing stands on the wide photo of a shop card, 0 left to 10 right.
const side74=JSON.parse(readFileSync(new URL('side74.json',import.meta.url),'utf8'))
// One rule of style for every photo a36-NAME.webp.
// v92: photos whose place in the game is gone. The files stay, the page does not carry them.
const idle92=['nastepne-spotkanie','tablica-sezonu']
export const photoNames=()=>readdirSync(new URL('assets',import.meta.url)).flatMap(f=>/^a36-([\w-]+)\.webp$/.exec(f)?.[1]??[]).filter(n=>!idle92.includes(n)).sort()
// A flat card cuts a photo at the top and bottom. Faces are high, these subjects are low.
const low=['finanse','wygrana','kanadyjska','lojalnosc','oferta','medale','umowa','historia','zareczyny','temat-34','temat-35','temat-55','temat-57','z-800','z-803','buty','sezon','opaska-kadry','powolanie','klucz-do-szafki','minuta-szczegolow','dziedzictwo','rekordy','styl-zycia','dzien-5','prad','boisko','naprawa']
// v76: on a tall card these need their right side, or the person or thing is cut.
const right=['agent','kolec','dres','projektant','sala-trofeow']
// v96: the shared pictures first, the super cup of a country next, a trophy's own picture last, so the last rule wins.
const rank96=n=>!/^t52-.*-/.test(n)?0:n==='t52-superpuchar-kraju'?1:2
const plain52=()=>readdirSync(new URL('assets',import.meta.url)).flatMap(f=>/^([st]52-[\w-]+)\.webp$/.exec(f)?.[1]??[]).sort((x,y)=>rank96(x)-rank96(y)||(x<y?-1:1)).map(n=>'.'+n+'{--art:url(data:image/webp;base64,ASSET('+n+'.webp))}')
const photos=()=>[...plain52(),...photoNames().map(n=>'.a-'+n+'{--art:url(data:image/webp;base64,ASSET(a36-'+n+'.webp))'+(low.includes(n)?';--high:62%':'')+(right.includes(n)?';--side:88%':'')+(/^[ns]-/.test(n)?/^n-(kucharz|media)/.test(n)?';--side:82%':';--side:87%':'')+(n.startsWith('k-')?';--high:50%'+(n.startsWith('k-rzecz')?'':';--side:100%'):'')+(n.slice(2) in side74&&n.startsWith('m-')?';--side:'+side74[n.slice(2)]*10+'%':'')+'}')].join('\n')
// The profile and match use the same rig. Keep it outside the main app page in the WebView.
export const studioScript=()=> 'const otStudio88=(()=>{const modules={};\n'+bundle(['player2d','studio88'])+'\nreturn modules.studio88})();'
export const careerPage=engine=>read('hub.template')
  .replace('</style>',()=>read('studio88.css')+'\n</style>')
  .replace('<script type="module">const engine=',()=>(engine==='null'?'<script src="studio88.js"></script>':'<script>'+studioScript()+'</script>')+'<script type="module">const engine=')
  .replace('/* FONT */',()=>read('assets/LICENSE'))
  .replace('/* ART36 */',photos)
  .replace('/* ENGINE */',()=>engine)
  .replace('/* APP */',()=>bundle(['count55','phone71','repeat55','side50','weather','health','physics','real53','character','episodes','panorama','look48','transfers31','risk54','sponsors93','goods74','goods92','goods68','legacy95','shop','league','season26','clubs90','lands90','rules95','save90','finals88','rivals88','fees88','nations83','tour83','words44','rules44','words78','grammar78','lang44','names42','ratings31','growth35','morale95','money35','venues','world40','gala52','names90','world','last63','rival41','savings65','notice65','cols65','legacy35','arcs21','memory21','promises22','records27','stakes38','voice38','room38','kin37','peak96','record55','script49','events49','gear50','bond50','joy39','stage39','brief43','dare43','form47','medals49','medals55','stories','life','contracts','career48','career','gauge67','ads46','choice47','sense50','todo51','fresh86','day58','phone57','cloud57','nudge57','widget68','center57','copies57','fans70','shop63','laurels88','scene52','paper68','legal51','poster361','ease44','hub']))
