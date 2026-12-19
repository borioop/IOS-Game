import test from 'node:test'
import assert from 'node:assert/strict'
import {create,act,update,next} from './game.mjs'

test('100 matches of eight highlights finish, keep finite positions and reset',()=>{
  let s=create()
  for(let i=0;i<800;i++){
    assert.equal(s.scenario,i%8)
    if(s.phase==="run"){s.playing=true;for(let f=0;f<600&&s.phase==="run";f++)update(s,1/120)}
    for(let j=0;j<20&&s.phase!=='end';j++){
      if(s.phase==='aim'){
        const kind=s.ball.z>1?'header':['pass','pass','dribble','shot'][j>2?3:(Math.floor(i/6)+j)%4]
        assert.ok(act(s,{kind,angle:j>3?1.4:Math.sin(i+j),power:.5+(i%8)/10,lift:(i%4)/10,spin:Math.cos(i)}))
      }
      for(let f=0;f<1800&&['flight','catch','out'].includes(s.phase);f++)update(s,1/120)
      assert.notEqual(s.phase,'flight')
      for(const p of [...s.players,s.ball]) assert.ok(Number.isFinite(p.x+p.y+p.vx+p.vy))
    }
    assert.equal(s.phase,'end')
    s=next(s)
    if(s.scenario===0) assert.deepEqual(s.score,[0,0])
  }
})
