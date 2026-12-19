import test from 'node:test'
import assert from 'node:assert/strict'
import {create,startRun,act,update} from './game.mjs'
import {position,approach} from './contact.mjs'
import {pose,touches} from './keeper.mjs'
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
test('Steering into the carrier wins possession, a miss leads to a real shot',()=>{
  for(const [lane,accuracy,goals] of [[2,.8,0],[0,.8,1],[0,.1,0]]){
    const s=create(7)
    Object.assign(s,{lane,playing:true,finishAccuracy:accuracy})
    tick(s,740)
    assert.equal(s.phase,'end')
    assert.deepEqual(s.score,[0,goals])
    assert.equal(s.events[0].kind,lane?'tackle':'shot')
  }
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
