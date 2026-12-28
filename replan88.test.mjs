// v88: the player takes the offer of another country just before the first match for the old one.
import test from 'node:test'
import assert from 'node:assert/strict'
import {rookie,sign,setup,settle,resume,skip,absent} from './career.mjs'
import {upcoming,nations,team,replan88,standings} from './world.mjs'
import {chooseStory} from './stories.mjs'
import {script49} from './script49.mjs'
const story=7000+script49.findIndex(e=>e.key==='druga-ojczyzna')
// A career up to the moment when the next match is the first one for the country.
function called(o){
 const c=Object.assign(rookie('Test','Napastnik',9),{stage:'offer',trial:4,nationality:o,origin:0});sign(c,0);c.event=false;c.ability.fill(92)
 for(let n=0;n<60;n++){
  c.health={bans:{},yellow:0}
  if(absent(c))skip(c)
  else{c.seed=n+99;setup(c);settle(c,{seed:c.seed,success:5,goals:2,assists:1,score:[3,1],rating:8,energyUsed:4,shots:3,minutes:90,passes:2,completedPasses:2,actions:[],timeline:[]})}
  if(upcoming(c)?.national&&c.stage==='report'&&!c.world.market)return c
  for(let i=0;i<6&&c.story!=null;i++)chooseStory(c,i%2)
  resume(c)
 }
}
test('a new country never leaves the player without an opponent',()=>{
 for(const [from,to] of [[0,37],[1,60],[3,20]]){
  const c=called(from);assert.ok(c)
  c.world.caps=0;c.story=story;c.ev49={...(c.ev49||{}),ins:{kraj:nations[to]}}
  assert.ok(chooseStory(c,0));assert.equal(team(c.world.nation),nations[to])
  assert.notEqual(upcoming(c)?.opponent,undefined)
  while(c.story!=null)chooseStory(c,0)
  resume(c);assert.equal(c.stage,'hub');assert.ok(setup(c))
 }
})
test('a career already stuck this way is mended when it opens, a healthy one stays as it is',()=>{
 const c=called(0),healthy=JSON.stringify(c)
 assert.equal(replan88(c),false);assert.equal(JSON.stringify(c),healthy)
 c.world.nation=called(1).world.nation
 const f=upcoming(c);if(f.opponent==null){assert.equal(replan88(c),true);assert.notEqual(upcoming(c)?.opponent,undefined)}
})
test('a play-off that waits for its first match has a page of its own',()=>{
 const none={kind:'playoff',ids:[7,3,9],table:{},games:[]}
 assert.deepEqual(standings(none),[7,3,9])
 assert.deepEqual(standings({...none,table:{9:[3,2,0]}}),[9,7,3])
})
