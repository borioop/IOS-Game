// Talks to App Store Connect before the build, so a wrong key or a missing app
// is found in seconds and explained in plain Polish. Used by testflight.yml.
import {createPrivateKey,sign} from 'node:crypto'
import {appendFileSync,writeFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
export const bundle='pl.borioop.Szatnia'
const need={ASC_KEY_ID:[/^[A-Z0-9]{10}$/,'10 znaków, kolumna „Key ID”'],
  ASC_ISSUER_ID:[/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i,'długi numer z kreskami, „Issuer ID” nad tabelą kluczy'],
  ASC_KEY:[/^-----BEGIN PRIVATE KEY-----\n[A-Za-z0-9+/=\n]{150,}\n-----END PRIVATE KEY-----\n$/,'cała treść pliku .p8 otwartego w Notatniku']}
// A key pasted from Notepad may lose its line breaks or gain spaces.
export function pem(text){
  const body=String(text||'').replace(/-----[^-]+-----/g,'').replace(/\s+/g,'')
  return body?'-----BEGIN PRIVATE KEY-----\n'+body.match(/.{1,64}/g).join('\n')+'\n-----END PRIVATE KEY-----\n':''
}
// 'none' when nothing has been filled in yet, otherwise the list of mistakes.
export function secrets(env){
  const s={ASC_KEY_ID:(env.ASC_KEY_ID||'').trim(),ASC_ISSUER_ID:(env.ASC_ISSUER_ID||'').trim(),ASC_KEY:pem(env.ASC_KEY)}
  if(!Object.values(s).some(Boolean))return{state:'none',s,wrong:[]}
  const wrong=Object.keys(need).filter(k=>!need[k][0].test(s[k])).map(k=>(s[k]?'Sekret '+k+' wygląda na błędny':'Brakuje sekretu '+k)+': '+need[k][1]+'.')
  return{state:wrong.length?'wrong':'ready',s,wrong}
}
const b64=x=>Buffer.from(x).toString('base64url')
export function token(s,now=Date.now()){
  const iat=Math.floor(now/1000),head=b64(JSON.stringify({alg:'ES256',kid:s.ASC_KEY_ID,typ:'JWT'}))+'.'+
    b64(JSON.stringify({iss:s.ASC_ISSUER_ID,iat,exp:iat+600,aud:'appstoreconnect-v1'}))
  return head+'.'+sign('sha256',Buffer.from(head),{key:createPrivateKey(s.ASC_KEY),dsaEncoding:'ieee-p1363'}).toString('base64url')
}
// Registers the identifier when it is missing, then looks for the app itself.
export async function ready(s,call=fetch){
  const ask=async(path,body)=>{
    const r=await call('https://api.appstoreconnect.apple.com/v1/'+path,{method:body?'POST':'GET',
      headers:{authorization:'Bearer '+token(s),'content-type':'application/json'},...(body?{body:JSON.stringify(body)}:{})})
    const json=await r.json().catch(()=>({}))
    if(r.ok)return json.data
    const why=json.errors?.[0]?.detail||''
    if(r.status===401)throw Error('Apple nie przyjęło klucza. Sprawdź, czy wszystkie trzy sekrety pochodzą z tego samego klucza. '+why)
    if(r.status===403)throw Error('Klucz nie ma uprawnień albo czeka nowa umowa. Klucz musi mieć rolę Admin, a umowy zatwierdzasz na developer.apple.com/account. '+why)
    throw Error('Apple odpowiedziało błędem '+r.status+'. '+why)
  }
  // The filter also matches longer names, so the exact one is picked here.
  let id=(await ask('bundleIds?limit=200&filter[identifier]='+bundle)).find(x=>x.attributes.identifier===bundle)
  if(!id)id=await ask('bundleIds',{data:{type:'bundleIds',attributes:{identifier:bundle,name:'ONE TOUCH',platform:'IOS'}}})
  const app=(await ask('apps?limit=200&filter[bundleId]='+bundle)).find(x=>x.attributes.bundleId===bundle)
  if(!app)throw Error('Klucz działa, a identyfikator '+bundle+' jest już zarejestrowany. Został jeden krok: na appstoreconnect.apple.com wybierz Apps, kliknij plus, New App i wskaż ten identyfikator.')
  return{team:id.attributes.seedId,app:app.attributes.name}
}
if(import.meta.url===pathToFileURL(process.argv[1]||'').href){
  const {state,s,wrong}=secrets(process.env),out=line=>appendFileSync(process.env.GITHUB_OUTPUT||'/dev/null',line+'\n')
  if(state==='none')console.log('::notice::Kluczy jeszcze nie ma. Gra tylko się zbuduje, nic nie zostanie wysłane.'),out('send=no')
  else try{
    if(state==='wrong')throw Error(wrong.join(' '))
    const {team,app}=await ready(s)
    writeFileSync(process.env.KEY_FILE,s.ASC_KEY,{mode:0o600})
    out('send=yes');out('team='+team);out('key='+s.ASC_KEY_ID);out('issuer='+s.ASC_ISSUER_ID)
    console.log('Klucze działają. Aplikacja: '+app)
  }catch(e){console.log('::error::'+e.message);process.exitCode=1}
}
