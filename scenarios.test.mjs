import test from 'node:test'
import assert from 'node:assert/strict'
import {KINDS,TOTAL,build,decode,setupOf,plan} from './scenarios.mjs'
import {act,update,intent,offsideAtKick,press} from './game.mjs'

const far=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y)

test('The catalogue holds more than 10 000 setups of every kind',()=>{
  assert.ok(TOTAL>10000,'setups: '+TOTAL)
  for(const k of KINDS)assert.ok(k.count>=30,k.name)
  for(const id of [0,1,777,TOTAL-1,12345]){
    const {type,options}=decode(id)
    assert.ok(options)
    assert.equal(setupOf(type,id-setupOf(type,0)),id)
  }
})

test('Every setup is a different, valid starting picture',()=>{
  const pictures=new Set()
  for(let id=0;id<TOTAL;id++){
    const s=build(id,id*7919)
    const name=KINDS[s.type].name
    const where=name+' '+id
    assert.ok([...s.players,s.ball].every(p=>Number.isFinite(p.x+p.y)),where)
    assert.ok(s.players.every(p=>Math.abs(p.x)<=34&&p.y>=0&&p.y<=105),where)
    if(!s.duelPlayers){
      const field=[s.hero,...s.mates,...s.defenders]
      for(const [i,p] of field.entries())for(const q of field.slice(0,i))
        assert.ok(far(p,q)>=(p.wall&&q.wall?.5:1),where+' players apart')
      for(const p of [...s.mates,...s.defenders])assert.ok(p.y>=1.2,where+' nobody behind the goal line')
      if(name!=='intercept')assert.ok(far(s.hero,s.ball)<=1.4,where+' hero on the ball')
      if(!['corner','penalty'].includes(s.restart))assert.deepEqual(offsideAtKick(s,s.hero),[],where+' partners onside')
    }
    if(s.penalty)for(const p of s.players)
      if(p!==s.hero&&p!==s.keeper&&!p.gk)assert.ok(!(Math.abs(p.x)<20.16&&p.y<16.5),where+' box empty')
    if(s.restart==='free')for(const p of s.defenders.filter(p=>p.wall))assert.ok(far(p,s.ball)>=8.9,where+' wall 9 m')
    // What differs between setups: positions, ball height and pace, the side
    // a cross comes from, pressing, how the ball arrives, the keeper and wind
    // at a penalty, the start of a duel.
    pictures.add(JSON.stringify([s.type,s.players.map(p=>[p.x.toFixed(2),p.y.toFixed(2),(p.jump||0).toFixed(2)]),
      s.ball.x.toFixed(2),s.ball.y.toFixed(2),s.ball.z.toFixed(2),s.ball.vx,Math.sign(s.received?.vx||0),!!s.pressing,
      s.delivery??-1,s.penalty?s.keeper.skill:0,s.penalty?s.wind:0,s.pressSpeed||0,s.duelSide||0,s.variation||0]))
  }
  assert.equal(pictures.size,TOTAL)
})

test('Setups of every kind play to the end',()=>{
  for(const [type,k] of KINDS.entries()){
    for(let j=0;j<24;j++){
      const id=setupOf(type,Math.floor((j*0.6180339887%1)*k.count))
      const s=build(id,j*104729)
      s.playing=true
      s.lane=j%2?2.45:-2.45
      let kicks=0
      for(let f=0;f<7200&&s.phase!=='end';f++){
        if(s.phase==='aim'){
          const target=s.mates[(j+kicks)%2]
          const angle=kicks++>6?Math.PI:s.buildUp?Math.atan2(target.x-s.ball.x,s.ball.y-target.y):Math.atan2(2.8*(j%2?1:-1)-s.ball.x,s.ball.y)
          assert.ok(act(s,{kind:intent(s,angle),angle,power:.6+(j%5)/10,lift:(j%4)/10}))
        }
        if(s.phase==='run')s.target={x:4*Math.sin(f/90+j),y:(s.defending?14:15)+4*Math.cos(f/70+j)}
        update(s,1/120)
        assert.ok(Number.isFinite(s.ball.x+s.ball.y+s.ball.z))
      }
      assert.equal(s.phase,'end',k.name+' '+id)
    }
  }
})

test('Each match draws its own random mix of highlights',()=>{
  const first=new Set(),mixes=new Set()
  for(let seed=0;seed<300;seed++){
    const list=plan(seed)
    assert.equal(list.length,12)
    assert.deepEqual(plan(seed),list)
    first.add(list[0].type)
    mixes.add(list.map(h=>h.setup).join())
    for(let i=1;i<12;i++)assert.notEqual(list[i].type,list[i-1].type)
    const count=t=>list.filter(h=>h.type===t).length
    for(const [t,k] of KINDS.entries())assert.ok(count(t)<=k.max,k.name)
  }
  assert.equal(mixes.size,300)
  assert.equal(first.size,KINDS.length)
})

test('Pressing never wins the ball before the arrow can be pulled',()=>{
  let pressed=0
  for(const [type,kind] of KINDS.entries()){
    const n=Math.min(kind.count,160)
    for(let i=0;i<n;i++){
      const variant=Math.floor((i+.5)*kind.count/n)
      const s=build(setupOf(type,variant),variant*7919+3)
      if(!s.pressing||s.restart||s.duelPlayers)continue
      pressed++
      let t=0
      while(s.phase==='aim'&&t<1.5){
        s.aiming=true
        press(s,1/120)
        update(s,1/120)
        t+=1/120
      }
      assert.equal(s.phase,'aim',kind.name+' '+JSON.stringify(s.options)+' lost the ball after '+t.toFixed(2)+' s')
    }
  }
  assert.ok(pressed>200)
})
