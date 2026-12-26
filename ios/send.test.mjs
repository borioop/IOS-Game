import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,readFileSync,writeFileSync,existsSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {client,entitlements,certificate,profile,upload,widget} from './send.mjs'
const dir=()=>mkdtempSync(join(tmpdir(),'send-'))
test('the signature asks for what the game uses and for nothing to debug it',()=>{
  const xml=entitlements(readFileSync(new URL('Szatnia.entitlements',import.meta.url),'utf8'),'TEAM123456')
  assert.ok(!xml.includes('$('));assert.equal(xml.match(/<\/plist>/g).length,1)
  assert.match(xml,/<key>application-identifier<\/key>\s*<string>TEAM123456\.pl\.borioop\.Szatnia</);assert.match(xml,/get-task-allow<\/key>\s*<false\/>/);assert.match(xml,/game-center/)
})
test('v68: the game and its widget sign for one shared place and each for itself',()=>{
  const read=p=>readFileSync(new URL(p,import.meta.url),'utf8'),game=entitlements(read('Szatnia.entitlements'),'TEAM123456'),small=entitlements(read('Widget/Widget.entitlements'),'TEAM123456',widget)
  const group=x=>x.match(/keychain-access-groups<\/key>\s*<array>\s*<string>([^<]+)/)[1]
  assert.equal(group(game),'TEAM123456.pl.borioop.Szatnia.shared');assert.equal(group(small),group(game))
  assert.match(small,/<key>application-identifier<\/key>\s*<string>TEAM123456\.pl\.borioop\.Szatnia\.Widget</);assert.ok(!small.includes('$('));assert.ok(!/game-center|ubiquity/.test(small))
  const project=read('Szatnia.xcodeproj/project.pbxproj'),all=k=>new Set([...project.matchAll(new RegExp(k+' = ([^;]+);','g'))].map(x=>x[1]))
  assert.ok(project.includes('PRODUCT_BUNDLE_IDENTIFIER = '+widget+';'));assert.equal(all('CURRENT_PROJECT_VERSION').size,1);assert.equal(all('MARKETING_VERSION').size,1)
})
test('v68: the widget gets its identifier once, the game never gets a second one',async()=>{
  const log=[],ids=[{id:'B',attributes:{identifier:'pl.borioop.Szatnia',seedId:'T'}}],ask=async(path,method='GET',body)=>{log.push(method+' '+path.split('?')[0])
    if(path.startsWith('v1/bundleIds')&&method==='POST'){const x={id:'W',attributes:{...body.data.attributes,seedId:'T'}};ids.push(x);return{data:x}}
    if(path.startsWith('v1/bundleIds'))return{data:ids}
    if(method==='POST')return{data:{attributes:{profileContent:Buffer.from(body.data.relationships.bundleId.data.id).toString('base64')}}}
    return{data:[{id:'P1',attributes:{name:'ONE TOUCH App Store'}},{id:'P2',attributes:{name:'ONE TOUCH Widget App Store'}}]}}
  for(let i=0;i<2;i++)assert.equal((await profile(ask,{id:'C1'},widget,'ONE TOUCH Widget App Store')).content.toString(),'W')
  assert.equal(log.filter(x=>x==='POST v1/bundleIds').length,1);assert.deepEqual([...new Set(log.filter(x=>x.startsWith('DELETE')))],['DELETE v1/profiles/P2'])
  ids.length=0;await assert.rejects(profile(ask,{id:'C1'}))
})
test('the certificate is made once and its key stays in the work directory',async()=>{
  const d=dir(),sent=[],ask=async(path,method,body)=>{sent.push(body);return{data:{id:'C1',attributes:{name:'Apple Distribution',certificateContent:Buffer.from('cer').toString('base64')}}}}
  const a=await certificate(ask,d),b=await certificate(ask,d)
  assert.deepEqual(a,b);assert.equal(sent.length,1);assert.equal(sent[0].data.attributes.certificateType,'DISTRIBUTION');assert.ok(!JSON.stringify(sent).includes('PRIVATE'));assert.match(sent[0].data.attributes.csrContent,/^MII/)
  assert.equal(readFileSync(join(d,'signing.cer'),'utf8'),'cer');assert.ok(existsSync(join(d,'signing.key')))
})
test('only the old profile of this game is replaced',async()=>{
  const log=[],ask=async(path,method='GET',body)=>{log.push(method+' '+path.split('?')[0])
    if(path.startsWith('v1/bundleIds'))return{data:[{id:'X',attributes:{identifier:'pl.borioop.Szatnia.test'}},{id:'B',attributes:{identifier:'pl.borioop.Szatnia',seedId:'T'}}]}
    if(method==='GET')return{data:[{id:'P1',attributes:{name:'Inny'}},{id:'P2',attributes:{name:'ONE TOUCH App Store'}}]}
    if(method==='POST'){assert.equal(body.data.relationships.bundleId.data.id,'B');return{data:{attributes:{profileContent:Buffer.from('p').toString('base64')}}}}}
  const p=await profile(ask,{id:'C1'});assert.equal(p.team,'T');assert.equal(p.content.toString(),'p')
  assert.deepEqual(log.filter(x=>x.startsWith('DELETE')),['DELETE v1/profiles/P2'])
})
test('the parts arrive whole and in order, a lost part stops the sending',async()=>{
  const d=dir(),ipa=join(d,'a.ipa');writeFileSync(ipa,'0123456789')
  const parts=[{url:'https://a.test/1',method:'PUT',offset:0,length:6,requestHeaders:[{name:'x',value:'1'}]},{url:'https://a.test/2',method:'PUT',offset:6,length:4}],states=['PROCESSING','COMPLETE'],got=[],patches=[]
  const ask=async(path,method='GET',body)=>{if(method==='PATCH')patches.push(body);if(path==='v1/buildUploads')return{data:{id:'U'}};if(path==='v1/buildUploadFiles')return{data:{id:'F',attributes:{uploadOperations:parts}}};return{data:{attributes:{state:{state:states.shift()}}}}}
  const call=async(url,o)=>{got.push(o.body.toString());return{ok:true}}
  const r=await upload(ask,'APP',{version:'0.1.0',build:'1'},ipa,call,async()=>{})
  assert.equal(r.state,'COMPLETE');assert.deepEqual(got,['012345','6789']);assert.equal(patches[0].data.attributes.sourceFileChecksums.file.hash,createHash('md5').update('0123456789').digest('hex'))
  await assert.rejects(upload(ask,'APP',{version:'0.1.0',build:'1'},ipa,async()=>({ok:false,status:403})),/403 a\.test/);assert.equal(patches.length,1)
})
test('a refusal says why and never shows the token',async()=>{
  const {generateKeyPairSync}=await import('node:crypto'),k=generateKeyPairSync('ec',{namedCurve:'P-256'}).privateKey.export({type:'pkcs8',format:'pem'})
  const ask=client({ASC_KEY_ID:'K',ASC_ISSUER_ID:'I',ASC_KEY:k},async()=>({ok:false,status:409,json:async()=>({errors:[{title:'Taken',detail:'This version exists'}]})}))
  await assert.rejects(ask('v1/buildUploads','POST',{}),e=>e.status===409&&/Taken: This version exists/.test(e.message)&&!/Bearer|PRIVATE/.test(e.message))
})
