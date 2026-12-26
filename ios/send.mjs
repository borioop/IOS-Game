// Signs the game built by testflight.yml and sends it to TestFlight from a machine
// without Xcode: node ios/send.mjs <directory with secrets and work files>
// The directory needs key.json {"id","issuer","file"} (App Store Connect key) and
// Szatnia.zip (the unsigned app). It never belongs in the repository: the private
// key of the certificate is made there. Needs openssl, zip, unzip and rcodesign.
import {createHash} from 'node:crypto'
import {execFileSync} from 'node:child_process'
import {existsSync,readFileSync,readdirSync,rmSync,mkdirSync,writeFileSync,statSync} from 'node:fs'
import {join} from 'node:path'
import {pathToFileURL,fileURLToPath} from 'node:url'
import {bundle,pem,token} from './testflight.mjs'
const wait=ms=>new Promise(r=>setTimeout(r,ms))
export function client(s,call=fetch){
  return async(path,method='GET',body)=>{
    const r=await call('https://api.appstoreconnect.apple.com/'+path,{method,headers:{authorization:'Bearer '+token(s),'content-type':'application/json'},...(body?{body:JSON.stringify(body)}:{})})
    const json=await r.json().catch(()=>({}))
    if(!r.ok)throw Object.assign(Error(method+' '+path.split('?')[0]+' '+r.status+' '+(json.errors||[]).map(e=>e.title+': '+e.detail).join(' | ')),{status:r.status})
    return json
  }
}
const link=(type,id)=>({data:{type,id}})
// What the signature promises must be what the profile of the identifier allows.
export const widget=bundle+'.Widget'
export const entitlements=(text,team,id=bundle)=>text.replaceAll('$(TeamIdentifierPrefix)',team+'.').replaceAll('$(AppIdentifierPrefix)',team+'.').replaceAll('$(CFBundleIdentifier)',id)
  .replace(/<\/dict>\s*<\/plist>\s*$/,'\t<key>application-identifier</key>\n\t<string>'+team+'.'+id+'</string>\n\t<key>com.apple.developer.team-identifier</key>\n\t<string>'+team+'</string>\n\t<key>beta-reports-active</key>\n\t<true/>\n\t<key>get-task-allow</key>\n\t<false/>\n</dict>\n</plist>\n')
