// Fills the draft of the App Store page: node ios/store.mjs <directory with key.json>
// Texts come from APP_STORE.md, pictures from appstore/zrzuty. Nothing is sent for
// review. It can be run again: texts are set anew, pictures already there stay.
import {createHash} from 'node:crypto'
import {readFileSync,readdirSync} from 'node:fs'
import {join,dirname} from 'node:path'
import {pathToFileURL,fileURLToPath} from 'node:url'
import {client} from './send.mjs'
import {bundle,pem} from './testflight.mjs'
const link=(type,id)=>({data:{type,id}}),root=join(dirname(fileURLToPath(import.meta.url)),'..')
// Ten real screens in the order the owner chose on 30 December 2026.
export const ten=['01','02','03','04','05','06','07','08','09','10']
export const sizes=[['APP_IPHONE_67','appstore/zrzuty/telefon/'],['APP_IPAD_PRO_3GEN_129','appstore/zrzuty/ipad/'],['APP_IPHONE_DUO','appstore/zrzuty/duo/']]
export function texts(md=readFileSync(join(root,'ios/APP_STORE.md'),'utf8')){
  const row=n=>md.match(new RegExp('^\\| '+n+' [^|]*\\|([^|]+)\\|([^|]+)\\|','m')).slice(1).map(x=>x.trim())
  // A title in bold, then the Polish quote and the English one.
  const quotes=t=>md.split('**'+t)[1].split('\n\n').filter(x=>x.startsWith('>')).slice(0,2).map(x=>x.split('\n').map(l=>l.replace(/^> ?/,'')).join('\n').trim())
  const [names,sub,keys,promo,about]=[row('Nazwa'),row('Podtytuł'),row('Słowa kluczowe'),quotes('Tekst promocyjny'),quotes('Opis')]
  return ['pl','en-GB'].map((locale,i)=>({locale,name:names[i],subtitle:sub[i],keywords:keys[i],promotionalText:promo[i],description:about[i]}))
}
const local=(ask,path,type,parent,id)=>async(locale,attributes)=>{
  const old=(await ask(path)).data.find(x=>x.attributes.locale===locale)
  if(old)return (await ask('v1/'+type+'/'+old.id,'PATCH',{data:{type,id:old.id,attributes}})).data?.id||old.id
  return (await ask('v1/'+type,'POST',{data:{type,attributes:{locale,...attributes},relationships:{[parent]:link(parent+'s',id)}}})).data.id
}
export async function pictures(ask,place,locale,send,say){
  const lang=locale.slice(0,2);let added=0
  const sets=(await ask('v1/appStoreVersionLocalizations/'+place+'/appScreenshotSets?limit=50')).data
  for(const [type,folder] of sizes){
    let set=sets.find(x=>x.attributes.screenshotDisplayType===type)?.id
    if(!set)set=(await ask('v1/appScreenshotSets','POST',{data:{type:'appScreenshotSets',attributes:{screenshotDisplayType:type},relationships:{appStoreVersionLocalization:link('appStoreVersionLocalizations',place)}}})).data.id
    const all=(await ask('v1/appScreenshotSets/'+set+'/appScreenshots?limit=50')).data,ours=new Set(readdirSync(join(root,folder,lang))),order=[]
    // A set holds ten at the most: the pictures of an earlier choice leave first.
    const there=[];for(const x of all)if(ours.has(x.attributes.fileName))there.push(x);else await ask('v1/appScreenshots/'+x.id,'DELETE')
    for(const n of ten){
      const file=readdirSync(join(root,folder,lang)).find(f=>f.startsWith(n+'-')),old=there.find(x=>x.attributes.fileName===file),bytes=readFileSync(join(root,folder,lang,file)),sum=createHash('md5').update(bytes).digest('hex')
      // The same name with another picture inside gives way to the present one.
      if(old&&['COMPLETE','UPLOAD_COMPLETE'].includes(old.attributes.assetDeliveryState?.state)&&(old.attributes.sourceFileChecksum??sum)===sum){order.push(old.id);continue}
      if(old)await ask('v1/appScreenshots/'+old.id,'DELETE')
      const {data}=await ask('v1/appScreenshots','POST',{data:{type:'appScreenshots',attributes:{fileName:file,fileSize:bytes.length},relationships:{appScreenshotSet:link('appScreenshotSets',set)}}})
      for(const o of data.attributes.uploadOperations){
        const r=await send(o.url,{method:o.method,headers:Object.fromEntries((o.requestHeaders||[]).map(h=>[h.name,h.value])),body:bytes.subarray(o.offset,o.offset+o.length)})
        if(!r.ok)throw Error('Plakat '+file+': '+r.status+' '+new URL(o.url).host)
      }
      await ask('v1/appScreenshots/'+data.id,'PATCH',{data:{type:'appScreenshots',id:data.id,attributes:{uploaded:true,sourceFileChecksum:sum}}})
      order.push(data.id);added++;say(locale+' '+type+' '+file)
    }
    // Apple refuses even the same order once the version waits in a submission.
    if(order.join()!==there.map(x=>x.id).join())await ask('v1/appScreenshotSets/'+set+'/relationships/appScreenshots','PATCH',{data:order.map(id=>({type:'appScreenshots',id}))})
  }
  return added
}
// The draft keeps its page open to changes also once it lies in a submission not yet sent.
const open=s=>['PREPARE_FOR_SUBMISSION','READY_FOR_REVIEW','DEVELOPER_REJECTED','REJECTED','METADATA_REJECTED'].includes(s)
export async function fill(ask,app,send=fetch,say=()=>{}){
  const version=(await ask('v1/apps/'+app+'/appStoreVersions?limit=10')).data.find(v=>open(v.attributes.appVersionState))
  const info=(await ask('v1/apps/'+app+'/appInfos')).data.find(v=>open(v.attributes.state))
  if(!version||!info)throw Error('Nie ma szkicu strony w App Store')
  await ask('v1/appInfos/'+info.id,'PATCH',{data:{type:'appInfos',id:info.id,relationships:{primaryCategory:link('appCategories','GAMES'),primarySubcategoryOne:link('appCategories','GAMES_SPORTS'),primarySubcategoryTwo:link('appCategories','GAMES_SIMULATION')}}})
  let added=0
  for(const t of texts()){
    await local(ask,'v1/appInfos/'+info.id+'/appInfoLocalizations','appInfoLocalizations','appInfo',info.id)(t.locale,{name:t.name,subtitle:t.subtitle})
    const place=await local(ask,'v1/appStoreVersions/'+version.id+'/appStoreVersionLocalizations','appStoreVersionLocalizations','appStoreVersion',version.id)(t.locale,{description:t.description,keywords:t.keywords,promotionalText:t.promotionalText})
    say(t.locale+' teksty');added+=await pictures(ask,place,t.locale,send,say)
  }
  return{version:version.attributes.versionString,pictures:added}
}
if(import.meta.url===pathToFileURL(process.argv[1]||'').href){
  const k=JSON.parse(readFileSync(join(process.argv[2],'key.json'),'utf8')),ask=client({ASC_KEY_ID:k.id,ASC_ISSUER_ID:k.issuer,ASC_KEY:pem(readFileSync(k.file,'utf8'))})
  const app=(await ask('v1/apps?limit=200&filter[bundleId]='+bundle)).data.find(x=>x.attributes.bundleId===bundle)
  if(!app)throw Error('Nie ma jeszcze aplikacji w App Store Connect')
  console.log(await fill(ask,app.id,fetch,x=>console.log(x)))
}
