import test from 'node:test'
import assert from 'node:assert/strict'
import * as R from './real53.mjs'
import {judge53,line53to,tell53,home53} from './guard53.mjs'
import {OWN53,choose53,buildOwn53} from './own53.mjs'
import {generate,proceed} from './match.mjs'
import {KINDS,build,setupOf,line53} from './scenarios.mjs'
import {act,update,intent} from './game.mjs'
import {approach,position,impact} from './contact.mjs'
import vm from 'node:vm'
import {matchPage,careerPage} from './bundle.mjs'
import {rookie,sign,setup,settle,duties} from './career.mjs'
import {units41,sharp41,gloves41,attackWord53} from './rival41.mjs'
import {styles30} from './character.mjs'

const make=(role='Napastnik',more={})=>{const c=Object.assign(rookie('Jan Lis',role,9),{trial:4,stage:'offer',nationality:0,tests:[]});sign(c,0);c.event=false;Object.assign(c,{ability:[50,50,50,50,50],ties:[70,70,70,60,60],energy:100,morale:55,form:0,age:20,seed:4711},more);return c}
const cfgOf=(level,role,more)=>{const c=setup(make(role,more));return {...c,keeper:gloves41(level),sharp41:sharp41(level),units41:{keeper:level,defence:level,midfield:level,attack:level},challenge:0}}
const noise=seed=>{let q=seed|0;const r=()=>{q=(q+0x6d2b79f5)|0;let x=Math.imul(q^(q>>>15),1|q);x^=x+Math.imul(x^(x>>>7),61|x);return ((x^(x>>>14))>>>0)/4294967296};return {r,g:()=>Math.sqrt(-2*Math.log(1-r()))*Math.cos(2*Math.PI*r())}}
const typeOf=name=>KINDS.findIndex(k=>k.name===name)
// One shot by the same imperfect player at rivals of a given level.
function shoot(kind,i,cfg){
 const s=build(setupOf(typeOf(kind),i*37),i*911+5,[i%3,i%5]);Object.assign(s,{index:0,minute:30,matchSeed:i,kind53:kind,initialRestart:s.restart})
 R.outfit53(s,cfg,{});s.wind=0
 s.mates=s.mates.filter(p=>p.gk)
 const {r,g}=noise(i*77+kind.length)
 for(let f=0;f<150&&s.phase==='aim';f++){s.aiming=f>70;update(s,1/120)}
 if(s.phase!=='aim')return 'lost'
 const side=s.keeper.x>.3?-1:s.keeper.x<-.3?1:r()<.5?-1:1,angle=Math.atan2(side*2.6-s.ball.x,s.ball.y)+g()*.08
 const what=intent(s,angle),power=.35+.65*s.attrs.strength,path=approach(s,what,power),ball=position(path,path.stationary?0:path.duration*.5,390,844)
 const hit=impact({angle,power,kind:what,length:100},ball,ball.x+g()*.12*ball.r,ball.y+(.12+g()*.1)*ball.r)
 if(!hit||!act(s,hit))return 'miss'
 for(let f=0;f<2400&&['flight','catch','out'].includes(s.phase);f++)update(s,1/120)
 return s.finish?'goal':s.events.some(e=>e.kind==='block')?'block':'other'
}
const rate=(level,what)=>{const cfg=cfgOf(level);let n=0,hit=0;for(const kind of ['shot','breakaway','volley','rebound'])for(let i=0;i<70;i++){n++;if(shoot(kind,i,cfg)===what)hit++}return hit/n}

