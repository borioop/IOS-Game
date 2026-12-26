import test from 'node:test'
import assert from 'node:assert/strict'
import {kick,stepBall,FREE66} from './physics.mjs'

const launch=(opts={},x=0,y=18)=>kick({x,y,z:.11},{power:.85,lift:.25,...opts})
function run(b,h=1/60) {
  for(let i=0;i<12/h;i++) {
    const event=stepBall(b,h)
    if(event) return event
  }
  assert.fail('No terminal event')
}

test('Upper right finish, whole ball crosses line, net absorbs momentum',()=>{
  const b=launch({angle:Math.atan(3.2/18),lift:.35})
  assert.equal(run(b),'goal')
  assert.ok(b.x>3 && b.z>1.8 && b.y<-.11)
  for(let i=0;i<30;i++) assert.notEqual(stepBall(b,1/60),'goal')
  assert.ok(b.y>=-1.65 && b.vy>0 && b.vy<3)
})
test('Wide and high attempts miss without aim assist',()=>{
  assert.equal(run(launch({angle:.32})),'miss')
  assert.equal(run(launch({lift:.55})),'miss')
})
test('Power, ability and fatigue affect launch speed',()=>{
  const speed=opts=>-launch(opts).vy
  assert.ok(speed({power:1})>speed({power:.7}))
  assert.ok(speed({skill:1})>speed({skill:.2}))
  assert.ok(speed({fatigue:.8})<speed({fatigue:0}))
})
test('Spin bends flight symmetrically at different frame rates',()=>{
  const l=launch({spin:-1}), r=launch({spin:1})
  assert.equal(run(l,1/30),'goal')
  assert.equal(run(r,1/120),'goal')
  assert.ok(r.x>1.5 && Math.abs(r.x+l.x)<.03)
})
test('Post and crossbar deflect shots even at low frame rates',()=>{
  for(const b of [launch({power:1,lift:0},3.72),launch({power:.95,lift:.385})]) {
    assert.equal(run(b,.1),'post')
    assert.ok(b.vy>0)
  }
})
test('Lofted pass bounces, rolls and stops',()=>{
  const b=launch({kind:'pass',lift:.65,power:.3},0,30)
  let bounced=false
  // A chip hangs in the air for about two seconds.
  for(let i=0;i<300;i++) {
    const old=b.vz
    stepBall(b,1/120)
    if(old<0 && b.vz>0) bounced=true
  }
  assert.ok(bounced)
  assert.equal(run(b),'stopped')
  assert.equal(b.z,.11)
  assert.equal(b.vy,0)
})
test('Header retains the incoming contact height',()=>{
  const b=kick({x:0,y:6,z:1.9},{kind:'header',lift:.2})
  assert.equal(b.z,1.9)
  assert.ok(b.vz<0)
  assert.equal(run(b),'goal')
})
test('A free kick struck far under the ball dips like a falling leaf instead of ballooning',()=>{
  const flight=(lift,dip)=>{
    const b=kick({x:0,y:22,z:.11},{power:.9,lift,kind:'shot',line:FREE66})
    if(dip===false)b.dip=0
    let apex=0,atLine=null
    for(let i=0;i<400&&atLine===null;i++){stepBall(b,1/120);apex=Math.max(apex,b.z);if(b.y<=0)atLine=b.z}
    return {apex,atLine,dip:b.dip}
  }
  const leaf=flight(.6),flat=flight(.6,false)
  assert.ok(leaf.dip>.5)
  assert.ok(leaf.apex<4.5)
  assert.ok(leaf.atLine<flat.atLine-.4)
  assert.equal(kick({x:0,y:20,z:.11},{power:.9,lift:.2,kind:'shot'}).dip,0)
})
test('both side nets absorb shots and record local impulse, not a second goal',()=>{
 for(const side of [-1,1]){
  const b={x:side*3.1,y:.14,z:.9,vx:side*8,vy:-19,vz:0,spin:0,hits:[]}
  const events=[]
  for(let i=0;i<60;i++)events.push(stepBall(b,1/120))
  assert.equal(events.filter(e=>e==='goal').length,1)
  assert.equal(b.sideImpact.side,side)
  assert.ok(b.sideImpact.age>.25&&b.sideImpact.power>0)
  assert.ok(Math.abs(b.x)<3.55)
  assert.equal(b.hits.filter(e=>e.kind==='sideNet').length,1)
 }
})
test('outside of mesh rebounds an off-target ball without scoring',async()=>{
 const {sideContact}=await import('./physics.mjs')
 for(const side of [-1,1]){
  const b={x:3.74*side,y:-.7,z:.4,vx:-10*side,vy:-9,vz:0}
  sideContact(b,.01,false)
  assert.equal(b.sideImpact.inside,false)
  assert.ok(b.vx*side>0&&!b.inNet)
 }
})
