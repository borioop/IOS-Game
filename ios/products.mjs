// Creates the four purchases of the game in App Store Connect as drafts:
// node ios/products.mjs <directory with key.json>
// Nothing is sent for review and nobody can pay before the owner signs the agreement for paid
// apps. It can be run again: what is there stays, texts are set anew.
import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {join,dirname} from 'node:path'
import {pathToFileURL,fileURLToPath} from 'node:url'
import {client} from './send.mjs'
import {bundle,pem} from './testflight.mjs'
const link=(type,id)=>({data:{type,id}}),root=join(dirname(fileURLToPath(import.meta.url)),'..')
// The languages of the game. The name has room for 30 letters at Apple, the text for 45.
export const tongues=['pl','en','es','pt','de','fr','it','nl','tr','id']
const pro={pl:'Podwójna wypłata, drugi trening, bez reklam',en:'Double pay, a second training, no adverts',es:'Sueldo doble, segundo entreno, sin anuncios',pt:'Salário dobrado, treino extra, sem anúncios',
  de:'Doppeltes Gehalt, 2. Training, keine Werbung',fr:'Salaire doublé, 2e entraînement, sans pub',it:'Stipendio doppio, più allenamento, zero spot',
  nl:'Dubbel salaris, extra training, geen reclame',tr:'Çift maaş, ikinci antrenman, reklam yok',id:'Gaji ganda, latihan kedua, tanpa iklan'}
const cash={pl:'Pieniądze do gry na buty, sztab i styl życia',en:'Game money for boots, staff and lifestyle',es:'Dinero del juego para botas, equipo y vida',pt:'Dinheiro do jogo: chuteiras, equipe e vida',
  de:'Spielgeld für Schuhe, Team und Lebensstil',fr:'Argent du jeu : crampons, staff, style de vie',it:'Denaro di gioco: scarpini, staff, stile vita',
  nl:'Speelgeld voor schoenen, team en levensstijl',tr:'Krampon, ekip ve yaşam için oyun parası',id:'Uang game untuk sepatu, tim, dan gaya hidup'}
