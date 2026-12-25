import test from 'node:test'
import assert from 'node:assert/strict'
import {rookie,sign} from './career.mjs'
import {collect,chooseStory,storyRound,storyPanel} from './stories.mjs'
import {check22,due25,journal25,echoes25} from './promises22.mjs'
import {account} from './world.mjs'
function player(){
 const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0})
 sign(c,0)
 c.played=7;c.event=false;c.story=4001
 chooseStory(c,0)
 return c
}
const r={score:[0,0],goals:0,assists:0,completedPasses:6,summary:{}}
test('second attempt survives a season change and restores only the trust lost',()=>{
 const c=player()
 c.ties[0]=2
 for(let j=0;j<3;j++)check22(c,{score:[0,0]})
 assert.equal(c.ties[0],0)
 c.played++
 assert.equal(due25(c),undefined)
 const d=JSON.parse(JSON.stringify(c))
 d.season++;d.played++
 storyRound(d,r)
 assert.equal(d.story,4103)
 assert.match(storyPanel(d),/Druga próba/)
 assert.ok(chooseStory(d,0))
 assert.equal(check22(d,r),0)
 assert.equal(d.ties[0],2)
 assert.equal(d.repaired25,1)
 assert.equal(due25(d),undefined)
 assert.match(journal25(d),/Drugie szanse · 1/)
 d.story=4103;assert.equal(chooseStory(d,0),false);delete d.story;collect(d)
 assert.ok(d.badgeBook['Odzyskane zaufanie-1'])
})
test('followup purchase is optional, accounted for once and cannot be replayed',()=>{
 const c=player()
 assert.equal(check22(c,r),3)
 c.played+=2;c.story=due25(c);c.cash=0
 assert.equal(c.story,4102)
 assert.equal(chooseStory(c,0),false)
 c.cash=3
 const before=account(c).expenses
 assert.ok(chooseStory(c,0))
 // The medal for a kept promise pays its own small prize.
 const paid=c.cash
 assert.equal(paid,3)
 assert.equal(account(c).expenses,before+2)
 c.story=4102
 assert.equal(chooseStory(c,0),false)
 assert.equal(c.cash,paid)
})
test('each outcome includes a free choice and a unique scene',()=>{
 assert.equal(new Set(echoes25.map(e=>e[1])).size,20)
 for(const e of echoes25)assert.ok(!e[5].PLN)
})
