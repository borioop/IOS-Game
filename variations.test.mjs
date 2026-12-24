import {test} from 'node:test'
import assert from 'node:assert/strict'
import {isDeepStrictEqual} from 'node:util'
import {generate,advanceMatch,TYPES} from './match.mjs'
import {create,act,update,press,offsideAtKick,intent} from './game.mjs'

test('1200 scheduled highlights are random per match, reproducible, finite and playable',()=>{
  const setups=new Set(),modes=new Set(),orders=new Set()
  for(let seed=0;seed<100;seed++){
    let s=generate(seed)
    const order=[]
    for(let index=0;index<12;index++){
      assert.equal(s.index,index)
      // Until the closing stages the score does not change what comes next.
      if(s.minute<68&&order.length<8&&s.type===generate(seed,index).type)assert.equal(s.setup,generate(seed,index).setup)
      if(order.length)assert.notEqual(s.type,order.at(-1),'never the same kind twice in a row')
      order.push(s.type)
      modes.add(s.type)
      setups.add(s.setup)
      s.playing=true
      s.lane=seed%2?2.45:-2.45
      s.requestPass=s.pair
      let kicks=0
      for(let f=0;f<7200 && s.phase!=='end';f++){
        if(s.phase==='aim'){
          const target=s.mates[(seed+kicks)%2]
          const angle=kicks++>6?Math.PI:s.buildUp?Math.atan2(target.x-s.ball.x,s.ball.y-target.y):Math.atan2(2.8-s.ball.x,s.ball.y)
          assert.ok(act(s,{kind:intent(s,angle),angle,power:.88,lift:.22}))
        }
        update(s,1/120)
        assert.ok(Number.isFinite(s.ball.x+s.ball.y+s.ball.z))
      }
      assert.equal(s.phase,'end','seed '+seed+' index '+index)
      assert.ok(s.players.every(p=>Number.isFinite(p.x+p.y)))
      if(!s.final){
        const again=advanceMatch(structuredClone(s))
        s=advanceMatch(s)
        assert.ok(isDeepStrictEqual([s.setup,s.tick,s.feed],[again.setup,again.tick,again.feed]),'the same match replays the same way')
      }
    }
    assert.ok(new Set(order).size>=6,'a match mixes kinds')
    assert.equal(new Set(setups).size,setups.size)
    assert.ok(order.filter(t=>TYPES[t]==='penalty').length<=1)
    orders.add(order.join())
  }
  assert.equal(modes.size,TYPES.length)
  assert.ok(orders.size>=99,'matches differ')
  // Small kinds (duels, chains, penalties) may come back in another match.
  assert.ok(setups.size>=900,'setups rarely repeat: '+setups.size)
})
test('Offside is judged at release, with exceptions for corner and own half',()=>{
  const s=create(0),p=s.mates[0]
  Object.assign(p,{x:0,y:5.5})
  s.defenders.forEach((v,i)=>{v.x=-10+i})
  assert.ok(offsideAtKick(s,s.hero).includes(p))
  act(s,{kind:'pass',angle:0,power:.8})
  for(let i=0;i<120&&s.phase==='flight';i++)update(s,1/120)
  assert.equal(s.message,'Spalony')
  s.restart='corner'
  assert.deepEqual(offsideAtKick(s,s.hero),[])
  s.restart=null
  s.ball.y=85
  p.y=53
  s.defenders.forEach(v=>v.y=70)
  assert.ok(!offsideAtKick(s,s.hero).includes(p))
})
test('Pressing can win possession during aim and is disabled on restarts',()=>{
  for(const i of [0,4]){
    const s=create(i)
    s.pressing=true
    for(let j=0;j<600;j++)press(s,1/120)
    assert.equal(s.phase,i===4?'aim':'end')
  }
})
test('Out of bounds ball continues moving and corner taker stays on pitch',()=>{
  const s=create(6)
  act(s,{kind:'pass',angle:.9,power:1,lift:.65})
  while(s.phase==='flight'){
    update(s,1/120)
    assert.ok(s.hero.y>=0&&s.hero.x>=-34)
  }
  assert.equal(s.phase,'out')
  const y=s.ball.y
  update(s,1/120)
  assert.ok(s.ball.y<y)
})
test('A controlled parry returns a more difficult second chance',()=>{
  const s=create(0)
  act(s,{kind:'shot',angle:.1,power:1,lift:.22})
  for(let i=0;i<500&&s.phase==='flight';i++)update(s,1/120)
  assert.ok(s.events.some(e=>e.kind==='save'))
  assert.ok(s.rebound)
  assert.equal(s.phase,'aim')
  assert.equal(s.message,'Dobitka!')
})
test('Goal after a cross is credited as an assist',()=>{
  const s=create(6)
  act(s,{kind:'pass',angle:Math.atan2(29.5,-5.5),power:1,lift:.30})
  for(let i=0;i<600;i++)update(s,1/120)
  assert.equal(s.assist,true)
  assert.match(s.finish,/Asysta/)
})
