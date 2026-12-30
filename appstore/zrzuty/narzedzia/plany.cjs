// The scenes of the store pictures. Every scene is one action of the real match; the seed gives the action,
// the hour and the sky are set, and a goal is always played: aim, touch, flight, net.
//   bez   scenes without a word of the game in them: one capture serves every language (zrzuty/)
//   slowa scenes with words, names or a scoreboard: captured in every language (zrzuty/<language>/)
const LIS={skin:'#f2b27e',hair:'#91441e',cut48:0,beard48:1,ink48:[1],number:9,boots63:'#dfff43'},MLODY={skin:'#f2b27e',hair:'#91441e',cut48:0,beard48:0,ink48:[],number:9}
const KLUB=[363,391]                                            // the club of the hero: yellow and red against blue and white
const DERBY=require('./derby.cjs').wolny                         // two rivals from the country of the reader
// Seed 245: a free kick past the wall into the goal, the same steps every time.
const wbij=async(t,to,u,v,pow)=>{await t.aim(to,pow);await t.go();if(!await t.until('c&&b'))return false;await t.hit(u,v);return !!await t.until('s.goalTime!=null&&s.last===s.hero',600)}
const gol245=t=>wbij(t,2.7,.2,.45,120)
// A celebration, some seconds after the goal; clip = the part of the screen under the banner.
const radosc=(at,clip)=>async t=>{if(!await gol245(t))return false;await t.until('s.time-s.goalTime>='+at,600,1000/240);await t.snap('',clip)}
exports.bez=async({take,sky,pair})=>{
 // 02 one free kick, five skies
 for(const [n,a,b,w] of [['slonce','clear','Rano',2],['snieg','snow','Noc',2],['ulewa','storm','Noc'],['noc','clear','Noc',2],['zachod','clear','Zachód',2]]){
  // In another size of the screen the same touch flies otherwise, so more touches are tried, in the same order for every sky.
  const proby=[[0,.45],[0,.35],[0,.55],[.15,.45],[-.15,.45],[.3,.4],[-.3,.4],[0,.25]];let i=0
  await take('pogoda-'+n,{seed:proby.map(()=>3553),sky:sky(a,b,w),cfg:{...LIS,...pair(...KLUB),free:true},act:async t=>{
   const [u,v]=proby[i++];await t.aim(-2.6,140);await t.go();if(!await t.until('c&&b'))return false;await t.hit(u,v);if(!await t.until('s.phase==="flight"&&s.ball.y<3.5',300))return false;await t.snap('',[0,56,t.W,t.H-56])}})}
 // 03 the same man, the same pose: the first club and the national team
 const day=sky('clear','Rano',2),night=sky('clear','Noc',2),bust=[60,320,320,500]
 for(const joy of (process.env.POZA||'serce').split(',')){
 await take('mlody-'+joy,{seed:245,sky:day,cfg:{...MLODY,...pair(396,399),free:true,joy},act:radosc(1.45,bust)})
 await take('kadra-'+joy,{seed:245,sky:night,cfg:{...LIS,beard48:2,...pair(510,487),free:true,joy},act:radosc(1.45,bust)})}
 // 06 four men, four shirts, four celebrations
 const styl=[[{skin:'#80452f',hair:'#1b1721',cut48:2,beard48:0,ink48:[]},'serce',377,360,1.45],[{skin:'#ffdbbd',hair:'#f4ce78',cut48:1,beard48:1,ink48:[]},'cisza',4,7,1.45],[{skin:'#d58e58',hair:'#1b1721',cut48:4,beard48:2,ink48:[1]},'skrzyzowane',372,361,1.5],[{skin:'#f2b27e',hair:'#91441e',cut48:5,beard48:3,ink48:[0,1]},'kolyska',13,31,1.5]]
 for(const [i,[look,joy,me,opp,at]] of styl.entries())await take('styl-'+(i+1),{seed:245,sky:i%2?sky('clear','Zachód',2):night,cfg:{...LIS,...look,...pair(me,opp),free:true,joy},act:radosc(at,bust)})
}
exports.slowa=async({take,sky,pair,seeds,lang})=>{
 const derby=DERBY(lang)
 // 01 the touch in the sun, the joy at night
 await take('dotyk',{seed:245,sky:sky('clear','Rano'),cfg:{...LIS,...pair(...KLUB),free:true},act:async t=>{
  await t.aim(2.7,120);await t.go();if(!await t.until('c&&b'))return false;await t.step(2);await t.hit(.34,.06);await t.step(3,10);await t.snap('',t.W===440?[0,250,t.W,480]:[0,56,t.W,t.H-56])}})
 await take('radosc',{seed:245,sky:sky('clear','Noc',2),cfg:{...LIS,...pair(...KLUB),free:true,joy:'serce'},act:radosc(1.45,[0,320,440,500])})
 // 10 arms crossed, in the shirt of the club from the career
 await take('zly',{seed:245,sky:sky('clear','Noc',2),cfg:{...LIS,...pair(...require('./derby.cjs')(lang)),free:true,joy:'skrzyzowane'},act:radosc(1.45,[60,320,320,420])})
 // 04 aim, touch, goal in the snow
 await take('snieg',{seed:207,sky:sky('snow','Noc',2),cfg:{...LIS,...pair(...KLUB),joy:'serce'},act:async t=>{
  await t.aim(2.7,130);await t.snap('-cel',[0,120,t.W,720]);await t.go();if(!await t.until('c&&b&&Math.abs(b.x-W/2)<W*.05',500))return false
  await t.hit(.3,.12);await t.step(3,10);await t.snap('-dotyk',[0,200,t.W,660]);return}})
 await take('snieg-gol',{seed:207,sky:sky('snow','Noc',2),cfg:{...LIS,...pair(...KLUB),joy:'serce'},act:async t=>{
  await t.aim(2.7,130);await t.go();if(!await t.until('c&&b&&Math.abs(b.x-W/2)<W*.05',500))return false
  await t.hit(0,.4);if(!await t.until('s.goalTime!=null',500))return false;await t.until('s.time-s.goalTime>=.12',100);await t.snap('',[0,200,t.W,520])}})
 // 07 more than a shot
 await take('glowka',{seed:seeds('header'),sky:sky('clear','Zachód',2),cfg:{...LIS,...pair(...KLUB)},act:async t=>{
  await t.aim(0,126);await t.go();if(!await t.until('c&&b&&c.aim?.kind==="header"&&Math.abs(b.x-W/2)<W*.03',500))return false;await t.snap()}})
 await take('drybling',{seed:4,sky:sky('rain','Noc'),cfg:{...LIS,...pair(...KLUB)},act:async t=>{
  // The finger leads the hero past his man.
  await t.step(10);const [a,b,c,d]=(process.env.PALEC||'290,680,200,560').split(',').map(Number);await t.ev(([a,b])=>{fire('pointerdown',a,b);step(2)},[a,b]);let k=0;for(const n of (process.env.KROKI||'52').split(',')){for(let i=0;i<+n;i++){k++;const u=Math.min(1,k/(+process.env.CZAS||40));await t.ev(([x,y])=>{fire('pointermove',x,y);step(1)},[a+(c-a)*u,b+(d-b)*u])};await t.snap(process.env.KROKI?'-'+n:'')}}})
 await take('obrona',{seed:113,sky:sky('snow','Rano'),cfg:{...LIS,...pair(...KLUB)},act:async t=>{
  // The attackers come once the finger is on the screen.
  await t.step(10);await t.ev(()=>{fire('pointerdown',220,600);step(2);fire('pointermove',216,600);step(1)});for(const n of (process.env.KROKI||'98').split(',')){await t.step(+n);await t.snap(process.env.KROKI?'-'+n:'')}}})
}
// 05 the whole screen of the match, as tall as its place on the picture: SIZE=440x800 TOP45=40
exports.caly=async({take,sky,pair,lang})=>{
 await take('wolny',{seed:245,sky:sky('clear','Zachód',2),score:[0,0],cfg:{...LIS,...pair(...DERBY(lang)),free:true,joy:'serce'},act:async t=>{
  if(!await wbij(t,2.8,.2,.45,126))return false;for(const at of (process.env.AT||'.02,.1,.2,.28').split(',')){await t.until('s.time-s.goalTime>='+at,100,1000/240);await t.snap(process.env.AT?.includes(',')||!process.env.AT?'-'+at:'')}}})
}
// Another size of the screen moves the touch by a hair: this finds the kicks that score again.
//   SIZE=440x784 TOP45=36 DPR=1 ./run.sh mecz.cjs szukaj
exports.szukaj=async({take,sky,pair,lang})=>{
 for(const to of [2.8,2.6,3,2.4])for(const [u,v] of [[.35,.3],[.2,.45],[0,.35],[.3,.4],[.1,.3]])for(const pow of [120,126,132])await take('x',{seed:245,sky:sky('clear','Zachód',2),cfg:{...LIS,...pair(...DERBY(lang)),free:true,joy:'serce'},act:async t=>{
  if(await wbij(t,to,u,v,pow))console.log('GOL',to,u,v,pow,await t.ev(()=>{const s=game.state,b=s.ball;return [b.x,b.y,b.z].map(v=>v?.toFixed?.(2)).join(' ')}))}})
}
