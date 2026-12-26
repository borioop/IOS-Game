import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readdirSync} from 'node:fs'
import {fill,texts,ten,sizes} from './store.mjs'
import {languages,name} from './languages.mjs'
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
  assert.deepEqual(await fill(ask,'A',send),{version:'1.0',pictures:60});assert.ok(sent>1e6)
  assert.equal(db.appStoreVersionLocalizations.length,2);assert.equal(Object.keys(db.order).length,6)
  for(const o of Object.values(db.order))assert.deepEqual(o,ten)
  assert.deepEqual(await fill(ask,'A',send),{version:'1.0',pictures:0})
})
test('App Store page in more languages: within the limits, no word paid for twice, honest about the language of the game',()=>{
  assert.deepEqual(languages.map(l=>l.locale),['en-US','de-DE','fr-FR','es-ES','es-MX','it','pt-BR'])
  for(const l of [...languages,...texts()]){
    assert.ok([...l.subtitle].length<=30,l.locale);assert.ok(Buffer.byteLength(l.keywords)<=100&&l.keywords.length>=80,l.locale+' '+Buffer.byteLength(l.keywords))
    assert.ok(l.promotionalText.length<=170,l.locale);assert.ok(l.description.length>1000&&l.description.length<4000,l.locale);assert.ok(!/, | ,/.test(l.keywords))
    const taken=(name+' '+l.subtitle).toLowerCase().split(/[^\p{L}]+/u),words=l.keywords.toLowerCase().split(',');assert.equal(new Set(words).size,words.length)
    for(const w of words)assert.ok(!taken.includes(w),l.locale+' '+w)
  }
  const says={'en-US':/in English and Polish/,'de-DE':/auf Englisch und Polnisch/,'fr-FR':/en anglais et en polonais/,'es-ES':/en inglés y en polaco/,'es-MX':/en inglés y en polaco/,it:/in inglese e in polacco/,'pt-BR':/em inglês e polonês/}
  for(const l of languages){assert.match(l.description,says[l.locale]);if(l.locale!=='en-US')assert.ok(l.description.search(says[l.locale])<220,l.locale)}
})
