// The header, the search picture and the three films of the App Store page in every language
// (APP_STORE.md, 5a and 5b): node ios/media.mjs <directory with key.json> <directory with films>
// Apple takes them only into a version that can still be changed. What already lies there stays:
// a film is known by its file name and what is inside, a header by the picture it shows.
import {readFileSync,existsSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {execFileSync} from 'node:child_process'
import {join,dirname} from 'node:path'
import {fileURLToPath,pathToFileURL} from 'node:url'
import {client} from './send.mjs'
import {bundle,pem} from './testflight.mjs'
const root=join(dirname(fileURLToPath(import.meta.url)),'..'),link=(type,id)=>({data:{type,id}})
export const headers=[['naglowek','PRODUCT_PAGE_HEADER_ASSET'],['szukaj','APP_STORE_SEARCH_RESULTS_ASSET']]
export const devices=[['ip','IPHONE_67'],['pad','IPAD_PRO_3GEN_129']]
// Every film with the frame Apple shows before it plays.
export const films=[['1-gole','00:00:14:00'],['2-podania','00:00:12:15'],['3-kariera','00:00:18:15']]
const put=async(send,data,bytes,what)=>{for(const o of data.attributes.uploadOperations||[]){
  const r=await send(o.url,{method:o.method,headers:Object.fromEntries((o.requestHeaders||[]).map(h=>[h.name,h.value])),body:bytes.subarray(o.offset,o.offset+o.length)})
  if(!r.ok)throw Error(what+': '+r.status)
}}
// Apple takes a header only as PNG; the repository keeps lighter JPG copies.
export const png=file=>{
  const at=join(root,'appstore/naglowek',file);if(existsSync(at))return readFileSync(at)
  return execFileSync('ffmpeg',['-v','error','-i',at.replace(/png$/,'jpg'),'-pix_fmt','rgb24','-c:v','png','-f','image2pipe','-'],{maxBuffer:2**27})
}
export async function open(ask){
  const app=(await ask('v1/apps?filter[bundleId]='+bundle)).data[0].id
  const version=(await ask('v1/apps/'+app+'/appStoreVersions?limit=5')).data.find(v=>['PREPARE_FOR_SUBMISSION','REJECTED','DEVELOPER_REJECTED','METADATA_REJECTED'].includes(v.attributes.appStoreState))
  if(!version)throw Error('No version that can be changed')
  return {app,places:(await ask('v1/appStoreVersions/'+version.id+'/appStoreVersionLocalizations?limit=50')).data}
}
// One picture in Apple's library serves every page in its language (es-ES and es-MX).
export async function covers(ask,{app,places},send=fetch,say=()=>{},picture=png){
  const known={};let added=0
  for(const p of places){
    const locale=p.attributes.locale,lang=locale.slice(0,2),there=(await ask('v1/appStoreVersionLocalizations/'+p.id+'/placements?limit=50&include=image'))
    for(const [name,type] of headers){
      const file=name+'-'+lang+'.png',old=there.data.find(x=>x.attributes.placementType===type),shown=there.included?.find(i=>i.id===old?.relationships?.image?.data?.id)?.attributes.fileName
      if(old&&shown===file)continue
      if(!known[file]){
        const bytes=picture(file),{data}=await ask('v1/appAssetLibraryImages','POST',{data:{type:'appAssetLibraryImages',attributes:{category:'CREATIVE_ASSETS',fileName:file,fileSize:bytes.length},relationships:{assetLibrary:link('appAssetLibraries',app)}}})
        await put(send,data,bytes,file);await ask('v1/appAssetLibraryImages/'+data.id,'PATCH',{data:{type:'appAssetLibraryImages',id:data.id,attributes:{uploaded:true}}});known[file]=data.id
      }
      if(old)await ask('v1/appAssetLibraryPlacements/'+old.id,'DELETE')
      await ask('v1/appAssetLibraryPlacements','POST',{data:{type:'appAssetLibraryPlacements',attributes:{placementType:type},relationships:{image:link('appAssetLibraryImages',known[file]),appStoreVersionLocalization:link('appStoreVersionLocalizations',p.id)}}})
      added++;say(locale+' '+file)
    }
  }
  return added
}
export async function previews(ask,{places},folder,send=fetch,say=()=>{}){
  let added=0
  for(const p of places)for(const [kind,type] of devices){
    const locale=p.attributes.locale,lang=locale.slice(0,2),files=films.map(([n,at])=>[n+'-'+kind+'-'+lang+'.mp4',at]).filter(([f])=>existsSync(join(folder,f)));if(!files.length)continue
    let set=(await ask('v1/appStoreVersionLocalizations/'+p.id+'/appPreviewSets')).data.find(x=>x.attributes.previewType===type)?.id
    if(!set)set=(await ask('v1/appPreviewSets','POST',{data:{type:'appPreviewSets',attributes:{previewType:type},relationships:{appStoreVersionLocalization:link('appStoreVersionLocalizations',p.id)}}})).data.id
    const there=(await ask('v1/appPreviewSets/'+set+'/appPreviews')).data
    for(const [file,at] of files){
      const bytes=readFileSync(join(folder,file)),sum=createHash('md5').update(bytes).digest('hex'),old=there.find(x=>x.attributes.fileName===file)
      if(old&&(old.attributes.sourceFileChecksum??sum)===sum)continue
      if(old)await ask('v1/appPreviews/'+old.id,'DELETE')
      const {data}=await ask('v1/appPreviews','POST',{data:{type:'appPreviews',attributes:{fileName:file,fileSize:bytes.length,mimeType:'video/mp4',previewFrameTimeCode:at},relationships:{appPreviewSet:link('appPreviewSets',set)}}})
      await put(send,data,bytes,file)
      await ask('v1/appPreviews/'+data.id,'PATCH',{data:{type:'appPreviews',id:data.id,attributes:{uploaded:true,sourceFileChecksum:sum}}})
      added++;say(locale+' '+file)
    }
  }
  return added
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const k=JSON.parse(readFileSync(join(process.argv[2],'key.json'),'utf8')),ask=client({ASC_KEY_ID:k.id,ASC_ISSUER_ID:k.issuer,ASC_KEY:pem(readFileSync(k.file,'utf8'))}),page=await open(ask)
  await covers(ask,page,fetch,console.log);if(process.argv[3])await previews(ask,page,process.argv[3],fetch,console.log)
}
