import test from 'node:test'
import assert from 'node:assert/strict'
import {create,act,update} from './game.mjs'
import {anticipate,animateDive,pose,startSave,touches,updateCatch} from './keeper.mjs'

const gloves=g=>pose(g).filter(p=>p.glove).map(p=>p.to)
const keeper=side=>({x:.45,y:1.2,dive:side,age:.235,side,height:1.2})
const impact=(g,[x,z])=>({x,y:g.y+.19,z,vx:4,vy:-11,vz:3,spin:1})

test('Catch starts from contact and both gloves retain possession through landing',()=>{
  for(const side of [-1,0,1]){
    const g=keeper(side)
    const b=impact(g,gloves(g)[side>0?1:0])
    const before=gloves(g)
    startSave(g,b,true)
    assert.deepEqual(gloves(g),before)
    assert.deepEqual([b.vx,b.vy,b.vz,b.spin],[0,0,0,0])
    let done=false
    for(let i=0;i<80;i++){
      const {x,y,z}=b
      done=updateCatch(g,b,1/120)
      assert.ok(Math.hypot(b.x-x,b.y-y,b.z-z)<.05)
      assert.ok(b.z>=.11)
      if(i<60)assert.ok(!done)
      if(i>35){
        for(const [u,v] of gloves(g))assert.ok(Math.hypot(u-b.x,v-b.z,g.y-b.y)<.265)
        assert.ok(touches(g,b))
      }
    }
    assert.ok(done)
    const held=gloves(g)
    animateDive(g,1)
    assert.deepEqual(gloves(g),held)
  }
})

test('Parry follows through towards the flank, releases the ball and recovers',()=>{
  for(const side of [-1,1]){
    const g=keeper(0),i=side>0?1:0
    const before=gloves(g)
    const b=impact(g,[g.x+side*.28,1.3])
    const initial={...b}
    startSave(g,b,false)
    animateDive(g,.065)
    const [x,z]=gloves(g)[i]
    animateDive(g,.085)
    const [u,v]=gloves(g)[i]
    assert.ok((u-x)*side>.15 && v>z)
    animateDive(g,.29)
    assert.equal(g.save,undefined)
    assert.deepEqual(gloves(g),before)
    assert.deepEqual(b,initial)
  }
})

test('A soft centre shot plays the catch before ending the attack',()=>{
  const s=create()
  act(s,{kind:'shot',angle:0,power:.3,lift:.6})
  for(let i=0;i<360 && s.phase==='flight';i++)update(s,1/120)
  assert.equal(s.phase,'catch')
  const tick=n=>{for(let i=0;i<n;i++)update(s,1/120)}
  tick(30)
  assert.equal(s.phase,'catch')
  tick(55)
  assert.equal(s.phase,'end')
  assert.equal(s.events.filter(e=>e.kind==='catch').length,1)
  assert.deepEqual(s.score,[0,0])
  assert.ok(touches(s.keeper,s.ball))
})

test('A prepared keeper scoops a roller while a last-second deflection can slip through',()=>{
  const g=keeper(0)
  const b={x:g.x,y:g.y,z:.11,vx:0,vy:-8,vz:0}
  anticipate(g,b,1/120)
  assert.equal(touches(g,b),false)
  for(let i=30;i>=0;i--){
    b.y=g.y+i*8/120
    anticipate(g,b,1/120)
  }
  assert.ok(touches(g,b))
  assert.ok(gloves(g).every(([x,z])=>Math.hypot(x-b.x,z-b.z)<.26))
  startSave(g,b,true)
  for(let i=0;i<80;i++)updateCatch(g,b,1/120)
  assert.equal(g.scoop,0)
  assert.ok(touches(g,b))
})
test('A keeper who went up for a high ball always comes back down',()=>{
  const g={x:0,y:1,dive:0,leap:1,scoop:.6}
  for(let i=0;i<120;i++)animateDive(g,1/120)
  assert.equal(g.leap,0)
  assert.equal(g.scoop,0)
})
