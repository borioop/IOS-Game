import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {create,act,update,landing33} from './game.mjs'
import {kick,stepBall,CHIP67} from './physics.mjs'
import {impact} from './contact.mjs'
const file=n=>readFileSync(new URL(n,import.meta.url),'utf8')
const ball={x:0,y:0,r:100,still:true},touch=(kind,x,y,b=ball,more={})=>impact({kind,power:.7,angle:.1,...more},b,x,y)

// ---- the strike from before v66, for a shot and for a pass
test('v67: a strike flies exactly as it did before v66',()=>{
 // Written down with the engine of v65: place on the ball, power, and the ball half a second later.
 for(const [u,v,power,at] of [
  [0,0,0.2,[3.621,13.8809,0.11]],
  [0,40,0.6,[4.0437,9.7215,1.7591]],
  [-20,70,0.9,[4.5692,7.3701,3.6621]],
  [35,-20,0.75,[4.1467,8.144,0.11]],
  [0,81,1,[4.3772,6.6572,4.4691]],
  [25,76,.5,[3.6563,11.0285,2.5641]]]){
  for(const kind of ['shot','pass']){
   const b=kick({x:3,y:20,z:.11},{...touch(kind,u,v,{x:0,y:0,r:100},{power}),skill:.8,fatigue:.1});for(let i=0;i<60;i++)stepBall(b,1/120,.4)
   assert.deepEqual([b.x,b.y,b.z].map(q=>Math.round(q*1e4)/1e4),at,kind+' '+u+' '+v)
  }
 }
})
const flight=(kind,x)=>{const s=create(0);s.mates=[];s.defenders=[];s.players=[s.hero,s.keeper];assert.ok(act(s,{kind,...x}));const b=s.ball;return [b.vx,b.vy,b.vz,b.spin,b.bend,b.dip,b.flutter].map(v=>Math.round(v*1e6)/1e6)}
test('v67: a pass is the same strike as a shot, with the curl, the falling leaf and the chip',()=>{
 for(const power of [.15,.35,.6,.95])for(const lift of [.05,.3,.6,.9,.95,1])for(const spin of [-.6,0,.3]){
  const x={angle:.12,power,lift,spin};assert.deepEqual(flight('pass',x),flight('shot',x),JSON.stringify(x))
 }
 for(const [x,y] of [[0,0],[30,60],[-20,85],[10,125]])assert.deepEqual({...touch('shot',x,y),kind:0},{...touch('pass',x,y),kind:0})
 assert.doesNotMatch(file('strikeView.mjs'),/· podanie|kind==='pass'|split33|UDERZENIE/)
})
test('v68: the falling leaf comes from low on the ball, the chip from the line drawn by the owner and down',()=>{
 const kind=y=>{const h=touch('shot',0,y,ball,{power:.95});if(!h)return 'obok';const b=kick({x:0,y:20,z:.11},h);return b.chip?'podcinka':b.dip>.25?'liść':'strzał'}
 assert.deepEqual([-90,0,20].map(kind),['strzał','strzał','strzał'])
 assert.deepEqual([45,60,75,81].map(kind),['liść','liść','liść','liść'])
 assert.deepEqual([83,92,99,110,135].map(kind),['podcinka','podcinka','podcinka','podcinka','podcinka']);assert.equal(kind(150),'obok')
 // Beside the ball and over it there is nothing to hit, and a corner or a header has no chip.
 for(const [x,y] of [[105,0],[-90,60],[60,95],[0,-104]])assert.equal(touch('shot',x,y),null,x+' '+y)
 assert.equal(touch('header',0,120),null);assert.equal(touch('pass',0,120,ball,{corner:true}),null);assert.ok(touch('pass',0,95,ball,{corner:true}).lift<1)
 assert.ok(touch('shot',0,95).lift>=CHIP67&&touch('shot',0,81.9).lift<CHIP67)
 // The line goes across the whole ball: just under it a chip starts from its edges too.
 for(const x of [-54,-30,30,54])assert.ok(touch('shot',x,83).lift>=CHIP67,String(x))
})
test('v67: a chip beats the keeper who came out, and one on his line gets back',()=>{
 const chip=(out,power)=>{const s=create(0);s.mates=[];s.defenders=[];s.players=[s.hero,s.keeper];Object.assign(s.hero,{x:0,y:20});Object.assign(s.ball,{x:0,y:19.45});s.keeper.y=out
  act(s,{kind:'shot',angle:0,power,lift:.94});assert.ok(s.loft33);for(let i=0;i<1200&&s.phase!=='end';i++)update(s,1/120);return s.score[0]}
 const range=Array.from({length:30},(_,i)=>.25+i*.012),goals=out=>range.filter(p=>chip(out,p)).length
 assert.ok(goals(9)>=3,goals(9)+' over the keeper');assert.ok(goals(1.1)<=4,goals(1.1)+' past one on his line')
})
test('v67: in the open field the ring on the grass is where the chip drops',()=>{
 for(const power of [.25,.4,.6]){
  const s=create(0);s.mates=[];s.defenders=[];s.players=[s.hero,s.keeper];s.keeper.x=20;Object.assign(s.hero,{x:0,y:40});Object.assign(s.ball,{x:0,y:39.45})
  const spot=landing33(s,.3,power);act(s,{kind:'pass',angle:.3,power,lift:.96})
  let before=0;for(let i=0;i<900&&!(s.ball.vz>before&&i>20);i++){before=s.ball.vz;update(s,1/120)}
  assert.ok(Math.hypot(s.ball.x-spot.x,s.ball.y-spot.y)<2.2,power+' '+JSON.stringify([s.ball.x,s.ball.y,spot.x,spot.y]))
 }
})

