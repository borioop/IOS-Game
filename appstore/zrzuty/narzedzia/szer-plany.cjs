// The scenes of the wide pictures: the same men, shirts and actions as in plany.cjs, on a screen with more room around them.
// The kick is played on the screen of a phone, where it is known to score (SIZE=440x956); once the ball is in the air the
// screen of the game becomes ROOM points large and the game goes on by itself.
const LIS={skin:'#f2b27e',hair:'#91441e',cut48:0,beard48:1,ink48:[1],number:9,boots63:'#dfff43'},KLUB=[363,391]
const ROOM=(process.env.ROOM||'440x1500').split('x').map(Number)
const room=async t=>{const [width,height]=ROOM;await t.p.setViewportSize({width,height});await t.f.waitForFunction(([w,h])=>innerWidth===w&&innerHeight===h,[width,height]);await t.p.waitForTimeout(60)}
const gol=async(t,to=2.7,pow=120)=>{
 await t.aim(to,pow);await t.go();if(!await t.until('c&&b'))return false;await t.hit(.2,.45);if(!await t.until('s.phase==="flight"&&!c',100))return false
 await room(t);return !!await t.until('s.goalTime!=null&&s.last===s.hero',600)}
exports.szer=async({take,sky,pair})=>{
 // The touch: the words on the screen are in the language of the game, so once for every language.
 await take('dotyk'+(process.env.N||''),{seed:245,sky:sky('clear','Rano'),cfg:{...LIS,...pair(...KLUB),free:true},act:async t=>{
  await t.aim(2.7,120);await t.go();if(!await t.until('c&&b'))return false;await t.step(2);await t.hit(.34,.06);await t.step(3,10);await t.snap()}})
 // The joy: no word near him, once for all languages.
 await take('radosc',{seed:245,sky:sky('clear','Noc',2),cfg:{...LIS,...pair(...KLUB),free:true,joy:'serce'},act:async t=>{
  if(!await gol(t))return false;for(const at of (process.env.AT||'1.65').split(',')){await t.until('s.time-s.goalTime>='+at,600,1000/240);await t.snap(process.env.AT?'-'+at:'',[0,440,440,980])}}}) // under the board with the photograph
 // The goal in the sunset: the ball in the top corner of the net.
 await take('gol'+(process.env.N||''),{seed:245,sky:sky('clear','Zachód',2),cfg:{...LIS,...pair(...KLUB),free:true,joy:'serce'},act:async t=>{
  if(!await gol(t,2.8,126))return false;for(const at of (process.env.AT||'.12').split(',')){await t.until('s.time-s.goalTime>='+at,100,1000/240);await t.snap(process.env.AT?'-'+at:'',[0,0,...ROOM])}}})
 // The aim in the snow: the arrow under the finger.
 await take('cel'+(process.env.N||''),{seed:207,sky:sky('snow','Noc',2),cfg:{...LIS,...pair(...KLUB),joy:'serce'},act:async t=>{await t.aim(2.7,130);await t.snap()}})
}
