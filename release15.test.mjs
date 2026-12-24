import test from 'node:test'
import assert from 'node:assert/strict'
import {teams,leagues} from './season26.mjs'
import {seats42} from './venues.mjs'
import {info,selection,starRating,upcoming} from './world.mjs'
import {sign,rookie,setup} from './career.mjs'
import {climate} from './weather.mjs'
import {kick,stepBall} from './physics.mjs'
import {storyPanel,chooseStory} from './stories.mjs'
function player(){
 const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0})
 sign(c,0);c.event=false;c.seed=25
 return c
}
test('venues cover the complete season list and survive changes in strength',()=>{
 const w=player().world
 assert.equal(seats42.length,536)
 teams.forEach(([name],i)=>{
  const data=info(w,i)
  assert.equal(data.stadium,'Stadion · '+name)
  assert.ok(data.capacity>0||name==='Scafati Sarno'&&data.capacity===null)
  w.power[i]=99
  assert.equal(info(w,i).capacity,data.capacity)
 })
 assert.equal(Math.abs(seats42[teams.findIndex(t=>t[0]==='Lach Nowy Sącz')]),8111)
 assert.equal(Math.abs(seats42[teams.findIndex(t=>t[0]==='Polska')]),58580)
})
test('ten perfect appearances cannot lead to stardom',()=>{
 const c=player()
 c.ties.fill(100);c.ability.fill(100)
 c.history=Array(10).fill({rating:10});c.played=10
 assert.equal(starRating(c),2)
 c.played=360
 assert.equal(starRating(c),4)
 c.world.me=leagues.find(l=>l[2]===2)[3][0]
 assert.equal(starRating(c),6)
 c.world.me=leagues.find(l=>l[2]===1)[3][0]
 assert.equal(starRating(c),10)
 c.history=Array(20).fill({rating:4})
 assert.equal(starRating(c),1)
})
test('selection allows first season and excludes third tier',()=>{
 const c=player()
 c.ability.fill(100)
 c.season=2
 assert.ok(selection(c))
 c.world.me=leagues.find(l=>l[2]===2)[3][0]
 assert.equal(selection(c),'')
 c.season=1
 assert.equal(selection(c),'')
})
test('stronger opponents reduce opportunities and increase pressure',()=>{
 const c=player(),{opponent}=upcoming(c)
 c.world.power[opponent]=15
 const easy=setup(c)
 c.world.power[opponent]=85
 const hard=setup(c)
 assert.ok(hard.limit<easy.limit&&hard.challenge>easy.challenge)
})
test('capped choices provide distinct benefits',()=>{
 const c=player()
 c.story=4;c.ties.fill(100);c.morale=100
 assert.doesNotMatch(storyPanel(c),/\+0/)
 assert.ok(chooseStory(c,0));assert.equal(c.support,'fans')
})
test('six surfaces have distinct rebounds and wind changes lateral flight',()=>{
 const surfaces=new Map(),hours=new Set()
 for(let n=0;n<150;n++)for(const t of [5,45,75]){
  const env=climate(n,t)
  surfaces.set(env.sky,env);hours.add(env.hour)
 }
 assert.equal(surfaces.size,6);assert.equal(hours.size,3)
 function shot(surface,wind){
  const b={x:0,y:35,z:.15,surface}
  kick(b,{lift:.2})
  for(let i=0;i<180;i++){
   const prev=b.vz
   stepBall(b,1/120,wind)
   if(prev<0&&b.vz>0)return b
  }
  assert.fail('no bounce')
 }
 assert.equal(new Set([...surfaces.values()].map(s=>shot(s,0).vz)).size,6)
 assert.ok(shot(surfaces.get('clear'),9).x>shot(surfaces.get('clear'),-9).x)
})