test('v53: the rivals on the pitch are as good as their squad',()=>{
 const weak=rate(30,'goal'),even=rate(64,'goal'),top=rate(92,'goal')
 assert.ok(weak-even>.08&&even-top>.05,'goals '+[weak,even,top].map(x=>x.toFixed(3)))
 assert.ok(rate(92,'block')>rate(30,'block')+.04,'good defenders block more')
 const slow=R.legs53(30),quick=R.legs53(92);assert.ok(quick.speed>slow.speed+1&&quick.wait<slow.wait&&quick.block>slow.block)
 assert.ok(R.window53(30)>R.window53(92)+.5,'the better they are, the less time')
 assert.ok(R.window53(64,.95)>R.window53(64,.45),'pace buys time')
 assert.ok(R.crowded53(80,-.5)>R.crowded53(80,.5));assert.ok(R.wall53(90,18,.5)>R.wall53(20,18,.5))
 for(const level of [0,40,64,80,99])assert.ok(attackWord53(level).length>5)
})
test('v53: the same weak and strong keepers have hands, feet and nerves',()=>{
 const a=R.gloves53(30),b=R.gloves53(90)
 assert.ok(a.spill>b.spill+.1&&a.beaten>0&&b.beaten===0&&b.rush>a.rush+1&&b.claims>a.claims+.4&&b.spring>a.spring+2)
 // A cross to the edge of the six-yard box: the best come for it, a poor one stays.
 let good=0,poor=0
 for(let seed=0;seed<200;seed++)for(const [level,add] of [[92,()=>good++],[25,()=>poor++]])if(R.claim53({real53:{keeper:level},keeper:{x:0,y:1},events:[],seed:seed*7919},{x:2,y:4.5},1.3))add()
 assert.ok(good>poor*3&&good>120,good+' '+poor)
})
test('v53: ten in a match is rare and every good action counts a little less',()=>{
 assert.equal(R.rating53(0),6);assert.ok(R.rating53(-6)<4.6)
 let last=0;for(let p=0;p<45;p+=3){const n=R.rating53(p);assert.ok(n>=last&&n<=10);last=n}
 assert.ok(R.rating53(7)>7.4&&R.rating53(7)<8.2,'a goal and two passes');assert.ok(R.rating53(12)<9);assert.ok(R.rating53(20)<9.6);assert.equal(R.rating53(45),10)
})
test('v53: the player of the match is the best of twenty-two',()=>{
 const play=(rating,goals,score)=>{const c=make('Napastnik',{seed:91}),cfg=setup(c);assert.ok(cfg.units41);settle(c,{seed:91,score,rating,goals,assists:0,minutes:90,attempts:8,success:5,shots:goals,onTarget:goals,passes:4,completedPasses:4,wonDuels:0,duels:0,tackles:0,energyUsed:20,timeline:[],actions:[],workRate:'medium',fair53:true,manOfMatch:false});return c}
 const quiet=play(6,0,[3,0]);assert.equal(quiet.report.manOfMatch,false);assert.ok(quiet.report.mvp.name!=='Jan Lis');assert.ok(!quiet.world.stars)
 const hero=play(9.8,3,[3,0]);assert.equal(hero.report.manOfMatch,true);assert.equal(hero.report.mvp.name,'Jan Lis');assert.equal(hero.world.stars,1)
 assert.ok(hero.log.includes('Zawodnik meczu'))
 // v96: eight goals and the full mark. A team-mate with a goal and many assists went above ten before.
 for(let seed=1;seed<=60;seed++){
  const c=make('Napastnik',{seed}),cfg=setup(c);assert.ok(cfg.units41)
  settle(c,{seed,score:[12,1],rating:10,goals:8,assists:2,minutes:90,attempts:12,success:10,shots:9,onTarget:9,passes:6,completedPasses:6,wonDuels:0,duels:0,tackles:0,energyUsed:20,timeline:[],actions:[],workRate:'medium',fair53:true,manOfMatch:false})
  assert.equal(c.report.manOfMatch,true,'seed '+seed);assert.equal(c.report.mvp.name,'Jan Lis')
 }
})
test('v53: a defender works in front of his own goal, a striker does not',()=>{
 const count=(role)=>{const c=make(role),cfg=setup(c),own={};let n=0
  for(let m=0;m<40;m++){let s=generate(m*104729+3,0,cfg.limit,0,cfg.rights);for(let i=0;i<cfg.limit;i++){n++;if(s.guard53)own[s.guard53.kind]=(own[s.guard53.kind]||0)+1;s.phase='end';s=proceed(s);if(!s)break}}
  return {own,share:Object.values(own).reduce((a,b)=>a+b,0)/n}}
 const back=count('Obrońca'),front=count('Napastnik')
 assert.ok(back.share>.12&&back.share<.5,'share '+back.share.toFixed(2));assert.ok(Object.keys(back.own).length>=4,JSON.stringify(back.own))
 assert.equal(front.share,0)
})
test('v53: a scene in our own half is a fair football picture',()=>{
 for(const kind of OWN53)for(let i=0;i<120;i++){
  const s=buildOwn53(kind,i*7919+1,[i%3,i%5])
  assert.equal(s.guard53.kind,kind);assert.ok(s.message&&s.intro&&s.hint31,kind)
  assert.equal(new Set(s.players).size,s.players.length)
  for(const p of s.players){assert.ok(Number.isFinite(p.x)&&Number.isFinite(p.y)&&Math.abs(p.x)<=34&&p.y>=0&&p.y<=105,kind+' '+i)}
  assert.ok(home53(s.hero)<(kind==='cut'?60:32),kind+' '+home53(s.hero));assert.ok(s.homeKeeper)
  if(kind!=='cut')assert.ok(s.ball.y>52,'on our half')
 }
})
function guard(kind,i,level,react){
 const cfg=cfgOf(level,'Obrońca'),s=buildOwn53(kind,i*7919+11,[i%3,i%5]);Object.assign(s,{kind53:kind,minute:30,index:0,matchSeed:i});R.outfit53(s,cfg,{});s.wind=0
 for(let t=0;t<900&&s.phase!=='end';t++){if(react&&s.phase==='flight'&&!s.target&&s.elapsed>tell53(s)+.34)act(s,{kind:'shot',angle:Math.sign(line53to(s)-s.hero.x)*Math.PI/2,power:.5});update(s,1/120)}
 return s}
