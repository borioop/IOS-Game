import test from 'node:test'
import assert from 'node:assert/strict'
import {generateKeyPairSync,createVerify} from 'node:crypto'
import {readFileSync,existsSync,statSync,mkdtempSync,rmSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {pass} from './google.mjs'
import {full,short,title,pictures,tongues,pages} from './page.mjs'
import {page,sell,send,goods,closed} from './play.mjs'
import {again} from './google.mjs'
import {csv,rows,kinds} from './safety.mjs'
import {sheets,zip,link} from './games.mjs'
import {awards57,tables57} from '../center57.mjs'
const here=p=>new URL(p,import.meta.url)

test('the note for Google is signed with the key of the owner',async()=>{
  const {publicKey,privateKey}=generateKeyPairSync('rsa',{modulusLength:2048}),key={client_email:'robot@example.com',private_key:privateKey.export({type:'pkcs8',format:'pem'})}
  let seen
  assert.equal(await pass(key,async(url,o)=>{seen={url,body:o.body};return {ok:true,json:async()=>({access_token:'t'})}},1e12),'t')
  assert.equal(seen.url,'https://oauth2.googleapis.com/token')
  const [a,b,c]=seen.body.get('assertion').split('.'),claim=JSON.parse(Buffer.from(b,'base64url'))
  assert.ok(createVerify('RSA-SHA256').update(a+'.'+b).verify(publicKey,c,'base64url'))
  assert.deepEqual([claim.iss,claim.exp-claim.iat],['robot@example.com',3600])
  await assert.rejects(pass(key,async()=>({ok:false,json:async()=>({error:'x'})})),/klucza/)
})
test('the texts fit the page and never mention the other shop',()=>{
  assert.equal(pages.length,12);assert.equal(new Set(pages.map(p=>full(p[1]))).size,12)
  for(const [,lang] of pages){
    assert.ok([...title(lang)].length<=30&&title(lang).startsWith('One-Touch: '),lang);assert.ok(short[lang].length<=80,lang+' '+short[lang].length);assert.ok(full(lang).length<=4000&&full(lang).length>1200)
    assert.match(full(lang),/Google Play/)
    assert.doesNotMatch(title(lang)+short[lang]+full(lang),/iphone|ipad|icloud|game center|apple|app store/i)
  }
})
test('every picture of the page exists and has the size Google wants',()=>{
  for(const [,lang] of tongues)for(const [kind,files] of Object.entries(pictures(lang)))for(const f of files){
    const at=here('../appstore/play/'+f);assert.ok(existsSync(at),f);assert.ok(statSync(at).size<8e6,f)
    if(kind==='icon')assert.ok(statSync(at).size<1048576)
  }
})
const robot=answers=>{const calls=[];return [calls,async(url,method='GET',body)=>{const at=url.replace(/^https:\/\/[^/]+\/(upload\/)?androidpublisher\/v3\/applications\/pl\.borioop\.onetouch/,(m,u)=>u?'UP':'');calls.push([method,at,body]);const a=answers(method,at,body);if(a instanceof Error)throw a;return a||{}}]}
test('the page goes out as one change, and nothing stays behind after a mistake',async()=>{
  const [calls,ask]=robot((m,u)=>u==='/edits'?{id:'7'}:{});await page(ask,()=>{},()=>new Uint8Array(1))
  assert.deepEqual(calls[0].slice(0,2),['POST','/edits']);assert.deepEqual(calls.at(-1).slice(0,2),['POST','/edits/7:commit'])
  assert.equal(calls.filter(c=>c[1].startsWith('UP')).length,tongues.length*(2+8+8+8));assert.equal(calls.filter(c=>/aiGeneratedStateAiGeneratedDeveloperAttested$/.test(c[1])).length,tongues.length*4);assert.deepEqual(calls.filter(c=>c[0]==='PUT'&&c[2].fullDescription).map(c=>c[2].language),pages.map(p=>p[0]))
  const [bad,worse]=robot((m,u)=>u==='/edits'?{id:'7'}:u.endsWith('/details')?Error('no'):{})
  await assert.rejects(page(worse,()=>{},()=>new Uint8Array(1)),/no/);assert.deepEqual(bad.at(-1).slice(0,2),['DELETE','/edits/7'])
})
test('four goods, with our own price in Poland and prices of Google elsewhere',async()=>{
  assert.deepEqual(goods.map(g=>[g.sku,g.price]).sort(),[['pensje120','14.99'],['pensje30','4.99'],['pensje360','29.99'],['pro','9.99']])
  const [calls,ask]=robot((m,u)=>u.startsWith('/pricing')?{regionVersion:{version:'2026/01'},convertedRegionPrices:{PL:{regionCode:'PL',price:{currencyCode:'PLN',units:'9'}},DE:{regionCode:'DE',price:{currencyCode:'EUR',units:'2'}}},convertedOtherRegionsPrice:{usdPrice:{},eurPrice:{}}}:{})
  await sell(ask)
  const pro=calls.find(c=>c[0]==='PATCH'&&c[1].startsWith('/onetimeproducts/pro?'))[2],pl=pro.purchaseOptions[0].regionalPricingAndAvailabilityConfigs.find(x=>x.regionCode==='PL')
  assert.deepEqual(pl.price,{currencyCode:'PLN',units:'9',nanos:990000000})
  for(const x of calls.filter(c=>c[0]==='PATCH'))for(const l of x[2].listings){assert.ok(l.title.length<=55);assert.ok(l.description.length<=200)}
  assert.equal(calls.filter(c=>c[1].endsWith(':batchUpdateStates')).length,4)
})
test('a version goes to the testers with a word about it',async()=>{
  const [calls,ask]=robot((m,u)=>u==='/edits'?{id:'7'}:u.includes('/bundles')?{versionCode:7001}:{})
  assert.equal(await send(ask,new Uint8Array(2),'internal'),7001)
  const track=calls.find(c=>c[1]==='/edits/7/tracks/internal')[2];assert.deepEqual(track.releases[0].versionCodes,['7001']);assert.deepEqual(track.releases[0].releaseNotes.map(n=>n.language).sort(),tongues.map(t=>Array.isArray(t)?t[0]:t.locale||t).sort());assert.ok(track.releases[0].releaseNotes.every(n=>n.text.length>10&&n.text.length<=500))
})
test('44 achievements in the shape Google reads',()=>{
  const s=sheets(),meta=s['AchievementsMetadata.csv'].map(x=>x.split(','))
  assert.equal(meta.length,44);assert.equal(new Set(meta.map(x=>x[0])).size,44)
  assert.ok(meta.every(x=>x.length===7&&x[5]%5===0&&x[5]>=5&&x[5]<=200));assert.ok(meta.reduce((a,x)=>a+Number(x[5]),0)<=2000)
  assert.ok(s['AchievementsLocalizations.csv'].every(x=>x.split(',').length===4));assert.ok(s['AchievementsIconsMappings.csv'].every(x=>existsSync(here('../appstore/gamecenter/'+x.split(',')[1]))))
  const dir=mkdtempSync(join(tmpdir(),'t-'));try{const f=join(dir,'a.zip');zip(f);const list=execFileSync('unzip',['-Z1',f],{encoding:'utf8'}).trim().split('\n');assert.ok(list.length>=4);assert.ok(list.every(n=>!n.includes('/')));for(const k of Object.keys(s))assert.ok(list.includes(k))}finally{rmSync(dir,{recursive:true})}
})
test('leaderboards are added once and everything gets the name Google gave it',async()=>{
  const boards=[],say=(l,v)=>({translations:[{locale:l,value:v}]}),ask=async(url,method,body)=>{
    if(method==='POST'){const x={...body,id:'b'+boards.length};boards.push(x);return x}
    return url.includes('leaderboards')?{items:boards}:{items:awards57.map((a,i)=>({id:'a'+i,published:{name:say('en-US',a.en[0])}}))}
  }
  const one=await link(ask,'12');assert.equal(boards.length,4);assert.deepEqual(await link(ask,'12'),one);assert.equal(boards.length,4)
  assert.equal(Object.keys(one.achievements).length,44);assert.deepEqual(Object.keys(one.scores),tables57.map(t=>t.id))
  await assert.rejects(link(async url=>url.includes('achievements')?{items:[]}:{items:boards},'12'),/brakuje/)
})
test('no key and no signature of the owner is ever in the repository',()=>{
  const list=execFileSync('git',['ls-files'],{cwd:here('..'),encoding:'utf8'})
  assert.doesNotMatch(list,/google\.json|\.jks|\.keystore|\.p8|\.p12/)
  assert.match(readFileSync(here('.gitignore'),'utf8'),/jks/)
})
test('a new app takes a draft when Google refuses a finished release', async () => {
  const seen = []
  const ask = async (url, method = 'GET', body) => {
    if (url.endsWith('/edits')) return {id: 'e'}
    if (url.includes('/bundles')) return {versionCode: 7001}
    if (url.includes('/tracks/')) seen.push(body.releases[0].status)
    if (url.endsWith(':commit') && seen.at(-1) === 'completed') throw Error('Only releases with status draft may be created on draft app.')
    return {}
  }
  assert.equal(await send(ask, new Uint8Array(2), 'internal'), 7001)
  assert.deepEqual(seen, ['completed', 'draft'])
  await assert.rejects(send(async url => { if (url.endsWith('/edits')) return {id: 'e'}; throw Error('inny błąd') }, new Uint8Array(2)), /inny błąd/)
})
test('the closed test gets a draft of a version Google already has',async()=>{
  const seen=[]
  await closed(async(url,method='GET',body)=>{seen.push([method,url.split('/onetouch/')[0].split('applications/pl.borioop.onetouch')[1],body]);return {id:'7'}},'8701')
  assert.deepEqual(seen.map(x=>x[0]+' '+x[1]),['POST /edits','PUT /edits/7/tracks/alpha','POST /edits/7:commit'])
  const [r]=seen[1][2].releases;assert.deepEqual([r.versionCodes,r.status,r.releaseNotes.length],[['8701'],'draft',tongues.length])
})
test('our own adverts are ready for the store and testers keep the demo ones',()=>{
  const c=Object.fromEntries(readFileSync(here('codes.properties'),'utf8').split('\n').filter(l=>/^[a-z]/.test(l)).map(l=>l.split('='))),pub=readFileSync(here('../docs/app-ads.txt'),'utf8').match(/pub-\d{16}/)[0]
  assert.match(c['real.admob.app'],new RegExp('^ca-app-'+pub+'~\\d{10}$'))
  for(const k of ['reward','break']){assert.match(c['real.admob.'+k],new RegExp('^ca-app-'+pub+'/\\d{10}$'));assert.match(c['admob.'+k],/^ca-app-pub-3940256099942544\//)}
  assert.notEqual(c['real.admob.reward'],c['real.admob.break'])
  // The iPhone has its own three numbers: none of them may land here.
  const ios=readFileSync(here('../ios/Szatnia.xcodeproj/project.pbxproj'),'utf8');for(const k of ['app','reward','break'])assert.ok(!ios.includes(c['real.admob.'+k]),k)
})
test('a short break at Google is waited out, a refusal is not',async()=>{
  let n=0
  assert.equal(await again(async()=>{if(++n<3)throw Object.assign(Error('x'),{status:503});return n},undefined,0),3)
  n=0;await assert.rejects(again(async()=>{n++;throw Object.assign(Error('no'),{status:403})},undefined,0),/no/);assert.equal(n,1)
  n=0;await assert.rejects(again(async()=>{n++;throw Object.assign(Error('x'),{status:503})},undefined,0));assert.equal(n,6)
})
test('the data safety table answers every question about every kind of data once',()=>{
  const all=rows(),lines=csv().trim().split('\n')
  assert.equal(new Set(all.map(r=>r[0]+r[1])).size,all.length);assert.equal(lines.length,all.length+1);assert.ok(lines.every(l=>l.split(',').length===5))
  for(const [,kind,collect,share] of kinds){
    const mine=all.filter(r=>r[0].startsWith('PSL_DATA_USAGE_RESPONSES:'+kind+':')),of=q=>mine.filter(r=>r[0].endsWith(q)).length
    assert.equal(of('DATA_USAGE_COLLECTION_PURPOSE'),collect.length);assert.equal(of('DATA_USAGE_SHARING_PURPOSE'),share.length)
    assert.equal(of('DATA_USAGE_USER_CONTROL'),1);assert.equal(of('COLLECTION_AND_SHARING'),share.length?2:1)
  }
  // The same kinds of data as in the guide for the owner.
  assert.match(readFileSync(here('GOOGLE_PLAY.md'),'utf8'),/Przybliżona[^]*Interakcje[^]*Dzienniki awarii, Diagnostyka[^]*Identyfikatory urządzenia[^]*Identyfikatory użytkownika[^]*Inne działania/)
})
