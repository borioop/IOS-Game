// Enters the achievements and the leaderboards of the game at Apple:
// node ios/center.mjs <directory with key.json>
// It can be run again at any time: what is already there stays, what is missing is
// added. The list lives in center57.mjs, the pictures in appstore/gamecenter.
import {readFileSync} from 'node:fs'
import {join,dirname} from 'node:path'
import {pathToFileURL,fileURLToPath} from 'node:url'
import {client} from './send.mjs'
import {bundle,pem} from './testflight.mjs'
import {awards57,tables57} from '../center57.mjs'
import {awards78,tables78} from '../center78.mjs'
const link=(type,id)=>({data:{type,id}}),root=join(dirname(fileURLToPath(import.meta.url)),'..')
export const locales=[['pl','pl'],['en-GB','en'],['es-ES','es'],['pt-BR','pt'],['de-DE','de'],['fr-FR','fr'],['it','it'],['nl-NL','nl'],['tr','tr'],['id','id']]
// Name and text of an achievement, name of a leaderboard, in one language.
export const award=(a,k)=>awards78[a.id][k]||a[k]
export const table=(t,k)=>tables78[t.id][k]||t[k]
const picture=id=>readFileSync(join(root,'appstore/gamecenter',id.replace('ot.','').replaceAll('_','-')+'.jpg'))
async function all(ask,path){
  const list=[];let next=path
  while(next){const r=await ask(next);list.push(...r.data);next=r.links?.next?.replace(/^https:\/\/[^/]+\//,'')}
  return list
}
const missing=e=>e.status===404
export async function detail(ask,app){
  const now=await ask('v1/apps/'+app+'/gameCenterDetail').catch(e=>{if(missing(e))return{};throw e})
  return now.data?.id||(await ask('v1/gameCenterDetails','POST',{data:{type:'gameCenterDetails',relationships:{app:link('apps',app)}}})).data.id
}
// A new entry always comes with its first version: Apple's names hang on the version.
const entry=(kind,attributes,home)=>({data:{type:kind+'s',attributes,relationships:{gameCenterDetail:link('gameCenterDetails',home),versions:{data:[{type:kind+'Versions',id:'${new}'}]}}},included:[{type:kind+'Versions',id:'${new}'}]})
async function names(ask,kind,id,text,call){
  const version=(await all(ask,'v2/'+kind+'s/'+id+'/versions?limit=10'))[0].id
  const known=await all(ask,'v2/'+kind+'Versions/'+version+'/localizations?limit=50')
  let added=0
  for(const [locale,key] of locales){
    let there=known.find(x=>x.attributes.locale===locale)
    if(!there){there=(await ask('v2/'+kind+'Localizations','POST',{data:{type:kind+'Localizations',attributes:{locale,...text(key)},relationships:{version:link(kind+'Versions',version)}}})).data;added++}
    if(call)await call(there.id)
  }
  return added
}
async function image(ask,place,id,send){
  const now=await ask('v2/gameCenterAchievementLocalizations/'+place+'/image').catch(e=>{if(missing(e))return{};throw e})
  const state=now.data?.attributes?.assetDeliveryState?.state
  if(state==='COMPLETE'||state==='UPLOAD_COMPLETE')return
  if(now.data)await ask('v2/gameCenterAchievementImages/'+now.data.id,'DELETE')
  const bytes=picture(id),{data}=await ask('v2/gameCenterAchievementImages','POST',{data:{type:'gameCenterAchievementImages',attributes:{fileSize:bytes.length,fileName:id+'.jpg'},relationships:{localization:link('gameCenterAchievementLocalizations',place)}}})
  for(const o of data.attributes.uploadOperations){
    const r=await send(o.url,{method:o.method,headers:Object.fromEntries((o.requestHeaders||[]).map(h=>[h.name,h.value])),body:bytes.subarray(o.offset,o.offset+o.length)})
    if(!r.ok)throw Error('Obrazek '+id+': '+r.status+' '+new URL(o.url).host)
  }
  await ask('v2/gameCenterAchievementImages/'+data.id,'PATCH',{data:{type:'gameCenterAchievementImages',id:data.id,attributes:{uploaded:true}}})
}
// Four at a time: every achievement carries a picture in every language. After a refusal
// nothing new starts, and the ones under way are finished first.
async function each(list,work){
  const q=[...list],ends=await Promise.allSettled(Array.from({length:4},async()=>{while(q.length)try{await work(q.shift())}catch(e){q.length=0;throw e}}))
  const bad=ends.find(e=>e.status==='rejected');if(bad)throw bad.reason
}
export async function register(ask,app,send=fetch,say=()=>{}){
  const home=await detail(ask,app),out={awards:0,tables:0,names:0}
  const old=new Map((await all(ask,'v1/gameCenterDetails/'+home+'/gameCenterAchievementsV2?limit=200')).map(x=>[x.attributes.vendorIdentifier,x.id]))
  await each(awards57,async a=>{
    let id=old.get(a.id)
    if(!id){id=(await ask('v2/gameCenterAchievements','POST',entry('gameCenterAchievement',{referenceName:a.en[0],vendorIdentifier:a.id,points:a.points,showBeforeEarned:true,repeatable:false},home))).data.id;out.awards++}
    await names(ask,'gameCenterAchievement',id,k=>({name:award(a,k)[0],beforeEarnedDescription:award(a,k)[1],afterEarnedDescription:award(a,k)[1]}),place=>image(ask,place,a.id,send)).then(n=>{out.names+=n})
    say(a.id)
  })
  const tables=new Map((await all(ask,'v1/gameCenterDetails/'+home+'/gameCenterLeaderboardsV2?limit=200')).map(x=>[x.attributes.vendorIdentifier,x.id]))
  for(const t of tables57){
    let id=tables.get(t.id)
    if(!id){id=(await ask('v2/gameCenterLeaderboards','POST',entry('gameCenterLeaderboard',{defaultFormatter:'INTEGER',referenceName:t.en,vendorIdentifier:t.id,submissionType:'BEST_SCORE',scoreSortType:'DESC',scoreRangeStart:'0',scoreRangeEnd:String(t.max)},home))).data.id;out.tables++}
    out.names+=await names(ask,'gameCenterLeaderboard',id,k=>({name:table(t,k)}))
    say(t.id)
  }
  return out
}
if(import.meta.url===pathToFileURL(process.argv[1]||'').href){
  const k=JSON.parse(readFileSync(join(process.argv[2],'key.json'),'utf8')),ask=client({ASC_KEY_ID:k.id,ASC_ISSUER_ID:k.issuer,ASC_KEY:pem(readFileSync(k.file,'utf8'))})
  const app=(await ask('v1/apps?limit=200&filter[bundleId]='+bundle)).data.find(x=>x.attributes.bundleId===bundle)
  if(!app)throw Error('Nie ma jeszcze aplikacji w App Store Connect')
  console.log(await register(ask,app.id,fetch,x=>console.log(x)))
}
