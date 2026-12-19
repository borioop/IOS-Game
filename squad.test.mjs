import test from 'node:test'
import assert from 'node:assert/strict'
import {slot} from './squad.mjs'

const lineY=(team,numbers,ball)=>numbers.map(n=>slot(team,n,ball).y)
test('The teams mix: our attackers stand among the rival lines, not in a separate band',()=>{
  for(const ball of [{x:0,y:20},{x:-8,y:40},{x:6,y:56},{x:0,y:86}]){
    const rivals=[2,3,4,5,7,6,8,11,9,10].map(n=>slot('away',n,ball).y)
    // Every attacker has rivals both ahead of him and behind him.
    for(const n of [9,7,11,8,10]){
      const y=slot('home',n,ball).y
      assert.ok(rivals.some(r=>r<y)&&rivals.some(r=>r>y),JSON.stringify(ball)+' nr '+n)
    }
    // The striker plays on the shoulder of the back line, onside.
    assert.ok(slot('home',9,ball).y>=Math.min(...lineY('away',[2,3,4,5],ball))-.01)
    // Home defenders stay behind the play.
    assert.ok(slot('home',5,ball).y>ball.y)
  }
})
test('Attackers step into gaps between rival players',()=>{
  for(const ball of [{x:0,y:30},{x:10,y:56}]){
    const rivals=[2,3,4,5,6,7,8,11,9,10].map(n=>slot('away',n,ball))
    for(const n of [9,8,10]){
      const p=slot('home',n,ball)
      assert.ok(Math.min(...rivals.map(r=>Math.hypot(r.x-p.x,r.y-p.y)))>2,'nr '+n)
    }
  }
})