test('v53: a shot is blocked by reading it, not by standing still',()=>{
 let still=0,read=0,late=0,goals=0
 for(let i=0;i<90;i++){const a=guard('block',i,64,false),b=guard('block',i,64,true),c=guard('block',i,92,true);if(a.guard53.blocked)still++;if(b.guard53.blocked)read++;if(c.guard53.blocked)late++;if(a.enemyOutcome==='goal')goals++;for(const s of [a,b,c]){assert.equal(s.phase,'end');assert.ok(s.guard53.done)}}
 assert.ok(still<25&&read>65&&late<read,[still,read,late].join());assert.ok(goals>12&&goals<50,'goals '+goals)
})
test('v53: nerves come with the moment and go with morale and technique',()=>{
 const plain=R.stakes53({minute:20,score:[0,0]}),last=R.stakes53({final:true,minute:89,score:[1,1],restart:'penalty'})
 assert.equal(plain,0);assert.ok(last>.95)
 const calm=R.calm53({morale:95,form:8,technique:.9}),shaky=R.calm53({morale:15,form:-6,technique:.5})
 assert.ok(R.shake53({stakes:last,calm:shaky})>R.shake53({stakes:last,calm})+.015);assert.equal(R.shake53({stakes:0,calm:shaky}),0)
 assert.ok(R.calm53({morale:50,focus:true})>R.calm53({morale:50})+.2)
 assert.ok(R.shake53({stakes:0,calm,dead:.4})>R.shake53({stakes:0,calm,dead:.95}))
 for(let t=0;t<3;t+=.1)assert.ok(Math.abs(R.tremble53(.03,t,9))<=.03+1e-9)
})
test('v53: technique, tiredness and the crowd are felt on the ball',()=>{
 assert.ok(R.spin53(.95)>R.spin53(.44)*1.7);assert.ok(R.sweet53(.95)>R.sweet53(.44));assert.ok(R.slow53(.95,8)>R.slow53(.95,0))
 assert.equal(R.tired53(.3),0);assert.equal(R.tired53(.4),0);assert.ok(R.tired53(.8)>.55)
 const c=make('Napastnik',{form:8}),d=make('Napastnik',{form:-8}),a=setup(c),b=setup(d)
 assert.ok(a.attrs.finishing>b.attrs.finishing*1.08);assert.equal(a.calm53.form,8);assert.equal(a.attrs.speed,b.attrs.speed)
 assert.equal(duties(make('Napastnik',{ability:[10,10,10,10,99]})).penalty,false)
 assert.equal(duties(make('Napastnik',{ability:[10,10,99,10,10]})).free,false)
 const best=duties(make());assert.equal(duties(make('Napastnik',{ability:[10,10,best.best,10,10]})).penalty,true);assert.equal(duties(make('Napastnik',{ability:[10,10,10,10,best.best]})).free,true)
})
test('v53: defensive work counts where tackles counted',()=>{
 const style=styles30.find(p=>String(p.hit).includes('guards53'))
 assert.ok(style.hit({tackles:0,guards53:2,actions:[]}))
 const c=make('Obrońca',{seed:92});setup(c)
 settle(c,{seed:92,score:[1,0],rating:7.4,goals:0,assists:0,minutes:90,attempts:8,success:5,shots:0,onTarget:0,passes:4,completedPasses:4,wonDuels:0,duels:0,tackles:1,guards53:3,energyUsed:20,timeline:[],actions:[],workRate:'medium',fair53:true})
 assert.equal(c.totals.tackles,4)
 assert.equal(units41(c,c.world.me).attack>0,true)
})
// The sources ran, the built page did not: one import that the bundle could not read.
test('v53: the built pages can be read by the phone and every module finds what it needs',()=>{
 const scripts=html=>[...html.matchAll(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1])
 for(const [name,html] of [['match',matchPage()],['career',careerPage('""')]]){
  const list=scripts(html);assert.ok(list.length)
  for(const code of list){
   assert.doesNotThrow(()=>new vm.Script('(async()=>{'+code.replace(/import\.meta/g,'({})')+'\n})'),name)
   const ready=new Map()
   for(const [,id,body,keys] of code.matchAll(/^modules\.(\w+)=\(\(\)=>\{\n([\s\S]*?)\nreturn \{([\w,]*)\}\n\}\)\(\);/gm)){
    for(const [,names,from] of body.matchAll(/^const \{(.*)\} = modules\.(\w+);/gm)){
     assert.ok(ready.has(from),name+': '+id+' needs '+from+' before it')
     for(const n of names.split(',').map(x=>x.split(':')[0].trim()).filter(Boolean))assert.ok(ready.get(from).has(n),name+': '+id+' takes '+n+' from '+from)}
    ready.set(id,new Set(keys.split(',')))}
  }}
})
