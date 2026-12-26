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
 ['pl','Nowe w tej wersji: wolny wieczór ma trzy jasne wybory: bliscy, drużyna albo nauka. Strzał i podanie to teraz jedno kopnięcie: ta sama siła, ten sam lot, a dotknięcie pod piłką robi podcinkę także na bramkę. Trybuny śpiewają inaczej w derbach, w finale, na wyjeździe i przy pustych miejscach. Dobry mecz nie obniża już zaufania drużyny i kibiców. Sam wybierasz styl osobowości, gdy masz kilka mocnych. Gra wypełnia ekran iPada. Zagraj choć pół sezonu i napisz, czy celowanie jest jasne i czy dźwięk się nie zacina.'],
 ['en-GB','New in this version: a free evening has three clear choices: loved ones, the team or studies. A shot and a pass are now one kick: the same force, the same flight, and a touch under the ball chips it at the goal too. The stands sing differently in a derby, in a final, away from home and in a half-empty ground. A good match no longer lowers the trust of the team and the fans. You pick your personality style when several are strong. The game fills the screen of an iPad. Play at least half a season and tell us whether aiming is clear and the sound never stutters.']]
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
