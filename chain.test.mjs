import test from 'node:test'
import assert from 'node:assert/strict'
import {act,update} from './game.mjs'
import {generate,proceed,TYPES} from './match.mjs'

const run=s=>{for(let i=0;i<3600&&['flight','catch','out'].includes(s.phase);i++)update(s,1/120)}
// The finger aims at the most open teammate ahead, as a player would: the one
// whose passing lane stays furthest from any rival. Even a "shot" stays a pass.
function passAhead(s){
  const b=s.ball
  const lane=m=>Math.min(...s.defenders.map(d=>{
    const ax=m.x-b.x,ay=m.y-b.y,u=Math.max(0,Math.min(1,((d.x-b.x)*ax+(d.y-b.y)*ay)/(ax*ax+ay*ay)))
    return Math.hypot(b.x+u*ax-d.x,b.y+u*ay-d.y)
  }))
  const alone=m=>Math.min(...s.defenders.map(d=>Math.hypot(d.x-m.x,d.y-m.y)))
  const ahead=s.mates.filter(p=>p.y<b.y-6&&Math.hypot(p.x-b.x,p.y-b.y)<32)
  const m=ahead.sort((p,q)=>lane(q)-lane(p))[0],d=Math.hypot(m.x-b.x,m.y-b.y),angle=Math.atan2(m.x-b.x,b.y-m.y)
  // With no lane along the grass the way out is over the rivals (v33).
  if(lane(m)<3.4){
    const free=ahead.sort((p,q)=>alone(q)-alone(p))[0],far=Math.hypot(free.x-b.x,free.y-b.y)
    return act(s,{kind:'pass',angle:Math.atan2(free.x-b.x,b.y-free.y),power:(far/.98-6)/39,lift:.95})
  }
  return act(s,{kind:'shot',angle,power:.3+d/60})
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
  // A soft pass straight at a rival stepping out is cut out.
  const [lost]=chains('chainDeep',1),b=lost.ball,rival=lost.defenders[0]
  Object.assign(rival,{x:b.x+1.5,y:b.y-4.5,vx:0,vy:0})
  assert.ok(act(lost,{kind:'pass',angle:Math.atan2(rival.x-b.x,b.y-rival.y),power:.3}))
  run(lost)
  assert.equal(lost.chainNext,undefined)
  assert.equal(lost.message,'Przechwyt rywali')
})
