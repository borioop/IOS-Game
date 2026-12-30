// The scenes that Google Play (9:16) needs on a shorter screen. They are added to those of plany.cjs by mecz-play.cjs:
//   SIZE=440x628 TOP45=36 OUT=zrzuty/play/pl L=pl ./run.sh mecz-play.cjs play '^wolny$'       (all commands: rozmiary-play.sh)
// The same actions, seeds, shirts and touches as on the phone pictures. A shorter screen shows the pitch more flat, so the same
// pull of the finger is another kick; aim() changes it so that the ball goes exactly the way of the phone picture.
const LIS={skin:'#f2b27e',hair:'#91441e',cut48:0,beard48:1,ink48:[1],number:9,boots63:'#dfff43'},KLUB=[363,391]
const DERBY=require('./derby.cjs') // the clubs of the reader's country
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),span=h=>h-Math.round(clamp(h*.17,76,176))-clamp(h*.072,30,78)-14.08-132 // layout31 of the game
const full=h=>Math.min(171.6,h*.23) // the pull of the whole power
const aim=async(t,phone,to,pow)=>{const x=await t.ev(()=>game.state.hero.x);await t.aim(x+(to-x)*span(phone)/span(t.H),pow*full(t.H)/full(phone))}
// Aim, touch, goal: phone = the height of the screen on which this kick was found.
const wbij=async(t,phone,to,u,v,pow)=>{await aim(t,phone,to,pow);await t.go();if(!await t.until('c&&b&&(!s.received||Math.abs(b.x-W/2)<W*.05)',500))return false;await t.hit(u,v);return !!await t.until('s.goalTime!=null',600)}
const where=t=>t.ev(()=>[game.state.ball.x,game.state.ball.z].map(n=>+n.toFixed(2)))
exports.play=async({take,sky,pair,lang})=>{
 const sunset=sky('clear','Zachód',2),snow=sky('snow','Noc',2),cfg={...LIS,...pair(...KLUB)}
 const own=t=>[0,56,t.W,t.H-56] // without the strip under the camera
 // 02 aim (a shorter arrow for a lower place), touch, goal in the snow
 await take('snieg-cel',{seed:207,sky:snow,cfg,act:async t=>{await t.aim(2.7,100);await t.snap('',own(t))}})
 await take('snieg-dotyk',{seed:207,sky:snow,cfg,act:async t=>{
  await t.aim(2.7,130);await t.go();if(!await t.until('c&&b&&Math.abs(b.x-W/2)<W*.05',500))return false
  await t.hit(.3,.12);await t.step(3,10);await t.snap('',own(t))}})
 {const proby=[[0,.4],[0,.35],[.1,.4],[.2,.4],[0,.45]];let i=0;await take('snieg-gol',{seed:proby.map(()=>207),sky:snow,cfg,act:async t=>{
  if(!await wbij(t,956,2.7,...proby[i++],130))return false;await t.until('s.time-s.goalTime>=.12',100);console.log('ball',...await where(t));await t.snap()}})}
 // 03 the free kick into the top corner: the whole screen of the match
 {const proby=[[2.8,.2,.45,126],[2.8,.2,.44,126],[2.7,.2,.45,126],[2.8,.15,.45,126],[2.8,.2,.45,124]];let i=0;await take('wolny',{seed:proby.map(()=>245),sky:sunset,score:[0,0],cfg:{...LIS,...pair(...DERBY.wolny(lang)),free:true,joy:'serce'},act:async t=>{
  if(!await wbij(t,784,...proby[i++]))return false;await t.until('s.time-s.goalTime>=.12',100,1000/240)
  const [x,z]=await where(t);console.log('ball',x,z);if(z<1.5||x<2.3)return false // the words say: top corner
  await t.snap()}})}
 // 04 one free kick, four skies: the moment of the phone picture
 for(const [n,a,b,w] of [['slonce','clear','Rano',2],['snieg','snow','Noc',2],['ulewa','storm','Noc'],['zachod','clear','Zachód',2]])await take('pogoda-'+n,{seed:3553,sky:sky(a,b,w),cfg:{...cfg,free:true},act:async t=>{
  await aim(t,956,-2.6,140);await t.go();if(!await t.until('c&&b'))return false;await t.hit(0,.45);if(!await t.until('s.phase==="flight"&&s.ball.y<3.5',300))return false;await t.snap('',own(t))}})
 // 10 arms crossed, the whole width of the screen (440x956)
 await take('zly',{seed:245,sky:sky('clear','Noc',2),cfg:{...LIS,...pair(...DERBY(lang)),free:true,joy:'skrzyzowane'},act:async t=>{
  if(!await wbij(t,956,2.7,.2,.45,120))return false;await t.until('s.time-s.goalTime>=1.45',600,1000/240);await t.snap('',[0,320,440,420])}})
}
