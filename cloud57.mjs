// v57: the careers in iCloud. Two phones can play the same career, so a copy is
// replaced without a question only when nothing would be lost. In every other case
// the player sees both and decides.
import {team} from './world.mjs'
import {names71} from './phone71.mjs'
// The fingerprint of a saved text.
export function sum57(text){
 let a=2166136261,b=5381
 for(let i=0;i<text.length;i++){const x=text.charCodeAt(i);a=Math.imul(a^x,16777619);b=Math.imul(b,33)^x}
 return (a>>>0).toString(36)+(b>>>0).toString(36)+text.length.toString(36)
}
// What the other phone needs to know before it opens the whole career.
export function head57(p,sum,now,device){
 return {sum,at:now,device,...(p?{name:p.name,number:p.number,season:p.season,played:p.played,goals:p.goals,club:p.world?team(p.world.me):''}:{gone:true})}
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
// Both galleries together, the ones of this phone first. Nothing disappears.
export function merge57(mine,theirs){
 const have=new Set(mine.map(same))
 return [...mine,...theirs.filter(p=>!have.has(same(p)))]
}
// The game writes through `store` and keeps its notes under `ot.cloud57`.
export function cloud57({ask,store,key,now=()=>Date.now(),told=()=>{}}){
 const note=()=>{try{return JSON.parse(store().getItem('ot.cloud57'))||{}}catch{return {}}}
 const keep=n=>store().setItem('ot.cloud57',JSON.stringify(n))
 const at='career.',state={works:null,none:false,device:names71().device,asks:{},full:false,last:0}
 // behind: another device has written since these heads were read.
 let heads={},busy=false,again=false,behind=false,picking=null
 const local=i=>store().getItem(key(i))
 // Every copy lists the last save of each device it contains (`seen`), so a copy that does
 // not know the last one of this device is noticed. The device has a random name for that.
 const me=()=>{const n=note();if(!n.me)keep({...n,me:n.me=Math.random().toString(36).slice(2,10)});return n.me}
 // What is common from now on: the fingerprint and the save of this device inside that copy.
 const base=(i,sum,head)=>{
  const n=note();n.base={...n.base,[i]:sum};n.mine={...n.mine,[i]:head?.seen?.[n.me]||0};n.tried={...n.tried};delete n.tried[i]
  if(sum==null){delete n.base[i];delete n.mine[i]}
  keep(n)
 }
 const tried=(i,list)=>{const n=note();keep({...n,tried:{...n.tried,[i]:list}})}
 // A place for another career: empty here and in the cloud.
 const room=()=>[1,2,3].find(j=>!local(j)&&(!heads[at+j]||heads[at+j].gone))
 const read=text=>{try{const p=JSON.parse(text);return Array.isArray(p?.ability)&&p.stage?p:null}catch{return null}}
 async function send(i,text){
  const sum=text?sum57(text):null,p=text?read(text):null
  if(text&&!p)return
  const time=now(),head={...head57(p,sum,time,state.device),...(text?{}:{was:heads[at+i]?.sum}),seen:{...heads[at+i]?.seen,[me()]:time}}
  // An answer can get lost although the copy has arrived: these are known as ours later.
  const before=note().tried?.[i]||[]
  if(sum)tried(i,[...before,sum].slice(-9))
  // `over` names the copy this one replaces. Android answers 'other' when a different one lies there.
  const r=await ask('cloud.write',{key:at+i,head:JSON.stringify(head),text:text||'',over:heads[at+i]?.at||0})
  state.full=r==='full'
  if(r==='other')behind=true
  if(sum&&(r==='other'||r==='full'))tried(i,before)
  if(r!=='ok')return
  heads[at+i]=head;base(i,sum,head);state.last=now()
 }
 async function fetch(i){
  const text=await ask('cloud.read',{key:at+i}),head=heads[at+i]
  return text&&sum57(text)===head?.sum&&read(text)?text:null
 }
 function put(i,text){
  const old=local(i)
  if(old)store().setItem(key(i)+'.bak',old)
  store().setItem(key(i),text);base(i,sum57(text),heads[at+i])
 }
 async function gallery(){
  let theirs=[]
  if(heads.gallery)try{const text=await ask('cloud.read',{key:'gallery'});if(!text)return;theirs=JSON.parse(text)}catch{return}
  // Read only now: a career may have ended while the copy was on its way.
  const mine=JSON.parse(store().getItem('ot.gallery')||'[]'),all=merge57(mine,theirs),have=new Set(all.map(same))
  if(all.length>mine.length){store().setItem('ot.gallery',JSON.stringify(all));told('gallery')}
  // The oldest ones wait on the phone when iCloud has no more room.
  let some=all.map(slim57),r
  const there=heads.gallery?.ids||[]
  if(there.every(x=>have.has(x))&&(there.length===all.length||note().gallery===all.length))return
  do{const head={ids:some.map(same),at:now()};r=await ask('cloud.write',{key:'gallery',head:JSON.stringify(head),text:JSON.stringify(some),over:heads.gallery?.at||0});if(r==='ok')heads.gallery=head;some=some.slice(0,Math.floor(some.length/2))}while(r==='full'&&some.length)
  if(r==='other')behind=true
  if(r==='ok')keep({...note(),gallery:all.length})
 }
 const live=()=>state.works&&!note().off
 // `open(i)` is false while a match or a scene of this career is on the screen.
 // `fresh`: the heads have just been read again, so one more surprise waits for the next time.
 async function sync(open=()=>true,fresh=false){
  if(!live())return
  if(busy){again=true;return}
  busy=true
  try{
   for(const i of [1,2,3]){
    if(!live())break
    const text=local(i),mine=text?sum57(text):null,there=heads[at+i]||null
    if(there?.sum&&note().tried?.[i]?.includes(there.sum))base(i,there.sum,there)
    let plan=plan57(mine,note().base?.[i]??null,there)
    // Two saves made without a network are settled by the store on its own. When the last one
    // of this device did not get into the copy, the player decides.
    if(plan==='take'&&text&&there.seen&&(there.seen[note().me]||0)<(note().mine?.[i]||0))plan='ask'
    delete state.asks[i]
    if(plan==='link'){if(note().base?.[i]!==mine)base(i,mine,there)}
    else if(plan==='send')await send(i,text)
    else if(plan==='end')await send(i,null)
    else if(plan==='take'&&open(i)){
     const copy=await fetch(i)
     // The player may have moved on while the copy was on its way.
     if(copy&&local(i)===text&&open(i)){put(i,copy);told('take',i)}
    }else if(plan==='ask'&&live())state.asks[i]=heads[at+i]
   }
   if(live())await gallery()
  }catch{}
  const look=behind&&!fresh
  behind=false
  if(look)try{learn(await ask('cloud.heads'))}catch{}
  busy=false
  if(look||again){again=false;return sync(open,look)}
 }
 const learn=r=>{
  state.works=!!r?.works;if(!state.works)state.asks={}
  state.none=!!r?.none;state.device=r?.device||state.device;heads={}
  // The copies of another account have nothing in common with what this phone sent before.
  if(r?.who){const who=sum57(r.who),n=note();if(n.who!==who){if(n.who)for(const k of ['base','mine','tried','gallery'])delete n[k];keep({...n,who});if(n.who)told('who')}}
  for(const [k,v] of Object.entries(r?.heads||{}))try{heads[k]=JSON.parse(v)}catch{}
 }
 async function answer(i,what,shown){
  const head=heads[at+i]
  if(!state.asks[i]||!head)return false
  if(shown!=null&&head.at!==shown){state.asks[i]=head;return true}
  // The answer counts also when the copy can be sent only later.
  const stay=()=>{base(i,head.gone?null:head.sum,head);return send(i,local(i))}
  if(what==='mine')await stay()
  else if(head.gone){store().setItem(key(i)+'.bak',local(i));store().removeItem(key(i));base(i,null)}
  else{
   const text=local(i),copy=await fetch(i)
   if(!copy||local(i)!==text)return false
   if(what==='both'){
    const j=[1,2,3].find(j=>j!==i&&local(j)===copy)||room()
    if(!j)return false
    store().setItem(key(j),copy);base(j,null)
    await stay()
   }else put(i,copy)
  }
  delete state.asks[i]
  // Sends also the copy in its new place, unless another career has appeared there meanwhile.
  if(behind||what==='both')await sync(j=>j!==i)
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
  // One answer at a time: a second tap waits for the first.
  choose(...x){return picking||=answer(...x).finally(()=>{picking=null})}
 }
}
