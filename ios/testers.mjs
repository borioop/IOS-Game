// Opens TestFlight for the owner of the account: node ios/testers.mjs <directory with key.json>
// Makes one internal group that gets every new build without Apple's review and
// puts the account holder in it. It can be run again at any time.
// With an address at the end it adds a friend to the outside group instead. Apple
// sends that invitation only after its beta review, which needs a contact person.
import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {client} from './send.mjs'
import {bundle,pem} from './testflight.mjs'
export const group='ONE TOUCH: testy'
export const asks=[
 ['pl','To jest wersja do App Store. Uwaga: reklamy są już prawdziwe, więc nie dotykaj ich i nie oglądaj bez potrzeby, bo Google może uznać to za nadużycie. Dopóki gry nie ma w App Store, Google może nie mieć reklamy do pokazania i gra powie wtedy, że reklama jest niedostępna. Nowe w tej paczce: gra mówi w siedmiu językach. Do angielskiego i polskiego doszły hiszpański, portugalski, niemiecki, francuski i włoski. Język zmienisz w Ustawieniach albo na pierwszym ekranie, a kariera zostaje ta sama. Jeśli znasz któryś z tych języków, napisz, co brzmi nienaturalnie dla kibica. Sprawdź, czy kariera jest na miejscu i czy zakupy działają.'],
 ['en-GB','This is the version for the App Store. Please note: the adverts are real now, so do not tap them and do not watch them without need, because Google may treat that as abuse. Until the game is in the App Store Google may have no advert to show, and the game will say so. New in this build: the game speaks seven languages. Spanish, Portuguese, German, French and Italian join English and Polish. Change the language in Settings or on the first screen; your career stays the same. If you speak one of them, tell us what does not sound natural to a football fan. Please check that your career is still there and that purchases work.']]
export async function invite(ask,app){
  const out={group:'była',tester:'był',texts:0}
  let home=(await ask('v1/apps/'+app+'/betaGroups?limit=200')).data.find(g=>g.attributes.isInternalGroup&&g.attributes.name===group)
  if(!home){home=(await ask('v1/betaGroups','POST',{data:{type:'betaGroups',attributes:{name:group,isInternalGroup:true,hasAccessToAllBuilds:true,feedbackEnabled:true},relationships:{app:{data:{type:'apps',id:app}}}}})).data;out.group='nowa'}
  const owner=(await ask('v1/users?limit=200')).data.find(u=>u.attributes.roles?.includes('ACCOUNT_HOLDER'))
  if(!owner)throw Error('Nie widzę właściciela konta')
  const {username:email,firstName,lastName}=owner.attributes,now=(await ask('v1/betaGroups/'+home.id+'/betaTesters?limit=200')).data
  if(!now.some(t=>t.attributes.email?.toLowerCase()===email.toLowerCase())){await ask('v1/betaTesters','POST',{data:{type:'betaTesters',attributes:{email,firstName,lastName},relationships:{betaGroups:{data:[{type:'betaGroups',id:home.id}]}}}});out.tester='nowy'}
  // The newest build tells the tester what to look at.
  const [build]=(await ask('v1/builds?limit=1&sort=-uploadedDate&filter[app]='+app)).data
  if(build){
    out.build=build.attributes.version+' '+build.attributes.processingState
    const known=(await ask('v1/builds/'+build.id+'/betaBuildLocalizations')).data
    for(const [locale,whatsNew] of asks){
      const old=known.find(x=>x.attributes.locale===locale)
      if(old?.attributes.whatsNew===whatsNew)continue
      if(old)await ask('v1/betaBuildLocalizations/'+old.id,'PATCH',{data:{type:'betaBuildLocalizations',id:old.id,attributes:{whatsNew}}})
      else await ask('v1/betaBuildLocalizations','POST',{data:{type:'betaBuildLocalizations',attributes:{locale,whatsNew},relationships:{build:{data:{type:'builds',id:build.id}}}}})
      out.texts++
    }
  }
  return out
}
export const outside='ONE TOUCH: znajomi'
export const about=[
 ['pl','ONE TOUCH to kariera piłkarza: od pierwszych testów w akademii po ostatni mecz. Grasz krótkie akcje jednym dotknięciem, a między meczami decydujesz o treningu, kontraktach, pieniądzach, szatni i życiu prywatnym. Gra działa bez internetu i bez konta.'],
 ['en-GB','ONE TOUCH is the career of a footballer, from the first academy trials to the last match. You play short moves with one touch, and between matches you decide about training, contracts, money, the dressing room and private life. The game works offline and without an account.']]
export async function friend(ask,app,email){
  const out={group:'była',tester:'był',texts:0}
  let home=(await ask('v1/apps/'+app+'/betaGroups?limit=200')).data.find(g=>!g.attributes.isInternalGroup&&g.attributes.name===outside)
  if(!home){home=(await ask('v1/betaGroups','POST',{data:{type:'betaGroups',attributes:{name:outside,isInternalGroup:false,publicLinkEnabled:false,feedbackEnabled:true},relationships:{app:{data:{type:'apps',id:app}}}}})).data;out.group='nowa'}
  const now=(await ask('v1/betaGroups/'+home.id+'/betaTesters?limit=200')).data
  if(!now.some(t=>t.attributes.email?.toLowerCase()===email.toLowerCase())){await ask('v1/betaTesters','POST',{data:{type:'betaTesters',attributes:{email},relationships:{betaGroups:{data:[{type:'betaGroups',id:home.id}]}}}});out.tester='nowy'}
  const known=(await ask('v1/apps/'+app+'/betaAppLocalizations')).data
  for(const [locale,description] of about)if(!known.some(x=>x.attributes.locale===locale)){await ask('v1/betaAppLocalizations','POST',{data:{type:'betaAppLocalizations',attributes:{locale,description},relationships:{app:{data:{type:'apps',id:app}}}}});out.texts++}
  return out
}
if(import.meta.url===pathToFileURL(process.argv[1]||'').href){
  const k=JSON.parse(readFileSync(join(process.argv[2],'key.json'),'utf8')),ask=client({ASC_KEY_ID:k.id,ASC_ISSUER_ID:k.issuer,ASC_KEY:pem(readFileSync(k.file,'utf8'))})
  const app=(await ask('v1/apps?limit=200&filter[bundleId]='+bundle)).data.find(x=>x.attributes.bundleId===bundle)
  if(!app)throw Error('Nie ma jeszcze aplikacji w App Store Connect')
  console.log(process.argv[3]?await friend(ask,app.id,process.argv[3]):await invite(ask,app.id))
}
