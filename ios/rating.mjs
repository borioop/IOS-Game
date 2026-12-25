// Answers Apple's age questions in the draft of the page and sets the price to free: node ios/rating.mjs <directory with key.json>
// The reasons are in APP_STORE.md, section 3. The owner can change every answer before release.
import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {client} from './send.mjs'
import {bundle,pem} from './testflight.mjs'
const never=['contests','gamblingSimulated','gunsOrOtherWeapons','medicalOrTreatmentInformation','profanityOrCrudeHumor','sexualContentGraphicAndNudity','sexualContentOrNudity','horrorOrFearThemes','matureOrSuggestiveThemes','violenceCartoonOrFantasy','violenceRealisticProlongedGraphicOrSadistic','violenceRealistic']
const no=['gambling','lootBox','healthOrWellnessTopics','messagingAndChat','parentalControls','ageAssurance','unrestrictedWebAccess','userGeneratedContent','socialMedia','datingAndRelationships','sharedLocation']
export const answers={...Object.fromEntries(never.map(k=>[k,'NONE'])),...Object.fromEntries(no.map(k=>[k,false])),alcoholTobaccoOrDrugUseOrReferences:'INFREQUENT',advertising:true}
export async function fill(ask,app){
  const info=(await ask('v1/apps/'+app+'/appInfos')).data.find(v=>v.attributes.state==='PREPARE_FOR_SUBMISSION')
  if(!info)throw Error('Nie ma szkicu strony w App Store')
  const old=(await ask('v1/appInfos/'+info.id+'/ageRatingDeclaration')).data
  await ask('v1/ageRatingDeclarations/'+old.id,'PATCH',{data:{type:'ageRatingDeclarations',id:old.id,attributes:answers}})
  return (await ask('v1/appInfos/'+info.id)).data.attributes
}
// The game itself costs nothing; Poland is the country the other prices are worked out from.
export async function free(ask,app){
  const link=(type,id)=>({data:{type,id}}),point=(await ask('v1/apps/'+app+'/appPricePoints?filter[territory]=POL&limit=200')).data.find(x=>Number(x.attributes.customerPrice)===0)
  await ask('v1/appPriceSchedules','POST',{data:{type:'appPriceSchedules',relationships:{app:link('apps',app),baseTerritory:link('territories','POL'),manualPrices:{data:[{type:'appPrices',id:'${price}'}]}}},
    included:[{type:'appPrices',id:'${price}',attributes:{startDate:null},relationships:{appPricePoint:link('appPricePoints',point.id)}}]})
  return Number(point.attributes.customerPrice)
}
if(import.meta.url===pathToFileURL(process.argv[1]||'').href){
  const k=JSON.parse(readFileSync(join(process.argv[2],'key.json'),'utf8')),ask=client({ASC_KEY_ID:k.id,ASC_ISSUER_ID:k.issuer,ASC_KEY:pem(readFileSync(k.file,'utf8'))})
  const app=(await ask('v1/apps?limit=200&filter[bundleId]='+bundle)).data.find(x=>x.attributes.bundleId===bundle)
  if(!app)throw Error('Nie ma jeszcze aplikacji w App Store Connect')
  console.log(await fill(ask,app.id));console.log('cena',await free(ask,app.id))
}