// One certificate for this machine. Apple keeps only a few of them per account.
export async function certificate(ask,dir,run=execFileSync){
  const file=n=>join(dir,n)
  if(existsSync(file('certificate.json')))return JSON.parse(readFileSync(file('certificate.json'),'utf8'))
  run('openssl',['req','-new','-newkey','rsa:2048','-nodes','-keyout',file('signing.key'),'-out',file('request.pem'),'-subj','/CN=ONE TOUCH'],{stdio:'pipe'})
  const csrContent=readFileSync(file('request.pem'),'utf8').replace(/-----[^-]+-----|\s/g,'')
  const {data}=await ask('v1/certificates','POST',{data:{type:'certificates',attributes:{certificateType:'DISTRIBUTION',csrContent}}})
  const out={id:data.id,name:data.attributes.name}
  writeFileSync(file('signing.cer'),Buffer.from(data.attributes.certificateContent,'base64'))
  writeFileSync(file('certificate.json'),JSON.stringify(out))
  return out
}
// A profile copies the services of the identifier, so every sending makes a new one.
// The widget is a small app of its own for Apple: its own identifier and profile.
export async function profile(ask,cert,own=bundle,name='ONE TOUCH App Store'){
  let id=(await ask('v1/bundleIds?limit=200&filter[identifier]='+own)).data.find(x=>x.attributes.identifier===own)
  if(!id&&own===widget)id=(await ask('v1/bundleIds','POST',{data:{type:'bundleIds',attributes:{identifier:own,name:'ONE TOUCH Widget',platform:'IOS'}}})).data
  for(const p of (await ask('v1/profiles?limit=200')).data)if(p.attributes.name===name)await ask('v1/profiles/'+p.id,'DELETE')
  const {data}=await ask('v1/profiles','POST',{data:{type:'profiles',attributes:{name,profileType:'IOS_APP_STORE'},relationships:{bundleId:link('bundleIds',id.id),certificates:{data:[{type:'certificates',id:cert.id}]}}}})
  return{team:id.attributes.seedId,content:Buffer.from(data.attributes.profileContent,'base64')}
}
export async function upload(ask,app,{version,build},ipa,call=fetch,pause=wait){
  const bytes=readFileSync(ipa),{data:up}=await ask('v1/buildUploads','POST',{data:{type:'buildUploads',attributes:{cfBundleShortVersionString:version,cfBundleVersion:build,platform:'IOS'},relationships:{app:link('apps',app)}}})
  const {data:file}=await ask('v1/buildUploadFiles','POST',{data:{type:'buildUploadFiles',attributes:{assetType:'ASSET',fileName:'Szatnia.ipa',fileSize:bytes.length,uti:'com.apple.ipa'},relationships:{buildUpload:link('buildUploads',up.id)}}})
  for(const o of file.attributes.uploadOperations){
    const r=await call(o.url,{method:o.method,headers:Object.fromEntries((o.requestHeaders||[]).map(h=>[h.name,h.value])),body:bytes.subarray(o.offset,o.offset+o.length)})
    if(!r.ok)throw Error('Część '+(o.partNumber??'')+' nie dotarła: '+r.status+' '+new URL(o.url).host)
  }
  await ask('v1/buildUploadFiles/'+file.id,'PATCH',{data:{type:'buildUploadFiles',id:file.id,attributes:{uploaded:true,sourceFileChecksums:{file:{hash:createHash('md5').update(bytes).digest('hex'),algorithm:'MD5'}}}}})
  for(let i=0;i<60;i++){
    const {state}=(await ask('v1/buildUploads/'+up.id)).data.attributes
    if(['COMPLETE','FAILED'].includes(state?.state))return{id:up.id,...state}
    await pause(10000)
  }
  return{id:up.id,state:'PROCESSING'}
}
if(import.meta.url===pathToFileURL(process.argv[1]||'').href){
  const dir=process.argv[2],only=process.argv[3],file=n=>join(dir,n),run=(...a)=>execFileSync(...a,{stdio:'pipe'}).toString()
  const key=JSON.parse(readFileSync(file('key.json'),'utf8')),ask=client({ASC_KEY_ID:key.id,ASC_ISSUER_ID:key.issuer,ASC_KEY:pem(readFileSync(key.file,'utf8'))})
  const cert=await certificate(ask,dir),{team,content}=await profile(ask,cert),small=await profile(ask,cert,widget,'ONE TOUCH Widget App Store')
  rmSync(file('Payload'),{recursive:true,force:true});rmSync(file('Szatnia.ipa'),{force:true});mkdirSync(file('Payload'))
  run('unzip',['-q',file('Szatnia.zip'),'-d',file('Payload')])
  const app=file('Payload/Szatnia.app'),plist=k=>run('python3',['-I','-c','import plistlib,sys;print(plistlib.load(open(sys.argv[1],"rb"))[sys.argv[2]])',join(app,'Info.plist'),k]).trim()
  writeFileSync(join(app,'embedded.mobileprovision'),content)
  const wanted=(name,id)=>entitlements(readFileSync(fileURLToPath(new URL(name,import.meta.url)),'utf8'),team,id)
  writeFileSync(file('signed.entitlements'),wanted('Szatnia.entitlements'))
  writeFileSync(file('widget.entitlements'),wanted('Widget/Widget.entitlements',widget))
  const appex='PlugIns/SzatniaWidget.appex';writeFileSync(join(app,appex,'embedded.mobileprovision'),small.content)
  run('rcodesign',['sign','--pem-file',file('signing.key'),'--certificate-der-file',file('signing.cer'),'--team-name',team,'--entitlements-xml-file',file('signed.entitlements'),'--entitlements-xml-file',appex+':'+file('widget.entitlements'),'--timestamp-url','none',app])
  // Both signatures must say what the two share, or the widget stays empty for ever.
  for(const [path,id] of [['Szatnia',bundle],[appex+'/SzatniaWidget',widget]]){
    const seen=run('rcodesign',['print-signature-info',join(app,path)])
    if(!seen.includes(team+'.'+id+'<')||!seen.includes(team+'.'+bundle+'.shared<'))throw Error('Zły podpis: '+path)
  }
  execFileSync('zip',['-qry','Szatnia.ipa','Payload'],{cwd:dir})
  const version=plist('CFBundleShortVersionString'),build=plist('CFBundleVersion')
  console.log('Podpisane: '+version+' ('+build+'), '+Math.round(statSync(file('Szatnia.ipa')).size/1e6)+' MB, frameworki: '+(existsSync(join(app,'Frameworks'))?readdirSync(join(app,'Frameworks')).join(', '):'brak')+', reklamy: '+(plist('RewardedAdUnit').includes('3940256099942544')?'próbne':'prawdziwe')+', między meczami: '+(plist('BreakAdUnit')?'są':'brak'))
  if(only!=='sign'){
    const found=(await ask('v1/apps?limit=200&filter[bundleId]='+bundle)).data.find(x=>x.attributes.bundleId===bundle)
    if(!found)throw Error('Brakuje aplikacji w App Store Connect: Apps, plus, New App.')
    console.log(JSON.stringify(await upload(ask,found.id,{version,build},file('Szatnia.ipa')),null,1))
  }
}
