import test from 'node:test'
import assert from 'node:assert/strict'
import {create, act, update, next, press} from './game.mjs'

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
  const s=play(1,'pass',-1.12,.4)
  assert.equal(s.events[1].kind,'shot')
  assert.equal(s.events[1].number,7)
  assert.equal(s.phase,'end')
  assert.ok(!s.events.slice(1).some(e=>e.kind==='pass'))
})
test('The far runner reaches a through ball but a defender cuts out a central pass',()=>{
  const s=play(1,'pass',.8,.55)
  assert.equal(s.events[1].number,9)
  assert.ok(s.mates[1].y<18)
  assert.equal(play(1,'pass',0,.35).message,'Przechwyt rywali')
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
test('Before the kick everyone stands still; only pressers run, while the arrow is pulled',()=>{
  const s=create(0)
  const spot=p=>p.x+','+p.y
  const start=new Map(s.players.map(p=>[p,spot(p)]))
  for(let i=0;i<600;i++)update(s,1/120)
  for(const p of s.players)assert.equal(spot(p),start.get(p))
  s.pressing=true
  s.aiming=true
  for(let i=0;i<60;i++){press(s,1/120);update(s,1/120)}
  const moved=s.players.filter(p=>spot(p)!==start.get(p))
  assert.ok(moved.length>=1&&moved.length<=2)
  assert.ok(moved.every(p=>p.team==='away'&&p.pressing))
  // Released without a kick: the pressers stop within a few steps.
  s.aiming=false
  for(let i=0;i<120;i++)update(s,1/120)
  assert.ok(moved.every(p=>p.vx===0&&p.vy===0))
})
test('After receiving, the hero stops: no running on the spot while aiming',()=>{
  const s=create(0)
  act(s,{kind:'shot',angle:.1,power:1,lift:.22})
  for(let i=0;i<500&&s.phase==='flight';i++)update(s,1/120)
  assert.equal(s.phase,'aim')
  assert.equal(Math.hypot(s.hero.vx,s.hero.vy),0)
  for(let i=0;i<120;i++)update(s,1/120)
  assert.ok(s.players.every(p=>p.team==='keeper'||Math.hypot(p.vx,p.vy)<.05))
})

test('At a penalty the keeper flies to a side, or now and then stays in the middle',()=>{
  let stays=0
  for(let seed=0;seed<200;seed++){
    const s=create(8)
    s.seed=seed
    act(s,{kind:'shot',angle:0,power:.6,lift:.1})
    let far=0
    for(let i=0;i<110;i++){
      update(s,1/120)
      far=Math.max(far,s.keeper.x*s.penaltyGuess.side)
    }
    if(!s.penaltyGuess.side){
      // Staying put: he does not drift, and a shot at him does not go in.
      stays++
      assert.ok(Math.abs(s.keeper.x)<.3)
      assert.equal(s.finish,undefined)
      continue
    }
    // He leaves the middle of the goal: more than two metres towards the post.
    assert.ok(far>2,'seed '+seed+': '+far)
    assert.ok(Math.abs(s.keeper.x)<=3.2)
  }
  assert.ok(stays>=12&&stays<=60,'stays: '+stays)
})
test('One swing per kick: a goal does not restart it and the clock runs on after the whistle',()=>{
  const s=create(0)
  act(s,{kind:'shot',angle:Math.atan2(3.1-s.ball.x,s.ball.y),power:.9,lift:.2,contact:{u:0,v:0,air:.11}})
  const kicked=s.kickTime
  assert.equal(s.kicker,s.hero)
  assert.equal(s.kickKind,'shot')
  for(let i=0;i<1200&&s.phase!=='end';i++)update(s,1/120)
  assert.match(s.finish,/Gol/)
  // The kick is timed from the kick itself, long over by the time of the goal.
  assert.equal(s.kickTime,kicked)
  assert.ok(s.time-s.kickTime>.3)
  const whistle=s.time
  update(s,1/120)
  assert.ok(s.time>whistle)
})
