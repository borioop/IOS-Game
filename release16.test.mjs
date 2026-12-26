import test from 'node:test'
import assert from 'node:assert/strict'
import {rookie,sign,settle} from './career.mjs'
import {chooseStory,storyRound,trophiesPanel,stories} from './stories.mjs'
import {threads,chapters} from './episodes.mjs'
import {shopAction,shopRound,shopPanel} from './shop.mjs'
import {eventArt,panorama} from './panorama.mjs'
function player(){
 const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0})
 sign(c,0);c.event=false
 return c
}
test('every story branch survives reload and resolves once across seasons',()=>{
 assert.equal(chapters.length,threads.length*3)
 for(let i=0;i<threads.length;i++)for(const choice of [0,1]){
  const c=player()
  c.played=23;c.story=2000+i*3
  const report={score:[0,0],goals:0,assists:0,seed:77}
  assert.ok(chooseStory(c,choice))
  const next=JSON.parse(JSON.stringify(c))
  next.played=24;storyRound(next,report)
  assert.ok(next.story==null||next.story<2000||next.story>=5000);if(next.story!=null)chooseStory(next,0)
  next.season++;next.played++
  storyRound(next,report)
  // Something at home or off the pitch may come first, but never twice in a row.
  if(next.story>=5000){[0,1,2].some(k=>chooseStory(next,k));next.played++;storyRound(next,report)}
  assert.equal(next.story,2001+i*3+choice)
  assert.ok(chooseStory(next,0))
  assert.equal(next.finishedThreads,1)
  assert.equal(next.pendingChapter,undefined)
  assert.equal(chooseStory(next,1),false)
 }
})
test('medals and all story art references render',()=>{
 const html=trophiesPanel(player())
 assert.equal(html.match(/<details/g).length,5)
 assert.ok(!html.includes('strip bank'))
 for(const [id] of stories)assert.doesNotMatch(panorama(eventArt(id,4),'Test'),/undefined|NaN/)
})
test('sponsor goals pay once per agreement, then reset',()=>{
 for(let i=0;i<4;i++){
  let c=player()
  c.ties.fill(100)
  assert.ok(shopAction(c,'buyDeal'+i))
  let count=0
  for(let j=0;j<20;j++){
   c=JSON.parse(JSON.stringify(c))
   const r=c.report={goals:1,assists:1,wonDuels:2,score:[2,0]}
   shopRound(c,r)
   count+=r.campaigns?.length||0
  }
  assert.equal(count,1)
  assert.ok(shopAction(c,'buyDeal'+i))
  assert.equal(c.shop.targets[i],0)
  assert.doesNotMatch(shopPanel(c),/NaN|undefined/)
 }
})
test('campaign bonus is listed separately and cannot be collected twice',()=>{
 const c=player()
 shopAction(c,'buyDeal0');c.shop.targets[0]=15
 c.seed=33
 const r={seed:33,goals:0,assists:0,score:[0,0],rating:6,success:1,minutes:90}
 assert.ok(settle(c,r))
 assert.ok(r.summary.benefits.find(([s])=>s==='Cel · Ziarno'))
 assert.equal(Math.round(r.summary.benefits.reduce((sum,[,n])=>sum+n,0)*100),Math.round(c.cash*100))
 assert.ok(!settle(c,r))
})
