import test from 'node:test'
import assert from 'node:assert/strict'
import {create, act, update, next} from './game.mjs'

function play(n,kind,angle,power=.82,lift=0){
  const s=create(n)
  if(n!==5) assert.equal(act(s,{kind,angle,power,lift}),true)
  for(let i=0;i<1200 && s.phase==='flight';i++) update(s,1/120)
  assert.notEqual(s.phase,'flight')
  return s
}

test('A corner scores, a wide shot misses and a hard central shot is parried',()=>{
  assert.equal(play(0,'shot',-.19,.82,.23).score[0],1)
  assert.equal(play(0,'shot',-.4).score[0],0)
  assert.ok(play(0,'shot',0,.82,.23).events.some(e=>e.kind==='save'))
})
test('A wall blocks a low free kick',()=>{
  const s=play(4,'shot',0)
  assert.ok(s.events.some(e=>e.kind==='block'))
  assert.equal(s.message,'Dobitka!')
})
test('A completed pass never comes back: the partner finishes near goal',()=>{
  const s=play(1,'pass',-1.12)
  assert.equal(s.events[1].kind,'shot')
  assert.equal(s.events[1].number,7)
  assert.equal(s.phase,'end')
  assert.ok(!s.events.slice(1).some(e=>e.kind==='pass'))
})
test('The far runner reaches a through ball but a defender cuts out a central pass',()=>{
  const s=play(1,'pass',.8)
  assert.equal(s.events[1].number,9)
  assert.ok(s.mates[1].y<18)
  assert.equal(play(1,'pass',0).message,'Przechwyt rywali')
})
test('Header redirects a high ball',()=>{
  assert.equal(play(3,'header',.23,.82,.28).score[0],1)
})
test('A penalty starts on the spot with a clear box and the keeper on his line',()=>{
  const s=create(8)
  assert.equal(s.restart,'penalty')
  assert.deepEqual([s.ball.x,s.ball.y],[0,11])
  assert.equal(s.players.length,22)
  const inside=s.players.filter(p=>p!==s.hero&&p!==s.keeper&&!p.gk&&(Math.abs(p.x)<20.16&&p.y<16.5||Math.hypot(p.x,p.y-11)<9.15))
  assert.equal(inside.length,0)
  assert.ok(s.keeper.y<.6)
})
test('A dropping ball turns a shot into a volley',()=>{
  const s=create(9)
  assert.ok(s.ball.z>.5)
  assert.equal(s.kind,'volley')
  assert.ok(act(s,{kind:'shot',angle:0,power:.9}))
  assert.equal(s.kind,'volley')
})
test('Intercepting opens a decision window',()=>{
  assert.equal(play(5).message,'Przechwyt!')
})
test('Match progression carries score, skill and effort',()=>{
  const s=play(0,'shot',-.19,.82,.23)
  const n=next(s)
  assert.ok(n.score[0]>=1 && n.minute>s.minute && n.fatigue>s.fatigue)
  assert.equal(n.skill,s.skill)
})
test('At a penalty the keeper guesses blind: the same dive whatever the aim',()=>{
  const sides=new Set()
  for(let seed=0;seed<30;seed++){
    const guess=angle=>{
      const s=create(8)
      s.seed=seed
      act(s,{kind:'shot',angle,power:.9,lift:.2})
      return JSON.stringify(s.penaltyGuess)
    }
    assert.equal(guess(-.25),guess(.25))
    sides.add(JSON.parse(guess(0)).side)
  }
  assert.ok(sides.has(-1)&&sides.has(1))
})
test('Before the kick players take small steps around their spot, set pieces stay still',()=>{
  const s=create(0)
  const start=new Map(s.players.map(p=>[p,{x:p.x,y:p.y}]))
  for(let i=0;i<600;i++)update(s,1/120)
  let moved=0
  for(const p of s.players){
    const d=Math.hypot(p.x-start.get(p).x,p.y-start.get(p).y)
    assert.ok(d<2.2)
    if(d>.2)moved++
  }
  assert.ok(moved>10)
  assert.equal(s.hero.x,start.get(s.hero).x)
  const free=create(4),wall=free.defenders.slice(0,3).map(p=>p.x)
  for(let i=0;i<300;i++)update(free,1/120)
  assert.deepEqual(free.defenders.slice(0,3).map(p=>p.x),wall)
})
