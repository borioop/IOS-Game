// Everything Google Play lets a program do for the owner:
//   node android/play.mjs <folder with google.json> page            texts and pictures of the page
//   node android/play.mjs <folder with google.json> goods           One Touch Pro and the three packs
//   node android/play.mjs <folder with google.json> safety          the form "Data safety"
//   node android/play.mjs <folder with google.json> send <app.aab> [internal|alpha|production]
//   node android/play.mjs <folder with google.json> closed <number> a version already sent, as a draft of the closed test
// The app itself, the other questions about its content and the addresses of the testers are
// given by hand in Play Console (android/GOOGLE_PLAY.md): Google has no other door for them.
import {readFileSync,existsSync} from 'node:fs'
import {join,dirname} from 'node:path'
import {pathToFileURL,fileURLToPath} from 'node:url'
import {client,app,play,again} from './google.mjs'
import {tongues,pages,title,short,full,details,pictures} from './page.mjs'
import {products} from '../ios/products.mjs'
import {declare} from './safety.mjs'
const root=join(dirname(fileURLToPath(import.meta.url)),'..'),api=play+'androidpublisher/v3/applications/'+app,up=play+'upload/androidpublisher/v3/applications/'+app

// The names from the App Store and the ones Google accepts, as in Shop.kt.
const shop=readFileSync(new URL('app/src/main/java/pl/borioop/onetouch/Shop.kt',import.meta.url),'utf8')
export const goods=products.map(p=>({...p,sku:p.type==='NON_CONSUMABLE'?shop.match(/PRO to "(\w+)"/)[1]:shop.match(RegExp('"'+p.id+'" to "(\\w+)"'))[1]}))

// Changes of the page and of the versions gather in one edit and appear together.
async function edit(ask,work){
  const {id}=await ask(api+'/edits','POST',{})
  try{
    const out=await work(id)
    await ask(api+'/edits/'+id+':commit','POST')
    return out
  }catch(e){
    await ask(api+'/edits/'+id,'DELETE').catch(()=>{})
    throw e
  }
}
export const page=(ask,say=()=>{},file=f=>readFileSync(join(root,'appstore/play',f)))=>edit(ask,async id=>{
  await ask(api+'/edits/'+id+'/details','PUT',details)
  for(const [language,text] of pages){
    await ask(api+'/edits/'+id+'/listings/'+language,'PUT',{language,title:title(text),shortDescription:short[text],fullDescription:full(text)})
    say(language)
  }
  for(const [language,lang] of tongues){
    for(const [kind,files] of Object.entries(pictures(lang)))await again(async()=>{
      await ask(api+'/edits/'+id+'/listings/'+language+'/'+kind,'DELETE')
      // The photographs behind the screens of the game were painted by a computer, and Google asks about that.
      for(const f of files)await ask(up+'/edits/'+id+'/listings/'+language+'/'+kind+'?uploadType=media&aiGeneratedState=aiGeneratedStateAiGeneratedDeveloperAttested','POST',file(f),f.endsWith('png')?'image/png':'image/jpeg')
      say(language+' '+kind+' '+files.length)
    })
  }
})
const money=(text,currencyCode)=>{const [units,rest='']=String(text).split('.');return {currencyCode,units,nanos:Number(rest.padEnd(9,'0'))}}
// The price in Poland is ours. Google works out the others from it, with the taxes and habits of each country.
export async function sell(ask,say=()=>{}){
  for(const p of goods){
    const net=(Number(p.price)/1.23).toFixed(2),r=await ask(api+'/pricing:convertRegionPrices','POST',{price:money(net,'PLN')})
    const regions=Object.values(r.convertedRegionPrices).map(x=>({regionCode:x.regionCode,availability:'AVAILABLE',price:x.regionCode==='PL'?money(p.price,'PLN'):x.price}))
    await ask(api+'/onetimeproducts/'+p.sku+'?allowMissing=true&updateMask=listings,purchaseOptions&regionsVersion.version='+encodeURIComponent(r.regionVersion.version),'PATCH',{
      packageName:app,productId:p.sku,listings:tongues.map(([languageCode,lang])=>({languageCode,title:p.words[lang][0],description:p.words[lang][1]})),
      purchaseOptions:[{purchaseOptionId:'buy',buyOption:{legacyCompatible:true},regionalPricingAndAvailabilityConfigs:regions,
        newRegionsConfig:{availability:'AVAILABLE',usdPrice:r.convertedOtherRegionsPrice.usdPrice,eurPrice:r.convertedOtherRegionsPrice.eurPrice}}]
    })
    await ask(api+'/oneTimeProducts/'+p.sku+'/purchaseOptions:batchUpdateStates','POST',{requests:[{activatePurchaseOptionRequest:{packageName:app,productId:p.sku,purchaseOptionId:'buy'}}]})
    say(p.sku+' '+p.price+' zł, krajów: '+regions.length)
  }
}
export const news={en:'Your career starts here.',pl:'Twoja kariera zaczyna się tutaj.',es:'Tu carrera empieza aquí.',pt:'Sua carreira começa aqui.',de:'Deine Karriere beginnt hier.',fr:'Ta carrière commence ici.',it:'La tua carriera comincia qui.',nl:'Je carrière begint hier.',tr:'Kariyerin burada başlıyor.',id:'Kariermu dimulai di sini.'}
const release=(code,status)=>({versionCodes:[String(code)],status,releaseNotes:tongues.map(([language,lang])=>({language,text:news[lang]}))})
export const closed=(ask,code,say=()=>{})=>edit(ask,async id=>{
  await ask(api+'/edits/'+id+'/tracks/alpha','PUT',{track:'alpha',releases:[release(code,'draft')]})
  say('Szkic testu zamkniętego: '+code)
})
// Before its first review an app takes only drafts from a program: then the owner presses
// the last button in Play Console.
export const send=async(ask,file,track='internal',say=()=>{},map)=>{
  try{return await put(ask,file,track,say,map,'completed')}catch(e){
    if(!/draft app/i.test(e.message))throw e
    say('Szkic: dokończ w Play Console')
    return put(ask,file,track,say,map,'draft')
  }
}
const put=(ask,file,track,say,map,status)=>edit(ask,async id=>{
  const {versionCode}=await ask(up+'/edits/'+id+'/bundles?uploadType=media','POST',file,'application/octet-stream')
  if(map)await ask(up+'/edits/'+id+'/apks/'+versionCode+'/deobfuscationFiles/proguard?uploadType=media','POST',map,'application/octet-stream')
  await ask(api+'/edits/'+id+'/tracks/'+track,'PUT',{track,releases:[release(versionCode,status)]})
  say('Wersja '+versionCode+' → '+track)
  return versionCode
})
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [,,dir,what,file,track]=process.argv,say=x=>console.log(x),ask=await client(dir)
  if(what==='page')await page(ask,say)
  else if(what==='goods')await sell(ask,say)
  else if(what==='safety'){await declare(ask,api);say('Formularz o danych przyjęty')}
  else if(what==='closed')await closed(ask,file,say)
  else if(what==='send'){
    const map=join(dirname(file),'mapping.txt')
    await send(ask,readFileSync(file),track,say,existsSync(map)?readFileSync(map):undefined)
  }else throw Error('page, goods, safety, closed albo send')
}
