import test from 'node:test'
import assert from 'node:assert/strict'
import {create,startRun,act,update} from './game.mjs'
import {position,approach} from './contact.mjs'
import {pose,touches} from './keeper.mjs'
import {generate,proceed,fullTime,TYPES} from './match.mjs'
const tick=(s,n)=>{for(let i=0;i<n;i++)update(s,1/120)}
function shot(angle,lift){
  const s=create()
  act(s,{kind:'shot',angle,lift,power:.9})
  tick(s,340)
  return s
}
test('Both duels wait for first input, including after a long pause',()=>{
  for(const i of [2,7]){
    const s=create(i)
    startRun(s)
    const snapshot=structuredClone(s.players)
    tick(s,2400)
    assert.deepEqual(s.players,snapshot)
    assert.equal(s.phase,'run')
  }
})
test('Rivals who beat the hero finish off screen, in the commentary',()=>{
  const outcomes=new Set()
  for(let seed=0;seed<40;seed++){
    let s=generate(seed,0)
    for(let i=1;i<12&&TYPES[s.type]!=='defend';i++)s=generate(seed,i)
    if(TYPES[s.type]!=='defend')continue
    s.playing=true
    tick(s,1200)
    assert.equal(s.message,'Rywal mija Cię')
    // No live rival shot is played: the highlight ends right after the duel.
    assert.equal(s.phase,'end')
    outcomes.add(s.enemyOutcome)
    const n=proceed(s),after=n?{lines:n.feed,score:n.score}:fullTime(s)
    const goal=s.enemyOutcome==='goal'
    assert.equal(after.lines[1].text.includes('Gol dla rywali'),goal)
    assert.ok(after.score[1]>=(goal?1:0))
  }
  assert.ok(outcomes.has('goal')&&(outcomes.has('save')||outcomes.has('wide')))
})
test('Free kicks and corners stay still. More power accelerates moving contact',()=>{
  for(const i of [4,6]){
    const path=approach(create(i),'pass',1)
    assert.deepEqual(position(path,0,390,844),position(path,20,390,844))
    assert.equal(path.duration,Infinity)
  }
  for(const k of ['pass','header','shot'])assert.ok(approach(create(),k,1).duration<approach(create(),k,.2).duration)
})
test('Cross from the corner flag reaches a heading teammate',()=>{
  const s=create(6)
  act(s,{kind:'pass',angle:Math.atan2(29.5,-5.5),power:1,lift:.30})
  tick(s,600)
  assert.equal(s.events[1].kind,'header')
  assert.equal(s.score[0],1)
})
test('Keeper contact follows both gloves and body through the dive',()=>{
  for(const dive of [-1,-.5,0,.5,1]){
    const g={x:1,y:1.5,dive,height:1}
    for(const {to:[x,z]} of pose(g))assert.ok(touches(g,{x,y:g.y,z}))
    assert.equal(touches(g,{x:4,y:g.y,z:1}),false)
  }
})
test('Shots can go in off the post and the bar in live play',()=>{
  for(const [angle,lift,part] of [[.2246,.22,'post'],[.16,.3672,'bar']]){
    const s=shot(angle,lift)
    assert.equal(s.ball.frameHit,part)
    assert.equal(s.score[0],1)
    assert.ok(s.ball.inNet)
  }
})
test('Ground finish excites less net movement than a high strike',()=>{
  const low=shot(.19,0),high=shot(.19,.32)
  assert.equal(low.score[0],1)
  assert.equal(high.score[0],1)
  assert.ok(high.ball.netImpact.z>1)
  assert.ok(high.ball.netImpact.force>low.ball.netImpact.force)
})
