// A conversation with Google Play in the name of the owner. The key is the JSON file of a
// service account that Play Console lets in. It is read from a folder outside the
// repository and never printed.
import {readFileSync} from 'node:fs'
import {createSign} from 'node:crypto'
import {join} from 'node:path'
export const app='pl.borioop.onetouch',play='https://androidpublisher.googleapis.com/',games='https://gamesconfiguration.googleapis.com/'
const b64=x=>Buffer.from(typeof x==='string'?x:JSON.stringify(x)).toString('base64url')

// Google changes a signed note into a pass that is good for an hour.
export async function pass(key,send=fetch,now=Date.now()){
  const from=Math.floor(now/1000),note=b64({alg:'RS256',typ:'JWT'})+'.'+b64({iss:key.client_email,scope:'https://www.googleapis.com/auth/androidpublisher',aud:'https://oauth2.googleapis.com/token',iat:from,exp:from+3600})
  const signed=note+'.'+createSign('RSA-SHA256').update(note).sign(key.private_key,'base64url')
  const r=await send('https://oauth2.googleapis.com/token',{method:'POST',headers:{'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({grant_type:'urn:ietf:params:oauth:grant-type:jwt-bearer',assertion:signed})})
  const j=await r.json()
  if(!r.ok)throw Error('Google nie przyjął klucza: '+(j.error_description||j.error||r.status))
  return j.access_token
}
// Google is sometimes away for a moment. What may be said twice without harm is said again.
export const away=e=>[429,500,502,503].includes(e.status)
export async function again(work,may=away,pause=2000,times=6){
  for(let n=1;;n++)try{return await work()}catch(e){
    if(n===times||!may(e))throw e
    await new Promise(r=>setTimeout(r,pause*n))
  }
}
// ask(address,method,body): a body of bytes goes as it is, everything else as JSON.
export async function client(dir,send=fetch,pause){
  const key=JSON.parse(readFileSync(join(dir,'google.json'),'utf8')),token=await pass(key,send)
  return(url,method='GET',body,type='application/json')=>again(async()=>{
    const raw=body instanceof Uint8Array,r=await send(url,{method,headers:{authorization:'Bearer '+token,...(body?{'content-type':type}:{})},body:body?raw?body:JSON.stringify(body):undefined})
    const text=await r.text(),j=text?JSON.parse(text):{}
    if(!r.ok)throw Object.assign(Error(method+' '+new URL(url).pathname.split('/').slice(-3).join('/')+': '+(j.error?.message||r.status)),{status:r.status})
    return j
  },e=>method!=='POST'&&away(e),pause)
}
