// Achievements and leaderboards of Google Play Games, from the same list as in Game
// Center (center57.mjs).
//   node android/games.mjs zip <file.zip>                     44 achievements for "Import achievements" in Play Console
//   node android/games.mjs link <folder with google.json> <number of the project>
// The second one adds the four leaderboards and writes down the names Google gave to
// everything: app/src/main/assets/games.json and the line games.app in codes.properties.
import {readFileSync,writeFileSync,mkdtempSync,rmSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {tmpdir} from 'node:os'
import {join,dirname} from 'node:path'
import {pathToFileURL,fileURLToPath} from 'node:url'
import {awards57,tables57} from '../center57.mjs'
import {awards78,tables78} from '../center78.mjs'
// Google's names of the languages besides English.
const places=[['pl','pl-PL'],['es','es-ES'],['es','es-419'],['pt','pt-BR'],['de','de-DE'],['fr','fr-FR'],['it','it-IT'],['nl','nl-NL'],['tr','tr-TR'],['id','id']]
import {client,games} from './google.mjs'
const root=join(dirname(fileURLToPath(import.meta.url)),'..'),api=games+'games/v1configuration/'
const picture=a=>a.id.replace('ot.','').replaceAll('_','-')+'.jpg'
// Three tables without headings. Google does not allow a comma inside a name or a text.
export function sheets(){
  const said={'Win the league, the cup and the Elite League in one season.':'Take the league with the cup and the Elite League in one season.','Zdobądź ligę, puchar i Ligę Elity w jednym sezonie.':'Zdobądź ligę z pucharem i Ligę Elity w jednym sezonie.'}
  const clean=t=>{const x=said[t]||t;if(x.includes(',')||x.includes('\n'))throw Error('Przecinek: '+x);return x}
  return {
    'AchievementsMetadata.csv':awards57.map((a,i)=>[clean(a.en[0]),clean(a.en[1]),'True',100,'Revealed',a.points,i+1].join(',')),
    'AchievementsLocalizations.csv':places.flatMap(([k,place])=>awards57.map(a=>{const [name,text]=awards78[a.id][k]||a[k];return [a.en[0],clean(name),clean(text),place].join(',')})),
    'AchievementsIconsMappings.csv':awards57.map(a=>[a.en[0],picture(a)].join(','))
  }
}
export function zip(file){
  const dir=mkdtempSync(join(tmpdir(),'games-'))
  try{
    const names=[...new Set(awards57.map(picture))]
    for(const [name,rows] of Object.entries(sheets()))writeFileSync(join(dir,name),rows.join('\n')+'\n')
    // Google wants 512 × 512, Apple had 1024.
    execFileSync('python3',['-c','import sys\nfrom PIL import Image\nfor n in sys.argv[3:]:\n Image.open(sys.argv[1]+"/"+n).convert("RGB").resize((512,512),Image.LANCZOS).save(sys.argv[2]+"/"+n,quality=90)',join(root,'appstore/gamecenter'),dir,...names])
    rmSync(file,{force:true})
    execFileSync('zip',['-q','-j',file,...Object.keys(sheets()).map(n=>join(dir,n)),...names.map(n=>join(dir,n))])
  }finally{rmSync(dir,{recursive:true})}
}
async function all(ask,path){
  const list=[];let next=''
  do{const r=await ask(api+path+'?maxResults=200'+(next&&'&pageToken='+next));list.push(...r.items||[]);next=r.nextPageToken}while(next)
  return list
}
const name=x=>(x.draft||x.published)?.name?.translations?.find(t=>t.locale.startsWith('en'))?.value
const words=x=>({translations:[{locale:'en-US',value:x.en},...places.map(([k,locale])=>({locale,value:tables78[x.id][k]||x[k]}))]})
export async function link(ask,number,say=()=>{}){
  const there=await all(ask,'applications/'+number+'/leaderboards')
  for(const [i,t] of tables57.entries())if(!there.some(x=>name(x)===t.en)){
    there.push(await ask(api+'applications/'+number+'/leaderboards','POST',{scoreOrder:'LARGER_IS_BETTER',scoreMin:'0',scoreMax:String(t.max),draft:{name:words(t),sortRank:i+1,scoreFormat:{numberFormatType:'NUMERIC',numDecimalPlaces:0}}}))
    say('Ranking: '+t.pl)
  }
  const medals=await all(ask,'applications/'+number+'/achievements'),missing=awards57.filter(a=>!medals.some(x=>name(x)===a.en[0]))
  if(missing.length)throw Error('W Play Console brakuje osiągnięć ('+missing.length+'): '+missing.slice(0,5).map(a=>a.en[0]).join(', '))
  const id=(list,text)=>list.find(x=>name(x)===text).id
  return {achievements:Object.fromEntries(awards57.map(a=>[a.id,id(medals,a.en[0])])),scores:Object.fromEntries(tables57.map(t=>[t.id,id(there,t.en)]))}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [,,what,a,b]=process.argv
  if(what==='zip'){zip(a);console.log(a,awards57.length)}
  else if(what==='link'){
    const found=await link(await client(a),b,x=>console.log(x)),codes=join(root,'android/codes.properties')
    writeFileSync(join(root,'android/app/src/main/assets/games.json'),JSON.stringify(found,null,1)+'\n')
    writeFileSync(codes,readFileSync(codes,'utf8').replace(/^games\.app=.*$/m,'games.app='+b))
    console.log('Osiągnięcia: '+Object.keys(found.achievements).length+', rankingi: '+Object.keys(found.scores).length)
  }else throw Error('zip albo link')
}
