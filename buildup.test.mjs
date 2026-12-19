import {test} from 'node:test'
import assert from 'node:assert/strict'
import {setupBuild} from './buildup.mjs'
import {act,create,intent,update} from './game.mjs'

function start(deep,seed=0){
  const state=create(1)
  state.seed=seed
  return setupBuild(state,deep)
}

function play(s,angle,power=.82,lift=.095){
  assert.ok(act(s,{kind:intent(s,angle),angle,power,lift}))
  for(let i=0;i<1200&&!['aim','end'].includes(s.phase);i++)update(s,1/120)
  assert.ok(['aim','end'].includes(s.phase),'play must resolve within ten seconds')
}

for(const deep of [false,true]){
  test('alternating passes to a shot from '+(deep?'own goal area':'midfield'),()=>{
    for(const seed of [0,1]){
      const s=start(deep,seed)
      const legs=deep?4:2
      for(let i=0;i<legs;i++){
        const receiver=s.mates[(seed+i)%2]
        const y=s.ball.y
        assert.equal(s.buildUp,true)
        play(s,Math.atan2(receiver.x-s.ball.x,y-receiver.y))
        assert.equal(s.phase,'aim')
        assert.equal(s.buildLegs,i+1)
        assert.ok(s.ball.y<y-10)
        assert.ok(s.received)
      }
      assert.equal(s.buildUp,false)
      assert.ok(s.ball.y<=25)
      const angle=Math.atan2(3-s.ball.x,s.ball.y)
      assert.equal(intent(s,angle),'shot')
      play(s,angle,.97,.22)
      assert.equal(s.score[0],1)
      assert.equal(s.phase,'end')
    }
  })
}

test('passing straight through pressure risks interception',()=>{
  const s=start(true)
  play(s,0)
  assert.equal(s.message,'Przechwyt rywali')
  assert.equal(s.buildLegs,0)
})

test('offside is assessed at release, penalized only upon touch',()=>{
  const s=start(false)
  const p=s.mates[0]
  for(const d of s.defenders)d.y=49
  const angle=Math.atan2(p.x-s.ball.x,s.ball.y-p.y)
  assert.ok(act(s,{kind:'pass',angle,power:.82}))
  assert.ok(s.offside.includes(p))
  assert.equal(s.phase,'flight')
  for(let i=0;i<240&&s.phase==='flight';i++)update(s,1/120)
  assert.equal(s.message,'Spalony')
})

test('back pass over own goal line runs out of play',()=>{
  const s=start(true)
  play(s,Math.PI,.97)
  assert.equal(s.gone,true)
  assert.ok(s.ball.y>105)
  assert.equal(s.phase,'end')
})
