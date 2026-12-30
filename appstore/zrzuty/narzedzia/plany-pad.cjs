// The scenes of the match in the shape of the wide pictures (tablet, open phone): used by mecz-pad.cjs, named like the
// phone scenes, so that zrob.cjs takes them from zrzuty/pad and zrzuty/duo in their place.
//   szerokie   scenes with words or names of the game, in every language
const LIS={skin:'#f2b27e',hair:'#91441e',cut48:0,beard48:1,ink48:[1],number:9,boots63:'#dfff43'}
const KLUB=[363,391],DERBY=lang=>require('./derby.cjs').wolny(lang)
// Another shape of the screen moves the touch by a hair: the kicks are tried one after another until the ball is in the net.
const PROBY=[4.4,4.2,4,3.8,3.6,4.6].map(to=>[to,0,.3,126]);for(const [u,v] of [[0,.35],[-.05,.33],[0,.3],[.05,.35],[0,.4],[.1,.35],[.1,.3],[.2,.45]])for(const to of [3.2,3,3.4,2.8,3.6])PROBY.push([to,u,v,126])
const wbij=async(t,[to,u,v,pow])=>{await t.aim(to,pow);await t.go();if(!await t.until('c&&b'))return false;await t.hit(u,v);return !!await t.until('s.goalTime!=null&&s.last===s.hero',600)}
exports.szerokie=async({take,sky,pair,seeds,lang})=>{
 let i=+(process.env.OD||0)
 await take('wolny',{seed:PROBY.slice(0,+(process.env.ILE||99)).map(()=>245),sky:sky('clear','Zachód',2),score:[0,0],cfg:{...LIS,...pair(...DERBY(lang)),free:true,joy:'serce'},act:async t=>{
  const k=i++;if(!await wbij(t,PROBY[k]))return false;await t.until('s.time-s.goalTime>=.1',100,1000/240)
  // Only a ball under the bar beside the post is "top corner".
  const [x,z]=await t.ev(()=>[game.state.ball.x,game.state.ball.z]);console.log('kick',k,...PROBY[k],'ball',x.toFixed(2),z.toFixed(2),process.env.SZUKAJ?await t.ev(()=>[...document.querySelectorAll('body *')].filter(e=>!e.children.length&&/^(gol|goal)/i.test(e.textContent)).map(e=>e.textContent).join('|')):'');if(process.env.SZUKAJ||Math.abs(x)<2||z<1.5)return false
  for(const at of (process.env.AT||'.12').split(',')){await t.until('s.time-s.goalTime>='+at,100,1000/240);await t.snap(process.env.AT?'-'+at:'')}}})
 await take('glowka',{seed:seeds('header'),sky:sky('clear','Zachód',2),cfg:{...LIS,...pair(...KLUB)},act:async t=>{
  await t.aim(0,126);await t.go();if(!await t.until('c&&b&&c.aim?.kind==="header"&&Math.abs(b.x-W/2)<W*.03',500))return false;await t.snap()}})
}
