import test from 'node:test'
import assert from 'node:assert/strict'
import {pull,approach,position,impact} from './contact.mjs'
import {create,act,intent} from './game.mjs'
const ball={x:200,y:300,r:100}
const aim={kind:'shot',angle:0,power:.8}
function strike(x,y,power=.8){
  const state=create()
  act(state,impact({...aim,power},ball,200+x,300+y))
  return state.ball
}
test('Pull away from target, cap power, respect pitch perspective',()=>{
  const proj=(x,y)=>[x*10,y*20]
  const p=pull(-50,100,200,{x:0,y:0},proj)
  assert.equal(p.angle,Math.PI/4)
  assert.equal(p.power,Math.hypot(50,100)/200)
  assert.equal(pull(0,250,200,{x:0,y:0},proj).power,1)
})
test('Impact changes elevation and spin without changing launch speed',()=>{
  const speed=b=>Math.hypot(b.vx,b.vy,b.vz)
  const center=strike(0,0)
  for(const [x,y] of [[-60,0],[60,0],[0,-70],[0,30]]){
    assert.ok(Math.abs(speed(center)-speed(strike(x,y)))<1e-8)
  }
  assert.ok(strike(0,-50).vz<center.vz && center.vz<strike(0,30).vz)
  // Further under the ball it is a chip: softer and steeper than any strike.
  assert.ok(strike(0,70).vz>strike(0,30).vz && speed(strike(0,70))<speed(center))
  assert.ok(strike(-60,0).spin>0 && strike(60,0).spin<0)
  assert.ok(speed(strike(0,0,.4))<speed(center))
})
test('Contact follows current position and misses outside the disk',()=>{
  const path=approach(create(),'shot')
  const a=position(path,0,390,844),b=position(path,path.duration,390,844)
  assert.ok(impact(aim,a,a.x,a.y))
  assert.equal(impact(aim,b,a.x,a.y),null)
  assert.equal(impact(aim,a,a.x+.8*a.r,a.y+.8*a.r),null)
  assert.ok(approach(create(3),'header').duration<path.duration)
})

test('One possession allows aiming at the goal, either partner or open space',()=>{
  const s=create()
  const direction=p=>Math.atan2(p.x-s.ball.x,s.ball.y-p.y)
  assert.equal(intent(s,0),'shot')
  for(const p of s.mates)assert.equal(intent(s,direction(p)),'pass')
  assert.equal(intent(s,.73),'pass')
  assert.equal(intent(create(3),0),'header')
})
test('A volley drops through the frame in the air and bounces only after',()=>{
  const path=approach(create(9),'volley',1)
  assert.ok(path.volley)
  assert.ok(Number.isFinite(path.duration))
  const start=position(path,0,390,844)
  assert.ok(start.air>.5)
  for(let i=0;i<=10;i++){
    const p=position(path,path.duration*i/10,390,844)
    assert.ok(Number.isFinite(p.x+p.y+p.r+p.air))
  }
  for(const bounce of path.bounces)assert.ok(bounce.at>0&&bounce.power>=0&&bounce.power<=1)
})
test('Header crosses upper screen in less than half the time of a foot strike',()=>{
  const high=approach(create(3),'header'),low=approach(create(),'shot')
  assert.ok(high.duration<low.duration/2)
  for(const [w,h] of [[390,844],[844,390],[320,568]]){
    for(let i=0;i<=10;i++){
      const a=position(high,high.duration*i/10,w,h),b=position(low,low.duration*i/10,w,h)
      assert.ok(a.y+a.r<h/2 && b.y>h/2)
      for(const p of [a,b])assert.ok(p.y>=p.r&&p.y+p.r<=h)
    }
  }
})
test('The whole disk enters and leaves before timeout in both directions',()=>{
  const directions=new Set()
  for(let seed=0;seed<20;seed++){
    const path=approach({...create(),seed},'shot',1)
    directions.add(path.direction)
    for(const [w,h] of [[390,844],[844,390]]){
      const a=position(path,0,w,h), b=position(path,path.duration*.999,w,h)
      const [left,right]=a.x<b.x?[a,b]:[b,a]
      assert.ok(left.x+left.r<0&&right.x-right.r>w)
      const p=position(path,path.duration*.5,w,h)
      assert.ok(p.x>p.r && p.x+p.r<w)
    }
  }
  assert.equal(directions.size,2)
})
test('Approach uses damped gravity bounces, spin at impact and a repeatable seed',()=>{
  const s={...create(),seed:404}
  const shot=approach(s,'shot',1)
  assert.deepEqual(shot,approach(s,'shot',1))
  assert.notDeepEqual(shot.frames,approach({...s,seed:406},'shot',1).frames)
  const hits=shot.frames.filter((p,i,all)=>p.z===.11 && p.vz>0 && all[i-1].vz<0)
  assert.ok(hits.length)
  for(const p of shot.frames)assert.ok(p.z>=.11)
  const p=position(shot,.25*shot.duration,390,844)
  const q=position(shot,.4*shot.duration,390,844)
  assert.notEqual(p.turn,q.turn)
  const spin=impact(aim,p,p.x,p.y).spin
  assert.ok(Math.abs(spin)>0)
  assert.equal(spin,-impact(aim,{...p,spin:-p.spin},p.x,p.y).spin)
})
test('High power and rebounds shorten the window, restarts never advance',()=>{
  const s=create()
  const hard=approach(s,'shot',1),soft=approach(s,'shot',.4)
  assert.ok(hard.duration<soft.duration*.5)
  const rebound=approach({...s,rebound:true},'shot',1)
  assert.ok(rebound.duration<hard.duration)
  for(const index of [4,6]){
    const p=approach(create(index),'pass')
    assert.equal(p.duration,Infinity)
    assert.deepEqual(position(p,0,390,844),position(p,100,390,844))
  }
})
test('Rolling deliveries stay on grass while a dropping ball descends onto it',()=>{
  const roll=approach({...create(),seed:405},'pass')
  const drop=approach({...create(),seed:402},'pass')
  assert.ok(roll.frames.every(p=>p.z===.11))
  assert.ok(drop.frames[0].z>1)
  assert.ok(drop.frames.some(p=>p.z===.11 && p.vz>0))
})

test('Even the hardest header leaves a fair window to touch the ball',()=>{
  const s=create(3)
  const hard=approach(s,'header',1),soft=approach(s,'header',.4)
  assert.ok(hard.duration>=.66,'hard header: '+hard.duration)
  assert.ok(soft.duration>hard.duration)
  // Still quicker than a foot strike at the same power.
  assert.ok(hard.duration<approach(create(),'shot',1).duration)
})
