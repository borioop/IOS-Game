import test from 'node:test'
import assert from 'node:assert/strict'
import {stories,storyPanel,chooseStory,storyRound,badges,trophiesPanel} from './stories.mjs'
const fresh=()=>({age:16,week:1,season:1,energy:50,morale:50,ties:[50,50,50],ability:[15,15,15,15,15],log:[]})
const report={seed:13,goals:3,assists:1,score:[4,0]}
test('all story choices render, apply once and stay in bounds',()=>{
 assert.ok(stories.length>=40)
 assert.equal(new Set(stories.map(s=>s[0])).size,stories.length)
 for(const [story] of stories)for(const i of [0,1]){
   const c={...fresh(),story,energy:0,morale:99}
   if(story>=4100&&story<5000)Object.assign(c,{played:10,cash:10,life:{since:1},journal25:[{id:story,i:Math.floor((story-4100)/2),met:1,due:10,won:story%2===0,lost:3}]})
   if(story>=5000)Object.assign(c,{cash:1e4,played:0,ties:[50,50,50,0,0]})
   assert.ok(storyPanel(c).includes('choice'+i))
   assert.equal(chooseStory(c,i),true)
   assert.equal(chooseStory(c,i),false)
   assert.ok([c.energy,c.morale,...c.ties].every(n=>n>=0&&n<=100))
   assert.equal(storyPanel(c),'')
 }
})
test('repeatable draw across reloads, season uniqueness and permanent unlocks',()=>{
 const c=fresh()
 const rows=badges(c)
 assert.ok(rows.length>=60)
 assert.equal(new Set(rows.map(b=>b.id)).size,rows.length)
 const seen=new Set()
 for(c.week=1;c.week<=10;c.week++){
   const copy=JSON.parse(JSON.stringify(c))
   storyRound(c,report)
   storyRound(copy,report)
   assert.equal(c.story,copy.story)
   if(c.week===1)assert.equal(c.story,56)
   assert.ok(c.story&&!seen.has(c.story))
   seen.add(c.story)
   chooseStory(c,0)
   storyRound(c,report)
   assert.equal(c.story,undefined)
 }
 assert.equal(c.storyStats.goals,30)
 c.season++;c.week=1
 storyRound(c,{...report,goals:0})
 assert.equal(c.storyStats.goals,0)
 assert.equal(c.goalRun,0)
 assert.ok(badges(c).find(b=>b.id==='Seria z golem-10').won)
 c.ability[0]='<script>'
 assert.ok(!trophiesPanel(c).includes('<script>'))
})
