import test from 'node:test'
import assert from 'node:assert/strict'
import {create,update} from './game.mjs'
import {setupDuel,updateDuel} from './duel.mjs'

function play({seed=0,pair=false,defending=false,lane=0,passAt=-1}={}){
  const s=create(defending?7:2)
  Object.assign(s,{seed,duo:true,pair,defending,playing:true})
  setupDuel(s)
  assert.equal(s.duelPlayers.length,pair?4:3)
  for(let i=0;i<720&&s.phase==='run';i++){
    s.lane=typeof lane==='function'?lane(s):lane
    s.requestPass=i===passAt
    if(updateDuel(s,1/120)==='shoot'){
      assert.equal(s.carrier,s.defenders[0])
      assert.ok(s.carrier.y>=19.35)
      return {s,shot:true}
    }
    assert.ok(Number.isFinite(s.ball.x+s.ball.y))
  }
  assert.notEqual(s.phase,'run')
  return {s,shot:false}
}

test('Two defenders close the middle, open lanes mirror by seed',()=>{
  assert.equal(play().s.phase,'end')
  assert.equal(play({lane:-3}).s.phase,'aim')
  assert.equal(play({seed:1,lane:3}).s.phase,'aim')
})

test('Giving and going creates a shot when a solo run is stopped',()=>{
  const {s}=play({pair:true,passAt:22,lane:-1})
  assert.equal(s.phase,'aim')
  assert.equal(s.carrier,s.hero)
  assert.deepEqual(s.events.filter(e=>e.kind==='pass').map(e=>e.number),[10,7])
  assert.equal(play({pair:true,lane:-1}).s.phase,'end')
})

test('Rivals can finish after a switch or lose a return ball to the hero',()=>{
  const {s,shot}=play({defending:true})
  assert.ok(shot)
  assert.equal(s.passes,1)
  assert.equal(s.carrier.number,4)
  const recovery=play({defending:true,seed:8,lane:-2})
  assert.equal(recovery.shot,false)
  assert.equal(recovery.s.passes,2)
  assert.equal(recovery.s.events.at(-2).number,10)
})

test('The second home defender covers the weak side',()=>{
  const {s,shot}=play({defending:true,pair:true,lane:-3})
  assert.equal(shot,false)
  assert.equal(s.events.at(-2).number,7)
})

test('Mixed pass times and lane changes always resolve',()=>{
  for(let seed=0;seed<96;seed++){
    for(const defending of [false,true]){
      play({seed,pair:true,defending,lane:s=>4*Math.sin(s.elapsed*3+seed),passAt:seed*2})
    }
  }
})

test('A missed tackle in live play sends the receiver into the reverse camera',()=>{
  const s=create(7)
  Object.assign(s,{seed:0,duo:true,pair:false,defending:true,playing:false})
  setupDuel(s)
  update(s,1/120)
  assert.equal(s.elapsed,0)
  s.playing=true
  for(let i=0;i<600 && s.phase==='run';i++)update(s,1/120)
  assert.equal(s.phase,'flight')
  assert.equal(s.last.number,4)
  assert.equal(s.enemyShot,true)
  assert.ok(s.ball.vy<0)
  for(let i=0;i<1200 && s.phase!=='end';i++)update(s,1/120)
  assert.equal(s.phase,'end')
})
