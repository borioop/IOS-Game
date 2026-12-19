import test from 'node:test'
import assert from 'node:assert/strict'
import {act,update} from './game.mjs'
import {generate,proceed,TYPES} from './match.mjs'

const run=s=>{for(let i=0;i<3600&&['flight','catch','out'].includes(s.phase);i++)update(s,1/120)}
// The finger aims at the nearest teammate ahead. Even a "shot" stays a pass.
function passAhead(s){
  const ahead=s.mates.filter(p=>p.y<s.ball.y-6)
  const m=ahead.sort((a,b)=>Math.hypot(a.x-s.ball.x,a.y-s.ball.y)-Math.hypot(b.x-s.ball.x,b.y-s.ball.y))[0]
  return act(s,{kind:'shot',angle:Math.atan2(m.x-s.ball.x,s.ball.y-m.y),power:.62})
}
function chains(type,count){
  const out=[]
  for(let seed=0;out.length<count&&seed<400;seed++)
    for(let i=0;i<12;i++){const s=generate(seed,i);if(TYPES[s.type]===type)out.push(s)}
  return out
}

test('Build-up stages show both full teams and only allow a pass',()=>{
  for(const s of chains('chainDeep',6).concat(chains('chainMid',6))){
    assert.ok(s.passOnly)
    assert.equal(s.players.filter(p=>p.team==='home'||p===s.hero).length,11)
    assert.equal(s.players.filter(p=>p.team==='away'||p.team==='keeper').length,11)
    passAhead(s)
    assert.equal(s.kind,'pass')
  }
})

test('A deep build-up takes three actions in the same minute and ends with a shot',()=>{
  let reached=0
  for(let s of chains('chainDeep',12)){
    const minute=s.minute,stages=[]
    for(let k=0;k<3&&s;k++){
      stages.push(s.chain.stage)
      assert.equal(s.minute,minute)
      if(s.passOnly)passAhead(s)
      else assert.ok(act(s,{kind:'shot',angle:0,power:.9,lift:.15}))
      run(s)
      if(!s.chainNext)break
      assert.ok(s.receiver)
      // The receiver keeps the ball: no return pass inside the action.
      assert.equal(s.events.filter(e=>e.kind==='pass').length,1)
      s=proceed(s)
      assert.ok(s.feed.some(l=>l.tone==='you'))
    }
    if(stages.join()==='0,1,2')reached++
  }
  assert.ok(reached>=8,'most chains reach the final third: '+reached)
})

test('The final stage allows a shot, an intercepted pass ends the chain',()=>{
  const [s]=chains('chainMid',1)
  passAhead(s)
  run(s)
  assert.ok(s.chainNext)
  const last=proceed(s)
  assert.equal(last.chain.stage,2)
  assert.ok(!last.passOnly)
  assert.ok(act(last,{kind:'shot',angle:0,power:1}))
  assert.notEqual(last.kind,'pass')
  const [lost]=chains('chainDeep',1)
  assert.ok(act(lost,{kind:'pass',angle:Math.PI*.5,power:.2}))
  run(lost)
  assert.equal(lost.chainNext,undefined)
})
