import test from 'node:test'
import assert from 'node:assert/strict'
import {shotFrame} from './frame31.mjs'
import {create} from './game.mjs'
test('a closer shot has a tighter frame, with room for an available runner',()=>{
 const s=create(0)
 s.mates=[]
 const at=y=>{s.ball.y=y;return shotFrame(s,390,490)}
 const near=at(9),mid=at(17),far=at(30)
 assert.ok(near.gain>mid.gain&&mid.gain>far.gain)
 assert.ok(near.depth<mid.depth&&mid.depth<far.depth)
 s.mates=[{x:8,y:6}]
 assert.ok(at(9).gain<near.gain)
 s.shotOnly=true
 assert.deepEqual(at(9),near)
})
test('corners and build-up stay wide, penalties zoom and short screens cap the zoom',()=>{
 const s=create(8)
 assert.ok(shotFrame(s,390,490).gain>1.8)
 assert.ok(shotFrame(s,844,96).gain<=1.5)
 assert.equal(shotFrame(create(6),390,490).gain,1)
 s.passOnly=true
 assert.equal(shotFrame(s,390,490).gain,1)
})
