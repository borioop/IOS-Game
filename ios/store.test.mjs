import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readdirSync} from 'node:fs'
import {fill,texts,ten,sizes} from './store.mjs'
test('App Store texts fit the limits of Apple and come in the right language',()=>{
  const [pl,en]=texts();assert.deepEqual([pl.locale,en.locale],['pl','en-GB'])
  for(const t of [pl,en]){assert.ok([...t.name].length<=30&&[...t.subtitle].length<=30);assert.ok(Buffer.byteLength(t.keywords)<=100);assert.ok(t.promotionalText.length<=170);assert.ok(t.description.length>1000&&t.description.length<=4000);assert.doesNotMatch(t.description,/^>|\*\*/m)}
  assert.match(pl.description,/^Zaczynasz.*zmyśleni\.$/s);assert.match(en.description,/^You start.*fictional\.$/s)
})
test('App Store page: ten pictures a set in the agreed order, and a second run adds nothing',async()=>{
  for(const [,folder] of sizes)for(const l of ['pl','en'])for(const n of ten)assert.equal(readdirSync(new URL('../'+folder+l,import.meta.url)).filter(f=>f.startsWith(n+'-')).length,1)
  const db={},put=(t,x)=>((db[t]??=[]).push(x),x);let id=0,sent=0
  put('appStoreVersions',{id:'V',attributes:{versionString:'1.0',appVersionState:'PREPARE_FOR_SUBMISSION'}});put('appInfos',{id:'I',attributes:{state:'PREPARE_FOR_SUBMISSION'}})
  put('appStoreVersionLocalizations',{id:'L0',home:'V',attributes:{locale:'en-GB'}})
  const ask=async(path,method='GET',body)=>{
    const p=path.split('?')[0].split('/').slice(1),d=body?.data
    if(method==='GET')return{data:(db[p[2]]||[]).filter(x=>!x.home||x.home===p[1])}
    if(p[2]==='relationships'){db.order={...db.order,[p[1]]:d.map(x=>db.appScreenshots.find(s=>s.id===x.id).attributes.fileName.slice(0,2))};return{}}
    if(method==='POST'){const x=put(p[0],{id:'N'+id++,home:Object.values(d.relationships)[0].data.id,attributes:{...d.attributes}});return{data:p[0]==='appScreenshots'?{id:x.id,attributes:{uploadOperations:[{url:'https://x.test/',method:'PUT',offset:0,length:d.attributes.fileSize}]}}:x}}
    const x=db[p[0]].find(x=>x.id===p[1]);Object.assign(x.attributes,d.attributes);if(d.attributes?.uploaded)x.attributes.assetDeliveryState={state:'UPLOAD_COMPLETE'};return{data:x}
  }
  const send=async(u,o)=>{sent+=o.body.length;return{ok:true}}
  assert.deepEqual(await fill(ask,'A',send),{version:'1.0',pictures:40});assert.ok(sent>1e6)
  assert.equal(db.appStoreVersionLocalizations.length,2);assert.equal(Object.keys(db.order).length,4)
  for(const o of Object.values(db.order))assert.deepEqual(o,ten)
  assert.deepEqual(await fill(ask,'A',send),{version:'1.0',pictures:0})
})
