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
export function cloud57({ask,store,key,free,now=()=>Date.now(),told=()=>{}}){
 const note=()=>{try{return JSON.parse(store().getItem('ot.cloud57'))||{}}catch{return {}}}
 const keep=n=>store().setItem('ot.cloud57',JSON.stringify(n))
 const at='career.',state={works:null,none:false,device:names71().device,asks:{},full:false,last:0}
 // behind: another device has written since these heads were read.
 let heads={},busy=false,again=false,behind=false
 const local=i=>store().getItem(key(i))
 const base=(i,sum)=>{const n=note();n.base={...n.base,[i]:sum};if(sum==null)delete n.base[i];keep(n)}
 const read=text=>{try{const p=JSON.parse(text);return Array.isArray(p?.ability)&&p.stage?p:null}catch{return null}}
 async function send(i,text){
  const sum=text?sum57(text):null,p=text?read(text):null
  if(text&&!p)return
  const head={...head57(p,sum,now(),state.device),...(text?{}:{was:heads[at+i]?.sum})}
  // `over` names the copy this one replaces. Android answers 'other' when a different one lies there.
  const r=await ask('cloud.write',{key:at+i,head:JSON.stringify(head),text:text||'',over:heads[at+i]?.at||0})
  state.full=r==='full'
  if(r==='other')behind=true
  if(r!=='ok')return
  heads[at+i]=head;base(i,sum);state.last=now()
 }
 async function fetch(i){
  const text=await ask('cloud.read',{key:at+i}),head=heads[at+i]
  return text&&sum57(text)===head?.sum&&read(text)?text:null
 }
 function put(i,text){
  const old=local(i)
  if(old)store().setItem(key(i)+'.bak',old)
  store().setItem(key(i),text);base(i,sum57(text))
 }
 async function gallery(){
  const mine=JSON.parse(store().getItem('ot.gallery')||'[]')
  let theirs=[]
  if(heads.gallery)try{theirs=JSON.parse(await ask('cloud.read',{key:'gallery'}))||[]}catch{return}
  const all=merge57(mine,theirs)
  if(all.length>mine.length){store().setItem('ot.gallery',JSON.stringify(all));told('gallery')}
  // The oldest ones wait on the phone when iCloud has no more room.
  let some=all.map(slim57),r
  const there=heads.gallery?.ids||[]
  if(there.every((x,i)=>x===same(all[i]))&&(there.length===all.length||note().gallery===all.length))return
  do{const head={ids:some.map(same),at:now()};r=await ask('cloud.write',{key:'gallery',head:JSON.stringify(head),text:JSON.stringify(some),over:heads.gallery?.at||0});if(r==='ok')heads.gallery=head;some=some.slice(0,Math.floor(some.length/2))}while(r==='full'&&some.length)
  if(r==='other')behind=true
  if(r==='ok')keep({...note(),gallery:all.length})
 }
 // `open(i)` is false while a match or a scene of this career is on the screen.
 // `fresh`: the heads have just been read again, so one more surprise waits for the next time.
 async function sync(open=()=>true,fresh=false){
  if(note().off||!state.works)return
  if(busy){again=true;return}
  busy=true
  try{
   for(const i of [1,2,3]){
    const text=local(i),mine=text?sum57(text):null,plan=plan57(mine,note().base?.[i]??null,heads[at+i]||null)
    delete state.asks[i]
    if(plan==='link'){if(note().base?.[i]!==mine)base(i,mine)}
    else if(plan==='send')await send(i,text)
    else if(plan==='end')await send(i,null)
    else if(plan==='take'&&open(i)){
     const copy=await fetch(i)
     // The player may have moved on while the copy was on its way.
     if(copy&&local(i)===text&&open(i)){put(i,copy);told('take',i)}
    }else if(plan==='ask')state.asks[i]=heads[at+i]
   }
   await gallery()
  }catch{}
  const look=behind&&!fresh
  behind=false
  if(look)try{learn(await ask('cloud.heads'))}catch{}
  busy=false
  if(look||again){again=false;return sync(open,look)}
 }
 const learn=r=>{
  state.works=!!r?.works;state.none=!!r?.none;state.device=r?.device||state.device;heads={}
  // The copies of another account have nothing in common with what this phone sent before.
  if(r?.who){const who=sum57(r.who),n=note();if(n.who!==who){if(n.who){delete n.base;delete n.gallery}keep({...n,who});if(n.who)told('who')}}
  for(const [k,v] of Object.entries(r?.heads||{}))try{heads[k]=JSON.parse(v)}catch{}
 }
 return {state,
  on:()=>!note().off,
  turn(on){const n=note();if(on)delete n.off;else n.off=true;keep(n)},
  async start(open){learn(await ask('cloud.start'));await sync(open)},
  async news(open){learn(await ask('cloud.heads'));await sync(open)},
  sync,
  // The answer of the player: 'mine' stays, 'cloud' replaces it, 'both' puts the copy in a free place.
  async choose(i,what){
   const head=heads[at+i]
   if(!state.asks[i])return false
   if(what==='mine')await send(i,local(i))
   else if(head.gone){store().setItem(key(i)+'.bak',local(i));store().removeItem(key(i));base(i,null)}
   else{
    const copy=await fetch(i)
    if(!copy)return false
    if(what==='both'){
     const j=free()
     if(!j)return false
     store().setItem(key(j),copy)
     await send(i,local(i));await send(j,copy)
    }else put(i,copy)
   }
   delete state.asks[i]
   if(behind)await sync(()=>false)
   return true
  }
 }
}
