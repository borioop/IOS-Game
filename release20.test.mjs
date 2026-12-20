import test from 'node:test'
import assert from 'node:assert/strict'
import {rookie,sign,settle,setup} from './career.mjs'
import {character,chemistry,rememberGame} from './character.mjs'
import {nextChapter} from './episodes.mjs'
import {stadiumMix} from './stadiumAudio.mjs'
function player(){
 const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0})
 sign(c,0);c.event=false
 return c
}
test('legacy save starts neutral, rewarded only once, national unit keeps separate memory',()=>{
 const c=JSON.parse(JSON.stringify(player()))
 const before=setup(c).team.support
 c.seed=42
 const r={seed:42,passes:5,completedPasses:5,score:[1,0],rating:8,goals:0,assists:1,success:5,energyUsed:30}
 assert.ok(settle(c,r))
 assert.equal(settle(c,r),false)
 assert.equal(c.character20.games.length,1)
 assert.ok(r.unit20.after>r.unit20.score)
 assert.ok(chemistry(c,false).support>before)
 assert.equal(c.character20.units[c.world.nation],undefined)
})
test('style selects a distinct story, form decays and memory is bounded',()=>{
 const c=player()
 for(let n=0;n<3;n++)rememberGame(c,{assists:2,completedPasses:3,passes:3},false,false)
 c.played=3
 assert.equal(character(c).lead,'Lider')
 assert.equal(nextChapter(c,{}),2048)
 for(let n=0;n<11;n++)rememberGame(c,{shots:4,onTarget:3,goals:1},false,false)
 assert.equal(character(c).lead,'Indywidualista')
 assert.equal(c.character20.games.length,10)
 assert.equal(c.character20.units[c.world.me].length,6)
})
test('one reaction per goal, host and visitor differ, wind coexists with rain',()=>{
 const sources=[]
 const audio={currentTime:0,createGain:()=>({gain:{setTargetAtTime(){},cancelScheduledValues(){}},connect(){}}),createBuffer:(c,n,r)=>({duration:n/r,getChannelData:()=>new Float32Array(n)}),createBufferSource:()=>({connect(){},stop(){},start(){sources.push(this.buffer.duration)}})}
 const mix=(score,cue)=>stadiumMix(audio,{}, {sky:'rain',wind:9},score,{venue:'town',atHome:false},cue)
 mix([0,0]);assert.equal(sources.length,3)
 mix([1,0]);assert.ok(sources.at(-1)<8)
 mix([1,0]);assert.equal(sources.length,4)
 mix([1,1]);assert.ok(sources.at(-1)>11)
 mix(null,'half');assert.ok(sources.at(-1)<2)
 mix(null,'miss');assert.ok(sources.at(-1)>4)
})
import {badges,pinMedal,nearest,showcase} from './stories.mjs'
test('showcase retains five unique wins across reload, cannot pin a locked medal',()=>{
 const c=player(),rows=badges(c)
 const locked=rows.map((b,i)=>!b.won?i:-1).filter(i=>i>=0)
 assert.equal(pinMedal(c,locked[0]),false)
 for(const i of locked.slice(0,6))c.badgeBook[rows[i].id]=true
 for(const i of locked.slice(0,5))assert.ok(pinMedal(c,i))
 const saved=JSON.parse(JSON.stringify(c))
 assert.equal(pinMedal(saved,locked[5]),false)
 assert.ok(pinMedal(saved,locked[1]))
 assert.ok(pinMedal(saved,locked[5]))
 assert.equal(new Set(saved.pinned20).size,5)
 assert.match(showcase(saved),/5 Z 5/)
 assert.ok(nearest(saved).every(b=>!b.won&&b.value>0))
})
