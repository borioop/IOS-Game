import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {register,locales,award,table} from './center.mjs'
import {awards57,tables57} from '../center57.mjs'
// App Store Connect in memory: it keeps what was entered and refuses doubles.
function apple(){
  const db={detail:null,items:[],versions:[],names:[],images:[]},sent=[];let n=0
  const ask=async(path,method='GET',body)=>{
    const [p]=path.split('?'),d=body?.data,none=()=>{throw Object.assign(Error('404 '+p),{status:404})}
    if(method==='GET'){
      if(p==='v1/apps/A/gameCenterDetail')return db.detail?{data:db.detail}:none()
      if(/gameCenter(Achievement|Leaderboard)sV2$/.test(p)){const kind=/Achievement/.test(p)?'gameCenterAchievements':'gameCenterLeaderboards';return{data:db.items.filter(x=>x.type===kind)}}
      if(p.endsWith('/versions'))return{data:db.versions.filter(x=>x.of===p.split('/')[2])}
      if(p.endsWith('/localizations'))return{data:db.names.filter(x=>x.of===p.split('/')[2])}
      if(p.endsWith('/image')){const i=db.images.find(x=>x.of===p.split('/')[2]);return i?{data:i}:none()}
    }
    if(method==='POST'){
      const id=String(++n)
      if(p==='v1/gameCenterDetails')return{data:db.detail={id,type:d.type}}
      if(/^v2\/gameCenter(Achievement|Leaderboard)s$/.test(p)){
        assert.ok(!db.items.some(x=>x.attributes.vendorIdentifier===d.attributes.vendorIdentifier));assert.equal(body.included[0].id,d.relationships.versions.data[0].id)
        db.versions.push({id:'v'+id,of:id});const x={id,type:d.type,attributes:d.attributes};db.items.push(x);return{data:x}}
      if(p.endsWith('Localizations')){const x={id,of:d.relationships.version.data.id,attributes:d.attributes};db.names.push(x);return{data:x}}
      if(p.endsWith('Images')){const x={id,of:d.relationships.localization.data.id,attributes:{...d.attributes,uploadOperations:[{method:'PUT',url:'https://up.example/'+id,offset:0,length:d.attributes.fileSize,requestHeaders:[]}]}};db.images.push(x);return{data:x}}
    }
    if(method==='PATCH'){const i=db.images.find(x=>x.id===d.id);assert.ok(d.attributes.uploaded);i.attributes.assetDeliveryState={state:'COMPLETE'};return{data:i}}
    if(method==='DELETE'){db.images=db.images.filter(x=>x.id!==p.split('/').at(-1));return{}}
    throw Error(method+' '+p)
  }
  return{db,ask,sent,send:async(url,o)=>{sent.push(o.body.length);return{ok:true}}}
}
test('Game Center: every achievement and table is entered once, in two languages, with a picture',async()=>{
  const a=apple(),first=await register(a.ask,'A',a.send)
  assert.deepEqual(first,{awards:44,tables:4,names:480});assert.equal(a.db.images.length,440);assert.equal(a.sent.length,440)
  assert.equal(a.db.items.filter(x=>x.type==='gameCenterAchievements').reduce((s,x)=>s+x.attributes.points,0),1000)
  assert.deepEqual([...new Set(a.db.names.map(x=>x.attributes.locale))],locales.map(l=>l[0]))
  assert.deepEqual(await register(a.ask,'A',a.send),{awards:0,tables:0,names:0});assert.equal(a.sent.length,440)
})
test('Game Center: a run cut short is finished by the next one',async()=>{
  const a=apple();let left=30
  await assert.rejects(register(a.ask,'A',async(u,o)=>{if(!left--)throw Error('sieć');return a.send(u,o)}))
  const rest=await register(a.ask,'A',a.send)
  assert.equal(a.db.items.length,48);assert.equal(a.db.names.length,480);assert.ok(a.db.images.length===440&&a.db.images.every(i=>i.attributes.assetDeliveryState?.state==='COMPLETE'));assert.ok(rest.awards<44)
})
test('Game Center: 44 different pictures, 1024 by 1024, and texts that fit',()=>{
  const dir=new URL('../appstore/gamecenter/',import.meta.url),files=readdirSync(dir).filter(f=>f.endsWith('.jpg'))
  assert.deepEqual(files.map(f=>'ot.'+f.slice(0,-4).replaceAll('-','_')).sort(),awards57.map(a=>a.id).sort())
  assert.equal(new Set(files.map(f=>createHash('md5').update(readFileSync(new URL(f,dir))).digest('hex'))).size,44)
  for(const f of files){const b=readFileSync(new URL(f,dir));let i=2;while(b[i+1]<0xc0||b[i+1]>0xc2)i+=2+b.readUInt16BE(i+2);assert.deepEqual([b.readUInt16BE(i+5),b.readUInt16BE(i+7),b[i+9]],[1024,1024,3],f)}
  for(const a of awards57)for(const [,k] of locales){const [name,text]=award(a,k);assert.ok(name.length<=30,name);assert.ok(text.length<=100&&/\.$/.test(text),text)}
  for(const [,k] of locales){assert.equal(new Set(awards57.map(a=>award(a,k)[0])).size,awards57.length,k);for(const t of tables57)assert.ok(table(t,k),k+' '+t.id)}
  for(const t of tables57)assert.ok(t.pl.length<=30&&t.en.length<=30)
})
test('TestFlight: one internal group with the owner, asked for once',async()=>{
  const {invite,asks}=await import('./testers.mjs'),db={groups:[],testers:[],texts:[]},ask=async(path,method='GET',body)=>{
    const [p]=path.split('?'),d=body?.data
    if(method==='GET')return{data:p.endsWith('/betaGroups')?db.groups:p==='v1/users'?[{attributes:{roles:['DEVELOPER'],username:'b@x'}},{attributes:{roles:['ACCOUNT_HOLDER','ADMIN'],username:'A@x',firstName:'A',lastName:'B'}}]:p.endsWith('/betaTesters')?db.testers:p==='v1/builds'?[{id:'B',attributes:{version:'60.1.1',processingState:'VALID'}}]:db.texts}
    if(method==='POST'&&p==='v1/betaGroups'){db.groups.push({id:'G',attributes:d.attributes});return{data:db.groups[0]}}
    if(method==='POST'&&p==='v1/betaTesters'){db.testers.push({id:'T',attributes:{email:d.attributes.email.toLowerCase()}});return{}}
    if(method==='POST'){db.texts.push({id:String(db.texts.length),attributes:d.attributes});return{}}
    throw Error(method+p)
  }
  assert.deepEqual(await invite(ask,'A'),{group:'nowa',tester:'nowy',texts:2,build:'60.1.1 VALID'})
  assert.deepEqual(await invite(ask,'A'),{group:'była',tester:'był',texts:0,build:'60.1.1 VALID'})
  assert.ok(db.groups[0].attributes.isInternalGroup&&asks.every(a=>a[1].length<4000))
})
test('every name for Apple has only letters, digits, underscores and full stops',()=>{
  for(const x of [...awards57,...tables57])assert.match(x.id,/^[A-Za-z0-9_.]{1,100}$/)
  assert.equal(new Set(awards57.map(a=>a.id)).size,awards57.length)
})
test('TestFlight: a friend goes to the outside group, asked for once',async()=>{
  const {friend,about}=await import('./testers.mjs'),db={groups:[{id:'I',attributes:{isInternalGroup:true,name:'ONE TOUCH: znajomi'}}],testers:[],texts:[]},ask=async(path,method='GET',body)=>{
    const [p]=path.split('?'),d=body?.data
    if(method==='GET')return{data:p.endsWith('/betaGroups')?db.groups:p.endsWith('/betaTesters')?db.testers:db.texts}
    if(p==='v1/betaGroups'){const x={id:'E',attributes:d.attributes};db.groups.push(x);return{data:x}}
    const list=p==='v1/betaTesters'?db.testers:db.texts;list.push({id:String(list.length),attributes:d.attributes,home:d.relationships.betaGroups?.data[0].id});return{}
  }
  assert.deepEqual(await friend(ask,'A','f@example.com'),{group:'nowa',tester:'nowy',texts:2})
  assert.deepEqual(await friend(ask,'A','F@example.com'),{group:'była',tester:'był',texts:0})
  assert.equal(db.testers[0].home,'E');assert.equal(db.groups[1].attributes.isInternalGroup,false);assert.ok(about.every(a=>a[1].length<4000))
})
test('App Store: four purchases as drafts, prices from the Polish list, a second run adds nothing twice',async()=>{
 const {fill,products}=await import('./products.mjs'),{packs63,proId63}=await import('../shop63.mjs')
 assert.deepEqual(products.map(p=>p.id),[proId63,...packs63.map(p=>p.id)])
 for(const p of products)for(const [name,text] of [p.words.pl,p.words.en])assert.ok(name.length<=30&&text.length<=45,name+' '+text.length)
 const made=[],log=[]
 const ask=async(path,method='GET',body)=>{
  log.push(method+' '+path.split('?')[0].replace(/\/\d+/g,'/N'))
  if(path.startsWith('v1/apps/7/inApp'))return {data:made}
  if(path.startsWith('v1/territories'))return {data:[{id:'POL'},{id:'GBR'}]}
  if(method==='POST'&&path==='v2/inAppPurchases'){const x={id:String(made.length+1),attributes:{...body.data.attributes,state:'MISSING_METADATA'},texts:[]};made.push(x);return {data:x}}
  const of=made[Number(path.match(/inAppPurchases\/(\d+)/)?.[1])-1]
  if(path.includes('/inAppPurchaseLocalizations?'))return {data:of.texts}
  if(path.includes('/pricePoints'))return {data:[['a','4.99'],['b','14.99'],['c','29.99'],['d','9.99']].map(([id,customerPrice])=>({id,attributes:{customerPrice}}))}
  if(path.endsWith('/appStoreReviewScreenshot'))return {data:of.shot||null}
  if(path==='v1/inAppPurchaseLocalizations'){made[Number(body.data.relationships.inAppPurchaseV2.data.id)-1].texts.push({id:'t'+log.length,attributes:body.data.attributes});return {data:{id:'t'}}}
  if(path==='v1/inAppPurchaseAppStoreReviewScreenshots'){made[Number(body.data.relationships.inAppPurchaseV2.data.id)-1].shot={id:'s'+body.data.relationships.inAppPurchaseV2.data.id,attributes:{}};return {data:{id:'s'+body.data.relationships.inAppPurchaseV2.data.id,attributes:{uploadOperations:[{url:'https://x.test/a',method:'PUT',offset:0,length:10,requestHeaders:[]}]}}}}
  if(method==='PATCH'&&path.includes('ReviewScreenshots/')){made[Number(path.at(-1))-1].shot.attributes.sourceFileChecksum=body.data.attributes.sourceFileChecksum;return {}}
  return {data:of||{id:'1',attributes:{}}}
 }
 let sent=0;const send=async()=>{sent++;return {ok:true}}
 await fill(ask,'7',send);assert.equal(made.length,4);assert.equal(sent,4);assert.ok(made.every(x=>x.texts.length===12))
 await fill(ask,'7',send);assert.equal(made.length,4);assert.equal(sent,4);assert.ok(made.every(x=>x.texts.length===12))
 assert.ok(!log.some(l=>/ubmission|DELETE/.test(l)))
 // An older picture for the reviewer is replaced, once.
 made[0].shot.attributes.sourceFileChecksum='old';await fill(ask,'7',send);assert.equal(sent,5);assert.equal(log.filter(l=>/DELETE/.test(l)).length,1);await fill(ask,'7',send);assert.equal(sent,5)
})
test('App Store: the age answers match the game, and the game itself is free',async()=>{
 const {fill,free,answers}=await import('./rating.mjs'),sent=[]
 const ask=async(path,method='GET',body)=>{
  if(method!=='GET')sent.push([method,path,body])
  if(path.endsWith('/appInfos'))return {data:[{id:'1',attributes:{state:'PREPARE_FOR_SUBMISSION'}}]}
  if(path.includes('/appPricePoints'))return {data:[{id:'x',attributes:{customerPrice:'4.99'}},{id:'z',attributes:{customerPrice:'0.0'}}]}
  return {data:{id:'d',attributes:{}}}
 }
 await fill(ask,'7');assert.equal(await free(ask,'7'),0)
 // 9+: one serious theme (the envelope for a fixed match), and nothing about substances in any text of the game.
 assert.equal(answers.alcoholTobaccoOrDrugUseOrReferences,'NONE');assert.equal(answers.matureOrSuggestiveThemes,'INFREQUENT')
 const {words44}=await import('../words44.mjs');assert.ok(!/\b(?:drugs?|doping|banned list|alcohol|beer|wine|cigarettes?)\b/i.test(words44.split('\n').map(l=>l.slice(l.indexOf('|')+1)).join('\n')))
 assert.equal(answers.advertising,true);assert.equal(answers.lootBox,false);assert.equal(answers.gambling,false)
 assert.deepEqual(sent.map(x=>x[0]+' '+x[1]),['PATCH v1/ageRatingDeclarations/d','POST v1/appPriceSchedules'])
 assert.equal(sent[1][2].included[0].relationships.appPricePoint.data.id,'z')
})
