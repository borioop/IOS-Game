import test from 'node:test'
import assert from 'node:assert/strict'
import {generate,seedFor,advanceMatch} from './match.mjs'
import {preparePractice} from './practice.mjs'
import {intent,act,update} from './game.mjs'
import {duties,rookie,setup} from './career.mjs'
const kinds=['dribble','shot','volley','chainMid','free','penalty']
for(const [i,kind] of kinds.entries()){
 test('academy '+kind+' runs only with its station roster',()=>{
  for(let n=0;n<3;n++)for(let seed=0;seed<7;seed++){
   const s=preparePractice(generate(seedFor(kind,seed*311)),i,n)
   assert.equal(s.venue,'training')
   assert.equal(s.players.length,[2,2+n,2+n,3+n,4+n,2][i])
   if(i===5)assert.deepEqual([s.restart,s.ball.x,s.ball.y,s.shotOnly],['penalty',0,11,true])
   if(!i){assert.equal(s.phase,'run');assert.equal(s.duelPlayers.length,2);continue}
   if(i===4)assert.equal(s.defenders.filter(p=>p.wall).length,n+2)
   for(const a of [-1.4,0,.4,1.8])assert.equal(intent(s,a)==='pass',i===3)
   act(s,{angle:0,power:.86,lift:.15,kind:'pass'})
   assert.equal(s.kind==='pass',i===3)
   for(let j=0;j<800&&s.phase!=='end';j++)update(s,1/120)
   assert.ok(Number.isFinite(s.ball.x)&&Number.isFinite(s.ball.y))
  }
 })
}
test('rookies have no free kicks or penalties across successive match moments',()=>{
 const c=Object.assign(rookie('Jan','Napastnik',9),{club:1,stage:'hub'})
 const rights=duties(c)
 assert.ok(!rights.free&&!rights.penalty)
 for(let seed=0;seed<60;seed++){
   let s=generate(seed,0,12,0,rights)
   for(let i=0;i<12;i++){
     assert.ok(!['free','penalty'].includes(s.restart))
     if(i!==11)s=advanceMatch(s)
   }
 }
 // v92: each has its own skill.
 c.ability[4]=100
 assert.ok(duties(c).free&&!duties(c).penalty)
 c.ability[2]=100
 assert.ok(duties(c).free&&duties(c).penalty)
 c.played=20;c.ties[0]=c.ties[1]=80
 assert.ok(duties(c).captain&&duties(c).penalty)
 c.ties[0]=30
 assert.equal(setup(c).entry,46)
})
test('distance increases even across random angles and deliveries',()=>{
 for(const index of [1,2,4]){
   let previous=0
   for(let round=0;round<3;round++){
     const distances=Array.from({length:25},(_,j)=>{
       const s=preparePractice(generate(seedFor(kinds[index],j*100)),index,round)
       return Math.hypot(s.ball.x,s.ball.y)
     })
     assert.ok(Math.min(...distances)>previous)
     previous=Math.max(...distances)
   }
 }
})
