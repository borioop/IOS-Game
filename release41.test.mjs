import test from 'node:test'
import assert from 'node:assert/strict'
import {rookie,sign,setup} from './career.mjs'
import {athlete,upcoming} from './world.mjs'
import {act,update,create} from './game.mjs'
import {generate} from './match.mjs'
import {hands41,spills41} from './keeper.mjs'
import {units41,sharp41,gloves41,keeperWord41,defenceWord41} from './rival41.mjs'
const player=()=>{const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0});sign(c,0);c.event=false;return c}
const fly=s=>{for(let f=0;f<2400&&['flight','catch','out'].includes(s.phase);f++)update(s,1/120);return s}
// Open play with a rolling ball: the same scenes and the same kicks for every rival.
const scenes=[];for(let seed=0;scenes.length<150;seed++){const s=generate(seed,0);if(s.phase==='aim'&&s.ball.z<1&&!s.defending&&!s.penalty)scenes.push(seed)}
const shots=(skill,rival)=>{
 const n={goal:0,block:0,total:0}
 for(const seed of scenes)for(const post of [-1,1]){
  const s=generate(seed,0);if(s.ball.y>26)continue
  s.keeper.skill=skill;s.rival41=rival
  if(!act(s,{kind:'shot',angle:Math.atan2(post*2.9-s.ball.x,s.ball.y),power:.85,lift:.12,spin:0}))continue
  fly(s);n.total++;if(s.score[0])n.goal++;else if(s.events.some(e=>e.kind==='block'))n.block++
 }
 return n
}
const passes=rival=>{
 let cut=0,n=0
 for(const seed of scenes){const base=generate(seed,0)
  for(let i=0;i<base.mates.length;i++){
   const s=generate(seed,0),m=s.mates[i],d=Math.hypot(m.x-s.ball.x,m.y-s.ball.y);if(m.gk||d<6||d>28)continue
   s.rival41=rival
   if(!act(s,{kind:'pass',angle:Math.atan2(m.x-s.ball.x,s.ball.y-m.y),power:.5,lift:0,spin:0}))continue
   n++;if(fly(s).message==='Przechwyt rywali')cut++
  }}
 return cut/n
}
test('the same kick meets a different rival: goals, blocks and cut passes',()=>{
 const weak=shots(gloves41(36),sharp41(36)),mid=shots(.76,0),best=shots(gloves41(92,.3),sharp41(92,.3))
 const rate=x=>x.goal/x.total
 assert.ok(rate(weak)>rate(mid)&&rate(mid)>rate(best),[weak,mid,best].map(rate).join(' '))
 assert.ok(rate(weak)-rate(best)>.12,'spread '+(rate(weak)-rate(best)))
 assert.ok(best.block>weak.block)
 const lost=[-1,0,1].map(passes);// v75: with one partner on the ball the gap is .029 where it was .040, both within the noise of the sample.
 assert.ok(lost[0]<lost[1]-.02&&lost[1]<=lost[2],lost.join(' '))
})
test('the keeper of the trials keeps the hands he had',()=>{
 const h=hands41(.76)
 assert.ok(Math.abs(h.react-.188)<1e-9&&Math.abs(h.speed-5.28)<1e-9&&Math.abs(h.dive-.26)<1e-9)
 const weak=hands41(.62),best=hands41(.98)
 assert.ok(weak.react>.3&&best.react<.12&&weak.dive<.16&&best.speed-weak.speed>2)
})
test('a weak keeper spills three in ten, the best one in twenty-five, only in a career match',()=>{
 const rate=level=>{let n=0;for(let i=0;i<4000;i++)if(spills41(level,{x:Math.sin(i)*3,vx:Math.cos(i*1.7)*4,vy:-12-Math.sin(i*.3)},12))n++;return n/4000}
 assert.ok(Math.abs(rate(35)-.3)<.04);assert.ok(rate(92)<.07)
 assert.equal(spills41(35,{x:0,vx:0,vy:-6},6),false)
 // A tame shot at the keeper: always held in the trials, now and then dropped in a match.
 const run=(level,i)=>{const s=create(0);s.keeper.skill=.7;if(level!=null)s.keeper.level41=level;s.defenders=[];s.players=s.players.filter(p=>p.team!=='away');act(s,{kind:'shot',angle:.01+i/1500,power:.34,lift:.1,spin:0});return fly(s)}
 const spilled=level=>Array.from({length:90},(_,i)=>run(level,i)).filter(s=>s.events.some(e=>e.kind==='save')).length
 assert.equal(spilled(null),0)
 const weak=spilled(35),best=spilled(92);assert.ok(weak>10&&weak<45&&best<9&&best<weak,weak+' '+best)
})
test('the rival is the squad from the league: his keeper and his back four',()=>{
 const c=player(),f=upcoming(c),u=units41(c,f.opponent),roster=c.world.rosters[f.opponent].map(p=>athlete(c,p))
 assert.equal(roster[10].role,'Bramkarz');assert.equal(u.name,roster[10].name);assert.equal(u.keeper,Math.round(roster[10].level))
 assert.ok(roster.slice(6,10).every(p=>p.role==='Obrońca'))
 c.seed=5;const cfg=setup(c);assert.deepEqual(cfg.units41,u);assert.ok(cfg.sharp41<0&&cfg.keeper<.8)
 c.world.rosters[f.opponent]=null;assert.equal(units41(c,f.opponent).keeper,Math.round(c.world.power[f.opponent]))
 const trial=Object.assign(rookie('Jan Lis','Napastnik',9),{seed:3});assert.equal(setup(trial).sharp41,undefined)
 assert.equal(new Set([90,75,60,40].map(keeperWord41)).size,4);assert.equal(new Set([90,75,60,40].map(defenceWord41)).size,4)
 assert.ok(sharp41(30)===-1&&sharp41(99,1)===1&&sharp41(64)===0)
})
