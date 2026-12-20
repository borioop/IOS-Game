import test from 'node:test'
import assert from 'node:assert/strict'
import {incident,register,unavailableFor} from './health.mjs'
import {rookie,sign,skip,resume,activity,absent,settle} from './career.mjs'
import {upcoming} from './world.mjs'
import {shopAction} from './shop.mjs'
function player(){
 const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,nationality:0,stage:'offer'})
 sign(c,0);c.event=false;c.cash=100
 return c
}
test('absence simulates a real match without credit, pay or equipment wear',()=>{
 let c=player()
 shopAction(c,'buyBoot3')
 const cash=c.cash,boots=JSON.stringify(c.shop)
 register(c,upcoming(c),{injury:{weeks:2,name:'Uraz'}})
 c=JSON.parse(JSON.stringify(c))
 const stats=c.ability.slice()
 activity(c,2,3);assert.deepEqual(stats,c.ability)
 assert.ok(skip(c));assert.equal(skip(c),false)
 assert.equal(c.cash,cash);assert.equal(c.week,1);assert.equal(c.played,0)
 assert.equal(JSON.stringify(c.shop),boots)
 assert.equal(c.world.events[0].games.length,9)
 resume(c)
 while(absent(c)){skip(c);resume(c)}
 assert.ok(upcoming(c).date>30)
})
test('league limit, independent cup and two bookings',()=>{
 const c=player(),f=upcoming(c)
 for(let i=0;i<4;i++)register(c,f,{yellows:1})
 assert.ok(absent(c))
 const cup={t:{kind:'cup',name:'Puchar'},date:14}
 assert.equal(unavailableFor(c,cup),'')
 register(c,cup,{red:true,yellows:2})
 assert.equal(c.health.bans.Puchar,1)
 assert.equal(c.health.yellow,0)
 skip(c);assert.equal(c.health.bans.league,0)
})
test('season-ending injury across winter and summer',()=>{
 const c=player()
 c.seed=1
 settle(c,{seed:1,injury:{name:'Uraz',weeks:0},score:[0,0],success:0,goals:0,assists:0})
 delete c.story;resume(c)
 for(let n=0;c.season===1&&n<80;n++){assert.ok(skip(c));resume(c)}
 assert.equal(c.season,2);assert.equal(absent(c),'');assert.equal(c.played,1)
})
test('fatigue and intensity increase risk, physio reduces it',()=>{
 function count(rate,fatigue,physio){
 let n=0
 for(let i=0;i<20000;i++)if(incident(i,3,false,rate,fatigue,physio,0).injury)n++
 return n
 }
 assert.ok(count('high',1,false)>count('high',1,true))
 assert.ok(count('high',1,true)>count('low',0,false))
})
