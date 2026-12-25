import test from 'node:test'
import assert from 'node:assert/strict'
import {create,update} from './game.mjs'
import {setupDuel,ARENA,LINE} from './duel.mjs'

// Runs a duel with a steering policy: the finger target for every frame.
function duel(defending,policy=()=>null,seed=0){
  const s=create(defending?7:2)
  Object.assign(s,{seed,playing:true})
  setupDuel(s)
  for(let i=0;i<1200&&s.phase==='run';i++){
    s.target=policy(s,i/120)||s.target
    update(s,1/120)
    for(const p of [...s.duelPlayers,s.ball])assert.ok(Number.isFinite(p.x+p.y))
  }
  assert.notEqual(s.phase,'run')
  return s
}
const others=s=>{
  const [a,b]=s.defenders
  const c=s.carrier||s.duelPass?.to||a
  return [c,c===a?b:a]
}

test('Dribbling is one against one, defending is two against one',()=>{
  const attack=create(2),defence=create(7)
  setupDuel(attack)
  setupDuel(defence)
  assert.equal(attack.duelPlayers.filter(p=>p.team==='away').length,1)
  assert.equal(defence.duelPlayers.filter(p=>p.team==='away').length,2)
  assert.equal(attack.line,LINE.attack)
  assert.equal(defence.line,LINE.defend)
})

test('The finger moves the hero in every direction, backwards included',()=>{
  for(const target of [{x:-3,y:19.6},{x:3,y:19.6},{x:0,y:21},{x:-2,y:16.5}]){
    const s=create(2)
    setupDuel(s)
    Object.assign(s,{playing:true,target})
    for(let i=0;i<60;i++)update(s,1/120)
    const from={x:0,y:19.6}
    const moved=(s.hero.x-from.x)*(target.x-from.x)+(s.hero.y-from.y)*(target.y-from.y)
    assert.ok(moved>0,'hero moves toward '+JSON.stringify(target))
    assert.ok(Math.abs(s.hero.x)<=ARENA.x+.01)
  }
})

test('A feint beats the defender and the finish line opens a shot',()=>{
  const feint=(s,t)=>t<.45?{x:-3.4,y:19.2}:t<1.1?{x:3.6,y:17.5}:{x:3.8,y:10}
  for(let seed=0;seed<8;seed++){
    const s=duel(false,feint,seed)
    assert.equal(s.phase,'aim')
    assert.equal(s.kind,'shot')
    assert.ok(s.beat)
    assert.ok(s.hero.y<=LINE.attack)
  }
})

test('Running straight into the defender loses the ball to a tackle',()=>{
  for(let seed=0;seed<8;seed++){
    const s=duel(false,()=>({x:0,y:10}),seed)
    assert.equal(s.message,'Odbiór rywala')
    assert.ok(s.tackler)
  }
})

test('In defence, a passive hero is beaten and the outcome is commentary',()=>{
  for(let seed=0;seed<8;seed++){
    const s=duel(true,()=>null,seed)
    assert.equal(s.message,'Rywal mija cię')
    assert.ok(['goal','save','wide'].includes(s.enemyOutcome))
    assert.ok(s.beatenBy)
  }
})

test('Chasing the carrier draws a pass; cutting the lane and attacking the ball wins it',()=>{
  const chase=s=>{const [c]=others(s);return {x:c.x,y:c.y-.6}}
  const smart=s=>{
    const [c,o]=others(s)
    if(s.duelPass||s.passes>0)return {x:s.ball.x,y:s.ball.y+.2}
    return {x:c.x*.7+o.x*.3,y:c.y+.5}
  }
  for(let seed=0;seed<12;seed++){
    const chased=duel(true,chase,seed)
    assert.ok(chased.passes>=1)
    const won=duel(true,smart,seed)
    assert.equal(won.message,'Udany odbiór!')
    assert.ok(won.events.some(e=>e.kind==='tackle'))
  }
})

test('Random steering always resolves inside nine seconds',()=>{
  for(let seed=0;seed<48;seed++){
    for(const defending of [false,true]){
      const s=duel(defending,(s,t)=>({x:4*Math.sin(t*3+seed),y:(defending?14:15)+4*Math.cos(t*2+seed)}),seed)
      assert.ok(s.elapsed<=9.05)
    }
  }
})