// ---- the dressing room and the profile
import {rookie,sign,bench,trustNeeded31} from './career.mjs'
import {kin37} from './kin37.mjs'
import {top54} from './risk54.mjs'
import {lifestyle,open68,part68} from './shop.mjs'
import {gauges67,joy67,bonds67,spot67} from './gauge67.mjs'
const make=()=>{const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0,tests:[]});sign(c,0);c.event=false;c.energy=100;return c}
test('v67: the gauges sum up what the career already knows',()=>{
 const c=make();c.ties=[30,60,50,0,40];Object.assign(kin37(c),{family:70,friend:20})
 assert.deepEqual(bonds67(c).map(x=>x[1]),[30,60,50,40,70,20]);assert.deepEqual(joy67(c),{value:45,weak:'Przyjaciel',low:20,part:'zycie'})
 kin37(c).friend=90;assert.equal(joy67(c).weak,'Trener');assert.equal(joy67(c).part,'relacje')
 // The partner counts from the day she is there.
 c.life={...c.life,since:1};c.ties[3]=10;assert.equal(bonds67(c).length,7);assert.equal(joy67(c).weak,'Partnerka')
 // The place in the squad says the same as the button that starts the match.
 for(const trust of [12,30,44,58,70,90]){c.ties[0]=trust;const s=spot67(c);if(s.word!=='Trybuny')assert.equal(s.word==='Ławka',!!bench(c),trust+' '+s.word);assert.equal(s.value,Math.min(100,Math.round(100*trust/top54(trustNeeded31(c)))))}
 const [joy,spot,style]=gauges67(c);assert.deepEqual([joy.id,spot.id,style.id],['joy','spot','style']);assert.equal(style.value,part68(c));assert.ok(open68(c)<15,'only what the shop has opened counts')
 assert.deepEqual(gauges67({ties:[0,0,0,0,0]}),[],'the academy has no gauges')
 // Neither the form nor the morale came back, and nothing leads to the shop of money.
 const hub=file('hub.mjs'),row=hub.slice(hub.indexOf('function readiness('),hub.indexOf('function lockerArt('))
 assert.doesNotMatch(row,/morale|form\b|account63/);assert.match(hub,/function energy67\(p\)\{[\s\S]{0,400}btn\('sip'/)
})
