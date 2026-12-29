import test from 'node:test'
import assert from 'node:assert/strict'
import {create,act,update,reaction88} from './game.mjs'
import {fieldBody} from './player2d.mjs'

test('Side volley depends on pull before the strength cap and preserves ball physics',()=>{
  const shoot=(n,effort)=>{
    const s=create(n)
    act(s,{kind:'shot',angle:-.13,power:.57,effort,lift:.15})
    return s
  }
  const quick=shoot(9,.76),soft=shoot(9,.75)
  assert.ok(quick.sideVolley)
  assert.ok(!soft.sideVolley&&!shoot(0,1).sideVolley&&!shoot(3,1).sideVolley)
  assert.equal(quick.events.at(-1).kind,'volley')
  for(let i=0;i<36;i++){
    update(quick,1/120);update(soft,1/120)
    assert.deepEqual(quick.ball,soft.ball)
  }
})
test('Side volley plants the opposite foot, extends at impact and returns to a live stride',()=>{
  for(const leftFoot of [false,true]){
    const opt={yaw:Math.PI,phase:.16,speed:.7,power:.81,leftFoot},side=leftFoot?1:-1
    for(let i=-18;i<58;i++){
      const body=fieldBody(1,opt,'sideVolley',i/100)
      const foot=body.legs.find(l=>l.s===side),plant=body.legs.find(l=>l!==foot)
      if(i<=19)assert.equal(plant.ankle[1]+body.root[1],-10)
      if(i===0){
        assert.ok(-side*foot.ankle[0]>90)
        assert.ok(Math.abs(foot.ankle[1])<16)
      }
      for(const l of body.arms)assert.ok(l.hand.every(Number.isFinite))
    }
    assert.deepEqual(fieldBody(1,opt,'sideVolley',.57),fieldBody(1,opt))
  }
})
test('Only an off-target shot by the hero earns the miss reaction',()=>{
  const s=create(9)
  act(s,{kind:'volley',angle:.45,power:.98,lift:.43})
  for(let i=0;i<900&&s.phase!=='end';i++)update(s,1/120)
  assert.equal(reaction88(s,null,.9),'miss')
  assert.equal(reaction88(s,{weeks:1},.9),'hurt')
  for(const extra of [{kicker:s.mates[0]},{saveTime:0},{tipped:true},{kickKind:'pass'},{finish:'Gol!'},{phase:'flight'}])
    assert.equal(reaction88({...s,...extra},null,.2),null)
  assert.equal(reaction88({...s,missText:null},null,.78),'tired')
  assert.equal(reaction88({...s,finish:'Gol!'},null,.97),null)
})
