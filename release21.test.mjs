import test from 'node:test'
import assert from 'node:assert/strict'
import {rookie,sign} from './career.mjs'
import {chooseStory,storyPanel} from './stories.mjs'
import {arcInfo,flagMoments,pickArc,mentorReferral,scenes21} from './memory21.mjs'
function player(){
 const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0})
 sign(c,0)
 c.played=2;c.cash=100;c.event=false
 return c
}
test('four decisions across all 224 paths, no extra dividend or duplicate settlement',()=>{
 const seen=new Set()
 for(let i=0;i<14;i++)for(let mask=0;mask<16;mask++){
  const c=player(),x={name:'Test',season:1,path:[],next:3000+i*10,trust:40}
  c.arcs21={[i]:x}
  for(let n=0;n<4;n++){
   c.story=x.next
   seen.add(c.story)
   assert.equal(arcInfo(c.story).part,n)
   if(c.story===3023)assert.ok(x.share)
   assert.ok(chooseStory(c,(mask>>n)&1))
   assert.ok(!chooseStory(c,0))
   c.played+=10
  }
  assert.equal(x.next,undefined)
  assert.equal(c.finals21,1)
  assert.ok(c.cash>=0)
 }
 assert.equal(seen.size,scenes21.length)
})
test('interview survives JSON reload and waits ten seasons',()=>{
 let c=player()
 const r={summary:{}}
 for(const [season,id] of [[1,3050],[1,3051],[3,3053]]){
  c.season=season
  c.story=pickArc(c,r)
  assert.equal(c.story,id)
  assert.ok(chooseStory(c,0))
  c=JSON.parse(JSON.stringify(c))
  c.played+=10
 }
 c.season=10
 assert.notEqual(pickArc(c,r),3055)
 // Release another storyline from this test fixture so only the reporter is queued.
 c.arcs21={5:c.arcs21[5]}
 c.season=11
 assert.equal(pickArc(c,r),3055)
})
test('penalty miss requires a shot, payment requires money',()=>{
 const c=player()
 const kick=(kind,goal)=>flagMoments(c,{actions:[{restart:'penalty',kind,goal}]})
 kick('pass',false);kick('shot',true)
 assert.ok(!c.flags21.penalty)
 kick('shot',false)
 assert.equal(pickArc(c,{summary:{}}),3010)
 c.story=3020;c.arcs21[2]={name:'Oskar',next:3020,trust:40,path:[]};c.cash=7
 assert.match(storyPanel(c),/Za mało środków/)
 assert.equal(chooseStory(c,0),false)
 assert.equal(c.cash,7)
 assert.ok(chooseStory(c,1))
})
test('mentor recommends only on first appearance once per club',()=>{
 const c=player()
 c.world.tenure=1;c.ties[0]=50
 c.arcs21={6:{origin:-1,trust:59}}
 mentorReferral(c,false)
 c.arcs21[6].trust=60
 mentorReferral(c,true)
 assert.equal(c.ties[0],50)
 mentorReferral(c,false);mentorReferral(c,false)
 assert.equal(c.ties[0],53)
})
