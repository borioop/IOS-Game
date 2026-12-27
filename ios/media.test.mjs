import {test} from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,writeFileSync,existsSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {open,covers,previews,films,devices,headers,png} from './media.mjs'
import {languages} from './languages.mjs'
const here=p=>new URL('../'+p,import.meta.url).pathname
// The App Store page in memory: version 1.1 opens with the English header on every page.
function apple(locales,state='PREPARE_FOR_SUBMISSION'){
  const db={places:locales.map((locale,i)=>({id:'L'+i,attributes:{locale}})),images:[{id:'E0',type:'appAssetLibraryImages',attributes:{fileName:'naglowek-en.png'}}],shown:[],sets:[],films:[]},sent=[];let n=0
  for(const p of db.places)db.shown.push({id:'S'+p.id,of:p.id,attributes:{placementType:headers[0][1]},relationships:{image:{data:{id:'E0'}}}})
  const ask=async(path,method='GET',body)=>{
    const [p]=path.split('?'),k=p.split('/'),d=body?.data;sent.push([method,p])
    if(method==='GET')return p==='v1/apps'?{data:[{id:'A'}]}:p.endsWith('/appStoreVersions')?{data:[{id:'V',attributes:{appStoreState:state}}]}:p.endsWith('/appStoreVersionLocalizations')?{data:db.places}:p.endsWith('/placements')?{data:db.shown.filter(x=>x.of===k[2]),included:db.images}:p.endsWith('/appPreviewSets')?{data:db.sets.filter(x=>x.of===k[2])}:{data:db.films.filter(x=>x.of===k[2])}
    if(method==='DELETE'){db.shown=db.shown.filter(x=>x.id!==k[2]);return{}}
    if(method==='PATCH')return{data:{id:k[2]}}
    const x={id:'N'+(++n),attributes:{...d.attributes,uploadOperations:[{url:'https://up.test/x',method:'PUT',offset:0,length:d.attributes.fileSize}]}},r=d.relationships
    if(d.type==='appAssetLibraryImages')db.images.push(x);else if(d.type==='appAssetLibraryPlacements')db.shown.push({...x,of:r.appStoreVersionLocalization.data.id,relationships:r});else if(d.type==='appPreviewSets')db.sets.push({...x,of:r.appStoreVersionLocalization.data.id});else db.films.push({...x,of:r.appPreviewSet.data.id})
    return{data:x}
  }
  return {db,sent,ask}
}
const send=async()=>({ok:true})
test('a header and a search picture wait for every language of the page',()=>{
  for(const lang of new Set(['pl','en',...languages.map(l=>l.locale.slice(0,2))]))for(const [name] of headers)assert.ok(existsSync(here('appstore/naglowek/'+name+'-'+lang+'.jpg')),name+' '+lang)
})
test('a header goes to Apple as a PNG of its full size',()=>{
  const b=png('naglowek-de.png');assert.equal(b.subarray(1,4).toString(),'PNG');assert.deepEqual([b.readUInt32BE(16),b.readUInt32BE(20)],[3840,1646])
})
test('every page gets the header in its own language, once, and the right one stays',async()=>{
  const a=apple(['en-GB','de-DE','es-ES','es-MX']),page=await open(a.ask)
  assert.equal(await covers(a.ask,page,send,()=>{},()=>Buffer.from('png')),7)
  const file=(l,type)=>a.db.images.find(i=>i.id===a.db.shown.find(x=>x.of===l&&x.attributes.placementType===type).relationships.image.data.id).attributes.fileName
  assert.equal(file('L0',headers[0][1]),'naglowek-en.png');assert.equal(file('L1',headers[0][1]),'naglowek-de.png');assert.equal(file('L3',headers[1][1]),'szukaj-es.png')
  assert.equal(a.db.images.filter(i=>/-es/.test(i.attributes.fileName)).length,2,'one picture serves Spain and Mexico')
  assert.equal(a.db.shown.length,8);assert.equal(await covers(a.ask,page,send,()=>{},()=>Buffer.from('png')),0)
})
test('films go to the phone and the tablet with the chosen frame, never twice',async()=>{
  const dir=mkdtempSync(join(tmpdir(),'films-'));for(const [n] of films)for(const [k] of devices)writeFileSync(join(dir,n+'-'+k+'-de.mp4'),'film')
  const a=apple(['de-DE','fr-FR']),page=await open(a.ask)
  assert.equal(await previews(a.ask,page,dir,send),6);assert.equal(a.db.sets.length,2,'a language without films keeps no empty set')
  assert.deepEqual(a.db.films.slice(0,3).map(f=>f.attributes.previewFrameTimeCode),films.map(f=>f[1]));assert.equal(await previews(a.ask,page,dir,send),0)
})
test('a version already with Apple is left alone',async()=>{
  const a=apple(['de-DE'],'WAITING_FOR_REVIEW');await assert.rejects(open(a.ask),/can be changed/);assert.ok(a.sent.every(([m])=>m==='GET'))
})
