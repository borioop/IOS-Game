// Opens TestFlight for the owner of the account: node ios/testers.mjs <directory with key.json>
// Makes one internal group that gets every new build without Apple's review and
// puts the account holder in it. It can be run again at any time.
import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {client} from './send.mjs'
import {bundle,pem} from './testflight.mjs'
export const group='ONE TOUCH: testy'
export const asks=[
 ['pl','Zagraj kilka meczów. Sprawdź, czy nic nie chowa się pod wycięciem i paskiem na dole, czy dźwięk i wibracje działają, czy gra jest płynna i czy po zamknięciu w trakcie meczu wszystko wraca. Napisz też, czy jest za łatwo, czy za trudno.'],
 ['en-GB','Play a few matches. Check that nothing hides under the notch or the bar at the bottom, that sound and vibration work, that the game runs smoothly and that it comes back after you close it in the middle of a match. Tell us if it is too easy or too hard.']]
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
if(import.meta.url===pathToFileURL(process.argv[1]||'').href){
  const k=JSON.parse(readFileSync(join(process.argv[2],'key.json'),'utf8')),ask=client({ASC_KEY_ID:k.id,ASC_ISSUER_ID:k.issuer,ASC_KEY:pem(readFileSync(k.file,'utf8'))})
  const app=(await ask('v1/apps?limit=200&filter[bundleId]='+bundle)).data.find(x=>x.attributes.bundleId===bundle)
  if(!app)throw Error('Nie ma jeszcze aplikacji w App Store Connect')
  console.log(await invite(ask,app.id))
}
