import test from 'node:test'
import assert from 'node:assert/strict'
import {generateKeyPairSync,verify} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {pem,secrets,token,ready,bundle} from './testflight.mjs'
const {privateKey,publicKey}=generateKeyPairSync('ec',{namedCurve:'P-256'}),file=privateKey.export({type:'pkcs8',format:'pem'})
const env={ASC_KEY_ID:' ABCDE12345\n',ASC_ISSUER_ID:'69a6de70-03db-47e3-e053-5b8c7c11a4d1',ASC_KEY:file}
const reply=(status,body)=>({ok:status<300,status,json:async()=>body})
test('a key pasted without line breaks is repaired and signs a valid token',()=>{
  assert.equal(pem(file.replace(/\n/g,' ')),file);assert.equal(pem(file.replace(/\n/g,'\r\n')),file)
  const {state,s}=secrets({...env,ASC_KEY:file.replace(/\n/g,'')});assert.equal(state,'ready')
  const [h,p,sig]=token(s,0).split('.')
  assert.ok(verify('sha256',Buffer.from(h+'.'+p),{key:publicKey,dsaEncoding:'ieee-p1363'},Buffer.from(sig,'base64url')))
  assert.deepEqual(JSON.parse(Buffer.from(p,'base64url')),{iss:env.ASC_ISSUER_ID,iat:0,exp:600,aud:'appstoreconnect-v1'})
})
test('missing and mistyped secrets are named, an empty set only builds',()=>{
  assert.equal(secrets({}).state,'none')
  const {state,wrong}=secrets({...env,ASC_ISSUER_ID:'abc',ASC_KEY:''})
  assert.equal(state,'wrong');assert.equal(wrong.length,2);assert.match(wrong[0],/ASC_ISSUER_ID wygląda/);assert.match(wrong[1],/Brakuje sekretu ASC_KEY/)
  assert.ok(!wrong.join().includes(env.ASC_KEY_ID.trim()))
})
test('the identifier is registered once and the missing app is explained',async()=>{
  const {s}=secrets(env),calls=[],team='TEAM123456',mine={attributes:{identifier:bundle,seedId:team}}
  const apple=(ids,apps)=>async(url,o)=>{calls.push(o.method+' '+url.split('/v1/')[1].split('?')[0]);return reply(200,{data:o.method==='POST'?mine:url.includes('/apps')?apps:ids})}
  await assert.rejects(ready(s,apple([{attributes:{identifier:bundle+'.old',seedId:'X'}}],[])),/New App/)
  assert.deepEqual(calls,['GET bundleIds','POST bundleIds','GET apps']);calls.length=0
  assert.deepEqual(await ready(s,apple([mine],[{attributes:{bundleId:bundle,name:'ONE TOUCH'}}])),{team,app:'ONE TOUCH'})
  assert.deepEqual(calls,['GET bundleIds','GET apps'])
  await assert.rejects(ready(s,async()=>reply(401,{})),/nie przyjęło klucza/)
  await assert.rejects(ready(s,async()=>reply(403,{errors:[{detail:'agreement'}]})),/rolę Admin.*agreement/)
})
test('the project and the script use the same identifier',()=>{
  assert.ok(readFileSync(new URL('./Szatnia.xcodeproj/project.pbxproj',import.meta.url),'utf8').includes('PRODUCT_BUNDLE_IDENTIFIER = '+bundle+';'))
})
test('testers see demo adverts, the store version the real ones',()=>{
  const read=p=>readFileSync(new URL(p,import.meta.url),'utf8'),project=read('./Szatnia.xcodeproj/project.pbxproj'),demo='3940256099942544'
  const ids=[...project.matchAll(/ADMOB_(?:APP|REWARD) = "ca-app-pub-(\d+)[~/]\d+";/g)].map(x=>x[1])
  assert.equal(ids.length,4);assert.deepEqual(ids.slice(0,2),[demo,demo],'Debug never earns');assert.equal(ids[2],ids[3]);assert.notEqual(ids[2],demo)
  assert.match(read('./TESTFLIGHT'),/^Reklamy: (próbne|prawdziwe)$/m)
  const flow=read('../.github/workflows/testflight.yml');assert.ok(flow.includes("grep -qx 'Reklamy: prawdziwe' ios/TESTFLIGHT"))
  assert.equal(flow.match(new RegExp('ca-app-pub-'+demo,'g')).length,3)
  // The advert between matches: Google's own for the tests, an empty code until the owner has one.
  const breaks=[...project.matchAll(/ADMOB_BREAK = "([^"]*)";/g)].map(x=>x[1]);assert.equal(breaks.length,2);assert.ok(breaks[0].includes(demo));assert.ok(!breaks[1]||breaks[1].startsWith(ids[2]===demo?'-':'ca-app-pub-'+ids[2]+'/'))
  assert.ok(read('../appstore/app-ads.txt').startsWith('google.com, pub-'+ids[2]+', DIRECT, '))
  const nets=[...read('./Info.plist').matchAll(/<string>([a-z0-9]{10})\.skadnetwork<\/string>/g)].map(x=>x[1])
  assert.equal(nets[0],'cstr6suwn9');assert.equal(new Set(nets).size,nets.length);assert.ok(nets.length>=50)
})
