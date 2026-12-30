// The game for the iPhone app: small pages, images and sounds in their own files.
// node build-app.mjs [directory]
import {mkdirSync,rmSync,writeFileSync,copyFileSync} from 'node:fs'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {matchPage,careerPage,studioScript} from './bundle.mjs'
const out=process.argv[2]||fileURLToPath(new URL('ios/Web',import.meta.url))
rmSync(out,{recursive:true,force:true})
for(const d of ['assets','sounds'])mkdirSync(join(out,d),{recursive:true})
// "key": ["base64", …] or "key": [{…, "mp3": "base64"}] → the path of a file.
function unpack(name,text){
  if(!['sounds','approved','match19','match20','match32','match65'].includes(name))return text
  return text.replace(/"(\w+)": \[(.*?)\]/gs,(_,key,takes)=>{
    let n=0
    return '"'+key+'": ['+takes.replace(/"([A-Za-z0-9+\/=]{200,})"/g,(_,data)=>{
      const file='sounds/'+name+'-'+key+'-'+n+++(takes.includes('"mp3"')||data.startsWith('SUQz')?'.mp3':'.pcm')
      writeFileSync(join(out,file),Buffer.from(data,'base64'))
      return '"./'+file+'"'
    })+']'
  })
}
writeFileSync(join(out,'studio88.js'),studioScript())
// v92: the career reads this page ahead of a match and starts it with a tap. Only the last
// module needs to know the match, so it waits; the grass is drawn meanwhile.
function ahead92(html){
  const from=html.indexOf('modules.main=(()=>{'),to=html.lastIndexOf('</script></body>')
  if(from<0||to<from)throw Error('match.html: the last module is not where it was')
  return html.slice(0,from)+'const go92=()=>{'+html.slice(from,to)+`}
if(parent.otWarm92&&!parent.otMatch34){
  const {w,h,venue}=parent.otWarm92
  window.otStart92=()=>{delete window.otStart92;window.otCareer=parent.otMatch34;dispatchEvent(new Event('otstart92'));go92()}
  setTimeout(()=>{if(window.otStart92)modules.strikeView.lawn61(document.createElement('canvas').getContext('2d'),w,h,venue)},80)
}else{
  // The match began while this page was still being read: the settings came after its first line.
  if(!window.otCareer&&parent.otMatch34){window.otCareer=parent.otMatch34;dispatchEvent(new Event('otstart92'))}
  go92()
}
`+html.slice(to)
}
const pages={
  'match.html':ahead92(matchPage(unpack).replace('<body>','<body><script>window.otCareer=parent.otMatch34</script>')),
  'index.html':careerPage('null').replace(/(?:data:[\w/]+;base64,)ASSET\((.*?)\)/g,'assets/$1')
}
copyFileSync(new URL('assets/OFL.txt',import.meta.url),join(out,'assets','OFL.txt')) // the licence of the font travels with it
for(const [file,html] of Object.entries(pages)){
  for(const [,name] of html.matchAll(/assets\/([\w.-]+\.(?:webp|png|svg|woff2))/g))
    copyFileSync(new URL('assets/'+name,import.meta.url),join(out,'assets',name))
  writeFileSync(join(out,file),html)
}
