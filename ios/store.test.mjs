import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readdirSync} from 'node:fs'
import {fill,texts,ten,sizes} from './store.mjs'
import {languages} from './languages.mjs'
import {products,places,tongues} from './products.mjs'
test('App Store texts fit the limits of Apple and come in the right language',()=>{
  const [pl,en]=texts();assert.deepEqual([pl.locale,en.locale],['pl','en-GB'])
  for(const t of [pl,en]){assert.ok([...t.name].length<=30&&[...t.subtitle].length<=30);assert.ok(Buffer.byteLength(t.keywords)<=100);assert.ok(t.promotionalText.length<=170);assert.ok(t.description.length>1000&&t.description.length<=4000);assert.doesNotMatch(t.description,/^>|\*\*/m)}
  assert.match(pl.description,/^Zaczynasz.*zmyśleni\.$/s);assert.match(en.description,/^You start.*fictional\.$/s)
})
test('App Store page: ten pictures a set in the agreed order, and a second run adds nothing',async()=>{
  for(const [,folder] of sizes)for(const l of ['pl','en','de','es','fr','it','pt','nl','tr','id'])for(const n of ten)assert.equal(readdirSync(new URL('../'+folder+l,import.meta.url)).filter(f=>f.startsWith(n+'-')).length,1)
  const db={},put=(t,x)=>((db[t]??=[]).push(x),x);let id=0,sent=0
  put('appStoreVersions',{id:'V',attributes:{versionString:'1.0',appVersionState:'PREPARE_FOR_SUBMISSION'}});put('appInfos',{id:'I',attributes:{state:'PREPARE_FOR_SUBMISSION'}})
  put('appStoreVersionLocalizations',{id:'L0',home:'V',attributes:{locale:'en-GB'}})
  const ask=async(path,method='GET',body)=>{
    const p=path.split('?')[0].split('/').slice(1),d=body?.data
    if(method==='GET')return{data:(db[p[2]]||[]).filter(x=>!x.home||x.home===p[1])}
    if(p[2]==='relationships'){db.order={...db.order,[p[1]]:d.map(x=>db.appScreenshots.find(s=>s.id===x.id).attributes.fileName.slice(0,2))};return{}}
    if(method==='POST'){const x=put(p[0],{id:'N'+id++,home:Object.values(d.relationships)[0].data.id,attributes:{...d.attributes}});return{data:p[0]==='appScreenshots'?{id:x.id,attributes:{uploadOperations:[{url:'https://x.test/',method:'PUT',offset:0,length:d.attributes.fileSize}]}}:x}}
    if(method==='DELETE'){db[p[0]]=db[p[0]].filter(x=>x.id!==p[1]);return{}}
    const x=db[p[0]].find(x=>x.id===p[1]);Object.assign(x.attributes,d.attributes);if(d.attributes?.uploaded)x.attributes.assetDeliveryState={state:'UPLOAD_COMPLETE'};return{data:x}
  }
  const send=async(u,o)=>{sent+=o.body.length;return{ok:true}}
  assert.deepEqual(await fill(ask,'A',send),{version:'1.0',pictures:60});assert.ok(sent>1e6)
  assert.equal(db.appStoreVersionLocalizations.length,2);assert.equal(Object.keys(db.order).length,6)
  for(const o of Object.values(db.order))assert.deepEqual(o,ten)
  assert.deepEqual(await fill(ask,'A',send),{version:'1.0',pictures:0})
  // The pictures of an earlier choice make room: a set holds ten.
  const set=db.appScreenshots[0].home;put('appScreenshots',{id:'OLD',home:set,attributes:{fileName:'22-najlepszy.jpg',assetDeliveryState:{state:'COMPLETE'}}})
  assert.deepEqual(await fill(ask,'A',send),{version:'1.0',pictures:0});assert.ok(!db.appScreenshots.some(x=>x.id==='OLD'));assert.equal(db.appScreenshots.filter(x=>x.home===set).length,10)
})
test('App Store page in more languages: within the limits, no word paid for twice, honest about the language of the game',()=>{
  assert.deepEqual(languages.map(l=>l.locale),['en-US','de-DE','fr-FR','es-ES','es-MX','it','pt-BR','nl-NL','tr','id'])
  for(const l of [...languages,...texts()]){
    assert.ok(l.name.startsWith('One-Touch: ')&&[...l.name].length<=30,l.name);assert.ok([...l.subtitle].length<=30,l.locale);assert.ok(Buffer.byteLength(l.keywords)<=100&&l.keywords.length>=80,l.locale+' '+Buffer.byteLength(l.keywords))
    assert.ok(l.promotionalText.length<=170,l.locale);assert.ok(l.description.length>1000&&l.description.length<4000,l.locale);assert.ok(!/, | ,/.test(l.keywords))
    const taken=(l.name+' '+l.subtitle).toLowerCase().split(/[^\p{L}]+/u),words=l.keywords.toLowerCase().split(',');assert.equal(new Set(words).size,words.length)
    for(const w of words)assert.ok(!taken.includes(w),l.locale+' '+w)
  }
  // The language of the page is a language of the game, and the page says so at once.
  const says={'de-DE':/^Das ganze Spiel ist auf Deutsch/m,'fr-FR':/^Tout le jeu est en français/m,'es-ES':/^Todo el juego está en español/m,'es-MX':/^Todo el juego está en español/m,it:/^Tutto il gioco è in italiano/m,'pt-BR':/^O jogo inteiro está em português do Brasil/m,
    'nl-NL':/^Het hele spel is in het Nederlands/m,tr:/^Oyunun tamamı Türkçe/m,id:/^Seluruh game ini berbahasa Indonesia/m}
  for(const l of languages)if(says[l.locale]){assert.match(l.description,says[l.locale]);assert.ok(l.description.search(says[l.locale])<220,l.locale)}
  for(const l of [languages[0],texts()[1]])assert.match(l.description,/in English, Spanish, Portuguese, German, French, Italian, Dutch, Turkish, Indonesian and Polish/)
  // The French game says "tu", its page too.
  assert.doesNotMatch(languages.find(l=>l.locale==='fr-FR').description,/\b(vous|votre|vos)\b/i)
})
test('purchases are named in every language of the game, within the limits of Apple',()=>{
  assert.deepEqual([...new Set(places.map(p=>p[1]))].sort(),[...tongues].sort())
  for(const p of products)for(const l of tongues){const [name,text]=p.words[l];assert.ok([...name].length<=30&&name.length>=2,name);assert.ok([...text].length<=45,text+' '+[...text].length)}
})