const wages={pl:'pensji',en:'match wages',es:'sueldos',pt:'salários',de:'Gehälter',fr:'salaires',it:'stipendi',nl:'salarissen',tr:'maaş'}
const said=f=>Object.fromEntries(tongues.map(l=>[l,f(l)])),pack=n=>said(l=>[l==='id'?'Gaji '+n+' laga':n+' '+wages[l],cash[l]])
// Language of the game → its places in App Store Connect.
export const places=[['pl','pl'],['en-GB','en'],['en-US','en'],['es-ES','es'],['es-MX','es'],['pt-BR','pt'],['de-DE','de'],['fr-FR','fr'],['it','it'],['nl-NL','nl'],['tr','tr'],['id','id']]
// The words stand apart: the Indonesian language is called "id", like the name of a product.
export const products=[
  {id:bundle+'.pro',type:'NON_CONSUMABLE',price:'9.99',words:said(l=>['One Touch Pro',pro[l]])},
  {id:bundle+'.pensje10',type:'CONSUMABLE',price:'4.99',words:pack(30)},
  {id:bundle+'.pensje40',type:'CONSUMABLE',price:'14.99',words:pack(120)},
  {id:bundle+'.pensje120',type:'CONSUMABLE',price:'29.99',words:pack(360)}
]
const note='Tap the amount of money at the top of the screen to open the account page with all purchases. No sign-in is needed. Money is used only inside the career and cannot be exchanged for anything real.'
// Name and text in every language. What is already the same is left alone, because Apple
// refuses any change of a product that waits in a submission.
export async function say78(ask,p,id){
  const of=link('inAppPurchases',id),old=(await ask('v2/inAppPurchases/'+id+'/inAppPurchaseLocalizations?limit=50')).data;let changed=0
  for(const [locale,lang] of places){
    const [name,description]=p.words[lang],x=old.find(o=>o.attributes.locale===locale)
    if(x?.attributes.name===name&&x.attributes.description===description)continue
    if(x)await ask('v1/inAppPurchaseLocalizations/'+x.id,'PATCH',{data:{type:'inAppPurchaseLocalizations',id:x.id,attributes:{name,description}}})
    else await ask('v1/inAppPurchaseLocalizations','POST',{data:{type:'inAppPurchaseLocalizations',attributes:{locale,name,description},relationships:{inAppPurchaseV2:of}}})
    changed++
  }
  return changed
}
export async function fill(ask,app,send=fetch,say=()=>{}){
  const there=(await ask('v1/apps/'+app+'/inAppPurchasesV2?limit=50')).data,out=[]
  const lands=(await ask('v1/territories?limit=200')).data.map(t=>({type:'territories',id:t.id}))
  const picture=readFileSync(join(root,'appstore/konto.png'))
  for(const p of products){
    const it=there.find(x=>x.attributes.productId===p.id)||(await ask('v2/inAppPurchases','POST',{data:{type:'inAppPurchases',attributes:{name:p.words.en[0],productId:p.id,inAppPurchaseType:p.type,reviewNote:note,familySharable:false},relationships:{app:link('apps',app)}}})).data
    const of=link('inAppPurchases',it.id)
    await say78(ask,p,it.id)
    const point=(await ask('v2/inAppPurchases/'+it.id+'/pricePoints?filter[territory]=POL&limit=8000')).data.find(x=>Number(x.attributes.customerPrice)===Number(p.price))
    if(!point)throw Error('Apple nie ma ceny '+p.price+' zł')
    await ask('v1/inAppPurchasePriceSchedules','POST',{data:{type:'inAppPurchasePriceSchedules',relationships:{inAppPurchase:of,baseTerritory:link('territories','POL'),manualPrices:{data:[{type:'inAppPurchasePrices',id:'${price}'}]}}},
      included:[{type:'inAppPurchasePrices',id:'${price}',attributes:{startDate:null},relationships:{inAppPurchaseV2:of,inAppPurchasePricePoint:link('inAppPurchasePricePoints',point.id)}}]})
    await ask('v1/inAppPurchaseAvailabilities','POST',{data:{type:'inAppPurchaseAvailabilities',attributes:{availableInNewTerritories:true},relationships:{inAppPurchase:of,availableTerritories:{data:lands}}}})
    // One picture for the reviewer. It is not shown in the App Store.
    // An older picture gives way to the present one.
    const seen=await ask('v2/inAppPurchases/'+it.id+'/appStoreReviewScreenshot').catch(()=>null),sum=createHash('md5').update(picture).digest('hex')
    if(seen?.data&&seen.data.attributes?.sourceFileChecksum!==sum)await ask('v1/inAppPurchaseAppStoreReviewScreenshots/'+seen.data.id,'DELETE')
    if(seen?.data?.attributes?.sourceFileChecksum!==sum){
      const {data}=await ask('v1/inAppPurchaseAppStoreReviewScreenshots','POST',{data:{type:'inAppPurchaseAppStoreReviewScreenshots',attributes:{fileName:'konto.png',fileSize:picture.length},relationships:{inAppPurchaseV2:of}}})
      for(const o of data.attributes.uploadOperations){
        const r=await send(o.url,{method:o.method,headers:Object.fromEntries((o.requestHeaders||[]).map(h=>[h.name,h.value])),body:picture.subarray(o.offset,o.offset+o.length)})
        if(!r.ok)throw Error('Zdjęcie: '+r.status+' '+new URL(o.url).host)
      }
      await ask('v1/inAppPurchaseAppStoreReviewScreenshots/'+data.id,'PATCH',{data:{type:'inAppPurchaseAppStoreReviewScreenshots',id:data.id,attributes:{uploaded:true,sourceFileChecksum:sum}}})
    }
    const now=(await ask('v2/inAppPurchases/'+it.id)).data.attributes.state
    say(p.id+' · '+p.price+' zł · '+now);out.push([p.id,now])
  }
  return out
}
if(import.meta.url===pathToFileURL(process.argv[1]||'').href){
  const k=JSON.parse(readFileSync(join(process.argv[2],'key.json'),'utf8')),ask=client({ASC_KEY_ID:k.id,ASC_ISSUER_ID:k.issuer,ASC_KEY:pem(readFileSync(k.file,'utf8'))})
  const app=(await ask('v1/apps?limit=200&filter[bundleId]='+bundle)).data.find(x=>x.attributes.bundleId===bundle)
  if(!app)throw Error('Nie ma jeszcze aplikacji w App Store Connect')
  await fill(ask,app.id,fetch,x=>console.log(x))
}
