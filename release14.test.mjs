import test from 'node:test'
import assert from 'node:assert/strict'
import {rookie,setup,sign,recovery} from './career.mjs'
import {shopAction,shopRound,lifestyle} from './shop.mjs'
import {premiums} from './contracts.mjs'
import {requestMove,recordFee} from './world.mjs'
import {stories,storyRound,chooseStory} from './stories.mjs'
import {timeTogether,privateRound} from './life.mjs'
const player=()=>{
 const c={...rookie('Jan Lis','Napastnik',7),stage:'offer',trial:4,nationality:0}
 sign(c,0);c.event=false;c.cash=100
 return c
}
test('academy follows origin, independent of nationality',()=>{
 for(const [origin,label] of ['AKADEMIA','ACADEMY','ACADEMIA','ACCADEMIA','AKADEMIE','ACADÉMIE'].entries())
 assert.equal(setup({...rookie('Jan','Napastnik',7),origin,nationality:4}).academy,label)
 // In a club the board speaks the language of its league, wherever the academy was.
 for(const [origin,label] of [[4,'AKADEMIE'],[1,'ACADEMY'],[3,'ACCADEMIA']]){
  const c={...rookie('Jan Lis','Napastnik',7),origin,stage:'offer',trial:4,nationality:0}
  sign(c,0);c.event=false;c.origin=0;assert.equal(setup(c).academy,label)
 }
})
test('one personal meeting per fixture, relationship milestones and expenses',()=>{
 const c=player();c.age=18
 assert.equal(timeTogether(c,0),false,'first a life of his own')
 c.shop={...c.shop,life:{...c.shop?.life,personal:2,durability:40}}
 assert.ok(timeTogether(c,0));assert.equal(timeTogether(c,0),false)
 c.played++;c.ties[3]=66
 const before=recovery(c)
 assert.ok(timeTogether(c,0));assert.equal(recovery(c),before+3)
 assert.equal(c.finances[0].expenses,8)
 c.season=3;c.ties[3]=90;c.played++
 assert.ok(timeTogether(c,0));assert.ok(c.life.engaged)
 c.played++;assert.ok(timeTogether(c,1));assert.ok(c.life.married)
 c.played+=4;c.ties[3]=1;privateRound(c)
 assert.equal(c.life.since,undefined)
})
test('one transfer clause, recurring win bonus and separate signing fees',()=>{
 const c=player(),before=c.ties.slice()
 c.world.terms={release:1,streak:1}
 requestMove(c);assert.deepEqual(c.ties,before);assert.ok(c.world.request)
 for(let i=0;i<8;i++){
   c.world.streak=i
   assert.equal(premiums(c,{assists:0,score:[1,0]}),Number(i===2||i===5))
 }
 recordFee(c,3);assert.equal(c.finances[0].fees,3)
})
test('personal gear wears out and is renewable without changing OVR',()=>{
 const c=player()
 assert.ok(shopAction(c,'buyTierpersonal'))
 assert.equal(lifestyle(c),1)
 for(let i=0;i<50;i++)shopRound(c,{score:[0,0],goals:0})
 assert.equal(lifestyle(c),1)
 assert.ok(shopAction(c,'buyMaintain'));assert.equal(lifestyle(c),1)
 assert.equal(c.cash,82);assert.equal(c.finances[0].expenses,18)
})
test('different pairings of a story are not repeated inside one season',()=>{
 const c=player(),titles=new Set()
 for(c.played=1;c.played<=65;c.played++){
   storyRound(c,{seed:c.played,score:[1,0],goals:0,assists:0})
   if(c.played%3===0&&c.story==null)continue
   if(c.story>=7000){[0,1,2].some(i=>chooseStory(c,i));continue}
   const name=stories.find(r=>r[0]===c.story)[1]
   assert.ok(!titles.has(name));titles.add(name)
   chooseStory(c,0)
 }
})
test('five seasons with decisions, transfer, promotion, caps and serialized checkpoints',async()=>{
 const {resume,settle}=await import('./career.mjs')
 const {accept}=await import('./world.mjs')
 let c=player(),transfer=false,promotion=false
 c.ability.fill(85)
 const original=c.world.me
 for(let k=1;k<550&&c.season<=5;k++){
   c.seed=k
   assert.equal(settle(c,{seed:k,success:4,goals:2,assists:1,score:[3,0],rating:9,energyUsed:33}),true)
   if(c.story!=null)chooseStory(c,0)
   if(c.world.end&&c.archive.at(-1).honors.includes('Awans'))promotion=true
   if(!transfer&&c.world.market?.summer&&c.season===2){
     assert.ok(accept(c,0));transfer=true
   }
   if(k%11===0||c.world.market)c=JSON.parse(JSON.stringify(c))
   resume(c)
   assert.equal(c.stage,'hub')
 }
 assert.equal(c.season,6)
 assert.ok(promotion&&transfer&&c.world.caps>0)
 assert.notEqual(c.world.me,original)
 assert.equal(c.archive.length,5)
 const income=c.finances.reduce((v,y)=>v+y.wages+y.awards+(y.other||0)+(y.fees||0)-y.expenses,100)
 assert.ok(Math.abs(income-c.cash)<.001)
})
