// v57: the careers in iCloud. Two phones can play the same career, so a copy is
// replaced without a question only when nothing would be lost. In every other case
// the player sees both and decides.
import {team} from './world.mjs'
import {names71} from './phone71.mjs'
import {newer90,version90,world90} from './lands90.mjs'
import {read90,pack90,unpack90} from './save90.mjs'
// The fingerprint of a saved text.
export function sum57(text){
 let a=2166136261,b=5381
 for(let i=0;i<text.length;i++){const x=text.charCodeAt(i);a=Math.imul(a^x,16777619);b=Math.imul(b,33)^x}
 return (a>>>0).toString(36)+(b>>>0).toString(36)+text.length.toString(36)
}
// v90: a career with more countries than package 88 knows travels with its version in front
// of the text. Package 88 finds no career in such a copy: it does not open it, and it puts
// nothing in its place before the player has chosen that. The fingerprint is the one of the save
// on the phone. The text itself is the small one of save90.mjs.
export const seal90=(text,v)=>v>2?'v'+v+'|'+text:text
export const open90=text=>{const m=/^v(\d+)\|/.exec(text||'');return m?[+m[1],text.slice(m[0].length)]:[2,text]}
// What the other phone needs to know before it opens the whole career.
export function head57(p,sum,now,device){
 return {sum,at:now,device,...(p?{name:p.name,number:p.number,season:p.season,played:p.played,goals:p.goals,club:p.world?team(p.world.me):'',...(version90(p)>2?{v:version90(p)}:{})}:{gone:true})}
}
// local: the fingerprint of the save on this phone, or null. base: the last common
// one, or null. cloud: the head of the copy, or null.
export function plan57(local,base,cloud){
 if(!cloud)return local?'send':'none'
 if(cloud.gone)return local?base===cloud.was&&local!==base?'send':base?'ask':'send':'none'
 if(local===cloud.sum)return 'link'
 if(!local)return base===cloud.sum?'end':'take'
 if(base===cloud.sum)return 'send'
 if(base===local)return 'take'
 return 'ask'
}
// A finished career without the tables of the world: the gallery shows the same.
const heavy=['records','events','rosters','history','calendar','saga40']
export function slim57(p){
 const q={...p};delete q.badgeNotice;delete q.report
 if(q.world){q.world={...q.world};for(const k of heavy)delete q.world[k]}
 return q
}
const same=p=>[p.name,p.number,p.played,p.goals,p.assists,p.season].join('|')
// A career without the marks that are no progress: the drawn weather of the next match and
// what has already been looked at.
const bare57=({previewSeed,seen86,badgeNotice,...p})=>sum57(JSON.stringify(p))
// The later save of every device from both lists.
const all57=(a={},b={})=>{const o={...a};for(const k in b)o[k]=Math.max(o[k]||0,b[k]);return o}
// Both galleries together, the ones of this phone first. Nothing disappears.
export function merge57(mine,theirs){
 const have=new Set(mine.map(same))
 return [...mine,...theirs.filter(p=>!have.has(same(p)))]
}
// Returns only when the text is on the disk, and throws when there is no room for it.
export const sure57=(store,k,text)=>store.sureItem?store.sureItem(k,text):store.setItem(k,text)
// The game writes through `store` and keeps its notes under `ot.cloud57`.
export function cloud57({ask,store,key,now=()=>Date.now(),told=()=>{}}){
 const note=()=>{try{return JSON.parse(store().getItem('ot.cloud57'))||{}}catch{return {}}}
 const keep=n=>store().setItem('ot.cloud57',JSON.stringify(n))
 const at='career.',state={works:null,none:false,device:names71().device,asks:{},newer:{},full:false,last:0}
 // behind: another device has written since these heads were read.
 let heads={},busy=false,again=false,behind=false
 const picking={}
 const local=i=>store().getItem(key(i))
 // Every copy lists the last save of each device it contains (`seen`), so a copy that lacks
 // one of those known here is noticed. The device has a random name for that.
 const me=()=>{const n=note();if(!n.me)keep({...n,me:n.me=Math.random().toString(36).slice(2,10)});return n.me}
 // What is common from now on: the fingerprint, the last save of every device inside that copy
 // and, when this phone has the same career, its fingerprint without the marks.
 const base=(i,sum,seen,p)=>{
  const n=note()
  for(const [k,v] of [['base',sum],['seen',seen||{}],['bare',p?bare57(p):null],['tried']]){n[k]={...n[k],[i]:v};if(sum==null||v==null)delete n[k][i]}
  keep(n)
 }
 const tried=(i,list)=>{const n=note();keep({...n,tried:{...n.tried,[i]:list}})}
 // A place for another career: empty here and in the cloud.
 const room=()=>[1,2,3].find(j=>!local(j)&&(!heads[at+j]||heads[at+j].gone))
 // The same text is asked about several times in a row, so it is opened once. Nobody changes what this gives.
 let opened={}
 const read=text=>{
  if(opened.text!==text){opened={text,p:null};try{const p=read90(text);if(Array.isArray(p?.ability)&&p.stage)opened.p=p}catch{}}
  return opened.p
 }
 // Packing takes a while, so it is done in pieces with room for a finger in between. When the
 // player leaves the game the timers of the page stand still, but the copy has to go out now:
 // then there are no breaks, and the next look (`wake`) ends the one that has begun.
 let wake=()=>{}
 const rest=()=>globalThis.document?.hidden?null:new Promise(go=>{wake=go;setTimeout(go)})
 async function send(i,text){
  const sum=text?sum57(text):null,p=text?read(text):null
  if(text&&!p||newer90(p))return
  const there=heads[at+i]?.at,small=version90(p)>2?await pack90(text,rest,p):text
  // The player may have turned the copies off meanwhile, or another copy has come. It is looked at first.
  if(!live())return
  if(heads[at+i]?.at!==there){behind=true;return}
  // The time of this device never goes back in the list, whatever happens to its clock.
  const time=now(),id=me(),seen=all57(note().seen?.[i],heads[at+i]?.seen),mark=seen[id]=Math.max(time,(seen[id]||0)+1)
  const head={...head57(p,sum,time,state.device),...(text?{}:{was:heads[at+i]?.sum}),seen}
  // An answer can get lost although the copy has arrived: these are known as ours later.
  const before=note().tried?.[i]||[]
  if(sum)tried(i,[...before,[sum,mark]].slice(-9))
  // `over` names the copy this one replaces. Android answers 'other' when a different one lies there.
  const r=await ask('cloud.write',{key:at+i,head:JSON.stringify(head),text:text?seal90(small,version90(p)):'',over:heads[at+i]?.at||0})
  state.full=r==='full'
  if(r==='other')behind=true
  if(sum&&(r==='other'||r==='full'))tried(i,before)
  if(r!=='ok')return
  heads[at+i]=head;base(i,sum,seen,p);state.last=now()
 }
 async function fetch(i){
  const [v,small]=open90(await ask('cloud.read',{key:at+i})),head=heads[at+i]
  // A text that does not open to the save it was made of is no copy.
  const text=v<=world90&&small&&await unpack90(small,rest).catch(()=>null),p=text&&sum57(text)===head?.sum&&read(text)
  return p&&!newer90(p)&&heads[at+i]?.at===head.at?text:null
 }
 function put(i,text){
  const old=local(i)
  if(old)sure57(store(),key(i)+'.bak',old)
  sure57(store(),key(i),text);base(i,sum57(text),heads[at+i]?.seen,read(text))
 }
 // Would this copy lose matches of this phone? It has to contain every save known here. An
 // older version of the game, or a phone set up from the backup of another one, gives no
 // exact answer: then it has to be the same player with no fewer matches.
 // A copy without the countries this career already plays in comes from an older game.
 const loses=(i,p,there)=>{
  if(version90(p)>(there.v||2))return true
  const {me,seen}=note(),had=seen?.[i]||{},got=there.seen,ids=Object.keys(had)
  if(got&&ids.some(d=>!(got[d]>=had[d])))return true
  if(got&&ids.length&&got[me]===had[me])return false
  return !!p&&(there.name!==p.name||there.number!==p.number||there.played<p.played)
 }
 async function gallery(){
  let theirs=[]
  if(heads.gallery)try{const text=await ask('cloud.read',{key:'gallery'});if(!text)return;const [v,list]=open90(text);if(v>world90)return;theirs=JSON.parse(list)}catch{return}
  // Read only now: a career may have ended while the copy was on its way.
  const mine=JSON.parse(store().getItem('ot.gallery')||'[]'),all=merge57(mine,theirs),have=new Set(all.map(same))
  if(all.length>mine.length){store().setItem('ot.gallery',JSON.stringify(all));told('gallery')}
  // The oldest ones wait on the phone when iCloud has no more room.
  let some=all.map(slim57),r,sent=0
  const there=heads.gallery?.ids||[]
  if(there.every(x=>have.has(x))&&(there.length===all.length||note().gallery===all.length&&there.length>=(note().sent||1)))return
  do{const head={ids:some.map(same),at:now()};r=await ask('cloud.write',{key:'gallery',head:JSON.stringify(head),text:seal90(JSON.stringify(some),Math.max(0,...some.map(version90))),over:heads.gallery?.at||0});if(r==='ok'){heads.gallery=head;sent=some.length}some=some.slice(0,Math.floor(some.length/2))}while(r==='full'&&some.length)
  if(r==='other')behind=true
  if(r==='ok')keep({...note(),gallery:all.length,sent})
 }
 const live=()=>state.works&&!note().off
 // `open(i)` is false while a match or a scene of this career is on the screen.
 // `fresh`: the heads have just been read again, so one more surprise waits for the next time.
 async function sync(open=()=>true,fresh=false){
  if(!live())return
  if(busy){again=true;wake();return}
  busy=true
  try{
   for(const i of [1,2,3]){
    if(!live())break
    const text=local(i),mine=text?sum57(text):null,there=heads[at+i]||null
    // v90: a career of a newer game, here or in the copy, waits for the update of this one.
    delete state.newer[i]
    if(there?.v>world90||text&&newer90(read(text))){state.newer[i]=true;delete state.asks[i];continue}
    const lost=note().tried?.[i]||[]
    if(there?.sum&&lost.some(([s])=>s===there.sum))base(i,there.sum,there.seen,there.sum===mine?read(text):null)
    // Sent without an answer, and the other device has already gone on from it.
    else if(there?.seen)for(const [s,t] of lost)if(s===mine&&there.seen[note().me]>=t)base(i,mine,there.seen,read(text))
    const last=note().base?.[i]??null
    // Only marks have changed here since the common save: nothing would be lost, and nothing is sent.
    const calm=text&&there&&last&&last!==mine&&mine!==there.sum&&note().bare?.[i]===bare57(read(text)||{})
    let plan=calm&&there.sum===last?'none':plan57(calm?last:mine,last,there)
    // Two saves made without a network are settled by the store on its own. When something
    // known here did not get into the copy, the player decides.
    if(plan==='take'&&text&&loses(i,read(text),there))plan='ask'
    delete state.asks[i]
    if(plan==='link'){if(last!==mine)base(i,mine,there.seen,read(text))}
    else if(plan==='send')await send(i,text)
    else if(plan==='end')await send(i,null)
    else if(plan==='take'&&open(i)){
     const copy=await fetch(i)
     // The player may have moved on while the copy was on its way.
     if(copy&&local(i)===text&&open(i))try{put(i,copy);told('take',i)}catch{}
    }else if(plan==='ask'&&live())state.asks[i]=heads[at+i]
   }
   if(live())await gallery()
  }catch{}
  const look=behind&&!fresh
  behind=false
  if(look)try{learn(await ask('cloud.heads'))}catch{}
  busy=false;opened={}
  if(look||again){again=false;return sync(open,look)}
 }
 const learn=r=>{
  state.works=!!r?.works;if(!state.works)state.asks={}
  state.none=!!r?.none;state.device=r?.device||state.device;heads={}
  // A phone set up from the backup of another one is a different device.
  const n=note(),own=r?.id??r?.device;if(own&&n.device!==own){if(n.device)delete n.me;keep({...n,device:own})}
  // The copies of another account have nothing in common with what this phone sent before.
  if(r?.who){const who=sum57(r.who),n=note();if(n.who!==who){if(n.who)for(const k of ['base','seen','bare','tried','gallery','sent'])delete n[k];keep({...n,who});if(n.who)told('who')}}
  for(const [k,v] of Object.entries(r?.heads||{}))try{heads[k]=JSON.parse(v)}catch{}
 }
 async function answer(i,what,shown,early=()=>{},open=()=>true){
  const head=heads[at+i]
  if(!state.asks[i]||!head)return false
  if(shown!=null&&head.at!==shown){state.asks[i]=head;return true}
  // The answer counts also when the copy can be sent only later: `early` opens the career at once.
  const stay=()=>{base(i,head.gone?null:head.sum,all57(note().seen?.[i],head.seen));delete state.asks[i];early();return send(i,local(i))}
  if(what==='mine')await stay()
  else if(head.gone){store().setItem(key(i)+'.bak',local(i));store().removeItem(key(i));base(i,null)}
  else{
   const text=local(i),copy=await fetch(i)
   if(!copy||local(i)!==text||!open(i))return false
   if(what==='both'){
    const j=[1,2,3].find(j=>j!==i&&local(j)===copy)||room()
    if(!j)return false
    try{sure57(store(),key(j),copy)}catch{return false}
    base(j,null)
    await stay()
   }else try{put(i,copy)}catch{return false}
  }
  delete state.asks[i]
  // Sends also the copy in its new place, unless another career has appeared there meanwhile.
  if(behind||what==='both')await sync(j=>j!==i&&open(j))
  return true
 }
 return {state,
  on:()=>!note().off,
  turn(on){const n=note();if(on)delete n.off;else{n.off=true;state.asks={}}keep(n)},
  async start(open){learn(await ask('cloud.start'));await sync(open)},
  async news(open){learn(await ask('cloud.heads'));await sync(open)},
  sync,room,
  // The answer of the player: 'mine' stays, 'cloud' replaces it, 'both' puts the copy in a free place.
  // `shown` is the time of the copy on the screen: when a newer one has come, the player sees that one first.
  // One answer at a time for a career: a second tap waits for the first and says null, nothing to do.
  choose(i,...x){return picking[i]?picking[i].then(()=>null):picking[i]=answer(i,...x).finally(()=>{delete picking[i];opened={}})}
 }
}
