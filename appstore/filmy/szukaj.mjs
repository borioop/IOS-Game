// Looks for the prettiest goals and passes with the real rules of the match:
// node appstore/filmy/szukaj.mjs <out.json> <seconds> <worker> <workers>
// SET=2 looks only on the grounds of the second set, LOOK=<name> on one ground, SEED gives other tries.
import {writeFileSync} from 'node:fs'
import {plan,decode,KINDS} from '../../scenarios.mjs'
import {update,press,act,intent} from '../../game.mjs'
import {approach,position,impact} from '../../contact.mjs'
import {force65,spin53} from '../../real53.mjs'
import {CHIP67} from '../../physics.mjs'
import {looks,second,config,dress,begin,sky,W,H} from './swiat.mjs'
const [out,seconds=50,me=0,all=1]=process.argv.slice(2).map((x,i)=>i?Number(x):x)
let q=(me+1)*7919+Number(process.env.SEED||0);const rnd=()=>{q=(q+0x6d2b79f5)|0;let x=Math.imul(q^(q>>>15),1|q);x^=x+Math.imul(x^(x>>>7),61|x);return ((x^(x>>>14))>>>0)/4294967296},pick=l=>l[Math.floor(rnd()*l.length)],span=(a,b)=>a+rnd()*(b-a)
export const WAIT=27,PULL=66,FPS=60
// One try: the same steps the page makes for the same finger.
export function play(fresh,m){
 const s=structuredClone(fresh),dt=1/120
 for(let i=0;i<WAIT*2;i++)update(s,dt)
 for(let i=0;i<PULL*2;i++){s.aiming=true;s.aimAngle=i>10?m.angle:null;press(s,dt);update(s,dt);if(s.phase!=='aim')return null}
 s.aiming=false;s.aimAngle=null
 const kind=intent(s,m.angle),aim={angle:m.angle,power:m.power,kind,length:99}
 const path=approach(s,kind,m.power);aim.corner=s.restart==='corner'
 const n=path.stationary?0:Math.ceil(m.f*path.duration*FPS),ball=position(path,n/FPS,W,H)
 const hit=impact(aim,ball,ball.x+m.u*ball.r,ball.y+m.v*ball.r);if(!hit)return null
 hit.spin*=spin53(s.attrs.technique,!aim.corner);hit.angle+=hit.contact.u*.095*(s.challenge||0)*(hit.kind==='pass'?1.4-(m.vision??.5):1)
 const from={x:s.ball.x,y:s.ball.y};if(!act(s,hit))return null
 let top=0,bend=0,near=9,t=0,line=null;const named=s.kind
 const track=[];while(s.phase!=='end'&&t<9){update(s,dt);t+=dt;const b=s.ball;if(!s.finish){top=Math.max(top,b.z);track.push([b.x,b.y]);if(b.y<4&&b.y>-.2)near=Math.min(near,Math.hypot(s.keeper.x-b.x,s.keeper.y-b.y))}else if(!line)line=[b.x,b.z]}
 if(line&&!s.assist){const [x1,y1]=track.at(-1),d=Math.hypot(x1-from.x,y1-from.y);for(const [x,y] of track)bend=Math.max(bend,Math.abs((x1-from.x)*(from.y-y)-(from.x-x)*(y1-from.y))/d)}
 return {finish:s.finish||null,assist:!!s.assist,mine:s.last===s.hero,frame:s.ball.frameHit||null,line,top:+top.toFixed(2),bend:+bend.toFixed(2),near:+near.toFixed(2),t:+t.toFixed(2),dist:Math.round(Math.hypot(from.x,from.y)*10)/10,speed:s.strike24?.speed,kind:named,lift:+hit.lift.toFixed(2),chip:hit.lift>=CHIP67&&!aim.corner,saved:s.saveTime!=null,message:s.message,got:s.receiver?Math.round(Math.hypot(s.receiver.x-from.x,s.receiver.y-from.y)):0,from:[+from.x.toFixed(1),+from.y.toFixed(1)],chain:!!s.chainNext,events:s.events.map(e=>e.kind).filter(Boolean).join(',')}
}
// Names of what is worth a film, the best first.
export function labels(r,type){
 const l=[]
 if(r.finish&&r.mine&&!r.assist){
  const [x,z]=r.line
  if(r.frame==='bar')l.push('bar');if(r.frame==='post')l.push('post')
  if(!r.saved&&Math.abs(x)>2.7&&z>1.7)l.push('top')
  if(r.dist>=26&&r.kind==='shot')l.push('far')
  if(r.bend>=1.7)l.push('curl')
  if(type==='free')l.push('free')
  if(r.chip&&r.top>2.3)l.push('chip')
  if(r.kind==='volley')l.push('volley');if(r.kind==='header')l.push('header')
  if(type==='corner')l.push('olimpico')
  if(type==='penalty')l.push(r.chip?'panenka':'penalty')
  if(type==='angle'||Math.abs(r.from[0])>Math.max(4,r.from[1]*1.4))l.push('angle')
  if(r.near<.75&&!r.saved)l.push('fingertips')
 }else if(r.finish&&r.assist){
  l.push('assist')
  if(/header/.test(r.events))l.push('assist-header');if(/volley/.test(r.events))l.push('assist-volley')
  if(r.chip)l.push('assist-chip');if(r.frame)l.push('assist-frame')
 }else if(r.got>=32)l.push('longpass')
 return l
}
const main=()=>{
 const kinds='shot free volley header lob angle breakaway corner penalty rebound cross cutback overload pass freeCross cornerHeader'.split(' '),weight={shot:6,free:12,lob:3,volley:3,angle:2,cross:4,overload:3,cutback:2,pass:2,penalty:1,header:1,corner:2,freeCross:3}
 const bag=kinds.flatMap(k=>Array(weight[k]||2).fill(k)),names=process.env.LOOK?[process.env.LOOK]:process.env.SET==='2'?second:Object.keys(looks),found=[],end=Date.now()+seconds*1000,count={}
 const seeds=new Map();for(let s=1+me;s<60000;s+=all){const a=plan(s,'Napastnik')[0],k=KINDS[a.type].name;if(!seeds.has(k))seeds.set(k,[]);seeds.get(k).push(s)}
 let n=0
 while(Date.now()<end){
  const type=pick(bag),look=pick(names),list=seeds.get(type);if(!list?.length)continue
  const seed=pick(list),career=config(look,seed),[,,,,a,b]=looks[look],w=sky(a,b)
  const minute=pick([18,27,34,41,44,56,63,69,74,78,82,85,87,88,89,90]),score=pick(minute>70?[[1,1],[2,2],[0,1],[1,2],[0,0]]:[[0,0],[1,1],[1,0],[0,1]]),s=dress(begin(career),w,{minute,score});if(s.phase!=='aim'||s.kind53!==type)continue
  const max=force65(s.attrs.strength,s.fatigue),goals=!['cross','cutback','overload','pass','freeCross','cornerHeader'].includes(type)
  for(let k=0;k<34;k++){
   const b=s.ball;let angle
   if(goals)angle=Math.atan2(span(-4.4,4.4)-b.x,b.y)+span(-.16,.16)
   else{const p=pick(s.mates.filter(p=>!p.gk));angle=Math.atan2(p.x-b.x,b.y-p.y)+span(-.3,.3)}
   const m={angle,power:Math.min(max,span(goals?.55:.4,1)),u:span(-.8,.8),v:rnd()<.22?span(.84,1.2):span(-.75,.8),f:.5,vision:career.vision}
   if(type==='free'&&rnd()<.5)m.u=Math.sign(rnd()-.5)*span(.4,.85)
   n++;const r=play(s,m);if(!r)continue
   const l=labels(r,type);if(!l.length)continue
   for(const x of l)count[x]=(count[x]||0)+1
   found.push({type,look,seed,minute,score,...m,l,r})
  }
 }
 writeFileSync(out,JSON.stringify(found));console.log(n,'prób',found.length,JSON.stringify(count))
}
if(process.argv[1]?.endsWith('szukaj.mjs'))main()
